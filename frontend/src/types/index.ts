export type ProjectCategory = 'Web' | 'Mobile' | 'Desktop' | 'API'
export type ProjectStatus = 'en-ligne' | 'en-cours'

export interface Project {
  title: string
  category: ProjectCategory
  status: ProjectStatus
  /** Mis en avant avec le badge « À la une » */
  featured?: boolean
  /** Le problème que le projet résout, en une phrase */
  problem: string
  /** Ton rôle dans le projet */
  role: string
  technologies: string[]
  /** Capture d'écran, à placer dans public/projects/ */
  image?: string
  demoUrl?: string
  codeUrl?: string
}

export interface Skill {
  name: string
  /** Niveau de 0 à 100 */
  level: number
  /** Couleur officielle de la technologie */
  color: string
}

export interface SkillGroup {
  category: string
  icon: string
  items: Skill[]
}

export interface Language {
  name: string
  level: string
}

export interface NavLink {
  label: string
  href: string
}
