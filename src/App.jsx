import About from './components/About'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Resume from './components/Resume'
import RoadRail from './components/RoadRail'
import Skills from './components/Skills'
import Stardust from './components/Stardust'
import ExperienceGate from './experience/ExperienceGate'

export default function App() {
  return (
    <>
      <ExperienceGate />
      <Stardust />
      <RoadRail />
      <div className="lg:pl-5">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Certifications />
          <Resume />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
