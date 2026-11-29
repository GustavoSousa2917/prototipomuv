import { Link, useLocation, useSearchParams } from 'react-router'
import { historicalNeedDraft } from '../../domain/freightRequest'
import { providerKey } from '../../domain/providerReference'
import { prepareFreightRetry } from '../../services/freightRequests'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Checkbox from '../../components/ui/Checkbox'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Textarea from '../../components/ui/Textarea'
import { FreightRequestReceipt, FreightRequestSend } from './FreightRequestSend'
import type { FreightRequest } from '../../domain/freightRequest'
import { freightRequestRepository } from '../../repositories/freightRequestRepository'
import { useShowcaseVariant } from '../../dev/useShowcaseVariant'
import { useAuth } from '../../contexts/authContext'
import { initialNeedDraft } from '../../domain/freightNeed'
import type { NeedDraft, NeedErrors } from '../../domain/freightNeed'
import { formatMeasure, vehicleTypes } from '../../domain/vehicle'
import type { VehicleType } from '../../domain/vehicle'
import { revalidateProvider, sameQuoteReference, sameQuotedTerms, searchProviders } from '../../services/providerSearch'
import type { SearchCandidate, SearchResult } from '../../services/providerSearch'
import { NeedSummary, ProviderCard, ProviderComparison, SearchCategories, QuoteConfirmation } from './ProviderSearchResults'
import { captureSearchSources, useSearchFreshness } from './providerSearchFreshness'
import { distanceMessages, resolveSimulatedDistance, simulatedPoints } from '../../services/simulatedDistance'

