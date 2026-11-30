import { useEffect } from 'react'
import { Link, Outlet, useLocation } from 'react-router'

import { ArrowLeft } from 'lucide-react'

import cargoTruck from '../assets/vehicle-categories/cargo-truck.webp'
import passengerVan from '../assets/vehicle-categories/passenger-van.webp'
import Logo from '../components/common/Logo'

export default function AuthLayout() {
  const { pathname } = useLocation()

  useEffect(() => {
    document.getElementById('auth-main-content')?.focus({
      preventScroll: true,
    })

    window.scrollTo({
      top: 0,
      behavior: 'auto',
    })
  }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col bg-background">

      {/* Atalho de acessibilidade */}

      <a
        href="#auth-main-content"
        className="
          sr-only focus:not-sr-only
          focus:fixed focus:left-4 focus:top-4
          focus:z-50 focus:rounded-muv-button
          focus:bg-primary focus:px-4
          focus:py-3 focus:text-white
        "
      >
        Ir para o conteúdo principal
      </a>

      {/* Cabeçalho de autenticação */}

      <header className="border-b border-border bg-surface">
        <div
          className="
            mx-auto flex min-h-18 max-w-7xl flex-wrap
            items-center justify-between
            gap-x-2 gap-y-1 px-4 py-2 sm:gap-x-4 sm:px-6 lg:px-8
          "
        >
          <Link
            to="/"
            aria-label="MUV — Página inicial"
            className="shrink-0"
          >
            <Logo size="md" />
          </Link>

          <Link
            to="/"
            aria-label="Voltar ao site"
            className="
              inline-flex min-h-11 items-center gap-2
              rounded-muv-button px-1 py-2 sm:px-3
              font-medium text-primary
              hover:bg-primary-light
            "
          >
            <ArrowLeft size={18} aria-hidden="true" />

            <span className="sm:hidden">
              Voltar
            </span>

            <span className="hidden sm:inline">
              Voltar ao site
            </span>
          </Link>
        </div>
      </header>

      {/* Conteúdo principal */}

      <main
        id="auth-main-content"
        tabIndex={-1}
        className="mx-auto grid w-full min-w-0 max-w-7xl flex-1 items-stretch gap-8
          px-4 py-6 sm:px-6 sm:py-9 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1fr)]
          lg:gap-10 lg:px-8 lg:py-10 xl:gap-16 focus:outline-none"
      >
        <div className="mx-auto w-full min-w-0 max-w-[37rem] self-start lg:col-start-2 lg:row-start-1 lg:self-center">
          <Outlet />
        </div>

        <aside
          aria-label="Sobre o MUV"
          className="hidden min-w-0 flex-col justify-center gap-7 rounded-muv-panel
            bg-primary-light p-8 lg:col-start-1 lg:row-start-1 lg:flex xl:p-11"
        >
          <div className="space-y-3">
            <h2 className="max-w-[17ch] text-muv-display font-bold leading-tight text-primary-dark">
              Fretes de pessoas e encomendas
            </h2>
            <p className="max-w-[37ch] text-muv-body leading-relaxed text-muted">
              Encontre prestadores, solicite transporte e acompanhe seus fretes pelo MUV.
            </p>
          </div>
          <figure aria-hidden="true" className="grid grid-cols-2 items-center gap-2 rounded-muv-card border border-border bg-surface p-2">
            <img src={passengerVan} alt="" className="aspect-[16/9] w-full rounded-muv-button object-cover" />
            <img src={cargoTruck} alt="" className="aspect-[16/9] w-full rounded-muv-button object-cover" />
          </figure>
        </aside>

      </main>

      {/* Rodapé simplificado */}

      <footer className="border-t border-border bg-surface">
        <div
          className="
            mx-auto flex max-w-7xl flex-col
            items-center justify-between gap-3
            px-4 py-5 text-muv-small text-muted
            sm:flex-row sm:px-6 lg:px-8
          "
        >
          <p>
            MUV — Fretes de pessoas e encomendas
          </p>

          <nav
            aria-label="Informações legais"
            className="flex flex-wrap justify-center gap-4"
          >
            <Link
              to="/termos-de-uso"
              className="py-2 hover:text-primary hover:underline"
            >
              Termos de uso
            </Link>

            <Link
              to="/privacidade"
              className="py-2 hover:text-primary hover:underline"
            >
              Privacidade
            </Link>
          </nav>
        </div>
      </footer>

    </div>
  )
}
