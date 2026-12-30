import type { SkillGroup } from '../types'

// ⚠️ Les niveaux (level, de 0 à 100) sont des exemples : mets ton vrai niveau.
// color = couleur officielle de chaque technologie
export const skills: SkillGroup[] = [
  {
    category: 'Frontend',
    icon: '🎨',
    items: [
      { name: 'HTML', level: 90, color: '#E34F26' },
      { name: 'CSS', level: 85, color: '#1572B6' },
      { name: 'Tailwind CSS', level: 80, color: '#06B6D4' },
      { name: 'JavaScript', level: 80, color: '#F7DF1E' },
      { name: 'TypeScript', level: 70, color: '#3178C6' },
      { name: 'React', level: 75, color: '#61DAFB' },
      { name: 'Vue.js', level: 65, color: '#42B883' },
    ],
  },
  {
    category: 'Backend',
    icon: '⚙️',
    items: [
      { name: 'Node.js', level: 70, color: '#5FA04E' },
      { name: 'PHP', level: 70, color: '#777BB4' },
      { name: 'Laravel', level: 65, color: '#FF2D20' },
      { name: 'Java', level: 55, color: '#ED8B00' },
      { name: 'Python', level: 55, color: '#3776AB' },
    ],
  },
  {
    category: 'Bases de données',
    icon: '🗄️',
    items: [
      { name: 'MySQL', level: 75, color: '#4479A1' },
      { name: 'PostgreSQL', level: 65, color: '#4169E1' },
      { name: 'MongoDB', level: 65, color: '#47A248' },
    ],
  },
  {
    category: 'Outils',
    icon: '🛠️',
    items: [
      { name: 'Git', level: 80, color: '#F05032' },
      { name: 'GitHub', level: 80, color: '#181717' },
      { name: 'Gitea', level: 65, color: '#609926' },
      { name: 'Docker', level: 55, color: '#2496ED' },
    ],
  },
]
