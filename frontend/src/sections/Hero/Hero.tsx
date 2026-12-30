import { motion } from 'motion/react'
import { fadeUp, stagger } from '../../components/animations/variants'
import { ArrowRightIcon, DownloadIcon, SparkleIcon } from '../../components/ui/icons'
import { profile } from '../../data/profile'
import { projects } from '../../data/projects'
import { skills } from '../../data/skills'
import CodeBackground from './CodeBackground'
import './Hero.css'

// Chiffres calculés à partir de tes données (jamais inventés)
const stats = [
  { value: `${skills.flatMap((g) => g.items).length}`, label: 'Technologies' },
  { value: `${projects.length}`, label: 'Projets' },
  { value: '2e', label: 'Année d’alternance' },
]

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
        variants={stagger(0.14, 0.35)}
        initial="hidden"
        animate={ready ? 'visible' : 'hidden'}
      >
        <motion.p variants={fadeUp} className="hero__badge">
          <SparkleIcon width={15} height={15} />
          {profile.status}
        </motion.p>

        <motion.p variants={fadeUp} className="hero__hello">
          Bonjour, je suis <strong>{profile.name}</strong>
        </motion.p>

        <motion.h1 variants={fadeUp} className="hero__title">
          {profile.heroTitle}
          <span>{profile.heroHighlight}</span>
        </motion.h1>

        <motion.p variants={fadeUp} className="hero__intro">
          {profile.tagline}
        </motion.p>

        <motion.div variants={fadeUp} className="hero__actions">
          <motion.a
            href="#projets"
            className="hero__btn hero__btn--primary"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
          >
            Voir mes projets <ArrowRightIcon width={18} height={18} />
          </motion.a>
          <motion.a
            href={profile.cvUrl}
            download
            className="hero__btn hero__btn--ghost"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
          >
            <DownloadIcon width={18} height={18} /> Télécharger mon CV
          </motion.a>
        </motion.div>

        <motion.ul variants={fadeUp} className="hero__stats">
          {stats.map((s) => (
            <li key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </motion.ul>
      </motion.div>

      {/* Petite souris qui invite à faire défiler */}
      <motion.a
        href="#projets"
        className="hero__scroll"
        aria-label="Faire défiler vers les projets"
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
      >
        <span />
      </motion.a>
    </section>
  )
}

export default Hero
