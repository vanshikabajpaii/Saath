import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Radio,
  Users,
  ShieldCheck,
  Building2,
  PhoneOff,
  Eye,
  GitBranch,
  UserRound,
} from 'lucide-react'
import Button from '../components/ui/Button'

const steps = [
  {
    number: '01',
    title: 'Incident reported',
    text: 'A bystander, witness or nearby person starts a room. The victim’s phone does not have to be working.',
  },
  {
    number: '02',
    title: 'Temporary room created',
    text: 'SAATH opens a short-lived incident space with a location, a status, and a shared list of observations.',
  },
  {
    number: '03',
    title: 'Bystanders join',
    text: 'People already on the scene add what they can see: vehicles, landmarks, crowd, and simple tasks.',
  },
  {
    number: '04',
    title: 'Responders coordinate',
    text: 'Authorised responders review the room, mark what has been verified, and keep the picture consistent.',
  },
]

const differences = [
  {
    icon: PhoneOff,
    title: 'The nearest phone can start it',
    text: 'Crash-detection apps often wait for the victim’s device. SAATH assumes that device may be damaged, locked, or unused.',
  },
  {
    icon: Users,
    title: 'A room, not a one-way alert',
    text: 'The product is built around a temporary network of people who are already there, not a single panic button.',
  },
  {
    icon: Eye,
    title: 'Reported is not the same as verified',
    text: 'Bystander notes stay labelled as reported until a responder marks them verified. That distinction is part of the design.',
  },
  {
    icon: GitBranch,
    title: 'Coordination, not dispatch',
    text: 'This prototype helps people organise information. It does not claim to send ambulances or speak for a hospital.',
  },
]

const modules = [
  {
    icon: Radio,
    title: 'Incident rooms',
    text: 'A shared space for location, status, participants, tasks and observations.',
    to: '/incident/INC-2041',
  },
  {
    icon: ShieldCheck,
    title: 'Responder view',
    text: 'A calmer dashboard for reviewing several simulated incidents at once.',
    to: '/responder',
  },
  {
    icon: UserRound,
    title: 'Emergency profile',
    text: 'A consent-based preview of what could later be shared in an authorised room.',
    to: '/profile',
  },
  {
    icon: Building2,
    title: 'Facility directory',
    text: 'Illustrative capability cards. Not live beds, wait times or ambulance ETAs.',
    to: '/facilities',
  },
]

export default function LandingPage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal">
              Community-assisted response
            </p>
            <h1 className="mt-4 font-display text-4xl leading-[1.15] font-semibold tracking-tight text-navy sm:text-5xl lg:text-[3.4rem]">
              When every second matters, no one stands alone.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              SAATH helps people around a road incident open a temporary shared
              room. Bystanders can start it. Others can join. Responders can
              coordinate what is known — even if the victim’s phone never makes
              the call.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/demo" size="lg">
                Explore the demo
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="#how-it-works" variant="secondary" size="lg">
                See how it works
              </Button>
            </div>
            <p className="mt-5 max-w-lg text-sm text-muted">
              This is a frontend prototype with sample data. It does not contact
              emergency services.
            </p>
          </div>

          <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-[var(--shadow-soft)]">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Sample incident room
            </p>
            <div className="mt-4 flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-navy">INC-2041</p>
                <p className="mt-1 text-sm text-muted">MG Road & Church Street</p>
              </div>
              <span className="rounded-full bg-teal-light px-2.5 py-1 text-xs font-semibold text-teal-dark">
                Coordinating
              </span>
            </div>
            <div className="mt-6 space-y-3">
              {[
                'Bystander opened the room at 18:12',
                'Two vehicles described, still unverified',
                'Landmark later marked verified',
              ].map((line) => (
                <div key={line} className="flex items-start gap-3 rounded-2xl bg-surface px-4 py-3">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-teal" />
                  <p className="text-sm text-navy">{line}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs text-muted">
              Preview only. Open the demo to walk through a full sample room.
            </p>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 border-t border-navy/10 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal">
              About
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-navy sm:text-4xl">
              Built for the minutes when information is messy and people are already there.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              Road accidents are rarely private. Someone nearby sees it. Someone
              else stops. A third person tries to explain the location. SAATH
              treats those people as a temporary network, not as noise around a
              victim-owned alert.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              The product is network-first: start from the scene, keep a shared
              record, and separate what was reported from what a responder has
              checked. It is designed as coordination software, not as a medical
              device or an emergency-service replacement.
            </p>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-4 py-16 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal">
              How it works
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-navy sm:text-4xl">
              Four steps from a witness to a shared incident room.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((step) => (
              <article
                key={step.number}
                className="rounded-2xl border border-navy/10 bg-white p-5 shadow-[var(--shadow-card)]"
              >
                <p className="font-display text-2xl text-teal">{step.number}</p>
                <h3 className="mt-3 text-base font-semibold text-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-navy/10 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal">
              Why SAATH is different
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-navy sm:text-4xl">
              Ordinary emergency apps start with a device. SAATH starts with the people standing around it.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {differences.map((item) => {
              const Icon = item.icon
              return (
                <article key={item.title} className="flex gap-4 rounded-2xl border border-navy/10 p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-light text-teal">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-navy">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section id="modules" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-4 py-16 lg:py-20">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal">
                Modules
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-navy sm:text-4xl">
                Four screens you can walk through in the demo.
              </h2>
            </div>
            <Button to="/demo" variant="secondary">
              Choose a demo role
            </Button>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {modules.map((module) => {
              const Icon = module.icon
              return (
                <Link
                  key={module.title}
                  to={module.to}
                  className="group rounded-2xl border border-navy/10 bg-white p-6 shadow-[var(--shadow-card)] transition-colors hover:border-teal/40"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-navy text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-navy">{module.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{module.text}</p>
                  <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal">
                    Open sample
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </p>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
