import gsap from 'gsap'
import type { AgentId } from '../agents/agents'
import { applyEvent, initialStates, type AgentStates } from '../events/agentState'
import { withNote, type Notes } from '../events/notes'
import type { BuildEvent } from '../events/types'
import { createReveal, restore, stylesFor, typedEdge, type Reveal, type RevealKind } from './reveal'

/**
 * A score is a GSAP timeline plus the notes needed to draw the cursors at any moment.
 *
 * GSAP only ever tweens plain numbers (how far along a move is). Where a cursor really
 * is gets worked out on every frame from the live page, so cursors stay attached to
 * their targets while the visitor scrolls or resizes. Nothing depends on the previous
 * frame, which is what lets the same score run backwards or follow the scrollbar.
 */

/**
 * A point on the screen (fractions of the viewport), on an element (fractions of its
 * box), or the insertion point of text that is being typed.
 */
export type Anchor = { x: number; y: number; el?: Element } | { typing: Reveal }

interface Move {
  from: Anchor
  to: Anchor
  /** sideways bow of the path, as a fraction of its length, so travel is not ruler-straight */
  bend: number
  p: number
}

/** The outline an agent draws around what it is working on. */
export type FrameStyle = 'drag' | 'caret' | 'fit'

interface Frame {
  el: Element
  style: FrameStyle
  typing?: Reveal
  grow: number
  alpha: number
}

interface Track {
  moves: Move[]
  frames: Frame[]
  alpha: number
}

/** Whole percentages: each agent's share of its own work, and the build as a whole. */
export type BuildProgress = Record<AgentId | 'overall', number>

export const noProgress: BuildProgress = { architect: 0, storyteller: 0, artisan: 0, overall: 0 }

export interface Box {
  x: number
  y: number
  width: number
  height: number
  alpha: number
}

export interface Pose {
  x: number
  y: number
  alpha: number
  frame: Box | null
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/** Work taller than the screen, or not scrolled to yet: the cursor waits at the nearest edge. */
function onScreen(y: number, el: Element, floor: number) {
  if (el.closest('header')) return y
  // clear of the nav above, and leaving room for the label above the panel
  return Math.min(floor - 92, Math.max(76, y))
}

function locate(anchor: Anchor, floor: number) {
  if ('typing' in anchor) {
    const edge = typedEdge(anchor.typing)
    return { x: edge.x + 4, y: onScreen(lerp(edge.top, edge.bottom, 0.8), anchor.typing.el, floor) }
  }
  const { x, y, el } = anchor
  if (!el) return { x: x * window.innerWidth, y: y * window.innerHeight }
  const box = el.getBoundingClientRect()
  return { x: box.left + x * box.width, y: onScreen(box.top + y * box.height, el, floor) }
}

function boxOf({ el, style, typing, grow, alpha }: Frame): Box {
  if (typing) {
    const edge = typedEdge(typing)
    return { x: edge.x + 1, y: edge.top, width: 0, height: edge.bottom - edge.top, alpha }
  }
  const r = el.getBoundingClientRect()
  // 'fit' starts loose around the element and tightens; the others are pulled out by the cursor
  const pad = style === 'fit' ? 6 + 18 * (1 - grow) : 6
  return {
    x: r.left - pad,
    y: r.top - pad,
    width: style === 'fit' ? r.width + pad * 2 : r.width * grow + pad * 2,
    height: style === 'drag' ? r.height * grow + pad * 2 : r.height + pad * 2,
    alpha: alpha * Math.min(1, grow * 6),
  }
}

export class Score {
  readonly timeline = gsap.timeline({ paused: true })
  private tracks: Record<AgentId, Track>
  readonly reveals: Reveal[] = []
  /** Where the usable screen ends: the top edge of the activity panel. */
  floor = window.innerHeight
  private work: { agent: AgentId; at: number; duration: number }[] = []
  private events: { at: number; event: BuildEvent }[] = []

  constructor(start: Record<AgentId, Anchor>) {
    const track = (at: Anchor): Track => ({
      moves: [{ from: at, to: at, bend: 0, p: 1 }],
      frames: [],
      alpha: 1,
    })
    this.tracks = {
      architect: track(start.architect),
      storyteller: track(start.storyteller),
      artisan: track(start.artisan),
    }
  }

