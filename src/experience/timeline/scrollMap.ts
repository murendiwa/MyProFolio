import type { Show } from './show'

/** A point where a scroll position and a time on the timeline meet. */
type Knot = { y: number; time: number }

const SHORTEST_BEAT = 60 // px

/**
 * Turns a scroll position into a time on the timeline.
 *
 * While the hero is held, scrolling simply runs through it. After that the page moves
 * normally, and each beat starts as its element enters at the bottom of the screen and
 * ends once the element is comfortably in view. `screen` is the height above the panel.
 */
export function scrollMap({ hold, scrollFrom, holdUntil, scrollTo, beats }: Show, held: number, screen: number) {
  const furthest = document.documentElement.scrollHeight - window.innerHeight - 2
  const holdBox = hold.getBoundingClientRect()

  /** Where an element will sit on the page, allowing for the held hero not having moved yet. */
  const pageTop = (el: HTMLElement) => {
    const top = el.getBoundingClientRect().top
    return hold.contains(el) ? hold.offsetTop + held + (top - holdBox.top) : top + window.scrollY
  }

  const knots: Knot[] = [
    { y: 0, time: scrollFrom },
    { y: held, time: holdUntil },
  ]
  for (const beat of beats) {
    const top = pageTop(beat.at)
    const height = beat.at.offsetHeight
    const previous = knots[knots.length - 1].y
    const start = Math.max(previous, top - screen * 0.86)
    const end = top + height - screen * (height < screen * 0.5 ? 0.72 : 0.95)
    knots.push({ y: start, time: beat.start }, { y: Math.max(start + SHORTEST_BEAT, end), time: beat.end })
  }

  // The page may end before the last beats would: pull them up so the build can always finish.
  let limit = furthest
  for (const knot of knots.toReversed()) {
    knot.y = Math.min(knot.y, limit)
    limit = Math.max(0, knot.y - 20)
  }

  return (y: number) => {
    const next = knots.findIndex((knot) => knot.y > y)
    if (next === -1) return scrollTo
    if (next === 0) return scrollFrom
    const a = knots[next - 1]
    const b = knots[next]
    return a.time + ((y - a.y) / (b.y - a.y)) * (b.time - a.time)
  }
}
