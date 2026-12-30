import Reveal from '../animations/Reveal'
import './SectionHeader.css'

interface SectionHeaderProps {
  badge: string
  /** Début du titre, en couleur normale */
  title: string
  /** Fin du titre, en dégradé */
  highlight: string
  subtitle?: string
}

// En-tête de section : badge + titre avec un mot en dégradé + sous-titre
function SectionHeader({ badge, title, highlight, subtitle }: SectionHeaderProps) {
  return (
    <Reveal className="section-header">
      <span className="section-header__badge">{badge}</span>
      <h2 className="section-header__title">
        {title} <span>{highlight}</span>
      </h2>
      {subtitle && <p className="section-header__subtitle">{subtitle}</p>}
    </Reveal>
  )
}

export default SectionHeader
