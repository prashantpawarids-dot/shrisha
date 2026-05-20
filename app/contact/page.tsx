import Header from '@/components/header'
import Footer from '@/components/footer'
import Contact from '@/components/contact'

export const metadata = {
  title: 'Contact Us - Shrisha Consultancy',
  description: 'Get in touch with Shrisha Consultancy for your architecture and interior design needs.',
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-32 pb-20">
        <Contact />
      </div>
      <Footer />
    </main>
  )
}
