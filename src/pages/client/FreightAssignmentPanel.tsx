import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Checkbox from '../../components/ui/Checkbox'
import Select from '../../components/ui/Select'
import Textarea from '../../components/ui/Textarea'
import { formatMeasure } from '../../domain/vehicle'
import type { ProviderReference } from '../../domain/providerReference'
import type { FreightRequestDetail } from '../../services/freightRequestQueries'
import { assessFreightAssignment, confirmFreightAssignment, listAssignmentOptions, recoverFreightAssignment } from '../../services/freightAssignments'
import type { AssignmentOperation } from '../../services/freightAssignments'

const messages = {
  denied: 'O contexto atual não pode designar este frete.',
  invalid: 'Confira os identificadores da operação.',
  stale: 'A designação foi atualizada. Revise a seleção atual.',
  impeded: 'Altere pelo menos um recurso permitido para substituir.',
  ineligible: 'O par selecionado não atende às condições do frete.',
  inconclusive: 'A compatibilidade ficou inconclusiva. Confira as fontes operacionais.',
  clock: 'Confira data e horário no dispositivo.',
  occupied: 'Um recurso está ocupado em outro frete iniciado.',
  conflict: 'O motorista ou o veículo já tem designação vigente na data contratada.',
  declarationMissing: 'Confirme a declaração de disponibilidade deste par.',
  invalidReason: 'Informe uma justificativa de até 500 caracteres.',
  unavailable: 'Uma fonte necessária está indisponível.',
  inconsistent: 'A coleção está inconsistente.',
  divergent: 'O legado da coleção apresenta divergência.',
  operationConflict: 'Esta identidade de operação está associada a outro conteúdo.',
  writeFailed: 'A gravação falhou. A designação anterior foi preservada.',
  indeterminate: 'A gravação ainda não foi confirmada. Consulte a operação antes de continuar.',
} as const

type PanelProps = {
  audience: ProviderReference['kind']; freight: NonNullable<FreightRequestDetail['freight']>
  refresh: () => void; pending?: AssignmentOperation; setPending: (value?: AssignmentOperation) => void
}

