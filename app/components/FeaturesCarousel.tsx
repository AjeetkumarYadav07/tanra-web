'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export type FeatureItem = {
  num: string
  name: string
  sub: string
  text: string
  image: string
  alt: string
}

const FEATURES: FeatureItem[] = [
  {
    num: '01',
    name: 'Astrology',
    sub: 'A map for the moment you are in',
    text: 'Explore patterns, planetary timing, and life direction through a thoughtful reading of your Vedic birth chart.',
    image: '/images/feature-astrology.jpg',
    alt: 'Ornate brass celestial zodiac wheel and Vedic birth chart on sunlit parchment',
  },
  {
    num: '02',
    name: 'Tarot',
    sub: 'Make room for a new perspective',
    text: 'A reflective, intuitive reading designed to bring clarity and calm to the questions sitting with you right now.',
    image: '/images/feature-tarot.jpg',
    alt: 'Artisanal gold-foil tarot cards laid out on warm cream silk beside marigold blossoms',
  },
  {
    num: '03',
    name: 'Tantra',
    sub: 'Presence, connection, and energy',
    text: 'Rooted spiritual guidance and sacred ritual practices for a more grounded, embodied relationship with yourself.',
    image: '/images/feature-tantra.jpg',
    alt: 'Sacred meditative altar with warm brass diya lamps, rudraksha mala, and marigold flowers',
  },
  {
    num: '04',
    name: 'Energy healing',
    sub: 'Return to a quieter centre',
    text: 'Gentle, restorative energy work and sound balance to support inner stillness, emotional renewal, and alignment.',
    image: '/images/feature-healing.jpg',
    alt: 'Warm sunlit energy healing studio with hammered Tibetan brass singing bowl and natural quartz crystals',
  },
]

/**
 * Automatic features / specialist showcase carousel.
 * Displays each feature description above a centered 90%-width visual stage.
 */
export default function FeaturesCarousel({
  onSelectService,
}: {
  onSelectService: (serviceName: string) => void
}) {
  const reduceMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (reduceMotion) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % FEATURES.length)
    }, 4000)
    return () => window.clearInterval(timer)
  }, [reduceMotion])

  const current = FEATURES[activeIndex]

  return (
    <div className="services-carousel-wrap">
      {/* Subtle specialty selector pills (auto-advances without user interaction) */}
      <div className="feature-pills" role="tablist" aria-label="Spiritual specialties">
        {FEATURES.map((item, index) => (
          <button
            key={item.num}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            className={`feature-pill ${index === activeIndex ? 'active' : ''}`}
            onClick={() => setActiveIndex(index)}
          >
            <span>{item.num}</span>
            {item.name}
          </button>
        ))}
      </div>

      {/* Feature description displayed above its respective image */}
      <div className="feature-description-box">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.num}
            initial={reduceMotion ? false : { opacity: 0, x: 48 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: -48 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="feature-sub">
              {current.num} · {current.sub}
            </div>
            <h3 className="feature-title">{current.name}</h3>
            <p className="feature-text">{current.text}</p>
            <button
              type="button"
              onClick={() => onSelectService(current.name)}
              className="under-link"
            >
              Explore this service <ArrowUpRight size={15} />
            </button>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Centered ~90%-width main showcase image below the description (moves right -> left) */}
      <div className="feature-stage">
        <div className="feature-frame">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.image}
              style={{ position: 'absolute', inset: 0 }}
              initial={reduceMotion ? false : { opacity: 0, x: 90, scale: 1.02 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, x: -90, scale: 0.99 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={current.image}
                alt={current.alt}
                loading="lazy"
                decoding="async"
              />
            </motion.div>
          </AnimatePresence>

          <div className="feature-frame-scrim" />
          <div className="feature-frame-badge">
            {current.num} / 0{FEATURES.length} · SPECIALIST PRACTICE
          </div>
          <div className="feature-frame-caption">
            <div>
              <strong>{current.name}</strong>
              <span>{current.sub}</span>
            </div>
            <button
              type="button"
              className="button primary"
              onClick={() => onSelectService(current.name)}
            >
              Book {current.name} <ArrowUpRight size={15} />
            </button>
          </div>
        </div>

        <div className="feature-dots" aria-hidden="true">
          {FEATURES.map((item, idx) => (
            <button
              key={item.num}
              type="button"
              tabIndex={-1}
              className={`feature-dot ${idx === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
