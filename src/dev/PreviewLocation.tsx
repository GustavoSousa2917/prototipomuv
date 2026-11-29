import { useEffect } from 'react'
import { useLocation } from 'react-router'

export default function PreviewLocation({ entryId }: { entryId: string }) {
  const { pathname } = useLocation()
  useEffect(() => {
    if (window.parent !== window) {
      window.parent.postMessage({ type: 'muv-showcase-location', entryId, pathname }, window.location.origin)
    }
  }, [entryId, pathname])
  return null
}
