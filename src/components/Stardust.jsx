import { useEffect, useRef } from 'react'

const SPACE_PER_STAR = 4200 // px² of screen for each star
const MOST_STARS = 420
const MOST_DUST = 90
const DUST_LIFE = 1.3 // seconds
const REACH = 150 // how close the cursor has to be to push a star aside, in px
const DRIFT = 46 // how far the nearest stars lean away from the cursor, in px

const WHITE = '251, 251, 248' // paper
const GOLD = '255, 194, 14' // marker

const random = (from, to) => from + Math.random() * (to - from)
const wrap = (n, size) => ((n % size) + size) % size

const makeStar = () => {
  const depth = random(0.15, 1) ** 1.6 // mostly far away, a few close by
  return {
    x: Math.random(),
    y: Math.random(),
    depth,
    size: 0.5 + depth * 1.5,
    colour: Math.random() < 0.14 ? GOLD : WHITE,
    glow: random(0.45, 1),
    speed: random(0.4, 1.6),
    phase: random(0, Math.PI * 2),
    // how far the cursor has pushed it
    dx: 0,
    dy: 0,
  }
}

/**
 * Solid black with stardust. The stars lean away from the cursor, near ones further than far
 * ones, part around it, and moving it shakes a little dust loose. They also slide a touch with
 * the scroll, so phones get some of the depth. With reduced motion it is one still picture.
 */
export default function Stardust() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')

    let [w, h] = [0, 0]
    let stars = []
    let dust = []
    let frame = 0
    let before = 0
    let cursor = null // where it is, or null when it has left the page
    const lean = { x: 0, y: 0 } // -1 to 1, follows the cursor lazily

    const dot = (x, y, size, colour, alpha) => {
      ctx.fillStyle = `rgba(${colour}, ${alpha.toFixed(3)})`
      ctx.beginPath()
      ctx.arc(x, y, size, 0, Math.PI * 2)
      ctx.fill()
    }

    const draw = (seconds, step) => {
      ctx.clearRect(0, 0, w, h)
      // the same easing whatever the screen's refresh rate
      const follow = 1 - Math.exp(-step * 3.5)
      lean.x += ((cursor ? (cursor.x / w) * 2 - 1 : 0) - lean.x) * follow
      lean.y += ((cursor ? (cursor.y / h) * 2 - 1 : 0) - lean.y) * follow
      const settle = 1 - Math.exp(-step * 7)

      for (const star of stars) {
        const x = wrap(star.x * w - lean.x * DRIFT * star.depth, w)
        const y = wrap(star.y * h - lean.y * DRIFT * star.depth - window.scrollY * star.depth * 0.12, h)
        let [pushX, pushY, near] = [0, 0, 0]
        if (cursor) {
          const [awayX, awayY] = [x - cursor.x, y - cursor.y]
          const distance = Math.hypot(awayX, awayY) || 1
          near = Math.max(0, 1 - distance / REACH)
          pushX = (awayX / distance) * near * near * 60
          pushY = (awayY / distance) * near * near * 60
        }
        star.dx += (pushX - star.dx) * settle
        star.dy += (pushY - star.dy) * settle
        const twinkle = 0.72 + 0.28 * Math.sin(seconds * star.speed + star.phase)
        dot(x + star.dx, y + star.dy, star.size * (1 + near * 0.5), star.colour, Math.min(1, star.glow * twinkle + near * 0.4))
      }

      dust = dust.filter((speck) => (speck.age += step) < DUST_LIFE)
      for (const speck of dust) {
        speck.x += speck.vx * step
        speck.y += speck.vy * step
        speck.vy += 14 * step
        dot(speck.x, speck.y, speck.size, speck.colour, 0.85 * (1 - speck.age / DUST_LIFE) ** 1.5)
      }
    }

    const tick = (now) => {
      frame = requestAnimationFrame(tick)
      // hidden behind the welcome screen: nothing to see yet
      if (document.documentElement.classList.contains('welcome-open')) return
      const step = Math.min(0.05, (now - before) / 1000)
      before = now
      draw(now / 1000, step)
    }

    const start = () => {
      cancelAnimationFrame(frame)
      if (still.matches) {
        cursor = null
        dust = []
        draw(0, 1)
      } else {
        frame = requestAnimationFrame(tick)
      }
    }

    const resize = () => {
      const sharpness = Math.min(2, window.devicePixelRatio || 1)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = Math.round(w * sharpness)
      canvas.height = Math.round(h * sharpness)
      ctx.setTransform(sharpness, 0, 0, sharpness, 0, 0)
      const wanted = Math.min(MOST_STARS, Math.round((w * h) / SPACE_PER_STAR))
      // keep the ones already there, so the sky does not jump
      stars = Array.from({ length: wanted }, (_, i) => stars[i] ?? makeStar())
      start()
    }

    const onMove = (e) => {
      if (still.matches) return
      const [x, y] = [e.clientX, e.clientY]
      const travelled = cursor ? Math.hypot(x - cursor.x, y - cursor.y) : 0
      cursor = { x, y }
      for (let i = Math.min(3, Math.floor(travelled / 7)); i > 0 && dust.length < MOST_DUST; i--) {
        dust.push({
          x: x + random(-7, 7),
          y: y + random(-7, 7),
          vx: random(-22, 22),
          vy: random(-20, 12),
          size: random(0.7, 2),
          colour: Math.random() < 0.45 ? GOLD : WHITE,
          age: 0,
        })
      }
    }
    const onLeave = () => {
      cursor = null
    }
    // a finger that lifts is gone; a mouse button that lifts is not
    const onUp = (e) => {
      if (e.pointerType !== 'mouse') onLeave()
    }

    resize()
    const resized = new ResizeObserver(resize)
    resized.observe(canvas)
    still.addEventListener('change', start)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onLeave)
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      resized.disconnect()
      still.removeEventListener('change', start)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onLeave)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 size-full bg-black" />
}
