import type { HTMLAttributes } from 'react'

type CardPadding = 'none' | 'sm' | 'md' | 'lg'

type CardProps = HTMLAttributes<HTMLDivElement> & {
  padding?: CardPadding
  elevated?: boolean
}

const paddings: Record<CardPadding, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-4 sm:p-5',
  lg: 'p-5 sm:p-7',
}

export default function Card({
  children,
  padding = 'md',
  elevated = false,
  className = '',
  ...props
}: CardProps) {
  return (
    <div
      {...props}
      className={`
        min-w-0 rounded-muv-card
        border border-border
        bg-surface

        ${elevated ? 'shadow-muv-md' : ''}
        ${paddings[padding]}
        ${className}
      `}
    >
      {children}
    </div>
  )
}