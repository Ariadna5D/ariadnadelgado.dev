import type { Tech } from '~/types/tech'
export type ProjectTag = 'live' | 'in-progress' | 'open-source'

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
