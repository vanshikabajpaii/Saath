export default function LoadingState({ label = 'Loading sample data…' }) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-navy/10 bg-white p-6" role="status">
      <div className="h-4 w-40 animate-pulse rounded bg-navy/10" />
      <div className="h-3 w-full animate-pulse rounded bg-navy/5" />
      <div className="h-3 w-4/5 animate-pulse rounded bg-navy/5" />
      <p className="sr-only">{label}</p>
    </div>
  )
}
