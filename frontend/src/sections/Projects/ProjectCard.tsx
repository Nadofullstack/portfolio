import { motion } from 'motion/react'
import { CodeIcon, ExternalLinkIcon } from '../../components/ui/icons'
import type { Project } from '../../types'

// Nombre de technologies affichées sur une carte avant « +N »
const MAX_TAGS = 5

export type ProjectView = 'grid' | 'columns' | 'list'

interface ProjectCardProps {
  project: Project
  view: ProjectView
}

const statusLabel = { 'en-ligne': 'En ligne', 'en-cours': 'En cours' }

function ProjectCard({ project, view }: ProjectCardProps) {
  const tags = project.technologies.slice(0, MAX_TAGS)
  const extra = project.technologies.length - tags.length

  return (
    <motion.article
      layout
      className={`project-card project-card--${view}`}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92 }}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 260, damping: 26 }}
    >
      <motion.div layout="position" className="project-card__media">
        {project.image ? (
          <img
            src={project.image}
            alt={`Capture d'écran de ${project.title}`}
            className="project-card__image"
            loading="lazy"
          />
        ) : (
          <div className="project-card__image project-card__image--empty">Capture d'écran</div>
        )}
      </motion.div>

      <motion.div layout="position" className="project-card__body">
        <div className="project-card__badges">
          {project.featured && <span className="badge badge--featured">★ À la une</span>}
          <span className="badge">{project.category}</span>
          <span className={`badge badge--${project.status}`}>{statusLabel[project.status]}</span>
        </div>

        <h3>{project.title}</h3>
        <p className="project-card__problem">{project.problem}</p>
        <p className="project-card__role">
          <strong>Mon rôle :</strong> {project.role}
        </p>

        <ul className="project-card__tags" aria-label="Technologies utilisées">
          {tags.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
          {extra > 0 && <li className="project-card__tags-more">+{extra}</li>}
        </ul>

        <div className="project-card__links">
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noreferrer" className="project-card__link--main">
              Voir le site <ExternalLinkIcon width={15} height={15} />
            </a>
          )}
          {project.codeUrl && (
            <a href={project.codeUrl} target="_blank" rel="noreferrer">
              <CodeIcon width={15} height={15} /> Code
            </a>
          )}
        </div>
      </motion.div>
    </motion.article>
  )
}

export default ProjectCard
