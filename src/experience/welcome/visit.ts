const KEY = 'unknown:welcome-seen'

// Storage can be blocked (private windows, strict settings). The welcome then simply shows again.
export function markWelcomeSeen() {
  try {
    sessionStorage.setItem(KEY, '1')
  } catch {
    /* nothing to do */
  }
}

/**
 * The site opens straight on the hero, so visitors see who this is in the first seconds.
 * Adding ?intro to the address brings the welcome film back, once per browser session.
 */
export function shouldShowWelcome(): boolean {
  if (!new URLSearchParams(window.location.search).has('intro')) return false
  if (typeof HTMLDialogElement === 'undefined') return false
  try {
    return sessionStorage.getItem(KEY) === null
  } catch {
    return true
  }
}
