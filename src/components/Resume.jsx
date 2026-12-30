import { Download, ExternalLink } from 'lucide-react'
import page from '../assets/cv-page.webp'
import { resume } from '../data/site'
import { cvHref, SlideToCv } from './CvProvider'
import { GlassLink } from './kokonutui/glass'
import { Band, Title } from './ui'

export default function Resume() {
  return (
    <Band id="resume" tone="sky" className="overflow-clip">
      <div className="grid items-center gap-12 md:grid-cols-[1.2fr_1fr]">
        <div>
          <Title>All of this on one page</Title>
          <p className="mt-5 max-w-[42ch] text-lg">Read my CV here, or take a copy with you.</p>
          <div className="mt-8 max-w-105">
            <SlideToCv className="[&>div]:max-w-none" />
            <div className="mt-3 flex flex-wrap gap-3">
              <GlassLink href={cvHref} download={resume.file} icon={Download} refract>
                Download PDF
              </GlassLink>
              <GlassLink href={cvHref} target="_blank" rel="noreferrer" icon={ExternalLink} refract>
                Open in a new tab
              </GlassLink>
            </div>
          </div>
        </div>
        {/* the page itself, caught by the wind */}
        <img
          src={page}
          alt=""
          width="900"
          height="1273"
          loading="lazy"
          className="mx-auto h-auto w-full max-w-90 rotate-5 rounded-xl shadow-[0_30px_60px_-20px_rgb(23_18_58/0.5)] md:-my-10"
        />
      </div>
    </Band>
  )
}
