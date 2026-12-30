import { useEffect } from 'react'
import About from './components/About'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import { CvProvider } from './components/CvProvider'
import Footer from './components/Footer'
import Hero from './components/Hero'
import FlowField from './components/kokonutui/flow-field'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Resume from './components/Resume'
import Skills from './components/Skills'
import Writing from './components/Writing'

export default function App() {
  // The sections do not exist yet when the browser looks for the #section in a direct link
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <CvProvider>
      {/* the wind. It shows wherever a band has no colour of its own */}
      <div aria-hidden="true" className="fixed inset-0 -z-10 bg-bloom">
        <FlowField className="text-white" density={1.4} />
      </div>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Writing />
        <Certifications />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </CvProvider>
  )
}
