import Header from '@/components/header'
import Footer from '@/components/footer'
import Testimonials from '@/components/testimonials'

export const metadata = {
  title: 'Client Testimonials - Shrisha Consultancy',
  description: 'Read what our satisfied clients say about working with Shrisha Consultancy.',
}

export default function TestimonialsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-32 pb-20">
        <Testimonials />
      </div>
      <Footer />
    </main>
  )
}
