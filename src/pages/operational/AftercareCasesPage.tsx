import { MessageSquare } from 'lucide-react'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import CardHeading from '../../components/common/CardHeading'
import PageHeader from '../../components/common/PageHeader'
import EmptyState from '../../components/feedback/EmptyState'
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
    <PageHeader title="Contestações" />
    {freteId && <Link className="text-primary underline" to={base}>Voltar às contestações</Link>}
    {result.kind !== 'ready' ? <p role="status">Consulta indisponível neste contexto.</p>
      : cases.length === 0 ? <Card role="status" padding="none">
        <EmptyState headingLevel={2} icon={<MessageSquare size={28} />}
          title={freteId ? 'Contestação indisponível.' : 'Nenhuma contestação registrada.'} />
      </Card>
        : freteId ? <AftercareCase key={freteId} audience="admin" item={cases[0]} refresh={refresh} />
          : <ul className="space-y-2">{cases.map((item) => <li key={item.id} className="min-w-0">
            <Card className="space-y-2">
            <CardHeading title={item.client + ' · ' + item.provider} icon={MessageSquare} status={<Badge>{item.dispute?.status}</Badge>} />
            <Link className="text-primary underline" to={(audience === 'admin' ? base : contractedFreightRoutes[audience]) + '/' + item.id}>
              Ver contestação
            </Link>
            </Card>
          </li>)}</ul>}
  </section>
}
