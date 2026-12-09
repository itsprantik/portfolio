import Nav from './components/Nav'
import Hero from './sections/Hero'
import About from './sections/About'
import Work from './sections/Work'
import Experiments from './sections/Experiments'
import Skills from './sections/Skills'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Work />
        <Experiments />
        <Skills />
      </main>
    </>
  )
}