import { motion } from 'motion/react'
import SectionTitle from '../../components/ui/SectionTitle'
import ProjectCard from './ProjectCard'
import { stagger, viewportOnce } from '../../components/animations/variants'
import { projects } from '../../data/projects'
import './Projects.css'

function Projects() {
  return (
    <section id="projets" className="section">
      <div className="container">
        <SectionTitle title="Projets" subtitle="Quelques réalisations" />
        <motion.div
          className="projects__grid"
          variants={stagger()}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
