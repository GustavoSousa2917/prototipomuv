import { MemoryRouter } from 'react-router'
import type { Root } from 'react-dom/client'
import App from '../App'
import PreviewLocation from './PreviewLocation'
import Alert from '../components/feedback/Alert'
import Loading from '../components/feedback/Loading'
import { demoAccountEmail, demoPassword } from '../services/demoAccounts'
import { loginUser, switchContext } from '../services/authSession'
import { requestPasswordRecovery } from '../services/passwordRecovery'
import { showcaseCatalog } from './showcaseCatalog'
import { prepareShowcase, showcaseManifest } from './showcaseData'

function memoryStorage(): Storage {
  const records = new Map<string, string>()
  return {
    get length() { return records.size },
    clear: () => records.clear(),
    key: (index) => Array.from(records.keys())[index] ?? null,
    getItem: (key) => records.get(key) ?? null,
    setItem: (key, value) => { records.set(key, String(value)) },
    removeItem: (key) => { records.delete(key) },
  }
}

export async function mountShowcasePreview(root: Root) {
  root.render(<main className="p-4"><Loading message="Preparando dados temporários…" /></main>)
  try {
    // Cada quadro tem seu próprio objeto global. Os repositórios continuam
    // utilizando a interface Storage, com coleções exclusivas deste quadro.
    Object.defineProperties(window, {
      localStorage: { value: memoryStorage(), configurable: false },
      sessionStorage: { value: memoryStorage(), configurable: false },
    })
    // Web Locks são compartilhados por origem. O quadro usa a fila local
    // dos serviços, pois as coleções temporárias têm um único documento.
    Object.defineProperty(navigator, 'locks', { value: undefined, configurable: false })
    const id = new URLSearchParams(window.location.search).get('interface')
    const entry = showcaseCatalog.find((candidate) => candidate.id === id)
    if (!entry) throw new Error('Interface desconhecida.')
    if (entry.role || entry.variant === 'reset') {
      if (await prepareShowcase() !== 'ready') throw new Error('Cenário indisponível.')
    }
    if (entry.role) {
      const [id, context] = showcaseManifest.actors[entry.role]
      const email = demoAccountEmail(id.replace('muv-demo-', ''))
      const auth = await loginUser({ email, password: demoPassword })
      if (auth.kind !== 'authenticated') throw new Error('Sessão fictícia indisponível.')
      const selection = await switchContext(auth.user.id, context)
      if (selection.kind !== 'selected') throw new Error('Contexto fictício indisponível.')
    }
    let path = entry.path
    if (entry.variant === 'reset') {
      const recovery = await requestPasswordRecovery(demoAccountEmail('cliente'))
      if (recovery.kind !== 'processed' || !recovery.token) throw new Error('Link indisponível.')
      path += '#token=' + recovery.token
    }
    const url = new URL(path, window.location.origin)
    root.render(<MemoryRouter initialEntries={[{
      pathname: url.pathname,
      search: url.search,
      hash: url.hash,
      state: { showcaseVariant: entry.variant, receiptId: showcaseManifest.requests.received },
    }]}>
      <PreviewLocation entryId={entry.id} />
      <App />
    </MemoryRouter>)
  } catch {
    root.render(<main className="p-4"><Alert variant="danger" role="alert">
      Não foi possível abrir a prévia. Volte à Central e tente novamente.
    </Alert></main>)
  }
}
