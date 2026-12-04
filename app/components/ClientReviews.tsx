'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

type Review = {
  id: number
  quote: string
  name: string
  role: string
  avatar: string
}

const REVIEWS: Review[] = [
  {
    id: 1,
    quote:
      '“Working with Priyanka Bhatnagar brought a calm clarity I had been searching for months. Her astrology reading felt deeply personal, practical, and reassuring—I walked away knowing my next step.”',
    name: 'Priya Sharma',
    role: 'Marketing Director, Wellness Brand',
    avatar: '/images/review-priya.jpg',
  },
  {
    id: 2,
    quote:
      '“Every detail of Priyanka’s guidance feels grounded and sincere. From my birth chart consultation to the hand-prepared Rudraksha mala, the care and intention behind her practice are unmistakable.”',
    name: 'Rohan Malhotra',
    role: 'Architect & Founder, New Delhi',
    avatar: '/images/review-rohan.jpg',
  },
  {
    id: 3,
    quote:
      '“The tarot and energy healing session gave me quiet space to hear my own intuition again. Gentle, insightful, and completely free of fear-based noise—truly transformative.”',
    name: 'Ananya Verma',
    role: 'Creative Producer, Mumbai',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=320&q=85',
  },
]

/**
 * Minimal centered Client Reviews section replacing the previous testimonial block.
 */
export default function ClientReviews() {
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (reduceMotion) return
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % REVIEWS.length)
    }, 5200)
    return () => window.clearInterval(timer)
  }, [reduceMotion])

  const current = REVIEWS[active]

  return (
    <section className="reviews-section section-pad" aria-label="Client reviews">
      <div className="reviews-container">
        <h2 className="reviews-heading">
          What a moment of <em>clarity</em> can hold.
        </h2>

        <div className="reviews-card">
          <div className="reviews-bubble-icon" aria-hidden="true">
            <svg viewBox="0 0 36 32" width="38" height="34" fill="none">
              <path
                d="M6 3h24a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H14.5L7.5 30V25H6a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Z"
                stroke="#E6B05C"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="14" r="1.6" fill="#E6B05C" />
              <circle cx="18" cy="14" r="1.6" fill="#E6B05C" />
              <circle cx="24" cy="14" r="1.6" fill="#E6B05C" />
            </svg>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="reviews-slide"
            >
              <p className="reviews-quote">{current.quote}</p>
              <div className="reviews-author">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="reviews-avatar"
                  loading="lazy"
                  decoding="async"
                />
                <strong className="reviews-name">{current.name}</strong>
                <span className="reviews-role">{current.role}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="reviews-dots" role="tablist" aria-label="Select client review">
          {REVIEWS.map((review, index) => (
            <button
              key={review.id}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-label={`View review by ${review.name}`}
              className={`reviews-dot ${index === active ? 'active' : ''}`}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
