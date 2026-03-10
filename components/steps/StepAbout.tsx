import type { OnboardingForm, FormUpdater } from '@/types'

const fieldCls =
  'w-full bg-[#111] border border-[#2a2a2a] text-jaaq-white px-4 py-3.5 text-sm font-body outline-none focus:border-jaaq-red transition-colors placeholder:text-[#3a3a3a]'
const labelCls =
  'block text-[11px] font-semibold text-jaaq-grey uppercase tracking-[2px] mb-2'

export default function StepAbout({
  form,
  update,
}: {
  form: OnboardingForm
  update: FormUpdater
}) {
  return (
    <div>
      <h1 className="heading text-[40px] text-jaaq-white mb-2">ABOUT YOU</h1>
      <p className="font-body text-jaaq-grey text-[15px] mb-9">
        Quick to fill in — no lengthy brief, no sales process.
      </p>
      <div className="flex flex-col gap-5">
        <div>
          <label className={labelCls}>Your name</label>
          <input
            className={fieldCls}
            placeholder="Sarah Jones"
            value={form.name}
            onChange={e => update('name', e.target.value)}
          />
        </div>
        <div>
          <label className={labelCls}>Work email</label>
          <input
            type="email"
            className={fieldCls}
            placeholder="sarah@company.com"
            value={form.email}
            onChange={e => update('email', e.target.value)}
          />
        </div>
        <div>
          <label className={labelCls}>Company name</label>
          <input
            className={fieldCls}
            placeholder="Tesco PLC"
            value={form.company}
            onChange={e => update('company', e.target.value)}
          />
        </div>
        <div>
          <label className={labelCls}>
            Your role{' '}
            <span className="font-normal normal-case tracking-normal text-jaaq-grey">
              (optional)
            </span>
          </label>
          <input
            className={fieldCls}
            placeholder="Head of People / HR Director"
            value={form.role}
            onChange={e => update('role', e.target.value)}
          />
        </div>
      </div>
    </div>
  )
}
