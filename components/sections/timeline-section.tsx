'use client';

import { motion } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';

const milestones = [
  { year: '2009', title: 'Founded', description: 'Shrisha Consultancy established with a vision to redefine architecture' },
  { year: '2012', title: 'First Award', description: 'Won International Design Excellence Award for innovative residential project' },
  { year: '2015', title: 'Global Expansion', description: 'Expanded to 5 continents with offices in major cities worldwide' },
  { year: '2018', title: 'Sustainability Leader', description: 'Pioneered green architecture practices earning LEED Platinum certifications' },
  { year: '2021', title: '100+ Projects', description: 'Milestone achievement of completing 100 transformative architectural projects' },
  { year: '2024', title: 'Industry Icon', description: 'Recognized as Top 10 Architecture Firm globally, award-winning portfolio' },
];

export default function TimelineSection() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section className={`py-24 px-4 sm:px-6 lg:px-8 ${isDark ? 'bg-black' : 'bg-gray-50'}`}>
      <div className="max-w-5xl mx-auto">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className={`text-5xl md:text-6xl font-bold mb-4 ${isDark ? 'text-white' : 'text-black'}`}>
            Our Journey
          </h2>
          <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            A timeline of innovation, excellence, and transformative design
          </p>
        </motion.div>

        {/* ── DESKTOP TIMELINE (md and above) ── */}
        <div className="relative hidden md:block">

          {/* Vertical centre line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            viewport={{ once: true }}
            style={{ originY: 0 }}
            className={`absolute left-1/2 -translate-x-1/2 w-0.5 h-full ${
              isDark
                ? 'bg-gradient-to-b from-yellow-400/80 via-yellow-400/40 to-yellow-400/10'
                : 'bg-gradient-to-b from-yellow-500 via-yellow-400 to-yellow-300'
            }`}
          />

          <div className="space-y-16">
            {milestones.map((milestone, idx) => {
              const isLeft = idx % 2 === 0; // even → card on LEFT, odd → card on RIGHT

              return (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-x-8"
                >
                  {/* ── LEFT SLOT ── */}
                  <div className="flex justify-end">
                    {isLeft && <MilestoneCard milestone={milestone} isDark={isDark} side="left" />}
                  </div>

                  {/* ── CENTER DOT ── */}
                  <motion.div
                    whileHover={{ scale: 1.4 }}
                    className="relative z-10 flex items-center justify-center w-8 h-8"
                  >
                    <span className="absolute w-8 h-8 rounded-full bg-yellow-400/20 animate-ping" />
                    <span className={`w-5 h-5 rounded-full bg-yellow-400 border-4 ${isDark ? 'border-black' : 'border-gray-50'} block`} />
                  </motion.div>

                  {/* ── RIGHT SLOT ── */}
                  <div className="flex justify-start">
                    {!isLeft && <MilestoneCard milestone={milestone} isDark={isDark} side="right" />}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── MOBILE TIMELINE (below md) ── */}
        <div className="relative md:hidden pl-8">

          {/* Left border line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            viewport={{ once: true }}
            style={{ originY: 0 }}
            className={`absolute left-2.5 top-0 w-0.5 h-full ${
              isDark
                ? 'bg-gradient-to-b from-yellow-400/80 to-yellow-400/10'
                : 'bg-gradient-to-b from-yellow-500 to-yellow-300'
            }`}
          />

          <div className="space-y-10">
            {milestones.map((milestone, idx) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Dot */}
                <span className={`absolute -left-[1.65rem] top-4 w-4 h-4 rounded-full bg-yellow-400 border-2 ${isDark ? 'border-black' : 'border-gray-50'} z-10`} />

                <div className={`p-5 rounded-xl ${isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200 shadow-sm'}`}>
                  <p className="text-yellow-400 text-xs font-semibold tracking-widest mb-1">{milestone.year}</p>
                  <h4 className={`text-xl font-bold mb-1.5 ${isDark ? 'text-white' : 'text-black'}`}>{milestone.title}</h4>
                  <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{milestone.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

/* ─── Reusable card ─── */
function MilestoneCard({
  milestone,
  isDark,
  side,
}: {
  milestone: (typeof milestones)[number];
  isDark: boolean;
  side: 'left' | 'right';
}) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`relative max-w-xs w-full p-6 rounded-xl transition-shadow duration-300 ${
        isDark
          ? 'bg-white/5 border border-white/10 hover:border-yellow-400/40 hover:shadow-[0_0_24px_0_rgba(250,204,21,0.15)]'
          : 'bg-white border border-gray-200 shadow-sm hover:shadow-md hover:border-yellow-400/60'
      }`}
    >
      {/* Accent bar */}
      <span
        className={`absolute top-0 ${side === 'left' ? 'right-0 rounded-tr-xl rounded-br-xl' : 'left-0 rounded-tl-xl rounded-bl-xl'} w-1 h-full bg-yellow-400/60 rounded`}
      />

      <p className="text-yellow-400 text-xs font-semibold tracking-widest mb-2">{milestone.year}</p>
      <h4 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-black'}`}>
        {milestone.title}
      </h4>
      <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
        {milestone.description}
      </p>
    </motion.div>
  );
}