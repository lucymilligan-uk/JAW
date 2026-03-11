export type Tier = 'white-label' | 'branded' | ''

export interface OnboardingForm {
  // Step 1
  name: string
  email: string
  company: string
  role: string
  // Step 2
  seats: string
  bupa: string
  tier: Tier
  // Step 3
  logo: File | null
  primaryColor: string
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

// Per-head monthly prices
export const WL_PRICE = 2.5
export const BR_PRICE = 3.5

export const SEAT_OPTIONS = [
  { value: '200',   label: '200 people',    count: 200  },
  { value: '300',   label: '300 people',    count: 300  },
  { value: '500',   label: '500 people',    count: 500  },
  { value: '1000',  label: '1,000 people',  count: 1000 },
  { value: '2000',  label: '2,000 people',  count: 2000 },
  { value: '2000+', label: '2,000+ people', count: null },
] as const

export const BUPA_OPTIONS = [
  { value: 'yes-some', label: 'Yes — some employees get it through Bupa PMI, but not all' },
  { value: 'yes-all',  label: 'Yes — most of our workforce is covered through Bupa' },
  { value: 'no',       label: "No — we don't have a Bupa arrangement" },
  { value: 'unsure',   label: 'Not sure' },
] as const
