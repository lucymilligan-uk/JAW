# JAAQ at Work — Self-Serve Onboarding
> A self-serve sign-up and onboarding flow for employers to create a branded JAAQ at Work instance without a sales call.

## Overview
JAAQ at Work is currently distributed through Bupa private medical insurance (PMI), reaching roughly 10% of any given organisation's workforce. This project creates a direct, self-serve route for employers to onboard the remaining 90% — employees who don't have PMI but whose companies want them to have access.

The flow captures employer intent, collects branding assets, handles seat selection and tier choice, and routes to payment — all without any manual intervention from the JAAQ team. Built as a proof-of-concept to validate demand before investing in full backend automation.

## Status
`Proof of Concept`

## Key Features
- 3-step onboarding form (About You → Your Team → Branding & Payment)
- Two product tiers: **Shared instance** (£2.50/head) and **Your own instance** (£3.50/head)
- Live brand preview — updates in real time as logo and colour are set
- Logo darkness detection — warns if uploaded logo won't be visible on dark background, with auto-convert to white option
- Seat selection with live monthly cost estimate per tier (min. 200 people)
- Pay now or pay later paths
- 2,000+ seat path routes to quote flow instead of payment
- Frontend-only demo mode — no backend calls, navigates directly to success screen

## Architecture
- **Frontend:** Next.js 14 (App Router), React, TypeScript
- **Styling:** Tailwind CSS with JAAQ brand tokens (colours, fonts)
- **Fonts:** Big Shoulders Display (headings) + Urbanist (body) via `next/font/google`
- **Backend (wired, not active):** Supabase (database + Storage), Stripe (Checkout + webhooks), Resend (transactional email)
- **Hosting:** Vercel (configured, not yet deployed)

## Getting Started

### Prerequisites
- Node.js v18+ (v24 confirmed working)
- npm

### Installation
```bash
cd "/Users/lucy/Desktop/Claude Projects/jaaq-at-work"
npm install
```

### Running locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### Environment variables
Create `.env.local` in the project root when connecting the backend:
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
RESEND_API_KEY=
RESEND_FROM_EMAIL=
INTERNAL_ALERT_EMAIL=
```

## Product Decisions

**Why frontend-only for the POC**
The primary goal is to validate that employers will self-serve. Building the full backend before proving demand is premature. The API routes exist and are wired — they're just disconnected from the submit handler. Reconnecting is a single function swap.

**Why two tiers instead of one**
Smaller deals (200–500 people) don't justify the provisioning cost of a dedicated instance. White-label shared instance is operationally low-lift and price-competitive. Branded tier exists to upsell and to serve clients who need their own data and analytics.

**Why minimum 200 seats**
Below 200 the unit economics don't work at £2.50/head. Enforced in the UI by removing sub-200 options rather than showing an error.

**Why domain-based authentication (deferred)**
Each employer needs isolated data and reporting — a single pooled instance won't work for compliance or commercial reporting. Domain verification is the lightweight MVP approach. Full SSO/SAML is a post-MVP concern.

**Why Stripe Checkout over embedded Elements**
Hosted Checkout offloads PCI compliance entirely. Fast to implement. Can switch to Elements later for a more native feel.

**Logo darkness detection**
Logos on the dark platform background (#0D0D0E) are invisible if they're black. Canvas pixel analysis checks average luminance of non-transparent pixels. If below threshold (60/255), warns the user and offers one-click conversion to white via canvas recomposition.

**Brand preview logic**
- No logo uploaded: company name renders as a styled text mark in the lockup
- Logo uploaded: logo is the sole identifier, company name removed from lockup
- Preview only shown for Branded tier clients (white-label clients have no branding to preview)

## Known Limitations
- Backend is fully disconnected — no data is written, no emails sent, no Stripe sessions created
- No authentication or admin portal — employer cannot log in to manage seats after sign-up
- No domain verification step — trust-based at this stage
- No seat enforcement — no logic to cap registrations at purchased seat count
- Supabase Storage not active — logo upload UI works but file is not persisted
- No subdomain routing — all tenants would share a single URL in the current architecture

## Next Steps

**Wave 1 — Connect the backend (1–2 days engineering)**
- Reconnect `handleSubmit` in `get-started/page.tsx` to `/api/register`
- Enable Supabase table (`jaw_registrations`) and Storage bucket
- Enable Stripe Checkout for pay-now path
- Enable Resend confirmation + internal alert emails
- Deploy to Vercel

**Wave 2 — Remove JAAQ from the critical path**
- Webhook → auto-provisioning script (tenant created on form submission)
- Internal status dashboard (Retool or Notion) showing all tenants and activation status

**Wave 3 — Employer admin portal**
- View activated users vs seats purchased
- Generate and revoke invite links
- Basic usage dashboard (active users, content engagement)
- Self-serve seat top-ups

**Wave 4 — Self-serve commercial layer**
- Domain verification step
- Self-serve billing upgrade/downgrade
- SSO / SAML for enterprise clients
- Subdomain routing per employer (`tesco.jaaqatwork.com`)
