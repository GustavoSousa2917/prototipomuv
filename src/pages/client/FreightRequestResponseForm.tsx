import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Input from '../../components/ui/Input'
import Textarea from '../../components/ui/Textarea'
import { responseReasonLimit } from '../../domain/freightRequest'
import type { ResponseKind } from '../../domain/freightRequest'
import type { ProviderReference } from '../../domain/providerReference'
import { formatTariffAmount, parseTariffCents } from '../../domain/tariff'
import { recoverFreightResponse, respondToFreightRequest } from '../../services/freightRequestResponses'
import type { ResponseOperation } from '../../services/freightRequestResponses'
import type { FreightRequestDetail } from '../../services/freightRequestQueries'

const actionLabels = { agreed: 'Concordar', countered: 'Apresentar contraproposta', declined: 'Recusar' }
const messages = {
  denied: 'O contexto atual não está autorizado a responder.',
  invalid: 'Confira os dados da resposta.',
  operationConflict: 'Esta operação conflita com uma resposta já registrada.',
  stale: 'A solicitação foi atualizada. Consulte o estado atual.',
  impeded: 'A solicitação já recebeu uma resposta.',
  selfContracting: 'A relação atual entre cliente e destinatário impede uma resposta positiva.',
  ineligible: 'As condições atuais do prestador ou a data pretendida impedem uma resposta positiva.',
  unavailable: 'Uma fonte necessária está indisponível. Tente novamente.',
  inconsistent: 'A coleção de solicitações está inconsistente.',
  divergent: 'A fonte legada foi alterada. A resposta foi suspensa.',
  writeFailed: 'Falha ao gravar. Tente novamente.',
  indeterminate: 'A gravação ainda não foi confirmada. Consulte a operação antes de tentar novamente.',
} as const

export default function FreightRequestResponseForm({ item, audience, refresh, pending, setPending }: {
  item: FreightRequestDetail; audience: ProviderReference['kind']; refresh: () => void
  pending?: ResponseOperation; setPending: (operation?: ResponseOperation) => void
}) {
  const [kind, setKind] = useState<ResponseKind>()
  const [amount, setAmount] = useState('')
  const [reason, setReason] = useState('')
  const [errors, setErrors] = useState<{ amount?: string; reason?: string }>({})
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const running = useRef(false)
  const form = useRef<HTMLFormElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)
  const noticeRef = useRef<HTMLParagraphElement>(null)
  const cents = parseTariffCents(amount)
  useEffect(() => { if (kind) title.current?.focus() }, [kind])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!kind || pending || running.current) return
    const issue = {
      amount: kind === 'countered' && (cents === null || cents === item.cents)
        ? cents === item.cents ? 'Use Concordar para aceitar a estimativa inicial.' : 'Informe um valor positivo com até duas casas decimais.' : undefined,
      reason: kind === 'countered' && !reason.trim() ? 'Informe a justificativa da contraproposta.'
        : reason.trim().length > responseReasonLimit ? 'Use até 500 caracteres.' : undefined,
    }
    setErrors(issue)
    if (issue.amount || issue.reason) {
      form.current?.querySelector<HTMLElement>(issue.amount ? '[name="response-amount"]' : '[name="response-reason"]')?.focus()
      return
    }
    const operation = { id: crypto.randomUUID(), requestId: item.id, expectedRevision: item.revision, kind, amount, reason }
    running.current = true
    setBusy(true)
    const result = await respondToFreightRequest(audience, operation)
    running.current = false
    setBusy(false)
    if (result.kind === 'indeterminate') setPending(operation)
    if (result.kind === 'published' || result.kind === 'existing') {
      setKind(undefined)
      setNotice('Resposta comercial registrada.')
      refresh()
    } else {
      setNotice(messages[result.kind])
      if (result.kind === 'stale' || result.kind === 'impeded' || result.kind === 'denied') refresh()
    }
    noticeRef.current?.focus()
  }

  function recover() {
    if (!pending) return
    const result = recoverFreightResponse(audience, pending)
    if (result.kind === 'existing' || result.kind === 'missing' || result.kind === 'operationConflict') {
      setPending(undefined)
      if (result.kind === 'existing' || result.kind === 'operationConflict') setKind(undefined)
      setNotice(result.kind === 'existing' ? 'Resposta comercial registrada.'
        : result.kind === 'missing' ? 'Nenhuma resposta desta operação foi publicada. É possível tentar novamente.' : messages.operationConflict)
      refresh()
    } else setNotice(messages[result.kind])
    noticeRef.current?.focus()
  }

  const canRespond = item.status === 'awaitingProviderResponse'
  if (!canRespond && !pending && !notice) return null
  return <Card className="space-y-4">
    <p ref={noticeRef} role="status" tabIndex={-1}>{notice || (pending ? messages.indeterminate : '')}</p>
    {pending ? <Button onClick={recover}>Consultar operação</Button> : canRespond && <>
      <h2 className="font-semibold">Resposta comercial</h2>
      <div className="flex flex-wrap gap-2">
        {(Object.keys(actionLabels) as ResponseKind[]).map((action) => <Button key={action}
          variant={action === 'declined' ? 'danger' : 'outline'} aria-pressed={kind === action} disabled={busy}
          onClick={(event) => { trigger.current = event.currentTarget; setKind(action); setAmount(''); setReason(''); setErrors({}); setNotice('') }}>
          {actionLabels[action]}
        </Button>)}
      </div>
      {kind && <form ref={form} onSubmit={submit} noValidate className="space-y-3" aria-busy={busy}>
        <h3 ref={title} tabIndex={-1} className="font-semibold">
          {kind === 'agreed' ? 'Confirmar concordância' : kind === 'countered' ? 'Registrar contraproposta' : 'Confirmar recusa'}
        </h3>
        <p>Estimativa inicial de R$ {formatTariffAmount(item.cents)}.</p>
        {kind === 'agreed' && <p>Valor aceito de R$ {formatTariffAmount(item.cents)}. A contratação depende da decisão do cliente.</p>}
        {kind === 'countered' && <>
          <Input name="response-amount" label="Valor total (R$)" required inputMode="decimal"
            disabled={busy} value={amount} error={errors.amount} onChange={(event) => { setAmount(event.target.value); setErrors((current) => ({ ...current, amount: undefined })) }} />
          {cents !== null && <p>Valor proposto de R$ {formatTariffAmount(cents)}.</p>}
        </>}
        {kind !== 'agreed' && <Textarea name="response-reason" label={kind === 'countered' ? 'Justificativa' : 'Justificativa opcional'}
          disabled={busy} required={kind === 'countered'} maxLength={responseReasonLimit} value={reason}
          error={errors.reason} onChange={(event) => { setReason(event.target.value); setErrors((current) => ({ ...current, reason: undefined })) }} />}
        {kind === 'declined' && <p>A recusa encerra esta solicitação.</p>}
        <div className="flex flex-wrap gap-2">
          <Button type="submit" loading={busy}>{kind === 'agreed' ? 'Registrar concordância' : kind === 'countered' ? 'Enviar contraproposta' : 'Registrar recusa'}</Button>
          <Button variant="outline" disabled={busy} onClick={() => { setKind(undefined); trigger.current?.focus() }}>Voltar</Button>
        </div>
      </form>}
    </>}
  </Card>
}
