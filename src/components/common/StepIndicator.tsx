export default function StepIndicator({ current, labels }: { current: number; labels: readonly string[] }) {
  return <ol aria-label="Etapas do cadastro" className="grid gap-2 sm:grid-cols-2">
    {labels.map((label, index) => <li key={label} aria-current={current === index + 1 ? 'step' : undefined}
      className="border-t-2 border-border pt-1 text-muv-label text-muted aria-[current=step]:border-primary aria-[current=step]:font-semibold aria-[current=step]:text-primary">
      {index + 1}. {label}
    </li>)}
  </ol>
}
