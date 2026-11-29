import Badge from '../ui/Badge'
import { freightOperationalStatusLabels, freightRequestStatusLabels } from '../../domain/freightRequest'

export function FreightStatusBadge({ status }: { status: keyof typeof freightOperationalStatusLabels }) {
  const variant = {
    AGUARDANDO_DESIGNACAO: 'warning',
    PRONTO_INICIO: 'success',
    EM_EXECUCAO: 'info',
    INTERROMPIDO: 'warning',
    CONCLUIDO: 'success',
    CANCELADO: 'neutral',
    ENCERRADO_SEM_CONCLUSAO: 'neutral',
  } as const
  return <Badge variant={variant[status]}>{freightOperationalStatusLabels[status]}</Badge>
}

export function RequestStatusBadge({ status }: { status: keyof typeof freightRequestStatusLabels }) {
  const variant = {
    awaitingProviderResponse: 'warning',
    awaitingClientDecision: 'info',
    declinedByProvider: 'neutral',
    declinedByClient: 'neutral',
    closedByClient: 'neutral',
    contracted: 'success',
  } as const
  return <Badge variant={variant[status]}>{freightRequestStatusLabels[status]}</Badge>
}
