import { useLocation } from 'react-router'

export function useShowcaseVariant(): string | undefined {
  const { state } = useLocation()
  if (import.meta.env.DEV && window !== window.top && window.location.pathname === '/dev/showcase-preview') {
    return state?.showcaseVariant
  }
}
