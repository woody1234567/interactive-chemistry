import type { ChapterMeta } from '~/data/chapters'

export type ChapterScope = 'all' | 'foundations' | 'states-equilibria' | 'special-topics'

export interface ChapterPartGroup {
  part: string
  chapters: ChapterMeta[]
}

const STATES_EQUILIBRIA_START = 10
const SPECIAL_TOPICS_START = 21

/**
 * Filter chapters by curriculum scope and a free-text search query
 * matching chapter number (e.g. "14", "ch14"), Chinese title, English title, or part name.
 */
export function filterChaptersForQuickNav(
  chapters: ChapterMeta[],
  scope: ChapterScope,
  query: string
): ChapterMeta[] {
  const scoped = chapters.filter((ch) => {
    if (scope === 'foundations') return ch.number < STATES_EQUILIBRIA_START
    if (scope === 'states-equilibria') {
      return ch.number >= STATES_EQUILIBRIA_START && ch.number < SPECIAL_TOPICS_START
    }
    if (scope === 'special-topics') return ch.number >= SPECIAL_TOPICS_START
    return true
  })

  const normalized = query.trim().toLowerCase()
  if (!normalized) return scoped

  const numericQuery = normalized.replace(/^ch\s*/i, '')

  return scoped.filter((ch) => {
    const chNumStr = String(ch.number)
    const chLabel = `ch${chNumStr}`
    const chLabelSpace = `ch ${chNumStr}`

    if (
      chNumStr === numericQuery ||
      chLabel.includes(normalized) ||
      chLabelSpace.includes(normalized) ||
      (numericQuery.length > 0 && /^\d+$/.test(numericQuery) && chNumStr.includes(numericQuery))
    ) {
      return true
    }

    return (
      ch.titleZh.toLowerCase().includes(normalized) ||
      ch.titleEn.toLowerCase().includes(normalized) ||
      ch.part.toLowerCase().includes(normalized)
    )
  })
}

/**
 * Group chapters by their textbook `part` while preserving chapter order.
 */
export function groupChaptersByPart(chapters: ChapterMeta[]): ChapterPartGroup[] {
  const groups: ChapterPartGroup[] = []
  const byPart = new Map<string, ChapterPartGroup>()

  for (const ch of chapters) {
    let group = byPart.get(ch.part)
    if (!group) {
      group = { part: ch.part, chapters: [] }
      byPart.set(ch.part, group)
      groups.push(group)
    }
    group.chapters.push(ch)
  }

  return groups
}
