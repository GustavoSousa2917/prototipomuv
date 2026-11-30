import type { ReactNode } from 'react'

import { accountRoute } from '../../constants/environmentRoutes'
import Card from '../ui/Card'
import TextLink from '../ui/TextLink'
import Avatar from './Avatar'
import CardHeading from './CardHeading'

export default function AccountIdentityCard({ account, role, status }: {
  account: { fullName: string; cpf: string; phone: string; email: string }
  role: string
  status?: ReactNode
}) {
  const details = [
    ['CPF', account.cpf.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, '$1.$2.$3-$4')],
    ['Telefone', account.phone.replace(/^(\d{2})(\d{4,5})(\d{4})$/, '($1) $2-$3')],
    ['E-mail', account.email],
  ]

  return (
    <Card className="space-y-4 border-t-4 border-t-primary [overflow-wrap:anywhere]">
      <CardHeading wrapIdentity title={account.fullName} meta={role} status={status}
        identity={<span aria-hidden="true"><Avatar name={account.fullName} size="lg" /></span>} />
      <dl className="grid gap-3 border-t border-border pt-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,8.5rem),1fr))]">
        {details.map(([label, value]) => (
          <div key={label} className={label === 'E-mail' ? 'col-span-full' : undefined}><dt className="text-muv-small text-muted">{label}</dt><dd className="font-medium">{value}</dd></div>
        ))}
      </dl>
      <TextLink to={accountRoute}>Minha conta</TextLink>
    </Card>
  )
}
