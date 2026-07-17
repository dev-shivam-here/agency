import Hero from './sections/Hero'
import ClientMarquee from './sections/ClientMarquee'
import ServicesPreview from './sections/ServicesPreview'
import Process from './sections/Process'
import Stats from './sections/Stats'
import Founder from './sections/Founder'
import Testimonials from './sections/Testimonials'
import FaqSection from './sections/FaqSection'

export default function Home() {
  return (
    <>
      <Hero />
      <ClientMarquee />
      <ServicesPreview />
      <Process />
      <Stats />
      <Founder />
      <Testimonials />
      <FaqSection />
    </>
  )
}
