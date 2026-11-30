import { Check } from 'lucide-react'

export default function StepIndicator({ current, labels, label = 'Etapas do cadastro' }: { current: number; labels: readonly string[]; label?: string }) {
  return (
    <ol aria-label={label} className="flex flex-wrap gap-2">
      {labels.map((label, index) => {
        const number = index + 1
        const active = current === number
        const completed = current > number

        return (
          <li key={label} aria-current={active ? 'step' : undefined}
            className={`flex flex-1 basis-32 items-center gap-2 rounded-muv-card border px-3 py-2
              text-muv-label ${active ? 'border-primary bg-primary-light font-semibold text-primary-dark' : 'border-border text-muted'}`}>
            <span aria-hidden="true" className={`grid size-7 shrink-0 place-items-center rounded-full
              ${active || completed ? 'bg-primary font-semibold text-white' : 'bg-background'}`}>
              {completed ? <Check size={16} /> : number}
            </span>
            <span>{label}{completed && <span className="sr-only"> — concluída</span>}</span>
          </li>
        )
      })}
    </ol>
  )
}
