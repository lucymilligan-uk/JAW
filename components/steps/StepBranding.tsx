import { useRef } from 'react'
import { SEAT_OPTIONS, type FormData } from '@/types'

const labelCls =
  'block text-[11px] font-semibold text-jaaq-grey uppercase tracking-[2px] mb-2'

function ColourPicker({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (v: string) => void
}) {
  const pickerRef = useRef<HTMLInputElement>(null)

  // Strip # for the text box, enforce max 6 hex chars
  const hexOnly = value.replace('#', '')

  function handleText(raw: string) {
    const cleaned = raw.replace(/[^0-9a-fA-F]/g, '').slice(0, 6)
    onChange(`#${cleaned}`)
  }

  return (
    <div>
      <label className={labelCls}>{label}</label>
      {/* Clicking anywhere opens the native colour palette */}
      <div
        className="flex items-center border border-[#2a2a2a] bg-[#111] overflow-hidden cursor-pointer hover:border-[#444] transition-colors"
        onClick={() => pickerRef.current?.click()}
      >
        {/* Colour swatch */}
        <div
          className="w-11 h-11 shrink-0 border-r border-[#2a2a2a]"
          style={{ backgroundColor: value }}
        />
        {/* Hidden native picker */}
        <input
          ref={pickerRef}
          type="color"
          value={value}
          onChange={e => onChange(e.target.value)}
          className="sr-only"
          tabIndex={-1}
        />
        {/* Fixed # prefix + hex text input */}
        <div className="flex items-center flex-1 px-3 gap-1">
          <span className="font-body text-jaaq-grey text-xs select-none">#</span>
          <input
            className="bg-transparent text-jaaq-white text-xs tracking-widest font-body outline-none w-full uppercase"
            value={hexOnly}
            onChange={e => handleText(e.target.value)}
            onClick={e => e.stopPropagation()}
            placeholder="E50F38"
            maxLength={6}
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  )
}

export default function StepBranding({
  form,
  update,
}: {
  form: FormData
  update: (k: keyof FormData, v: any) => void
}) {
  const selected = SEAT_OPTIONS.find(s => s.value === form.seats)
  const isTalk = form.seats === '500+'

  return (
    <div>
      <h1 className="heading text-[40px] text-jaaq-white mb-2">ALMOST DONE</h1>
      <p className="font-body text-jaaq-grey text-[15px] mb-9">
        One last thing — helps us tailor your setup.
      </p>
      <div className="flex flex-col gap-8">

        {/* Branding */}
        <div>
          <label className={labelCls}>
            Your branding{' '}
            <span className="font-normal normal-case tracking-normal text-jaaq-grey">
              — optional
            </span>
          </label>
          <p className="font-body text-jaaq-grey text-xs mb-4">
            Upload your logo and brand colours and we'll spin up a personalised site for your
            team. You can always add this later.
          </p>
          <div className="flex flex-col gap-3">
            {/* Logo upload */}
            <label
              htmlFor="logo"
              className="border border-dashed border-[#2a2a2a] px-5 py-4 flex items-center justify-between cursor-pointer hover:border-[#444] transition-colors"
            >
              <span
                className={`font-body text-sm ${
                  form.logo ? 'text-jaaq-white' : 'text-jaaq-grey'
                }`}
              >
                {form.logo ? `✓ ${form.logo.name}` : 'Upload logo'}
              </span>
              <span className="font-body text-jaaq-red text-sm">Browse</span>
              <input
                id="logo"
                type="file"
                accept="image/*,.svg"
                className="hidden"
                onChange={e => update('logo', e.target.files?.[0] ?? null)}
              />
            </label>

            {/* Colour pickers */}
            <div className="grid grid-cols-2 gap-3">
              <ColourPicker
                label="Primary colour"
                value={form.primaryColor}
                onChange={v => update('primaryColor', v)}
              />
              <ColourPicker
                label="Secondary colour"
                value={form.secondaryColor}
                onChange={v => update('secondaryColor', v)}
              />
            </div>
          </div>
        </div>

        {/* Payment */}
        <div>
          <label className={labelCls}>Payment</label>
          {isTalk ? (
            <p className="font-body text-jaaq-platinum text-sm py-2">
              We'll send over a tailored quote for your team within 2 working days.
            </p>
          ) : (
            <div className="flex flex-col gap-2">
              {[
                {
                  v: false,
                  l: `Pay later — we'll invoice you after setup (£${selected?.price}/mo)`,
                },
                {
                  v: true,
                  l: `Pay now — get started immediately (£${selected?.price}/mo)`,
                },
              ].map(o => (
                <button
                  key={String(o.v)}
                  onClick={() => update('payNow', o.v)}
                  className={`border px-4 py-3.5 text-left flex items-center gap-3 cursor-pointer transition-colors ${
                    form.payNow === o.v
                      ? 'border-jaaq-red bg-jaaq-red/5'
                      : 'border-[#2a2a2a] bg-[#0a0a0b] hover:border-[#444]'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      form.payNow === o.v ? 'border-jaaq-red' : 'border-[#444]'
                    }`}
                  >
                    {form.payNow === o.v && (
                      <div className="w-1.5 h-1.5 rounded-full bg-jaaq-red" />
                    )}
                  </div>
                  <span className="font-body text-jaaq-white text-sm">{o.l}</span>
                </button>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
