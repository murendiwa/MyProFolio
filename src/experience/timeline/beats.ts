import { agentOrder, type AgentId } from '../agents/agents'
import type { Reveal } from './reveal'
import type { Score } from './score'
import { visit, type Prepared } from './tasks'

/** What one agent does during a beat, in order. */
export interface Lane {
  steps: Prepared[]
  /** lets the agent before get ahead, so there is something to work on */
  delay?: number
}

/**
 * A stretch of the page that is built together as it scrolls into view.
 * The first lane leads: on phones it is the only agent shown.
 */
export interface Beat {
  /** whose position on the page decides when this happens */
  at: HTMLElement
  lanes: Lane[]
  /** small things that simply appear along the way */
  extras?: Reveal[]
}

export interface TimedBeat {
  at: HTMLElement
  start: number
  end: number
}

const TRAVEL = 0.4

/**
 * Lays beats end to end on the timeline, moving agents between them and
 * fading out anyone with nothing to do for a while.
 */
export function schedule(score: Score, beats: Beat[], from: number, compact: boolean, shown: Set<AgentId>) {
  const patience = compact ? 1 : 2 // beats an idle agent stays on screen
  const working = beats.map((beat) => {
    const lanes = compact ? beat.lanes.slice(0, 1) : beat.lanes
    return new Set(lanes.map((lane) => lane.steps[0].task.agent))
  })

  let t = from
  return beats.map((beat, i): TimedBeat => {
    const start = t
    for (const agent of agentOrder) {
      if (!shown.has(agent) || working[i].has(agent)) continue
      const next = working.findIndex((set, j) => j >= i && set.has(agent))
      if (next === -1 || next - i >= patience) {
        score.fade(agent, 0, start, 0.25)
        shown.delete(agent)
      }
    }

    const [lead, ...others] = beat.lanes
    let end = start
    for (const lane of compact ? [lead] : beat.lanes) {
      const { agent } = lane.steps[0].task
      if (!shown.has(agent)) {
        score.fade(agent, 1, start + (compact ? 0.15 : 0), 0.25)
        shown.add(agent)
      }
      let done = start + (lane.delay ?? 0)
      for (const step of lane.steps) done = visit(score, step, done, TRAVEL)
      score.emit({ type: 'agent.task_completed', agent, message: 'Ready' }, done)
      end = Math.max(end, done)
    }
    if (compact) {
      const half = start + (end - start) * 0.45
      for (const step of others.flatMap((lane) => lane.steps)) step.quietly(half, end - half)
    }
    beat.extras?.forEach((reveal) => score.build(reveal, start + (end - start) * 0.6, (end - start) * 0.4))

    t = end + 0.15
    return { at: beat.at, start, end: t }
  })
}

/** Cards that sit side by side are one beat; on a phone each card is its own. */
export function rowsOf(elements: HTMLElement[]): HTMLElement[][] {
  const rows: HTMLElement[][] = []
  let last = NaN
  for (const el of elements) {
    const y = Math.round(el.getBoundingClientRect().top)
    if (Math.abs(y - last) < 4) rows[rows.length - 1].push(el)
    else rows.push([el])
    last = y
  }
  return rows
}
