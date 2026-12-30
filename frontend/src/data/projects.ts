import type { Project } from '../types'

// Garde 3 ou 4 de tes meilleurs projets.
// Captures d'écran : place-les dans frontend/public/projects/ (ex. image: '/projects/projet-1.png')
export const projects: Project[] = [
  {
    title: 'Projet 1',
    problem: 'Le problème que ce projet résout, en une phrase.',
    role: 'Projet personnel, conçu et développé seule.',
    technologies: ['React', 'TypeScript'],
    demoUrl: '#',
    codeUrl: '#',
  },
  {
    title: 'Projet 2',
    problem: 'Le problème que ce projet résout, en une phrase.',
    role: "Réalisé en entreprise pendant mon alternance, chargée du frontend.",
    technologies: ['JavaScript', 'Node.js'],
    demoUrl: '#',
    codeUrl: '#',
  },
  {
    title: 'Projet 3',
    problem: 'Le problème que ce projet résout, en une phrase.',
    role: 'Projet de formation.',
    technologies: ['HTML', 'CSS'],
    demoUrl: '#',
    codeUrl: '#',
  },
]
