import { Bell, Car, Check, Menu, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router'
import Badge from '../../components/ui/Badge'
import Card from '../../components/ui/Card'

const icons = [
  [Bell, 'Notificações'], [Car, 'Veículo'], [Check, 'Confirmação'],
  [Menu, 'Menu'], [ShieldCheck, 'Autorização'],
] as const

export default function NavigationComponentsDemo() {
  return <div className="space-y-4">
    <Card className="space-y-3">
      <h3 className="text-muv-h3 font-semibold">Ícones, links e navegação</h3>
      <ul className="flex flex-wrap gap-4">
        {icons.map(([Icon, label]) => <li className="flex items-center gap-2" key={label}>
          <Icon size={20} className="text-primary" aria-hidden="true" />{label}
        </li>)}
      </ul>
      <ul className="space-y-1 font-semibold text-primary underline">
        <li><Link to="/">Cabeçalho, menu móvel e rodapé públicos</Link></li>
        <li><Link to="/dev/operational-layout">Cabeçalho e menu lateral operacionais</Link></li>
        {import.meta.env.DEV && <>
          <li><Link to="/dev/showcase?previa=%2Fcliente%2Fnotificacoes">Cabeçalho do cliente e notificações</Link></li>
          <li><Link to="/dev/showcase?previa=%2Fconta">Seleção de contexto</Link></li>
          <li><Link to="/dev/showcase?previa=%2Fadmin%3Adenied">Tela de acesso negado</Link></li>
        </>}
      </ul>
    </Card>
    <Card className="space-y-3">
      <h3 className="text-muv-h3 font-semibold">Tabelas e listas</h3>
      <table className="w-full table-fixed text-left">
        <caption className="pb-3 text-left text-muted">Exemplo de registros fictícios com estado textual</caption>
        <thead className="border-b border-border">
          <tr><th scope="col" className="p-2">Modalidade</th><th scope="col" className="p-2">Situação</th></tr>
        </thead>
        <tbody className="divide-y divide-border">
          <tr><th scope="row" className="p-2 font-medium">Pessoas</th><td className="p-2"><Badge variant="success">Concluído</Badge></td></tr>
          <tr><th scope="row" className="p-2 font-medium">Encomendas</th><td className="p-2"><Badge variant="warning">Interrompido</Badge></td></tr>
        </tbody>
      </table>
      {import.meta.env.DEV && <ul className="space-y-1 font-semibold text-primary underline">
        <li><Link to="/dev/showcase?previa=%2Fcliente%2Fhistorico">Lista de histórico e filtros</Link></li>
        <li><Link to="/dev/showcase?previa=%2Fadmin%2Fautorizacoes">Lista de autorizações e indicadores de estado</Link></li>
      </ul>}
    </Card>
  </div>
}
