import { Package, UsersRound } from 'lucide-react'
import { useId } from 'react'

import { freightModalities } from '../../../domain/autonomousProvider'
import Checkbox from '../../../components/ui/Checkbox'

const options = [
  ['PESSOA', UsersRound, 'Transporte de passageiros com origem e destino definidos.'],
  ['ENCOMENDA', Package, 'Coleta e entrega de volumes com veículo compatível.'],
] as const

export default function PreviewModalityFields({ value, disabled, error, name, onChange }: {
  value: string[]
  disabled: boolean
  error?: string
  name?: string
  onChange: (value: string[]) => void
}) {
  const hint = useId()

  return (
    <fieldset className="pt-register-modalities min-w-0 space-y-3" aria-describedby={hint}>
      <legend className="text-muv-h4 font-bold">Modalidades pretendidas</legend>
      <p id={hint} className="text-muv-small text-muted">A solicitação de autorização é feita na página Autorizações.</p>
      <div className="grid gap-3 [grid-template-columns:repeat(auto-fit,minmax(min(100%,12rem),1fr))]">
        {options.map(([key, icon, description], index) => (
          <Checkbox key={key} name={name ?? key} label={freightModalities[key]} icon={icon} variant="card" className={`pt-modality-option pt-modality-${key.toLowerCase()}`} description={description}
            disabled={disabled} checked={value.includes(key)} error={index === 0 ? error : undefined}
            onChange={(event) => onChange(event.target.checked ? [...value, key] : value.filter((item) => item !== key))} />
        ))}
      </div>
    </fieldset>
  )
}