function Endpoint({ label, value, error, onChange }: {
  label: string; value: string; error?: string; onChange: (id: string) => void
}) {
  const historical = simulatedPoints.find((point) => point.id === value)
  const [uf, setUf] = useState(historical?.uf ?? '')
  const [municipality, setMunicipality] = useState(historical?.municipalityCode ?? '')
  const places = new Map(simulatedPoints.filter((point) => point.uf === uf).map((point) => [point.municipalityCode, point.municipality]))
  return <fieldset className="min-w-0 space-y-3">
    <legend className="font-semibold">{label}</legend>
    {value && !historical && <p role="status">Este ponto histórico não está disponível. Selecione um ponto atual.</p>}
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

function initialShowcaseSearch(userId: string, variant: string | undefined) {
  if (!variant || !['results', 'compare', 'review', 'send'].includes(variant)) return
  const draft = { ...initialNeedDraft, originId: 'fortaleza-a', destinationId: 'fortaleza-b', date: localDate(), passengers: '1' }
  const result = searchProviders(userId, draft)
  if (result.kind !== 'searched' || !result.candidates.length) return
  const candidate = result.candidates[0]
  const step = variant === 'results' ? 'category' : variant === 'compare' ? 'compare' : 'review'
  return { draft, result, candidate, step, sourcesMatch: captureSearchSources() } as const
}

function NeedPage({ userId, start, retry }: { userId: string; start: () => void; retry: FreightRequest | null }) {
  const variant = useShowcaseVariant()
  const [example] = useState(() => initialShowcaseSearch(userId, variant))
  const [needId] = useState(() => retry?.needId ?? crypto.randomUUID())
  const excludedRecipient = retry && retry.status !== 'closedByClient' ? providerKey(retry.recipient) : null
  const [preparing, setPreparing] = useState(variant === 'send' && !!example)
  const [receipt, setReceipt] = useState<{ request: FreightRequest; recovered: boolean }>()
  const [draft, setDraft] = useState(() => retry ? historicalNeedDraft(retry.need) : example?.draft ?? initialNeedDraft)
  const [errors, setErrors] = useState<NeedErrors>({})
  const [result, setResult] = useState<SearchResult | undefined>(example?.result)
  const [step, setStep] = useState<'edit' | 'category' | 'compare' | 'review'>(example?.step ?? 'edit')
  const [category, setCategory] = useState<VehicleType | undefined>(example?.candidate.category)
  const [selected, setSelected] = useState<SearchCandidate | undefined>(example?.step === 'review' ? example.candidate : undefined)
  const [pending, setPending] = useState<{ candidate: SearchCandidate; review: boolean }>()
  const [stale, setStale] = useState(false)
  const [civilChanged, setCivilChanged] = useState(false)
  const [message, setMessage] = useState('')
  const [sourcesMatch, setSourcesMatch] = useState<(() => boolean) | undefined>(() => example?.sourcesMatch)
  const stepHeading = useRef<HTMLHeadingElement>(null)
  const previousStep = useRef(step)
  const previousConfirmation = useRef(false)
  const invalidate = useCallback((dateChanged: boolean) => {
    setStale(true)
    if (dateChanged) setCivilChanged(true)
  }, [])
  useSearchFreshness(result?.evaluatedAt, sourcesMatch, invalidate)
  useEffect(() => {
    if (previousStep.current !== step) {
      previousStep.current = step
      stepHeading.current?.focus()
    }
  }, [step])
  useEffect(() => {
    if (previousConfirmation.current && !pending && step === 'compare') stepHeading.current?.focus()
    previousConfirmation.current = !!pending
  }, [pending, step])
  const form = useRef<HTMLFormElement>(null)
  const distance = draft.originId && draft.destinationId ? resolveSimulatedDistance(draft.originId, draft.destinationId) : null

  useEffect(() => {
    if (Object.keys(errors).length) form.current?.querySelector<HTMLElement>('[aria-invalid="true"]:not(:disabled)')?.focus()
  }, [errors])

  function clearSelection() {
    setSelected(undefined)
    setPending(undefined)
  }

  function clearResearch() {
    setResult(undefined)
    setSourcesMatch(undefined)
    setCategory(undefined)
    clearSelection()
    setStale(false)
    setCivilChanged(false)
  }

  function edit<K extends keyof NeedDraft>(field: K, value: NeedDraft[K]) {
    if (draft[field] === value) return
    setDraft((previous) => ({ ...previous, [field]: value }))
    setErrors({})
    clearResearch()
    setMessage('')
  }

  function acceptResearch(next: SearchResult, match: () => boolean) {
    setResult(excludedRecipient ? { ...next, candidates: next.candidates.filter((candidate) => providerKey(candidate.provider) !== excludedRecipient) } : next)
    setSourcesMatch(() => match)
    setStale(false)
    setCivilChanged(false)
  }

  function inputFailure(next: Exclude<ReturnType<typeof searchProviders>, SearchResult>) {
    if (next.kind === 'unavailable') {
      setStale(true)
      setMessage('Avaliação inconclusiva. A fonte de dados está indisponível. Tente atualizar.')
      return
    }
    if (next.kind === 'distanceError' && next.reason === 'unavailable') {
      setStale(true)
      setMessage(distanceMessages.unavailable + ' Tente atualizar.')
      return
    }
    clearResearch()
    setStep('edit')
    if (next.kind === 'invalid') {
      setErrors(next.errors)
      setMessage(next.errors.date ? 'Atualize a data pretendida e pesquise novamente.' : 'Confira os campos indicados.')
    } else if (next.kind === 'distanceError') {
      setErrors({ destinationId: distanceMessages[next.reason] })
      setMessage(distanceMessages[next.reason])
    } else setMessage('A pesquisa exige uma sessão válida no contexto Cliente.')
  }

  function research() {
    const match = captureSearchSources()
    const next = searchProviders(userId, draft)
    if (next.kind !== 'searched') {
      inputFailure(next)
      return
    }
    acceptResearch(next, match)
    clearSelection()
    setCategory(undefined)
    setMessage('')
    setStep('category')
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    research()
  }

  function chooseCategory(choice: VehicleType) {
    if (stale) return
    if (choice !== category) clearSelection()
    setCategory(choice)
    setMessage('')
    setStep('compare')
  }

  function validate(candidate: SearchCandidate, review: boolean, confirmation?: SearchCandidate) {
    const match = captureSearchSources()
    const next = revalidateProvider(userId, draft, candidate)
    if (next.kind === 'current') {
      acceptResearch(next.result, match)
      const baseline = confirmation ?? candidate
      if (!sameQuotedTerms(baseline.estimate, next.candidate.estimate)) {
        setSelected(candidate)
        setPending({ candidate: next.candidate, review })
        setStep('compare')
        setMessage(confirmation ? 'O preço ou a distância mudou novamente. Confira os novos valores.' : 'Confirme a alteração antes de continuar.')
        return
      }
      setSelected(next.candidate)
      setPending(undefined)
      setMessage(!sameQuoteReference(baseline.estimate, next.candidate.estimate)
        ? 'Referência da estimativa atualizada, sem mudança de preço ou distância.'
        : review ? '' : 'Prestador selecionado.')
      setStep(review ? 'review' : 'compare')
      return
    }
    if (next.kind === 'ineligible' || next.kind === 'inconclusive' || next.kind === 'estimateUnavailable') {
      acceptResearch(next.result, match)
      setPending(undefined)
      if (next.kind === 'ineligible') {
        setSelected(undefined)
        setMessage('O candidato deixou de atender aos critérios demonstrativos. Atualize a pesquisa ou escolha outro prestador.')
      } else {
        setSelected(candidate)
        setStale(true)
        setMessage(next.kind === 'inconclusive' ? 'Avaliação inconclusiva para o prestador escolhido. Atualize para tentar novamente.'
          : 'Estimativa indisponível para o prestador escolhido. Atualize para tentar novamente.')
      }
      setStep('compare')
      return
    }
    inputFailure(next)
  }

  function editNeed() {
    setStep('edit')
    setMessage('')
  }

  function field(key: Exclude<keyof NeedDraft, 'commonService'>, label: string, inputMode?: 'numeric' | 'decimal', required = false) {
    return <Input label={label} value={draft[key]} error={errors[key]} inputMode={inputMode} required={required}
      onChange={(event) => edit(key, event.target.value)} />
  }

  const researchStatus = result?.incomplete ? 'Pesquisa incompleta. Algumas opções não puderam ser verificadas.'
    : result && !result.candidates.length && !result.unavailableEstimates
      ? 'Nenhum candidato compatível com os critérios demonstrativos foi encontrado.' : ''
  const pastDate = civilChanged && !!result && draft.date < localDate()
  const stageTitle = { edit: 'Caracterizar necessidade', category: 'Escolher categoria', compare: 'Comparar prestadores', review: 'Revisar seleção' }

  if (receipt) return <FreightRequestReceipt {...receipt} start={start} />

  return <>
    {preparing && selected && result && <FreightRequestSend userId={userId} needId={needId} previousAttemptId={retry?.id} initialOperational={retry?.operational} draft={draft}
      selected={selected} result={result} back={() => {
        setPreparing(false)
        requestAnimationFrame(() => stepHeading.current?.focus())
      }} published={(request, recovered) => setReceipt({ request, recovered })} />}
    <div hidden={preparing} className={preparing ? 'hidden' : 'space-y-4 [overflow-wrap:anywhere]'}>
    <h1 className="text-muv-h1 font-bold">Solicitar frete</h1>
    {retry && <p>Nova tentativa da mesma necessidade. Revise os dados históricos e faça uma nova pesquisa.
      {excludedRecipient && ' Após a recusa, escolha outro prestador.'}
      {draft.date && draft.date < localDate() && ' A data histórica passou. Atualize a data pretendida.'}</p>}
    <h2 ref={stepHeading} tabIndex={-1} className="text-muv-h2 font-semibold">{stageTitle[step]}</h2>
    <p role="status">
      {step === 'review' && !stale && 'Seleção revisada. '}
      {message}
      {stale && step !== 'edit' && (pastDate ? ' A data pretendida passou. Edite a necessidade.' : ' Atualização necessária antes de avançar.')}
    </p>
    <form ref={form} onSubmit={submit} noValidate hidden={step !== 'edit'} className={step === 'edit' ? 'space-y-4' : 'hidden'}>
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
    {step !== 'edit' && result && <>
      <p role="status">{researchStatus}</p>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={editNeed}>Editar necessidade</Button>
        <Button variant="outline" onClick={() => selected ? validate(selected, step === 'review') : research()}>Atualizar pesquisa</Button>
      </div>
      <NeedSummary result={result} />
      {step === 'category' && <>
        <p>Disponibilidade não verificada.</p>
        <SearchCategories result={result} disabled={stale} choose={chooseCategory} />
      </>}
      {step === 'compare' && category && <>
        <div className="flex flex-wrap items-center gap-3">
          <p className="font-semibold">Categoria escolhida · {vehicleTypes[category]}</p>
          <Button variant="outline" onClick={() => { setStep('category'); setMessage('') }}>Voltar às categorias</Button>
        </div>
        {pending && selected && <QuoteConfirmation previous={selected} current={pending.candidate}
          confirm={() => validate(selected, pending.review, pending.candidate)}
          cancel={() => { clearSelection(); setMessage('Escolha um prestador para continuar.') }} />}
        <ProviderComparison result={result} category={category} selected={selected} stale={stale} disabled={stale || !!pending}
          select={(candidate) => validate(candidate, false)} />
        {!result.candidates.some((candidate) => candidate.category === category) && <p>Nenhuma opção comparável nesta categoria.</p>}
        {selected && <Button disabled={stale || !!pending} onClick={() => validate(selected, true)}>Revisar seleção</Button>}
      </>}
      {step === 'review' && selected && <>
        <ProviderCard candidate={selected} stale={stale} />
        {stale ? <p>Revise novamente após atualizar a pesquisa.</p> : <Card className="space-y-2">
          <h3 className="font-semibold">Seleção revisada.</h3>
          <p>{result.need.modality === 'PESSOA'
            ? 'Acomodação da bagagem depende de confirmação.'
            : 'Acomodação física da encomenda depende de confirmação.'}</p>
          <p>Nenhuma solicitação foi enviada. Nenhum recurso foi reservado e nenhum valor foi contratado.</p>
          <Button onClick={() => setPreparing(true)}>Preparar envio</Button>
        </Card>}
        <Button variant="outline" onClick={() => { setMessage(''); setStep('compare') }}>Voltar à comparação</Button>
      </>}
    </>}
    {step === 'edit' && result && <Button variant="outline" onClick={() => setStep('category')}>Voltar aos resultados</Button>}
    </div>
  </>
}

function localDate() {
  const date = new Date()
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((part) => String(part).padStart(2, '0')).join('-')
}

export default function ProviderSearchPage() {
  const { user, access } = useAuth()
  const variant = useShowcaseVariant()
  const { state } = useLocation()
  const [journey, setJourney] = useState(0)
  const [params, setParams] = useSearchParams()
  const previousId = params.get('tentativa')
  if (!user || access?.activeContext?.kind !== 'client') return null
  if (variant === 'receipt') {
    const request = freightRequestRepository.read().find(({ id, clientId }) => id === state?.receiptId && clientId === user.id)
    if (request) return <FreightRequestReceipt request={request} recovered={false}
      start={() => setParams({}, { state: null })} />
  }
  const retry = previousId ? prepareFreightRetry(user.id, previousId) : null
  if (previousId && !retry) return <Card className="space-y-3">
    <h1 className="text-muv-h1 font-bold">Nova tentativa</h1>
    <p role="status">Esta tentativa não está disponível para reutilização.</p>
    <Link to="/cliente/solicitacoes" className="font-semibold text-primary underline">Voltar às solicitações</Link>
  </Card>
  return <NeedPage key={`${user.id}:${previousId ?? ''}:${journey}`} userId={user.id} retry={retry}
    start={() => { setParams({}); setJourney((previous) => previous + 1) }} />
}
