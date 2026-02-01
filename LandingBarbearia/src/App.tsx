import CookieBanner from './ui/CookieBanner'
import Footer from './ui/Footer'
import Navbar from './ui/Navbar'
import TrabalheConoscoSection from './ui/sections/TrabalheConoscoSection'
import HighlightsSection from './ui/sections/HighlightsSection'
import HeroSection from './ui/sections/HeroSection'
import FinalCtaSection from './ui/sections/FinalCtaSection'
import ObjectionSection from './ui/sections/ObjectionSection'
import PlansSection from './ui/sections/PlansSection'
import PrivacySection from './ui/sections/PrivacySection'
import QuemSomosSection from './ui/sections/QuemSomosSection'
import TestimonialsSection from './ui/sections/TestimonialsSection'
import Tour360Section from './ui/sections/Tour360Section'
import WhatsAppFloat from './ui/sections/WhatsAppFloat'

export default function App() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-black focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-white focus:ring-2 focus:ring-[rgb(var(--gold))]/70"
      >
        Pular para o conteúdo
      </a>

      <div className="premium-radial min-h-dvh">
        <Navbar />

        <main id="conteudo" className="relative">
          <HeroSection /> 
          <HighlightsSection />
          <Tour360Section />
          <PlansSection />
          <TestimonialsSection />
          <QuemSomosSection />
          <ObjectionSection />
          <TrabalheConoscoSection />
          <FinalCtaSection />
          <PrivacySection />
          
        </main>

        <Footer />
      </div>
      <WhatsAppFloat />
      <CookieBanner />
    </>
  )
}

