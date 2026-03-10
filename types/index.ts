export interface OnboardingForm {
  // Step 1
  name: string
  email: string
  company: string
  role: string
  // Step 2
  seats: string
  bupa: string
  // Step 3
  logo: File | null
  primaryColor: string
  secondaryColor: string
  payNow: boolean | null
}

// Generic updater — value type is inferred from the key
export type FormUpdater = <K extends keyof OnboardingForm>(
  key: K,
  value: OnboardingForm[K]
) => void

export interface Registration extends Omit<OnboardingForm, 'logo'> {
  logo_url?: string
  monthly_cost?: number
  stripe_session_id?: string
  status: 'pending' | 'active' | 'payment_pending'
}

export const SEAT_OPTIONS = [
  { value: '10',   label: '10 people',   price: 20  },
  { value: '25',   label: '25 people',   price: 50  },
  { value: '50',   label: '50 people',   price: 100 },
  { value: '100',  label: '100 people',  price: 200 },
  { value: '250',  label: '250 people',  price: 500 },
  { value: '500+', label: '500+ people', price: null },
] as const

export const BUPA_OPTIONS = [
  { value: 'yes-some', label: 'Yes — some employees get it through Bupa PMI, but not all' },
  { value: 'yes-all',  label: 'Yes — most of our workforce is covered through Bupa' },
  { value: 'no',       label: "No — we don't have a Bupa arrangement" },
  { value: 'unsure',   label: 'Not sure' },
] as const
