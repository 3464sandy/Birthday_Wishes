'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const WishesGallery = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  const wishes = [
    {
      emoji: '🎈',
      title: 'Dreams Come True',
      description: 'May every dream you hold dear find its way into reality this year'
    },
    {
      emoji: '💝',
      title: 'Boundless Love',
      description: 'Surrounded by love from everyone whose life you have touched'
    },
    {
      emoji: '🌺',
      title: 'Eternal Bloom',
      description: 'Growing more beautiful and radiant with each passing moment'
    },
    {
      emoji: '🎵',
      title: 'Joyful Moments',
      description: 'Every day filled with laughter, music, and pure happiness'
    },
    {
      emoji: '🏆',
      title: 'Success & Glory',
      description: 'Achieving all your goals and shining brighter than ever before'
    },
    {
      emoji: '✈️',
      title: 'New Adventures',
      description: 'Exploring new horizons and creating unforgettable memories'
    },
    {
      emoji: '🌟',
      title: 'Inner Peace',
      description: 'Finding serenity and contentment in all that you do'
    },
    {
      emoji: '🎁',
      title: 'Precious Moments',
      description: 'Cherishing every second with loved ones and creating bonds'
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section className="w-full px-4 md:px-8 py-12 md:py-20">
      <div className="max-w-6xl mx-auto">
        {/* Section title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-center mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
        >
          Wishes for Varsha
        </motion.h2>
        <p className="text-center text-gray-600 mb-12 text-lg">A collection of heartfelt blessings for your special day</p>

        {/* Wishes grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {wishes.map((wish, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              className="h-full"
            >
              <motion.div
                whileHover={{ y: -10, scale: 1.05 }}
                className="relative bg-gradient-to-br from-white/80 to-white/60 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/50 h-full cursor-pointer group overflow-hidden"
              >
                {/* Animated background */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredCard === index ? 1 : 0 }}
                  className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-2xl"
                  transition={{ duration: 0.3 }}
                />

                <div className="relative z-10">
                  {/* Emoji */}
                  <motion.div
                    animate={{ rotate: hoveredCard === index ? 360 : 0, scale: hoveredCard === index ? 1.2 : 1 }}
                    transition={{ duration: 0.6 }}
                    className="text-5xl mb-4 inline-block"
                  >
                    {wish.emoji}
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 group-hover:bg-clip-text transition-all duration-300">
                    {wish.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-700 transition-colors">
                    {wish.description}
                  </p>

                  {/* Decorative line */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: hoveredCard === index ? 1 : 0 }}
                    className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500 origin-left"
                    transition={{ duration: 0.4 }}
                  />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Final message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mt-16"
        >
          <div className="bg-white/70 backdrop-blur-md rounded-3xl p-8 shadow-lg border border-white/50 max-w-2xl mx-auto">
            <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-red-500 bg-clip-text text-transparent mb-4">
              Today and Always...
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              May your birthday be as special as you are, filled with love, laughter, and all the things that make life beautiful. 
              Here&apos;s to celebrating YOU—an amazing soul who deserves nothing but the absolute best! 🎉💜
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default WishesGallery
