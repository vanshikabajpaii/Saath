import StatusBadge from '../ui/StatusBadge'

export default function Timeline({ items = [] }) {
  if (items.length === 0) {
    return <p className="text-sm text-muted">No timeline events in this sample yet.</p>
  }

  return (
    <ol className="relative space-y-5 border-l border-navy/10 pl-5">
      {items.map((item) => (
        <li key={item.id} className="relative">
          <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-teal" />
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-xs font-semibold text-muted">{item.time}</p>
            <StatusBadge
              status={item.source}
              label={item.source === 'verified' ? 'Verified' : 'Reported'}
            />
          </div>
          <h3 className="mt-1 text-sm font-semibold text-navy">{item.title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted">{item.detail}</p>
        </li>
      ))}
    </ol>
  )
}
