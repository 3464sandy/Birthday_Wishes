'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Confetti from 'react-confetti'
import BirthdayHero from '@/components/birthday-hero'
import QuotesCarousel from '@/components/quotes-carousel'
import Timeline from '@/components/timeline'
import WishesGallery from '@/components/wishes-gallery'
import PasswordProtection from '@/components/password-protection'

export default function Page() {
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 })
  const [showConfetti, setShowConfetti] = useState(false)
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    
    // Check if already unlocked
    const unlocked = localStorage.getItem('birthdayUnlocked') === 'true'
    setIsUnlocked(unlocked)
    setIsLoaded(true)
    
    if (unlocked) {
      setShowConfetti(true)
    }

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  if (!isLoaded) {
    return null
  }

  if (!isUnlocked) {
    return <PasswordProtection onUnlock={() => {
      setIsUnlocked(true)
      setShowConfetti(true)
    }} />
  }

  return (
    <main className="min-h-screen overflow-x-hidden">
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          numberOfPieces={200}
          recycle={false}
        />
      )}

      <BirthdayHero />

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="py-12 md:py-20"
      >
        <QuotesCarousel />
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="py-12 md:py-20 px-4"
      >
        <Timeline />
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <WishesGallery />
      </motion.section>

      {/* Floating elements */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="fixed bottom-10 left-10 text-4xl opacity-30 pointer-events-none"
      >
        🎈
      </motion.div>

      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
        className="fixed top-1/3 right-5 text-4xl opacity-30 pointer-events-none"
      >
        🎂
      </motion.div>

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, linear: true }}
        className="fixed bottom-1/4 right-10 text-3xl opacity-20 pointer-events-none"
      >
        ✨
      </motion.div>
    </main>
  )
}
