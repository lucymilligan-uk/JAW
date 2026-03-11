'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import ProgressBar from '@/components/ProgressBar'
import StepAbout from '@/components/steps/StepAbout'
import StepTeam from '@/components/steps/StepTeam'
import StepBranding from '@/components/steps/StepBranding'
import type { OnboardingForm } from '@/types'

const INITIAL: OnboardingForm = {
  name: '',
  email: '',
  company: '',
  role: '',
  seats: '',
  bupa: '',
  tier: '',
  logo: null,
  primaryColor: '#E50F38',
  payNow: null,
}

export default function GetStarted() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState<OnboardingForm>(INITIAL)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function update<K extends keyof OnboardingForm>(key: K, value: OnboardingForm[K]) {
    setForm(f => ({ ...f, [key]: value }))
  }

  async function handleSubmit() {
    setLoading(true)
    try {
      // Backend disconnected for demo — go straight to success screen
      router.push(
        `/success?name=${encodeURIComponent(form.name)}&company=${encodeURIComponent(form.company)}&payNow=${form.payNow}`
      )
    } finally {
      setLoading(false)
    }
  }

  const canNext0 = !!(form.name && form.email && form.company)
  const canNext1 = !!(form.seats && form.bupa && form.tier)
  // 2000+ seats route to quote flow, so payNow stays null — still valid to submit
  const canSubmit = form.payNow !== null || form.seats === '2000+'

  return (
    <div className="min-h-screen bg-jaaq-black">
      <nav className="px-8 py-5 flex items-center justify-between border-b border-[#1a1a1a]">
        <button
          onClick={() => router.push('/')}
          className="heading text-[18px] text-jaaq-white hover:text-jaaq-red transition-colors"
        >
          JAAQ <span className="text-jaaq-red">AT WORK</span>
        </button>
        <span className="font-body text-jaaq-grey text-sm">Step {step + 1} of 3</span>
      </nav>

      <div className="max-w-xl mx-auto px-6 py-12">
        <ProgressBar step={step} />

        {step === 0 && <StepAbout form={form} update={update} />}
        {step === 1 && <StepTeam form={form} update={update} />}
        {step === 2 && <StepBranding form={form} update={update} />}

        {error && (
          <p className="font-body text-jaaq-red text-sm mt-4 text-center">{error}</p>
        )}

        <div className="flex justify-between items-center mt-10">
          {step > 0 ? (
            <button
              onClick={() => setStep(s => s - 1)}
              className="font-body border border-[#2a2a2a] text-jaaq-grey px-6 py-3 text-sm cursor-pointer hover:border-jaaq-grey transition-colors"
            >
              ← Back
            </button>
          ) : (
            <div />
          )}

          {step < 2 ? (
            <button
              disabled={step === 0 ? !canNext0 : !canNext1}
              onClick={() => setStep(s => s + 1)}
              className="heading text-[16px] tracking-widest px-8 py-4 disabled:bg-[#1a1a1a] disabled:text-jaaq-grey disabled:cursor-not-allowed bg-jaaq-red text-jaaq-white cursor-pointer transition-colors hover:bg-red-700"
            >
              CONTINUE →
            </button>
          ) : (
            <button
              disabled={!canSubmit || loading}
              onClick={handleSubmit}
              className="heading text-[16px] tracking-widest px-8 py-4 disabled:bg-[#1a1a1a] disabled:text-jaaq-grey disabled:cursor-not-allowed bg-jaaq-red text-jaaq-white cursor-pointer transition-colors hover:bg-red-700"
            >
              {loading ? 'SUBMITTING...' : form.payNow ? 'PAY & GET STARTED →' : form.seats === '2000+' ? 'REQUEST A QUOTE →' : 'SUBMIT →'}
            </button>
          )}
        </div>

        <p className="font-body text-jaaq-grey text-xs text-center mt-5">
          No sales call. We'll have you set up within 2 working days.
        </p>
      </div>
    </div>
  )
}
