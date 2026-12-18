import type { Tech } from '~/types/tech'
export type ProjectTag = 'live' | 'in-progress' | 'open-source'

export interface ProjectLinks {
  demo?: string
  repo?: string
}

/** Paths inside /public. */
export interface ProjectMedia {
  /** Still image: shown while the video loads and when the visitor prefers less motion. */
  poster: string
  /** The same clip in several formats, best first (WebM, then MP4 for Safari). */
  videos?: string[]
}

export interface Project {
  /** i18n keys: projects.<id>.title, .summary, .imageAlt, .highlights.<key> */
  id: string
  featured: boolean
  tags: ProjectTag[]
  stack: Tech[]
  links: ProjectLinks
  media?: ProjectMedia
  /** Keys of the short "what it does" bullets shown on featured projects. */
  highlights?: string[]
  year?: number
}
