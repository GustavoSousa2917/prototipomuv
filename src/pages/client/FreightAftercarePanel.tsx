import { CardRating } from '../../components/common/CardContent'
import { useShowcaseVariant } from '../../dev/useShowcaseVariant'
import { useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Textarea from '../../components/ui/Textarea'
import type { Terms } from '../../domain/freightAftercare'
import { queryAftercare, updateAftercare } from '../../services/freightAftercare'
import type { RequestAudience } from '../../services/freightRequestQueries'

type Audience = RequestAudience | 'admin'
type Case = Extract<ReturnType<typeof queryAftercare>, { kind: 'ready' }>['data'][number]
type Action = Parameters<typeof updateAftercare>[2]['action']

const money = (cents: number) => (cents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const dateLabel = (date: string) => date.split('-').reverse().join('/')
const termsLabel = ({ date, time, cents }: Terms) => [dateLabel(date), time || 'Sem horário', money(cents)].join(' · ')
const statusLabels = { pending: 'Pendente', accepted: 'Aceita', rejected: 'Recusada', withdrawn: 'Retirada', terminal: 'Encerrada com o frete' }
const messages: Record<string, string> = {
  saved: 'Registro salvo.',
  stale: 'O frete mudou. Confira os dados atualizados e tente novamente.',
  denied: 'A ação não está disponível para este perfil ou estado do frete.',
  invalid: 'Confira os campos e informe uma mudança válida.',
  conflict: 'A designação não pôde ser confirmada para a nova data. Regularize os recursos ou solicite a retirada da proposta.',
  unavailable: 'Não foi possível confirmar a gravação. Confira os registros antes de tentar novamente.',
}

type Draft = 'propose' | 'open' | 'respond' | 'close' | 'review'

function centsFromInput(value: string) {
  const match = /^(\d+)(?:[,.](\d{1,2}))?$/.exec(value.trim())
  return match ? Number(match[1]) * 100 + Number((match[2] ?? '').padEnd(2, '0')) : NaN
}

export function AftercareCase({ audience, item, refresh }: { audience: Audience; item: Case; refresh: () => void }) {
  const variant = useShowcaseVariant()
  const [draft, setDraft] = useState<Draft | undefined>(() => {
    if (variant === 'rating-form' && item.canReview) return 'review'
    if (variant === 'dispute-form' && item.canOpen) return 'open'
  })
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const status = useRef<HTMLParagraphElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  const opener = useRef<HTMLButtonElement>(null)

  function open(next: Draft, trigger: HTMLButtonElement) {
    opener.current = trigger
    setText('')
    setMessage('')
    setDraft(next)
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('input, select, textarea')?.focus())
  }

  async function save(action: Action) {
    setBusy(true)
    const result = await updateAftercare(audience, item.id, { revision: item.revision, operationalRevision: item.operationalRevision, action })
    setBusy(false)
    setMessage(messages[result])
    if (result === 'saved') setDraft(undefined)
    refresh()
    status.current?.focus()
  }

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    if (draft === 'propose') {
      if (!item.terms) return
      void save({ kind: draft, text, terms: { date: String(form.get('date') ?? item.terms.date),
        time: String(form.get('time') ?? item.terms.time), cents: centsFromInput(String(form.get('amount'))) } })
    } else if (draft === 'review') void save({ kind: draft, text, score: Number(form.get('score')) })
    else if (draft) void save({ kind: draft, text })
  }

  const formLabel = { propose: 'Enviar proposta', open: 'Registrar contestação', respond: 'Registrar resposta',
    close: 'Confirmar encerramento', review: 'Registrar avaliação' }
  let agreementControls: ReactNode
  if (item.pending && audience === 'client') {
    agreementControls = <div className="flex flex-wrap gap-2">
      <Button disabled={busy} onClick={() => void save({ kind: 'accept', proposalId: item.pending!.id })}>Aceitar alteração</Button>
      <Button disabled={busy} variant="outline" onClick={() => void save({ kind: 'reject', proposalId: item.pending!.id })}>Recusar alteração</Button>
    </div>
  } else if (item.pending) {
    agreementControls = <Button disabled={busy} variant="outline" onClick={() => void save({ kind: 'withdraw', proposalId: item.pending!.id })}>Retirar proposta</Button>
  } else if (item.canPropose) {
    agreementControls = <Button disabled={busy} variant="outline" onClick={(event) => open('propose', event.currentTarget)}>Propor alteração</Button>
  }

  return <div className="space-y-3 [overflow-wrap:anywhere]">
    {item.terms && item.original && (item.canPropose || item.agreements.length > 0) && <Card className="space-y-2">
      <h2 className="font-semibold">Alterações de acordo</h2>
      <p>Contrato original · {termsLabel(item.original)}</p>
      <p>Condições vigentes · {termsLabel(item.terms)}</p>
      {item.agreements.map((agreement) => <div key={agreement.id} className="border-t pt-2">
        <p>{statusLabels[agreement.status]} · {termsLabel(agreement.terms)}</p>
        <p>{agreement.reason}</p>
        <p><time dateTime={agreement.at}>{new Date(agreement.at).toLocaleString('pt-BR')}</time>
          {agreement.resolvedAt && <> · Decisão em {new Date(agreement.resolvedAt).toLocaleString('pt-BR')}</>}</p>
      </div>)}
      {item.pending && <p>Enquanto a proposta estiver pendente, o início e a retomada ficam bloqueados.</p>}
      {agreementControls}
    </Card>}
    {(item.dispute || item.canOpen) && <Card className="space-y-2">
      <h2 className="font-semibold">Contestação</h2>
      {audience === 'admin' && <p>Frete {item.id} · {item.client} · {item.provider}</p>}
      {item.dispute && <>
        <p>{item.dispute.status} · {new Date(item.dispute.at).toLocaleString('pt-BR')}</p>
        <p>Motivo: {item.dispute.reason}</p>
        {item.dispute.response && <p>Resposta do prestador: {item.dispute.response}</p>}
        {item.dispute.closedBy && <p>Encerrada {item.dispute.closedBy === 'admin' ? 'pela administração' : 'pelo cliente'}.
          {item.dispute.closureReason && <> {item.dispute.closureReason}</>}</p>}
      </>}
      <div className="flex flex-wrap gap-2">
        {item.canOpen && <Button disabled={busy} variant="outline" onClick={(event) => open('open', event.currentTarget)}>Abrir contestação</Button>}
        {item.canRespond && <Button disabled={busy} variant="outline" onClick={(event) => open('respond', event.currentTarget)}>Responder contestação</Button>}
        {item.canClose && <Button disabled={busy} variant="outline" onClick={(event) => open('close', event.currentTarget)}>Encerrar contestação</Button>}
      </div>
    </Card>}
    {(item.terms && (item.rating || item.canReview || item.review)) && <Card className="space-y-2">
      <h2 className="font-semibold">Avaliação do prestador</h2>
      <p>{item.rating ? `${item.rating.average.toLocaleString('pt-BR', { maximumFractionDigits: 2 })} de 5 · ${item.rating.count} avaliação(ões)` : 'Ainda sem avaliações'}</p>
      {item.review && <div className="space-y-1">
        <p className="text-muv-small text-muted">Nota deste frete</p>
        <CardRating score={item.review.score} />
        {item.review.comment && <p className="whitespace-pre-wrap">{item.review.comment}</p>}
      </div>}
      {item.canReview && <Button disabled={busy} variant="outline" onClick={(event) => open('review', event.currentTarget)}>Avaliar prestador</Button>}
    </Card>}
    {draft && <Card>
      <form ref={formRef} key={draft} onSubmit={send} className="space-y-3" aria-label={formLabel[draft]}>
        <h2 className="font-semibold">{formLabel[draft]}</h2>
        {draft === 'propose' && item.terms && <>
          {item.canReschedule && <>
            <Input name="date" label="Nova data" type="date" required defaultValue={item.terms.date} />
            <Input name="time" label="Novo horário" type="time" defaultValue={item.terms.time} />
          </>}
          <Input name="amount" label="Valor total em reais" inputMode="decimal" required defaultValue={(item.terms.cents / 100).toFixed(2).replace('.', ',')} />
        </>}
        {draft === 'review' && <Select name="score" label="Nota" required defaultValue="">
          <option value="">Selecione a nota</option>
          {[1, 2, 3, 4, 5].map((value) => <option key={value} value={value}>{value}</option>)}
        </Select>}
        <Textarea label={draft === 'review' ? 'Comentário opcional' : draft === 'respond' ? 'Resposta'
          : draft === 'close' && audience !== 'admin' ? 'Justificativa opcional' : 'Justificativa'} maxLength={500}
          required={draft !== 'review' && (draft !== 'close' || audience === 'admin')} value={text} onChange={(event) => setText(event.target.value)} />
        <div className="flex flex-wrap gap-2">
          <Button type="submit" loading={busy}>{formLabel[draft]}</Button>
          <Button disabled={busy} variant="outline" onClick={() => { setDraft(undefined); (opener.current ?? status.current)?.focus() }}>Voltar</Button>
        </div>
      </form>
    </Card>}
    <p tabIndex={-1} ref={status} role="status">{message}</p>
  </div>
}

export default function FreightAftercarePanel({ audience, id, refresh }: { audience: RequestAudience; id: string; refresh: () => void }) {
  const result = queryAftercare(audience, id)
  const item = result.kind === 'ready' ? result.data[0] : undefined
  return item ? <AftercareCase key={id} audience={audience} item={item} refresh={refresh} /> : null
}
