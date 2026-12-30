import { useEffect } from 'react'
import About from './components/About'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import { CvProvider } from './components/CvProvider'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Resume from './components/Resume'
import RoadRail from './components/RoadRail'
import Skills from './components/Skills'
import FlowField from './components/kokonutui/flow-field'
import Writing from './components/Writing'
import ExperienceGate from './experience/ExperienceGate'

export default function App() {
  // The sections do not exist yet when the browser looks for the #section in a direct link
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <CvProvider>
      <ExperienceGate />
      {/* the wind behind everything */}
      <div aria-hidden="true" className="fixed inset-0 -z-10 bg-black">
        <FlowField className="text-paper/55" />
      </div>
      <RoadRail />
      <div className="lg:pl-5">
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
      </div>
    </CvProvider>
  )
}
