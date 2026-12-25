import { MapPin } from 'lucide-react'

export default function MapPlaceholder({ location, coordinatesLabel }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-navy/10 bg-[#d7e4e2]">
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'linear-gradient(90deg, rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(rgba(255,255,255,0.35) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div className="absolute left-[12%] right-[18%] top-[42%] h-1.5 rounded-full bg-white/70" />
      <div className="absolute bottom-[18%] left-[38%] top-[8%] w-1.5 rounded-full bg-white/50" />
      <div className="absolute bottom-[28%] left-[8%] right-[8%] h-1 rounded-full bg-navy/10" />

      <div className="relative flex min-h-56 flex-col items-center justify-center px-4 py-10 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-coral text-white shadow-[var(--shadow-soft)]">
          <MapPin className="h-5 w-5" />
        </span>
        <p className="mt-4 max-w-xs text-sm font-semibold text-navy">{location}</p>
        <p className="mt-1 text-xs text-muted">{coordinatesLabel}</p>
      </div>

      <p className="relative border-t border-navy/10 bg-white/80 px-4 py-2 text-xs text-muted">
        Map-style visual only. This is not live GPS and does not track anyone.
      </p>
    </div>
  )
}
