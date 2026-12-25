import { agentOrder, type AgentId } from '../agents/agents'
import { schedule, type TimedBeat } from './beats'
import { planHero } from './hero'
import { Score, type Anchor } from './score'
import { planSections } from './sections'

/** Seconds after the visitor presses Initiate. */
const ARRIVE = 0.75 // the welcome screen is most of the way out
const VEIL_LIFTS = 4.4
const VEIL_FADE = 0.7

/**
 * The whole show on one timeline. Time moves the playhead up to `scrollFrom`, the
 * visitor's scrolling moves it from there to `scrollTo`, and time takes it to the end.
 */
export interface Show {
  score: Score
  /** 1 while the agents introduce themselves, 0 once the site is showing */
  veil: { alpha: number }
  scrollFrom: number
  /** the hero stops being held in place here */
  holdUntil: number
  /** what follows, each built as it scrolls into view */
  beats: TimedBeat[]
  scrollTo: number
  /** the element to hold in place while it is built */
  hold: HTMLElement
}

const greeting: Record<AgentId, string> = {
  architect: 'Initialising layout…',
  storyteller: 'Analysing content…',
  artisan: 'Preparing visual assets…',
}

const farewell: Record<AgentId, string> = {
  architect: 'Layout completed',
  storyteller: 'Content completed',
  artisan: 'Visual refinement completed',
}

export function createShow(compact: boolean): Show | null {
  const score = new Score({
    architect: { x: -0.2, y: 0.3 },
    storyteller: { x: compact ? -0.4 : 0.42, y: compact ? 0.6 : 1.15 },
    artisan: { x: compact ? -0.5 : 1.35, y: compact ? 0.9 : 0.25 },
  })
  const hero = planHero(score, compact)
  if (!hero) return null

  const upcoming = [...hero.after, ...planSections(score)]

  // 1. They arrive one after another and introduce themselves: a row, or a column on phones.
  const seat: Record<AgentId, Anchor> = compact
    ? { architect: { x: 0.12, y: 0.24 }, storyteller: { x: 0.12, y: 0.43 }, artisan: { x: 0.12, y: 0.62 } }
    : { architect: { x: 0.14, y: 0.42 }, storyteller: { x: 0.42, y: 0.42 }, artisan: { x: 0.7, y: 0.42 } }
  agentOrder.forEach((agent, i) => {
    const landed = score.move(agent, seat[agent], ARRIVE + i * 0.35, 1.1, { ease: 'power3.out' })
    score.emit({ type: 'agent.started', agent, message: 'Standing by' }, 0)
    score.emit({ type: 'agent.task_started', agent, message: greeting[agent] }, landed + 0.1)
  })
  const veil = { alpha: 1 }
  score.timeline.to(veil, { alpha: 0, duration: VEIL_FADE, ease: 'power1.inOut' }, VEIL_LIFTS)

  // 2. They take up their places on the unbuilt page and wait for the visitor to scroll.
  const scrollFrom = hero.takePlaces(VEIL_LIFTS)

  // 3. The visitor's scrolling builds the hero, then each section as it comes into view.
  const holdUntil = hero.build(scrollFrom)
  const onStage = new Set<AgentId>(compact ? ['artisan'] : agentOrder)
  const beats = schedule(score, upcoming, holdUntil, compact, onStage)
  const end = beats.at(-1)?.end ?? holdUntil

  // 4. Everyone reports in and drives off to the right.
  agentOrder.forEach((agent, i) => {
    score.emit({ type: 'agent.task_completed', agent, message: farewell[agent] }, end + 0.02 + i * 0.15)
  })
  score.emit({ type: 'build.completed' }, end + 0.5)
  const leave = end + 1.4
  agentOrder.forEach((agent, i) => {
    if (!onStage.has(agent)) return
    if (compact) score.fade(agent, 0, leave)
    else score.move(agent, { x: 1.35, y: 0.3 + i * 0.2 }, leave + i * 0.12, 0.8, { ease: 'power2.in' })
  })

  return { score, veil, scrollFrom, holdUntil, beats, scrollTo: end, hold: hero.section }
}
