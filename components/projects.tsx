'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'
import Image from 'next/image'

export default function Projects() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [selectedCategory, setSelectedCategory] = useState('all')

  const projects = [
    {
      title: 'Luxury Penthouse',
      category: 'residential',
      location: 'Mumbai',
      image: '/images/project-residential.jpg',
      desc: 'Modern luxury penthouse with panoramic city views and premium finishes',
      details: 'Crafted with precision and elegance'
    },
    {
      title: 'Corporate Headquarters',
      category: 'commercial',
      location: 'Bangalore',
      image: '/images/project-commercial.jpg',
      desc: 'Sustainable corporate office space with innovative workspace design',
      details: 'Designed for modern business excellence'
    },
    {
      title: 'Private Villa Retreat',
      category: 'residential',
      location: 'Goa',
      image: '/images/project-luxury-villa.jpg',
      desc: 'Contemporary villa perfectly integrated with nature and luxury',
      details: 'Harmony between nature and design'
    },
    {
      title: 'Luxury Retail Destination',
      category: 'commercial',
      location: 'Delhi',
      image: '/images/project-residential.jpg',
      desc: 'Premium shopping experience with curated interior design',
      details: 'Shopping reimagined as an experience'
    },
    {
      title: 'Health & Wellness Center',
      category: 'institutional',
      location: 'Chennai',
      image: '/images/project-commercial.jpg',
      desc: 'Healthcare facility with patient-centric and therapeutic design',
      details: 'Wellness through thoughtful design'
    },
    {
      title: 'Museum Space',
      category: 'institutional',
      location: 'Kolkata',
      image: '🎭',
      desc: 'Interactive museum exhibition design',
    },
  ]

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'residential', label: 'Residential' },
    { id: 'commercial', label: 'Commercial' },
    { id: 'institutional', label: 'Institutional' },
  ]

  const filteredProjects = selectedCategory === 'all'
    ? projects
    : projects.filter(p => p.category === selectedCategory)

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
    <section id="projects" ref={ref} className="py-24 md:py-32 bg-black border-t border-yellow-400/10">
      <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="mb-16">
            <p className="text-yellow-400 font-light text-sm tracking-widest mb-4">PORTFOLIO</p>
            <h2 className="section-title mb-6">
              Featured
              <br />
              <span className="text-yellow-400">Projects</span>
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-yellow-400 to-transparent"></div>
          </motion.div>

          {/* Filter Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4 mb-16"
          >
            {categories.map((cat) => (
              <motion.button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 font-light tracking-wider text-sm transition-all duration-300 border ${
                  selectedCategory === cat.id
                    ? 'bg-yellow-400 text-black border-yellow-400'
                    : 'border-yellow-400/30 text-gray-300 hover:border-yellow-400/60'
                }`}
              >
                {cat.label}
              </motion.button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <motion.div
            className="grid md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            {filteredProjects.map((project, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                layout
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                {/* Project Image Container */}
                <div className="relative overflow-hidden mb-6 aspect-square bg-gradient-to-br from-gray-800 to-black rounded-sm group-hover:shadow-2xl transition-shadow duration-300">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full relative"
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300"></div>

                  {/* Overlay Info */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute bottom-0 left-0 right-0 p-6 text-white"
                  >
                    <p className="text-sm text-yellow-400 mb-2 font-semibold">{project.category.toUpperCase()}</p>
                    <p className="font-light text-sm">{project.details || project.desc}</p>
                  </motion.div>
                </div>

                {/* Project Info */}
                <div className="space-y-3">
                  <h3 className="text-xl font-light text-white group-hover:text-yellow-400 transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex items-center justify-between text-sm">
                    <p className="text-gray-500 font-light">{project.location}</p>
                    <motion.div
                      whileHover={{ x: 5 }}
                      className="text-yellow-400"
                    >
                      →
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* View All CTA */}
          <motion.div
            variants={itemVariants}
            className="mt-16 text-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="px-8 py-4 border border-yellow-400 text-yellow-400 font-light tracking-wider text-sm hover:bg-yellow-400 hover:text-black transition-all duration-300"
            >
              View All Projects
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
