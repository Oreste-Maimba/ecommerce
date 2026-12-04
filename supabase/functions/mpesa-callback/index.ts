import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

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

function baseUrl() {
  return Deno.env.get('MPESA_ENVIRONMENT') === 'production'
    ? 'https://api.safaricom.co.ke'
    : 'https://sandbox.safaricom.co.ke'
}

async function getAccessToken() {
  const key = Deno.env.get('MPESA_CONSUMER_KEY')
  const secret = Deno.env.get('MPESA_CONSUMER_SECRET')
  if (!key || !secret) throw new Error('M-Pesa server credentials are not configured')
  const response = await fetch(`${baseUrl()}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: { Authorization: `Basic ${btoa(`${key}:${secret}`)}` }
  })
  const result = await response.json()
  if (!response.ok || !result.access_token) throw new Error('Could not authenticate with M-Pesa')
  return result.access_token as string
}

Deno.serve(async (request) => {
  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 })

  try {
    const url = Deno.env.get('SUPABASE_URL')
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
    const shortcode = Deno.env.get('MPESA_SHORTCODE')
    const passkey = Deno.env.get('MPESA_PASSKEY')
    if (!url || !serviceKey || !shortcode || !passkey) throw new Error('Checkout callback secrets are not configured')

    const payload = await request.json()
    const callback = payload?.Body?.stkCallback
    const checkoutRequestId = callback?.CheckoutRequestID
    if (!checkoutRequestId) return new Response('Missing checkout request ID', { status: 400 })

    const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } })
    const { data: payment, error: lookupError } = await admin
      .from('mpesa_payments')
      .select('order_id, checkout_request_id, orders(amount_ksh, phone)')
      .eq('checkout_request_id', checkoutRequestId)
      .maybeSingle()
    if (lookupError) throw lookupError
    if (!payment) return new Response('Unknown checkout request', { status: 404 })

    if (Number(callback.ResultCode) !== 0) {
      const description = String(callback.ResultDesc || 'M-Pesa payment was not completed')
      await admin.from('mpesa_payments').update({ status: 'failed', result_description: description }).eq('order_id', payment.order_id)
      await admin.from('orders').update({ status: 'cancelled', payment_status: 'failed' }).eq('id', payment.order_id)
      return new Response('Callback received', { status: 200 })
    }

    const metadata = callback.CallbackMetadata?.Item || []
    const value = (name: string) => metadata.find((item: { Name: string }) => item.Name === name)?.Value
    const callbackAmount = Number(value('Amount'))
    const callbackPhone = String(value('PhoneNumber') || '')
    const receipt = String(value('MpesaReceiptNumber') || '')
    const storedOrder = Array.isArray(payment.orders) ? payment.orders[0] : payment.orders
    if (callbackAmount !== Number(storedOrder?.amount_ksh) || callbackPhone !== storedOrder?.phone || !receipt) {
      console.error('M-Pesa callback does not match the stored order', checkoutRequestId)
      return new Response('Callback does not match order', { status: 400 })
    }

    const timestamp = getTimestamp()
    const token = await getAccessToken()
    const queryResponse = await fetch(`${baseUrl()}/mpesa/stkpushquery/v1/query`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        BusinessShortCode: shortcode,
        Password: btoa(`${shortcode}${passkey}${timestamp}`),
        Timestamp: timestamp,
        CheckoutRequestID: checkoutRequestId
      })
    })
    const queryResult = await queryResponse.json()
    if (!queryResponse.ok || String(queryResult.ResultCode) !== '0') {
      console.error('M-Pesa transaction query has not confirmed payment', checkoutRequestId, queryResult)
      return new Response('Payment is not yet confirmed', { status: 202 })
    }

    const { error: paymentUpdateError } = await admin.from('mpesa_payments')
      .update({ status: 'paid', receipt_number: receipt, result_description: 'Payment confirmed by M-Pesa' })
      .eq('order_id', payment.order_id)
    if (paymentUpdateError) throw paymentUpdateError
    const { error: orderUpdateError } = await admin.from('orders')
      .update({ status: 'processing', payment_status: 'paid' })
      .eq('id', payment.order_id)
    if (orderUpdateError) throw orderUpdateError

    return new Response('Payment confirmed', { status: 200 })
  } catch (error) {
    console.error('M-Pesa callback processing error:', error)
    return new Response('Callback processing failed', { status: 500 })
  }
})
