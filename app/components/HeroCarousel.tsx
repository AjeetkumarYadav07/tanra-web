'use client'

import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

type OrbitItem = {
  src: string
  alt: string
  label: string
}

const ORBIT_ITEMS: OrbitItem[] = [
  {
    src: '/images/hero-priyanka.jpg',
    alt: 'Priyanka Bhatnagar — Spiritual practitioner and astrologer',
    label: 'PRIYANKA BHATNAGAR',
  },
  {
    src: '/images/hero-astrology.jpg',
    alt: 'Vedic astrology brass astrolabe and birth chart',
    label: 'JYOTISH · VEDIC ASTROLOGY',
  },
  {
    src: '/images/hero-meditation.jpg',
    alt: 'Meditative energy healing and spiritual presence',
    label: 'TANTRA & ENERGY HEALING',
  },
]

const SLOT_VARIANTS = {
  center: {
    x: '-50%',
    y: '-52%',
    scale: 1,
    zIndex: 4,
    opacity: 1,
    filter: 'saturate(1) brightness(1)',
  },
  right: {
    x: '8%',
    y: '-43%',
    scale: 0.72,
    zIndex: 3,
    opacity: 0.9,
    filter: 'saturate(0.84) brightness(0.94)',
  },
  left: {
    x: '-108%',
    y: '-43%',
    scale: 0.72,
    zIndex: 2,
    opacity: 0.9,
    filter: 'saturate(0.84) brightness(0.94)',
  },
}

const SLOT_ORDER: Array<'center' | 'right' | 'left'> = ['center', 'right', 'left']

/**
 * Circular astrology-inspired hero carousel rotating 3 images clockwise every 2 seconds:
 * centre -> right, right -> left, left -> centre.
 */
export default function HeroCarousel() {
  const reduceMotion = useReducedMotion()
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (reduceMotion) return
    const timer = window.setInterval(() => {
      setStep((prev) => (prev + 1) % ORBIT_ITEMS.length)
    }, 2000)
    return () => window.clearInterval(timer)
  }, [reduceMotion])

  return (
    <div className="hero-visual" aria-label="Astrology and spiritual practice showcase">
      {/* Outer rotating zodiac / celestial orbital ring */}
      <svg
        className="astrology-orbit-svg"
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="200"
          cy="200"
          r="188"
          stroke="rgba(135, 15, 43, 0.34)"
          strokeWidth="1"
          strokeDasharray="4 7"
        />
        <circle
          cx="200"
          cy="200"
          r="164"
          stroke="rgba(135, 15, 43, 0.28)"
          strokeWidth="1"
        />
        {Array.from({ length: 12 }).map((_, idx) => {
          const angle = (idx * 30 * Math.PI) / 180
          const r = (v: number) => Number(v.toFixed(2))
          const x1 = r(200 + Math.cos(angle) * 164)
          const y1 = r(200 + Math.sin(angle) * 164)
          const x2 = r(200 + Math.cos(angle) * 188)
          const y2 = r(200 + Math.sin(angle) * 188)
          const dotX = r(200 + Math.cos(angle + Math.PI / 12) * 176)
          const dotY = r(200 + Math.sin(angle + Math.PI / 12) * 176)
          return (
            <g key={idx}>
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="rgba(135, 15, 43, 0.32)"
                strokeWidth="1"
              />
              <circle cx={dotX} cy={dotY} r="2" fill="rgba(135, 15, 43, 0.45)" />
            </g>
          )
        })}
      </svg>

      {/* Counter-rotating inner celestial geometry */}
      <svg
        className="astrology-orbit-svg-inner"
        viewBox="0 0 300 300"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="150"
          cy="150"
          r="138"
          stroke="rgba(135, 15, 43, 0.24)"
          strokeWidth="1"
          strokeDasharray="2 6"
        />
        <polygon
          points="150,24 259,213 41,213"
          stroke="rgba(135, 15, 43, 0.22)"
          strokeWidth="1"
        />
        <polygon
          points="150,276 41,87 259,87"
          stroke="rgba(135, 15, 43, 0.2)"
          strokeWidth="1"
        />
      </svg>

      <div className="hero-carousel-stage">
        {ORBIT_ITEMS.map((item, idx) => {
          const slotIndex = (idx + step) % ORBIT_ITEMS.length
          const slot = SLOT_ORDER[slotIndex]
          const isCenter = slot === 'center'

          return (
            <motion.div
              key={item.src}
              className={`hero-orbit-card ${isCenter ? 'is-center' : 'is-side'}`}
              initial={false}
              animate={SLOT_VARIANTS[slot]}
              transition={{
                duration: reduceMotion ? 0 : 0.85,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() => {
                if (!isCenter) {
                  setStep((3 - idx) % 3)
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={item.label}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setStep((3 - idx) % 3)
                }
              }}
            >
              <img
                src={item.src}
                alt={item.alt}
                decoding="async"
                loading="eager"
              />
              <motion.span
                className="hero-orbit-pill"
                animate={{ opacity: isCenter ? 1 : 0, y: isCenter ? 0 : 6 }}
                transition={{ duration: 0.35 }}
              >
                {item.label}
              </motion.span>
            </motion.div>
          )
        })}
      </div>

      <div className="hero-image-note">THOUGHTFUL GUIDANCE · PERSONAL PRACTICE</div>
    </div>
  )
}
