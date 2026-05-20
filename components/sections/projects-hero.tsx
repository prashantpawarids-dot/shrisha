'use client';

import { motion } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import Image from 'next/image';

export default function ProjectsHero() {
  const { theme } = useTheme();

  return (
    <section className="relative w-full min-h-[60vh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2 }}
      >
        <Image
          src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1920&h=1080&fit=crop"
          alt="Projects Background"
          fill
          className="object-cover"
          priority
          quality={90}
        />
      </motion.div>

      {/* Gradient Overlay */}
      <div
        className={`absolute inset-0 z-1 ${
          theme === 'dark'
            ? 'bg-gradient-to-b from-black/80 via-black/50 to-black/80'
            : 'bg-gradient-to-b from-white/70 via-white/40 to-white/70'
        }`}
      ></div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-6"
        >
          <h1
            className={`text-6xl md:text-7xl font-bold ${
              theme === 'dark' ? 'text-white' : 'text-black'
            }`}
          >
            Our Projects
          </h1>

          <p
            className={`text-xl md:text-2xl ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}
          >
            A portfolio of transformative designs spanning residential, commercial, and institutional excellence
          </p>
        </motion.div>
      </div>
    </section>
  );
}
