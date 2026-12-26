import { lazy, Suspense, useState } from 'react'
import { resume } from '../data/site'
import { Container, SectionTitle } from './ui'

// The PDF reader is large, so it is only fetched when somebody opens the resume.
const ResumeViewer = lazy(() => import('./ResumeViewer'))

const href = import.meta.env.BASE_URL + resume.file

const button =
  'inline-flex cursor-pointer items-center gap-2.5 rounded-md border-2 border-ink px-5 py-2.5 font-display text-xl font-bold tracking-wider uppercase'

const icon = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round', className: 'size-5', 'aria-hidden': true }

export default function Resume() {
  const [open, setOpen] = useState(false)

  return (
    <section id="resume" className="py-16 sm:py-24">
      <Container>
        <SectionTitle kicker="Papers, please" title="Resume" />

        <div
          data-build="resume-panel"
          className="grid items-center gap-x-10 overflow-hidden rounded-xl border-4 border-ink bg-marker p-6 sm:p-10 md:grid-cols-[1fr_260px]"
        >
          <div>
            <p data-build="resume-text" className="max-w-[18ch] font-display text-[clamp(34px,5vw,60px)] leading-[0.95] font-extrabold uppercase">
              The whole journey on paper
            </p>
            <div data-build="resume-actions" className="mt-7 flex flex-wrap gap-3">
              <button type="button" onClick={() => setOpen(true)} className={`${button} bg-ink text-paper hover:bg-paper hover:text-ink`}>
                <svg {...icon}>
                  <path d="M2 12Q12 -1 22 12Q12 25 2 12Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                View resume
              </button>
              <a href={href} download={resume.file} className={`${button} hover:bg-ink hover:text-marker`}>
                <svg {...icon}>
                  <path d="M12 3V15M6 10L12 16L18 10M4 21H20" />
                </svg>
                Download PDF
              </a>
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

      {open && (
        <Suspense fallback={null}>
          <ResumeViewer href={href} fileName={resume.file} onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </section>
  )
}
