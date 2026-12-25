import Logo from '../Logo'

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-navy/10 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            When every second matters, no one stands alone.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-navy">Prototype notes</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            SAATH is a student hackathon prototype. All incidents, people, and
            facilities on this site are simulated. Nothing here is a live emergency
            feed.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-navy">Safety</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            This product does not call police, ambulance services, or hospitals. It
            does not diagnose injuries or confirm bed availability. In a real
            emergency, use your local emergency number first.
          </p>
        </div>
      </div>
      <div className="border-t border-navy/10">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-muted">
          © {new Date().getFullYear()} SAATH. Built as a frontend demonstration for
          community-assisted incident coordination.
        </p>
      </div>
    </footer>
  )
}
