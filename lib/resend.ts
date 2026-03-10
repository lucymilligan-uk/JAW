import { Resend } from 'resend'

export const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendConfirmationEmail(data: {
  name: string
  email: string
  company: string
  seats: string
  payNow: boolean
}) {
  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to: data.email,
    subject: `You're all set — JAAQ at Work for ${data.company}`,
    html: `
      <div style="background:#0D0D0E;color:#E9EEEB;padding:40px;font-family:sans-serif;max-width:560px;margin:0 auto;">
        <h1 style="font-size:32px;margin-bottom:8px;color:#E9EEEB;text-transform:uppercase;letter-spacing:2px;">YOU'RE ALL SET.</h1>
        <p style="color:#BABEBF;font-size:16px;line-height:1.6;margin-bottom:24px;">
          Thanks, ${data.name.split(' ')[0]}. We've got everything we need for ${data.company}.
        </p>
        <div style="border:1px solid #2a2a2a;padding:20px;margin-bottom:24px;">
          <p style="color:#838987;font-size:12px;letter-spacing:2px;text-transform:uppercase;margin-bottom:12px;">What happens next</p>
          <p style="color:#BABEBF;font-size:14px;margin-bottom:8px;">→ We set up your branded JAAQ at Work</p>
          <p style="color:#BABEBF;font-size:14px;margin-bottom:8px;">→ You get a link to share with your team</p>
          <p style="color:#BABEBF;font-size:14px;">→ Employees sign up with their work email — that's it</p>
        </div>
        <p style="color:#838987;font-size:13px;">
          ${data.payNow
            ? `Payment confirmed. Your JAAQ at Work will be ready within 2 working days.`
            : `We'll be in touch within 2 working days to confirm setup and send over an invoice.`
          }
        </p>
        <div style="margin-top:32px;padding-top:24px;border-top:1px solid #1a1a1a;">
          <p style="color:#2e2e2e;font-size:11px;letter-spacing:3px;text-transform:uppercase;">JAAQ AT WORK</p>
        </div>
      </div>
    `,
  })
}

export async function sendInternalAlert(data: {
  name: string
  email: string
  company: string
  seats: string
  bupa: string
  payNow: boolean
}) {
  const internalEmail = process.env.INTERNAL_ALERT_EMAIL || 'team@jaaq.com'
  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to: internalEmail,
    subject: `🆕 New JAW signup — ${data.company} (${data.seats} seats)`,
    html: `
      <div style="font-family:sans-serif;padding:24px;max-width:480px;">
        <h2 style="margin-bottom:16px;">New JAAQ at Work Registration</h2>
        <table style="border-collapse:collapse;width:100%;">
          <tr><td style="padding:8px 0;color:#666;width:120px;">Company</td><td style="padding:8px 0;font-weight:600;">${data.company}</td></tr>
          <tr><td style="padding:8px 0;color:#666;">Contact</td><td style="padding:8px 0;">${data.name}</td></tr>
          <tr><td style="padding:8px 0;color:#666;">Email</td><td style="padding:8px 0;"><a href="mailto:${data.email}">${data.email}</a></td></tr>
          <tr><td style="padding:8px 0;color:#666;">Seats</td><td style="padding:8px 0;font-weight:600;">${data.seats}</td></tr>
          <tr><td style="padding:8px 0;color:#666;">Bupa</td><td style="padding:8px 0;">${data.bupa}</td></tr>
          <tr><td style="padding:8px 0;color:#666;">Payment</td><td style="padding:8px 0;font-weight:600;color:${data.payNow ? '#16a34a' : '#d97706'};">${data.payNow ? '✅ Pay now (Stripe)' : '⏳ Pay later (invoice)'}</td></tr>
        </table>
      </div>
    `,
  })
}
