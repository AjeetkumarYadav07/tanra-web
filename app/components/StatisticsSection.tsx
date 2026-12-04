'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { Flame, Globe, GraduationCap, Sparkles } from 'lucide-react'

type StatEntry = {
  target: number
  suffix: string
  label: string
  icon: 'sparkles' | 'globe' | 'flame' | 'students'
}

const STATS: StatEntry[] = [
  { target: 15, suffix: '+', label: 'Years of Spiritual Practice', icon: 'sparkles' },
  { target: 30000, suffix: '+', label: 'Consultations Worldwide', icon: 'globe' },
  { target: 50, suffix: '+', label: 'Hand-prepared Tantric Products', icon: 'flame' },
  { target: 100, suffix: '+', label: 'Students Guided', icon: 'students' },
]

function StatIcon({ type }: { type: StatEntry['icon'] }) {
  switch (type) {
    case 'sparkles':
      return <Sparkles size={22} />
    case 'globe':
      return <Globe size={22} />
    case 'flame':
      return <Flame size={22} />
    case 'students':
      return <GraduationCap size={22} />
  }
}

function CountUpNumber({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const reduceMotion = useReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!active) return
    if (reduceMotion) {
      setValue(target)
      return
    }

    let rafId = 0
    const duration = 1800
    const start = performance.now()

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(eased * target))
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [active, target, reduceMotion])

  return (
    <div className="stat-value">
      {value.toLocaleString('en-US')}
      {suffix}
    </div>
  )
}

/**
 * Four statistics cards at the top of the Media & Statistics band,
 * animating all counters smoothly from 0 to their final values.
 */
export default function StatisticsSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })

  return (
    <section ref={ref} className="stats-section" aria-label="Practice statistics">
      <div className="stats-cards-grid">
        {STATS.map((stat) => (
          <div className="stat-card" key={stat.label}>
            <div className="stat-icon" aria-hidden="true">
              <StatIcon type={stat.icon} />
            </div>
            <div>
              <CountUpNumber target={stat.target} suffix={stat.suffix} active={inView} />
              <div className="stat-label">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
