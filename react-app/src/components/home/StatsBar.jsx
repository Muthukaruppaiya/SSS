import { useEffect, useRef, useState } from 'react'

const STATS = [
  { target: 30, suffix: '+', label: 'Years of Service' },
  { target: 12, suffix: '', label: 'Active Service Wings' },
  { target: 0, suffix: '%', label: 'Donations Accepted' },
  { target: 25, suffix: 'K+', label: 'Daily Visitors' },
]

function useCountUp(target, active) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!active) return undefined
    let start = 0
    const duration = 1400
    const startTime = performance.now()
    let raf
    const tick = (now) => {
      const p = Math.min(1, (now - startTime) / duration)
      const eased = 1 - (1 - p) ** 3
      setValue(Math.round(start + (target - start) * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, active])
  return value
}

function StatCard({ target, suffix, label, delay }) {
  const ref = useRef(null)
  const [active, setActive] = useState(false)
  const value = useCountUp(target, active)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setActive(true), delay)
          obs.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [delay])

  return (
    <div className="stat-card fade-in" ref={ref}>
      <span className="stat-num">
        {value}
        {suffix}
      </span>
      <span className="stat-lbl">{label}</span>
    </div>
  )
}

export default function StatsBar() {
  return (
    <div className="stats-bar">
      <div className="stats-glass-panel">
        {STATS.map((s, i) => (
          <StatCard key={s.label} {...s} delay={i * 80} />
        ))}
      </div>
    </div>
  )
}
