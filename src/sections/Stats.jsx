import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { stats } from '../data/stats'

function AnimatedStat({ stat, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.6 })
  const reduceMotion = useReducedMotion()
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return undefined
    const controls = animate(0, stat.value, {
      duration: reduceMotion ? 0 : 1.15,
      delay: index * 0.12,
      ease: 'easeOut',
      onUpdate: (value) => setCount(Math.round(value)),
    })
    return () => controls.stop()
  }, [index, isInView, reduceMotion, stat.value])

  return (
    <div className="journey-stat" ref={ref}>
      <strong aria-label={`${stat.value}${stat.suffix}`}>{count}{stat.suffix}</strong>
      <span>{stat.label}</span>
    </div>
  )
}

export default function Stats() {
  return (
    <div className="journey-stats-wrap">
      <div className="journey-stats-heading"><p className="eyebrow">CAREEREZI PROFILE</p><span>A snapshot of practice so far</span></div>
      <div className="journey-stats">
        {stats.map((stat, index) => <AnimatedStat key={stat.label} stat={stat} index={index} />)}
      </div>
    </div>
  )
}
