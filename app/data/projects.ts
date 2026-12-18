import type { Project } from '~/types/project'

export const projects: Project[] = [
  {
    id: 'geckard',
    featured: true,
    tags: ['live', 'open-source'],
    stack: ['typescript', 'react', 'tailwindcss', 'nestjs', 'nodejs', 'mongodb'],
    links: {
      demo: 'https://geckard.ariadnadelgado.dev',
      repo: 'https://github.com/Ariadna5D/Geckard_Kanban',
    },
  },
]
