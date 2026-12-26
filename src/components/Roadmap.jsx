import { useRef } from 'react'
import goodLuckSign from '../assets/sign-good-luck.webp'
import { roadmap } from '../data/roadmap'
import { STOP_AT, useRoad } from '../hooks/useRoad'
import { CarArt, Landmark, obstacles, roadside } from './roadArt'
import { Plate } from './ui'

// The roadmap is a winding road. Each step owns one stretch of it, swinging from one side
// of the rail to the other, and the stretches join end to end. The car follows the scroll
// as far as today; the road after that is still gravel.

const LEFT = 26 // x of the road at left-hand stops, in % of the rail width
const RIGHT = 74 // x of the road at right-hand stops
const jointX = (i) => (i % 2 === 0 ? LEFT : RIGHT)

const lastStep = roadmap.length - 1
const today = Math.max(0, roadmap.findIndex((step) => step.current))
const stretches = roadmap.map((_, i) => ({ xa: jointX(i), xb: i === lastStep ? jointX(i) : jointX(i + 1) }))

// Where along its stretch each obstacle sits (0 = start, 1 = end)
const obstacleAt = [0.56, 0.5, 0.6, 0.5, 0.56]

function OnRoad({ t, side, turns, className, children }) {
  return (
    <svg
      viewBox="0 0 80 80"
      data-t={t}
      data-side={side}
      data-turns={turns || undefined}
      className={`absolute top-0 left-0 ${className}`}
    >
      {children}
    </svg>
  )
}

const RoadSvg = ({ fades, style, children }) => (
  <svg
    viewBox="0 0 100 100"
    preserveAspectRatio="none"
    style={style}
    className={`absolute inset-x-0 -top-px h-[calc(100%+2px)] w-full overflow-visible ${
      fades ? 'mask-[linear-gradient(to_bottom,black_45%,transparent)]' : ''
    }`}
  >
    {children}
  </svg>
)

function Stretch({ i }) {
  const { xa, xb } = stretches[i]
  const last = i === lastStep
  const obstacle = last ? null : obstacles[roadmap[i].obstacle]
  const d = last ? `M${xa} 0L${xa} 100` : `M${xa} 0C${xa} 50 ${xb} 50 ${xb} 100`
  const line = { d, fill: 'none', vectorEffect: 'non-scaling-stroke' }

  return (
    <div data-build="step-road" data-rail className="relative lg:col-start-2 lg:row-start-1" aria-hidden="true">
      <RoadSvg fades={last}>
        <path {...line} className="stroke-[#b7a67a] stroke-[calc(var(--road)*1.24)]" />
        <path {...line} className="stroke-[#d9cba4] stroke-(length:--road)" />
        <path {...line} className="stroke-[#8a7a52] stroke-[calc(var(--road)*0.07)] [stroke-dasharray:3_9]" />
      </RoadSvg>
      {i <= today && (
        // at today's stop the tar runs out just past the crossing
        <RoadSvg style={i === today ? { clipPath: `inset(0 -60px calc(100% - ${STOP_AT * 2.4}px))` } : undefined}>
          <path {...line} className="stroke-asphalt stroke-(length:--road)" />
          <path {...line} className="stroke-marker stroke-[calc(var(--road)*0.86)]" />
          <path {...line} className="stroke-asphalt stroke-[calc(var(--road)*0.78)]" />
          <path {...line} className="stroke-paper stroke-[calc(var(--road)*0.05)] [stroke-dasharray:9_9] lg:[stroke-dasharray:18_16]" />
        </RoadSvg>
      )}

      {/* a zebra crossing marks the stop */}
      <span
        className="zebra absolute h-3 w-[calc(var(--road)*0.74)] -translate-1/2 lg:h-5"
        style={{ left: `${xa}%`, top: STOP_AT }}
      />

      {!last && (
        <OnRoad t={0.8} side={i % 2 ? 1.75 : -1.75} className="sticker hidden w-14 overflow-visible [--cut:1.5px] lg:block">
          {i < 2 ? roadside.aloe : roadside.lamp}
        </OnRoad>
      )}
      {obstacle && (
        <OnRoad t={obstacleAt[i % obstacleAt.length]} side={obstacle.side} turns={obstacle.turns} className={obstacle.size}>
          {obstacle.art}
        </OnRoad>
      )}
    </div>
  )
}

