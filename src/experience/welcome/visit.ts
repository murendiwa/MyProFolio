const KEY = 'unknown:welcome-seen'

// Storage can be blocked (private windows, strict settings). The welcome then simply shows again.
export function markWelcomeSeen() {
  try {
    sessionStorage.setItem(KEY, '1')
  } catch {
    /* nothing to do */
  }
}

/** Show once per browser session, and never in front of a direct link such as #contact. */
export function shouldShowWelcome(): boolean {
  if (window.location.hash.length > 1) return false
  if (typeof HTMLDialogElement === 'undefined') return false
  try {
    return sessionStorage.getItem(KEY) === null
  } catch {
    return true
  }
}
