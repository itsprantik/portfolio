import Nav from './components/Nav'
import Hero from './sections/Hero'
import AboutReveal from './sections/AboutReveal'
import Work from './sections/Work'
import Experiments from './sections/Experiments'
import Skills from './sections/Skills'
import Contact from './sections/Contact'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <AboutReveal />
        <Work />
        <Experiments />
        <Skills />
        <Contact />
      </main>
    </>
  )
}