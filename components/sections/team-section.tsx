'use client';

import { motion } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import Image from 'next/image';
import { team } from '@/data/projects';

export default function TeamSection() {
  const { theme } = useTheme();

  return (
    <section
      className={`py-24 px-4 sm:px-6 lg:px-8 ${
        theme === 'dark' ? 'bg-black/50' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2
            className={`text-5xl md:text-6xl font-bold mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-black'
            }`}
          >
            Leadership Team
          </h2>
          <p
            className={`text-lg max-w-2xl mx-auto ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            Visionary leaders driving innovation and excellence across global architecture and design
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className={`group cursor-pointer overflow-hidden rounded-2xl transition-all duration-300 ${
                theme === 'dark'
                  ? 'bg-white/5 border border-white/10 hover:border-yellow-400/50 hover:bg-white/10'
                  : 'bg-gray-50 border border-gray-200 hover:border-yellow-400/50 hover:bg-yellow-50/30'
              }`}
            >
              {/* Image Container */}
              <div className="relative h-96 overflow-hidden bg-gradient-to-br from-gray-900 to-black">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3
                  className={`text-xl font-bold mb-1 ${
                    theme === 'dark' ? 'text-white' : 'text-black'
                  }`}
                >
                  {member.name}
                </h3>
                <p className="text-yellow-400 text-sm font-semibold mb-3">{member.role}</p>
                <p
                  className={`text-sm mb-4 ${
                    theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                  }`}
                >
                  {member.bio}
                </p>
                <p className={`text-xs font-semibold ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>
                  {member.specialization}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Hiring Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <p
            className={`text-lg mb-6 ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            We're always looking for talented individuals to join our team
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-yellow-400 text-black font-bold rounded-lg hover:shadow-lg transition-all"
          >
            View Open Positions
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