function Stop({ step, i }) {
  const last = i === lastStep
  const onLeft = i % 2 === 0
  const place = onLeft ? 'lg:col-start-1' : 'lg:col-start-3'
  const opposite = onLeft ? 'lg:col-start-3' : 'lg:col-start-1'

  return (
    <li className="grid grid-cols-[84px_1fr] grid-rows-[auto_1fr] gap-x-3 lg:min-h-80 lg:grid-cols-[1fr_300px_1fr] lg:grid-rows-1 lg:gap-x-6">
      <div className="row-span-2 grid lg:contents">
        <Stretch i={i} />
      </div>

      <div className={`mb-4 lg:row-start-1 lg:mb-14 ${place}`}>
        <div
          data-build="step-text"
          className={`relative rounded-xl border-4 border-ink p-4 sm:p-5 ${step.current ? 'bg-[#fff3c9]' : 'bg-paper'}`}
        >
          {/* the arm that holds the board out to the road */}
          <span
            className={`absolute hidden h-1.5 w-14 bg-paper lg:block ${onLeft ? 'left-full' : 'right-full'}`}
            style={{ top: STOP_AT - 7 }}
            aria-hidden="true"
          />
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="bg-ink px-2 py-0.5 font-mono text-[11px] tracking-[0.16em] text-paper uppercase">{step.stage}</span>
            {step.current && (
              <span className="border-2 border-ink bg-marker px-2 py-px font-display text-base leading-tight font-extrabold tracking-wider text-ink uppercase">
                You are here
              </span>
            )}
          </div>
          <h4 className="font-display text-[28px] leading-none font-bold tracking-wide uppercase sm:text-4xl">{step.title}</h4>
          <p className="mt-2 text-ink-soft">{step.text}</p>
          {step.tags && (
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {step.tags.map((t) => (
                <Plate key={t}>{t}</Plate>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className={`col-start-2 mb-10 lg:row-start-1 lg:mb-0 lg:flex ${opposite} ${onLeft ? 'lg:justify-start' : 'lg:justify-end'}`}>
        {/* the road ahead is unknown, so it ends on a sign */}
        {last ? (
          <img
            data-build="road-sign"
            src={goodLuckSign}
            alt="Road sign with tangled arrows that reads Good luck"
            width="630"
            height="740"
            loading="lazy"
            className="w-32 rotate-3 self-start sm:w-44"
          />
        ) : (
          <div data-build="step-landmark" className="w-44 self-start sm:w-56 lg:w-full lg:max-w-80">
            <Landmark kind={step.landmark} className="sticker block w-full overflow-visible" />
          </div>
        )}
      </div>
    </li>
  )
}

// Education journey, from where it started to where it's going.
export default function Roadmap() {
  const list = useRef(null)
  const car = useRef(null)
  useRoad(list, car, stretches, today)

  return (
    <div className="mt-24">
      <div data-build="road-heading" className="mb-10 w-fit text-paper">
        <p className="mb-1 font-mono text-xs tracking-[0.18em] text-paper/75 uppercase">The road so far</p>
        <h3 className="font-display text-[clamp(32px,5vw,56px)] leading-none font-bold uppercase">From high school to college</h3>
      </div>

      <ol ref={list} className="relative [--road:36px] lg:[--road:76px]">
        {roadmap.map((step, i) => (
          <Stop key={step.stage} step={step} i={i} />
        ))}
        <li ref={car} aria-hidden="true" className="road-car absolute top-0 left-0 w-3.5 list-none lg:w-7">
          <CarArt />
        </li>
      </ol>
    </div>
  )
}
