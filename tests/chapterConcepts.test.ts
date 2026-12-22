import { describe, expect, it } from 'vitest'
import { CH01_CONCEPT_MAP } from '../data/chapterConcepts/ch01'
import {
  computeChapterConceptProgress,
  countAnsweredQuizQuestions,
  countCorrectQuizAnswers,
  getAdjacentConcepts,
  getAllChapterFlashcards,
  getAllChapterProblems,
  getAllConceptSectionIds,
  getConceptBySlug
} from '../utils/chapterConcepts'

describe('CH01_CONCEPT_MAP integrity', () => {
  it('defines 7 concepts with unique slugs, valid groups, and 15 unique section IDs', () => {
    expect(CH01_CONCEPT_MAP.chapterNumber).toBe(1)
    expect(CH01_CONCEPT_MAP.chapterKey).toBe('ch01')
    expect(CH01_CONCEPT_MAP.concepts).toHaveLength(7)

    const groupIds = new Set(CH01_CONCEPT_MAP.groups.map((g) => g.id))
    const slugs = new Set<string>()
    for (const concept of CH01_CONCEPT_MAP.concepts) {
      expect(groupIds.has(concept.groupId)).toBe(true)
      expect(slugs.has(concept.slug)).toBe(false)
      slugs.add(concept.slug)
      expect(concept.flashcards.length).toBeGreaterThanOrEqual(1)
      expect(concept.problems.length).toBeGreaterThanOrEqual(1)
    }

    const sectionIds = getAllConceptSectionIds(CH01_CONCEPT_MAP)
    expect(sectionIds).toHaveLength(CH01_CONCEPT_MAP.concepts.length * 2 + 1)
    expect(new Set(sectionIds).size).toBe(sectionIds.length)
  })

  it('has exactly 3 MCQs per concept, 10 review MCQs, unique question IDs, and valid correctIds', () => {
    const allQuestionIds = new Set<string>()

    for (const concept of CH01_CONCEPT_MAP.concepts) {
      expect(concept.quizQuestions).toHaveLength(3)
      for (const q of concept.quizQuestions) {
        expect(allQuestionIds.has(q.id)).toBe(false)
        allQuestionIds.add(q.id)
        expect(q.options).toHaveLength(4)
        expect(q.options.some((opt) => opt.id === q.correctId)).toBe(true)
      }
    }

    expect(CH01_CONCEPT_MAP.reviewQuizQuestions).toHaveLength(10)
    for (const q of CH01_CONCEPT_MAP.reviewQuizQuestions) {
      expect(allQuestionIds.has(q.id)).toBe(false)
      allQuestionIds.add(q.id)
      expect(q.options).toHaveLength(4)
      expect(q.options.some((opt) => opt.id === q.correctId)).toBe(true)
    }

    expect(allQuestionIds.size).toBe(7 * 3 + 10)
  })
})

describe('chapterConcepts helper utilities', () => {
  it('resolves concept by slug and computes adjacent concepts accurately', () => {
    const first = getConceptBySlug(CH01_CONCEPT_MAP, 'c1-microscopic-perspective')
    expect(first?.badge).toBe('1-1')
    expect(getConceptBySlug(CH01_CONCEPT_MAP, 'non-existent')).toBeUndefined()

    const firstAdj = getAdjacentConcepts(CH01_CONCEPT_MAP, 'c1-microscopic-perspective')
    expect(firstAdj.index).toBe(0)
    expect(firstAdj.prev).toBeNull()
    expect(firstAdj.next?.slug).toBe('c2-matter-classification')

    const lastAdj = getAdjacentConcepts(CH01_CONCEPT_MAP, 'c7-dimensional-analysis')
    expect(lastAdj.index).toBe(6)
    expect(lastAdj.prev?.slug).toBe('c6-uncertainty-sigfigs')
    expect(lastAdj.next).toBeNull()

    const missingAdj = getAdjacentConcepts(CH01_CONCEPT_MAP, 'missing')
    expect(missingAdj).toEqual({ prev: null, next: null, index: -1 })
  })

  it('aggregates all chapter flashcards and problems', () => {
    const flashcards = getAllChapterFlashcards(CH01_CONCEPT_MAP)
    const problems = getAllChapterProblems(CH01_CONCEPT_MAP)
    expect(flashcards.length).toBe(14)
    expect(new Set(flashcards.map((f) => f.id)).size).toBe(flashcards.length)
    expect(problems.length).toBe(7)
    expect(new Set(problems.map((p) => p.id)).size).toBe(problems.length)
  })

  it('counts answered and correct quiz questions', () => {
    const questions = CH01_CONCEPT_MAP.concepts[0]!.quizQuestions
    const answers: Record<string, string> = {
      [questions[0]!.id]: questions[0]!.correctId,
      [questions[1]!.id]: 'a'
    }
    expect(countAnsweredQuizQuestions(questions, answers)).toBe(2)
    expect(countCorrectQuizAnswers(questions, answers)).toBe(
      questions[1]!.correctId === 'a' ? 2 : 1
    )
  })

  it('computes chapter concept progress summary', () => {
    const empty = computeChapterConceptProgress(CH01_CONCEPT_MAP, [])
    expect(empty).toEqual({
      completedUnits: 0,
      totalUnits: 15,
      percent: 0,
      completedConcepts: 0,
      totalConcepts: 7,
      reviewCompleted: false
    })

    const partial = computeChapterConceptProgress(CH01_CONCEPT_MAP, [
      'ch01-c1-learn',
      'ch01-c1-practice',
      'ch01-c2-learn',
      'ch01-review'
    ])
    expect(partial.completedUnits).toBe(4)
    expect(partial.completedConcepts).toBe(1)
    expect(partial.reviewCompleted).toBe(true)
    expect(partial.percent).toBe(Math.round((4 / 15) * 100))

    const allDone = computeChapterConceptProgress(
      CH01_CONCEPT_MAP,
      getAllConceptSectionIds(CH01_CONCEPT_MAP)
    )
    expect(allDone.percent).toBe(100)
    expect(allDone.completedConcepts).toBe(7)
    expect(allDone.reviewCompleted).toBe(true)
  })
})
