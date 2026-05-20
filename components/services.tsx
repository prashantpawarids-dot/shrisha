'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Building2, Palette, Zap, Hammer } from 'lucide-react'

export default function Services() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const services = [
    {
      title: 'Architecture',
      description: 'Visionary architectural design combining functional excellence with aesthetic mastery. From residential to commercial projects.',
      icon: Building2,
      features: ['Residential Design', 'Commercial Spaces', 'Institutional Buildings', 'Urban Planning'],
    },
    {
      title: 'Interior Design',
      description: 'Bespoke interior solutions that transform spaces into experiences. Luxury meets functionality in every detail.',
      icon: Palette,
      features: ['Luxury Interiors', 'Retail Design', 'Hospitality Spaces', 'Custom Furnishings'],
    },
    {
      title: 'Consultation',
      description: 'Expert guidance for design strategy and execution. Comprehensive consultancy for your vision.',
      icon: Zap,
      features: ['Design Strategy', 'Project Management', 'Material Selection', 'Budget Optimization'],
    },
    {
      title: 'Renovation',
      description: 'Transform existing spaces with innovative redesign. Breathing new life into classic structures.',
      icon: Hammer,
      features: ['Space Optimization', 'Modern Updates', 'Heritage Restoration', 'Sustainability'],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="services" ref={ref} className="py-24 md:py-32 bg-gradient-to-b from-black to-gray-950">
      <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="mb-16 text-center">
            <p className="text-yellow-400 font-light text-sm tracking-widest mb-4">OUR EXPERTISE</p>
            <h2 className="section-title mb-4">
              Premium Design
              <br />
              <span className="text-yellow-400">Services</span>
            </h2>
            <p className="text-gray-400 font-light max-w-2xl mx-auto">
              Comprehensive design solutions tailored to your unique vision and requirements
            </p>
          </motion.div>

          {/* Services Grid */}
          <motion.div
            className="grid md:grid-cols-2 gap-8 lg:gap-10"
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            {services.map((service, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(212, 175, 55, 0.1)' }}
                className="group relative p-8 border border-yellow-400/20 bg-gradient-to-br from-gray-900/50 to-black/50 hover:border-yellow-400/40 transition-all duration-500 rounded-sm"
              >
                {/* Animated background */}
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/0 to-yellow-400/0 group-hover:from-yellow-400/5 group-hover:to-transparent rounded-sm transition-all duration-500"></div>

                <div className="relative z-10">
                  {/* Icon and Title */}
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-light text-white mb-2">{service.title}</h3>
                      <div className="w-8 h-1 bg-yellow-400"></div>
                    </div>
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="p-3 rounded-lg bg-gradient-to-br from-yellow-400/20 to-yellow-400/5 border border-yellow-400/30 group-hover:border-yellow-400/60 transition-all duration-300"
                    >
                      <service.icon size={28} className="text-yellow-400 group-hover:text-yellow-300 transition-colors" />
                    </motion.div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-400 font-light leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, j) => (
                      <motion.div
                        key={j}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: j * 0.1 }}
                        className="flex items-center text-sm text-gray-400"
                      >
                        <span className="w-1 h-1 bg-yellow-400 rounded-full mr-3"></span>
                        {feature}
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA */}
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="text-yellow-400 font-light text-sm tracking-wider inline-flex items-center group/btn"
                  >
                    Learn More
                    <span className="ml-2 group-hover/btn:translate-x-1 transition-transform">→</span>
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
