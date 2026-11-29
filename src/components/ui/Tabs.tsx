import { useId, useState } from 'react'
import type { ReactNode } from 'react'
import Button from './Button'

export default function Tabs({ label, items }: {
  label: string
  items: readonly (readonly [string, ReactNode])[]
}) {
  const id = useId()
  const [active, setActive] = useState(0)
  return <div className="grid gap-3">
    <div className="flex flex-wrap gap-2 rounded-muv-button border border-border bg-surface p-1" role="tablist" aria-label={label}>
      {items.map(([title], index) => <Button key={title} size="sm" role="tab"
        className="min-h-[var(--muv-button-height)]"
        variant={active === index ? 'primary' : 'ghost'} id={`${id}-tab-${index}`}
        aria-selected={active === index} aria-controls={`${id}-panel-${index}`}
        tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={(event) => {
          const destinations: Record<string, number> = {
            ArrowLeft: (index - 1 + items.length) % items.length,
            ArrowRight: (index + 1) % items.length,
            Home: 0,
            End: items.length - 1,
          }
          if (!Object.hasOwn(destinations, event.key)) return
          event.preventDefault()
          const next = destinations[event.key]
          setActive(next)
          document.getElementById(`${id}-tab-${next}`)?.focus()
        }}>{title}</Button>)}
    </div>
    {items.map(([title, content], index) => <div key={title} className="rounded-muv-card border border-border bg-surface p-3"
      tabIndex={0} hidden={active !== index} id={`${id}-panel-${index}`} role="tabpanel"
      aria-labelledby={`${id}-tab-${index}`}>{content}</div>)}
  </div>
}
