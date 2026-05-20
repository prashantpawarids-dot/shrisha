import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import ProjectsHero from '@/components/sections/projects-hero'
import ProjectsGallery from '@/components/sections/projects-gallery'

export const metadata = {
  title: 'Our Projects - Shrisha Consultancy',
  description: 'Explore our award-winning portfolio of transformative architecture and interior design projects worldwide.',
}

export default function ProjectsPage() {
  return (
    <main className="overflow-hidden">
      <Navbar />
      <ProjectsHero />
      <ProjectsGallery />
      <Footer />
    </main>
  )
}
