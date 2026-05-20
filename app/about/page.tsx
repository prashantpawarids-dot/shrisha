import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import AboutHero from '@/components/sections/about-hero'
import TimelineSection from '@/components/sections/timeline-section'
import TeamSection from '@/components/sections/team-section'

export const metadata = {
  title: 'About Shrisha Consultancy - Our Story & Vision',
  description: 'Discover the visionary team behind world-class architectural designs and the principles that drive our excellence.',
}

export default function AboutPage() {
  return (
    <main className="overflow-hidden">
      <Navbar />
      <AboutHero />
      <TimelineSection />
      <TeamSection />
      <Footer />
    </main>
  )
}
