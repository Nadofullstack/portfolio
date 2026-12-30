import { useState } from 'react'
import { AnimatePresence, MotionConfig, useReducedMotion } from 'motion/react'
import Intro from './components/animations/Intro'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Hero from './sections/Hero/Hero'
import Projects from './sections/Projects/Projects'
import Skills from './sections/Skills/Skills'
import Languages from './sections/Languages/Languages'
import Resume from './sections/Resume/Resume'
import Contact from './sections/Contact/Contact'

function App() {
  // Pas d'intro si le visiteur a demandé à réduire les animations
  const reduceMotion = useReducedMotion()
  const [introDone, setIntroDone] = useState(Boolean(reduceMotion))

  return (
    // reducedMotion="user" : animations coupées si le visiteur l'a demandé dans son système
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {!introDone && <Intro onFinish={() => setIntroDone(true)} />}
      </AnimatePresence>

      <Header ready={introDone} />
      <main>
        <Hero ready={introDone} />
        <Projects />
        <Skills />
        <Languages />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}

export default App
