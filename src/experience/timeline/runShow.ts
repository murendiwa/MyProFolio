import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { agentOrder, type AgentId } from '../agents/agents'
import type { AgentStates } from '../events/agentState'
import { noNotes, type Notes } from '../events/notes'
import { scrollMap } from './scrollMap'
import type { RevealKind } from './reveal'
import { noProgress, type BuildProgress } from './score'
import { createShow } from './show'

/** How much scrolling the held part takes, in screen heights. */
const HOLD_SCREENS = 2.2
/** The playhead glides to where the scrollbar is, which smooths out notchy mouse wheels. */
const GLIDE = 0.7

/** Small finishing touches are left out, or the blueprint turns into clutter. */
const OUTLINED = new Set<RevealKind>(['wipe', 'wipe-x', 'type', 'develop', 'power', 'rise'])

type Elements = Partial<Record<AgentId, HTMLDivElement | null>>

export type Finish = () => void

interface RunOptions {
  compact: boolean
  root: HTMLElement
  veil: HTMLElement
  ghosts: HTMLElement
  markers: Elements
  frames: Elements
  /** top edge of the activity panel, or null while there is none */
  panelTop: () => number | null
  /** what the build service has said so far */
  notes: () => Notes
  onProgress: (progress: BuildProgress) => void
  onStates: (states: AgentStates) => void
  onVeil: (covering: boolean) => void
  onCue: (show: boolean) => void
  onEnding: () => void
  onFinished: () => void
  onFailed: () => void
}

/**
 * Plays a show on the page: draws it every frame and moves its playhead.
 * `finish` can be called at any time, more than once, and leaves the plain site.
 */
