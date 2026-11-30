import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowUpRight, Link2, Layers3, Monitor, Navigation, PanelsTopLeft, Search, Shapes, Smartphone, X } from 'lucide-react'
import { flushSync } from 'react-dom'
import { Link, useSearchParams } from 'react-router'
import Logo from '../../components/common/Logo'
import EmptyState from '../../components/feedback/EmptyState'
import Button from '../../components/ui/Button'
import { basicExamples, cardExamples, foundationExamples, navigationExamples } from './designSystemCatalog'
import './design-system.css'

const categories = [
  { id: 'cards', name: 'Cards de informações', icon: Layers3, examples: cardExamples },
  { id: 'fundamentos', name: 'Fundamentos', icon: Shapes, examples: foundationExamples },
  { id: 'componentes', name: 'Componentes básicos', icon: PanelsTopLeft, examples: basicExamples },
  { id: 'navegacao', name: 'Navegação', icon: Navigation, examples: navigationExamples },
]

type CategoryId = typeof categories[number]['id']

const legacyAnchors: Record<string, string> = {
  elementos: 'componentes',
  formularios: 'input',
  selecao: 'radio-group',
  feedback: 'alert',
  estados: 'empty-state',
  acessibilidade: 'painel-acessibilidade',
}

const normalize = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

function CatalogSections({ query = '', category }: { query?: string; category?: CategoryId }) {
  const terms = normalize(query).trim().split(/\s+/).filter(Boolean)
  const sections = categories.filter(({ id }) => !category || id === category).map((section) => ({
    ...section,
    examples: section.examples.filter(({ name, purpose, variants, tokens }) => {
      const label = normalize([name, purpose, variants, section.name, ...tokens].join(' '))
      return terms.every((term) => label.includes(term))
    }),
  })).filter(({ examples }) => examples.length > 0)

  const count = sections.reduce((total, section) => total + section.examples.length, 0)

  return <>
    {terms.length > 0 && <p className="ds-results" role="status">{count === 1 ? '1 exemplo encontrado' : `${count} exemplos encontrados`}</p>}
    {count === 0 && <EmptyState title="Nenhum componente encontrado" description="Busque por nome, variante ou token." />}
    {sections.map(({ id, name, examples, icon: Icon }) => <section key={id} id={id} tabIndex={-1} className="ds-section" aria-labelledby={`title-${id}`}>
      <div className="ds-section-heading">
        <Icon size={22} aria-hidden="true" />
        <h2 id={`title-${id}`}>{name}</h2>
        <span>{examples.length} exemplos</span>
      </div>
      <div className="ds-examples">
        {examples.map(({ id: exampleId, name: exampleName, purpose, variants, tokens, Demo, wide, group }) =>
          <article key={exampleId} id={exampleId} tabIndex={-1} className={wide ? 'ds-example ds-wide' : 'ds-example'} aria-labelledby={`title-${exampleId}`}>
            <header>
              {group && <p className="ds-group">{group}</p>}
              <h3 id={`title-${exampleId}`}><a href={`#${exampleId}`}>{exampleName}<Link2 size={15} aria-hidden="true" /></a></h3>
              <p>{purpose}</p>
            </header>
            <div className="ds-stage"><Demo /></div>
            <footer>
              <p>{variants}</p>
              <details><summary>Tokens utilizados</summary><ul>{tokens.map((token) => <li key={token}><code>{token}</code></li>)}</ul></details>
            </footer>
          </article>,
        )}
      </div>
    </section>)}
  </>
}

