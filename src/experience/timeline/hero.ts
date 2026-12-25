import type { AgentId } from '../agents/agents'
import type { Score } from './score'
import type { Beat } from './beats'
import { prepare, visit, type Task } from './tasks'

const find = (name: string) => document.querySelector<HTMLElement>(`[data-build="${name}"]`)

/**
 * The nav and hero. Structure first, then words and visuals: side by side on wide
 * screens, one agent at a time on phones. Times here are units of scrolling, not seconds.
 */
export function planHero(score: Score, compact: boolean) {
  const section = document.getElementById('home')
  const nav = find('nav')
  const panel = find('hero-panel')
  const route = find('hero-route')
  const title = find('hero-title')
  const subtitle = find('hero-subtitle')
  const board = find('hero-board')
  const actions = find('hero-actions')
  const portrait = find('hero-portrait')
  if (!section || !nav || !panel || !route || !title || !subtitle || !board || !actions || !portrait) return null

  const job = (agent: AgentId, el: HTMLElement, gesture: Task['gesture'], reveal: Task['reveal'], duration: number, message: string) =>
    prepare(score, { agent, el, gesture, reveal, duration, message })

  const buildNav = job('architect', nav, 'drag', 'wipe-x', 1.2, 'Constructing navigation…')
  const buildPanel = job('architect', panel, 'drag', 'wipe', 1.7, 'Establishing page structure…')
  const routeSign = score.addReveal(route, 'fade')
  const writeTitle = job('storyteller', title, 'type', 'type', 1.7, 'Writing introduction…')
  const writeSubtitle = job('storyteller', subtitle, 'type', 'type', 1.5, 'Refining descriptions…')
  const placePortrait = job('artisan', portrait, 'fit', 'develop', 2, 'Applying visual treatments…')
  const lightBoard = job('artisan', board, 'fit', 'power', 1.1, 'Testing the message board…')
  const polishActions = job('artisan', actions, 'fit', 'rise', 1.1, 'Polishing the controls…')

  // On narrow screens the portrait sits under the sign, below the fold: it is built last,
  // while it scrolls into view.
  const portraitBelow = overflowBelow(section, portrait) > 0
  const firstVisual = portraitBelow ? lightBoard : placePortrait

  return {
    section,

    /** Returns when everyone is in position. */
    takePlaces(at: number) {
      const arrived = score.move('architect', buildNav.start, at, 1.1)
      for (const agent of ['storyteller', 'artisan'] as const) {
        score.emit({ type: 'agent.started', agent, message: 'Waiting for the layout' }, at + 0.2)
      }
      if (compact) {
        score.fade('storyteller', 0, at)
        score.fade('artisan', 0, at)
        return arrived
      }
      score.move('storyteller', writeTitle.start, at + 0.1, 1.2)
      return score.move('artisan', firstVisual.start, at + 0.2, 1.2)
    },

    build(at: number) {
      const handOver = (from: AgentId, to: AgentId, t: number) => {
        if (!compact) return t
        score.fade(from, 0, t)
        score.fade(to, 1, t + 0.2)
        return t + 0.1
      }

      let t = buildNav.run(at)
      const structure = visit(score, buildPanel, t + 0.2, 0.9)
      score.build(routeSign, structure - 0.2, 0.4)
      score.emit({ type: 'agent.task_completed', agent: 'architect', message: 'Structure ready' }, structure)
      // steps clear of the panel so the others have room
      if (!compact) score.move('architect', { el: nav, x: 0.1, y: 1.5 }, structure + 0.4, 0.9)

      t = handOver('architect', 'storyteller', structure + 0.3)
      let words = compact ? visit(score, writeTitle, t, 0.6) : writeTitle.run(t)
      words = visit(score, writeSubtitle, words + 0.2, 0.6)
      score.emit({ type: 'agent.task_completed', agent: 'storyteller', message: 'Content ready' }, words)

      t = compact ? handOver('storyteller', 'artisan', words + 0.3) : structure + 0.5
      let visuals = compact ? visit(score, firstVisual, t, 0.6) : firstVisual.run(t)
      if (!portraitBelow) visuals = visit(score, lightBoard, visuals + 0.2, 0.7)
      visuals = visit(score, polishActions, visuals + 0.2, 0.6)
      score.emit({ type: 'agent.task_completed', agent: 'artisan', message: 'Visuals ready' }, visuals)

      return Math.max(words, visuals) + 0.3
    },

    /** Built after the hold, as it scrolls into view. */
    after: (portraitBelow ? [{ at: portrait, lanes: [{ steps: [placePortrait] }] }] : []) as Beat[],
  }
}

/** How far the page must scroll before the bottom of `el` is on screen. Small overlaps do not count. */
function overflowBelow(section: HTMLElement, el: HTMLElement) {
  const inSection = el.getBoundingClientRect().bottom - section.getBoundingClientRect().top
  const extra = section.offsetTop + inSection + 24 - window.innerHeight
  return extra > 120 ? extra : 0
}
