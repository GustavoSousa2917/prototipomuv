import { Search } from 'lucide-react'
import CardHeading from '../../components/common/CardHeading'
import Badge from '../../components/ui/Badge'
import { useReducer, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Textarea from '../../components/ui/Textarea'
import { contractedFreightRoutes, environmentRoutes } from '../../constants/environmentRoutes'
import { civilDate } from '../../domain/driverProfessional'
import { photoMaxBytes, validPhoto } from '../../repositories/lostPropertyRepository'
import { lostPropertyOptions, queryLostProperty, registerLostProperty, returnLostProperty } from '../../services/lostProperty'
import type { LostAudience } from '../../services/lostProperty'
import { useFreightRefresh } from '../client/useFreightRefresh'

const dateLabel = (date: string) => date.split('-').reverse().join('/')

async function readPhoto(file: File) {
  if (file.size > photoMaxBytes || !['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) return ''
  return new Promise<string>((resolve) => {
    const reader = new FileReader()
    reader.onload = () => resolve(typeof reader.result === 'string' && validPhoto(reader.result) ? reader.result : '')
    reader.onerror = () => resolve('')
    reader.onabort = () => resolve('')
    reader.readAsDataURL(file)
  })
}

export default function LostPropertyPage({ audience }: { audience: LostAudience }) {
  const { objetoId } = useParams()
  const navigate = useNavigate()
  const base = (audience === 'linkedDriver' ? environmentRoutes.linkedDriver : environmentRoutes[audience]) + '/achados-e-perdidos'
  const [, refresh] = useReducer((value: number) => value + 1, 0)
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const feedback = useRef<HTMLParagraphElement>(null)
  useFreightRefresh(refresh)
  const result = queryLostProperty(audience, objetoId)
  const vehicles = objetoId ? null : lostPropertyOptions(audience)
  const today = civilDate(new Date())

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = new FormData(form)
    const value = (key: string) => String(fields.get(key) ?? '')
    if (busy) return
    setBusy(true)
    let outcome
    if (objetoId) outcome = await returnLostProperty(audience, objetoId, value('recipient'), value('date'))
    else {
      const file = fields.get('photo')
      const photo = file instanceof File ? await readPhoto(file) : ''
      if (!photo) {
        setBusy(false)
        setNotice('Selecione uma foto PNG, JPEG ou WebP de até 500 kB.')
        form.querySelector<HTMLInputElement>('input[type=file]')?.focus()
        return
      }
      outcome = await registerLostProperty(audience, { photo, date: value('date'), vehicleId: value('vehicle'),
        freightId: value('freight'), description: value('description'), notes: value('notes') })
    }
    setBusy(false)
    setNotice(outcome === 'saved' ? 'Registro salvo.'
      : outcome === 'invalid' ? 'Confira a data, o veículo e a referência do frete, se informada.'
        : 'Não foi possível confirmar a gravação. Confira o acesso e o espaço disponível para as fotos.')
    if (outcome === 'saved') form.reset()
    refresh()
    feedback.current?.focus()
  }

  const item = objetoId && result.kind === 'ready' ? result.data[0] : undefined
  return <section className="space-y-4 [overflow-wrap:anywhere]">
    <h1 className="text-2xl font-semibold">Achados e perdidos</h1>
    {objetoId && <Button variant="outline" onClick={() => { setNotice(''); navigate(base) }}>Voltar aos objetos</Button>}
    <p role="status" tabIndex={-1} ref={feedback}>{notice}</p>
    {result.kind !== 'ready' ? <p role="status">Consulta indisponível neste contexto.</p> : objetoId ? item ? <>
      <Card className="space-y-2">
        <CardHeading title={item.description} icon={Search} meta={`Encontrado em ${dateLabel(item.date)}`}
          status={<Badge variant={item.returned ? 'success' : 'warning'}>{item.returned ? 'Devolvido' : 'Em guarda'}</Badge>} />
        <img className="max-h-72 max-w-full object-contain" alt="Foto do objeto encontrado" src={item.photo} />
        <p>Veículo: {item.vehicleLabel}</p>
        <p>Registro: {item.registeredBy} · {new Date(item.at).toLocaleString('pt-BR')}</p>
        {item.notes && <p>{item.notes}</p>}
        {item.freightId && <p>Frete relacionado: {audience === 'linkedDriver' ? item.freightId :
          <Link className="text-primary underline" to={contractedFreightRoutes[audience] + '/' + item.freightId}>{item.freightId}</Link>}</p>}
        {item.returned && <p>Devolvido a {item.returned.recipient} em {dateLabel(item.returned.date)} · Registro: {item.returned.registeredBy}.</p>}
      </Card>
      {item.canReturn && <Card>
        <form className="space-y-2" onSubmit={(event) => void submit(event)} aria-label="Registrar devolução">
          <h2 className="font-semibold">Registrar devolução</h2>
          <Input name="recipient" label="Nome fictício do recebedor" maxLength={500} required />
          <Input type="date" name="date" label="Data da devolução" defaultValue={today} min={item.date} max={today} required />
          <Button type="submit" loading={busy}>Confirmar devolução</Button>
        </form>
      </Card>}
    </> : <p role="status">Objeto indisponível neste contexto.</p> : <>
      {result.data.length ? <ul className="space-y-2">{result.data.map((entry) => <li key={entry.id}>
        <Card padding="sm" className="flex flex-wrap items-center gap-3">
          <img src={entry.photo} alt="" className="size-16 shrink-0 rounded-muv-input border border-border object-cover" />
          <div className="min-w-0 flex-1">
            <Link className="font-semibold text-primary underline" to={base + '/' + entry.id}>{entry.description}</Link>
            <p className="text-muv-small text-muted">Encontrado em {dateLabel(entry.date)}</p>
          </div>
          <Badge variant={entry.returned ? 'success' : 'warning'}>{entry.returned ? 'Devolvido' : 'Em guarda'}</Badge>
        </Card>
      </li>)}</ul> : <p>Nenhum objeto registrado.</p>}
      {vehicles?.length ? <Card>
        <form className="space-y-3" onSubmit={(event) => void submit(event)} aria-label="Registrar objeto">
          <h2 className="font-semibold">Registrar objeto</h2>
          <Input name="description" label="Descrição do objeto" required maxLength={500} />
          <Input type="file" name="photo" label="Foto do objeto (até 500 kB)" accept="image/png,image/jpeg,image/webp" required />
          <Input type="date" name="date" label="Data em que foi encontrado" defaultValue={today} max={today} required />
          <Select label="Veículo" name="vehicle" defaultValue="" required>
            <option value="">Selecione o veículo</option>
            {vehicles.map((vehicle) => <option key={vehicle.id} value={vehicle.id}>{vehicle.label}</option>)}
          </Select>
          <Input label="Identificador do frete (opcional)" name="freight" maxLength={128} />
          <Textarea label="Observação opcional" name="notes" maxLength={500} />
          <Button type="submit" loading={busy}>Registrar objeto</Button>
        </form>
      </Card> : <p>Disponibilize um veículo neste contexto para registrar um objeto.</p>}
    </>}
  </section>
}
