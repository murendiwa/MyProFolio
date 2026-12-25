const REPLAY = 'unknown:replay'

/** Asks for the build to run again. Lets the footer do so without knowing how the intro works. */
export function requestReplay() {
  window.dispatchEvent(new Event(REPLAY))
}

export function onReplay(listener: () => void) {
  window.addEventListener(REPLAY, listener)
  return () => window.removeEventListener(REPLAY, listener)
}
