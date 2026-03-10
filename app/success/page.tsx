import { Suspense } from 'react'
import SuccessContent from './SuccessContent'

export default function SuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-jaaq-black flex items-center justify-center">
          <div className="heading text-jaaq-grey text-[14px] tracking-[4px]">LOADING...</div>
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  )
}
