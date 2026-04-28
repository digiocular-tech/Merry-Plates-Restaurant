import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import Philosophy from '@/components/Philosophy'
import About from '@/components/About'
import Menu from '@/components/Menu'
import Gallery from '@/components/Gallery'
import Experience from '@/components/Experience'
import Testimonials from '@/components/Testimonials'
import Reservations from '@/components/Reservations'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Philosophy />
        <About />
        <Menu />
        <Gallery />
        <Experience />
        <Testimonials />
        <Reservations />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
