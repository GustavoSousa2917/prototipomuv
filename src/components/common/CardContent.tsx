import { Star } from 'lucide-react'
import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import CardHeading from './CardHeading'
import Card from '../ui/Card'

export function CardFact({ label, children }: { label: string; children: ReactNode }) {
  return <div className="min-w-0">
    <dt className="text-muv-small text-muted">{label}</dt>
    <dd className="whitespace-pre-wrap font-semibold [overflow-wrap:anywhere]">{children}</dd>
  </div>
}

export function CardRoute({ origin, destination }: { origin: string; destination: string }) {
  return <dl className="muv-card-route">
    <CardFact label="Origem">{origin}</CardFact>
    <CardFact label="Destino">{destination}</CardFact>
  </dl>
}

export function CardAmount({ children }: { children: ReactNode }) {
  return <strong className="text-muv-h3 font-bold tabular-nums text-primary-dark [overflow-wrap:anywhere]">{children}</strong>
}

export function IndicatorCard({ title, icon, value, meta, children, level = 2 }: {
  title: string; icon: LucideIcon; value: ReactNode; meta?: ReactNode; children?: ReactNode; level?: 2 | 3 | 4
}) {
  return <Card padding="sm" className="grid h-full content-start gap-3">
    <div className="flex flex-wrap items-start justify-between gap-2">
      <CardHeading title={title} icon={icon} meta={meta} level={level} />
      <strong className="max-w-full text-muv-h1 font-bold tabular-nums text-primary-dark [overflow-wrap:anywhere]">{value}</strong>
    </div>
    {children}
  </Card>
}


export function CardRating({ score }: { score: number }) {
  return <div className="flex flex-wrap items-center gap-2">
    <span aria-hidden="true" className="flex gap-1 text-warning">
      {[1, 2, 3, 4, 5].map((star) => <Star key={star} size={17} fill={star <= score ? 'currentColor' : 'none'} />)}
    </span>
    <strong>{score} de 5</strong>
  </div>
}
