'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Projects', href: '/projects' },
  { name: 'Testimonials', href: '/testimonials' },
  { name: 'Process', href: '/process' },
  { name: 'Contact', href: '/contact' },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeNav, setActiveNav] = useState('Home')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`fixed w-full top-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-black/80 backdrop-blur-md border-b border-yellow-400/20' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 py-6 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center"
        >
          <Image
            src="/logo.png"
            alt="Shrisha Consultancy"
            width={120}
            height={40}
            className="h-10 w-auto"
            priority
          />
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-1">
          {navigation.map((item) => (
            <motion.div key={item.name}>
              <Link href={item.href}>
                <motion.span
                  whileHover={{ color: '#d4af37' }}
                  onClick={() => setActiveNav(item.name)}
                  className={`px-4 py-2 text-sm font-light tracking-wider transition-colors cursor-pointer inline-block ${
                    activeNav === item.name ? 'text-yellow-400' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {item.name}
                </motion.span>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-2 border border-yellow-400 text-yellow-400 font-light text-sm tracking-wider hover:bg-yellow-400 hover:text-black transition-all duration-300"
        >
          Get Started
        </motion.button>
      </nav>
    </motion.header>
  )
}
