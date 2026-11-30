import { ClipboardList, LayoutDashboard, ListFilter, LogIn, PanelTop, Route, ScanLine, UserRoundPlus, UsersRound } from 'lucide-react'

export const catalogPath = '/dev/design-system/page-templates'
export const previewPath = catalogPath + '/previa'

export const templates = [
  { id: 'autenticacao', label: 'Autenticação', icon: LogIn, description: 'Entrada com formulário curto e painel editorial.', variants: [['padrao', 'Entrada'], ['erro', 'Erro de credenciais'], ['recuperacao', 'Recuperação de senha'], ['redefinicao', 'Redefinição de senha']] },
  { id: 'cadastro', label: 'Cadastro', icon: UserRoundPlus, description: 'Dados pessoais, escolha inicial e confirmação.', variants: [['padrao', 'Dados pessoais'], ['perfil', 'Finalidade da conta'], ['autonomo', 'Prestador autônomo'], ['autonomo-edicao', 'Edição · Prestador autônomo'], ['empresa', 'Empresa'], ['empresa-edicao', 'Edição · Empresa'], ['motorista', 'Motorista vinculado'], ['motorista-edicao', 'Edição · Motorista vinculado'], ['sucesso', 'Confirmação · Cliente'], ['sucesso-autonomo', 'Confirmação · Prestador autônomo'], ['sucesso-empresa', 'Confirmação · Empresa'], ['sucesso-motorista', 'Confirmação · Motorista vinculado']] },
  { id: 'selecao', label: 'Seleção de opções', icon: ScanLine, description: 'Escolhas equivalentes com confirmação explícita.', variants: [['padrao', 'Modalidade'], ['selecionado', 'Modalidade selecionada'], ['perfil', 'Perfil inicial'], ['veiculo', 'Categoria de veículo'], ['atuacao', 'Seleção de perfil'], ['atuacao-dialogo', 'Diálogo de troca de perfil']] },
  { id: 'conta', label: 'Conta e perfis', icon: UsersRound, description: 'Dados pessoais, perfis existentes e cadastros profissionais.', variants: [['padrao', 'Minha conta · Um perfil'], ['multiplas', 'Minha conta · Múltiplos perfis'], ['edicao', 'Minha conta · Editar dados'], ['prestador-sem', 'Área do prestador · Sem perfis profissionais'], ['prestador-com', 'Área do prestador · Com perfis profissionais']] },
  { id: 'painel', label: 'Painel de atuação', icon: LayoutDashboard, description: 'Prioridades e registros específicos de cada atuação.', variants: [['padrao', 'Cliente'], ['autonomo', 'Prestador autônomo'], ['empresa', 'Empresa'], ['motorista', 'Motorista vinculado'], ['admin', 'Administrador']] },
  { id: 'listagem', label: 'Listagem', icon: ListFilter, description: 'Filtros, itens comparáveis e resultado vazio.', variants: [['padrao', 'Fretes em cards'], ['solicitacoes', 'Solicitações em cards'], ['tabela', 'Fretes em tabela'], ['vazio', 'Sem resultados']] },
  { id: 'detalhamento', label: 'Detalhamento', icon: ClipboardList, description: 'Percurso, condições e eventos de um frete.', variants: [['padrao', 'Pronto para iniciar'], ['concluido', 'Concluído']] },
  { id: 'jornada', label: 'Jornada por etapas', icon: Route, description: 'Etapa atual e resumo que acompanha o formulário.', variants: [['padrao', 'Detalhes'], ['revisao', 'Revisão']] },
  { id: 'institucional', label: 'Institucional', icon: PanelTop, description: 'Apresentação pública com fotografia, modalidades e etapas.', variants: [['padrao', 'Página inicial']] },
] as const

export type TemplateId = typeof templates[number]['id']