function ViewportPreview({ onClose }: { onClose: () => void }) {
  const [width, setWidth] = useState(390)
  const [category, setCategory] = useState<CategoryId>('cards')
  const [scale, setScale] = useState(1)
  const canvas = useRef<HTMLDivElement>(null)
  const url = `/dev/design-system?previa=${category}`

  useEffect(() => {
    const container = canvas.current
    if (!container) return
    const observer = new ResizeObserver(([entry]) => {
      setScale(Math.min(1, entry.contentRect.width / width))
    })
    observer.observe(container)
    return () => observer.disconnect()
  }, [width])

  return <section className="ds-preview" aria-labelledby="preview-title">
    <div className="ds-preview-toolbar">
      <h2 id="preview-title">Prévia responsiva</h2>
      <div className="ds-row">
        <Button size="sm" variant={width === 390 ? 'primary' : 'outline'} aria-pressed={width === 390} onClick={() => setWidth(390)} leftIcon={<Smartphone size={16} />}>Mobile · 390 px</Button>
        <Button size="sm" variant={width === 1440 ? 'primary' : 'outline'} aria-pressed={width === 1440} onClick={() => setWidth(1440)} leftIcon={<Monitor size={16} />}>Desktop · 1440 px</Button>
        <label className="ds-preview-select">Categoria
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
          </select>
        </label>
      </div>
      <div className="ds-row">
        <a className="ds-text-link" href={url} target="_blank" rel="noreferrer">Abrir prévia em nova aba <ArrowUpRight size={16} aria-hidden="true" /></a>
        <Button variant="ghost" size="sm" onClick={onClose}>Fechar prévia</Button>
      </div>
    </div>
    <div ref={canvas} className="ds-preview-canvas">
      <iframe title={`Prévia de ${categories.find(({ id }) => id === category)?.name} em ${width} pixels`} src={url}
        style={{ width, zoom: scale, height: Math.max(580, 360 / scale) }} />
    </div>
  </section>
}

export default function DesignSystemPage() {
  const [params] = useSearchParams()
  const preview = categories.find(({ id }) => id === params.get('previa'))
  const [query, setQuery] = useState('')
  const [previewOpen, setPreviewOpen] = useState(false)
  const previewButton = useRef<HTMLButtonElement>(null)
  const search = useRef<HTMLInputElement>(null)
  const skipTarget = useRef<HTMLElement>(null)

  useEffect(() => {
    const anchor = window.location.hash.slice(1)
    if (anchor) document.getElementById(legacyAnchors[anchor] ?? anchor)?.scrollIntoView()
  }, [preview])

  if (preview) {
    return <main className="ds-catalog ds-preview-page"><h1 className="sr-only">MUV Design System · Prévia</h1><CatalogSections category={preview.id} /></main>
  }

  return <div className="ds-catalog" onClick={(event) => {
    const target = event.target instanceof Element && event.target.closest('a[href="/dev/design-system#paleta"]')
    if (query && target) flushSync(() => setQuery(''))
  }}>
    <a className="ds-skip" href="#catalogo" onClick={() => skipTarget.current?.focus()}>Ir para o catálogo</a>
    <header className="ds-masthead">
      <div className="ds-masthead-inner">
        <div className="ds-brand"><Logo /><span>Design System</span></div>
        <Link className="ds-text-link" to={import.meta.env.DEV ? '/dev/showcase' : '/'}><ArrowLeft size={16} aria-hidden="true" />{import.meta.env.DEV ? 'Central de Demonstração' : 'Início'}</Link>
      </div>
    </header>

    <div className="ds-layout">
      <aside className="ds-index">
        <nav aria-label="Categorias do catálogo">
          <p>Catálogo</p>
          {categories.map(({ id, name, icon: Icon }) => <a key={id} href={`#${id}`} onClick={() => { if (query) flushSync(() => setQuery('')) }}><Icon size={18} aria-hidden="true" />{name}</a>)}
          <Link to="/dev/design-system/page-templates"><PanelsTopLeft size={18} aria-hidden="true" />Page Templates</Link>
        </nav>
      </aside>

      <main id="catalogo" ref={skipTarget} tabIndex={-1} className="ds-main">
        <header className="ds-intro">
          <p>Etapa 24.7 · Referência visual aprovada</p>
          <h1>Design System MUV</h1>
          <p>Catálogo de componentes e padrões com dados fictícios.</p>
        </header>

        <div className="ds-tools">
          <div className="ds-search">
            <Search size={20} aria-hidden="true" />
            <input type="search" ref={search} aria-label="Pesquisar componentes" placeholder="Pesquisar componentes" value={query} onChange={(event) => setQuery(event.target.value)} />
            {query && <Button size="sm" variant="ghost" aria-label="Limpar pesquisa" onClick={() => { setQuery(''); search.current?.focus() }}><X size={18} aria-hidden="true" /></Button>}
          </div>
          <Button variant="secondary" aria-expanded={previewOpen} onClick={(event) => { previewButton.current = event.currentTarget; setPreviewOpen(!previewOpen) }} leftIcon={<Monitor size={18} />}>Prévia responsiva</Button>
        </div>

        {previewOpen && <ViewportPreview onClose={() => { setPreviewOpen(false); previewButton.current?.focus() }} />}

        <CatalogSections query={query} />
      </main>
    </div>
  </div>
}
