export default function FormField({
  id,
  label,
  hint,
  error,
  children,
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-navy">
        {label}
      </label>
      {children}
      {hint && !error ? <p className="text-xs text-muted">{hint}</p> : null}
      {error ? (
        <p className="text-xs font-medium text-coral" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export const inputClassName =
  'w-full rounded-xl border border-navy/15 bg-white px-3.5 py-2.5 text-sm text-navy outline-none transition-colors placeholder:text-muted/70 focus:border-teal focus:ring-2 focus:ring-teal/20'

export const textareaClassName = `${inputClassName} min-h-28 resize-y`
