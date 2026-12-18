import type { Tech } from '~/types/tech'

export type TimelineKind = 'work' | 'education'

export interface TimelineItem {
  /** i18n keys: experience.<id>.role, .place, .period, .summary */
  id: string
  kind: TimelineKind
  stack?: Tech[]
}
