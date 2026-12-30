import { motion } from 'motion/react'
import { fadeUp } from '../../components/animations/variants'
import type { Project } from '../../types'

interface ProjectCardProps {
  project: Project
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.article
      className="project-card"
      variants={fadeUp}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      {project.image ? (
        <img
          src={project.image}
          alt={`Capture d'écran de ${project.title}`}
          className="project-card__image"
        />
      ) : (
        <div className="project-card__image project-card__image--empty">
          Capture d'écran
        </div>
      )}
      <div className="project-card__body">
        <h3>{project.title}</h3>
        <p className="project-card__problem">{project.problem}</p>
        <p className="project-card__role">
          <strong>Mon rôle :</strong> {project.role}
        </p>
        <ul className="project-card__tags" aria-label="Technologies utilisées">
          {project.technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <div className="project-card__links">
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noreferrer">
              Voir la démo
            </a>
          )}
          {project.codeUrl && (
            <a href={project.codeUrl} target="_blank" rel="noreferrer">
              Voir le code
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default ProjectCard
