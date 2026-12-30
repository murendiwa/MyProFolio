import { site } from '../data/site'
import { Container } from './ui'

export default function Footer() {
  return (
    <footer className="bg-ink pb-10 text-white/75">
      <Container className="flex flex-wrap justify-between gap-x-8 gap-y-2 text-[15px]">
        <span>
          © 2026 {site.name} {site.surname}
        </span>
        <span>Code. Music. Life.</span>
      </Container>
    </footer>
  )
}
