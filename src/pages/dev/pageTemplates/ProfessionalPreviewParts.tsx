import { ShieldCheck } from 'lucide-react'
import type { ReactNode } from 'react'

import Avatar from '../../../components/common/Avatar'
import StepIndicator from '../../../components/common/StepIndicator'
import './registrationTemplates.css'

const registrationSteps = ['Seus dados', 'Perfil inicial'] as const

export function RegistrationSteps({ step }: { step: 1 | 2 }) {
  return <StepIndicator current={step} labels={registrationSteps} />
}

export function ProfessionalIdentity({ name, role, children, status }: {
  name: string
  role: string
  children?: ReactNode
  status?: ReactNode
}) {
  return <div className="pt-register-summary rounded-muv-card bg-primary-light">
    <div className="pt-register-account flex-wrap">
      <Avatar name={name} size="sm" />
      <div className="min-w-0 flex-1"><strong>{name}</strong><p>{role}</p></div>
      {status}
    </div>
    {children}
  </div>
}

export function DriverRegistrationGuidance() {
  return <div className="pt-register-guidance">
    <ShieldCheck size={22} aria-hidden="true" />
    <p><strong>Vínculo e autorização</strong><br />O cadastro registra sua habilitação. O vínculo exige convite da empresa e seu aceite. A autorização por modalidade é vinculada ao prestador.</p>
  </div>
}
