import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Checkbox from '../../components/ui/Checkbox'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Textarea from '../../components/ui/Textarea'
import { useAuth } from '../../contexts/authContext'
import { initialNeedDraft } from '../../domain/freightNeed'
import type { NeedDraft, NeedErrors } from '../../domain/freightNeed'
import { formatTariffAmount } from '../../domain/tariff'
import { formatMeasure, vehicleTypes } from '../../domain/vehicle'
import { searchProviders } from '../../services/providerSearch'
import { distanceMessages, resolveSimulatedDistance, simulatedPoints } from '../../services/simulatedDistance'

function Endpoint({ label, value, error, onChange }: {
  label: string; value: string; error?: string; onChange: (id: string) => void
}) {
  const [uf, setUf] = useState('')
  const [municipality, setMunicipality] = useState('')
  const places = new Map(simulatedPoints.filter((point) => point.uf === uf).map((point) => [point.municipalityCode, point.municipality]))
  return <fieldset className="min-w-0 space-y-3">
    <legend className="font-semibold">{label}</legend>
    <Select label={'UF de ' + label.toLowerCase()} value={uf} error={!uf ? error : undefined} onChange={(event) => {
      setUf(event.target.value)
      setMunicipality('')
      onChange('')
    }}>
      <option value="">Selecione</option>
      {[...new Set(simulatedPoints.map((point) => point.uf))].map((state) => <option key={state}>{state}</option>)}
    </Select>
    <Select label={'Município de ' + label.toLowerCase()} disabled={!uf} value={municipality} error={uf && !municipality ? error : undefined} onChange={(event) => {
      setMunicipality(event.target.value)
      onChange('')
    }}>
      <option value="">Selecione</option>
      {[...places].map(([code, name]) => <option value={code} key={code}>{name}</option>)}
    </Select>
    <Select label={'Ponto fictício de ' + label.toLowerCase()} required disabled={!municipality} value={value} error={municipality ? error : undefined}
      onChange={(event) => onChange(event.target.value)}>
      <option value="">Selecione</option>
      {simulatedPoints.filter((point) => point.municipalityCode === municipality).map((point) =>
        <option key={point.id} value={point.id}>{point.label}</option>)}
    </Select>
  </fieldset>
}

