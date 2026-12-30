import { ArrowDown } from 'lucide-react'
import portrait from '../assets/portrait.webp'
import { site } from '../data/site'
import { SlideToCv } from './CvProvider'
import { GlassLink } from './kokonutui/glass'
import { Container } from './ui'

export default function Hero() {
  return (
    <section id="home" className="flex min-h-svh items-center pt-24 pb-14">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div>
            <h1 className="text-[clamp(52px,8.4vw,116px)] leading-[0.92] font-extrabold tracking-[-0.035em]">
              {site.name} <span className="block">{site.surname}</span>
            </h1>
            <p className="mt-7 max-w-[24ch] font-display text-[clamp(23px,2.6vw,32px)] leading-[1.2] font-semibold">{site.pitch.what}</p>
            <p className="mt-4 max-w-[46ch] text-lg leading-normal">{site.pitch.who}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <SlideToCv className="w-full sm:w-76" />
              <GlassLink href="#projects" icon={ArrowDown} refract className="h-14 rounded-[28px] max-sm:w-full">
                See my work
              </GlassLink>
            </div>
          </div>

          <figure className="max-md:order-first max-md:flex max-md:items-end max-md:gap-4">
            <img
              src={portrait}
              alt={`${site.name} ${site.surname} smiling and giving a thumbs up`}
              width="980"
              height="1060"
              fetchPriority="high"
              className="h-auto w-40 rounded-[28px] md:w-full md:rounded-[48px]"
            />
            <figcaption className="font-display leading-snug font-semibold md:mt-4 md:text-lg">
              {site.title} in Pretoria, open to internships
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  )
}
