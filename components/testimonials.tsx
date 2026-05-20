'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'

export default function Testimonials() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [activeIndex, setActiveIndex] = useState(0)

  const testimonials = [
    {
      quote: 'Shrisha Consultancy transformed our vision into an extraordinary reality. The attention to detail and innovative approach was unmatched.',
      author: 'Rajesh Kapoor',
      title: 'CEO, Kapoor Enterprises',
      image: '👤',
      rating: 5,
    },
    {
      quote: 'Working with their team was a masterclass in design excellence. Every element serves both aesthetic and functional purposes beautifully.',
      author: 'Priya Sharma',
      title: 'Interior Enthusiast',
      image: '👩‍🦰',
      rating: 5,
    },
    {
      quote: 'The professionalism and creativity displayed throughout the project was exceptional. They truly understand luxury design.',
      author: 'Amit Patel',
      title: 'Real Estate Developer',
      image: '👨‍💼',
      rating: 5,
    },
    {
      quote: 'Outstanding service from concept to completion. The team delivered beyond expectations on every front.',
      author: 'Neha Gupta',
      title: 'Hospitality Group Director',
      image: '👩‍🦱',
      rating: 5,
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="testimonials" ref={ref} className="py-24 md:py-32 bg-gradient-to-b from-black via-gray-950 to-black border-t border-yellow-400/10">
      <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="mb-16 text-center">
            <p className="text-yellow-400 font-light text-sm tracking-widest mb-4">CLIENT VOICES</p>
            <h2 className="section-title mb-4">
              Trusted by
              <br />
              <span className="text-yellow-400">Industry Leaders</span>
            </h2>
          </motion.div>

          {/* Testimonial Carousel */}
          <motion.div
            variants={itemVariants}
            className="relative"
          >
            <div className="overflow-hidden">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="p-8 md:p-12 border border-yellow-400/20 bg-gradient-to-br from-gray-900/50 to-black/50 rounded-sm text-center"
              >
                {/* Stars */}
                <div className="flex justify-center gap-2 mb-6">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <motion.span
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="text-yellow-400 text-xl"
                    >
                      ★
                    </motion.span>
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-xl md:text-2xl font-light text-gray-200 mb-8 leading-relaxed">
                  "{testimonials[activeIndex].quote}"
                </blockquote>

                {/* Author */}
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center text-xl mb-4">
                    {testimonials[activeIndex].image}
                  </div>
                  <h4 className="text-white font-light text-lg mb-1">
                    {testimonials[activeIndex].author}
                  </h4>
                  <p className="text-gray-500 font-light text-sm">
                    {testimonials[activeIndex].title}
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center gap-3 mt-8">
              {testimonials.map((_, i) => (
                <motion.button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    i === activeIndex
                      ? 'bg-yellow-400 w-8'
                      : 'bg-gray-600 hover:bg-yellow-400/50'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
          </motion.div>

          {/* Stats Section */}
          <motion.div
            variants={itemVariants}
            className="mt-20 grid md:grid-cols-3 gap-8"
          >
            {[
              { stat: '98%', desc: 'Client Satisfaction' },
              { stat: '1500+', desc: 'Happy Clients' },
              { stat: '8+', desc: 'Industry Awards' },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="p-6 border border-yellow-400/10 rounded-sm text-center"
              >
                <p className="text-3xl md:text-4xl text-yellow-400 font-light mb-2">{item.stat}</p>
                <p className="text-gray-400 font-light text-sm tracking-wider">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
