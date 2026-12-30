import { Check, Copy } from 'lucide-react'
import { useRef, useState } from 'react'
import { site } from '../data/site'
import { GitHubIcon, LinkedInIcon } from './icons'
import { GlassButton, GlassLink } from './kokonutui/glass'
import { Band, Title } from './ui'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const address = useRef(null)
  const { email, github, linkedin } = site.contact

  // Email links are unreliable in some viewers, so the address is always visible and copyable.
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.getSelection().selectAllChildren(address.current)
    }
  }

  return (
    <Band id="contact" tone="ink">
      <Title>Hiring interns? Let's talk.</Title>
      <p className="mt-5 max-w-[50ch] text-lg text-white/80">Email is the quickest way to reach me, about a role or about something I built.</p>
      <p className="mt-12">
        <a
          ref={address}
          href={`mailto:${email}`}
          className="font-display text-[clamp(19px,5.4vw,64px)] leading-tight font-bold tracking-[-0.02em] text-bloom underline decoration-2 underline-offset-[0.18em] hover:text-leaf"
        >
          {email}
        </a>
      </p>
      <div className="dark mt-10 flex flex-wrap gap-3">
        <GlassButton onClick={copyEmail} icon={copied ? Check : Copy}>
          <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
        </GlassButton>
        <GlassLink href={linkedin} icon={LinkedInIcon}>
          LinkedIn
        </GlassLink>
        <GlassLink href={github} icon={GitHubIcon}>
          GitHub
        </GlassLink>
      </div>
    </Band>
  )
}
