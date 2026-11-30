import { ArrowLeft, ArrowUpRight, Monitor, Smartphone } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import Logo from '../../../components/common/Logo'
import Button from '../../../components/ui/Button'
import Select from '../../../components/ui/Select'
import { previewPath, templates } from './templateCatalog'
import './pageTemplates.css'

export default function PageTemplatesCatalog() {
  const [params, setParams] = useSearchParams()
  const template = templates.find(({ id }) => id === params.get('modelo')) ?? templates[0]
  const variant = template.variants.find(([id]) => id === params.get('estado'))?.[0] ?? 'padrao'
  const width = params.get('largura') === '390' ? 390 : 1440
  const viewport = useRef<HTMLDivElement>(null)
  const [available, setAvailable] = useState(0)
  const scale = Math.min(1, available / width)
  const frameHeight = scale ? Math.max(850, 550 / scale) : 0
  const url = previewPath + '?' + new URLSearchParams({ modelo: template.id, estado: variant })

  useEffect(() => {
    if (!viewport.current) return
    const observer = new ResizeObserver(([entry]) => setAvailable(entry.contentRect.width))
    observer.observe(viewport.current)
    return () => observer.disconnect()
  }, [])

  function change(values: Record<string, string>) {
    setParams((previous) => {
      const next = new URLSearchParams(previous)
      Object.entries(values).forEach(([key, value]) => next.set(key, value))
      return next
    }, { replace: true, preventScrollReset: true })
  }

  return <div className="pt-catalog">
    <header className="pt-catalog-header">
      <Link to="/dev/design-system"><Logo /></Link>
      <Link to="/dev/design-system" className="pt-text-link"><ArrowLeft size={17} aria-hidden="true" />Design System</Link>
    </header>
    <main className="pt-catalog-main">
      <div className="pt-catalog-title">
        <h1>Page Templates</h1>
        <p>Oito modelos de página do MUV com dados fictícios, para avaliação visual.</p>
      </div>
      <div className="pt-catalog-grid">
        <nav className="pt-template-nav" aria-label="Modelos de página">
          {templates.map(({ id, label, icon: Icon }) => (
            <button key={id} type="button" aria-pressed={id === template.id} onClick={() => change({ modelo: id, estado: 'padrao' })}>
              <Icon size={18} aria-hidden="true" />{label}
            </button>
          ))}
        </nav>
        <section className="pt-preview-panel" aria-labelledby="pt-preview-title">
          <header className="pt-preview-heading">
            <h2 id="pt-preview-title">{template.label}</h2>
            <p>{template.description}</p>
          </header>
          <div className="pt-preview-toolbar">
            <div role="group" aria-label="Largura da prévia" className="pt-actions">
              <Button size="sm" aria-pressed={width === 1440} variant={width === 1440 ? 'primary' : 'outline'} leftIcon={<Monitor size={16} />} onClick={() => change({ largura: '1440' })}>1440 px</Button>
              <Button size="sm" aria-pressed={width === 390} variant={width === 390 ? 'primary' : 'outline'} leftIcon={<Smartphone size={16} />} onClick={() => change({ largura: '390' })}>390 px</Button>
            </div>
            {template.variants.length > 1 && <Select label="Variante" value={variant} onChange={(event) => change({ estado: event.target.value })}>
              {template.variants.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
            </Select>}
            <a href={url} target="_blank" rel="noopener" className="pt-text-link">Abrir em nova aba <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
          <div ref={viewport} className="pt-preview-viewport">
            {scale > 0 && <div className="pt-preview-frame" style={{ width: width * scale, height: frameHeight * scale }}>
              <iframe title={template.label + ' · ' + width + ' px'} key={url} src={url}
                style={{ width, height: frameHeight, transform: `scale(${scale})` }} />
            </div>}
          </div>
        </section>
      </div>
    </main>
  </div>
}
