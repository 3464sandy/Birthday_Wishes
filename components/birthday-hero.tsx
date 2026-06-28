'use client'

import { motion } from 'framer-motion'

const BirthdayHero = () => {
  const birthDate = new Date('2026-06-29')
  const today = new Date('2026-06-28')
  const daysUntil = Math.ceil(
    (birthDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  )

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section className="min-h-screen flex items-center justify-center px-4 pt-20 relative overflow-hidden">
      {/* Animated background shapes */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.4, 0.3],
          }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
          className="absolute bottom-20 right-10 w-80 h-80 bg-pink-300 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="text-center z-10 max-w-4xl"
      >
        {/* Header tagline */}
        <motion.div variants={itemVariants} className="mb-6">
          <p className="text-sm md:text-lg font-semibold text-purple-700 tracking-widest uppercase">
            A Friend with Birthday Mixed-Up Quotes
          </p>
        </motion.div>

        {/* Sparkle decorations */}
        <motion.div
          variants={itemVariants}
          className="mb-8 flex justify-center gap-4 text-5xl"
        >
          <motion.span
            animate={{ rotate: 360, scale: [1, 1.2, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            ✨
          </motion.span>
          <motion.span
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🎉
          </motion.span>
          <motion.span
            animate={{ rotate: -360, scale: [1, 1.2, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            ✨
          </motion.span>
        </motion.div>

        {/* Main heading - Happy Birthday Varsha */}
        <motion.h1 variants={itemVariants} className="text-6xl md:text-8xl font-black mb-8">
          <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-500 bg-clip-text text-transparent">
            Happy Birthday
          </span>
          <br />
          <span className="bg-gradient-to-r from-red-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">
            Varsha! 💜
          </span>
        </motion.h1>

        {/* Date */}
        <motion.div variants={itemVariants} className="mb-8">
          <p className="text-xl md:text-2xl text-gray-700 font-semibold">
            June 29, 2026
          </p>
        </motion.div>

        {/* Countdown */}
        <motion.div variants={itemVariants} className="mb-12">
          {daysUntil > 0 ? (
            <motion.p
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-lg md:text-xl bg-white/60 backdrop-blur-sm px-8 py-3 rounded-full inline-block text-purple-700 font-bold"
            >
              Only {daysUntil} day{daysUntil !== 1 ? 's' : ''} away! 🎊
            </motion.p>
          ) : (
            <motion.p
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-lg md:text-xl bg-white/60 backdrop-blur-sm px-8 py-3 rounded-full inline-block text-pink-700 font-bold"
            >
              It&apos;s Your Special Day! 🎈
            </motion.p>
          )}
        </motion.div>

        {/* Message from friend */}
        <motion.div variants={itemVariants} className="mb-10">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="bg-gradient-to-r from-purple-100 to-pink-100 backdrop-blur-sm px-8 py-6 rounded-2xl inline-block border-2 border-purple-300"
          >
            <p className="text-lg md:text-xl text-gray-800 font-bold mb-2">
              With love and warm wishes
            </p>
            <p className="text-base md:text-lg text-gray-700 italic">
              From your friend, Sandeep Gupta 💝
            </p>
          </motion.div>
        </motion.div>

        {/* Subtitle with inspiring message */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed font-medium"
        >
          &quot;Life is a beautiful journey, and today marks another chapter of your adventure. 
          May your days be filled with laughter, your heart with courage, and your dreams with endless possibilities. 
          You deserve all the happiness in the world, Varsha!&quot;
        </motion.p>

        {/* Scroll indicator */}
        <motion.div
          variants={itemVariants}
          className="mt-16 flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-gray-600"
          >
            <p className="text-sm font-semibold mb-2">Scroll to explore</p>
            <svg
              className="w-6 h-6 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default BirthdayHero
