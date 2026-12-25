import { parseEvent } from './parse'
import type { BuildEvent } from './types'

const FIRST_EVENT_MS = 4000
const NEXT_EVENT_MS = 10_000

interface Listener {
  onEvent: (event: BuildEvent) => void
  /** Called once if the service is offline, goes quiet or sends something we don't recognise. */
  onLost: () => void
}

/**
 * Listens to a run on the build service. Returns a function that hangs up.
 * The show never waits for this: without it, visitors see the page's own script.
 */
export function listen(url: string, { onEvent, onLost }: Listener): () => void {
  let source: EventSource
  try {
    source = new EventSource(url)
  } catch {
    onLost() // not a usable address
    return () => {}
  }

  let timer = setTimeout(giveUp, FIRST_EVENT_MS)
  let started = false

  function hangUp() {
    clearTimeout(timer)
    source.close()
  }
  function giveUp() {
    hangUp()
    onLost()
  }

  source.onmessage = ({ data }) => {
    const event = parseEvent(data)
    if (!event || (!started && event.type !== 'build.started')) return giveUp()
    started = true
    clearTimeout(timer)
    if (event.type === 'build.completed') hangUp() // or the browser would reconnect
    else timer = setTimeout(giveUp, NEXT_EVENT_MS)
    onEvent(event)
  }
  // After a dropped connection the browser retries by itself, and the timer limits how
  // long that may take. When it will not retry, it says so by closing.
  source.onerror = () => {
    if (source.readyState === EventSource.CLOSED) giveUp()
  }
  return hangUp
}
