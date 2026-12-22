import { describe, expect, it } from 'vitest'
import { CH03_CONCEPT_MAP } from '../data/chapterConcepts/ch03'
import {
  computeChapterConceptProgress,
  getAdjacentConcepts,
  getAllChapterFlashcards,
  getAllChapterProblems,
  getAllConceptSectionIds,
  getConceptBySlug
} from '../utils/chapterConcepts'

describe('CH03_CONCEPT_MAP integrity', () => {
  it('defines 7 concepts with unique slugs, valid groups, and 15 unique section IDs', () => {
    expect(CH03_CONCEPT_MAP.chapterNumber).toBe(3)
    expect(CH03_CONCEPT_MAP.chapterKey).toBe('ch03')
    expect(CH03_CONCEPT_MAP.concepts).toHaveLength(7)

    const groupIds = new Set(CH03_CONCEPT_MAP.groups.map((g) => g.id))
    const slugs = new Set<string>()
    for (const concept of CH03_CONCEPT_MAP.concepts) {
      expect(groupIds.has(concept.groupId)).toBe(true)
      expect(slugs.has(concept.slug)).toBe(false)
      slugs.add(concept.slug)
      expect(concept.flashcards.length).toBeGreaterThanOrEqual(1)
      expect(concept.problems.length).toBeGreaterThanOrEqual(1)
    }

    const sectionIds = getAllConceptSectionIds(CH03_CONCEPT_MAP)
    expect(sectionIds).toHaveLength(CH03_CONCEPT_MAP.concepts.length * 2 + 1)
    expect(new Set(sectionIds).size).toBe(sectionIds.length)
  })

  it('has exactly 3 MCQs per concept, 10 review MCQs, unique question IDs, and valid correctIds', () => {
    const allQuestionIds = new Set<string>()

    for (const concept of CH03_CONCEPT_MAP.concepts) {
      expect(concept.quizQuestions).toHaveLength(3)
      for (const q of concept.quizQuestions) {
        expect(allQuestionIds.has(q.id)).toBe(false)
        allQuestionIds.add(q.id)
        expect(q.options).toHaveLength(4)
        expect(q.options.some((opt) => opt.id === q.correctId)).toBe(true)
      }
    }

    expect(CH03_CONCEPT_MAP.reviewQuizQuestions).toHaveLength(10)
    for (const q of CH03_CONCEPT_MAP.reviewQuizQuestions) {
      expect(allQuestionIds.has(q.id)).toBe(false)
      allQuestionIds.add(q.id)
      expect(q.options).toHaveLength(4)
      expect(q.options.some((opt) => opt.id === q.correctId)).toBe(true)
    }

    expect(allQuestionIds.size).toBe(CH03_CONCEPT_MAP.concepts.length * 3 + 10)
  })

  it('aggregates unique chapter flashcards and problems', () => {
    const flashcards = getAllChapterFlashcards(CH03_CONCEPT_MAP)
    const problems = getAllChapterProblems(CH03_CONCEPT_MAP)

    expect(flashcards.length).toBe(14)
    expect(new Set(flashcards.map((f) => f.id)).size).toBe(flashcards.length)

    expect(problems.length).toBe(7)
    expect(new Set(problems.map((p) => p.id)).size).toBe(problems.length)
  })

  it('resolves concept by slug, computes adjacent concepts, and tracks progress', () => {
    const first = getConceptBySlug(CH03_CONCEPT_MAP, 'c1-equation-balancing')
    expect(first?.badge).toBe('3-1')
    expect(getConceptBySlug(CH03_CONCEPT_MAP, 'non-existent')).toBeUndefined()

    const firstAdj = getAdjacentConcepts(CH03_CONCEPT_MAP, 'c1-equation-balancing')
    expect(firstAdj.index).toBe(0)
    expect(firstAdj.prev).toBeNull()
    expect(firstAdj.next?.slug).toBe('c2-reaction-patterns')

    const lastAdj = getAdjacentConcepts(CH03_CONCEPT_MAP, 'c7-limiting-reactant')
    expect(lastAdj.index).toBe(6)
    expect(lastAdj.prev?.slug).toBe('c6-stoichiometry')
    expect(lastAdj.next).toBeNull()

    const empty = computeChapterConceptProgress(CH03_CONCEPT_MAP, [])
    expect(empty).toEqual({
      completedUnits: 0,
      totalUnits: 15,
      percent: 0,
      completedConcepts: 0,
      totalConcepts: 7,
      reviewCompleted: false
    })

    const partial = computeChapterConceptProgress(CH03_CONCEPT_MAP, [
      'ch03-c1-learn',
      'ch03-c1-practice',
      'ch03-c2-learn',
      'ch03-review'
    ])
    expect(partial.completedUnits).toBe(4)
    expect(partial.completedConcepts).toBe(1)
    expect(partial.reviewCompleted).toBe(true)
    expect(partial.percent).toBe(Math.round((4 / 15) * 100))

    const allDone = computeChapterConceptProgress(
      CH03_CONCEPT_MAP,
      getAllConceptSectionIds(CH03_CONCEPT_MAP)
    )
    expect(allDone.percent).toBe(100)
    expect(allDone.completedConcepts).toBe(7)
    expect(allDone.reviewCompleted).toBe(true)
  })
})
