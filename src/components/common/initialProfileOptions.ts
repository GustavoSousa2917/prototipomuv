import { actingContextIcons } from './actingContextIcons'

export const initialProfileOptions = [
  {
    value: 'requestFreight',
    icon: actingContextIcons.client,
    label: 'Cliente',
    description: 'Solicite e acompanhe fretes de pessoas ou encomendas.',
  },
  {
    value: 'autonomous',
    icon: actingContextIcons.autonomous,
    label: 'Prestador autônomo',
    description: 'Ofereça serviços de frete de forma independente.',
  },
  {
    value: 'company',
    icon: actingContextIcons.company,
    label: 'Empresa',
    description: 'Ofereça serviços de frete e gerencie veículos e motoristas.',
  },
  {
    value: 'linkedDriver',
    icon: actingContextIcons.linkedDriver,
    label: 'Motorista vinculado',
    description: 'Realize serviços de frete por meio de vínculo com uma empresa.',
  },
]