function NeedPage({ userId }: { userId: string }) {
  const [draft, setDraft] = useState(initialNeedDraft)
  const [errors, setErrors] = useState<NeedErrors>({})
  const [result, setResult] = useState<ReturnType<typeof searchProviders>>()
  const form = useRef<HTMLFormElement>(null)
  const focusError = useRef(false)
  const distance = draft.originId && draft.destinationId ? resolveSimulatedDistance(draft.originId, draft.destinationId) : null

  useEffect(() => {
    if (focusError.current) {
      focusError.current = false
      form.current?.querySelector<HTMLElement>('[aria-invalid="true"]:not(:disabled)')?.focus()
    }
  }, [errors])

  function edit<K extends keyof NeedDraft>(field: K, value: NeedDraft[K]) {
    setDraft((previous) => ({ ...previous, [field]: value }))
    setErrors({})
    setResult(undefined)
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    const next = searchProviders(userId, draft)
    setResult(next)
    if (next.kind === 'invalid') {
      focusError.current = true
      setErrors(next.errors)
    } else if (next.kind === 'distanceError' && (next.reason === 'samePoint' || next.reason === 'invalidPoints' || next.reason === 'unsupported')) {
      focusError.current = true
      setErrors({ destinationId: distanceMessages[next.reason] })
    }
  }

  function field(key: Exclude<keyof NeedDraft, 'commonService'>, label: string, inputMode?: 'numeric' | 'decimal', required = false) {
    return <Input label={label} value={draft[key]} error={errors[key]} inputMode={inputMode} required={required}
      onChange={(event) => edit(key, event.target.value)} />
  }

  let message = ''
  if (result?.kind === 'searched') {
    if (result.incomplete) message = 'Pesquisa incompleta. Algumas opções não puderam ser verificadas.'
    else if (!result.candidates.length && !result.unavailableEstimates) message = 'Nenhum candidato compatível com os critérios demonstrativos foi encontrado.'
    else message = 'Pesquisa concluída.'
  } else if (result?.kind === 'unavailable') message = 'Pesquisa incompleta. A fonte de dados está indisponível.'
  else if (result?.kind === 'denied') message = 'A pesquisa exige uma sessão válida no contexto Cliente.'
  else if (result?.kind === 'invalid') message = 'Confira os campos indicados.'
  else if (result?.kind === 'distanceError') message = distanceMessages[result.reason]

  return <div className="space-y-4 [overflow-wrap:anywhere]">
    <h1 className="text-muv-h1 font-bold">Solicitar frete</h1>
    <p>Informe sua necessidade para pesquisar prestadores no recorte demonstrativo.</p>
    <form ref={form} onSubmit={submit} noValidate className="space-y-4">
      <Card className="space-y-4">
        <Select label="Modalidade" value={draft.modality} error={errors.modality} onChange={(event) => edit('modality', event.target.value)}>
          <option value="PESSOA">Pessoas</option><option value="ENCOMENDA">Encomendas</option>
        </Select>
        <div className="grid gap-4 sm:grid-cols-2">
          <Endpoint label="Origem" value={draft.originId} error={errors.originId} onChange={(point) => edit('originId', point)} />
          <Endpoint label="Destino" value={draft.destinationId} error={errors.destinationId} onChange={(point) => edit('destinationId', point)} />
        </div>
        <div role="status">
          <p className="font-semibold">Distância simulada</p>
          {distance?.kind === 'resolved' ? <p>{formatMeasure(distance.meters, 3)} km · Percurso fictício</p>
            : distance ? <p>{distanceMessages[distance.kind]} {distance.kind === 'unsupported' && 'Escolha outros pontos.'}</p>
            : <p>{simulatedPoints.length ? 'Selecione os dois pontos.' : distanceMessages.unavailable}</p>}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Input label="Data pretendida" required type="date" value={draft.date} error={errors.date} onChange={(event) => edit('date', event.target.value)} />
          <Input label="Horário pretendido (opcional)" helperText="Horário informado para a origem." type="time" value={draft.time} error={errors.time} onChange={(event) => edit('time', event.target.value)} />
        </div>
      </Card>
      {draft.modality === 'PESSOA' ? <Card className="space-y-3">
        <h2 className="text-muv-h2 font-semibold">Pessoas</h2>
        <Input label="Passageiros" required inputMode="numeric" helperText="Exclua o condutor." value={draft.passengers} error={errors.passengers} onChange={(event) => edit('passengers', event.target.value)} />
        {field('luggage', 'Bagagem (opcional)')}
        <p>A acomodação da bagagem depende de confirmação posterior.</p>
      </Card> : <Card className="space-y-3">
        <h2 className="text-muv-h2 font-semibold">Encomendas</h2>
        {field('description', 'Descrição da encomenda', undefined, true)}
        <div className="grid gap-3 sm:grid-cols-3">
          {field('packages', 'Quantidade de volumes', 'numeric', true)}
          {field('weight', 'Peso total (kg)', 'decimal', true)}
          {field('volume', 'Volume total (m³)', 'decimal', true)}
        </div>
        <Checkbox label="Confirmo que se trata de serviço comum, sem carga perigosa ou operação especializada."
          required checked={draft.commonService} error={errors.commonService} onChange={(event) => edit('commonService', event.target.checked)} />
        <fieldset className="space-y-3">
          <legend className="font-semibold">Dimensões de um volume (opcionais)</legend>
          {field('item', 'Identificação do volume')}
          <div className="grid gap-3 sm:grid-cols-3">
            {field('length', 'Comprimento (cm)', 'decimal')}
            {field('width', 'Largura (cm)', 'decimal')}
            {field('height', 'Altura (cm)', 'decimal')}
          </div>
          <p>As dimensões são informativas. A acomodação física precisa de confirmação posterior.</p>
        </fieldset>
      </Card>}
      <Textarea label="Observações (opcional)" value={draft.notes} error={errors.notes} onChange={(event) => edit('notes', event.target.value)} />
      <Button type="submit">Pesquisar prestadores</Button>
    </form>
    <p role="status">{message}</p>
    {result?.kind === 'searched' && <Card className="space-y-3">
      <h2 className="text-muv-h2 font-semibold">Resumo da pesquisa</h2>
      <p>Disponibilidade não verificada. Valores estimados com distância simulada.</p>
      {result.unavailableEstimates > 0 && <p>Estimativa indisponível para parte das opções.</p>}
      {Object.entries(vehicleTypes).map(([category, name]) => {
        const candidates = result.candidates.filter((candidate) => candidate.category === category)
        if (!candidates.length) return null
        return <section key={category}>
          <h3 className="font-semibold">{name} · {candidates.length}</h3>
          <ul>{candidates.map((candidate) => <li key={candidate.estimate.tariffId}>
            {candidate.name} · R$ {formatTariffAmount(candidate.estimate.cents)}
          </li>)}</ul>
        </section>
      })}
    </Card>}
  </div>
}

export default function ProviderSearchPage() {
  const { user } = useAuth()
  return user ? <NeedPage key={user.id} userId={user.id} /> : null
}
