'use client';

import { motion } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/data/projects';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function ProjectsGallery() {
  const { theme } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Residential', 'Commercial', 'Institutional'];
  
  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === selectedCategory);

  return (
    <section
      className={`py-24 px-4 sm:px-6 lg:px-8 ${
        theme === 'dark' ? 'bg-black' : 'bg-gray-50'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-yellow-400 text-black shadow-lg'
                  : theme === 'dark'
                  ? 'bg-white/10 text-white border border-white/20 hover:border-yellow-400/50'
                  : 'bg-white text-black border border-gray-300 hover:border-yellow-400/50'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-max">
          {filteredProjects.map((project, idx) => (
            <Link key={project.id} href={`/projects/${project.id}`}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ y: -15 }}
                className={`group cursor-pointer overflow-hidden rounded-2xl h-96 transition-all duration-300 ${
                  theme === 'dark'
                    ? 'bg-white/5 border border-white/10 hover:border-yellow-400/50'
                    : 'bg-white border border-gray-200 hover:border-yellow-400/50'
                } ${idx % 3 === 0 ? 'md:col-span-2 md:row-span-2 h-full' : ''}`}
              >
                {/* Image */}
                <div className="relative w-full h-full overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  {/* Content Overlay */}
                  <div className="absolute inset-0 flex flex-col justify-between p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex items-center justify-between">
                      <span className="text-yellow-400 text-sm font-semibold">
                        {project.category}
                      </span>
                      <ArrowRight
                        size={24}
                        className="text-yellow-400 transform group-hover:translate-x-2 transition-transform"
                      />
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {project.title}
                      </h3>
                      <p className="text-gray-300 text-sm">
                        {project.location}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
