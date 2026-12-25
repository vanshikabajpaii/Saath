import { Info } from 'lucide-react'

export default function PrototypeBanner() {
  return (
    <div className="bg-navy text-white">
      <p className="mx-auto flex max-w-6xl items-start gap-2 px-4 py-2.5 text-xs leading-relaxed sm:items-center sm:text-sm">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal sm:mt-0" aria-hidden="true" />
        <span>
          Simulated prototype. SAATH does not contact emergency services, dispatch
          ambulances, or confirm hospital availability. In a real emergency, call your
          local emergency number.
        </span>
      </p>
    </div>
  )
}
