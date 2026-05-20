import Header from '@/components/header'
import Footer from '@/components/footer'
import Process from '@/components/process'

export const metadata = {
  title: 'Our Design Process - Shrisha Consultancy',
  description: 'Discover our streamlined design and development process from concept to completion.',
}

export default function ProcessPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-32 pb-20">
        <Process />
      </div>
      <Footer />
    </main>
  )
}
