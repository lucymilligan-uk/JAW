import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { supabaseAdmin } from '@/lib/supabase'
import { sendConfirmationEmail } from '@/lib/resend'
import Stripe from 'stripe'

// Force Node.js runtime — required for stripe.webhooks.constructEvent
// (Edge runtime doesn't support the Node crypto module Stripe needs)
export const runtime = 'nodejs'

export async function POST(req: NextRequest) {
  const body = await req.text()
  const sig = req.headers.get('stripe-signature')

  if (!sig) {
    return NextResponse.json({ error: 'Missing stripe-signature header' }, { status: 400 })
  }

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err: any) {
    console.error('Webhook signature verification failed:', err.message)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session
        const registrationId = session.metadata?.registrationId

        if (!registrationId) {
          console.warn('checkout.session.completed: no registrationId in metadata')
          break
        }

        // Update registration to active
        const { data: reg, error } = await supabaseAdmin
          .from('jaw_registrations')
          .update({
            status: 'active',
            stripe_session_id: session.id,
            stripe_customer_id: session.customer as string,
          })
          .eq('id', registrationId)
          .select()
          .single()

        if (error) {
          console.error('Failed to update registration after payment:', error)
          break
        }

        // Send confirmation email now that payment is confirmed
        if (reg) {
          await sendConfirmationEmail({
            name: reg.name,
            email: reg.email,
            company: reg.company,
            seats: reg.seats,
            payNow: true,
          }).catch(err => console.error('Post-payment email failed:', err))
        }

        console.log(`✅ Registration ${registrationId} activated`)
        break
      }

      case 'customer.subscription.deleted': {
        // Handle cancellations if needed
        const subscription = event.data.object as Stripe.Subscription
        console.log(`Subscription cancelled: ${subscription.id}`)
        break
      }

      default:
        console.log(`Unhandled event type: ${event.type}`)
    }
  } catch (err) {
    console.error('Webhook handler error:', err)
    return NextResponse.json({ error: 'Webhook handler failed' }, { status: 500 })
  }

  return NextResponse.json({ received: true })
}
