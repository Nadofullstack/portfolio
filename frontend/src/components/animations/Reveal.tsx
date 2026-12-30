import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { fadeUp, viewportOnce } from './variants'

interface RevealProps {
  children: ReactNode
  className?: string
}

// Fait apparaître son contenu au défilement
function Reveal({ children, className }: RevealProps) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {children}
    </motion.div>
  )
}

export default Reveal
