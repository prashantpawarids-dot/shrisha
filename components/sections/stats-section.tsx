'use client';

import { motion } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import { useInView } from 'react-intersection-observer';
import { useEffect, useState } from 'react';
import { stats } from '@/data/projects';

export default function StatsSection() {
  const { theme } = useTheme();
  const { ref, inView } = useInView({ triggerOnce: true });
  const [counts, setCounts] = useState<number[]>(stats.map(() => 0));

  useEffect(() => {
    if (!inView) return;

    const intervals = stats.map((stat, idx) => {
      const target = typeof stat.value === 'number' ? stat.value : 0;
      const increment = Math.ceil(target / 50);

      return setInterval(() => {
        setCounts((prev) => {
          const updated = [...prev];
          if (updated[idx] < target) {
            updated[idx] = Math.min(updated[idx] + increment, target);
          }
          return updated;
        });
      }, 20);
    });

    return () => intervals.forEach(clearInterval);
  }, [inView]);

  return (
    <section
      ref={ref}
      className={`py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden ${
        theme === 'dark' ? 'bg-black' : 'bg-gray-50'
      }`}
    >
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-400/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-400/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className={`text-5xl md:text-6xl font-bold mb-4 ${
            theme === 'dark' ? 'text-white' : 'text-black'
          }`}>
            By The Numbers
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
              viewport={{ once: true }}
              className={`text-center p-6 rounded-xl ${
                theme === 'dark'
                  ? 'bg-white/5 border border-white/10'
                  : 'bg-white border border-gray-200'
              }`}
            >
              <div className="mb-3">
                <span className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                  {counts[idx]}
                  {stat.suffix}
                </span>
              </div>
              <p className={`text-sm ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
