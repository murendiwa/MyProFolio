import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import RestStop from './components/RestStop'
import RoadRail from './components/RoadRail'
import Skills from './components/Skills'
import ExperienceGate from './experience/ExperienceGate'

export default function App() {
  return (
    <>
      <ExperienceGate />
      <RoadRail />
      <div className="lg:pl-5">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Projects />
          <Skills />
          <RestStop />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
