import type { ReactNode, Ref } from 'react'
import type { LucideIcon } from 'lucide-react'

export default function CardHeading({ title, icon: Icon, identity, meta, status, headingId, headingRef, level = 2, wrapIdentity = false }: {
  title: string
  icon?: LucideIcon
  identity?: ReactNode
  headingId?: string
  headingRef?: Ref<HTMLHeadingElement>
  meta?: ReactNode
  status?: ReactNode
  level?: 2 | 3 | 4
  wrapIdentity?: boolean
}) {
  const Heading = `h${level}` as const
  return <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
    <div className={`flex min-w-0 flex-[1_1_12rem] items-start gap-2.5 ${wrapIdentity ? 'flex-wrap' : ''}`}>
      {identity ?? (Icon && <span className="grid size-9 shrink-0 place-items-center rounded-muv-button bg-primary-light text-primary">
        <Icon size={18} aria-hidden="true" />
      </span>)}
      <div className={`min-w-0 [overflow-wrap:anywhere] ${wrapIdentity ? 'flex-[1_1_9rem]' : ''}`}>
        <Heading id={headingId} ref={headingRef} tabIndex={headingRef ? -1 : undefined} className="text-muv-h4 font-bold">{title}</Heading>
        {meta && <p className="text-muv-small text-muted">{meta}</p>}
      </div>
    </div>
    {status}
  </div>
}
