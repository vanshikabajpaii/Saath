const statusStyles = {
  reported: 'bg-coral-light text-coral-dark',
  coordinating: 'bg-teal-light text-teal-dark',
  contained: 'bg-slate-100 text-navy',
  closed: 'bg-slate-100 text-muted',
  verified: 'bg-teal-light text-teal-dark',
  'in-progress': 'bg-teal-light text-teal-dark',
  open: 'bg-coral-light text-coral-dark',
  done: 'bg-slate-100 text-navy',
  high: 'bg-coral-light text-coral-dark',
  medium: 'bg-amber-50 text-amber-800',
  low: 'bg-slate-100 text-navy',
}

const labels = {
  reported: 'Reported',
  coordinating: 'Coordinating',
  contained: 'Contained',
  closed: 'Closed',
  verified: 'Verified',
  'in-progress': 'In progress',
  open: 'Open',
  done: 'Done',
  high: 'High attention',
  medium: 'Medium attention',
  low: 'Low attention',
}

export default function StatusBadge({ status, label }) {
  const classes = statusStyles[status] || 'bg-slate-100 text-navy'
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide ${classes}`}
    >
      {label || labels[status] || status}
    </span>
  )
}
