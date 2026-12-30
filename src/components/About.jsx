import { journey } from '../data/journey'
import { site } from '../data/site'
import { Band, Title } from './ui'

export default function About() {
  return (
    <Band id="about">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <Title>I come from a place where you figure things out.</Title>
        <div className="max-w-[60ch] space-y-5 text-lg text-ink-soft lg:pt-2">
          <p>
            I'm {site.name}, from Louis Trichardt in Limpopo. Growing up there meant finding my own way and making do
            with what I had. That habit never left me.
          </p>
          <p>
            I'm also a big music lover. Late-night listening sessions hit different: good beats in my ears and a mind
            that always wants to build something.
          </p>
          <p>
            Somewhere between the beats and the books, code became the way I build. Today I'm a second-year Software
            Development student in Pretoria, learning databases, systems design and security by making real things.
          </p>
        </div>
      </div>

      <ul className="mt-16 grid gap-10 sm:mt-24 md:grid-cols-3">
        {site.points.map((point) => (
          <li key={point.title}>
            <h3 className="text-2xl leading-tight font-bold">{point.title}</h3>
            <p className="mt-2 text-ink-soft">{point.text}</p>
          </li>
        ))}
      </ul>

      <div className="mt-16 rounded-[36px] bg-petal p-7 sm:mt-24 sm:p-12">
        <h3 className="text-3xl leading-tight font-bold tracking-[-0.01em]">How I got here</h3>
        {/* one line through every stop: across on wide screens, down on phones */}
        <ol className="mt-9 grid gap-9 lg:grid-cols-4 lg:gap-0">
          {journey.map((step, i) => (
            <li
              key={step.title}
              className={`relative pl-9 lg:pt-9 lg:pr-7 lg:pl-0 ${
                i < journey.length - 1
                  ? 'before:absolute before:top-3 before:-bottom-12 before:left-[7px] before:w-0.5 before:bg-bloom lg:before:inset-x-0 lg:before:top-[7px] lg:before:bottom-auto lg:before:h-0.5 lg:before:w-auto'
                  : ''
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute top-1.5 left-0 size-4 rounded-full lg:top-0 ${step.current ? 'bg-leaf ring-4 ring-ink' : 'bg-ink'}`}
              />
              <h4 className="font-display text-xl leading-tight font-bold">{step.title}</h4>
              <p className="mt-2 text-[16px] leading-normal text-ink-soft">{step.text}</p>
              {step.current && <p className="mt-2 font-semibold">I am here now.</p>}
            </li>
          ))}
        </ol>
      </div>
    </Band>
  )
}
