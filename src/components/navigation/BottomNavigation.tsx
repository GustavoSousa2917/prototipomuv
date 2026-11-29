import { NavLink } from 'react-router'
import type { SidebarNavigationItem } from './SidebarItem'

export default function BottomNavigation({ items, className = '' }: {
  items: readonly SidebarNavigationItem[]
  className?: string
}) {
  return <nav aria-label="Atalhos inferiores" className={`border-t border-border bg-surface pb-[env(safe-area-inset-bottom)] ${className}`}>
    <ul className="mx-auto grid max-w-xl grid-cols-3 gap-1 px-2 py-2">
      {items.map(({ to, label, icon: Icon, end }) => <li key={to} className="min-w-0">
        <NavLink to={to} end={end} className={({ isActive }) => `flex h-full min-h-12 flex-col items-center justify-center gap-1 rounded-muv-button px-1 py-2 text-center text-muv-caption font-semibold [overflow-wrap:anywhere] ${isActive ? 'bg-primary-light text-primary underline underline-offset-2' : 'text-muted hover:bg-background'}`}>
          <Icon size={20} aria-hidden="true" />{label}
        </NavLink>
      </li>)}
    </ul>
  </nav>
}
