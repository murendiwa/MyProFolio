import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { drawRoad, FILM_SECONDS, LETTERS_AT } from './roadFilm'
import './welcome.css'

type Exit = 'initiate' | 'skip'

// Matches the exit animations in welcome.css
const EXIT_MS: Record<Exit, number> = { initiate: 900, skip: 250 }

const WORD = Array.from('Welcome')

const wantsLessMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

interface WelcomeScreenProps {
  /** Called the moment the visitor initiates, while this screen still covers the page. */
  onInitiate: () => void
  /** Called once the screen is gone, whichever way the visitor left. */
  onDone: () => void
}

export default function WelcomeScreen({ onInitiate, onDone }: WelcomeScreenProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const lineRef = useRef<HTMLSpanElement>(null)
  const [exit, setExit] = useState<Exit | null>(null)
  /** the opening animation is over, or was never wanted */
  const [settled, setSettled] = useState(wantsLessMotion)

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

  // Layout effect again: the first frame of road is there before anything is shown.
  useLayoutEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (settled) return
    if (!canvas || !ctx) {
      setSettled(true)
      return
    }
    const started = performance.now()
    let frame = 0
    const draw = () => {
      const seconds = (performance.now() - started) / 1000
      if (seconds >= FILM_SECONDS) {
        setSettled(true)
        return
      }
      const { clientWidth: w, clientHeight: h } = canvas
      const sharpness = Math.min(2, window.devicePixelRatio || 1)
      const [width, height] = [Math.round(w * sharpness), Math.round(h * sharpness)]
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
      }
      ctx.setTransform(sharpness, 0, 0, sharpness, 0, 0)
      drawRoad(ctx, w, h, seconds, lineRef.current?.getBoundingClientRect() ?? new DOMRect(0, h / 2, w, 8))
      frame = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(frame)
  }, [settled])

  // A timer rather than animationend: it still fires if the animation is interrupted.
  useEffect(() => {
    if (!exit) return
    const timer = setTimeout(onDone, wantsLessMotion() ? 0 : EXIT_MS[exit])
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
      data-settled={settled || undefined}
      className="welcome bg-concrete text-ink"
      style={{ '--letters-at': `${LETTERS_AT}s` } as CSSProperties}
      // nobody has to sit through it: a tap or a key jumps to the end
      onPointerDown={() => setSettled(true)}
      onKeyDown={() => setSettled(true)}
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
      <div className="paper-creases absolute inset-0" aria-hidden="true" />
      {!settled && <canvas ref={canvasRef} className="absolute inset-0 size-full" aria-hidden="true" />}

      <div className="welcome-inner relative m-auto px-4 py-8 text-center">
        <h1 id="welcome-title" className="welcome-word font-display font-extrabold uppercase">
          <span className="sr-only">Welcome</span>
          <span aria-hidden="true">
            {WORD.map((letter, i) => (
              // each letter is drawn twice, as a top and a bottom piece that meet in the middle
              <span key={i} className="welcome-letter" data-letter={letter} style={{ '--i': i } as CSSProperties}>
                {letter}
              </span>
            ))}
          </span>
          <span ref={lineRef} className="welcome-line bg-marker" aria-hidden="true" />
        </h1>

        <div className="welcome-rest">
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (exit) return
                leave('initiate')
                onInitiate()
              }}
              className="cursor-pointer rounded-md border-2 border-ink bg-marker px-6 py-2.5 font-display text-xl font-bold tracking-wider uppercase hover:bg-ink hover:text-marker"
            >
              Initiate build
            </button>
            <button
              type="button"
              onClick={() => leave('skip')}
              className="cursor-pointer rounded-md border-2 border-ink bg-paper px-6 py-2.5 font-display text-xl font-bold tracking-wider uppercase hover:bg-ink hover:text-paper"
            >
              Skip to site
            </button>
          </div>
          <p id="welcome-text" className="mx-auto mt-5 max-w-[44ch] font-medium text-balance">
            Initiate, and three scripted agents build this portfolio as you scroll.
          </p>
        </div>
      </div>
    </dialog>
  )
}
