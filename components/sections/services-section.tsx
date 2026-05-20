'use client';

import { motion } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import { services } from '@/data/projects';
import Image from 'next/image';
import Link from 'next/link';
import { Building2, Palette, Trees, Zap } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Building: <Building2 size={40} />,
  Palette: <Palette size={40} />,
  Trees: <Trees size={40} />,
  Zap: <Zap size={40} />,
};

export default function ServicesSection() {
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
          {/* <h2 className={`text-5xl md:text-6xl font-bold mb-4 ${
            theme === 'dark' ? 'text-white' : 'text-black'
          }`}>
            Our Services
          </h2> */}
          <p className={`text-lg max-w-2xl mx-auto ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Comprehensive architectural and design solutions tailored to bring your vision to life
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <Link key={service.id} href={`/services/${service.id}`}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className={`group cursor-pointer h-full rounded-2xl overflow-hidden transition-all duration-300 ${
                  theme === 'dark'
                    ? 'bg-white/5 border border-white/10 hover:border-yellow-400/50 hover:bg-white/10'
                    : 'bg-gray-50 border border-gray-200 hover:border-yellow-400/50 hover:bg-yellow-50/30'
                }`}
              >
                {/* Image Background */}
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-gray-900 to-black">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-300"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="p-4 rounded-xl bg-yellow-400/20 backdrop-blur-sm border border-yellow-400/30 text-yellow-400"
                    >
                      {iconMap[service.icon]}
                    </motion.div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className={`text-2xl font-bold mb-3 ${
                    theme === 'dark' ? 'text-white' : 'text-black'
                  }`}>
                    {service.title}
                  </h3>
                  <p className={`text-sm mb-4 ${
                    theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {service.description}
                  </p>
                  <ul className={`space-y-2 text-sm ${
                    theme === 'dark' ? 'text-gray-500' : 'text-gray-600'
                  }`}>
                    {service.features.slice(0, 2).map((feature) => (
                      <li key={feature} className="flex items-center">
                        <span className="text-yellow-400 mr-2">•</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
