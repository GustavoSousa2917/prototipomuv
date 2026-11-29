export const activityChanged = 'muv:activity-changed'

export function emitActivityChange() {
  window.dispatchEvent(new Event(activityChanged))
}
