import { MapPin, Users } from 'lucide-react'
import StatusBadge from '../ui/StatusBadge'

export default function IncidentCard({ incident, selected = false, onSelect }) {
  const classes = `w-full rounded-2xl border p-4 text-left transition-colors ${
    selected
      ? 'border-teal bg-teal-light/60 shadow-[var(--shadow-card)]'
      : 'border-navy/10 bg-white hover:border-navy/20'
  }`

  const content = (
    <>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-wide text-muted">{incident.id}</p>
          <h3 className="mt-1 text-sm font-semibold text-navy">{incident.title}</h3>
        </div>
        <StatusBadge status={incident.status} />
      </div>
      <p className="mt-3 flex items-start gap-2 text-sm text-muted">
        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
        {incident.location}
      </p>
      <p className="mt-2 flex items-center gap-2 text-sm text-muted">
        <Users className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
        {incident.participantCount} participants in this sample room
      </p>
    </>
  )

  if (onSelect) {
    return (
      <button type="button" className={classes} onClick={() => onSelect(incident.id)}>
        {content}
      </button>
    )
  }

  return <article className={classes}>{content}</article>
}
