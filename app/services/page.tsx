import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import ServicesHero from '@/components/sections/services-hero'
import ServicesSection from '@/components/sections/services-section'

export const metadata = {
  title: 'Our Services - Shrisha Consultancy',
  description: 'Explore our comprehensive architecture and interior design services tailored for your projects.',
}

export default function ServicesPage() {
  return (
    <main className="overflow-hidden">
      <Navbar />
      <ServicesHero />
      <ServicesSection />
      <Footer />
    </main>
  )
}
