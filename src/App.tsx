import About from './components/About'
import BackToTop from './components/BackToTop'
import Contact from './components/Contact'
import Header from './components/Header'
import Hero from './components/Hero'
import MissionVision from './components/MissionVision'
import OtherProducts from './components/OtherProducts'
import Services from './components/Services'
import WhyChooseUs from './components/WhyChooseUs'
import { useScrollReveal } from './hooks/useScrollReveal'

export default function App() {
  useScrollReveal()

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <MissionVision />
        <Services />
        <OtherProducts />
        <WhyChooseUs />
        <Contact />
      </main>
      <BackToTop />
    </>
  )
}
