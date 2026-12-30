import type { CSSProperties } from 'react'
import { motion } from 'motion/react'
import Reveal from '../../components/animations/Reveal'
import { fadeUp, stagger, viewportOnce } from '../../components/animations/variants'
import { skills } from '../../data/skills'
import './Skills.css'

// La couleur de chaque technologie est passée au CSS via --skill-color
const colorVar = (color: string) => ({ '--skill-color': color }) as CSSProperties

const allSkills = skills.flatMap((group) => group.items)

function Skills() {
  return (
    <section id="competences" className="section skills">
      <div className="container">
        <Reveal className="skills__header">
          <span className="skills__badge">Mes compétences</span>
          <h2 className="skills__title">
            Mon <span>expertise</span>
          </h2>
        </Reveal>

        <motion.div
          className="skills__grid"
          variants={stagger()}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {skills.map((group) => (
            <motion.div
              key={group.category}
              className="skills__card"
              variants={fadeUp}
              whileHover={{ y: -6 }}
            >
              <div className="skills__card-head">
                <span className="skills__icon" aria-hidden="true">
                  {group.icon}
                </span>
                <h3>{group.category}</h3>
                <span className="skills__count">{group.items.length}</span>
              </div>

              <ul className="skills__list">
                {group.items.map((skill, i) => (
                  <li key={skill.name} style={colorVar(skill.color)}>
                    <div className="skills__row">
                      <span className="skills__name">{skill.name}</span>
                      <span className="skills__level">{skill.level}%</span>
                    </div>
                    <div className="skills__bar">
                      {/* La barre se remplit quand la carte devient visible */}
                      <motion.span
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: skill.level / 100 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 + i * 0.08, ease: 'easeOut' }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <Reveal className="skills__tech">
          <p className="skills__tech-title">Technologies &amp; outils</p>
          <ul className="skills__chips">
            {allSkills.map((skill) => (
              <motion.li
                key={skill.name}
                style={colorVar(skill.color)}
                whileHover={{ y: -3, scale: 1.05 }}
              >
                {skill.name}
              </motion.li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

export default Skills
