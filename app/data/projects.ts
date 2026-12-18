import type { Project } from '~/types/project'

export const projects: Project[] = [
  // Featured
  {
    id: 'geckard',
    featured: true,
    tags: ['live', 'open-source'],
    stack: ['typescript', 'react', 'tailwindcss', 'nestjs', 'nodejs', 'mongodb', 'docker'],
    links: {
      demo: 'https://geckard.ariadnadelgado.dev',
      repo: 'https://github.com/Ariadna5D/Geckard_Kanban',
    },
  },
  {
    id: 'veterinaria',
    featured: true,
    tags: ['live', 'open-source'],
    stack: ['vue', 'javascript'],
    links: {
      demo: 'https://ariadna5d.github.io/Veterinaria_Vue/',
      repo: 'https://github.com/Ariadna5D/Veterinaria_Vue',
    },
  },
  {
    id: 'redsocial',
    featured: true,
    tags: ['open-source'],
    stack: ['php', 'laravel', 'mysql', 'tailwindcss'],
    links: {
      repo: 'https://github.com/Ariadna5D/RedSocial_Laravel',
    },
  },

  // Others
  {
    id: 'brujula',
    featured: false,
    tags: ['in-progress'],
    stack: ['typescript', 'nestjs', 'vue', 'postgresql', 'docker'],
    links: {},
  },
  {
    id: 'onubhiking',
    featured: false,
    tags: ['live', 'open-source'],
    stack: ['vue', 'javascript', 'tailwindcss'],
    links: {
      demo: 'https://ariadna5d.github.io/OnubHiking_Vue/',
      repo: 'https://github.com/Ariadna5D/OnubHiking_Vue',
    },
  },
  {
    id: 'taskmaster',
    featured: false,
    tags: ['open-source'],
    stack: ['python', 'django', 'tailwindcss'],
    links: {
      repo: 'https://github.com/Ariadna5D/To-Do-Django',
    },
  },
  {
    id: 'repomanager',
    featured: false,
    tags: ['open-source'],
    stack: ['python'],
    links: {
      repo: 'https://github.com/Ariadna5D/Git_RepoManager',
    },
  },
  {
    id: 'ruingard',
    featured: false,
    tags: [],
    stack: ['unreal'],
    links: {
      // itch.io page (download, not a web demo)
      demo: 'https://ariadna5d.itch.io/ruingard',
    },
  },
]
