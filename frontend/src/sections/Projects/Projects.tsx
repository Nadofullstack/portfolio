import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import SectionHeader from '../../components/ui/SectionHeader'
import Reveal from '../../components/animations/Reveal'
import { ColumnsIcon, GridIcon, ListIcon } from '../../components/ui/icons'
import ProjectFilters from './ProjectFilters'
import ProjectCard, { type ProjectView } from './ProjectCard'
import { projects } from '../../data/projects'
import type { ProjectCategory } from '../../types'
import './Projects.css'

// Listes construites une seule fois à partir des projets
const categories = [...new Set(projects.map((p) => p.category))].sort()
const technologies = [...new Set(projects.flatMap((p) => p.technologies))].sort((a, b) =>
  a.localeCompare(b, 'fr'),
)

const views: { id: ProjectView; label: string; icon: ReactNode }[] = [
  { id: 'grid', label: 'Grille', icon: <GridIcon width={18} height={18} /> },
  { id: 'columns', label: 'Deux colonnes', icon: <ColumnsIcon width={18} height={18} /> },
  { id: 'list', label: 'Liste', icon: <ListIcon width={18} height={18} /> },
]

// Le visiteur retrouve l'affichage qu'il avait choisi
const VIEW_KEY = 'portfolio-projects-view'
const savedView = (): ProjectView => {
  const value = localStorage.getItem(VIEW_KEY)
  return value === 'columns' || value === 'list' ? value : 'grid'
}

function Projects() {
  const [view, setView] = useState<ProjectView>(savedView)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<ProjectCategory | ''>('')
  const [selectedTechs, setSelectedTechs] = useState<string[]>([])

  const changeView = (next: ProjectView) => {
    setView(next)
    localStorage.setItem(VIEW_KEY, next)
  }

  const toggleTech = (tech: string) =>
    setSelectedTechs((current) =>
      current.includes(tech) ? current.filter((t) => t !== tech) : [...current, tech],
    )

  const reset = () => {
    setSearch('')
    setCategory('')
    setSelectedTechs([])
  }

  const query = search.trim().toLowerCase()
  const filtered = projects.filter(
    (p) =>
      (!query || p.title.toLowerCase().includes(query)) &&
      (!category || p.category === category) &&
      // le projet doit utiliser au moins une des technologies choisies
      (selectedTechs.length === 0 || selectedTechs.some((t) => p.technologies.includes(t))),
  )

  const activeCount = (query ? 1 : 0) + (category ? 1 : 0) + selectedTechs.length

  return (
    <section id="projets" className="section">
      <div className="container">
        <SectionHeader
          badge="Mon travail"
          title="Mes"
          highlight="projets"
          subtitle="Une sélection de réalisations, filtrables par catégorie et par technologie."
        />

        <Reveal>
          <ProjectFilters
            search={search}
            onSearchChange={setSearch}
            category={category}
            categories={categories}
            onCategoryChange={setCategory}
            technologies={technologies}
            selectedTechs={selectedTechs}
            onToggleTech={toggleTech}
            activeCount={activeCount}
            onReset={reset}
          />
        </Reveal>

        <div className="projects__toolbar">
          <div className="projects__views" role="group" aria-label="Affichage des projets">
            {views.map((v) => (
              <button
                key={v.id}
                type="button"
                className={`projects__view ${view === v.id ? 'is-active' : ''}`}
                onClick={() => changeView(v.id)}
                aria-pressed={view === v.id}
                aria-label={v.label}
                title={v.label}
              >
                {view === v.id && (
                  <motion.span
                    layoutId="projects-view-indicator"
                    className="projects__view-bg"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                {v.icon}
              </button>
            ))}
          </div>
          <p className="projects__count" aria-live="polite">
            {filtered.length} projet{filtered.length > 1 ? 's' : ''} sur {projects.length}
          </p>
        </div>

        <motion.div layout className={`projects__grid projects__grid--${view}`}>
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard key={project.title} project={project} view={view} />
            ))}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {filtered.length === 0 && (
            <motion.div
              className="projects__empty"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <p>Aucun projet ne correspond à ces filtres.</p>
              <button type="button" className="btn btn--outline" onClick={reset}>
                Réinitialiser les filtres
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

export default Projects
