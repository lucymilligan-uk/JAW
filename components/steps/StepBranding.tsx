import { useRef, useState, useEffect } from 'react'
import {
  SEAT_OPTIONS,
  WL_PRICE,
  BR_PRICE,
  type OnboardingForm,
  type FormUpdater,
} from '@/types'

const labelCls =
  'block text-[11px] font-semibold text-jaaq-grey uppercase tracking-[2px] mb-2'

function toSafeColor(value: string): string {
  return /^#[0-9a-fA-F]{6}$/.test(value) ? value : '#000000'
}

// ─── Colour Picker ────────────────────────────────────────────────────────────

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
  const hexOnly = value.replace('#', '')

  function handleText(raw: string) {
    const cleaned = raw.replace(/[^0-9a-fA-F]/g, '').slice(0, 6)
    onChange(`#${cleaned}`)
  }

  return (
    <div>
      <label className={labelCls}>{label}</label>
      <div
        className="flex items-center border border-[#2a2a2a] bg-[#111] overflow-hidden cursor-pointer hover:border-[#444] transition-colors"
        onClick={() => pickerRef.current?.click()}
      >
        <div
          className="w-11 h-11 shrink-0 border-r border-[#2a2a2a]"
          style={{ backgroundColor: toSafeColor(value) }}
        />
        <input
          ref={pickerRef}
          type="color"
          value={toSafeColor(value)}
          onChange={e => onChange(e.target.value)}
          className="sr-only"
          tabIndex={-1}
        />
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

// ─── Brand Preview ────────────────────────────────────────────────────────────

function BrandPreview({
  logo,
  primaryColor,
  company,
}: {
  logo: File | null
  primaryColor: string
  company: string
}) {
  const [logoUrl, setLogoUrl] = useState<string | null>(null)

  useEffect(() => {
    if (!logo) { setLogoUrl(null); return }
    const url = URL.createObjectURL(logo)
    setLogoUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [logo])

  const safeP = toSafeColor(primaryColor)

  return (
    <div>
      <label className={labelCls}>Brand preview</label>
      <p className="font-body text-jaaq-grey text-xs mb-3">
        How your branded JAAQ at Work portal will look.
      </p>

      {/* Platform shell */}
      <div className="border border-[#2a2a2a] overflow-hidden bg-[#0D0D0E] select-none">

        {/* Nav */}
        <nav className="px-4 py-2.5 flex items-center justify-between border-b border-[#ffffff08]">
          <span className="heading text-jaaq-white leading-none" style={{ fontSize: '13px', letterSpacing: '2px' }}>
            JAAQ
          </span>
          <div className="w-6 h-6 rounded-full border border-[#2a2a2a] flex items-center justify-center">
            <span className="font-body text-jaaq-grey" style={{ fontSize: '9px' }}>Q</span>
          </div>
        </nav>

        {/* Hero */}
        <div
          className="px-4 py-5 flex flex-col justify-between"
          style={{
            minHeight: '160px',
            background: `radial-gradient(ellipse at -5% 50%, ${safeP}75 0%, ${safeP}20 40%, #0D0D0E 65%)`,
          }}
        >
          {/* Logo lockup: [client logo OR company name] | JAAQ AT WORK */}
          <div className="flex items-center gap-2.5 mb-5">
            {/* Left: logo when uploaded, company name as text mark when not */}
            {logoUrl ? (
              <img src={logoUrl} alt="Your logo" className="h-6 max-w-[64px] object-contain" />
            ) : company ? (
              <span
                className="heading text-jaaq-white"
                style={{ fontSize: '11px', letterSpacing: '3px', lineHeight: 1 }}
              >
                {company.toUpperCase()}
              </span>
            ) : (
              <div
                className="h-5 px-2 flex items-center"
                style={{ border: '1px dashed rgba(255,255,255,0.15)' }}
              >
                <span className="font-body uppercase" style={{ fontSize: '6px', color: 'rgba(255,255,255,0.2)', letterSpacing: '1px' }}>
                  Your logo
                </span>
              </div>
            )}
            {/* Divider — stretches to match the taller side automatically */}
            <div className="self-stretch w-px bg-white/20" />
            {/* Right: JAAQ AT WORK */}
            <div className="flex flex-col leading-none" style={{ gap: '3px' }}>
              <span className="heading text-jaaq-white" style={{ fontSize: '13px', letterSpacing: '3px', lineHeight: 1 }}>
                JAAQ
              </span>
              <span className="heading" style={{ fontSize: '6.5px', letterSpacing: '3px', lineHeight: 1, color: 'rgba(255,255,255,0.45)' }}>
                AT WORK
              </span>
            </div>
          </div>

          {/* Headline */}
          <div>
            <h2 className="heading text-jaaq-white leading-[1]" style={{ fontSize: 'clamp(16px, 3.5vw, 22px)' }}>
              MENTAL HEALTH
            </h2>
            <h2 className="heading leading-[1]" style={{ fontSize: 'clamp(16px, 3.5vw, 22px)', color: safeP }}>
              INFORMATION,
            </h2>
            <h2 className="heading leading-[1] mb-2" style={{ fontSize: 'clamp(16px, 3.5vw, 22px)', color: safeP }}>
              MADE REAL.
            </h2>
            <p className="font-body text-jaaq-grey leading-snug" style={{ fontSize: '9px', maxWidth: '200px' }}>
              Real life answers from world-leading doctors, experts and people with lived experience.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 py-2 border-t border-[#ffffff06] flex justify-end">
          <span className="font-body uppercase" style={{ fontSize: '8px', color: '#2a2a2a', letterSpacing: '2px' }}>
            Powered by JAAQ
          </span>
        </div>

      </div>
    </div>
  )
}

// ─── Step ─────────────────────────────────────────────────────────────────────

export default function StepBranding({
  form,
  update,
}: {
  form: OnboardingForm
  update: FormUpdater
}) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [logoWarning, setLogoWarning] = useState<'dark' | null>(null)
  const [converting, setConverting] = useState(false)

  const selected = SEAT_OPTIONS.find(s => s.value === form.seats)
  const isTalk = form.seats === '2000+'
  const isBranded = form.tier === 'branded'
  const pricePerHead = isBranded ? BR_PRICE : WL_PRICE
  const monthlyCost = selected?.count
    ? `£${(selected.count * pricePerHead).toLocaleString()}/mo`
    : null

  // Detect dark/black logos
  useEffect(() => {
    if (!form.logo || !isBranded) { setLogoWarning(null); return }
    const url = URL.createObjectURL(form.logo)
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = img.naturalWidth
      canvas.height = img.naturalHeight
      const ctx = canvas.getContext('2d')!
      ctx.drawImage(img, 0, 0)
      const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height)
      let total = 0, count = 0
      for (let i = 0; i < data.length; i += 4) {
        if (data[i + 3] > 20) { // skip transparent pixels
          total += 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]
          count++
        }
      }
      URL.revokeObjectURL(url)
      setLogoWarning(count > 0 && total / count < 60 ? 'dark' : null)
    }
    img.onerror = () => URL.revokeObjectURL(url)
    img.src = url
  }, [form.logo, isBranded])

  function convertLogoToWhite() {
    if (!form.logo) return
    setConverting(true)
    const url = URL.createObjectURL(form.logo)
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = img.naturalWidth
      canvas.height = img.naturalHeight
      const ctx = canvas.getContext('2d')!
      ctx.drawImage(img, 0, 0)
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const { data } = imageData
      for (let i = 0; i < data.length; i += 4) {
        if (data[i + 3] > 20) {
          data[i] = 255
          data[i + 1] = 255
          data[i + 2] = 255
        }
      }
      ctx.putImageData(imageData, 0, 0)
      canvas.toBlob(blob => {
        URL.revokeObjectURL(url)
        if (!blob) { setConverting(false); return }
        update('logo', new File([blob], 'logo-white.png', { type: 'image/png' }))
        setLogoWarning(null)
        setConverting(false)
      }, 'image/png')
    }
    img.onerror = () => { URL.revokeObjectURL(url); setConverting(false) }
    img.src = url
  }

  return (
    <div>
      <h1 className="heading text-[40px] text-jaaq-white mb-2">ALMOST DONE</h1>
      <p className="font-body text-jaaq-grey text-[15px] mb-9">
        One last thing — helps us tailor your setup.
      </p>
      <div className="flex flex-col gap-8">

        {/* Branding inputs — branded tier only */}
        <div>
          <label className={labelCls}>
            Your branding
            {!isBranded && (
              <span className="font-normal normal-case tracking-normal text-jaaq-grey">
                {' '}— not included in shared instance
              </span>
            )}
          </label>

          {isBranded ? (
            <>
              <p className="font-body text-jaaq-grey text-xs mb-4">
                Upload your logo and brand colour and we'll spin up your dedicated branded
                instance. You can always add this later.
              </p>
              <div className="flex flex-col gap-3">

                {/* Logo upload */}
                <label
                  htmlFor="logo"
                  className={`border border-dashed px-5 py-4 flex items-center justify-between cursor-pointer transition-colors ${
                    logoWarning === 'dark'
                      ? 'border-amber-600 bg-amber-950/20'
                      : 'border-[#2a2a2a] hover:border-[#444]'
                  }`}
                >
                  <span className={`font-body text-sm ${form.logo ? 'text-jaaq-white' : 'text-jaaq-grey'}`}>
                    {form.logo ? `✓ ${form.logo.name}` : 'Upload logo'}
                  </span>
                  <span className="font-body text-jaaq-red text-sm">Browse</span>
                  <input
                    ref={fileInputRef}
                    id="logo"
                    type="file"
                    accept="image/*,.svg"
                    className="hidden"
                    onChange={e => update('logo', e.target.files?.[0] ?? null)}
                  />
                </label>

                {/* Dark logo warning */}
                {logoWarning === 'dark' && (
                  <div className="border border-amber-600/50 bg-amber-950/20 px-4 py-4 flex flex-col gap-3">
                    <p className="font-body text-amber-400 text-sm leading-relaxed">
                      Your logo appears to be dark or black. It may not be visible against the
                      platform's dark background.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={convertLogoToWhite}
                        disabled={converting}
                        className="font-body text-xs px-3 py-2 bg-jaaq-white text-jaaq-black hover:bg-jaaq-platinum transition-colors disabled:opacity-50 cursor-pointer"
                      >
                        {converting ? 'Converting...' : 'Convert to white'}
                      </button>
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="font-body text-xs px-3 py-2 border border-[#2a2a2a] text-jaaq-grey hover:border-[#444] hover:text-jaaq-white transition-colors cursor-pointer"
                      >
                        Upload a different logo
                      </button>
                      <button
                        onClick={() => setLogoWarning(null)}
                        className="font-body text-xs px-3 py-2 text-[#555] hover:text-jaaq-grey transition-colors cursor-pointer"
                      >
                        Use anyway
                      </button>
                    </div>
                  </div>
                )}

                <ColourPicker
                  label="Brand colour"
                  value={form.primaryColor}
                  onChange={v => update('primaryColor', v)}
                />
              </div>
            </>
          ) : (
            <div className="border border-[#2a2a2a] bg-[#0a0a0b] px-4 py-4">
              <p className="font-body text-jaaq-grey text-sm leading-relaxed">
                Custom branding is available on the{' '}
                <span className="text-jaaq-white">Your own instance</span> plan. Go back to
                Step 2 to upgrade and add your logo and brand colours.
              </p>
            </div>
          )}
        </div>

        {/* Live brand preview — branded tier only */}
        {isBranded && (
          <BrandPreview
            logo={form.logo}
            primaryColor={form.primaryColor}
            company={form.company}
          />
        )}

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
                { v: false, l: `Pay later — we'll invoice you after setup${monthlyCost ? ` (${monthlyCost})` : ''}` },
                { v: true,  l: `Pay now — get started immediately${monthlyCost ? ` (${monthlyCost})` : ''}` },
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
