'use client';

import { motion } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import Image from 'next/image';
import { MapPin } from 'lucide-react';

export default function AboutHero() {
  const { theme } = useTheme();

  const regions = [
    { name: 'Dubai', country: 'UAE', projects: '45+', image: 'https://t3.ftcdn.net/jpg/04/67/21/18/360_F_467211878_pTra5VyFTEkYqRvdPfEbWEOhfvgreryF.jpg' },
    { name: 'Singapore', country: 'SGP', projects: '38+', image: 'https://imageio.forbes.com/i-forbesimg/media/lists/places/singapore_416x416.jpg?format=jpg&height=416&width=416&fit=bounds' },
    { name: 'Mumbai', country: 'India', projects: '52+', image: 'https://media.gettyimages.com/id/160438757/photo/chhatrapati-shivaji-terminus-train-station-mumbai.jpg?s=612x612&w=0&k=20&c=k6Ae3kHF_SUCLou5uLkhc5-lkD4HzNY9g8ZS9LGoIZ0=' },
  ];

  return (
    <section className={`w-full ${theme === 'dark' ? 'bg-black' : 'bg-white'}`}>
      {/* Hero Section */}
      <div className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-20">
        <motion.div
          className="absolute inset-0 z-0"
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2 }}
        >
          <Image
            src="https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1920&h=1080&fit=crop"
            alt="About Background"
            fill
            className="object-cover"
            priority
            quality={90}
          />
        </motion.div>

        <div
          className={`absolute inset-0 z-1 ${
            theme === 'dark'
              ? 'bg-gradient-to-b from-black/80 via-black/60 to-black/90'
              : 'bg-gradient-to-b from-white/70 via-white/50 to-white/80'
          }`}
        ></div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h1
                className={`text-7xl md:text-8xl font-bold tracking-tight ${
                  theme === 'dark' ? 'text-white' : 'text-black'
                }`}
              >
                Our Journey
              </h1>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="h-1 bg-yellow-400 w-20 mx-auto mt-6"
              ></motion.div>
            </div>

            <p
              className={`text-2xl md:text-3xl max-w-3xl mx-auto font-light ${
                theme === 'dark' ? 'text-gray-200' : 'text-gray-800'
              }`}
            >
              Transforming visions into architectural masterpieces across continents since 2008
            </p>
          </motion.div>
        </div>
      </div>

      {/* Global Presence Section */}
      <div className={`py-24 px-4 sm:px-6 lg:px-8 ${theme === 'dark' ? 'bg-black' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2
              className={`text-5xl md:text-6xl font-bold mb-4 ${
                theme === 'dark' ? 'text-white' : 'text-black'
              }`}
            >
              Global Presence
            </h2>
            <p className={`text-xl ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              Operating in 12 countries with 135+ completed projects
            </p>
          </motion.div>

          {/* Regions Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {regions.map((region, idx) => (
              <motion.div
                key={region.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: idx * 0.2 }}
                viewport={{ once: true }}
                className={`group cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-gradient-to-br from-gray-900 to-black border border-gray-800'
                    : 'bg-gradient-to-br from-gray-50 to-white border border-gray-200'
                } rounded-lg overflow-hidden hover:shadow-2xl transition-all duration-300`}
              >
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full"
                  >
                    <Image
                      src={region.image}
                      alt={region.name}
                      fill
                      className="object-cover group-hover:saturate-150 transition-all duration-300"
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin size={20} className="text-yellow-400" />
                    <h3 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
                      {region.name}
                    </h3>
                  </div>
                  <p className={`mb-4 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    {region.country}
                  </p>
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="text-yellow-400 font-semibold"
                  >
                    {region.projects} Projects
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
