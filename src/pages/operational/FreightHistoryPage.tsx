import DataTable from '../../components/ui/DataTable'
import { History } from 'lucide-react'
import CardHeading from '../../components/common/CardHeading'
import { useReducer, useState } from 'react'
import { Link } from 'react-router'
import Card from '../../components/ui/Card'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import { civilDate } from '../../domain/driverProfessional'
import { queryFreightHistory } from '../../services/freightRequestQueries'
import type { RequestAudience } from '../../services/freightRequestQueries'
import { useFreightRefresh } from '../client/useFreightRefresh'

const dateLabel = (date: string) => date.split('-').reverse().join('/')
const money = (cents: number) => (cents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const normalize = (value: string) => value.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/\p{Diacritic}/gu, '')

export default function FreightHistoryPage({ audience }: { audience: RequestAudience }) {
  const [, refresh] = useReducer((count: number) => count + 1, 0)
  const [modality, setModality] = useState('')
  const [status, setStatus] = useState('')
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')
  const [text, setText] = useState('')
  useFreightRefresh(refresh)

  const result = queryFreightHistory(audience)
  const records = result.kind === 'ready' ? result.data : []
  const statuses = [...new Set(records.map((row) => row.status))].sort((a, b) => a.localeCompare(b, 'pt-BR'))
  const activeStatus = statuses.includes(status) ? status : ''
  const periodInvalid = Boolean(start && end && start > end)
  const normalizedText = normalize(text.trim())
  const visible = periodInvalid ? [] : records.filter((row) => {
    const date = civilDate(new Date(row.at))
    return (!modality || row.modality === modality) && (!activeStatus || row.status === activeStatus)
      && (!start || date >= start) && (!end || date <= end)
      && normalize([row.title, row.status, row.route, row.counterpart].join(' ')).includes(normalizedText)
  })

  return <section className="space-y-4 [overflow-wrap:anywhere]">
    <h1 className="text-muv-h1 font-bold">Histórico de atividades</h1>
    <p>Consulte os registros comerciais e operacionais. A linha do tempo completa fica no detalhe de cada frete.</p>
    {result.kind !== 'ready' ? <p role="status">O histórico não está disponível neste contexto.</p> : <>
      <Card>
        <fieldset className="grid gap-3 sm:grid-cols-2">
          <legend className="mb-3 font-semibold">Filtrar atividades</legend>
          <Input label="Pesquisar atividade" type="search" value={text} onChange={(event) => setText(event.target.value)} />
          <Select label="Modalidade" value={modality} onChange={(event) => setModality(event.target.value)}>
            <option value="">Todas</option><option value="PESSOA">Pessoas</option><option value="ENCOMENDA">Encomendas</option>
          </Select>
          <Select label="Situação" value={activeStatus} onChange={(event) => setStatus(event.target.value)}>
            <option value="">Todas</option>
            {statuses.map((item) => <option key={item}>{item}</option>)}
          </Select>
          <Input label="Início do período" type="date" value={start} onChange={(event) => setStart(event.target.value)} />
          <Input label="Fim do período" type="date" value={end} onChange={(event) => setEnd(event.target.value)}
            error={periodInvalid ? 'O fim precisa ser igual ou posterior ao início.' : undefined} />
        </fieldset>
      </Card>
      <p role="status">{visible.length ? `${visible.length} registro(s)` : 'Nenhum registro para os filtros selecionados.'}</p>
      {visible.length > 0 && <Card className="hidden lg:block">
        <DataTable caption="Registros de atividade" columns={['Atividade', 'Percurso e contraparte', 'Datas', 'Condições', 'Consulta']}
          rows={visible.map((row) => ({
            id: row.id,
            cells: [
              <>{row.title}<span className="block font-normal text-muted">{row.status} · {row.modality === 'PESSOA' ? 'Pessoas' : 'Encomendas'}</span></>,
              <>{row.route}<span className="block text-muted">{row.counterpart}</span></>,
              <><time dateTime={row.at}>{new Date(row.at).toLocaleString('pt-BR')}</time><span className="block text-muted">Serviço {dateLabel(row.date)}</span></>,
              <>{row.time && <span className="block">Horário {row.time}</span>}{row.cents !== null && <strong>{money(row.cents)}</strong>}{!row.time && row.cents === null && '—'}</>,
              <Link className="text-primary underline" to={row.to}>Ver detalhes<span className="sr-only"> de {row.title}</span></Link>,
            ],
          }))} />
      </Card>}
      <ul className="space-y-3 lg:hidden">
        {visible.map((row) => <li key={row.id}>
          <Card className="space-y-2">
            <CardHeading title={row.title} icon={History} />
            <p>{row.status} · {row.modality === 'PESSOA' ? 'Pessoas' : 'Encomendas'}</p>
            <p>{row.route} · {row.counterpart}</p>
            <p>Registro em <time dateTime={row.at}>{new Date(row.at).toLocaleString('pt-BR')}</time></p>
            <p>Data do serviço {dateLabel(row.date)}{row.time && <> às {row.time}</>}{row.cents !== null && <> · Valor acordado {money(row.cents)}</>}</p>
            <Link className="text-primary underline" to={row.to}>Ver detalhes<span className="sr-only"> de {row.title}</span></Link>
          </Card>
        </li>)}
      </ul>
    </>}
  </section>
}
