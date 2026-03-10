# JAAQ at Work — Setup Guide

## Prerequisites
- Node.js 18+
- A Supabase project
- A Stripe account (test mode to start)
- A Resend account
- A Vercel account

## 1. Install dependencies

```bash
cd jaaq-at-work
npm install
```

## 2. Set up Supabase

In the Supabase SQL editor, run:

```sql
create table jaw_registrations (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default now(),
  name text not null,
  email text not null,
  company text not null,
  role text,
  seats text not null,
  monthly_cost integer,
  bupa text not null,
  primary_color text,
  secondary_color text,
  logo_url text,
  pay_now boolean default false,
  stripe_session_id text,
  stripe_customer_id text,
  status text default 'pending',
  notes text
);

alter table jaw_registrations enable row level security;

create policy "Allow inserts" on jaw_registrations
  for insert to anon with check (true);

create policy "Service role full access" on jaw_registrations
  for all to service_role using (true);
```

Then create a Storage bucket called **`logos`** with public read access:
- Go to Storage → New bucket
- Name: `logos`
- Public: ✅ enabled

## 3. Configure environment variables

Copy `.env.local` and fill in your real values:

| Variable | Where to find it |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Settings → API (service_role) |
| `STRIPE_SECRET_KEY` | Stripe → Developers → API keys |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe → Developers → API keys |
| `STRIPE_WEBHOOK_SECRET` | See step 4 |
| `RESEND_API_KEY` | Resend → API Keys |
| `RESEND_FROM_EMAIL` | A verified domain in Resend |

## 4. Set up Stripe webhook (local dev)

Install the Stripe CLI and run:

```bash
stripe login
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

Copy the webhook signing secret it outputs into `STRIPE_WEBHOOK_SECRET`.

For production, add the webhook in Stripe Dashboard:
- Endpoint: `https://your-domain.vercel.app/api/webhooks/stripe`
- Events: `checkout.session.completed`, `customer.subscription.deleted`

## 5. Run locally

```bash
npm run dev
```

Open http://localhost:3000

## 6. Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
```

Add all environment variables from `.env.local` in Vercel → Project → Settings → Environment Variables.

Update `NEXT_PUBLIC_BASE_URL` to your Vercel production URL.

## Flow summary

```
User fills form (3 steps)
  ↓
POST /api/register → jaw_registrations (status: pending / payment_pending)
  ├── Send confirmation email (Resend)
  └── Send internal alert (Resend)

If payNow=true:
  ↓
POST /api/create-checkout → Stripe Checkout session
  ↓
User pays on Stripe
  ↓
POST /api/webhooks/stripe (checkout.session.completed)
  └── Update status → 'active', store stripe_session_id + stripe_customer_id

→ /success page
```
