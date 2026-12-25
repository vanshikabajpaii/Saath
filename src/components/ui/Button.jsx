import { Link } from 'react-router-dom'

const styles = {
  primary:
    'bg-teal text-white hover:bg-teal-dark focus-visible:outline-teal',
  secondary:
    'bg-white text-navy border border-navy/15 hover:border-navy/30 hover:bg-surface focus-visible:outline-navy',
  navy: 'bg-navy text-white hover:bg-navy-soft focus-visible:outline-navy',
  coral: 'bg-coral text-white hover:bg-coral-dark focus-visible:outline-coral',
  ghost:
    'bg-transparent text-navy hover:bg-navy/5 focus-visible:outline-navy',
}

const sizes = {
  sm: 'px-3.5 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
}

export default function Button({
  children,
  to,
  href,
  type = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  onClick,
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${sizes[size]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  )
}
