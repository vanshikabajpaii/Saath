import { Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, Radio, UserRound, Building2, PlayCircle } from 'lucide-react'

const items = [
  { to: '/demo', label: 'Demo roles', icon: PlayCircle },
  { to: '/responder', label: 'Responder view', icon: LayoutDashboard },
  { to: '/incident/INC-2041', label: 'Sample incident room', icon: Radio },
  { to: '/profile', label: 'Emergency profile', icon: UserRound },
  { to: '/facilities', label: 'Facilities', icon: Building2 },
]

export default function DashboardSidebar() {
  const location = useLocation()

  return (
    <aside className="rounded-2xl border border-navy/10 bg-white p-3">
      <p className="px-3 pb-2 pt-1 text-xs font-semibold uppercase tracking-wider text-muted">
        Demo navigation
      </p>
      <nav className="flex flex-col gap-1">
        {items.map((item) => {
          const active = location.pathname === item.to
          const Icon = item.icon
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${
                active ? 'bg-teal-light text-teal-dark' : 'text-navy hover:bg-surface'
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
