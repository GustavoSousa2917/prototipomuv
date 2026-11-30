import type { InputHTMLAttributes, ReactNode } from 'react'

import FormField from '../forms/FormField'
import type { FormFieldOptions } from '../forms/FormField'

export type InputProps =
  InputHTMLAttributes<HTMLInputElement> &
  FormFieldOptions & { endAction?: (id: string) => ReactNode }

export default function Input({
  label,
  helperText,
  error,
  id,
  required,
  className = '',
  type = 'text',
  endAction,
  'aria-describedby': describedBy,
  'aria-invalid': invalid,
  ...props
}: InputProps) {
  return (
    <FormField
      id={id}
      label={label}
      helperText={helperText}
      error={error}
      required={required}
      describedBy={describedBy}
      invalid={invalid}
    >
      {(control) => {
        const input = (
          <input
            {...props}
            {...control}
            type={type}
            required={required}
            className={`${control.className} min-h-[var(--muv-input-height)]
              ${endAction ? 'pr-12 sm:pr-12' : ''} ${className}`}
          />
        )
        return endAction ? (
          <div className="relative">
            {input}
            {endAction(control.id)}
          </div>
        ) : input
      }}
    </FormField>
  )
}
