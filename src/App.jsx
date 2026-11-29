import CursorCoords from './components/effects/CursorCoords'
import CursorEffects from './components/effects/CursorEffects'
import BackToTop from './components/layout/BackToTop'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import ScrollIndicator from './components/layout/ScrollIndicator'
import Contact from './features/contact/Contact'
import Experience from './features/experience/Experience'
import Hero from './features/hero/Hero'
import Projects from './features/projects/Projects'
import Skills from './features/skills/Skills'

function App() {
  return (
    <main>
      <CursorEffects />
      <CursorCoords />
      <ScrollIndicator />
      <BackToTop />
      <Navbar />
      <Hero />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </main>
  )
}

export default App
