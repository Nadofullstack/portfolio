import Reveal from '../animations/Reveal'
import './SectionTitle.css'

interface SectionTitleProps {
  title: string
  subtitle?: string
}

function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return (
    <Reveal className="section-title">
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </Reveal>
  )
}

export default SectionTitle
