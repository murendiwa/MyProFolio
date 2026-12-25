import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AnimatePresence } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { initialStates } from '../events/agentState'
import { listen } from '../events/buildService'
import { addNote, noNotes } from '../events/notes'
import AgentPanel from '../panel/AgentPanel'
import CompletionNotice from '../panel/CompletionNotice'
import { runShow, type Finish } from '../timeline/runShow'
import { noProgress } from '../timeline/score'
import AgentMarker from './AgentMarker'
import { agents, type AgentId } from './agents'
import './stage.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const COMPACT = '(max-width: 767px)'
const ROOMY = '(min-width: 768px) and (min-height: 600px)' // space for the panel in full
/** Optional. Without it, nothing is requested and the page plays its own script. */
const EVENTS_URL = import.meta.env.VITE_BUILD_EVENTS_URL
const PANEL_GAP = 12 // matches .agent-panel in stage.css

interface AgentStageProps {
  /** False while the welcome screen is still lifting away in front of us. */
  uncovered: boolean
  onDone: () => void
}

/**
 * A see-through layer over the real page. Clicks pass through it. The page itself is
 * only ever restyled by the running show, which puts everything back when it finishes.
 */
export default function AgentStage({ uncovered, onDone }: AgentStageProps) {
  const root = useRef<HTMLDivElement>(null)
  const veil = useRef<HTMLDivElement>(null)
  const ghosts = useRef<HTMLDivElement>(null)
  const skip = useRef<HTMLButtonElement>(null)
  const markers = useRef<Partial<Record<AgentId, HTMLDivElement | null>>>({})
  const frames = useRef<Partial<Record<AgentId, HTMLDivElement | null>>>({})
  const panel = useRef<HTMLElement>(null)
  const backToTop = useRef<HTMLButtonElement>(null)
  const notes = useRef(noNotes)
  const finishShow = useRef<Finish>(() => {})

  const [states, setStates] = useState(initialStates)
  const [progress, setProgress] = useState(noProgress)
  const [connected, setConnected] = useState(false)
  const [startOpen] = useState(() => window.matchMedia(ROOMY).matches)
  const [introducing, setIntroducing] = useState(true)
  const [cue, setCue] = useState(false)
  const [ending, setEnding] = useState(false)
  /** the site is its normal self again; only the notice is left */
  const [finished, setFinished] = useState(false)
  const [leaving, setLeaving] = useState(false)

  /** Finished site now; the cursors take a moment to fade. */
  const leave = useCallback(() => {
    finishShow.current()
    setLeaving(true)
  }, [])

  useGSAP(
    () => {
      if (!root.current || !veil.current || !ghosts.current) return
      const show = runShow({
        compact: window.matchMedia(COMPACT).matches,
        root: root.current,
        veil: veil.current,
        ghosts: ghosts.current,
        markers: markers.current,
        frames: frames.current,
        // offsets, not the box: the panel's slide-in must not shift the layout maths
        panelTop: () => (panel.current ? window.innerHeight - panel.current.offsetHeight - PANEL_GAP : null),
        notes: () => notes.current,
        onProgress: setProgress,
        onStates: setStates,
        onVeil: setIntroducing,
        onCue: setCue,
        onEnding: () => setEnding(true),
        onFinished: () => setFinished(true),
        onFailed: onDone,
      })
      finishShow.current = show.finish
      return show.finish
    },
    { scope: root },
  )

  useEffect(() => {
    if (!EVENTS_URL) return
    return listen(EVENTS_URL, {
      onEvent: (event) => {
        setConnected(true)
        notes.current = addNote(notes.current, event)
      },
      // half a run would mix two scripts, so the page goes back to its own
      onLost: () => {
        setConnected(false)
        notes.current = noNotes
      },
    })
  }, [])

  useEffect(() => {
    if (!uncovered || leaving) return
    skip.current?.focus({ preventScroll: true })

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') leave()
    }
    // Using the site itself, by click or by Tab, means the visitor wants the site.
    // It is restored before the click lands, so links behave normally.
    const onUse = (e: Event) => {
      const target = e.target
      if (!(target instanceof Element) || root.current?.contains(target)) return
      if (e.type === 'focusin' || target.closest('a, button')) leave()
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('focusin', onUse)
    document.addEventListener('pointerdown', onUse, true)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('focusin', onUse)
      document.removeEventListener('pointerdown', onUse, true)
    }
  }, [uncovered, leaving, leave])

  // The panel is on its way out; if it held the keyboard focus, hand that to the notice.
  useEffect(() => {
    if (!ending) return
    const focused = document.activeElement
    if (focused === document.body || focused?.closest('.agent-panel')) backToTop.current?.focus({ preventScroll: true })
  }, [ending])

  // Reading on is an answer too: the notice goes once the visitor has scrolled away from it.
  useEffect(() => {
    if (!finished || leaving) return
    const from = window.scrollY
    const onScroll = () => {
      if (Math.abs(window.scrollY - from) > window.innerHeight * 0.6) setLeaving(true)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [finished, leaving])

  useEffect(() => {
    if (!leaving) return
    const timer = setTimeout(onDone, 250) // matches the fade in stage.css
    return () => clearTimeout(timer)
  }, [leaving, onDone])

  return (
    <div ref={root} className="stage" data-leaving={leaving || undefined}>
      <div ref={ghosts} aria-hidden="true" />
      <div ref={veil} className="stage-veil bg-asphalt" aria-hidden="true" />
      <div aria-hidden="true">
        {agents.map((agent) => (
          <div
            key={agent.id}
            ref={(el) => {
              frames.current[agent.id] = el
            }}
            className="agent-frame"
            style={{ color: agent.color }}
          />
        ))}
        {agents.map((agent) => (
          <AgentMarker
            key={agent.id}
            ref={(el) => {
              markers.current[agent.id] = el
            }}
            agent={agent}
            state={states[agent.id]}
            introducing={introducing}
          />
        ))}
      </div>
      <p
        className="stage-cue bg-asphalt font-display text-lg font-bold text-marker"
        role="status"
        data-on={cue || undefined}
      >
        {cue && (
          <>
            Scroll to build
            <svg viewBox="0 0 16 16" className="stage-cue-arrow size-4" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M8 2v11M3 8.5l5 5l5-5" />
            </svg>
          </>
        )}
      </p>
      <AnimatePresence>
        {!ending && (
          <AgentPanel
            key="panel"
            ref={panel}
            skipRef={skip}
            states={states}
            progress={progress}
            startOpen={startOpen}
            connected={connected}
            onSkip={leave}
          />
        )}
      </AnimatePresence>
      {ending && (
        <CompletionNotice
          topRef={backToTop}
          onClose={leave}
          onTop={() => {
            leave() // first, so the page is its normal length and scrolls smoothly again
            window.scrollTo({ top: 0 })
          }}
        />
      )}
    </div>
  )
}
