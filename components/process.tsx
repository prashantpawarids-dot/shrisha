'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Process() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const steps = [
    {
      number: '01',
      title: 'Discovery & Consultation',
      description: 'We begin by understanding your vision, requirements, and aspirations. In-depth consultation to align our design philosophy with your goals.',
      icon: '🔍',
    },
    {
      number: '02',
      title: 'Conceptualization',
      description: 'Our creative team develops innovative concepts and designs. Multiple iterations ensuring we capture the perfect vision.',
      icon: '💡',
    },
    {
      number: '03',
      title: 'Design Development',
      description: 'Detailed design execution with technical specifications. 3D renderings and material selection for your approval.',
      icon: '📐',
    },
    {
      number: '04',
      title: 'Implementation & Execution',
      description: 'Expert project management throughout construction. Regular updates and quality assurance at every stage.',
      icon: '🏗️',
    },
    {
      number: '05',
      title: 'Quality Assurance',
      description: 'Thorough inspection and refinement. Ensuring every detail meets our premium standards.',
      icon: '✓',
    },
    {
      number: '06',
      title: 'Handover & Support',
      description: 'Project completion and client handover. Ongoing support and maintenance guidance for your new space.',
      icon: '🎉',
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
    <section ref={ref} className="py-24 md:py-32 bg-black border-t border-yellow-400/10">
      <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="mb-20 text-center">
            <p className="text-yellow-400 font-light text-sm tracking-widest mb-4">OUR APPROACH</p>
            <h2 className="section-title mb-4">
              Proven
              <br />
              <span className="text-yellow-400">Process</span>
            </h2>
            <p className="text-gray-400 font-light max-w-2xl mx-auto">
              A systematic approach ensuring excellence at every stage of your project
            </p>
          </motion.div>

          {/* Timeline */}
          <motion.div
            className="relative"
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            {/* Vertical line for desktop */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-yellow-400/0 via-yellow-400/40 to-yellow-400/0"></div>

            {/* Steps Grid */}
            <div className="grid md:grid-cols-2 gap-12 md:gap-8">
              {steps.map((step, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className={`relative md:${i % 2 === 0 ? 'pr-8' : 'pl-8'}`}
                >
                  {/* Timeline dot */}
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className="hidden md:block absolute left-1/2 transform -translate-x-1/2 -top-6 w-4 h-4 bg-yellow-400 rounded-full border-4 border-black z-10"
                  ></motion.div>

                  {/* Content card */}
                  <motion.div
                    whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(212, 175, 55, 0.15)' }}
                    className="group p-8 border border-yellow-400/20 bg-gradient-to-br from-gray-900/50 to-black/50 hover:border-yellow-400/40 transition-all duration-500 rounded-sm"
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <p className="text-yellow-400 font-light text-sm tracking-widest mb-2">{step.number}</p>
                        <h3 className="text-xl font-light text-white">{step.title}</h3>
                      </div>
                      <div className="text-2xl">{step.icon}</div>
                    </div>

                    {/* Divider */}
                    <div className="w-8 h-1 bg-yellow-400 mb-4"></div>

                    {/* Description */}
                    <p className="text-gray-400 font-light leading-relaxed">
                      {step.description}
                    </p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            variants={itemVariants}
            className="mt-20 text-center"
          >
            <p className="text-gray-400 font-light mb-6">Ready to start your design journey?</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-yellow-400 text-black font-light tracking-wider text-sm hover:bg-yellow-300 transition-all duration-300"
            >
              Begin Your Project
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
