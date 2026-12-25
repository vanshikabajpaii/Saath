import { Radio, ShieldCheck, UserRound, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const roles = [
  {
    to: '/incident/INC-2041',
    icon: Radio,
    title: 'Bystander',
    text: 'Open a sample incident room. See location, tasks, and add an observation that stays on this device.',
  },
  {
    to: '/responder',
    icon: ShieldCheck,
    title: 'Responder',
    text: 'Review a list of simulated incidents, a timeline, and the difference between reported and verified notes.',
  },
  {
    to: '/profile',
    icon: UserRound,
    title: 'Emergency profile',
    text: 'Look at a sample profile, optional medical fields, and a preview of what could be shared later with consent.',
  },
]

export default function DemoPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal">
        Simulated prototype
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-navy">
        Choose how you want to walk through SAATH.
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
        There is no login and no live incident. Each role opens a different
        frontend screen with mock data, so you can explain the product without
        pretending the network is connected.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {roles.map((role) => {
          const Icon = role.icon
          return (
            <Link
              key={role.to}
              to={role.to}
              className="group flex flex-col rounded-2xl border border-navy/10 bg-white p-6 shadow-[var(--shadow-card)] transition-colors hover:border-teal/40"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-light text-teal">
                <Icon className="h-5 w-5" />
              </span>
              <h2 className="mt-5 text-xl font-semibold text-navy">{role.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{role.text}</p>
              <p className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal">
                Continue
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </p>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
