import { Star } from 'lucide-react'
import Card from '../../components/ui/Card'
import { useReducer } from 'react'
import { Link } from 'react-router'
import { contractedFreightRoutes } from '../../constants/environmentRoutes'
import { queryAftercare } from '../../services/freightAftercare'
import type { RequestAudience } from '../../services/freightRequestQueries'
import { useFreightRefresh } from '../client/useFreightRefresh'

export default function ProviderRatingsPage({ audience }: { audience: Exclude<RequestAudience, 'client'> }) {
  const [, refresh] = useReducer((value: number) => value + 1, 0)
  useFreightRefresh(refresh)
  const result = queryAftercare(audience)
  const reviews = result.kind === 'ready' ? result.data.filter((item) => item.review) : []
  const rating = reviews[0]?.rating
  return <section className="space-y-4 [overflow-wrap:anywhere]">
    <h1 className="text-2xl font-semibold">Avaliações</h1>
    {result.kind !== 'ready' ? <p role="status">Consulta indisponível neste contexto.</p>
      : !rating ? <p>Ainda sem avaliações.</p> : <>
        <p>{rating.average.toLocaleString('pt-BR', { maximumFractionDigits: 2 })} de 5 · {rating.count} avaliação(ões)</p>
        <ul className="space-y-2">{reviews.map((item) => <li key={item.id}>
          <Card className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex gap-1 text-warning" aria-hidden="true">
              {Array.from({ length: 5 }, (_, index) => <Star key={index} size={17} fill={index < (item.review?.score ?? 0) ? 'currentColor' : 'none'} />)}
            </span>
            <strong>{item.review?.score} de 5</strong>
          </div>
          {item.review?.comment && <p>{item.review.comment}</p>}
          <Link className="text-primary underline" to={contractedFreightRoutes[audience] + '/' + item.id}>Ver frete avaliado</Link>
          </Card>
        </li>)}</ul>
      </>}
  </section>
}
