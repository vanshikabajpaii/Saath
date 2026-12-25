import { useState } from 'react'
import { Link } from 'react-router-dom'
import { incidents } from '../data/incidents'
import IncidentCard from '../components/incident/IncidentCard'
import Timeline from '../components/incident/Timeline'
import StatusBadge from '../components/ui/StatusBadge'
import DashboardSidebar from '../components/layout/DashboardSidebar'
import EmptyState from '../components/ui/EmptyState'
import { Inbox } from 'lucide-react'

export default function ResponderPage() {
  const [selectedId, setSelectedId] = useState(incidents[0].id)
  const selected = incidents.find((incident) => incident.id === selectedId)

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted">
          Simulated responder dashboard
        </p>
        <h1 className="mt-1 font-display text-3xl font-semibold text-navy">
          Active sample incidents
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          This view is for walking through coordination. The list does not refresh
          from a server, and status changes are not live.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] xl:grid-cols-[220px_minmax(0,0.9fr)_minmax(0,1.2fr)]">
        <div className="hidden xl:block">
          <DashboardSidebar />
        </div>

        <section className="space-y-3">
          {incidents.map((incident) => (
            <IncidentCard
              key={incident.id}
              incident={incident}
              selected={incident.id === selectedId}
              onSelect={setSelectedId}
            />
          ))}
        </section>

        <section>
          {!selected ? (
            <EmptyState
              icon={Inbox}
              title="Select an incident"
              description="Choose a sample room on the left to inspect its timeline and observations."
            />
          ) : (
            <div className="space-y-5 rounded-2xl border border-navy/10 bg-white p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-muted">{selected.id}</p>
                  <h2 className="mt-1 text-lg font-semibold text-navy">{selected.title}</h2>
                  <p className="mt-1 text-sm text-muted">{selected.location}</p>
                </div>
                <StatusBadge status={selected.status} />
              </div>

              <p className="text-sm leading-relaxed text-muted">{selected.summary}</p>

              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-surface px-2.5 py-1 text-xs font-semibold">
                  {selected.participantCount} participants
                </span>
                <span className="rounded-full bg-surface px-2.5 py-1 text-xs font-semibold">
                  Opened {selected.reportedAt}
                </span>
                <Link
                  to={`/incident/${selected.id}`}
                  className="rounded-full bg-teal-light px-2.5 py-1 text-xs font-semibold text-teal-dark"
                >
                  Open bystander room
                </Link>
              </div>

              <div>
                <h3 className="mb-3 text-sm font-semibold text-navy">Chronological timeline</h3>
                <Timeline items={selected.timeline} />
              </div>

              <div>
                <h3 className="mb-3 text-sm font-semibold text-navy">Bystander observations</h3>
                <ul className="space-y-3">
                  {selected.observations.map((item) => (
                    <li key={item.id} className="rounded-xl bg-surface p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-navy">
                          {item.author}
                          <span className="ml-2 text-xs font-medium text-muted">{item.role}</span>
                        </p>
                        <StatusBadge
                          status={item.source}
                          label={item.source === 'verified' ? 'Verified' : 'Reported'}
                        />
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
