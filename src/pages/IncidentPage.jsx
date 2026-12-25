import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getIncidentById, incidents } from '../data/incidents'
import StatusBadge from '../components/ui/StatusBadge'
import EmptyState from '../components/ui/EmptyState'
import Button from '../components/ui/Button'
import ParticipantList from '../components/incident/ParticipantList'
import MapPlaceholder from '../components/incident/MapPlaceholder'
import ObservationForm from '../components/incident/ObservationForm'
import { Radio } from 'lucide-react'

export default function IncidentPage() {
  const { id } = useParams()
  const baseIncident = getIncidentById(id)
  const [extraObservations, setExtraObservations] = useState([])

  const observations = useMemo(() => {
    if (!baseIncident) return []
    return [...baseIncident.observations, ...extraObservations]
  }, [baseIncident, extraObservations])

  if (!baseIncident) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <EmptyState
          icon={Radio}
          title="This sample incident was not found"
          description={`There is no mock record for “${id}”. Open one of the prepared rooms instead.`}
          action={
            <Button to={`/incident/${incidents[0].id}`}>Open INC-2041</Button>
          }
        />
      </div>
    )
  }

  function handleObservation(entry) {
    const now = new Date()
    const time = now.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    })

    setExtraObservations((current) => [
      ...current,
      {
        id: `local-${current.length + 1}`,
        author: entry.author,
        role: entry.role,
        time,
        text: entry.text,
        category: entry.category,
        source: 'reported',
      },
    ])
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            Simulated incident room
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-navy">
            {baseIncident.title}
          </h1>
        </div>
        <Link to="/responder" className="text-sm font-semibold text-teal">
          View in responder dashboard
        </Link>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <StatusBadge status={baseIncident.status} />
        <StatusBadge status={baseIncident.severity} />
        <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-navy ring-1 ring-navy/10">
          {baseIncident.id}
        </span>
        <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-navy ring-1 ring-navy/10">
          {baseIncident.participantCount} participants
        </span>
      </div>

      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
        {baseIncident.summary}
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-6">
          <MapPlaceholder
            location={baseIncident.location}
            coordinatesLabel={baseIncident.coordinatesLabel}
          />

          <section className="rounded-2xl border border-navy/10 bg-white p-5">
            <h2 className="text-base font-semibold text-navy">Coordination tasks</h2>
            <p className="mt-1 text-sm text-muted">
              These are organisational tasks, not medical instructions.
            </p>
            <ul className="mt-4 space-y-3">
              {baseIncident.tasks.map((task) => (
                <li
                  key={task.id}
                  className="flex flex-wrap items-start justify-between gap-3 rounded-xl bg-surface px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-navy">{task.title}</p>
                    <p className="mt-1 text-xs text-muted">Owner: {task.owner}</p>
                  </div>
                  <StatusBadge status={task.state} />
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-navy/10 bg-white p-5">
            <h2 className="text-base font-semibold text-navy">Participant updates</h2>
            <p className="mt-1 text-sm text-muted">
              Coral means reported. Teal means a simulated responder marked it
              verified.
            </p>
            <ul className="mt-4 space-y-4">
              {observations.map((item) => (
                <li key={item.id} className="rounded-xl border border-navy/10 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-navy">
                      {item.author}
                      <span className="ml-2 text-xs font-medium text-muted">{item.role}</span>
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted">{item.time}</span>
                      <StatusBadge
                        status={item.source}
                        label={item.source === 'verified' ? 'Verified' : 'Reported'}
                      />
                    </div>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="space-y-6">
          <section className="rounded-2xl border border-navy/10 bg-white p-5">
            <h2 className="text-base font-semibold text-navy">Room details</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Incident ID</dt>
                <dd className="font-semibold">{baseIncident.id}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Opened</dt>
                <dd className="font-semibold">
                  {baseIncident.reportedAt} · {baseIncident.reportedDate}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Area</dt>
                <dd className="text-right font-semibold">{baseIncident.area}</dd>
              </div>
            </dl>
          </section>

          <section className="rounded-2xl border border-navy/10 bg-white p-5">
            <h2 className="text-base font-semibold text-navy">Participants</h2>
            <ParticipantList participants={baseIncident.participants} />
          </section>

          <section className="rounded-2xl border border-navy/10 bg-white p-5">
            <h2 className="text-base font-semibold text-navy">Add an observation</h2>
            <p className="mt-1 mb-4 text-sm text-muted">
              This form uses local React state. It does not broadcast to other
              screens.
            </p>
            <ObservationForm onSubmit={handleObservation} />
          </section>
        </div>
      </div>
    </div>
  )
}
