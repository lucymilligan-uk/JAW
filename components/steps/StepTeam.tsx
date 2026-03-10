import { SEAT_OPTIONS, BUPA_OPTIONS, type OnboardingForm, type FormUpdater } from '@/types'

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
            Rough number is fine — £2 per person per month.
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
                  className={`heading text-[22px] ${
                    form.seats === s.value ? 'text-jaaq-red' : 'text-jaaq-white'
                  }`}
                >
                  {s.label}
                </div>
                <div className="font-body text-jaaq-grey text-xs mt-1">
                  {s.price ? `£${s.price}/mo` : "Let's talk"}
                </div>
              </button>
            ))}
          </div>

          {selected?.price && (
            <div className="mt-3 px-4 py-3 border border-jaaq-red bg-jaaq-red/5 flex justify-between items-center">
              <span className="font-body text-jaaq-platinum text-sm">
                Estimated monthly cost
              </span>
              <span className="heading text-[20px] text-jaaq-red">
                £{selected.price}/mo
              </span>
            </div>
          )}
          {form.seats === '500+' && (
            <div className="mt-3 px-4 py-3 border border-jaaq-red bg-jaaq-red/5">
              <span className="font-body text-jaaq-platinum text-sm">
                We'll put together a tailored quote for your team size.
              </span>
            </div>
          )}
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

      </div>
    </div>
  )
}
