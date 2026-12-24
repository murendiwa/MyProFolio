import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import goodLuckSign from '../../assets/sign-good-luck.webp'
import AgentCursor from '../agents/AgentCursor'
import { agents } from '../agents/agents'
import './welcome.css'

type Exit = 'initiate' | 'skip'

// Matches the exit animations in welcome.css
const EXIT_MS: Record<Exit, number> = { initiate: 900, skip: 250 }

interface WelcomeScreenProps {
  /** Called the moment the visitor initiates, while this screen still covers the page. */
  onInitiate: () => void
  /** Called once the screen is gone, whichever way the visitor left. */
  onDone: () => void
}

export default function WelcomeScreen({ onInitiate, onDone }: WelcomeScreenProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [exit, setExit] = useState<Exit | null>(null)

  // A modal <dialog> gives us the focus trap, Escape and an inert page behind it.
  // Layout effect, so the site never flashes before the welcome covers it.
  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    dialog.showModal()
    dialog.focus({ preventScroll: true })
    const root = document.documentElement
    root.classList.add('welcome-open')
    return () => {
      root.classList.remove('welcome-open')
      dialog.close()
    }
  }, [])

  // A timer rather than animationend: it still fires if the animation is interrupted.
  useEffect(() => {
    if (!exit) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = setTimeout(onDone, reduced ? 0 : EXIT_MS[exit])
    return () => clearTimeout(timer)
  }, [exit, onDone])

  const leave = (how: Exit) => setExit((current) => current ?? how)

  return (
    <dialog
      ref={dialogRef}
      tabIndex={-1}
      aria-labelledby="welcome-title"
      aria-describedby="welcome-text"
      data-exit={exit ?? undefined}
      className="welcome bg-asphalt text-paper"
      onCancel={(e) => {
        e.preventDefault()
        leave('skip')
      }}
      onClose={(e) => {
        // Browsers may force a dialog shut on a repeated Escape. Ignore the event when it
        // comes from our own cleanup: StrictMode has reopened it, or it has left the page.
        const dialog = e.currentTarget
        if (dialog.isConnected && !dialog.open) onDone()
      }}
    >
      <div className="welcome-inner mx-auto grid w-full max-w-290 gap-x-12 px-5 sm:px-8 lg:grid-cols-[1fr_340px]">
        <div className="self-center py-8 sm:py-12">
          <h1
            id="welcome-title"
            className="font-display text-[clamp(64px,min(15vw,24vh),190px)] leading-[0.82] font-extrabold uppercase"
          >
            The
            <br />
            Unknown
          </h1>

          <p className="mt-6 font-display text-[clamp(26px,4vw,40px)] leading-none font-bold text-marker uppercase">
            Watch this site get built
          </p>
          <p id="welcome-text" className="mt-3 max-w-[46ch] text-paper/85">
            Three agents lay out, write and finish this portfolio in front of you, at the speed you
            scroll. They are a scripted animation, not live AI.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                if (exit) return
                leave('initiate')
                onInitiate()
              }}
              className="cursor-pointer rounded-md border-2 border-marker bg-marker px-6 py-2.5 font-display text-xl font-bold tracking-wider text-ink uppercase hover:border-paper hover:bg-paper"
            >
              Initiate build
            </button>
            <button
              type="button"
              onClick={() => leave('skip')}
              className="cursor-pointer rounded-md border-2 border-paper px-6 py-2.5 font-display text-xl font-bold tracking-wider uppercase hover:bg-paper hover:text-ink"
            >
              Skip to experience
            </button>
          </div>

          <section aria-label="System status" className="mt-9 max-w-2xl border-t-2 border-paper/25 pt-4">
            <p className="flex items-center gap-2.5 font-mono text-sm text-marker">
              <span className="welcome-lamp size-2 shrink-0 rounded-full bg-marker" aria-hidden="true" />
              {exit === 'initiate' ? 'Opening the road' : 'System ready. Three agents standing by.'}
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {agents.map((agent) => (
                <li key={agent.id} className="flex items-start gap-2.5">
                  <AgentCursor color={agent.color} className="w-8 shrink-0" />
                  <div>
                    <p className="font-display text-xl leading-tight font-bold">{agent.name}</p>
                    <p className="text-sm leading-snug text-paper/75">{agent.role}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* the sign stands at the roadside: post and lane line run to the screen's edge */}
        <div className="welcome-sign hidden lg:flex" aria-hidden="true">
          <img src={goodLuckSign} alt="" width="630" height="740" className="relative z-10 w-full" />
          <div className="welcome-post" />
        </div>
      </div>
      <div className="lane-dashes-h welcome-lane" aria-hidden="true" />
    </dialog>
  )
}
