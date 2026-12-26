/**
 * The road in the opening animation, drawn as a pure function of time (in seconds).
 *
 * We race along a road while the camera climbs to look straight down on it. A yellow dash
 * pulls up in the middle of the screen, floods it, and then shrinks to the line under the
 * word "Welcome". The word itself is real text, animated in welcome.css.
 */
export const FILM_SECONDS = 3.9
/** When the letters start to arrive. welcome.css reads it as --letters-at. */
export const LETTERS_AT = 2.75

const BLACK = '#202427' // asphalt
const YELLOW = '#ffc20e' // marker
const WHITE = '#fbfbf8' // paper

type Box = { x: number; y: number; width: number; height: number }

const clamp = (n: number) => Math.min(1, Math.max(0, n))
const mix = (a: number, b: number, k: number) => a + (b - a) * k
/** 0 before `from`, 1 after `to`, easing in and out between. */
const phase = (t: number, from: number, to: number) => {
  const k = clamp((t - from) / (to - from))
  return k * k * (3 - 2 * k)
}

export function drawRoad(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, line: Box) {
  ctx.clearRect(0, 0, w, h)

  const dash = { width: Math.min(w, h) * 0.034, height: Math.min(w, h) * 0.15 }
  const flood = phase(t, 2.3, 2.7)
  const shrink = phase(t, 3.2, 3.7)

  if (flood < 1) road(ctx, w, h, t, dash)

  // the dash that stops, grows to fill the screen, then becomes the underline
  const arrive = phase(t, 1.55, 2.15)
  if (arrive <= 0) return
  const stopped: Box = {
    x: (w - dash.width) / 2,
    y: mix(h * 1.05, (h - dash.height) / 2, arrive),
    width: dash.width,
    height: dash.height,
  }
  const full: Box = { x: 0, y: 0, width: w, height: h }
  const [a, b, k] = shrink > 0 ? [full, line, shrink] : [stopped, full, flood ** 2]
  ctx.fillStyle = YELLOW
  ctx.fillRect(mix(a.x, b.x, k), mix(a.y, b.y, k), mix(a.width, b.width, k), mix(a.height, b.height, k))
}

function road(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, dash: { width: number; height: number }) {
  ctx.fillStyle = BLACK
  ctx.fillRect(0, 0, w, h)

  // `tilt` is 1 looking along the road and 0 looking straight down
  const tilt = 1 - phase(t, 0.15, 1.75)
  const bend = tilt / (h * 1.2)
  const zoom = mix(1, 2.1, tilt)
  const lane = Math.min(w, h) * 0.35

  /** A point on the road, `side` px from its middle and `ahead` px up from the bottom edge. */
  const at = (side: number, ahead: number): [number, number] => {
    const scale = zoom / (1 + ahead * zoom * bend)
    return [w / 2 + side * scale, h - ahead * scale]
  }
  const strip = (side: number, width: number, from: number, to: number) => {
    const corners = [at(side - width / 2, from), at(side + width / 2, from), at(side + width / 2, to), at(side - width / 2, to)]
    ctx.beginPath()
    for (const [x, y] of corners) ctx.lineTo(x, y)
    ctx.closePath()
    ctx.fill()
  }

  const far = mix(h * 1.1, h * 14, tilt)
  // the tail of the road leaves through the top of the screen
  const tail = phase(t, 1.7, 2.3) * h * 1.15

  if (tail < far) {
    ctx.fillStyle = YELLOW
    for (const side of [-lane, lane]) strip(side, dash.width * 0.55, tail, far)
  }

  ctx.fillStyle = WHITE
  const gap = dash.height * 2
  // fast at first, easing off as the camera comes over the top
  const travelled = h * 1.9 * (t - 0.16 * t * t)
  // white dashes stay ahead of the yellow one
  const behind = t > 1.55 ? mix(-h * 0.05, h * 0.5 + dash.height * 0.5, phase(t, 1.55, 2.15)) + dash.height * 0.6 : -Infinity
  for (let ahead = -(travelled % gap); ahead < far; ahead += gap) {
    if (ahead < Math.max(behind, tail)) continue
    strip(0, dash.width, Math.max(ahead, -h * 0.2), ahead + dash.height)
  }
}
