import { ArrowUpRight, FileText } from 'lucide-react'
import { certifications } from '../data/certifications'
import { GlassLink } from './kokonutui/glass'
import { Band, Title } from './ui'

// Stays off the page until there is a certificate to show.
export default function Certifications() {
  if (certifications.length === 0) return null

  return (
    <Band id="certifications" tone="petal">
      <Title>Certificates</Title>
      <ul className="mt-10 grid gap-10 md:grid-cols-2">
        {certifications.map(({ title, issuer, date, file, link, skills }) => (
          <li key={`${title}-${issuer}`}>
            <h3 className="text-2xl leading-tight font-bold">{title}</h3>
            <p className="mt-1 text-ink-soft">
              {issuer}
              {date && `, ${date}`}
            </p>
            {skills?.length > 0 && <p className="mt-2 text-[15px] font-medium">{skills.join(', ')}</p>}
            <div className="mt-4 flex flex-wrap gap-3">
              {file && (
                <GlassLink href={import.meta.env.BASE_URL + file} icon={FileText}>
                  View certificate
                </GlassLink>
              )}
              {link && (
                <GlassLink href={link} icon={ArrowUpRight}>
                  Verify
                </GlassLink>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Band>
  )
}
