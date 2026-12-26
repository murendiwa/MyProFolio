import limpopo from '../assets/scene-limpopo.webp'
import pretoria from '../assets/scene-pretoria.webp'
import { useScrollProgress } from '../hooks/useScrollProgress'

// How far down the page the countryside gives way to the city (0 = top, 1 = bottom)
const FADE_FROM = 0.4
const FADE_TO = 0.6

// Two drawings printed on one sheet of crinkled paper that stays put behind the page.
// The skies are see-through, so the paper runs into them. The creases go on last, over
// everything, which is what makes the drawings look printed rather than laid on top.
export default function Backdrop() {
  const progress = useScrollProgress()
  const city = Math.min(1, Math.max(0, (progress - FADE_FROM) / (FADE_TO - FADE_FROM)))

  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden bg-concrete">
      <img
        src={limpopo}
        alt=""
        className="absolute right-0 bottom-0 w-full max-w-none min-w-220"
        style={{ opacity: 0.9 * (1 - city) }}
      />
      <img
        src={pretoria}
        alt=""
        className="absolute bottom-0 left-1/2 w-full max-w-none min-w-260 -translate-x-1/2"
        style={{ opacity: 0.9 * city }}
      />
      <div className="paper-creases absolute inset-0" />
    </div>
  )
}
