'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'

export default function Contact() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  const contactInfo = [
    {
      title: 'Email',
      value: 'hello@shrisha.com',
      icon: '✉️',
    },
    {
      title: 'Phone',
      value: '+91 (800) 123-4567',
      icon: '📞',
    },
    {
      title: 'Address',
      value: 'Mumbai, India',
      icon: '📍',
    },
    {
      title: 'Hours',
      value: 'Mon - Fri: 9AM - 6PM',
      icon: '🕐',
    },
  ]

  return (
    <section id="contact" ref={ref} className="py-24 md:py-32 bg-gradient-to-b from-black to-gray-950 border-t border-yellow-400/10">
      <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="mb-16 text-center">
            <p className="text-yellow-400 font-light text-sm tracking-widest mb-4">GET IN TOUCH</p>
            <h2 className="section-title mb-4">
              Let&apos;s Create
              <br />
              <span className="text-yellow-400">Something Extraordinary</span>
            </h2>
            <p className="text-gray-400 font-light max-w-2xl mx-auto">
              Have a project in mind? We&apos;d love to hear about it and explore how we can bring your vision to life.
            </p>
          </motion.div>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
            {/* Left column - Contact Info */}
            <motion.div
              variants={itemVariants}
              className="space-y-8"
            >
              {contactInfo.map((info, i) => (
                <motion.div
                  key={i}
                  whileHover={{ x: 10 }}
                  className="group cursor-pointer"
                >
                  <div className="flex items-start space-x-4">
                    <div className="text-2xl">{info.icon}</div>
                    <div>
                      <h4 className="text-white font-light mb-1">{info.title}</h4>
                      <p className="text-gray-400 font-light group-hover:text-yellow-400 transition-colors">
                        {info.value}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Social Links */}
              <motion.div className="pt-8 border-t border-yellow-400/10">
                <p className="text-gray-400 font-light text-sm mb-4 tracking-wider">FOLLOW US</p>
                <div className="flex gap-4">
                  {['LinkedIn', 'Instagram', 'Twitter', 'Facebook'].map((social, i) => (
                    <motion.a
                      key={i}
                      href="#"
                      whileHover={{ y: -5 }}
                      className="w-10 h-10 border border-yellow-400/30 rounded-sm flex items-center justify-center text-yellow-400 hover:border-yellow-400 hover:bg-yellow-400 hover:text-black transition-all"
                    >
                      {social[0]}
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Right column - Contact Form */}
            <motion.form
              variants={itemVariants}
              className="space-y-6"
            >
              {/* Name */}
              <motion.div>
                <label className="block text-sm text-gray-300 font-light mb-2 tracking-wider">YOUR NAME</label>
                <motion.input
                  whileFocus={{ borderColor: '#d4af37' }}
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-900/50 border border-yellow-400/20 text-white placeholder-gray-600 font-light focus:outline-none focus:border-yellow-400 transition-colors"
                  placeholder="John Doe"
                />
              </motion.div>

              {/* Email */}
              <motion.div>
                <label className="block text-sm text-gray-300 font-light mb-2 tracking-wider">EMAIL ADDRESS</label>
                <motion.input
                  whileFocus={{ borderColor: '#d4af37' }}
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-900/50 border border-yellow-400/20 text-white placeholder-gray-600 font-light focus:outline-none focus:border-yellow-400 transition-colors"
                  placeholder="john@example.com"
                />
              </motion.div>

              {/* Phone */}
              <motion.div>
                <label className="block text-sm text-gray-300 font-light mb-2 tracking-wider">PHONE NUMBER</label>
                <motion.input
                  whileFocus={{ borderColor: '#d4af37' }}
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-900/50 border border-yellow-400/20 text-white placeholder-gray-600 font-light focus:outline-none focus:border-yellow-400 transition-colors"
                  placeholder="+91 XXX XXX XXXX"
                />
              </motion.div>

              {/* Project Type */}
              <motion.div>
                <label className="block text-sm text-gray-300 font-light mb-2 tracking-wider">PROJECT TYPE</label>
                <motion.select
                  whileFocus={{ borderColor: '#d4af37' }}
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-900/50 border border-yellow-400/20 text-white font-light focus:outline-none focus:border-yellow-400 transition-colors"
                >
                  <option value="">Select a project type</option>
                  <option value="residential">Residential</option>
                  <option value="commercial">Commercial</option>
                  <option value="institutional">Institutional</option>
                  <option value="renovation">Renovation</option>
                  <option value="other">Other</option>
                </motion.select>
              </motion.div>

              {/* Message */}
              <motion.div>
                <label className="block text-sm text-gray-300 font-light mb-2 tracking-wider">MESSAGE</label>
                <motion.textarea
                  whileFocus={{ borderColor: '#d4af37' }}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-900/50 border border-yellow-400/20 text-white placeholder-gray-600 font-light focus:outline-none focus:border-yellow-400 transition-colors resize-none"
                  placeholder="Tell us about your project..."
                ></motion.textarea>
              </motion.div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(212, 175, 55, 0.5)' }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="w-full px-8 py-4 bg-yellow-400 text-black font-light tracking-wider text-sm hover:bg-yellow-300 transition-all duration-300"
              >
                Send Message
              </motion.button>
            </motion.form>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
