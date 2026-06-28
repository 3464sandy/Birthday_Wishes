'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const QuotesCarousel = () => {
  const quotes = [
    {
      text: "Life is a journey, and today marks another year of beautiful chapters in your story. May you write each one with courage, joy, and endless possibilities.",
      author: "For Varsha",
      icon: "📖"
    },
    {
      text: "You have a heart of gold and a spirit that inspires everyone around you. Here's to celebrating not just your birthday, but the incredible person you are.",
      author: "With admiration",
      icon: "💛"
    },
    {
      text: "Every year older, you become wiser, kinder, and more beautiful. Thank you for being the light in our lives.",
      author: "From friends",
      icon: "✨"
    },
    {
      text: "The world is brighter because you're in it. May this year bring you as much happiness as you bring to everyone around you.",
      author: "Special wishes",
      icon: "🌟"
    },
    {
      text: "Growth isn't measured by the number of candles on your cake, but by the love in your heart and the dreams in your eyes. Keep shining!",
      author: "Inspiring thought",
      icon: "🌈"
    },
    {
      text: "You are not just a year older today—you are a year bolder, stronger, and more amazing. Celebrate yourself, because the world celebrates you!",
      author: "Motivating message",
      icon: "🚀"
    }
  ]

  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((current + 1) % quotes.length)
  const prev = () => setCurrent((current - 1 + quotes.length) % quotes.length)

  return (
    <section className="w-full px-4 md:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Section title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-center mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
        >
          Quotes & Wishes
        </motion.h2>
        <p className="text-center text-gray-600 mb-12 text-lg">Celebrating the essence of Varsha</p>

        {/* Quotes carousel */}
        <div className="relative bg-white/70 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl border border-white/50">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="min-h-[300px] flex flex-col justify-center"
            >
              {/* Quote Icon */}
              <div className="text-6xl mb-6 text-center">
                {quotes[current].icon}
              </div>

              {/* Quote text */}
              <p className="text-2xl md:text-3xl text-gray-800 font-semibold text-center mb-8 leading-relaxed">
                &quot;{quotes[current].text}&quot;
              </p>

              {/* Author */}
              <p className="text-center text-purple-600 font-bold text-lg">
                — {quotes[current].author}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Navigation buttons */}
          <div className="flex justify-between items-center mt-8">
            <button
              onClick={prev}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white p-3 rounded-full transition-all duration-300 transform hover:scale-110 shadow-lg"
              aria-label="Previous quote"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Progress dots */}
            <div className="flex gap-2">
              {quotes.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`h-3 rounded-full transition-all duration-300 ${
                    index === current
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 w-8'
                      : 'bg-gray-300 hover:bg-gray-400 w-3'
                  }`}
                  aria-label={`Go to quote ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white p-3 rounded-full transition-all duration-300 transform hover:scale-110 shadow-lg"
              aria-label="Next quote"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Quote counter */}
          <p className="text-center text-gray-500 mt-6 text-sm">
            {current + 1} / {quotes.length}
          </p>
        </div>
      </div>
    </section>
  )
}

export default QuotesCarousel
