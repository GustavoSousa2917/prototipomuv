import { isTerminalFreight } from '../../domain/freightRequest'
import type { FreightStatus } from '../../domain/freightRequest'
import { compatibilityReasons } from '../../domain/vehicleCompatibility'
import { readinessReasons } from '../operational/readinessReasons'
import type { FreightRequestListItem } from '../../services/freightRequestQueries'

const reasons = {
  date: 'A data pretendida já passou.',
  driver: 'Revise o cadastro profissional e o vínculo do motorista.',
  vehicle: 'Revise a situação, modalidade, categoria e capacidade do veículo.',
  coverage: 'A cobertura atual não atende a origem ou o destino contratado.',
  conditions: 'Revise a CNH, a verificação, a compatibilidade do par, a autorização, a intenção de atuação e a cobertura territorial.',
  provider: 'Revise o cadastro e a responsabilidade do prestador.',
} as const

export default function OperationalResources({ resource, provider = false, status }: {
  resource: NonNullable<FreightRequestListItem['resource']>; provider?: boolean; status?: FreightStatus
}) {
  const { historical, driverName, vehicle, assessment } = resource
  const terminal = status && isTerminalFreight(status)
  return <div className="space-y-1">
    <p>{driverName ? 'Motorista designado: ' + driverName : 'Motorista no registro histórico: ' + historical.driverName + '. Nome atual não confirmado.'}</p>
    <p>{vehicle ? 'Veículo atual: ' + [vehicle.vehicleName, vehicle.color, vehicle.plate].join(' · ')
      : 'Veículo no registro histórico: ' + [historical.vehicleName, historical.color, historical.plate].join(' · ') + '. Identificação atual não confirmada.'}</p>
    {provider && <p>Identificação na designação: {[historical.driverName, historical.vehicleName, historical.color, historical.plate].join(' · ')}.</p>}
    {!terminal && <p role="status">{assessment.kind === 'eligible' ? (provider ? 'Condições demonstrativas atuais atendidas.' : '')
      : 'Designação exige revisão operacional.'}{provider && (assessment.kind === 'inconclusive'
        ? ' A avaliação atual ficou inconclusiva. Confira as fontes cadastrais e os dados do par.'
        : assessment.kind === 'conflict' ? ' Há conflito conhecido na data.'
          : 'reason' in assessment && assessment.reason !== undefined ? ' ' + reasons[assessment.reason] : '')}</p>}
    {!terminal && provider && 'reasons' in assessment && !!(assessment.reasons?.length || assessment.compatibilityReasons?.length) && <ul className="list-disc ps-5">
      {assessment.reasons?.map((reason) => <li key={reason}>{readinessReasons[reason]}</li>)}
      {assessment.compatibilityReasons?.map((reason) => <li key={reason}>{compatibilityReasons[reason]}</li>)}
    </ul>}
    {!provider && resource.replacements.length > 0 && <ul>{resource.replacements.map((at, index) =>
      <li key={index}>Recursos substituídos em <time dateTime={at}>{new Date(at).toLocaleString('pt-BR')}</time>.</li>)}</ul>}
  </div>
}
