import Navbar from '@/components/navbar'
import HeroSection from '@/components/sections/hero-section'
import FeaturedProjects from '@/components/sections/featured-projects'
import ServicesSection from '@/components/sections/services-section'
import StatsSection from '@/components/sections/stats-section'
import TestimonialsSection from '@/components/sections/testimonials-section'
import Footer from '@/components/footer'

export const metadata = {
  title: 'Shrisha Consultancy - World-Class Architecture & Interior Design',
  description: 'Experience visionary architecture and interior design that redefines luxury and sustainability. Award-winning designs from a billion-dollar global firm.',
  keywords: 'architecture, interior design, luxury design, architectural consultancy, premium spaces'
}

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Navbar />
      <HeroSection />
      <FeaturedProjects />
      <ServicesSection />
      <StatsSection />
      <TestimonialsSection />
      <Footer />
    </main>
  )
}
