import { CardRating } from '../../components/common/CardContent'
import PageHeader from '../../components/common/PageHeader'
import EmptyState from '../../components/feedback/EmptyState'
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
    <PageHeader title="Avaliações" />
    {result.kind !== 'ready' ? <p role="status">Consulta indisponível neste contexto.</p>
      : !rating ? <Card role="status" padding="none">
        <EmptyState headingLevel={2} icon={<Star size={28} />} title="Ainda sem avaliações." />
      </Card> : <>
        <p>{rating.average.toLocaleString('pt-BR', { maximumFractionDigits: 2 })} de 5 · {rating.count} avaliação(ões)</p>
        <ul className="space-y-2">{reviews.map((item) => <li key={item.id}>
          <Card className="space-y-2">
          {item.review && <CardRating score={item.review.score} />}
          {item.review?.comment && <p>{item.review.comment}</p>}
          <Link className="text-primary underline" to={contractedFreightRoutes[audience] + '/' + item.id}>Ver frete avaliado</Link>
          </Card>
        </li>)}</ul>
      </>}
  </section>
}
