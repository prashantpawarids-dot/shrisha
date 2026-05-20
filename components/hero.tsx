'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section id="hero" className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-20 md:pt-0">
      {/* Background hero images with parallax */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
        >
          <Image
            src="/images/hero-architecture.jpg"
            alt="Luxury Architecture"
            fill
            className="object-cover"
            priority
            quality={90}
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/40 to-black/80"></div>
      </div>

      {/* Premium animated overlay elements */}
      <motion.div
        animate={{ opacity: [0.2, 0.5, 0.2], x: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-20 right-10 w-72 h-72 bg-yellow-400/5 rounded-full blur-3xl z-0"
      ></motion.div>

      <motion.div
        animate={{ opacity: [0.15, 0.4, 0.15], x: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, delay: 2 }}
        className="absolute bottom-10 left-10 w-80 h-80 bg-yellow-400/3 rounded-full blur-3xl z-0"
      ></motion.div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8 lg:px-12 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Tagline */}
          <motion.div
            variants={itemVariants}
            className="mb-6"
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full border border-yellow-400/30 bg-yellow-400/5">
              <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
              <span className="text-yellow-400 font-light text-xs tracking-widest">PREMIUM DESIGN EXCELLENCE</span>
            </div>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tighter leading-tight mb-8 text-white"
          >
            Architect &
            <br />
            Interior Design
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500">
              Excellence
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-12 font-light"
          >
            Crafting million-dollar spaces with visionary design, unparalleled attention to detail, and world-class architectural excellence. Transform your vision into reality with Shrisha Consultancy.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(212, 175, 55, 0.5)' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-yellow-400 text-black font-light tracking-wider text-sm hover:bg-yellow-300 transition-all duration-300"
            >
              Explore Projects
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, borderColor: '#d4af37' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border border-yellow-400/50 text-white font-light tracking-wider text-sm hover:border-yellow-400 hover:bg-yellow-400/10 transition-all duration-300"
            >
              Schedule Consultation
            </motion.button>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <div className="flex flex-col items-center gap-2">
              <span className="text-xs text-gray-500 tracking-widest">SCROLL TO EXPLORE</span>
              <div className="w-6 h-10 border border-yellow-400/30 rounded-full flex items-center justify-center">
                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-1 h-2 bg-yellow-400 rounded-full"
                ></motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
