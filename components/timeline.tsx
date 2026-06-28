'use client'

import { motion } from 'framer-motion'

const Timeline = () => {
  const milestones = [
    {
      year: '🌟',
      title: 'A Star is Born',
      description: 'Celebrating the beginning of an extraordinary life filled with endless potential and warmth',
      color: 'from-purple-500 to-pink-500'
    },
    {
      year: '💪',
      title: 'Growing Strong',
      description: 'Building character, wisdom, and resilience with every passing year and experience',
      color: 'from-pink-500 to-red-500'
    },
    {
      year: '🎯',
      title: 'Achieving Dreams',
      description: 'Turning aspirations into reality and inspiring others with your dedication and passion',
      color: 'from-red-500 to-orange-500'
    },
    {
      year: '👑',
      title: 'Becoming Legendary',
      description: 'Creating an impact that matters, leaving a legacy of kindness and love wherever you go',
      color: 'from-orange-500 to-yellow-500'
    },
    {
      year: '🌈',
      title: 'Your Best Yet',
      description: 'This year promises to be filled with joy, success, and moments that take your breath away',
      color: 'from-yellow-500 to-purple-500'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <section className="w-full max-w-5xl mx-auto">
      {/* Section title */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl font-bold text-center mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
      >
        Your Journey
      </motion.h2>
      <p className="text-center text-gray-600 mb-12 text-lg">Milestones of a beautiful life</p>

      {/* Timeline */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative"
      >
        {/* Vertical line */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 via-pink-500 to-orange-500 transform -translate-x-1/2" />

        {/* Timeline items */}
        <div className="space-y-12 md:space-y-16">
          {milestones.map((milestone, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              {/* Content */}
              <div className="flex-1">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50"
                >
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {milestone.description}
                  </p>
                </motion.div>
              </div>

              {/* Timeline dot */}
              <div className="hidden md:flex justify-center">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className={`w-16 h-16 rounded-full bg-gradient-to-r ${milestone.color} flex items-center justify-center text-3xl shadow-lg ring-4 ring-white`}
                >
                  {milestone.year}
                </motion.div>
              </div>

              {/* Mobile dot */}
              <div className="md:hidden">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  className={`w-12 h-12 rounded-full bg-gradient-to-r ${milestone.color} flex items-center justify-center text-2xl shadow-lg ring-4 ring-white flex-shrink-0`}
                >
                  {milestone.year}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Bottom accent */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-center mt-16"
      >
        <div className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg">
          Here&apos;s to infinite more beautiful years! 🎂
        </div>
      </motion.div>
    </section>
  )
}

export default Timeline
