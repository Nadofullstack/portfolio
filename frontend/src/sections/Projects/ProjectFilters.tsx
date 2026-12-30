import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CloseIcon, FilterIcon, SearchIcon } from '../../components/ui/icons'
import type { ProjectCategory } from '../../types'

// Nombre de technologies visibles avant le bouton « +N autres »
const VISIBLE_TECHS = 10

interface ProjectFiltersProps {
  search: string
  onSearchChange: (value: string) => void
  category: ProjectCategory | ''
  categories: ProjectCategory[]
  onCategoryChange: (value: ProjectCategory | '') => void
  technologies: string[]
  selectedTechs: string[]
  onToggleTech: (tech: string) => void
  activeCount: number
  onReset: () => void
}

function ProjectFilters({
  search,
  onSearchChange,
  category,
  categories,
  onCategoryChange,
  technologies,
  selectedTechs,
  onToggleTech,
  activeCount,
  onReset,
}: ProjectFiltersProps) {
  const [showAll, setShowAll] = useState(false)
  const hidden = technologies.length - VISIBLE_TECHS
  const visibleTechs = showAll ? technologies : technologies.slice(0, VISIBLE_TECHS)

  return (
    <div className="filters">
      <div className="filters__head">
        <h3>
          <FilterIcon width={18} height={18} />
          Filtrer les projets
          <AnimatePresence>
            {activeCount > 0 && (
              <motion.span
                className="filters__count"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
              >
                {activeCount}
              </motion.span>
            )}
          </AnimatePresence>
        </h3>
        {activeCount > 0 && (
          <button type="button" className="filters__reset" onClick={onReset}>
            <CloseIcon width={14} height={14} />
            Réinitialiser
          </button>
        )}
      </div>

      <div className="filters__row">
        <label className="filters__search">
          <SearchIcon width={18} height={18} />
          <input
            type="search"
            placeholder="Rechercher un projet par son nom…"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Rechercher un projet"
          />
        </label>

        <select
          className="filters__select"
          value={category}
          onChange={(e) => onCategoryChange(e.target.value as ProjectCategory | '')}
          aria-label="Catégorie"
        >
          <option value="">Toutes les catégories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <p className="filters__label">Filtrer par technologie</p>
      <ul className="filters__techs">
        {visibleTechs.map((tech) => {
          const active = selectedTechs.includes(tech)
          return (
            <li key={tech}>
              <motion.button
                type="button"
                className={`filters__tech ${active ? 'is-active' : ''}`}
                aria-pressed={active}
                onClick={() => onToggleTech(tech)}
                whileTap={{ scale: 0.94 }}
              >
                {tech}
              </motion.button>
            </li>
          )
        })}
        {hidden > 0 && (
          <li>
            <button
              type="button"
              className="filters__tech filters__tech--more"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? 'Voir moins' : `+${hidden} autres`}
            </button>
          </li>
        )}
      </ul>
    </div>
  )
}

export default ProjectFilters
