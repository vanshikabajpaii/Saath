export default function ParticipantList({ participants = [] }) {
  if (participants.length === 0) {
    return (
      <p className="text-sm text-muted">No participants in this sample room yet.</p>
    )
  }

  return (
    <ul className="divide-y divide-navy/10">
      {participants.map((person) => (
        <li key={person.id} className="flex items-center justify-between gap-3 py-3">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-light text-sm font-semibold text-teal-dark">
              {person.name.charAt(0)}
            </span>
            <div>
              <p className="text-sm font-semibold text-navy">{person.name}</p>
              <p className="text-xs text-muted">{person.role}</p>
            </div>
          </div>
          <p className="text-xs text-muted">Joined {person.joined}</p>
        </li>
      ))}
    </ul>
  )
}
