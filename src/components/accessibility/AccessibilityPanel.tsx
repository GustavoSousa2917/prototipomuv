import { useEffect, useId, useState } from 'react'
import type { CSSProperties } from 'react'
import { Accessibility } from 'lucide-react'
import Modal from '../feedback/Modal'
import Button from '../ui/Button'
import Checkbox from '../ui/Checkbox'
import Select from '../ui/Select'
import { defaultPreferences, saveAccessibility, useAccessibility } from './useAccessibility'

export default function AccessibilityPanel({ sample = false }: { sample?: boolean }) {
  const preferences = useAccessibility()
  const [draft, setDraft] = useState(preferences)
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState('')
  const titleId = useId()

  useEffect(() => {
    if (sample) return
    const root = document.documentElement
    root.dataset.muvText = String(preferences.text)
    root.dataset.muvContrast = String(preferences.contrast)
    root.dataset.muvMotion = String(preferences.motion)
    return () => {
      delete root.dataset.muvText
      delete root.dataset.muvContrast
      delete root.dataset.muvMotion
    }
  }, [sample, preferences.text, preferences.contrast, preferences.motion])

  function apply() {
    const saved = sample || saveAccessibility(draft)
    setMessage(sample ? 'Prévia concluída.' : saved ? 'Preferências aplicadas.' : 'Preferências aplicadas nesta aba. O navegador não permitiu salvá-las.')
    setOpen(false)
  }

  return <div className={sample ? '' : 'border-b border-border bg-surface'}>
    <div className={sample ? '' : 'mx-auto flex max-w-7xl justify-end px-4'}>
      <Button variant="ghost" size="sm" leftIcon={<Accessibility size={18} />} aria-haspopup="dialog"
        onClick={() => {
          if (!sample) setDraft(preferences)
          setMessage('')
          setOpen(true)
        }}>Preferências de acessibilidade</Button>
      <p role="status" className="sr-only">{message}</p>
    </div>
    <Modal open={open} onClose={() => setOpen(false)} title="Preferências de acessibilidade"
      description={sample ? 'Experimente os controles do painel.' : 'Personalize a leitura neste navegador.'}
      footer={<>
        <Button variant="secondary" onClick={() => setOpen(false)}>Cancelar</Button>
        <Button onClick={apply}>{sample ? 'Concluir prévia' : 'Aplicar preferências'}</Button>
      </>}>
      <div className="space-y-4">
        <Select label="Tamanho do texto" data-modal-initial-focus value={draft.text}
          onChange={(event) => {
            const value = Number(event.target.value)
            setDraft({ ...draft, text: value === 125 || value === 150 ? value : 100 })
          }}>
          <option value="100">100%</option>
          <option value="125">125%</option>
          <option value="150">150%</option>
        </Select>
        <Checkbox label="Alto contraste" checked={draft.contrast} onChange={(event) => setDraft({ ...draft, contrast: event.target.checked })} />
        <Checkbox label="Reduzir movimentos" checked={draft.motion} onChange={(event) => setDraft({ ...draft, motion: event.target.checked })} />
        <Button size="sm" variant="outline" onClick={() => setDraft(defaultPreferences)}>Restaurar padrões</Button>
        <section aria-labelledby={titleId} data-muv-preview data-muv-contrast={String(draft.contrast)} data-muv-motion={String(draft.motion)}
          className="space-y-2 rounded-muv-card border border-border bg-background p-3 text-foreground [overflow-wrap:anywhere]"
          style={{ '--preview-scale': draft.text / preferences.text } as CSSProperties}>
          <h3 id={titleId} className="font-semibold">Prévia das preferências</h3>
          <p className="text-[calc(1rem*var(--preview-scale))]">Frete de pessoas · Solicitação enviada</p>
          <p className="text-muv-small text-muted">
            {draft.text}% · {draft.contrast ? 'Alto contraste' : 'Contraste padrão'} · {draft.motion ? 'Movimento reduzido' : 'Movimento conforme o sistema'}
          </p>
        </section>
      </div>
    </Modal>
  </div>
}
