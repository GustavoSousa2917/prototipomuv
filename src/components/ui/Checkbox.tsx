import { useId } from 'react'
import type { LucideIcon } from 'lucide-react'
import type { InputHTMLAttributes } from 'react'

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  label: string
  description?: string
  error?: string
  variant?: 'default' | 'card'
  icon?: LucideIcon
}

export default function Checkbox({
  id, label, description, error, required, disabled, className = '', variant = 'default', icon: Icon,
  'aria-describedby': describedBy,
  'aria-invalid': invalid,
  ...props
}: CheckboxProps) {
  const generatedId = useId()
  const checkboxId = id ?? generatedId
  const descriptionId = `${checkboxId}-description`
  const errorId = `${checkboxId}-error`
  const descriptionIds = [
    describedBy,
    description ? descriptionId : undefined,
    error ? errorId : undefined,
  ].filter(Boolean).join(' ')

  return (
    <div className={`space-y-2 ${variant === 'card' ? 'flex min-w-0 flex-col' : ''} ${className}`}>
      <label
        htmlFor={checkboxId}
        className={`flex items-start ${variant === 'card' ? 'gap-2' : 'gap-3'} ${disabled
          ? 'cursor-not-allowed text-muted'
          : 'cursor-pointer text-foreground'} ${variant === 'card'
          ? 'flex-1 rounded-muv-card border border-border bg-surface p-2 sm:p-3 has-checked:border-primary has-checked:bg-primary-light hover:border-primary'
          : ''}`}
      >
        <input
          {...props}
          id={checkboxId}
          type="checkbox"
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : invalid}
          aria-describedby={descriptionIds || undefined}
          className="mt-0.5 size-5 shrink-0 accent-primary cursor-pointer disabled:cursor-not-allowed"
        />
        <span className="min-w-0">
          <span className={variant === 'card' ? 'text-muv-label font-semibold' : 'text-muv-body font-medium'}>
            {Icon && <Icon size={18} aria-hidden="true" className="mr-2 inline-block align-text-bottom text-primary" />}
            {label}
            {required && <span aria-hidden="true" className="ml-1 text-danger">*</span>}
          </span>
          {description && (
            <span id={descriptionId} className="mt-1 block text-muv-small text-muted">
              {description}
            </span>
          )}
        </span>
      </label>
      {error && (
        <p id={errorId} className="ml-8 text-muv-small font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
