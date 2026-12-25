/**
 * How a finished element looks while it is only partly built.
 *
 * Each reveal is one number, p, from 0 (unbuilt) to 1 (done). Styles are worked out
 * from p alone and removed at 1, so the page can be built, unbuilt or restored at any
 * moment. Only clip-path, opacity and filter are used on the element itself: none of
 * them moves its box, which the cursors are measuring.
 */
export type RevealKind = 'wipe-x' | 'wipe' | 'type' | 'develop' | 'power' | 'rise' | 'pour' | 'stick' | 'bars' | 'colour' | 'fade'

export interface Reveal {
  el: HTMLElement
  kind: RevealKind
  p: number
  /** every character, for 'type' */
  chars: { node: Text; offset: number }[]
  /** p when last written to the page */
  painted: number
}

export interface Edge {
  x: number
  top: number
  bottom: number
}

type Styles = [HTMLElement, Partial<Record<'clipPath' | 'opacity' | 'filter' | 'transform', string>>][]

const clamp = (n: number) => Math.min(1, Math.max(0, n))

export function createReveal(el: HTMLElement, kind: RevealKind): Reveal {
  const chars: Reveal['chars'] = []
  if (kind === 'type') {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
    for (let node = walker.nextNode() as Text | null; node; node = walker.nextNode() as Text | null) {
      for (let offset = 0; offset < node.length; offset++) chars.push({ node, offset })
    }
  }
  return { el, kind, p: 0, chars, painted: -1 }
}

const range = typeof document === 'undefined' ? null : document.createRange()

/** Where the text insertion point is, on screen. Real letter positions, so it survives wrapping. */
export function typedEdge({ el, p, chars }: Reveal): Edge {
  const typed = Math.round(p * chars.length)
  for (let i = Math.max(0, typed - 1); i >= 0 && range && chars.length; i--) {
    const { node, offset } = chars[i]
    if (offset >= node.length) continue
    range.setStart(node, offset)
    range.setEnd(node, offset + 1)
    const box = range.getBoundingClientRect()
    // a space swallowed by a line break has no box; use the letter before it
    if (box.height === 0) continue
    // Tightly set headings have letters taller than their lines: keep to this line only.
    const line = parseFloat(getComputedStyle(node.parentElement ?? el).lineHeight) || box.height
    const middle = (box.top + box.bottom) / 2
    const half = Math.min(box.height / 2 + 4, line / 2)
    return { x: typed === 0 ? box.left : box.right, top: middle - half, bottom: middle + half }
  }
  const box = el.getBoundingClientRect()
  return { x: box.left, top: box.top, bottom: box.bottom }
}

/** Measures; does not write. */
export function stylesFor(reveal: Reveal): Styles {
  const { el, kind, p } = reveal
  const done = p >= 1
  const left = `${((1 - p) * 100).toFixed(2)}%`
  switch (kind) {
    case 'wipe-x':
      return [[el, { clipPath: done ? '' : `inset(-10px ${left} -10px -10px)` }]]
    case 'wipe':
      return [[el, { clipPath: done ? '' : `inset(0 ${left} ${left} 0)` }]]
    case 'type': {
      if (done) return [[el, { clipPath: '' }]]
      if (p <= 0) return [[el, { clipPath: 'inset(0 100% 0 0)' }]]
      const box = el.getBoundingClientRect()
      const edge = typedEdge(reveal)
      const [x, top, bottom] = [edge.x - box.left, edge.top - box.top, edge.bottom - box.top].map((n) => `${n.toFixed(1)}px`)
      // every finished line in full, then the current line up to the insertion point
      return [[el, { clipPath: `polygon(-20px -40px, 110% -40px, 110% ${top}, ${x} ${top}, ${x} ${bottom}, -20px ${bottom})` }]]
    }
    case 'develop':
      return [[el, { clipPath: done ? '' : `inset(0 0 ${left} 0)`, filter: done ? '' : `grayscale(${(1 - p ** 3).toFixed(3)})` }]]
    case 'power': {
      // an old message board warming up: a flicker, then on
      const glow = p < 0.25 ? p * 2.4 : p < 0.4 ? 0.15 : p < 0.55 ? 0.8 : p < 0.65 ? 0.35 : clamp(0.35 + (p - 0.65) * 2)
      return [[el, { opacity: done ? '' : glow.toFixed(3) }]]
    }
    case 'rise': {
      const items = Array.from(el.children) as HTMLElement[]
      return items.map((item, i) => {
        const step = 0.5 / Math.max(1, items.length - 1)
        const q = clamp((p - i * step) / 0.5)
        return [item, { opacity: done ? '' : q.toFixed(3), transform: done ? '' : `translateY(${((1 - q) * 14).toFixed(1)}px)` }]
      })
    }
    case 'pour': // the road, laid from the top down
      return [[el, { clipPath: done ? '' : `inset(0 -20px ${left} -20px)` }]]
    case 'stick': // a sticker pressed onto the page
      return [[el, { opacity: done ? '' : clamp(p * 3).toFixed(3), transform: done ? '' : `scale(${(1.5 - 0.5 * p).toFixed(3)})` }]]
    case 'bars': {
      const segments = Array.from(el.children) as HTMLElement[]
      return segments.map((segment, i) => [segment, { opacity: done ? '' : (0.15 + 0.85 * clamp(p * segments.length - i)).toFixed(3) }])
    }
    case 'colour':
      return [[el, { filter: done ? '' : `grayscale(${(1 - p).toFixed(3)})` }]]
    case 'fade':
      return [[el, { opacity: done ? '' : p.toFixed(3) }]]
  }
}

export function restore(reveal: Reveal) {
  for (const [el, styles] of stylesFor({ ...reveal, p: 1 })) Object.assign(el.style, styles)
}
