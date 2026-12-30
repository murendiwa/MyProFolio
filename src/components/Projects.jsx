import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/projects'
import { site } from '../data/site'
import { GitHubIcon } from './icons'
import { GlassLink } from './kokonutui/glass'
import { Band, Title } from './ui'

const featured = projects.find((p) => p.featured)
const pictured = projects.filter((p) => !p.featured && p.image)
const rest = projects.filter((p) => !p.featured && !p.image)

const Tags = ({ tags, className = '' }) => <p className={`text-[15px] font-medium ${className}`}>{tags.join(', ')}</p>

function Links({ project, className }) {
  if (!project.demo && !project.github) return null
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {project.demo && (
        <GlassLink href={project.demo} icon={ArrowUpRight} className={className} aria-label={`${project.title}, live site`}>
          Live site
        </GlassLink>
      )}
      {project.github && (
        <GlassLink href={project.github} icon={GitHubIcon} className={className} aria-label={`${project.title}, code on GitHub`}>
          Code
        </GlassLink>
      )}
    </div>
  )
}

// What the RaceDay API answers when the same runner tries to enrol, taken from EnrolmentsController.cs
const answers = [
  { who: 'Not logged in', code: 401, says: 'You must be logged in.' },
  { who: 'Logged in as an organiser', code: 403, says: 'You do not have permission to do this.' },
  { who: 'Already on the list', code: 409, says: 'You are already enrolled in this category.' },
  { who: 'A runner with a free place', code: 201, says: 'Sends back the new enrolment.' },
]

function Answers() {
  return (
    <div className="min-w-0 rounded-[28px] bg-white/8 p-5 sm:p-7">
      <p className="font-mono text-sm wrap-anywhere text-leaf">POST /api/categories/3/enrolments</p>
      <ul className="mt-4">
        {answers.map((a) => (
          <li key={a.code} className="flex items-baseline gap-5 border-t border-white/15 py-3.5 last:pb-0">
            <span className={`font-display text-3xl leading-none font-bold tabular-nums ${a.code < 300 ? 'text-leaf' : 'text-bloom'}`}>{a.code}</span>
            <span className="leading-snug">
              {a.who}
              <span className="block text-[15px] text-white/75">{a.says}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Projects() {
  return (
    <Band id="projects" className="pt-0 sm:pt-0">
      <Title>Things I have built</Title>

      {featured && (
        <article className="mt-10 grid gap-10 rounded-[36px] bg-ink p-7 text-white sm:p-12 lg:grid-cols-2 lg:gap-14">
          <div>
            <h3 className="text-[clamp(32px,4vw,48px)] leading-none font-bold tracking-[-0.02em]">{featured.title}</h3>
            <p className="mt-5 max-w-[56ch] text-lg text-white/85">{featured.description}</p>
            <Tags tags={featured.tags} className="mt-4 text-bloom" />
            <Links project={featured} className="dark" />
          </div>
          <Answers />
        </article>
      )}

      <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2">
        {pictured.map((p) => (
          <article key={p.title}>
            <img src={p.image} alt={`${p.title}, home page`} width="1280" height="720" loading="lazy" className="aspect-video h-auto w-full rounded-[28px] object-cover object-top" />
            <h3 className="mt-6 text-3xl leading-tight font-bold">{p.title}</h3>
            <p className="mt-2 max-w-[56ch] text-ink-soft">{p.description}</p>
            <Tags tags={p.tags} className="mt-3" />
            <Links project={p} />
          </article>
        ))}
      </div>

      <div className="mt-16">
        {rest.map((p) => (
          <article key={p.title} className="grid gap-x-10 gap-y-2 border-t-2 border-petal py-8 md:grid-cols-[1fr_1.7fr_auto]">
            <div>
              <h3 className="text-2xl leading-tight font-bold">{p.title}</h3>
              <p className="text-[15px] text-ink-soft">
                {p.context}. {p.status}.
              </p>
            </div>
            <div>
              <p className="max-w-[60ch] text-ink-soft">{p.description}</p>
              <Tags tags={p.tags} className="mt-2" />
            </div>
            <div className="md:w-28 [&>div]:mt-2 md:[&>div]:mt-0">
              <Links project={p} />
            </div>
          </article>
        ))}
      </div>

      <GlassLink href={site.contact.github} icon={GitHubIcon} className="mt-4">
        More on GitHub
      </GlassLink>
    </Band>
  )
}
