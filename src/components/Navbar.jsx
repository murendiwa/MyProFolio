import { Code, Download, FileText, FolderGit2, Mail, Menu, MessageCircle, PenLine, User, Wrench } from 'lucide-react'
import { nav, resume, site } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { cvHref } from './CvProvider'
import { GitHubIcon, LinkedInIcon } from './icons'
import { GlassLink, GlassNav } from './kokonutui/glass'
import LiquidGlassButton from './kokonutui/liquid-glass-button'
import { Container } from './ui'

// 'home' and 'contact' have no link in the bar, but tracking them clears the highlight there
const ids = ['home', ...nav.map((l) => l.id), 'contact']
const { email, github, linkedin } = site.contact

const icons = { about: User, projects: FolderGit2, skills: Wrench, writing: PenLine, resume: FileText }

const contactActions = [
  { id: 'email', label: 'Email me', icon: Mail, href: `mailto:${email}` },
  { id: 'linkedin', label: 'LinkedIn', icon: LinkedInIcon, href: linkedin },
  { id: 'github', label: 'GitHub', icon: GitHubIcon, href: github },
  { id: 'cv', label: 'Download CV', icon: Download, href: cvHref, download: resume.file, done: 'Saved' },
]

const menuActions = [
  ...nav.map((l) => ({ id: l.id, label: l.label, icon: icons[l.id] ?? Code, href: `#${l.id}` })),
  { id: 'contact', label: 'Contact', icon: MessageCircle, href: '#contact' },
]

export default function Navbar() {
  const active = useActiveSection(ids)

  return (
    <header className="pointer-events-none fixed inset-x-0 top-[env(safe-area-inset-top,0px)] z-50 py-3">
      <Container>
        <nav className="flex items-center justify-between gap-3 *:pointer-events-auto" aria-label="Main">
          <GlassLink href="#home" refract aria-label={`${site.logo}, top of page`} className="text-xl font-extrabold">
            {site.logo}
          </GlassLink>
          <div className="flex items-center gap-3">
            <GlassNav links={nav} active={active} className="hidden md:block" />
            <LiquidGlassButton label="Contact" icon={MessageCircle} actions={contactActions} align="end" menuWidth={220} className="max-md:hidden" />
            <LiquidGlassButton label="Menu" icon={Menu} actions={menuActions} align="end" menuWidth={220} className="md:hidden" />
          </div>
        </nav>
      </Container>
    </header>
  )
}
