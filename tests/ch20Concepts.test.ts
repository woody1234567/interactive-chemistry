import { describe, expect, it } from 'vitest'
import { CH20_CONCEPT_MAP } from '../data/chapterConcepts/ch20'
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

describe('CH20_CONCEPT_MAP integrity', () => {
  it('defines 9 concepts with unique slugs, valid groups, and 19 unique section IDs', () => {
    expect(CH20_CONCEPT_MAP.chapterNumber).toBe(20)
    expect(CH20_CONCEPT_MAP.chapterKey).toBe('ch20')
    expect(CH20_CONCEPT_MAP.concepts).toHaveLength(9)

    const groupIds = new Set(CH20_CONCEPT_MAP.groups.map((g) => g.id))
    const slugs = new Set<string>()
    for (const concept of CH20_CONCEPT_MAP.concepts) {
      expect(groupIds.has(concept.groupId)).toBe(true)
      expect(slugs.has(concept.slug)).toBe(false)
      slugs.add(concept.slug)
      expect(concept.flashcards.length).toBeGreaterThanOrEqual(2)
      expect(concept.problems.length).toBeGreaterThanOrEqual(1)
    }

    const sectionIds = getAllConceptSectionIds(CH20_CONCEPT_MAP)
    expect(sectionIds).toHaveLength(CH20_CONCEPT_MAP.concepts.length * 2 + 1)
    expect(new Set(sectionIds).size).toBe(sectionIds.length)
  })

  it('has exactly 3 MCQs per concept, 10 review MCQs, unique question IDs, and valid correctIds', () => {
    const allQuestionIds = new Set<string>()

    for (const concept of CH20_CONCEPT_MAP.concepts) {
      expect(concept.quizQuestions).toHaveLength(3)
      for (const q of concept.quizQuestions) {
        expect(allQuestionIds.has(q.id)).toBe(false)
        allQuestionIds.add(q.id)
        expect(q.options).toHaveLength(4)
        expect(q.options.some((opt) => opt.id === q.correctId)).toBe(true)
      }
    }

    expect(CH20_CONCEPT_MAP.reviewQuizQuestions).toHaveLength(10)
    for (const q of CH20_CONCEPT_MAP.reviewQuizQuestions) {
      expect(allQuestionIds.has(q.id)).toBe(false)
      allQuestionIds.add(q.id)
      expect(q.options).toHaveLength(4)
      expect(q.options.some((opt) => opt.id === q.correctId)).toBe(true)
    }

    expect(allQuestionIds.size).toBe(9 * 3 + 10)
  })
})

describe('chapterConcepts helper utilities for ch20', () => {
  it('resolves concept by slug and computes adjacent concepts accurately', () => {
    const first = getConceptBySlug(CH20_CONCEPT_MAP, 'c1-redox-oxidation-states')
    expect(first?.badge).toBe('20-1')
    expect(getConceptBySlug(CH20_CONCEPT_MAP, 'non-existent')).toBeUndefined()

    const firstAdj = getAdjacentConcepts(CH20_CONCEPT_MAP, 'c1-redox-oxidation-states')
    expect(firstAdj.index).toBe(0)
    expect(firstAdj.prev).toBeNull()
    expect(firstAdj.next?.slug).toBe('c2-half-reaction-balancing')

    const lastAdj = getAdjacentConcepts(CH20_CONCEPT_MAP, 'c9-electrolysis-faraday')
    expect(lastAdj.index).toBe(8)
    expect(lastAdj.prev?.slug).toBe('c8-corrosion-cathodic-protection')
    expect(lastAdj.next).toBeNull()

    const missingAdj = getAdjacentConcepts(CH20_CONCEPT_MAP, 'missing')
    expect(missingAdj).toEqual({ prev: null, next: null, index: -1 })
  })

  it('aggregates all chapter flashcards and problems with unique IDs', () => {
    const flashcards = getAllChapterFlashcards(CH20_CONCEPT_MAP)
    const problems = getAllChapterProblems(CH20_CONCEPT_MAP)
    expect(flashcards.length).toBe(20)
    expect(new Set(flashcards.map((f) => f.id)).size).toBe(flashcards.length)
    expect(problems.length).toBe(9)
    expect(new Set(problems.map((p) => p.id)).size).toBe(problems.length)
  })

  it('counts answered and correct quiz questions', () => {
    const questions = CH20_CONCEPT_MAP.concepts[0]!.quizQuestions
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
    const empty = computeChapterConceptProgress(CH20_CONCEPT_MAP, [])
    expect(empty).toEqual({
      completedUnits: 0,
      totalUnits: 19,
      percent: 0,
      completedConcepts: 0,
      totalConcepts: 9,
      reviewCompleted: false
    })

    const partial = computeChapterConceptProgress(CH20_CONCEPT_MAP, [
      'ch20-c1-learn',
      'ch20-c1-practice',
      'ch20-c2-learn',
      'ch20-review'
    ])
    expect(partial.completedUnits).toBe(4)
    expect(partial.completedConcepts).toBe(1)
    expect(partial.reviewCompleted).toBe(true)
    expect(partial.percent).toBe(Math.round((4 / 19) * 100))

    const allDone = computeChapterConceptProgress(
      CH20_CONCEPT_MAP,
      getAllConceptSectionIds(CH20_CONCEPT_MAP)
    )
    expect(allDone.percent).toBe(100)
    expect(allDone.completedConcepts).toBe(9)
    expect(allDone.reviewCompleted).toBe(true)
  })
})
