import { Download, ExternalLink } from 'lucide-react'
import { resume } from '../data/site'
import { cvHref, SlideToCv } from './CvProvider'
import { GlassLink } from './kokonutui/glass'
import { Container, SectionTitle } from './ui'

export default function Resume() {
  return (
    <section id="resume" className="py-16 sm:py-24">
      <Container>
        <SectionTitle kicker="Papers, please" title="My CV" />

        <div
          data-build="resume-panel"
          className="grid items-center gap-x-10 overflow-hidden rounded-xl border-4 border-ink bg-marker p-6 sm:p-10 md:grid-cols-[1fr_260px]"
        >
          <div>
            <p data-build="resume-text" className="max-w-[18ch] font-display text-[clamp(34px,5vw,60px)] leading-[0.95] font-extrabold uppercase">
              The whole journey on paper
            </p>
            <div data-build="resume-actions" className="mt-7 flex flex-wrap gap-3">
              <SlideToCv className="w-full sm:w-80" />
              <GlassLink href={cvHref} download={resume.file} icon={Download}>
                Download PDF
              </GlassLink>
              <GlassLink href={cvHref} target="_blank" rel="noreferrer" icon={ExternalLink}>
                Open in a new tab
              </GlassLink>
            </div>
          </div>

          {/* a page lying on the desk, half under the edge */}
          <svg viewBox="0 0 220 210" className="-mb-10 hidden w-full rotate-4 self-end md:block" aria-hidden="true">
            <path d="M10 8H160L210 58V230H10Z" fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth="5" strokeLinejoin="round" />
            <path d="M160 8V58H210Z" fill="var(--color-concrete)" stroke="var(--color-ink)" strokeWidth="5" strokeLinejoin="round" />
            <circle cx="50" cy="52" r="19" fill="var(--color-sign)" />
            <g stroke="var(--color-ink)" strokeLinecap="round">
              <path d="M84 44H138" strokeWidth="11" />
              <path d="M84 64H122" strokeWidth="6" opacity="0.5" />
              <path d="M32 98H92" strokeWidth="9" />
              <path d="M32 118H188M32 134H176M32 150H184" strokeWidth="5" opacity="0.4" />
              <path d="M32 176H104" strokeWidth="9" />
              <path d="M32 196H188" strokeWidth="5" opacity="0.4" />
            </g>
          </svg>
        </div>
      </Container>
    </section>
  )
}
