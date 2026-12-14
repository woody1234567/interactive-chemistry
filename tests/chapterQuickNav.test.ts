import { describe, expect, it } from 'vitest'
import { CHAPTERS } from '../data/chapters'
import { filterChaptersForQuickNav, groupChaptersByPart } from '../utils/chapterQuickNav'

describe('chapterQuickNav', () => {
  it('contains all 24 chapters', () => {
    expect(CHAPTERS).toHaveLength(24)
    expect(CHAPTERS[0]?.number).toBe(1)
    expect(CHAPTERS[23]?.number).toBe(24)
  })

  it('filters by scope correctly', () => {
    const foundations = filterChaptersForQuickNav(CHAPTERS, 'foundations', '')
    const statesEquilibria = filterChaptersForQuickNav(CHAPTERS, 'states-equilibria', '')
    const specialTopics = filterChaptersForQuickNav(CHAPTERS, 'special-topics', '')

    expect(foundations.map((c) => c.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9])
    expect(statesEquilibria.map((c) => c.number)).toEqual([10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20])
    expect(specialTopics.map((c) => c.number)).toEqual([21, 22, 23, 24])
  })

  it('filters by chapter number, Chinese title, and English title', () => {
    expect(filterChaptersForQuickNav(CHAPTERS, 'all', 'ch 5').some((c) => c.number === 5)).toBe(true)
    expect(filterChaptersForQuickNav(CHAPTERS, 'all', '熱化學').map((c) => c.number)).toContain(5)
    expect(filterChaptersForQuickNav(CHAPTERS, 'all', 'Thermodynamics').map((c) => c.number)).toContain(19)
  })

  it('groups chapters by part while preserving order', () => {
    const groups = groupChaptersByPart(CHAPTERS)
    expect(groups).toHaveLength(5)
    expect(groups[0]?.chapters[0]?.number).toBe(1)
    expect(groups[4]?.chapters[3]?.number).toBe(24)
  })
})
