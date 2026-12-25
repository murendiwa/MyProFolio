import restSign from '../assets/sign-sleeping-green.webp'
import { Container } from './ui'

// A roadside billboard between Skills and Contact. The card uses the image's own
// green, so the picture runs into it without a visible edge.
export default function RestStop() {
  return (
    <aside aria-label="Rest stop" className="py-8">
      <Container>
        <div data-build="rest-card" className="grid items-center overflow-hidden rounded-xl border-4 border-ink bg-[#23da66] text-ink sm:grid-cols-[1fr_320px] lg:grid-cols-[1fr_400px]">
          <div className="p-6 pb-0 sm:p-10">
            <p className="mb-2 font-mono text-xs tracking-[0.18em] uppercase">Rest stop</p>
            <p data-build="rest-text" className="font-display text-[clamp(40px,6vw,72px)] leading-[0.92] font-extrabold uppercase">
              Wake up, code, sleep, repeat
            </p>
          </div>
          <img
            src={restSign}
            alt="Green road sign of a stick figure asleep on its edge"
            width="736"
            height="736"
            loading="lazy"
            className="w-full"
          />
        </div>
      </Container>
    </aside>
  )
}
