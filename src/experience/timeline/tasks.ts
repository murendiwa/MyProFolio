import type { AgentId } from '../agents/agents'
import type { RevealKind } from './reveal'
import type { Anchor, Score } from './score'

/** One agent building one element: the cursor's gesture and the reveal are a single action. */
export interface Task {
  agent: AgentId
  el: HTMLElement
  message: string
  /** drag: pull a frame across it. type: write it letter by letter. fit: check it over, spot by spot. */
  gesture: 'drag' | 'type' | 'fit'
  reveal: RevealKind
  duration: number
}

/** The name the build service knows an element by. Every section has a title, so those carry its name too. */
function taskName(el: HTMLElement) {
  const name = el.dataset.build
  return name === 'section-title' ? `${el.closest('section')?.id}-title` : name
}

export interface Prepared {
  task: Task
  /** where the cursor should be when the work begins */
  start: Anchor
  /** Does the work from `at`. Returns when it is finished. */
  run: (at: number) => number
  /** The same result with no agent on it, for phones, where only one agent is shown. */
  quietly: (at: number, duration: number) => void
}

/** Reveals are created up front, so everything still to be built is hidden from the start. */
export function prepare(score: Score, task: Task): Prepared {
  const { agent, el, message, gesture, duration } = task
  const begin = (at: number) => score.begin(agent, message, at, duration, taskName(el))

  if (gesture === 'type') {
    const text = score.addReveal(el, 'type')
    return {
      task,
      start: { typing: text }, // stays on the insertion point by itself
      run: (at) => {
        begin(at)
        score.build(text, at, duration, 'none')
        score.frame(agent, el, 'caret', at, duration, 'none', text)
        return at + duration
      },
      quietly: (at, d) => score.build(text, at, d, 'none'),
    }
  }

  const reveal = score.addReveal(el, task.reveal)
  const quietly = (at: number, d: number) => score.build(reveal, at, d)
  if (gesture === 'drag') {
    return {
      task,
      start: { el, x: 0, y: 0 },
      quietly,
      run: (at) => {
        begin(at)
        const ease = 'power1.inOut' // one ease for frame, cursor and reveal keeps them together
        score.build(reveal, at, duration, ease)
        score.frame(agent, el, 'drag', at, duration, ease)
        score.move(agent, { el, x: 1, y: 1 }, at, duration, { bend: 0, ease })
        return at + duration
      },
    }
  }
  return {
    task,
    // low in the box, so labels stay off a face
    start: { el, x: 0.06, y: 0.65 },
    quietly,
    run: (at) => {
      begin(at)
      score.build(reveal, at, duration)
      score.frame(agent, el, 'fit', at, duration)
      score.move(agent, { el, x: 0.9, y: 0.62 }, at, duration * 0.4)
      score.move(agent, { el, x: 0.5, y: 0.9 }, at + duration * 0.5, duration * 0.4)
      return at + duration
    },
  }
}

/** Travel to the job, then do it. */
export function visit(score: Score, job: Prepared, at: number, travel: number) {
  return job.run(score.move(job.task.agent, job.start, at, travel) + 0.1)
}
