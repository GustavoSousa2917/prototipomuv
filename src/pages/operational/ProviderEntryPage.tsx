import CardHeading from '../../components/common/CardHeading'
import { actingContextIcons } from '../../components/common/actingContextIcons'
import Card from '../../components/ui/Card'
import TextLink from '../../components/ui/TextLink'

import AccessScreen from '../../components/common/AccessScreen'
import ContextChoices from '../../components/common/ContextChoices'
import { autonomousProfileRoute, autonomousRegistrationRoute, environmentRoutes, organizationRegistrationRoutes } from '../../constants/environmentRoutes'
import { useAuth } from '../../contexts/authContext'
import { readOwnProfessionalRegistration } from '../../services/autonomousProvider'
import { contextLabel } from '../../domain/accountAccess'

export default function ProviderEntryPage() {
  const { access, user } = useAuth()
  const contexts = access?.contexts.filter(({ kind }) => kind === 'autonomous' || kind === 'company' || kind === 'cooperative') ?? []
  const active = access?.activeContext

  const registration = user && readOwnProfessionalRegistration(user.id)

  return (
    <AccessScreen title="Área do prestador" wide>
      {active && <p className="text-muted">Atuação em uso: {contextLabel(active)}</p>}
      <div className={`grid items-start gap-5 ${contexts.length > 0 ? 'md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]' : ''}`}>
        {contexts.length > 0 && <Card className="space-y-4">
          <h2 className="text-muv-h3 font-bold">Acessar atuação</h2>
          <ContextChoices contexts={contexts} />
        </Card>}
        <section className="space-y-3" aria-label="Tipos de prestador">
          <Card className="space-y-3">
            <CardHeading wrapIdentity title="Prestador autônomo" icon={actingContextIcons.autonomous} />
            {registration?.kind === 'ready' ? (
              <TextLink to={registration.provider ? autonomousProfileRoute : autonomousRegistrationRoute}>
                {registration.provider ? 'Consultar cadastro profissional' : 'Iniciar cadastro autônomo'}
              </TextLink>
            ) : <p className="text-muted">Cadastro profissional indisponível no momento.</p>}
          </Card>
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
            <Card className="space-y-3">
              <CardHeading wrapIdentity title="Empresa" icon={actingContextIcons.company} />
              <TextLink to={organizationRegistrationRoutes.company}>Cadastrar empresa</TextLink>
            </Card>
            <Card className="space-y-3">
              <CardHeading wrapIdentity title="Cooperativa" icon={actingContextIcons.cooperative} />
              <TextLink to={organizationRegistrationRoutes.cooperative}>Cadastrar cooperativa</TextLink>
            </Card>
          </div>
        </section>
      </div>
      <TextLink to={active ? environmentRoutes[active.kind] : '/'}>Voltar ao meu ambiente</TextLink>
    </AccessScreen>
  )
}
