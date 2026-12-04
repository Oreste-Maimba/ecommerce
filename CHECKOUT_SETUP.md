# Supabase and M-Pesa checkout setup

Northernstore checkout uses Supabase Auth and Postgres for customer accounts and order records, and initiates M-Pesa STK Push from an Edge Function. Prices and order totals are recomputed server-side; the browser never receives Daraja credentials or permission to write order/payment records.

## Configure Supabase

1. Create a Supabase project and copy its project URL and anon/publishable key to a local `.env` file using `.env.example`.
2. Link this repository with the Supabase CLI, then run `supabase db push` to apply the migration and KSh product catalog.
3. Configure Auth email confirmation and redirect URLs for your local and production app domains.
4. Set the following Edge Function secrets using the Supabase dashboard or `supabase secrets set`:

   - `MPESA_ENVIRONMENT` (`sandbox` or `production`)
   - `MPESA_CONSUMER_KEY`
   - `MPESA_CONSUMER_SECRET`
   - `MPESA_SHORTCODE`
   - `MPESA_PASSKEY`
   - `MPESA_TRANSACTION_TYPE` (usually `CustomerPayBillOnline`)
   - `MPESA_CALLBACK_URL` (the deployed `mpesa-callback` function URL)

   Supabase supplies `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` to Edge Functions. Never put the service role key or Daraja secrets in `.env` variables prefixed with `VITE_`.

5. Deploy both functions: `supabase functions deploy initiate-mpesa-payment` and `supabase functions deploy mpesa-callback --no-verify-jwt`.
6. Configure the Safaricom Daraja app and shortcode for the chosen environment. Test with sandbox credentials before enabling production.

The M-Pesa catalog is KSh-only. USD items are deliberately rejected by M-Pesa checkout rather than being silently converted. The Daraja STK amount limit is validated by the database function; high-value orders over KSh 250,000 need a separate payment arrangement.
