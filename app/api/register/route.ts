import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { sendConfirmationEmail, sendInternalAlert } from '@/lib/resend'
import { SEAT_OPTIONS } from '@/types'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      name,
      email,
      company,
      role,
      seats,
      bupa,
      primaryColor,
      secondaryColor,
      logoUrl,
      payNow,
    } = body

    // Basic validation
    if (!name || !email || !company || !seats || !bupa) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const seatOption = SEAT_OPTIONS.find(s => s.value === seats)
    const monthly_cost = seatOption?.price ?? null

    const { data, error } = await supabaseAdmin
      .from('jaw_registrations')
      .insert({
        name,
        email,
        company,
        role: role || null,
        seats,
        bupa,
        primary_color: primaryColor || null,
        secondary_color: secondaryColor || null,
        logo_url: logoUrl ?? null,
        pay_now: payNow ?? false,
        monthly_cost,
        status: payNow ? 'payment_pending' : 'pending',
      })
      .select()
      .single()

    if (error) {
      console.error('Supabase insert error:', error)
      throw error
    }

    // Fire emails non-blocking — don't fail the registration if email fails
    Promise.allSettled([
      sendConfirmationEmail({ name, email, company, seats, payNow: payNow ?? false }),
      sendInternalAlert({ name, email, company, seats, bupa, payNow: payNow ?? false }),
    ]).catch(err => console.error('Email send error:', err))

    return NextResponse.json({ success: true, id: data.id })
  } catch (err) {
    console.error('Registration error:', err)
    return NextResponse.json({ error: 'Registration failed' }, { status: 500 })
  }
}
