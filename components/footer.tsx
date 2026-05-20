'use client';

import { motion } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, ArrowUp } from 'lucide-react';

export default function Footer() {
  const { theme } = useTheme();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = [
    {
      title: 'Services',
      links: [
        { name: 'Architecture Design', href: '/services' },
        { name: 'Interior Design', href: '/services' },
        { name: 'Urban Planning', href: '/services' },
        { name: 'Smart Buildings', href: '/services' },
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', href: '/about' },
        { name: 'Projects', href: '/projects' },
        { name: 'Blog', href: '/blog' },
        { name: 'Careers', href: '/careers' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { name: 'Documentation', href: '#' },
        { name: 'Case Studies', href: '/projects' },
        { name: 'FAQ', href: '#' },
        { name: 'Contact', href: '/contact' },
      ],
    },
  ];

  return (
    <footer
      className={`relative ${theme === 'dark' ? 'bg-black border-t border-white/10' : 'bg-gray-900 border-t border-gray-700'}`}
    >
      {/* Top Section */}
      <div className={`py-24 px-4 sm:px-6 lg:px-8 ${theme === 'dark' ? 'bg-black' : 'bg-gray-900'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <Link href="/" className="inline-block mb-6">
                <div className="flex items-center space-x-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center">
                    <span className="text-black font-bold">S</span>
                  </div>
                  <Image
                    src="/logo.png"
                    alt="Shrisha"
                    width={140}
                    height={40}
                    className="h-8 w-auto"
                  />
                </div>
              </Link>
              <p className="text-gray-400 text-sm mb-6">
                Reimagining spaces where innovation meets elegance and sustainability defines excellence.
              </p>
              <div className="flex gap-4">
                {[Facebook, Instagram, Linkedin].map((Icon, idx) => (
                  <motion.a
                    key={idx}
                    href="#"
                    whileHover={{ scale: 1.2, color: '#fbbf24' }}
                    className="text-gray-500 hover:text-yellow-400 transition-colors"
                  >
                    <Icon size={20} />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Links Sections */}
            {footerLinks.map((section, idx) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="text-white font-semibold mb-4">{section.title}</h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link href={link.href}>
                        <motion.span
                          whileHover={{ x: 5, color: '#fbbf24' }}
                          className="text-gray-400 hover:text-yellow-400 transition-colors text-sm"
                        >
                          {link.name}
                        </motion.span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}

            {/* Contact Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h3 className="text-white font-semibold mb-4">Contact</h3>
              <div className="space-y-3">
                <a
                  href="tel:+971-1234567"
                  className="flex items-center gap-2 text-gray-400 hover:text-yellow-400 transition-colors text-sm"
                >
                  <Phone size={16} /> +971 123 456 7
                </a>
                <a
                  href="mailto:hello@shrisha.com"
                  className="flex items-center gap-2 text-gray-400 hover:text-yellow-400 transition-colors text-sm"
                >
                  <Mail size={16} /> hello@shrisha.com
                </a>
                <p className="flex items-start gap-2 text-gray-400 text-sm">
                  <MapPin size={16} className="mt-1 flex-shrink-0" />
                  <span>Dubai Design District<br />UAE</span>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className={`py-8 px-4 sm:px-6 lg:px-8 border-t ${theme === 'dark' ? 'border-white/10' : 'border-gray-700'}`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2024 Shrisha Consultancy. All rights reserved.
          </p>
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="p-3 rounded-full bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 hover:bg-yellow-400/20 transition-colors"
          >
            <ArrowUp size={20} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
