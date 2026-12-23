import { describe, expect, it } from 'vitest'
import { CH22_CONCEPT_MAP } from '../data/chapterConcepts/ch22'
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

describe('CH22_CONCEPT_MAP integrity', () => {
  it('defines 11 concepts with unique slugs, valid groups, and 23 unique section IDs', () => {
    expect(CH22_CONCEPT_MAP.chapterNumber).toBe(22)
    expect(CH22_CONCEPT_MAP.chapterKey).toBe('ch22')
    expect(CH22_CONCEPT_MAP.concepts).toHaveLength(11)

    const groupIds = new Set(CH22_CONCEPT_MAP.groups.map((g) => g.id))
    const slugs = new Set<string>()
    for (const concept of CH22_CONCEPT_MAP.concepts) {
      expect(groupIds.has(concept.groupId)).toBe(true)
      expect(slugs.has(concept.slug)).toBe(false)
      slugs.add(concept.slug)
      expect(concept.flashcards.length).toBeGreaterThanOrEqual(2)
      expect(concept.problems.length).toBeGreaterThanOrEqual(1)
    }

    const sectionIds = getAllConceptSectionIds(CH22_CONCEPT_MAP)
    expect(sectionIds).toHaveLength(CH22_CONCEPT_MAP.concepts.length * 2 + 1)
    expect(new Set(sectionIds).size).toBe(sectionIds.length)
  })

  it('has exactly 3 MCQs per concept, 10 review MCQs, unique question IDs, and valid correctIds', () => {
    const allQuestionIds = new Set<string>()

    for (const concept of CH22_CONCEPT_MAP.concepts) {
      expect(concept.quizQuestions).toHaveLength(3)
      for (const q of concept.quizQuestions) {
        expect(allQuestionIds.has(q.id)).toBe(false)
        allQuestionIds.add(q.id)
        expect(q.options).toHaveLength(4)
        expect(q.options.some((opt) => opt.id === q.correctId)).toBe(true)
      }
    }

    expect(CH22_CONCEPT_MAP.reviewQuizQuestions).toHaveLength(10)
    for (const q of CH22_CONCEPT_MAP.reviewQuizQuestions) {
      expect(allQuestionIds.has(q.id)).toBe(false)
      allQuestionIds.add(q.id)
      expect(q.options).toHaveLength(4)
      expect(q.options.some((opt) => opt.id === q.correctId)).toBe(true)
    }

    expect(allQuestionIds.size).toBe(11 * 3 + 10)
  })
})

describe('chapterConcepts helper utilities for ch22', () => {
  it('resolves concept by slug and computes adjacent concepts accurately', () => {
    const first = getConceptBySlug(CH22_CONCEPT_MAP, 'c1-periodic-trends-reactions')
    expect(first?.badge).toBe('22-1')
    expect(getConceptBySlug(CH22_CONCEPT_MAP, 'non-existent')).toBeUndefined()

    const firstAdj = getAdjacentConcepts(CH22_CONCEPT_MAP, 'c1-periodic-trends-reactions')
    expect(firstAdj.index).toBe(0)
    expect(firstAdj.prev).toBeNull()
    expect(firstAdj.next?.slug).toBe('c2-hydrogen-hydrides')

    const lastAdj = getAdjacentConcepts(CH22_CONCEPT_MAP, 'c11-boron-boranes')
    expect(lastAdj.index).toBe(10)
    expect(lastAdj.prev?.slug).toBe('c10-silicon-silicates')
    expect(lastAdj.next).toBeNull()
  })

  it('aggregates all chapter flashcards and problems with unique IDs', () => {
    const flashcards = getAllChapterFlashcards(CH22_CONCEPT_MAP)
    const problems = getAllChapterProblems(CH22_CONCEPT_MAP)
    expect(flashcards.length).toBe(24)
    expect(new Set(flashcards.map((f) => f.id)).size).toBe(flashcards.length)
    expect(problems.length).toBe(11)
    expect(new Set(problems.map((p) => p.id)).size).toBe(problems.length)
  })

  it('counts answered and correct quiz questions', () => {
    const questions = CH22_CONCEPT_MAP.concepts[0]!.quizQuestions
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
    const empty = computeChapterConceptProgress(CH22_CONCEPT_MAP, [])
    expect(empty).toEqual({
      completedUnits: 0,
      totalUnits: 23,
      percent: 0,
      completedConcepts: 0,
      totalConcepts: 11,
      reviewCompleted: false
    })

    const allDone = computeChapterConceptProgress(
      CH22_CONCEPT_MAP,
      getAllConceptSectionIds(CH22_CONCEPT_MAP)
    )
    expect(allDone.percent).toBe(100)
    expect(allDone.completedConcepts).toBe(11)
    expect(allDone.reviewCompleted).toBe(true)
  })
})
