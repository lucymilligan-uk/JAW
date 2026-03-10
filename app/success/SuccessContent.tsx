'use client'

import { useSearchParams } from 'next/navigation'
import Link from 'next/link'

export default function SuccessContent() {
  const params = useSearchParams()
  const name = params.get('name') ?? ''
  const company = params.get('company') ?? ''
  const payNow = params.get('payNow') === 'true'

  return (
    <div className="min-h-screen bg-jaaq-black flex flex-col items-center justify-center px-8 text-center">
      {/* Check mark */}
      <div className="w-14 h-14 bg-jaaq-red flex items-center justify-center text-2xl mb-7">
        ✓
      </div>

      <h1 className="heading text-jaaq-white mb-4" style={{ fontSize: 'clamp(40px,6vw,64px)' }}>
        YOU'RE
        <br />
        <span className="text-jaaq-red">ALL SET.</span>
      </h1>

      <p className="font-body text-jaaq-platinum text-[17px] max-w-md leading-relaxed mb-3">
        Thanks{name ? `, ${name.split(' ')[0]}` : ''}. We've got everything we need
        {company ? ` for ${company}` : ''}.
      </p>

      <p className="font-body text-jaaq-grey text-[15px] max-w-md leading-relaxed mb-10">
        {payNow
          ? `Payment confirmed. Your JAAQ at Work will be ready within 2 working days — we'll send a link to your email.`
          : `We'll be in touch within 2 working days to confirm your setup and send over an invoice.`}
      </p>

      {/* Next steps */}
      <div className="border border-[#2a2a2a] px-8 py-5 max-w-sm w-full text-left mb-10">
        <p className="font-body text-jaaq-grey text-xs uppercase tracking-[2px] mb-3">
          What happens next
        </p>
        {[
          'We set up your branded JAAQ at Work',
          'You get a link to share with your team',
          "Employees sign up with their work email — that's it",
        ].map((t, i) => (
          <div key={i} className="flex gap-2.5 mb-2">
            <span className="text-jaaq-red text-sm shrink-0">→</span>
            <p className="font-body text-jaaq-platinum text-sm">{t}</p>
          </div>
        ))}
      </div>

      <Link
        href="/"
        className="font-body text-jaaq-grey text-sm border border-[#2a2a2a] px-6 py-3 hover:border-jaaq-grey transition-colors"
      >
        Back to home
      </Link>
    </div>
  )
}
