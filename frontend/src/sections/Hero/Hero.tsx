import { motion } from 'motion/react'
import Button from '../../components/ui/Button'
import { fadeUp, stagger } from '../../components/animations/variants'
import { profile } from '../../data/profile'
import CodeBackground from './CodeBackground'
import './Hero.css'

interface HeroProps {
  /** Passe à true à la fin de l'intro */
  ready: boolean
}

function Hero({ ready }: HeroProps) {
  return (
    <section id="accueil" className="hero">
      <CodeBackground />

      {/* Les éléments apparaissent l'un après l'autre, pendant que l'intro remonte */}
      <motion.div
        className="container hero__inner"
        variants={stagger(0.15, 0.35)}
        initial="hidden"
        animate={ready ? 'visible' : 'hidden'}
      >
        <motion.p variants={fadeUp} className="hero__status">
          {profile.status}
        </motion.p>
        <motion.p variants={fadeUp} className="hero__hello">
          Bonjour, je suis
        </motion.p>
        <motion.h1 variants={fadeUp} className="hero__name">
          {profile.name}
        </motion.h1>
        <motion.p variants={fadeUp} className="hero__role">
          {profile.role}
        </motion.p>
        <motion.p variants={fadeUp} className="hero__intro">
          {profile.tagline}
        </motion.p>
        <motion.div variants={fadeUp} className="hero__actions">
          <Button href="#projets">Voir mes projets</Button>
          <Button href={profile.cvUrl} variant="outline" download>
            Télécharger mon CV
          </Button>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
