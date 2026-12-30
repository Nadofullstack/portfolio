import type { Project } from '../types'

// ⚠️ Projets d'exemple : remplace-les par tes 3 ou 4 meilleurs projets.
// Captures d'écran : place-les dans frontend/public/projects/ (ex. image: '/projects/projet-1.png')
// category : 'Web' | 'Mobile' | 'Desktop' | 'API'
// status   : 'en-ligne' (badge vert) | 'en-cours' (badge orange)
export const projects: Project[] = [
  {
    title: 'Projet 1',
    category: 'Web',
    status: 'en-ligne',
    featured: true,
    problem: 'Le problème que ce projet résout, en une phrase.',
    role: 'Projet personnel, conçu et développé seule.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    demoUrl: '#',
    codeUrl: '#',
  },
  {
    title: 'Projet 2',
    category: 'Web',
    status: 'en-ligne',
    problem: 'Le problème que ce projet résout, en une phrase.',
    role: 'Réalisé en entreprise pendant mon alternance, chargée du frontend.',
    technologies: ['Laravel', 'PHP', 'MySQL', 'Vue.js'],
    demoUrl: '#',
  },
  {
    title: 'Projet 3',
    category: 'Mobile',
    status: 'en-cours',
    problem: 'Le problème que ce projet résout, en une phrase.',
    role: 'Projet de formation.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
    codeUrl: '#',
  },
]