export function runShow(options: RunOptions): { finish: Finish } {
  const { compact, root, veil, ghosts, markers, frames } = options
  const html = document.documentElement

  html.classList.add('stage-on', 'stage-veiled')
  window.scrollTo({ top: 0, behavior: 'instant' })

  const show = createShow(compact)
  if (!show) {
    html.classList.remove('stage-on', 'stage-veiled')
    // after this render, so React is not asked to unmount us from inside our own effect
    queueMicrotask(options.onFailed)
    return { finish: () => {} }
  }
  const { score, scrollFrom, scrollTo, hold } = show
  const timeline = score.timeline

  // Labels side by side allow a little enlargement on wide screens; phones stack them.
  const introScale = compact ? 1.25 : Math.min(1.8, Math.max(1, window.innerWidth / 790))
  root.style.setProperty('--intro-scale', String(introScale))

  // A faint outline marks where each unbuilt element will go.
  const outlines = score.reveals
    .filter((r) => OUTLINED.has(r.kind))
    .map((reveal) => {
      const el = document.createElement('div')
      el.className = 'ghost'
      ghosts.append(el)
      return { reveal, el }
    })

  let finished = false
  let holding: ScrollTrigger | null = null
  let following: ScrollTrigger | null = null

  const finish = () => {
    if (finished) return
    finished = true
    gsap.ticker.remove(draw)
    gsap.killTweensOf(timeline)
    timeline.kill()
    score.restore()
    ghosts.replaceChildren()

    // Holding the hero made the page longer. Take that out without moving what is on screen.
    const y = window.scrollY
    const added = holding ? holding.end - holding.start : 0
    following?.kill()
    holding?.kill(true)
    html.classList.remove('stage-veiled')
    window.scrollTo({ top: Math.max(0, y - added), behavior: 'instant' })
    html.classList.remove('stage-on')
  }

  let events = -1
  let notes = noNotes
  let progress = noProgress
  let covering = true
  let failed = false

  function draw() {
    try {
      // Read the page first, then write, so the browser lays out once per frame.
      score.floor = Math.min(options.panelTop() ?? window.innerHeight, window.innerHeight)
      const poses = agentOrder.map((id) => ({ id, pose: score.pose(id), width: markers[id]?.offsetWidth ?? 0 }))
      const boxes = outlines.map(({ reveal, el }) => ({ el, p: reveal.p, box: reveal.p < 1 ? reveal.el.getBoundingClientRect() : null }))
      score.paint()

      for (const { id, pose, width } of poses) {
        const marker = markers[id]
        if (marker) {
          marker.style.transform = `translate3d(${pose.x}px, ${pose.y}px, 0)`
          marker.style.opacity = String(pose.alpha)
          // near the right edge the label slides left under its cursor instead of leaving the screen
          const spare = window.innerWidth - 8 - (pose.x + width)
          marker.style.setProperty('--label-shift', `${Math.max(-width, Math.min(0, spare))}px`)
        }
        const frame = frames[id]
        if (!frame) continue
        frame.style.opacity = String(pose.frame ? pose.frame.alpha * pose.alpha : 0)
        if (pose.frame) {
          frame.style.transform = `translate3d(${pose.frame.x}px, ${pose.frame.y}px, 0)`
          frame.style.width = `${pose.frame.width}px`
          frame.style.height = `${pose.frame.height}px`
        }
      }
      for (const { el, p, box } of boxes) {
        el.style.opacity = String(1 - p)
        if (!box) continue
        el.style.transform = `translate3d(${box.left}px, ${box.top}px, 0)`
        el.style.width = `${box.width}px`
        el.style.height = `${box.height}px`
      }
      veil.style.opacity = String(show!.veil.alpha)

      // React only hears about it when something it renders has to change.
      const count = score.eventCount()
      const latestNotes = options.notes()
      if (count !== events || latestNotes !== notes) {
        events = count
        notes = latestNotes
        options.onStates(score.statesAfter(count, notes))
      }
      const latest = score.progress()
      if (agentOrder.some((id) => latest[id] !== progress[id]) || latest.overall !== progress.overall) {
        progress = latest
        options.onProgress(progress)
      }
      const nowCovering = show!.veil.alpha === 1
      if (nowCovering !== covering) {
        covering = nowCovering
        options.onVeil(covering)
      }
    } catch (error) {
      // A half-built page is the one thing visitors must never be left with.
      if (failed) return
      failed = true
      console.error('Build intro stopped:', error)
      finish()
      options.onFailed()
    }
  }

  const playTo = (time: number, duration: number, ease: string, onComplete?: () => void) =>
    gsap.to(timeline, { time, duration, ease, overwrite: true, onComplete })

  /** The hero is built: time takes over again for the goodbye. */
  const end = () => {
    following?.disable(false)
    options.onEnding()
    playTo(timeline.duration(), timeline.duration() - scrollTo, 'none', () => {
      // Wait for a pause in scrolling, so shortening the page never fights a moving finger.
      let quiet = gsap.delayedCall(0.2, done)
      const stillMoving = () => {
        quiet.kill()
        quiet = gsap.delayedCall(0.2, done)
      }
      function done() {
        window.removeEventListener('scroll', stillMoving)
        finish()
        options.onFinished()
      }
      window.addEventListener('scroll', stillMoving, { passive: true })
    })
  }

  const followScroll = () => {
    const holdLength = () => Math.round(window.innerHeight * HOLD_SCREENS)

    html.classList.remove('stage-veiled')
    holding = ScrollTrigger.create({ trigger: hold, start: 0, end: () => holdLength(), pin: true })

    let cue = true
    options.onCue(true)
    let timeAt = scrollMap(show, holdLength(), score.floor)
    const update = () => {
      const y = window.scrollY
      const target = timeAt(y)
      const last = target >= scrollTo - 0.001
      playTo(target, GLIDE, 'power2.out', last ? end : undefined)
      if (cue !== y < 40) {
        cue = y < 40
        options.onCue(cue)
      }
    }
    following = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: update,
      // the layout changed (a resize, a rotation): find everything again
      onRefresh: () => {
        timeAt = scrollMap(show, holdLength(), score.floor)
      },
    })
  }

  gsap.ticker.add(draw)
  draw() // the page is unbuilt before anyone can see it
  playTo(scrollFrom, scrollFrom, 'none', followScroll)
  return { finish }
}
