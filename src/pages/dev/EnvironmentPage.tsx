import { Truck, CircleCheck, ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

export default function EnvironmentPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-6">

      <section className="w-full max-w-xl rounded-2xl bg-surface p-5 sm:p-10 text-center shadow-sm">

        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary text-white">
          <Truck size={40} />
        </div>

        <h1 className="text-5xl font-bold text-primary">
          MUV
        </h1>

        <p className="mt-3 text-lg text-muted">
          Conectando pessoas, encomendas e destinos.
        </p>

        <div className="my-8 border-t border-gray-200" />

        <div className="flex items-center justify-center gap-2 text-primary">
          <CircleCheck size={22} />

          <span className="font-medium">
            Ambiente configurado com sucesso
          </span>
        </div>

        <Link
          to="/teste"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-white transition-colors hover:bg-primary-dark"
        >
          Testar navegação
          <ArrowRight size={18} />
        </Link>

        {import.meta.env.DEV && <Link to="/dev/showcase" className="mx-auto mt-5 block w-fit font-semibold text-primary underline">
          Central de Demonstração
        </Link>}

        <p className="mt-6 text-sm text-muted">
          Protótipo navegável — Ambiente de desenvolvimento
        </p>

        <p className="mt-2 text-xs text-muted">
          Versão 0.1.0
        </p>

      </section>

    </main>
  )
}