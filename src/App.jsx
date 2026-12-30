import { useEffect, useRef } from 'react'
import { useHash } from './hooks/useHash.js'
import { useReveal } from './hooks/useReveal.js'
import Navbar from './components/Navbar.jsx'
import Intro from './sections/Intro.jsx'
import Projects from './sections/Projects.jsx'
import Skills from './sections/Skills.jsx'
import About from './sections/About.jsx'
import Contact from './sections/Contact.jsx'

function Portfolio({ hash }) {
  const mainRef = useRef(null)
  useReveal(mainRef)

  // Al entrar con un enlace directo (por ejemplo, #contacto) baja a esa sección
  useEffect(() => {
    document.getElementById(hash)?.scrollIntoView()
  }, [hash])

  return (
    <>
      <Navbar />
      <main ref={mainRef}>
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>
    </>
  )
}

// Sin hash se ve la portada; con hash, el portfolio. Así funciona el botón "atrás".
export default function App() {
  const hash = useHash()
  return hash ? <Portfolio hash={hash} /> : <Intro />
}
