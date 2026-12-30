import { motion } from 'motion/react'
import SectionTitle from '../../components/ui/SectionTitle'
import { fadeUp, stagger, viewportOnce } from '../../components/animations/variants'
import { languages } from '../../data/languages'
import './Languages.css'

function Languages() {
  if (languages.length === 0) return null

  return (
    <section id="langues" className="section">
      <div className="container">
        <SectionTitle title="Langues" />
        <motion.ul
          className="languages"
          variants={stagger()}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {languages.map((lang) => (
            <motion.li key={lang.name} variants={fadeUp}>
              <strong>{lang.name}</strong>
              <span>{lang.level}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}

export default Languages
