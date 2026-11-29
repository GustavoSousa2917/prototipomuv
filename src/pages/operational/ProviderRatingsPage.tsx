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
          <p>{item.review?.score} de 5. {item.review?.comment}</p>
          <Link className="text-primary underline" to={contractedFreightRoutes[audience] + '/' + item.id}>Ver frete {item.id}</Link>
        </li>)}</ul>
      </>}
  </section>
}
