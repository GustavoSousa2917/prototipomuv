import { useReducer } from 'react'
import { Link, useParams } from 'react-router'
import { AftercareCase } from '../client/FreightAftercarePanel'
import { useFreightRefresh } from '../client/useFreightRefresh'
import { queryAftercare } from '../../services/freightAftercare'

import { contractedFreightRoutes } from '../../constants/environmentRoutes'
import type { RequestAudience } from '../../services/freightRequestQueries'

const base = '/admin/contestacoes'

export default function AftercareCasesPage({ audience = 'admin' }: { audience?: Exclude<RequestAudience, 'client'> | 'admin' }) {
  const { freteId } = useParams()
  const [, refresh] = useReducer((value: number) => value + 1, 0)
  useFreightRefresh(refresh)
  const result = queryAftercare(audience, freteId)
  const cases = result.kind === 'ready' ? result.data.filter((item) => item.dispute) : []
  return <section className="space-y-4">
    <h1 className="text-2xl font-semibold">Contestações</h1>
    {freteId && <Link className="text-primary underline" to={base}>Voltar às contestações</Link>}
    {result.kind !== 'ready' ? <p role="status">Consulta indisponível neste contexto.</p>
      : cases.length === 0 ? <p role="status">{freteId ? 'Contestação indisponível.' : 'Nenhuma contestação registrada.'}</p>
        : freteId ? <AftercareCase key={freteId} audience="admin" item={cases[0]} refresh={refresh} />
          : <ul className="space-y-2">{cases.map((item) => <li key={item.id} className="break-all">
            <Link className="text-primary underline" to={(audience === 'admin' ? base : contractedFreightRoutes[audience]) + '/' + item.id}>
              {item.dispute?.status} · {item.client} · {item.provider} · Frete {item.id}
            </Link>
          </li>)}</ul>}
  </section>
}
