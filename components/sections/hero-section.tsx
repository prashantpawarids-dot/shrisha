'use client';

import { motion } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function HeroSection() {
  const { theme } = useTheme();
  const [activeImage, setActiveImage] = useState(0);

  const heroImages = [
    'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&h=1080&fit=crop',
    'https://t4.ftcdn.net/jpg/18/47/67/49/360_F_1847674901_CNhyXYxjoqS1aKwfRAUharNHm221tbxk.jpg?w=1920&h=1080&fit=crop',
    'https://media.gettyimages.com/id/947740082/photo/wide-panoramic-view-of-mumbai-financial-capital-of-india.jpg?s=612x612&w=0&k=20&c=QDZqNMB-uPSXulranK7dHX9z7a9RrwS-h1scBFBEPDI=',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveImage((prev) => (prev + 1) % heroImages.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.8,
        ease: 'easeOut',
      },
    }),
  };

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Auto-Scrolling Background Images */}
      {heroImages.map((image, idx) => (
        <motion.div
          key={idx}
          className="absolute inset-0 z-0"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{
            opacity: activeImage === idx ? 1 : 0,
            scale: activeImage === idx ? 1 : 1.05,
          }}
          transition={{ duration: 1.5 }}
        >
          <Image
            src={image}
            alt={`Hero Background ${idx + 1}`}
            fill
            className="object-cover"
            priority={idx === 0}
            quality={90}
          />
        </motion.div>
      ))}

      {/* Gradient Overlay */}
      <div
        className={`absolute inset-0 z-1 ${
          theme === 'dark'
            ? 'bg-gradient-to-b from-black/70 via-black/40 to-black/70'
            : 'bg-gradient-to-b from-white/60 via-white/30 to-white/60'
        }`}
      ></div>

      {/* Animated Background Elements */}
      <motion.div
        animate={{ opacity: [0.1, 0.3, 0.1], x: [0, 30, 0] }}
        transition={{ duration: 15, repeat: Infinity }}
        className="absolute top-20 right-10 w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl"
      ></motion.div>

      <motion.div
        animate={{ opacity: [0.1, 0.2, 0.1], x: [0, -30, 0] }}
        transition={{ duration: 20, repeat: Infinity, delay: 5 }}
        className="absolute bottom-10 left-10 w-80 h-80 bg-yellow-300/10 rounded-full blur-3xl"
      ></motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-6 mb-12">
          {/* Floating label */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-2 rounded-full bg-yellow-400/20 backdrop-blur-sm border border-yellow-400/30"
          >
            <span className="text-yellow-400 text-sm font-medium">Welcome to the Future</span>
          </motion.div>

          {/* Main Heading */}
          <div className="space-y-4">
            <motion.h1
              variants={textVariants}
              initial="hidden"
              animate="visible"
              custom={0}
              className={`text-6xl md:text-8xl font-bold tracking-tight ${
                theme === 'dark' ? 'text-white' : 'text-black'
              }`}
            >
              Shrisha
            </motion.h1>
            <motion.h2
              variants={textVariants}
              initial="hidden"
              animate="visible"
              custom={1}
              className="text-4xl md:text-6xl bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent"
            >
              Architectural Visionaries
            </motion.h2>
          </div>

          {/* Subheading */}
          <motion.p
            variants={textVariants}
            initial="hidden"
            animate="visible"
            custom={2}
            className={`text-lg md:text-2xl ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}
          >
            Reimagining spaces where innovation meets elegance, and sustainability defines excellence.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={textVariants}
            initial="hidden"
            animate="visible"
            custom={3}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-8"
          >
            <Link href="/projects">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(250, 204, 21, 0.3)' }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-bold rounded-lg hover:shadow-2xl transition-all"
              >
                Explore Our Work
              </motion.button>
            </Link>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-8 py-4 border-2 border-yellow-400 text-yellow-400 font-bold rounded-lg hover:bg-yellow-400/10 transition-all ${
                  theme === 'dark' ? 'bg-transparent' : 'bg-white/10'
                }`}
              >
                Start Your Project
              </motion.button>
            </Link>
          </motion.div>
        </div>

        {/* Image Carousel Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-3 z-10"
        >
          {heroImages.map((_, idx) => (
            <motion.button
              key={idx}
              onClick={() => setActiveImage(idx)}
              whileHover={{ scale: 1.2 }}
              className={`h-3 rounded-full transition-all ${
                activeImage === idx
                  ? 'w-8 bg-yellow-400'
                  : `w-3 ${theme === 'dark' ? 'bg-white/30 hover:bg-white/50' : 'bg-black/30 hover:bg-black/50'}`
              }`}
              aria-label={`View image ${idx + 1}`}
            />
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-16 pt-8 border-t border-white/20"
        >
          <div className="flex flex-col items-center gap-2">
            <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              Scroll to explore
            </span>
            <ChevronDown className={`${theme === 'dark' ? 'text-yellow-400' : 'text-yellow-600'}`} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
