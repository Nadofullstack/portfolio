import { useEffect } from 'react'
import { motion } from 'motion/react'
import { profile } from '../../data/profile'
import './Intro.css'

interface IntroProps {
  onFinish: () => void
}

// Moments clés en secondes : apparition, puis 3 pulsations, puis une courte pause
const appear = 0.5
const pulse = 0.6 // durée d'une pulsation
const pulseStarts = [0.6, 1.2, 1.8]
const peak = 0.18 // moment du gonflement dans une pulsation
const total = 2.4 + 0.3 // fin de la 3e pulsation + pause

const keyTimes = [0, appear, ...pulseStarts.flatMap((s) => [s, s + peak, s + pulse]), total]
const scales = [0, 1, ...pulseStarts.flatMap(() => [1, 1.28, 1]), 1]
const times = keyTimes.map((t) => t / total)

function Intro({ onFinish }: IntroProps) {
  // Empêche le défilement pendant l'intro
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <motion.div
      className="intro"
      aria-hidden="true"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="intro__logo">
        {/* Une onde qui s'éclate à chaque pulsation */}
        {pulseStarts.map((start) => (
          <motion.span
            key={start}
            className="intro__ring"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: [0.8, 4], opacity: [0.9, 0] }}
            transition={{ delay: start + peak, duration: 1.1, ease: 'easeOut' }}
          />
        ))}

        <motion.span
          className="intro__letter"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: scales, opacity: [0, 1, ...scales.slice(2).map(() => 1)] }}
          transition={{ duration: total, times, ease: 'easeInOut' }}
          onAnimationComplete={onFinish}
        >
          N
        </motion.span>
      </div>

      <motion.p
        className="intro__name"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6, ease: 'easeOut' }}
      >
        {profile.name}
      </motion.p>
    </motion.div>
  )
}

export default Intro
