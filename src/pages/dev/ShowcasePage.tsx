import { useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import PageHeader from '../../components/common/PageHeader'
import Alert from '../../components/feedback/Alert'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Input from '../../components/ui/Input'
import { showcaseCatalog, showcaseRoleLabels } from '../../dev/showcaseCatalog'
import { prepareShowcase, showcasePrepared } from '../../dev/showcaseData'

const statusLabels = {
  ready: 'Cenários preparados. Entre com a conta indicada para usar a interface funcional.',
  journey: 'Cadastros preparados para iniciar novas jornadas. Os fretes do catálogo continuam disponíveis nas prévias.',
  preserved: 'Cenários já preparados. Os registros atuais foram preservados.',
  conflict: 'Já existem dados operacionais neste navegador. Use as prévias ou abra um perfil de navegador separado para preparar os cenários.',
  accounts: 'Uma conta fictícia está indisponível ou em conflito. Os cenários operacionais não foram gravados.',
  unavailable: 'O armazenamento ou a preparação está indisponível. Tente novamente.',
}
const modules = [...new Set(showcaseCatalog.map(({ module }) => module))]
const link = 'inline-block py-1 font-semibold text-primary underline underline-offset-2'
const normalize = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('pt-BR')

export default function ShowcasePage() {
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState<keyof typeof statusLabels>()
  const [prepared, setPrepared] = useState(showcasePrepared)
  const pending = useRef(false)
  const selected = showcaseCatalog.find(({ id }) => id === params.get('previa'))
  const filtered = showcaseCatalog.filter((item) =>
    normalize([item.title, item.module, item.description, item.path, item.reference].join(' ')).includes(normalize(query.trim())))

  async function prepare(mode: Parameters<typeof prepareShowcase>[0]) {
    if (pending.current) return
    pending.current = true
    setBusy(true)
    try {
      const result = await prepareShowcase(mode)
      setStatus(result === 'ready' && mode === 'journey' ? 'journey' : result)
      setPrepared(showcasePrepared())
    } finally {
      pending.current = false
      setBusy(false)
    }
  }

  if (selected) return <main className="space-y-3 p-2 sm:p-4">
    <Link to="/dev/showcase" className={link}>Voltar ao catálogo</Link>
    <PageHeader title={selected.title} description="Prévia isolada. As alterações são descartadas ao sair desta visualização." />
    {selected.role && <p className="text-muted">Atuação fictícia neste quadro · {showcaseRoleLabels[selected.role]}</p>}
    <iframe
      key={selected.id}
      title={'Prévia de ' + selected.title}
      src={'/dev/showcase-preview?' + new URLSearchParams({ interface: selected.id })}
      sandbox="allow-scripts allow-same-origin allow-forms"
      className="block h-[80dvh] min-h-96 w-full rounded-muv-card border border-border bg-surface"
    />
  </main>

  return <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
    <Link to="/dev/environment" className={link}>Ambiente demonstrativo</Link>
    <PageHeader title="Central de Demonstração" description="Explore as interfaces e os estados do protótipo acadêmico MUV." />
    <Card className="space-y-3">
      <p><strong>Prévia isolada.</strong> Abre a interface real com dados temporários e, quando necessário, uma sessão fictícia exclusiva da prévia.</p>
      <p><strong>Interface funcional.</strong> Usa os registros do navegador e exige login e contexto autorizados nas rotas protegidas. A preparação é opcional e preserva os dados existentes.</p>
      <div className="flex flex-wrap items-center gap-4">
        <Button onClick={() => void prepare('full')} loading={busy}>Preparar cenários funcionais</Button>
        <Button variant="outline" onClick={() => void prepare('journey')} disabled={busy}>Preparar cadastros para novas jornadas</Button>
        <Link to="/dev/contas" className={link}>Contas fictícias</Link>
        <Link to="/dev/design-system" className={link}>Componentes visuais</Link>
      </div>
      {status ? <Alert role="status">{statusLabels[status]}</Alert>
        : prepared && <p role="status">{prepared === 'journey'
          ? 'Cadastros para novas jornadas preparados neste navegador.'
          : 'Cenários preparados neste navegador.'}</p>}
    </Card>
    <Input type="search" label="Pesquisar interfaces" value={query} onChange={(event) => setQuery(event.target.value)}
      placeholder="Nome, módulo, rota ou referência" />
    <p className="text-muted" role="status">{filtered.length} de {showcaseCatalog.length} interfaces</p>
    {modules.map((module) => {
      const items = filtered.filter((item) => item.module === module)
      if (!items.length) return null
      return <section key={module} className="space-y-3">
        <h2 className="text-muv-h2 font-semibold">{module}</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => <li key={item.id}>
            <Card className="h-full space-y-3 [overflow-wrap:anywhere]">
              <h3 className="text-muv-h4 font-semibold">{item.title}</h3>
              <p>{item.description}</p>
              <p className="text-muv-small text-muted"><code>{item.path}</code>
                {item.role && <> · {showcaseRoleLabels[item.role]}</>}
                {item.reference && <> · Inventário {item.reference}</>}
              </p>
              <div className="flex flex-wrap gap-x-4">
                <Button variant="outline" size="sm" aria-label={'Abrir prévia de ' + item.title}
                  onClick={() => { setParams({ previa: item.id }); window.scrollTo(0, 0) }}>Abrir prévia</Button>
                <Link to={item.path} className={link} aria-label={(item.variant ? 'Rota de origem de ' : 'Interface funcional de ') + item.title}>
                  {item.variant ? 'Rota de origem' : 'Interface funcional'}
                </Link>
              </div>
            </Card>
          </li>)}
        </ul>
      </section>
    })}
  </main>
}
