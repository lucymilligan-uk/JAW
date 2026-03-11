import {
  SEAT_OPTIONS,
  BUPA_OPTIONS,
  WL_PRICE,
  BR_PRICE,
  type OnboardingForm,
  type FormUpdater,
} from '@/types'

const labelCls =
  'block text-[11px] font-semibold text-jaaq-grey uppercase tracking-[2px] mb-2'

export default function StepTeam({
  form,
  update,
}: {
  form: OnboardingForm
  update: FormUpdater
}) {
  const selected = SEAT_OPTIONS.find(s => s.value === form.seats)
  const isTalk = form.seats === '2000+'
  const count = selected?.count ?? null

  const wlCost = count ? `£${(count * WL_PRICE).toLocaleString()}/mo` : null
  const brCost = count ? `£${(count * BR_PRICE).toLocaleString()}/mo` : null

  return (
    <div>
      <h1 className="heading text-[40px] text-jaaq-white mb-2">YOUR TEAM</h1>
      <p className="font-body text-jaaq-grey text-[15px] mb-9">
        This helps us set up the right configuration — takes 60 seconds.
      </p>
      <div className="flex flex-col gap-7">

        {/* Seat count */}
        <div>
          <label className={labelCls}>How many people do you want to cover?</label>
          <p className="font-body text-jaaq-grey text-xs mb-3">
            Minimum 200 people. From £2.50 per person per month.
          </p>
          <div className="grid grid-cols-3 gap-2">
            {SEAT_OPTIONS.map(s => (
              <button
                key={s.value}
                onClick={() => update('seats', s.value)}
                className={`border p-4 text-center transition-colors cursor-pointer ${
                  form.seats === s.value
                    ? 'border-jaaq-red bg-jaaq-red/5'
                    : 'border-[#2a2a2a] bg-[#0a0a0b] hover:border-[#444]'
                }`}
              >
                <div
                  className={`heading text-[18px] ${
                    form.seats === s.value ? 'text-jaaq-red' : 'text-jaaq-white'
                  }`}
                >
                  {s.label}
                </div>
                <div className="font-body text-jaaq-grey text-xs mt-1">
                  {s.count ? `from £${(s.count * WL_PRICE).toLocaleString()}/mo` : "Let's talk"}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Bupa question */}
        <div>
          <label className={labelCls}>
            Does any part of your workforce already get JAAQ at Work through Bupa?
          </label>
          <div className="flex flex-col gap-2">
            {BUPA_OPTIONS.map(o => (
              <button
                key={o.value}
                onClick={() => update('bupa', o.value)}
                className={`border px-4 py-3.5 text-left flex items-center gap-3 cursor-pointer transition-colors ${
                  form.bupa === o.value
                    ? 'border-jaaq-red bg-jaaq-red/5'
                    : 'border-[#2a2a2a] bg-[#0a0a0b] hover:border-[#444]'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    form.bupa === o.value ? 'border-jaaq-red' : 'border-[#444]'
                  }`}
                >
                  {form.bupa === o.value && (
                    <div className="w-1.5 h-1.5 rounded-full bg-jaaq-red" />
                  )}
                </div>
                <span className="font-body text-jaaq-white text-sm">{o.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tier selection */}
        {!isTalk && (
          <div>
            <label className={labelCls}>Choose your setup</label>
            <p className="font-body text-jaaq-grey text-xs mb-3">
              Both plans include the full JAAQ at Work content library and employee access.
            </p>
            <div className="grid grid-cols-2 gap-3">

              {/* White-label card */}
              <button
                onClick={() => update('tier', 'white-label')}
                className={`border p-4 text-left transition-colors cursor-pointer flex flex-col gap-3 ${
                  form.tier === 'white-label'
                    ? 'border-jaaq-red bg-jaaq-red/5'
                    : 'border-[#2a2a2a] bg-[#0a0a0b] hover:border-[#444]'
                }`}
              >
                <div>
                  <div className="heading text-[15px] text-jaaq-white mb-1">Shared instance</div>
                  <div className="font-body text-jaaq-grey text-xs leading-relaxed">
                    Your team accesses JAAQ at Work on a shared platform. Simple and cost-effective.
                  </div>
                </div>
                <ul className="flex flex-col gap-1">
                  {[
                    'Full content library',
                    'Work email sign-in',
                    'Usage reporting by JAAQ',
                  ].map(f => (
                    <li key={f} className="font-body text-jaaq-platinum text-xs flex items-start gap-1.5">
                      <span className="text-jaaq-red mt-0.5">✓</span> {f}
                    </li>
                  ))}
                  {['Custom branding', 'Dedicated analytics'].map(f => (
                    <li key={f} className="font-body text-[#444] text-xs flex items-start gap-1.5 line-through">
                      <span className="mt-0.5">✗</span> {f}
                    </li>
                  ))}
                </ul>
                <div className="font-body text-jaaq-grey text-xs mt-auto pt-1 border-t border-[#1a1a1a]">
                  {wlCost ? (
                    <span className="heading text-[18px] text-jaaq-white">{wlCost}</span>
                  ) : (
                    '£2.50 / person / month'
                  )}
                </div>
              </button>

              {/* Branded card */}
              <button
                onClick={() => update('tier', 'branded')}
                className={`border p-4 text-left transition-colors cursor-pointer flex flex-col gap-3 relative ${
                  form.tier === 'branded'
                    ? 'border-jaaq-red bg-jaaq-red/5'
                    : 'border-[#2a2a2a] bg-[#0a0a0b] hover:border-[#444]'
                }`}
              >
                <div className="absolute top-0 right-0 bg-jaaq-red px-2 py-0.5">
                  <span className="heading text-jaaq-white" style={{ fontSize: '8px', letterSpacing: '2px' }}>
                    RECOMMENDED
                  </span>
                </div>
                <div>
                  <div className="heading text-[15px] text-jaaq-white mb-1">Your own instance</div>
                  <div className="font-body text-jaaq-grey text-xs leading-relaxed">
                    A dedicated, fully branded JAAQ at Work — your logo, your colours, your data.
                  </div>
                </div>
                <ul className="flex flex-col gap-1">
                  {[
                    'Full content library',
                    'Work email sign-in',
                    'Custom logo & brand colours',
                    'Dedicated branded instance',
                    'Your own analytics dashboard',
                  ].map(f => (
                    <li key={f} className="font-body text-jaaq-platinum text-xs flex items-start gap-1.5">
                      <span className="text-jaaq-red mt-0.5">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <div className="font-body text-jaaq-grey text-xs mt-auto pt-1 border-t border-[#1a1a1a]">
                  {brCost ? (
                    <span className="heading text-[18px] text-jaaq-white">{brCost}</span>
                  ) : (
                    '£3.50 / person / month'
                  )}
                </div>
              </button>

            </div>

            {/* Live price estimate */}
            {form.tier && count && (
              <div className="mt-3 px-4 py-3 border border-jaaq-red bg-jaaq-red/5 flex justify-between items-center">
                <span className="font-body text-jaaq-platinum text-sm">
                  Estimated monthly cost
                </span>
                <span className="heading text-[20px] text-jaaq-red">
                  {form.tier === 'branded' ? brCost : wlCost}
                </span>
              </div>
            )}
          </div>
        )}

        {/* 2000+ — quote flow */}
        {isTalk && (
          <div className="px-4 py-4 border border-[#2a2a2a] bg-[#0a0a0b]">
            <p className="font-body text-jaaq-platinum text-sm">
              For teams over 2,000 we'll put together a tailored quote. Submit this form and we'll
              be in touch within 2 working days.
            </p>
          </div>
        )}

      </div>
    </div>
  )
}