export default function FreightAssignmentPanel({ audience, freight, refresh, pending, setPending }: PanelProps) {
  const interrupted = freight.status === 'INTERROMPIDO'
  const history = freight.assignments ?? []
  const current = history.at(-1)
  const revision = freight.operationalRevision ?? 0
  const [editing, setEditing] = useState(!current)
  const [revisionAtEdit, setRevisionAtEdit] = useState(revision)
  const [driverKey, setDriverKey] = useState(current?.linkId ?? current?.professionalId ?? '')
  const [vehicleId, setVehicleId] = useState(current?.vehicleId ?? '')
  const [available, setAvailable] = useState(false)
  const [reason, setReason] = useState('')
  const [assessment, setAssessment] = useState<ReturnType<typeof assessFreightAssignment>>()
  const [notice, setNotice] = useState('')
  const [errorField, setErrorField] = useState<'driver' | 'vehicle' | 'reason' | 'availability'>()
  const [busy, setBusy] = useState(false)
  const running = useRef(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const region = useRef<HTMLParagraphElement>(null)
  const form = useRef<HTMLFormElement>(null)
  const substitute = useRef<HTMLButtonElement>(null)
  const options = editing && !pending ? listAssignmentOptions(audience, freight.id) : null
  const drivers = options?.kind === 'ready' ? options.drivers : []
  const driver = audience === 'autonomous' ? drivers[0] : drivers.find((item) => item.linkId === driverKey)
  const vehicles = options?.kind === 'ready' ? options.vehicles : []
  const pair = driver && { professionalId: driver.professionalId, linkId: driver.linkId, vehicleId }

  useEffect(() => { if (editing) heading.current?.focus() }, [editing])

  function resetCheck() {
    setAvailable(false)
    setAssessment(undefined)
    setErrorField(undefined)
    setNotice('')
  }

  function firstError(field: NonNullable<typeof errorField>, message: string) {
    setNotice(message)
    setErrorField(field)
    form.current?.querySelector<HTMLElement>('[name="assignment-' + field + '"]')?.focus()
  }

  function check() {
    if (!pair) return firstError('driver', 'Selecione o motorista.')
    if (!pair.vehicleId) return firstError('vehicle', 'Selecione o veículo.')
    setErrorField(undefined)
    const result = assessFreightAssignment(audience, freight.id, pair)
    setAssessment(result)
    setNotice(result.kind === 'eligible'
      ? interrupted ? 'Par apto no recorte demonstrativo, sem conflito de data ou ocupação ativa conhecida.'
        : 'Condições demonstrativas atendidas. Sem conflito conhecido na data.'
      : messages[result.kind])
    region.current?.focus()
  }

  async function submit(event: FormEvent) {
    event.preventDefault()
    if (running.current || pending || !pair || assessment?.kind !== 'eligible') return
    if (revision !== revisionAtEdit) {
      setEditing(false)
      setNotice(messages.stale)
      return
    }
    if (current && (!reason.trim() || reason.trim().length > 500)) return firstError('reason', messages.invalidReason)
    if (!available) return firstError('availability', messages.declarationMissing)
    const operation = { ...pair, id: crypto.randomUUID(), freightId: freight.id, revision, previousId: current?.id ?? null, available, reason }
    setBusy(true)
    running.current = true
    try {
      const outcome = await confirmFreightAssignment(audience, operation)
      if (outcome.kind === 'published' || outcome.kind === 'existing') {
        setEditing(false)
        setNotice(current ? 'Recursos substituídos.' : 'Designação confirmada.')
        refresh()
      } else {
        setNotice(messages[outcome.kind])
        if (outcome.kind === 'indeterminate') setPending(operation)
        else if (outcome.kind === 'stale' || outcome.kind === 'denied') {
          setEditing(false)
          refresh()
        }
      }
      region.current?.focus()
    } finally {
      setBusy(false)
      running.current = false
    }
  }

  function recover() {
    if (!pending) return
    const result = recoverFreightAssignment(audience, pending)
    if (result.kind === 'existing' || result.kind === 'missing' || result.kind === 'operationConflict') {
      setPending(undefined)
      if (result.kind !== 'missing') setEditing(false)
      setNotice(result.kind === 'existing' ? 'Publicação confirmada.'
        : result.kind === 'missing' ? 'A operação não foi publicada. Confira os recursos antes de tentar novamente.' : messages.operationConflict)
      refresh()
    } else setNotice(messages[result.kind])
    region.current?.focus()
  }

  return <Card className="space-y-4">
    <h2 className="font-semibold">Designação operacional</h2>
    {current && <ol className="space-y-3">
      {history.map((item, index) => <li key={item.id} className="space-y-1">
        <h3 className="font-semibold">{index === history.length - 1 ? 'Designação vigente' : 'Designação anterior'}</h3>
        <p>{item.snapshot.driverName} · {item.snapshot.vehicleName} · {item.snapshot.plate} · {item.snapshot.color}</p>
        <p>{'passengers' in item.snapshot.capacity ? item.snapshot.capacity.passengers + ' passageiros'
          : formatMeasure(item.snapshot.capacity.grams, 3) + ' kg · ' + formatMeasure(item.snapshot.capacity.liters, 3) + ' m³'}</p>
        <p>Disponibilidade declarada pelo responsável para {item.date.split('-').reverse().join('/')}.</p>
        <p><time dateTime={item.at}>{new Date(item.at).toLocaleString('pt-BR')}</time></p>
        {item.reason && <p className="whitespace-pre-wrap">{item.reason}</p>}
      </li>)}
    </ol>}
    <p role="status" ref={region} tabIndex={-1}>{busy ? 'Verificando e registrando a designação…'
      : notice || (pending ? messages.indeterminate : '')}</p>
    {pending ? <Button onClick={recover}>Consultar operação</Button> : editing ? <>
      {options && options.kind !== 'ready' && <>
        <p role="status">{messages[options.kind]}</p>
        <Button onClick={refresh}>Tentar novamente</Button>
      </>}
      {options?.kind === 'ready' && <form ref={form} className="space-y-4" onSubmit={submit}>
        <h3 ref={heading} tabIndex={-1} className="font-semibold">{current ? 'Substituir recursos' : 'Selecionar recursos'}</h3>
        {audience === 'autonomous' ? <p><strong>Motorista responsável</strong> {driver?.name ?? 'Perfil indisponível'}</p>
          : <Select label="Motorista vinculado" name="assignment-driver" value={driverKey} disabled={busy}
            error={errorField === 'driver' ? notice : undefined}
            onChange={(event) => { setDriverKey(event.target.value); resetCheck() }}>
            <option value="">Selecione</option>
            {drivers.map((item) => <option key={item.linkId} value={item.linkId ?? ''}>{item.name}</option>)}
          </Select>}
        <Select label="Veículo" name="assignment-vehicle" value={vehicleId} disabled={busy}
          error={errorField === 'vehicle' ? notice : undefined}
          onChange={(event) => { setVehicleId(event.target.value); resetCheck() }}>
          <option value="">Selecione</option>
          {vehicles.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
        </Select>
        {current && <Textarea label="Justificativa da substituição" name="assignment-reason" maxLength={500} value={reason}
          error={errorField === 'reason' ? notice : undefined} disabled={busy} onChange={(event) => setReason(event.target.value)} />}
        <Button variant="outline" disabled={busy} onClick={check}>Avaliar par</Button>
        {assessment?.kind === 'eligible' && <>
          <p>{assessment.snapshot.driverName} · {assessment.snapshot.vehicleName} · {assessment.snapshot.plate}</p>
          <Checkbox name="assignment-availability" label={interrupted
            ? 'Declaro a disponibilidade deste motorista e veículo para a continuidade do frete.'
            : 'Declaro a disponibilidade deste motorista e veículo para a data contratada.'}
            checked={available} disabled={busy} error={errorField === 'availability' ? notice : undefined}
            onChange={(event) => setAvailable(event.target.checked)} />
          <p>{interrupted ? 'O frete permanece interrompido até o executor confirmar a retomada.'
            : 'A confirmação registra o par. A execução permanece pendente.'}</p>
          <Button type="submit" loading={busy}>{current ? 'Confirmar substituição' : 'Confirmar designação'}</Button>
        </>}
      </form>}
      {current && <Button variant="outline" disabled={busy} onClick={() => {
        setEditing(false)
        requestAnimationFrame(() => substitute.current?.focus())
      }}>Voltar</Button>}
    </> : <div ref={(element) => { substitute.current = element?.querySelector('button') ?? null }}>
      <Button onClick={() => {
        resetCheck()
        setRevisionAtEdit(revision)
        setDriverKey(current?.linkId ?? current?.professionalId ?? '')
        setVehicleId(current?.vehicleId ?? '')
        setReason('')
        setEditing(true)
      }}>{current ? 'Substituir recursos' : 'Selecionar recursos'}</Button>
    </div>}
  </Card>
}
