import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from '../Logo'
import Button from '../ui/Button'

const links = [
  { label: 'About', href: '/#about' },
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Modules', href: '/#modules' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const isLanding = location.pathname === '/'

  return (
    <header className="sticky top-0 z-40 border-b border-navy/10 bg-white/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Logo onClick={() => setOpen(false)} />

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-navy"
            >
              {link.label}
            </a>
          ))}
          <NavLink
            to="/facilities"
            className={({ isActive }) =>
              `text-sm font-medium transition-colors hover:text-navy ${
                isActive ? 'text-navy' : 'text-muted'
              }`
            }
          >
            Facilities
          </NavLink>
        </div>

        <div className="hidden md:block">
          <Button to="/demo" size="sm">
            {isLanding ? 'Get started' : 'Open demo'}
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-navy/10 text-navy md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-navy/10 bg-white px-4 py-4 md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-xl px-2 py-2 text-sm font-medium text-navy"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <NavLink
              to="/facilities"
              className="rounded-xl px-2 py-2 text-sm font-medium text-navy"
              onClick={() => setOpen(false)}
            >
              Facilities
            </NavLink>
            <Button to="/demo" onClick={() => setOpen(false)}>
              Get started
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  )
}
