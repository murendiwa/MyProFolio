import { ArrowRight } from 'lucide-react'
import profile from '../assets/profile.webp'
import { site } from '../data/site'
import { useRotate } from '../hooks/useRotate'
import { SlideToCv } from './CvProvider'
import { GlassLink } from './kokonutui/glass'
import { Container, Shield, Sign } from './ui'

export default function Hero() {
  const [message, index] = useRotate(site.typing)

  return (
    <section id="home" className="pt-4 pb-6">
      <Container>
        <div className="grid items-stretch gap-6 lg:grid-cols-[1fr_340px]">
          <Sign data-build="hero-panel" className="p-6 max-[359px]:p-4 sm:p-9">
            <div data-build="hero-route" className="mb-5 flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.16em] uppercase">
              <Shield>N1</Shield>
              <span>Limpopo → {site.city.replace(', ZA', '')}</span>
            </div>

            <h1 data-build="hero-title" className="font-display text-[clamp(58px,10vw,116px)] leading-[0.86] font-extrabold tracking-[0.005em] uppercase">
              {site.name} <span className="block">{site.surname}</span>
            </h1>

            <div data-build="hero-subtitle" className="mt-5 mb-7 max-w-[54ch]">
              <p className="font-display text-2xl leading-tight font-semibold tracking-wide text-marker uppercase sm:text-3xl">
                {site.title}
              </p>
              <p className="mt-3 text-xl leading-snug font-semibold">{site.pitch.what}</p>
              <p className="mt-1.5 text-lg leading-snug text-paper/90">{site.pitch.who}</p>
            </div>

            <div data-build="hero-actions" className="flex flex-wrap items-center gap-3">
              <SlideToCv className="w-full sm:w-80" />
              <GlassLink href="#projects" icon={ArrowRight} className="dark h-14 rounded-[28px] max-sm:w-full">
                See my work
              </GlassLink>
            </div>

            {/* variable message sign, the amber boards above the freeway */}
            <div data-build="hero-board" className="mt-6 rounded-md border-2 border-paper/90 bg-asphalt px-4 py-2.5" role="status" aria-live="off">
              <p
                key={index}
                className="flex min-h-12 items-center font-mono text-base tracking-[0.1em] text-marker uppercase sm:min-h-6"
                style={{ animation: 'vms-in 0.5s ease-out' }}
              >
                {message}
              </p>
            </div>
          </Sign>

          <figure data-build="hero-portrait" className="flex flex-col overflow-hidden rounded-xl border-4 border-ink bg-paper">
            <img
              src={profile}
              alt={`${site.name} ${site.surname} smiling and giving a thumbs up`}
              width="1200"
              height="1600"
              fetchPriority="high"
              className="min-h-80 w-full flex-1 object-cover object-[30%_20%]"
            />
            <figcaption className="grid grid-cols-[1fr_1.4fr] border-t-4 border-ink bg-asphalt text-paper">
              {[
                ['Based in', 'Pretoria'],
                ['Open to', 'Internships'],
              ].map(([label, value], i) => (
                <div key={label} className={`px-3 py-2 ${i ? 'border-l-2 border-paper/25' : ''}`}>
                  <p className="font-mono text-[10px] tracking-[0.16em] text-paper/70 uppercase">{label}</p>
                  <p className={`font-display text-xl font-bold tracking-wide uppercase ${i ? 'text-marker' : ''}`}>{value}</p>
                </div>
              ))}
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  )
}
