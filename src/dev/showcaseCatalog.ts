import { operationalProfiles } from '../constants/operationalNavigation'
import { showcaseManifest as sample } from './showcaseData'
import type { ShowcaseRole } from './showcaseData'

function entry(module: string, title: string, path: string, description: string, role?: ShowcaseRole, reference?: string, variant?: string) {
  return { module, title, path, description, role, reference, variant, id: variant ? path + ':' + variant : path }
}

export const showcaseRoleLabels: Record<ShowcaseRole, string> = {
  client: 'Cliente', autonomous: 'Prestador autônomo', company: 'Empresa',
  cooperative: 'Cooperativa', linkedDriver: 'Motorista vinculado', admin: 'Administração',
}

const account = 'Conta e perfis'
const negotiation = 'Negociação e contratação'
const operations = 'Gestão operacional'
const aftercare = 'Pós-serviço'
const activity = 'Notificações e histórico'
const client = 'Cliente'
const driver = 'Motorista vinculado'
const admin = 'Administração'
const autonomousBase = '/prestador/autonomo'
const cooperativeBase = '/prestador/cooperativa'
const providers = ['autonomous', 'company', 'cooperative'] as const

export const showcaseCatalog = [
  entry('Institucional', 'Página inicial', '/', 'Apresentação e navegação pública.', undefined, 'T01'),
  entry('Institucional', 'Termos de uso', '/termos-de-uso', 'Condições da demonstração acadêmica.'),
  entry('Institucional', 'Política de privacidade', '/privacidade', 'Dados fictícios e persistência local.'),
  entry('Institucional', 'Página não encontrada', '/pagina-inexistente', 'Tratamento para endereços inexistentes.', undefined, 'A24'),
  entry('Autenticação', 'Login', '/login', 'Entrada por e-mail e senha.', undefined, 'T02'),
  entry('Autenticação', 'Cadastro', '/cadastro', 'Dados pessoais fictícios e finalidade da conta.', undefined, 'T03'),
  entry('Autenticação', 'Finalidade do cadastro', '/cadastro', 'Segunda etapa do formulário com dados iniciais preenchidos.', undefined, 'T03', 'purpose'),
  entry('Autenticação', 'Recuperação', '/recuperar-senha', 'Solicitação de link simulado.', undefined, 'T04'),
  entry('Autenticação', 'Redefinição', '/redefinir-senha', 'Formulário com link temporário gerado dentro da prévia.', undefined, 'T05', 'reset'),
  entry('Autenticação', 'Link de redefinição inválido', '/redefinir-senha', 'Estado sem token válido.', undefined, 'T05'),
  entry(account, 'Conta e seleção de atuação', '/conta', 'Dados da conta e troca de contexto.', 'autonomous', 'T06, A23'),
  entry(account, 'Perfil profissional', '/conta/motorista', 'Cadastro e edição de habilitação.', 'linkedDriver', 'T29'),
  entry(account, 'Convites', '/conta/motorista/convites', 'Consulta de convites por conta.', 'linkedDriver', 'T28'),
  entry(account, 'Vínculos próprios', '/conta/motorista/vinculos', 'Vínculos com prestadores.', 'linkedDriver', 'T28, A21'),
  entry(account, 'Escolha de perfil de prestador', '/prestador', 'Entrada para os cadastros profissionais e organizacionais.', 'client', 'A20'),
  entry(account, 'Cadastro de autônomo', autonomousBase + '/cadastro', 'Adesão a partir de uma conta cliente.', 'client', 'A20'),
  entry(account, 'Cadastro de empresa', '/prestador/empresa/cadastro', 'Dados da nova empresa.', 'client', 'A20'),
  entry(account, 'Cadastro de cooperativa', cooperativeBase + '/cadastro', 'Dados da nova cooperativa.', 'client', 'A20'),
  entry(client, 'Painel do cliente', '/cliente', 'Indicadores e atalhos do cliente.', 'client'),
  entry(client, 'Caracterizar necessidade', '/cliente/solicitar-frete', 'Formulário de Pessoas ou Encomendas.', 'client', 'T07, A03'),
  ...([
    ['Resultados de busca', 'results', 'Categorias e estimativas do percurso fictício.', 'T08'],
    ['Comparação de prestadores', 'compare', 'Opções da categoria antes do envio.', 'T08, T09'],
    ['Solicitação em revisão', 'review', 'Seleção do prestador e estimativa revisada.', 'T12'],
    ['Preparação do envio', 'send', 'Dados operacionais e envio direcionado.', 'T25'],
    ['Comprovante de envio', 'receipt', 'Confirmação da solicitação direcionada.', 'T25'],
  ] as const).map(([title, variant, description, reference]) =>
    entry(negotiation, title, '/cliente/solicitar-frete', description, 'client', reference, variant)),
  entry(negotiation, 'Solicitações enviadas', '/cliente/solicitacoes', 'Lista e situação das solicitações.', 'client', 'T10, A05'),
  entry(negotiation, 'Detalhe da solicitação enviada', '/cliente/solicitacoes/' + sample.requests.received, 'Dados da necessidade e resposta pendente.', 'client', 'T25, A05'),
  entry(negotiation, 'Solicitação recebida', autonomousBase + '/solicitacoes/' + sample.requests.received, 'Necessidade e formulário de resposta do destinatário.', 'autonomous', 'T25, T26, A06'),
  entry(negotiation, 'Contraproposta recebida', '/cliente/solicitacoes/' + sample.requests.countered, 'Consulta da resposta comercial.', 'client', 'T11'),
  entry(negotiation, 'Contratação', '/cliente/solicitacoes/' + sample.requests.countered, 'Confirmação final das condições pelo cliente.', 'client', 'T14', 'contract'),
  ...([
    ['provider-declined', 'Solicitação recusada pelo prestador'],
    ['client-declined', 'Condições recusadas pelo cliente'],
    ['client-closed', 'Solicitação encerrada pelo cliente'],
  ] as const).map(([state, title]) => entry(negotiation, title, '/cliente/solicitacoes/' + sample.requests[state],
    'Consulta da decisão e dos dados preservados da necessidade.', 'client', 'A05')),
  entry(negotiation, 'Nova tentativa da solicitação', '/cliente/solicitar-frete?tentativa=' + sample.requests['client-closed'],
    'Reutilização da necessidade após encerramento pelo cliente.', 'client', 'A05'),
  entry(client, 'Meus fretes', '/cliente/fretes', 'Lista de contratos e situação operacional.', 'client', 'A09'),
  entry(activity, 'Histórico do cliente', '/cliente/historico', 'Eventos com filtros por modalidade, situação, data e texto.', 'client', 'T17'),
  entry(activity, 'Notificações do cliente', '/cliente/notificacoes', 'Caixa, contador e marcação de leitura.', 'client', 'T16'),
  ...operationalProfiles.flatMap(({ profile, basePath, pages }) => {
    const role = profile === 'driver' ? 'linkedDriver' : profile
    return [
      ...pages.map(({ path, label, description }) => entry(showcaseRoleLabels[role], label,
        path ? basePath + '/' + path : basePath, description, role, path === 'autorizacoes' ? 'T39' : undefined)),
      entry(activity, 'Notificações · ' + showcaseRoleLabels[role], basePath + '/notificacoes',
        'Avisos e leitura do contexto ativo.', role, 'T16'),
    ]
  }),
  ...providers.flatMap((role) => {
    const base = operationalProfiles.find(({ profile }) => profile === role)!.basePath
    const label = showcaseRoleLabels[role]
    return [
      entry(label, 'Regiões de atendimento', base + '/perfil/regioes', 'Municípios por modalidade.', role, 'A20'),
      ...([['veiculos', 'Veículo', sample.vehicles[role], 'T23, T24, A26'],
        ['tarifas', 'Tarifa', sample.tariffs[role], 'A25']] as const).flatMap(([resource, title, id, reference]) => [
        entry(label, 'Cadastrar ' + title.toLowerCase(), base + '/' + resource + '/novo', 'Formulário de criação.', role, reference),
        entry(label, 'Consultar ' + title.toLowerCase(), base + '/' + resource + '/' + id, 'Registro e situação cadastral.', role, reference),
        entry(label, 'Editar ' + title.toLowerCase(), base + '/' + resource + '/' + id + '/editar', 'Formulário de edição.', role, reference),
      ]),
      entry(negotiation, 'Solicitação contratada · ' + label, base + '/solicitacoes/' + sample.requests[`waiting-${role}`],
        'Registro comercial e condições aceitas.', role, 'T25'),
      entry(operations, 'Aguardando designação · ' + label, base + '/fretes/' + sample.freights[`waiting-${role}`],
        'Contrato disponível para designar recursos.', role, 'T30'),
    ]
  }),
  ...(['company', 'cooperative'] as const).map((role) => entry(showcaseRoleLabels[role], 'Detalhe do motorista',
    (role === 'company' ? '/prestador/empresa' : cooperativeBase) + '/motoristas/' + sample.links[role],
    'Verificação e consulta do vínculo.', role, 'A21')),
  ...([
    ['waiting-autonomous', 'Frete aguardando designação', 'A10, T30'],
    ['ready', 'Frete pronto para início', 'A14'],
    ['active', 'Frete em execução', 'A11'],
    ['interrupted', 'Frete interrompido', 'T32, T33'],
    ['finished', 'Frete concluído', 'T35, T36'],
    ['cancelled', 'Frete cancelado', 'T15'],
    ['closed', 'Frete encerrado sem conclusão', 'T34'],
  ] as const).map(([state, title, reference]) =>
    entry(operations, title, '/cliente/fretes/' + sample.freights[state], 'Acompanhamento e linha do tempo do cliente.', 'client', reference)),
  entry(operations, 'Início e substituição', autonomousBase + '/fretes/' + sample.freights.ready, 'Consulta do executor antes do início.', 'autonomous', 'A14, T31'),
  entry(operations, 'Ocorrência, interrupção e conclusão', autonomousBase + '/fretes/' + sample.freights.active, 'Ações durante a execução de Pessoas.', 'autonomous', 'T32, T35'),
  entry(operations, 'Substituição em interrupção', cooperativeBase + '/fretes/' + sample.freights.interrupted, 'Gestão de recursos e contingência.', 'cooperative', 'T31, T34'),
  entry(driver, 'Frete atribuído · Encomendas', '/motorista/fretes/' + sample.freights.interrupted, 'Consulta do executor, retomada e entrega.', 'linkedDriver', 'A13, T33, T36'),
  entry(aftercare, 'Alteração de acordo', cooperativeBase + '/fretes/' + sample.freights.interrupted, 'Condições vigentes e acordo do contrato.', 'cooperative', 'A15, A16', 'agreement'),
  entry(aftercare, 'Avaliação e contestação do cliente', '/cliente/fretes/' + sample.freights.finished, 'Consulta da nota e da contestação registrada.', 'client', 'A17, A27', 'aftercare'),
  entry(aftercare, 'Entrega de encomendas concluída', '/cliente/fretes/' + sample.freights['delivered-company'], 'Consulta do recebedor fictício e do momento declarado da entrega.', 'client', 'T36'),
  entry(aftercare, 'Registrar avaliação', '/cliente/fretes/' + sample.freights['delivered-company'], 'Formulário de avaliação após uma entrega concluída.', 'client', 'A27', 'rating-form'),
  entry(aftercare, 'Registrar contestação', '/cliente/fretes/' + sample.freights['delivered-company'], 'Formulário de contestação com justificativa.', 'client', 'A17', 'dispute-form'),
  entry(aftercare, 'Registro de objeto encontrado', autonomousBase + '/achados-e-perdidos', 'Formulário de guarda de objeto em veículo.', 'autonomous', 'T38', 'lost-create'),
  entry(aftercare, 'Detalhe de objeto encontrado', autonomousBase + '/achados-e-perdidos/' + sample.objects.autonomous, 'Registro, foto e devolução.', 'autonomous', 'T37, A22'),
  entry(aftercare, 'Objeto devolvido pela empresa', '/prestador/empresa/achados-e-perdidos/' + sample.objects.company,
    'Consulta da guarda e da devolução do objeto fictício.', 'company', 'A22'),
  entry(aftercare, 'Objeto em guarda na cooperativa', cooperativeBase + '/achados-e-perdidos/' + sample.objects.cooperative,
    'Objeto registrado pelo motorista e encaminhado à gestão.', 'cooperative', 'T37'),
  entry(aftercare, 'Objeto registrado no vínculo', '/motorista/achados-e-perdidos/' + sample.objects.linkedDriver,
    'Consulta do registro de objeto na atuação do motorista.', 'linkedDriver', 'T37, T38'),
  ...providers.map((role) => entry(admin, 'Análise de autorização · ' + showcaseRoleLabels[role],
    '/admin/autorizacoes/' + sample.authorizations[role], 'Tentativa, decisão e histórico por modalidade.', 'admin', 'T39')),
  entry(admin, 'Decidir autorização pendente', '/admin/autorizacoes/' + sample.pendingAuthorization,
    'Análise administrativa com possibilidade de aprovar ou rejeitar a tentativa fictícia.', 'admin', 'T39'),
  entry(admin, 'Detalhe de contestação', '/admin/contestacoes/' + sample.freights.finished, 'Consulta administrativa restrita ao caso.', 'admin', 'A19'),
  entry(admin, 'Acesso negado', '/admin', 'Projeção da guarda quando a conta cliente tenta acessar a administração.', 'client', 'A24', 'denied'),
  entry('Design System', 'Identidade e componentes', '/dev/design-system', 'Catálogo visual interativo de fundamentos, formulários e feedback.'),
  entry('Design System', 'Ambiente demonstrativo', '/dev/environment', 'Entrada para a Central e o teste de navegação.'),
  entry('Design System', 'Contas demonstrativas', '/dev/contas', 'Credenciais fictícias e provisionamento explícito.'),
  entry('Design System', 'Teste de navegação', '/teste', 'Tela de verificação do roteamento.'),
  ...([['', 'Visão geral'], ['/fretes', 'Fretes'], ['/conta', 'Minha conta'], ['/notificacoes', 'Notificações']] as const)
    .map(([path, title]) => entry('Design System', 'Layout operacional · ' + title, '/dev/operational-layout' + path, 'Exemplo do layout e de sua navegação.')),
]
