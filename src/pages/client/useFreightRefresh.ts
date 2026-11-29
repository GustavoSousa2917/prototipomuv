import { useEffect } from 'react'
import { notificationReadsStorageKey, notificationReadsChanged } from '../../repositories/notificationReadsRepository'
import { activityChanged } from '../../repositories/emitActivityChange'
import { requestQueryStorageKeys } from '../../services/freightRequestQueries'

export function useFreightRefresh(refresh: () => void, watchReads = false) {
  useEffect(() => {
    let timer = 0
    function update() {
      window.clearTimeout(timer)
      refresh()
      if (document.visibilityState !== 'visible') return
      const now = new Date()
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
      timer = window.setTimeout(update, Math.max(1, midnight.getTime() - now.getTime()))
    }
    function storageChanged(event: StorageEvent) {
      if (event.storageArea === sessionStorage || event.key === null || requestQueryStorageKeys.has(event.key)
        || (watchReads && event.key === notificationReadsStorageKey)) update()
    }
    if (watchReads) window.addEventListener(notificationReadsChanged, update)
    window.addEventListener(activityChanged, update)
    window.addEventListener('storage', storageChanged)
    window.addEventListener('focus', update)
    window.addEventListener('pageshow', update)
    document.addEventListener('visibilitychange', update)
    update()
    return () => {
      window.clearTimeout(timer)
      if (watchReads) window.removeEventListener(notificationReadsChanged, update)
      window.removeEventListener(activityChanged, update)
      window.removeEventListener('storage', storageChanged)
      window.removeEventListener('focus', update)
      window.removeEventListener('pageshow', update)
      document.removeEventListener('visibilitychange', update)
    }
  }, [refresh, watchReads])
}
