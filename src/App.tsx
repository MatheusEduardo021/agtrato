import { MotionConfig } from 'motion/react'
import { Header } from './components/Header/Header'
import { Footer } from './components/Footer/Footer'
import { Hero } from './sections/Hero/Hero'
import { About } from './sections/About/About'
import { Services } from './sections/Services/Services'
import { Portfolio } from './sections/Portfolio/Portfolio'
import { Differentials } from './sections/Differentials/Differentials'
import { Contact } from './sections/Contact/Contact'
import { FloatingWhatsApp } from './components/FloatingWhatsApp/FloatingWhatsApp'

export default function App() {
  return (
    // reducedMotion="user": respeita prefers-reduced-motion do sistema
    <MotionConfig reducedMotion="user">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-cream focus:px-5 focus:py-3 focus:text-ink"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Differentials />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </MotionConfig>
  )
}
