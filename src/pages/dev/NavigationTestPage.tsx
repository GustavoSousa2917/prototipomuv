import { CircleCheck, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'

export default function NavigationTestPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-6">

      <section className="w-full max-w-lg rounded-2xl bg-surface p-5 sm:p-10 text-center shadow-sm">

        <CircleCheck
          size={64}
          className="mx-auto mb-5 text-primary"
        />

        <h1 className="text-3xl font-bold text-primary">
          Navegação funcionando!
        </h1>

        <p className="mt-4 text-muted">
          O React Router está configurado corretamente.
        </p>

        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-white transition-colors hover:bg-primary-dark"
        >
          <ArrowLeft size={18} />
          Voltar ao início
        </Link>

      </section>

    </main>
  )
}