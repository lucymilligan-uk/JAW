const STEPS = ['About You', 'Your Team', 'Branding & Payment']

export default function ProgressBar({ step }: { step: number }) {
  return (
    <div className="mb-10">
      <div className="flex gap-1 mb-3">
        {[0, 1, 2].map(i => (
          <div
            key={i}
            className={`flex-1 h-0.5 transition-colors duration-300 ${
              i <= step ? 'bg-jaaq-red' : 'bg-[#2a2a2a]'
            }`}
          />
        ))}
      </div>
      <div className="flex justify-between">
        {STEPS.map((label, i) => (
          <span
            key={label}
            className={`font-body text-[10px] uppercase tracking-[1.5px] transition-colors ${
              i === step ? 'text-jaaq-red' : i < step ? 'text-jaaq-grey' : 'text-[#2a2a2a]'
            }`}
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}
