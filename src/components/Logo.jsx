import { Link } from 'react-router-dom'

export default function Logo({ to = '/', onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="flex items-center gap-2.5 text-navy no-underline"
      aria-label="SAATH home"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy">
        <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
          <circle cx="11" cy="16" r="3.2" fill="#168C83" />
          <circle cx="21" cy="11.5" r="2.4" fill="#F5F8F8" />
          <circle cx="21" cy="20.5" r="2.4" fill="#E97862" />
          <path
            d="M13.8 14.8 L19 12.2 M13.8 17.2 L19 19.8"
            stroke="#F5F8F8"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="font-display text-xl font-semibold tracking-tight">SAATH</span>
    </Link>
  )
}
