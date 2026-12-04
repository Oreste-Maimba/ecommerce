import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
}

function respond(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' }
  })
}

function getTimestamp() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Nairobi',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23'
  }).formatToParts(new Date())
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]))
  return `${values.year}${values.month}${values.day}${values.hour}${values.minute}${values.second}`
}

function darajaBaseUrl() {
  return Deno.env.get('MPESA_ENVIRONMENT') === 'production'
    ? 'https://api.safaricom.co.ke'
    : 'https://sandbox.safaricom.co.ke'
}

async function getAccessToken() {
  const key = Deno.env.get('MPESA_CONSUMER_KEY')
  const secret = Deno.env.get('MPESA_CONSUMER_SECRET')
  if (!key || !secret) throw new Error('M-Pesa server credentials are not configured')

  const credentials = btoa(`${key}:${secret}`)
  const response = await fetch(`${darajaBaseUrl()}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: { Authorization: `Basic ${credentials}` }
  })
  const result = await response.json()
  if (!response.ok || !result.access_token) throw new Error('Could not authenticate with M-Pesa')
  return result.access_token as string
}

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (request.method !== 'POST') return respond({ error: 'Method not allowed' }, 405)

  try {
    const authorization = request.headers.get('Authorization')
    if (!authorization) return respond({ error: 'Sign in to place an order' }, 401)

    const supabaseUrl = Deno.env.get('SUPABASE_URL')
    const anonKey = Deno.env.get('SUPABASE_ANON_KEY')
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
    if (!supabaseUrl || !anonKey || !serviceKey) throw new Error('Supabase function secrets are not configured')

    const userClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authorization } },
      auth: { persistSession: false, autoRefreshToken: false }
    })
    const { data: userData, error: userError } = await userClient.auth.getUser()
    if (userError || !userData.user) return respond({ error: 'Your session expired. Sign in again.' }, 401)

    const shortcode = Deno.env.get('MPESA_SHORTCODE')
    const passkey = Deno.env.get('MPESA_PASSKEY')
    const callbackUrl = Deno.env.get('MPESA_CALLBACK_URL')
    if (!shortcode || !passkey || !callbackUrl) {
      throw new Error('M-Pesa shortcode, passkey, and callback URL must be configured')
    }
    const accessToken = await getAccessToken()

    const { items, delivery } = await request.json()
    const { data: order, error: orderError } = await userClient.rpc('create_order_for_mpesa', {
      p_items: items,
      p_delivery: delivery
    })
    if (orderError) return respond({ error: orderError.message }, 400)

    const timestamp = getTimestamp()
    const password = btoa(`${shortcode}${passkey}${timestamp}`)
    const phone = order.phone as string
    const adminClient = createClient(supabaseUrl, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false }
    })
    let stkResponse: Response
    let stkResult: Record<string, unknown>
    try {
      stkResponse = await fetch(`${darajaBaseUrl()}/mpesa/stkpush/v1/processrequest`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          BusinessShortCode: shortcode,
          Password: password,
          Timestamp: timestamp,
          TransactionType: Deno.env.get('MPESA_TRANSACTION_TYPE') || 'CustomerPayBillOnline',
          Amount: order.amountKsh,
          PartyA: phone,
          PartyB: shortcode,
          PhoneNumber: phone,
          CallBackURL: callbackUrl,
          AccountReference: `NSTORE-${String(order.orderId).slice(0, 10)}`,
          TransactionDesc: 'Northernstore order'
        })
      })
      stkResult = await stkResponse.json()
    } catch (error) {
      const description = error instanceof Error ? error.message : 'Could not reach M-Pesa'
      const { error: orderUpdateError } = await adminClient.from('orders')
        .update({ status: 'cancelled', payment_status: 'failed' })
        .eq('id', order.orderId)
      const { error: paymentUpdateError } = await adminClient.from('mpesa_payments')
        .update({ status: 'failed', result_description: description })
        .eq('order_id', order.orderId)
      if (orderUpdateError || paymentUpdateError) {
        throw new Error('M-Pesa could not be reached and order status could not be updated; contact support')
      }
      return respond({ error: `Could not contact M-Pesa. The order was cancelled: ${description}` }, 502)
    }

    if (!stkResponse.ok || stkResult.ResponseCode !== '0' || !stkResult.CheckoutRequestID) {
      const description = String(stkResult.errorMessage || stkResult.ResponseDescription || 'M-Pesa could not start the payment')
      const { error: orderUpdateError } = await adminClient.from('orders')
        .update({ status: 'cancelled', payment_status: 'failed' })
        .eq('id', order.orderId)
      const { error: paymentUpdateError } = await adminClient.from('mpesa_payments')
        .update({ status: 'failed', result_description: description })
        .eq('order_id', order.orderId)
      if (orderUpdateError || paymentUpdateError) {
        throw new Error('M-Pesa rejected the request and order status could not be updated; contact support')
      }
      return respond({ error: description }, 502)
    }

    const { error: paymentUpdateError } = await adminClient.from('mpesa_payments')
      .update({
        checkout_request_id: stkResult.CheckoutRequestID,
        merchant_request_id: stkResult.MerchantRequestID,
        status: 'pending',
        result_description: stkResult.ResponseDescription || 'M-Pesa payment prompt sent'
      })
      .eq('order_id', order.orderId)
    if (paymentUpdateError) throw new Error('Payment started but order tracking could not be saved; contact support')

    return respond({
      orderId: order.orderId,
      amountKsh: order.amountKsh,
      phone,
      message: stkResult.CustomerMessage || 'Check your phone and enter your M-Pesa PIN to approve payment.'
    })
  } catch (error) {
    console.error('M-Pesa checkout error:', error)
    return respond({ error: error instanceof Error ? error.message : 'Checkout failed unexpectedly' }, 500)
  }
})
