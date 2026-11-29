import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import Button from './Button'

export default function PreviousNext({ previous, next, labels, iconOnly = false, children }: {
  previous?: () => void
  next?: () => void
  labels: readonly [string, string]
  iconOnly?: boolean
  children?: ReactNode
}) {
  const [previousLabel, nextLabel] = labels
  return <div className="flex flex-wrap items-center gap-2">
    <Button size="sm" variant="outline" aria-label={previousLabel} disabled={!previous} onClick={previous}
      className="min-h-[var(--muv-button-height)] min-w-[var(--muv-button-height)]"
      leftIcon={<ArrowLeft size={18} />}>{!iconOnly && previousLabel}</Button>
    {children}
    <Button size="sm" variant="outline" aria-label={nextLabel} disabled={!next} onClick={next}
      className="min-h-[var(--muv-button-height)] min-w-[var(--muv-button-height)]"
      rightIcon={<ArrowRight size={18} />}>{!iconOnly && nextLabel}</Button>
  </div>
}
