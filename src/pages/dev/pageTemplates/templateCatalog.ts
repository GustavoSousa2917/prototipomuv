import { ClipboardList, LayoutDashboard, ListFilter, LogIn, PanelTop, Route, ScanLine, UserRoundPlus } from 'lucide-react'

export const catalogPath = '/dev/design-system/page-templates'
export const previewPath = catalogPath + '/previa'

export const templates = [
  { id: 'autenticacao', label: 'Autenticação', icon: LogIn, description: 'Entrada com formulário curto e painel editorial.', variants: [['padrao', 'Entrada'], ['erro', 'Erro de credenciais']] },
  { id: 'cadastro', label: 'Cadastro', icon: UserRoundPlus, description: 'Dados pessoais, escolha inicial e confirmação.', variants: [['padrao', 'Dados pessoais'], ['perfil', 'Perfil inicial'], ['sucesso', 'Confirmação']] },
  { id: 'selecao', label: 'Seleção de opções', icon: ScanLine, description: 'Escolhas equivalentes com confirmação explícita.', variants: [['padrao', 'Sem escolha'], ['selecionado', 'Opção marcada']] },
  { id: 'painel', label: 'Painel de atuação', icon: LayoutDashboard, description: 'Próximo compromisso, resumo e atividade recente.', variants: [['padrao', 'Cliente'], ['autonomo', 'Prestador autônomo'], ['empresa', 'Empresa'], ['motorista', 'Motorista vinculado'], ['admin', 'Administrador']] },
  { id: 'listagem', label: 'Listagem', icon: ListFilter, description: 'Filtros, itens comparáveis e resultado vazio.', variants: [['padrao', 'Com resultados'], ['vazio', 'Sem resultados']] },
  { id: 'detalhamento', label: 'Detalhamento', icon: ClipboardList, description: 'Percurso, condições e eventos de um frete.', variants: [['padrao', 'Confirmado'], ['concluido', 'Concluído']] },
  { id: 'jornada', label: 'Jornada por etapas', icon: Route, description: 'Etapa atual e resumo que acompanha o formulário.', variants: [['padrao', 'Detalhes'], ['revisao', 'Revisão']] },
  { id: 'institucional', label: 'Institucional', icon: PanelTop, description: 'Apresentação pública com fotografia, modalidades e etapas.', variants: [['padrao', 'Página inicial']] },
] as const

export type TemplateId = typeof templates[number]['id']
