import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

export default function CardHeading({ title, icon: Icon, meta, status, level = 2 }: {
  title: string
  icon: LucideIcon
  meta?: ReactNode
  status?: ReactNode
  level?: 2 | 3
}) {
  const Heading = level === 2 ? 'h2' : 'h3'
  return <div className="flex flex-wrap items-start justify-between gap-2">
    <div className="flex min-w-0 flex-1 items-start gap-2">
      <span className="grid size-9 shrink-0 place-items-center rounded-muv-button bg-primary-light text-primary">
        <Icon size={18} aria-hidden="true" />
      </span>
      <div className="min-w-0 [overflow-wrap:anywhere]">
        <Heading className="text-muv-h4 font-semibold">{title}</Heading>
        {meta && <p className="text-muv-small text-muted">{meta}</p>}
      </div>
    </div>
    {status}
  </div>
}
