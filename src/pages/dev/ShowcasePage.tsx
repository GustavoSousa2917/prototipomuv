import { ArrowLeft, Layers, Maximize2, Minimize2 } from 'lucide-react'
import CardHeading from '../../components/common/CardHeading'
import Badge from '../../components/ui/Badge'
import Select from '../../components/ui/Select'
import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import PageHeader from '../../components/common/PageHeader'
import Alert from '../../components/feedback/Alert'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import PreviousNext from '../../components/ui/PreviousNext'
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
  const query = params.get('busca') ?? ''
  const activeModule = params.get('modulo') ?? ''
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState<keyof typeof statusLabels>()
  const [prepared, setPrepared] = useState(showcasePrepared)
  const pending = useRef(false)
  const previewFrame = useRef<HTMLIFrameElement>(null)
  const [previewLocation, setPreviewLocation] = useState<{ entryId: string; pathname: string }>()
  const previewArea = useRef<HTMLElement>(null)
  const search = useRef<HTMLDivElement>(null)
  const visitedPreview = useRef(false)
  const nativeFullscreen = useRef(false)
  const selected = showcaseCatalog.find(({ id }) => id === params.get('previa'))
  const filtered = showcaseCatalog.filter((item) =>
    (!activeModule || item.module === activeModule) && normalize([item.title, item.module, item.description, item.path, item.reference].join(' ')).includes(normalize(query.trim())))

  useEffect(() => {
    if (selected) {
      visitedPreview.current = true
      previewArea.current?.focus({ preventScroll: true })
    } else if (visitedPreview.current) {
      search.current?.querySelector('input')?.focus()
    }
  }, [selected])

  useEffect(() => {
    if (!selected) return
    function synchronizeLocation(event: MessageEvent) {
      if (event.origin !== window.location.origin || event.source !== previewFrame.current?.contentWindow) return
      const data = event.data
      if (data?.type !== 'muv-showcase-location' || data.entryId !== selected?.id
        || typeof data.pathname !== 'string' || !data.pathname.startsWith('/')) return
      setPreviewLocation({ entryId: data.entryId, pathname: data.pathname })
    }
    window.addEventListener('message', synchronizeLocation)
    return () => window.removeEventListener('message', synchronizeLocation)
  }, [selected])

  useEffect(() => {
    function synchronizeFullscreen() {
      if (document.fullscreenElement === previewArea.current && previewArea.current) {
        nativeFullscreen.current = true
      } else if (nativeFullscreen.current) {
        nativeFullscreen.current = false
        const next = new URLSearchParams(params)
        next.delete('tela')
        setParams(next, { replace: true })
      }
    }
    document.addEventListener('fullscreenchange', synchronizeFullscreen)
    return () => document.removeEventListener('fullscreenchange', synchronizeFullscreen)
  }, [params, setParams])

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

  function update(name: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(name, value)
    else next.delete(name)
    setParams(next, { replace: name === 'busca' })
  }

  if (selected) {
    const activePath = previewLocation?.entryId === selected.id ? previewLocation.pathname : undefined
    const selectedPath = selected.path.split(/[?#]/, 1)[0]
    const navigated = activePath && activePath !== selectedPath
    const currentTitle = navigated
      ? showcaseCatalog.find((item) => item.path === activePath && !item.variant && (item.role === selected.role || !item.role))?.title
        ?? 'Página aberta na prévia'
      : selected.title
    const sequence = filtered.includes(selected) ? filtered : showcaseCatalog
    const index = sequence.indexOf(selected)
    const previous = sequence[index - 1]
    const next = sequence[index + 1]
    const expanded = params.get('tela') === 'cheia'
    const mobile = params.get('largura') === 'mobile'
    function toggleScreen() {
      if (expanded && document.fullscreenElement === previewArea.current) {
        void document.exitFullscreen().catch(() => update('tela', ''))
        return
      }
      if (!expanded) void previewArea.current?.requestFullscreen?.().catch(() => {})
      update('tela', expanded ? '' : 'cheia')
    }
    function closePreview() {
      if (document.fullscreenElement === previewArea.current && previewArea.current) {
        nativeFullscreen.current = false
        void document.exitFullscreen().catch(() => {})
      }
      const destination = new URLSearchParams(params)
      destination.delete('previa')
      destination.delete('tela')
      destination.delete('largura')
      setParams(destination)
    }
    return <main ref={previewArea} tabIndex={-1} aria-label={currentTitle}
      className="mx-auto flex w-full flex-col gap-3 bg-background p-2 focus:outline-none sm:p-4 fullscreen:h-dvh fullscreen:overflow-y-auto">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="ghost" size="sm" leftIcon={<ArrowLeft size={16} />} onClick={closePreview}>Voltar ao catálogo</Button>
        <PreviousNext labels={['Anterior', 'Próxima']}
          previous={previous ? () => update('previa', previous.id) : undefined}
          next={next ? () => update('previa', next.id) : undefined} />
        <Button variant="outline" size="sm" leftIcon={expanded ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          onClick={toggleScreen}>{expanded ? 'Sair da tela cheia' : 'Tela cheia'}</Button>
        <Button variant="outline" size="sm" aria-pressed={mobile}
          onClick={() => update('largura', mobile ? '' : 'mobile')}>Largura mobile</Button>
      </div>
      <PageHeader title={currentTitle}
        description={expanded ? undefined : 'Prévia isolada. As alterações são descartadas ao navegar para outra prévia ou voltar ao catálogo.'} />
      {navigated && <p className="text-muv-small text-muted">Prévia iniciada em {selected.title}.</p>}
      {!expanded && selected.role && <Badge variant="info">{showcaseRoleLabels[selected.role]}</Badge>}
      <iframe
        key={selected.id}
        ref={previewFrame}
        title={'Prévia de ' + currentTitle}
        src={'/dev/showcase-preview?' + new URLSearchParams({ interface: selected.id })}
        sandbox="allow-scripts allow-same-origin allow-forms"
        className={`block min-h-96 w-full rounded-muv-card border border-border bg-surface ${mobile ? 'mx-auto max-w-[390px]' : ''} ${expanded ? 'h-dvh flex-1' : 'h-[72dvh]'}`}
      />
    </main>
  }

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
    <div ref={search}>
      <Card className="grid gap-3 md:grid-cols-[2fr_1fr]">
        <Input type="search" label="Pesquisar interfaces" value={query} onChange={(event) => update('busca', event.target.value)}
          placeholder="Nome, rota ou referência" />
        <Select label="Filtrar por módulo" value={activeModule} onChange={(event) => update('modulo', event.target.value)}>
          <option value="">Todos os módulos</option>
          {modules.map((module) => <option key={module}>{module}</option>)}
        </Select>
      </Card>
    </div>
    <p className="text-muted" role="status">{filtered.length} de {showcaseCatalog.length} interfaces</p>
    {filtered.length === 0 && <p>Nenhuma interface corresponde aos filtros.</p>}
    {modules.map((module) => {
      const items = filtered.filter((item) => item.module === module)
      if (!items.length) return null
      return <section key={module} className="space-y-3">
        <h2 className="text-muv-h2 font-semibold">{module}</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => <li key={item.id}>
            <Card className="h-full space-y-3 [overflow-wrap:anywhere]">
              <CardHeading title={item.title} level={3} icon={Layers} />
              <p>{item.description}</p>
              <p className="text-muv-small text-muted"><code>{item.path}</code>

                {item.reference && <> · Inventário {item.reference}</>}
              </p>
              {item.role && <Badge variant="info">{showcaseRoleLabels[item.role]}</Badge>}
              <div className="flex flex-wrap items-center gap-2">
                <Button variant="outline" size="sm" aria-label={'Abrir prévia de ' + item.title}
                  onClick={() => { update('previa', item.id); window.scrollTo(0, 0) }}>Abrir prévia</Button>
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
