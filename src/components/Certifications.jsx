import { certifications } from '../data/certifications'
import { Container, Plate, SectionTitle } from './ui'

const Seal = ({ className = '' }) => (
  <svg viewBox="0 0 64 84" className={className} aria-hidden="true">
    <path d="M18 46L10 80L24 72L32 82L40 72L54 80L46 46Z" fill="var(--color-sign)" stroke="var(--color-ink)" strokeWidth="3" strokeLinejoin="round" />
    <path
      d="M32 3l7 5l9-1l3 8l8 4l-1 9l4 8l-6 7l-1 9l-9 2l-6 6l-8-3l-8 3l-6-6l-9-2l-1-9l-6-7l4-8l-1-9l8-4l3-8l9 1z"
      fill="var(--color-marker)"
      stroke="var(--color-ink)"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path d="M22 31l7 7l13-14" fill="none" stroke="var(--color-ink)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const button = 'rounded-md border-2 border-ink px-4 py-1.5 font-display text-lg font-bold tracking-wider uppercase'

function Certificate({ certificate }) {
  const { title, issuer, date, file, link, skills } = certificate
  return (
    <li data-build="cert-card" className="flex flex-col rounded-xl border-4 border-ink bg-paper p-5">
      <div className="flex items-start gap-4">
        <Seal className="w-12 shrink-0" />
        <div className="min-w-0">
          <h3 className="font-display text-3xl leading-none font-extrabold tracking-wide uppercase">{title}</h3>
          <p className="mt-2 text-ink-soft">
            {issuer}
            {date && `, ${date}`}
          </p>
        </div>
      </div>
      {skills?.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {skills.map((s) => (
            <Plate key={s}>{s}</Plate>
          ))}
        </ul>
      )}
      {(file || link) && (
        <div className="mt-auto flex flex-wrap gap-3 pt-5">
          {file && (
            <a href={import.meta.env.BASE_URL + file} target="_blank" rel="noreferrer" className={`${button} bg-marker hover:bg-ink hover:text-marker`}>
              View certificate
            </a>
          )}
          {link && (
            <a href={link} target="_blank" rel="noreferrer" className={`${button} hover:bg-ink hover:text-paper`}>
              Verify
            </a>
          )}
        </div>
      )}
    </li>
  )
}

export default function Certifications() {
  return (
    <section id="certifications" className="py-16 sm:py-24">
      <Container>
        <SectionTitle kicker="Licensed to build" title="Certifications" />
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c) => (
            <Certificate key={`${c.title}-${c.issuer}`} certificate={c} />
          ))}
          {certifications.length === 0 && (
            <li
              data-build="cert-card"
              className="sheet flex items-center gap-5 border-3 border-dashed border-ink/60 p-6 md:col-span-2 lg:col-span-3 sm:p-8"
            >
              <Seal className="w-14 shrink-0 opacity-50 grayscale" />
              <div>
                <p className="font-display text-3xl leading-none font-bold tracking-wide uppercase">This spot is reserved</p>
                <p className="mt-2 text-ink-soft">My first certificate goes here as soon as I earn it.</p>
              </div>
            </li>
          )}
        </ul>
      </Container>
    </section>
  )
}