  /** Send a cursor from wherever its last move ended. Returns the time it arrives. */
  move(agent: AgentId, to: Anchor, at: number, duration: number, { bend = 0.12, ease = 'power3.inOut' } = {}) {
    const { moves } = this.tracks[agent]
    const move: Move = { from: moves[moves.length - 1].to, to, bend, p: 0 }
    moves.push(move)
    this.timeline.to(move, { p: 1, duration, ease }, at)
    return at + duration
  }

  /** Draw an outline around an element, then let it fade once the work there is done. */
  frame(agent: AgentId, el: Element, style: FrameStyle, at: number, duration: number, ease = 'power2.inOut', typing?: Reveal) {
    const frame: Frame = { el, style, typing, grow: 0, alpha: 1 }
    this.tracks[agent].frames.push(frame)
    this.timeline.to(frame, { grow: 1, duration, ease }, at)
    this.timeline.to(frame, { alpha: 0, duration: 0.4 }, at + duration + 0.25)
  }

  /** Register something to build. It stays unbuilt from the start of the score until `build` runs. */
  addReveal(el: HTMLElement, kind: RevealKind) {
    const reveal = createReveal(el, kind)
    this.reveals.push(reveal)
    return reveal
  }

  build(reveal: Reveal, at: number, duration: number, ease = 'power2.inOut') {
    this.timeline.to(reveal, { p: 1, duration, ease }, at)
  }

  /** Works out all page styles first, then writes them, to keep layout to once a frame. */
  paint() {
    const changed = this.reveals.filter((r) => r.p !== r.painted || (r.p > 0 && r.p < 1))
    const styles = changed.flatMap(stylesFor)
    for (const reveal of changed) reveal.painted = reveal.p
    for (const [el, style] of styles) Object.assign(el.style, style)
  }

  /** Puts the page back to exactly how React rendered it. */
  restore() {
    this.reveals.forEach(restore)
  }

  fade(agent: AgentId, alpha: number, at: number, duration = 0.3) {
    this.timeline.to(this.tracks[agent], { alpha, duration }, at)
  }

  /** An agent takes on a task: announced now, and counted towards its progress. */
  begin(agent: AgentId, message: string, at: number, duration: number, task?: string) {
    this.emit({ type: 'agent.task_started', agent, message, task }, at)
    this.work.push({ agent, at, duration })
  }

  /** Worked out from the playhead, like everything else, so it runs backwards too. */
  progress(): BuildProgress {
    const now = this.timeline.time()
    const share = (work: typeof this.work) => {
      const total = work.reduce((sum, w) => sum + w.duration, 0)
      const done = work.reduce((sum, w) => sum + Math.min(w.duration, Math.max(0, now - w.at)), 0)
      // floor, so 100 is only ever shown when everything is finished
      return total > 0 ? Math.floor((done / total) * 100 + 1e-6) : 0
    }
    const of = (agent: AgentId) => share(this.work.filter((w) => w.agent === agent))
    return { architect: of('architect'), storyteller: of('storyteller'), artisan: of('artisan'), overall: share(this.work) }
  }

  emit(event: BuildEvent, at: number) {
    this.events.push({ at, event })
    this.events.sort((a, b) => a.at - b.at)
  }

  pose(agent: AgentId): Pose {
    const { moves, frames, alpha } = this.tracks[agent]
    const move = moves.findLast((m) => m.p > 0) ?? moves[0]
    const a = locate(move.from, this.floor)
    const b = locate(move.to, this.floor)
    const bow = Math.sin(Math.PI * move.p) * move.bend
    const y = lerp(a.y, b.y, move.p) - (b.x - a.x) * bow
    // a curved path must not dip behind the panel; arrivals and exits may cross it
    const onPage = (anchor: Anchor) => 'typing' in anchor || anchor.el !== undefined
    const betweenElements = onPage(move.from) && onPage(move.to)
    const frame = frames.findLast((f) => f.grow > 0)
    return {
      x: lerp(a.x, b.x, move.p) + (b.y - a.y) * bow,
      y: betweenElements ? Math.min(y, this.floor - 92) : y,
      alpha,
      frame: frame && frame.alpha > 0 ? boxOf(frame) : null,
    }
  }

  /** How many events have happened by now. Changes only when a label needs to. */
  eventCount() {
    const now = this.timeline.time()
    return this.events.filter((e) => e.at <= now).length
  }

  statesAfter(count: number, notes: Notes): AgentStates {
    return this.events.slice(0, count).reduce((s, e) => applyEvent(s, withNote(e.event, notes)), initialStates)
  }
}
