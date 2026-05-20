'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function About() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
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
    <section id="about" ref={ref} className="py-24 md:py-32 bg-black border-t border-yellow-400/10">
      <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="mb-16">
            <p className="text-yellow-400 font-light text-sm tracking-widest mb-4">ABOUT US</p>
            <h2 className="section-title mb-6">
              Design is a
              <br />
              <span className="text-yellow-400">Behaviour</span>
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-yellow-400 to-transparent"></div>
          </motion.div>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
            {/* Left column - Text */}
            <motion.div
              variants={itemVariants}
              className="space-y-6"
            >
              <div className="prose prose-invert">
                <p className="text-gray-300 text-lg font-light leading-relaxed">
                  Shrisha Consultancy stands as a beacon of architectural excellence and interior design innovation. Founded on principles of meticulous craftsmanship and visionary thinking, we transform spaces into experiences that transcend expectations.
                </p>
                <p className="text-gray-400 text-base font-light leading-relaxed">
                  Our multidisciplinary team of award-winning architects and interior designers collaborate seamlessly to create spaces that are not just functionally superior but emotionally resonant. Every project is an opportunity to redefine the boundaries of what premium design can achieve.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                {[
                  { number: '200+', label: 'Projects Completed' },
                  { number: '15+', label: 'Years Experience' },
                  { number: '50+', label: 'Team Members' },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    variants={itemVariants}
                    className="text-center"
                  >
                    <p className="text-2xl md:text-3xl text-yellow-400 font-light mb-2">{stat.number}</p>
                    <p className="text-xs text-gray-500 tracking-wider">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right column - Image */}
            <motion.div
              variants={itemVariants}
              className="relative aspect-square overflow-hidden rounded-sm"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 to-transparent z-10"></div>
              <div className="w-full h-full bg-gradient-to-br from-gray-800 to-black flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 6, repeat: Infinity }}
                  className="w-full h-full bg-gradient-to-br from-yellow-400/30 to-transparent"
                ></motion.div>
                <div className="absolute inset-0 flex items-center justify-center text-gray-600 text-center px-8">
                  <p className="font-light text-lg">Premium Architectural Showcase</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
