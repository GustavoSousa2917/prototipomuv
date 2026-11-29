import type { DesignationImpact } from '../../services/designationImpact'

export function impactMessage(impact: DesignationImpact) {
  if (impact === 'active') return 'O recurso está ocupado por um frete em execução ou interrompido. A alteração cadastral mantém o estado, o histórico e a ocupação. O responsável pode precisar registrar uma interrupção ou encerramento de contingência.'
  if (impact === 'assigned') return 'Este recurso tem designação vigente. O frete continuará contratado e a designação permanecerá vigente, com seu histórico preservado. Será preciso regularizar ou substituir o recurso antes da futura execução. A alteração cadastral não cancela o frete.'
  if (impact === 'unknown') return 'A avaliação de impacto não pôde ser concluída. Você pode prosseguir com a alteração cadastral. Os fretes e suas designações serão preservados.'
  return 'Nenhuma designação vigente foi encontrada para este recurso.'
}
