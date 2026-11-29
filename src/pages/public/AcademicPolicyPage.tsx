import { Link } from 'react-router'
import Card from '../../components/ui/Card'
import PageHeader from '../../components/common/PageHeader'

const documents = {
  terms: {
    title: 'Termos de uso',
    sections: [
      ['Finalidade do protótipo', 'O MUV simula a solicitação, a contratação e a execução de fretes de pessoas e encomendas em um projeto acadêmico. Use apenas dados fictícios ao explorar as telas.'],
      ['Simulações', 'Distâncias, estimativas e eventos operacionais servem à demonstração. Os registros do protótipo não contratam serviços reais nem geram cobranças.'],
    ],
  },
  privacy: {
    title: 'Política de privacidade',
    sections: [
      ['Dados da demonstração', 'Use nomes, documentos, contatos e fotos fictícios. Evite inserir qualquer informação pessoal real.'],
      ['Armazenamento no navegador', 'Os registros da área funcional são salvos no navegador usado para a demonstração. A sessão e a atuação selecionada usam o armazenamento local e o da aba. As prévias da Central usam dados temporários em memória.'],
    ],
  },
} as const

export default function AcademicPolicyPage({ document }: { document: keyof typeof documents }) {
  const { title, sections } = documents[document]
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6 sm:py-12">
      <PageHeader title={title} description="Texto acadêmico e demonstrativo do protótipo MUV." />
      <Card className="space-y-6">
        {sections.map(([heading, body]) => (
          <section key={heading} className="space-y-2">
            <h2 className="text-muv-h3 font-semibold">{heading}</h2>
            <p>{body}</p>
          </section>
        ))}
      </Card>
      <Link to="/" className="font-semibold text-primary underline">Voltar ao início</Link>
    </article>
  )
}
