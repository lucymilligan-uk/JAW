import Link from 'next/link'
import { SEAT_OPTIONS, WL_PRICE, BR_PRICE } from '@/types'

export default function Home() {
  return (
    <div className="bg-jaaq-black min-h-screen">
      {/* Navbar */}
      <nav className="px-8 py-5 flex items-center justify-between border-b border-[#1a1a1a]">
        <span className="heading text-[20px]">
          JAAQ <span className="text-jaaq-red">AT WORK</span>
        </span>
        <Link
          href="/get-started"
          className="font-body border border-[#2a2a2a] text-jaaq-platinum text-sm px-5 py-2 hover:border-jaaq-grey transition-colors"
        >
          Get started
        </Link>
      </nav>

      {/* Hero */}
      <section
        className="max-w-4xl mx-auto px-8 py-20 text-center"
        style={{ background: 'radial-gradient(ellipse at 50% 60%, #2a0a10 0%, #0D0D0E 70%)' }}
      >
        <p className="font-body text-jaaq-red text-xs font-semibold uppercase tracking-[4px] mb-5">
          ● No sales call. No long setup. Just your team, supported.
        </p>
        <h1
          className="heading text-jaaq-white mb-5"
          style={{ fontSize: 'clamp(52px,8vw,88px)', lineHeight: 1.05 }}
        >
          MENTAL HEALTH
          <br />
          SUPPORT FOR YOUR
          <br />
          <span className="text-jaaq-red">WHOLE WORKFORCE.</span>
        </h1>
        <p className="font-body text-jaaq-platinum text-lg leading-relaxed max-w-lg mx-auto mb-10">
          JAAQ at Work gives every employee access to expert-led mental health content — not
          just those covered by private medical insurance. Set up in minutes. No IT team
          required.
        </p>
        <Link
          href="/get-started"
          className="heading text-[20px] tracking-widest px-12 py-5 bg-jaaq-red text-jaaq-white inline-block hover:bg-red-700 transition-colors"
        >
          GET STARTED
        </Link>
        <p className="font-body text-jaaq-grey text-sm mt-4">
          From £2.50 per person per month. Minimum 200 people. Set up within 2 working days.
        </p>
      </section>

      {/* How it works */}
      <section className="border-t border-[#1a1a1a] py-16 px-8">
        <div className="max-w-3xl mx-auto">
          <p className="heading text-[13px] text-jaaq-grey tracking-[4px] text-center mb-10">
            HOW IT WORKS
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
            {[
              {
                n: '01',
                t: 'Tell us about your team',
                d: 'Fill in a short form — company name, size, and a few details. No lengthy brief required.',
              },
              {
                n: '02',
                t: 'We set you up',
                d: 'Within 2 working days, your branded JAAQ at Work is ready. No calls, no back and forth.',
              },
              {
                n: '03',
                t: 'Share with your people',
                d: 'One link. Employees sign up with their work email and get access immediately.',
              },
            ].map((s, i) => (
              <div
                key={s.n}
                className={`p-7 ${
                  i > 0 ? 'border-t md:border-t-0 md:border-l border-[#1a1a1a]' : ''
                }`}
              >
                <div className="heading text-[40px] text-[#1e1e1e] mb-2">{s.n}</div>
                <h3 className="heading text-[22px] text-jaaq-white mb-3">{s.t}</h3>
                <p className="font-body text-jaaq-grey text-sm leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Two ways to get started */}
      <section className="border-t border-[#1a1a1a] py-16 px-8">
        <div className="max-w-3xl mx-auto">
          <p className="heading text-[13px] text-jaaq-grey tracking-[4px] text-center mb-2">
            TWO WAYS TO GET STARTED
          </p>
          <p className="font-body text-jaaq-grey text-sm text-center mb-10">
            Minimum 200 people. No setup fees. Cancel any time.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* White-label */}
            <div className="border border-[#2a2a2a] p-7 flex flex-col gap-5">
              <div>
                <p className="heading text-[11px] text-jaaq-grey tracking-[3px] mb-2">SHARED INSTANCE</p>
                <h3 className="heading text-[28px] text-jaaq-white leading-tight mb-1">
                  £{WL_PRICE.toFixed(2)}
                  <span className="heading text-[14px] text-jaaq-grey"> / person / mo</span>
                </h3>
                <p className="font-body text-jaaq-grey text-sm">
                  Cost-effective access for your whole workforce, on the JAAQ at Work platform.
                </p>
              </div>
              <ul className="flex flex-col gap-2 flex-1">
                {[
                  'Full JAAQ at Work content library',
                  'Employee access via work email',
                  'Usage reporting provided by JAAQ',
                ].map(f => (
                  <li key={f} className="font-body text-jaaq-platinum text-sm flex items-start gap-2">
                    <span className="text-jaaq-red mt-0.5 shrink-0">✓</span> {f}
                  </li>
                ))}
                {['Custom branding', 'Dedicated analytics dashboard'].map(f => (
                  <li key={f} className="font-body text-[#333] text-sm flex items-start gap-2 line-through">
                    <span className="shrink-0">✗</span> {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/get-started"
                className="font-body border border-[#2a2a2a] text-jaaq-platinum text-sm px-5 py-3 text-center hover:border-jaaq-grey transition-colors"
              >
                Get started
              </Link>
            </div>

            {/* Branded */}
            <div className="border border-jaaq-red p-7 flex flex-col gap-5 relative">
              <div className="absolute top-0 right-0 bg-jaaq-red px-3 py-1">
                <span className="heading text-jaaq-white" style={{ fontSize: '9px', letterSpacing: '2px' }}>
                  RECOMMENDED
                </span>
              </div>
              <div>
                <p className="heading text-[11px] text-jaaq-red tracking-[3px] mb-2">YOUR OWN INSTANCE</p>
                <h3 className="heading text-[28px] text-jaaq-white leading-tight mb-1">
                  £{BR_PRICE.toFixed(2)}
                  <span className="heading text-[14px] text-jaaq-grey"> / person / mo</span>
                </h3>
                <p className="font-body text-jaaq-grey text-sm">
                  A dedicated, fully branded JAAQ at Work — your logo, your colours, your analytics.
                </p>
              </div>
              <ul className="flex flex-col gap-2 flex-1">
                {[
                  'Full JAAQ at Work content library',
                  'Employee access via work email',
                  'Custom logo & brand colours',
                  'Dedicated branded instance',
                  'Your own analytics dashboard',
                ].map(f => (
                  <li key={f} className="font-body text-jaaq-platinum text-sm flex items-start gap-2">
                    <span className="text-jaaq-red mt-0.5 shrink-0">✓</span> {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/get-started"
                className="heading text-[14px] tracking-widest px-5 py-3 bg-jaaq-red text-jaaq-white text-center hover:bg-red-700 transition-colors"
              >
                GET STARTED →
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Pricing callout */}
      <section className="border-t border-[#1a1a1a] py-16 px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="heading text-[13px] text-jaaq-grey tracking-[4px] mb-4">PRICING</p>
          <h2 className="heading text-[40px] text-jaaq-white mb-4">
            FROM £2.50 PER PERSON,{' '}
            <span className="text-jaaq-red">PER MONTH.</span>
          </h2>
          <p className="font-body text-jaaq-grey text-base max-w-md mx-auto">
            Minimum 200 people. No setup fees, no hidden costs. Pay monthly, cancel any time.
          </p>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2 mt-8 max-w-lg mx-auto">
            {SEAT_OPTIONS.map(s => (
              <div key={s.value} className="border border-[#2a2a2a] p-3 text-center">
                <div className="heading text-[14px] text-jaaq-white">{s.label}</div>
                <div className="font-body text-jaaq-red text-xs mt-1">
                  {s.count ? `£${(s.count * WL_PRICE).toLocaleString()}/mo` : 'POA'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted by */}
      <div className="border-t border-[#1a1a1a] py-7 px-8 text-center">
        <p className="font-body text-jaaq-grey text-xs uppercase tracking-[3px] mb-4">
          Trusted by
        </p>
        <div className="flex justify-center flex-wrap gap-10">
          {['BUPA', 'NATWEST', 'SLAM', 'TIKTOK', 'F1'].map(b => (
            <span key={b} className="heading text-[16px] text-[#2e2e2e] tracking-[4px]">
              {b}
            </span>
          ))}
        </div>
      </div>

      {/* CTA */}
      <section className="bg-jaaq-red py-16 px-8 text-center">
        <h2 className="heading text-[36px] text-jaaq-white mb-3">
          READY TO SUPPORT YOUR WHOLE TEAM?
        </h2>
        <p className="font-body text-white/70 text-base mb-7">
          Takes 2 minutes. No sales call. No lengthy onboarding.
        </p>
        <Link
          href="/get-started"
          className="heading text-[18px] tracking-widest px-10 py-4 bg-jaaq-black text-jaaq-white inline-block hover:bg-[#1a1a1a] transition-colors"
        >
          GET STARTED →
        </Link>
      </section>
    </div>
  )
}
