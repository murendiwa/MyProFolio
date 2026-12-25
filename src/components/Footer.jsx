import { site } from '../data/site'
import { requestReplay } from '../experience/replay'
import { Container } from './ui'

export default function Footer() {
  return (
    <footer className="mt-8 bg-asphalt py-8 text-paper">
      <div className="lane-dashes-h mb-6 h-0.5" aria-hidden="true" />
      <Container className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] tracking-[0.16em] uppercase">
        <span>© 2026 {site.name}. All rights reserved.</span>
        {/* the build is all motion, so it is not offered to people who asked for less */}
        <button
          type="button"
          onClick={requestReplay}
          className="cursor-pointer uppercase tracking-[0.16em] underline underline-offset-4 hover:text-marker motion-reduce:hidden"
        >
          Replay build
        </button>
        <span className="text-marker">Welcome to {site.city.replace(', ZA', '')}</span>
      </Container>
    </footer>
  )
}
