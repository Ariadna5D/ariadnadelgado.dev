export type ProjectTag = 'live' | 'in-progress' | 'open-source'

export type Tech =
  | 'typescript'
  | 'javascript'
  | 'vue'
  | 'nuxt'
  | 'react'
  | 'nestjs'
  | 'nodejs'
  | 'postgresql'
  | 'mysql'
  | 'tailwindcss'
  | 'docker'
  | 'mongodb'

export interface ProjectLinks {
  demo?: string
  repo?: string
}

export interface Project {
  /** i18n keys: projects.<id>.title, .summary, .imageAlt */
  id: string
  featured: boolean
  tags: ProjectTag[]
  stack: Tech[]
  links: ProjectLinks
  image?: string
  year?: number
}
