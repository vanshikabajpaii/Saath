import { MapPin, Phone, Info } from 'lucide-react'
import { facilities } from '../data/facilities'

export default function FacilitiesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted">
        Illustrative directory
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-navy">
        Emergency facilities
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        These cards show how capability information could be listed later. They
        do not represent confirmed live availability, ambulance response times,
        or real hospital occupancy.
      </p>

      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-coral/30 bg-coral-light px-4 py-3 text-sm text-navy">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
        Sample names, distances and phone numbers are placeholders for the
        prototype. Do not use them in a real emergency.
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {facilities.map((facility) => (
          <article
            key={facility.id}
            className="rounded-2xl border border-navy/10 bg-white p-6 shadow-[var(--shadow-card)]"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-teal">
              {facility.type}
            </p>
            <h2 className="mt-2 text-lg font-semibold text-navy">{facility.name}</h2>
            <p className="mt-3 flex items-start gap-2 text-sm text-muted">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
              {facility.location}
            </p>
            <p className="mt-2 text-sm text-muted">{facility.distanceLabel}</p>
            <p className="mt-2 flex items-center gap-2 text-sm text-muted">
              <Phone className="h-4 w-4 text-teal" />
              {facility.contact}
            </p>
            <h3 className="mt-5 text-sm font-semibold text-navy">Listed capabilities</h3>
            <ul className="mt-2 space-y-2">
              {facility.capabilities.map((item) => (
                <li key={item} className="rounded-xl bg-surface px-3 py-2 text-sm text-navy">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-muted">{facility.notes}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
