import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { SEAT_OPTIONS } from '@/types'

export async function POST(req: NextRequest) {
  try {
    const { registrationId, seats, email, company } = await req.json()

    if (!registrationId || !seats || !email || !company) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const seatOption = SEAT_OPTIONS.find(s => s.value === seats)
    if (!seatOption?.price) {
      return NextResponse.json(
        { error: 'Invalid seat option or 500+ seats require a custom quote' },
        { status: 400 }
      )
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      customer_email: email,
      line_items: [
        {
          price_data: {
            currency: 'gbp',
            product_data: {
              name: `JAAQ at Work — ${seats} people`,
              description: `Mental health support for ${company}`,
              metadata: { registrationId },
            },
            unit_amount: seatOption.price * 100, // pence
            recurring: { interval: 'month' },
          },
          quantity: 1,
        },
      ],
      metadata: { registrationId },
      success_url: `${baseUrl}/success?session_id={CHECKOUT_SESSION_ID}&name=${encodeURIComponent('')}&company=${encodeURIComponent(company)}&payNow=true`,
      cancel_url: `${baseUrl}/get-started`,
      allow_promotion_codes: true,
    })

    return NextResponse.json({ url: session.url })
  } catch (err) {
    console.error('Stripe checkout error:', err)
    return NextResponse.json({ error: 'Checkout session creation failed' }, { status: 500 })
  }
}
