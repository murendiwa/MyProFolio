import { useLayoutEffect } from 'react'

// Every stop is this far below the top of its stretch of road, in px. The card's arm lines up with it.
export const STOP_AT = 30

/** A point along a stretch of road (0 = start, 1 = end): the same cubic curve as the drawn path. */
function pointOnRoad({ xa, xb, width, height, top, left }, t) {
  const u = 1 - t
  const swing = ((xb - xa) / 100) * width
  return {
    x: left + (xa / 100) * width + swing * (3 * u * t * t + t ** 3),
    y: top + height * (1.5 * u * t + t ** 3),
    // direction of travel, turned into the angle of something that points down the page
    angle: -Math.atan2(swing * 6 * u * t, height * (1.5 - 3 * t + 3 * t * t)),
  }
}

/** How far along a stretch you are at a given height. The road never climbs, so halving finds it. */
function alongRoad(stretch, y) {
  let [low, high] = [0, 1]
  for (let i = 0; i < 14; i++) {
    const middle = (low + high) / 2
    if (pointOnRoad(stretch, middle).y < y) low = middle
    else high = middle
  }
  return low
}

/**
 * Puts things on the winding road, whatever size the screen makes it.
 *
 * `stretches` is the shape of each step's road: { xa, xb } in % of its rail. Anything inside
 * a rail with data-t (how far along), data-side (across: -1 to 1) and data-turns is placed on
 * it, and the car follows the scroll until it reaches the stop it is allowed to: `parkAt`.
 */
export function useRoad(listRef, carRef, stretches, parkAt) {
  useLayoutEffect(() => {
    const list = listRef.current
    const car = carRef.current
    if (!list || !car) return
    const rails = Array.from(list.querySelectorAll('[data-rail]'))
    let measured = []
    let halfRoad = 0
    let frame = 0

    const place = (el, point, side, turns) => {
      const x = point.x + Math.cos(point.angle) * side * halfRoad
      const y = point.y + Math.sin(point.angle) * side * halfRoad
      el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${turns ? point.angle : 0}rad)`
    }

    const drive = () => {
      frame = 0
      if (!measured.length) return
      const last = measured[parkAt].top + STOP_AT
      const first = measured[0].top + STOP_AT
      // the car keeps to the middle of the screen
      const wanted = window.innerHeight * 0.5 - list.getBoundingClientRect().top
      const y = Math.min(last, Math.max(first, wanted))
      const on = measured.findLast((stretch) => stretch.top <= y)
      // we drive on the left here
      place(car, pointOnRoad(on, alongRoad(on, y)), 0.45, true)
    }

    const measure = () => {
      const origin = list.getBoundingClientRect()
      halfRoad = parseFloat(getComputedStyle(list).getPropertyValue('--road')) / 2
      measured = rails.map((rail, i) => {
        const box = rail.getBoundingClientRect()
        return { ...stretches[i], width: box.width, height: box.height, top: box.top - origin.top, left: box.left - origin.left }
      })
      rails.forEach((rail, i) => {
        const inRail = { ...measured[i], top: 0, left: 0 }
        for (const el of rail.querySelectorAll('[data-t]')) {
          place(el, pointOnRoad(inRail, Number(el.dataset.t)), Number(el.dataset.side), 'turns' in el.dataset)
        }
      })
      drive()
    }

    const onScroll = () => {
      frame ||= requestAnimationFrame(drive)
    }
    measure()
    const resized = new ResizeObserver(measure)
    resized.observe(list)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      resized.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [listRef, carRef, stretches, parkAt])
}
