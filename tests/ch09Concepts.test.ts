import { describe, expect, it } from 'vitest'
import { CH09_CONCEPT_MAP } from '../data/chapterConcepts/ch09'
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

describe('CH09_CONCEPT_MAP integrity', () => {
  it('defines 8 concepts with unique slugs, valid groups, and 17 unique section IDs', () => {
    expect(CH09_CONCEPT_MAP.chapterNumber).toBe(9)
    expect(CH09_CONCEPT_MAP.chapterKey).toBe('ch09')
    expect(CH09_CONCEPT_MAP.concepts).toHaveLength(8)

    const groupIds = new Set(CH09_CONCEPT_MAP.groups.map((g) => g.id))
    const slugs = new Set<string>()
    for (const concept of CH09_CONCEPT_MAP.concepts) {
      expect(groupIds.has(concept.groupId)).toBe(true)
      expect(slugs.has(concept.slug)).toBe(false)
      slugs.add(concept.slug)
      expect(concept.flashcards.length).toBeGreaterThanOrEqual(1)
      expect(concept.problems.length).toBeGreaterThanOrEqual(1)
    }

    const sectionIds = getAllConceptSectionIds(CH09_CONCEPT_MAP)
    expect(sectionIds).toHaveLength(CH09_CONCEPT_MAP.concepts.length * 2 + 1)
    expect(new Set(sectionIds).size).toBe(sectionIds.length)
  })

  it('has exactly 3 MCQs per concept, 10 review MCQs, unique question IDs, and valid correctIds', () => {
    const allQuestionIds = new Set<string>()

    for (const concept of CH09_CONCEPT_MAP.concepts) {
      expect(concept.quizQuestions).toHaveLength(3)
      for (const q of concept.quizQuestions) {
        expect(allQuestionIds.has(q.id)).toBe(false)
        allQuestionIds.add(q.id)
        expect(q.options).toHaveLength(4)
        expect(q.options.some((opt) => opt.id === q.correctId)).toBe(true)
      }
    }

    expect(CH09_CONCEPT_MAP.reviewQuizQuestions).toHaveLength(10)
    for (const q of CH09_CONCEPT_MAP.reviewQuizQuestions) {
      expect(allQuestionIds.has(q.id)).toBe(false)
      allQuestionIds.add(q.id)
      expect(q.options).toHaveLength(4)
      expect(q.options.some((opt) => opt.id === q.correctId)).toBe(true)
    }

    expect(allQuestionIds.size).toBe(8 * 3 + 10)
  })

  it('aggregates unique flashcards and problems including all preserved original IDs', () => {
    const flashcards = getAllChapterFlashcards(CH09_CONCEPT_MAP)
    const flashcardIds = new Set(flashcards.map((f) => f.id))
    expect(flashcards.length).toBe(16)
    expect(flashcardIds.size).toBe(flashcards.length)
    for (const id of [
      'fc-vsepr',
      'fc-electron-vs-molecular',
      'fc-dipole-moment',
      'fc-hybridization',
      'fc-sigma-pi',
      'fc-delocalized-pi',
      'fc-bond-order',
      'fc-paramagnetism',
      'fc-homo-lumo'
    ]) {
      expect(flashcardIds.has(id)).toBe(true)
    }

    const problems = getAllChapterProblems(CH09_CONCEPT_MAP)
    const problemIds = new Set(problems.map((p) => p.id))
    expect(problems.length).toBe(9)
    expect(problemIds.size).toBe(problems.length)
    for (const id of ['prob-1', 'prob-2', 'prob-3', 'prob-4']) {
      expect(problemIds.has(id)).toBe(true)
    }
  })

  it('resolves concept by slug and computes adjacent concepts accurately', () => {
    const first = getConceptBySlug(CH09_CONCEPT_MAP, 'c1-vsepr-basic')
    expect(first?.badge).toBe('9-1')
    expect(getConceptBySlug(CH09_CONCEPT_MAP, 'non-existent')).toBeUndefined()

    const firstAdj = getAdjacentConcepts(CH09_CONCEPT_MAP, 'c1-vsepr-basic')
    expect(firstAdj.index).toBe(0)
    expect(firstAdj.prev).toBeNull()
    expect(firstAdj.next?.slug).toBe('c2-expanded-vsepr')

    const lastAdj = getAdjacentConcepts(CH09_CONCEPT_MAP, 'c8-period2-mo')
    expect(lastAdj.index).toBe(7)
    expect(lastAdj.prev?.slug).toBe('c7-mo-basics')
    expect(lastAdj.next).toBeNull()

    const missingAdj = getAdjacentConcepts(CH09_CONCEPT_MAP, 'missing')
    expect(missingAdj).toEqual({ prev: null, next: null, index: -1 })
  })

  it('counts quiz answers and computes chapter concept progress accurately', () => {
    const questions = CH09_CONCEPT_MAP.concepts[0]!.quizQuestions
    const answers: Record<string, string> = {
      [questions[0]!.id]: questions[0]!.correctId,
      [questions[1]!.id]: 'a'
    }
    expect(countAnsweredQuizQuestions(questions, answers)).toBe(2)
    expect(countCorrectQuizAnswers(questions, answers)).toBe(
      questions[1]!.correctId === 'a' ? 2 : 1
    )

    const empty = computeChapterConceptProgress(CH09_CONCEPT_MAP, [])
    expect(empty).toEqual({
      completedUnits: 0,
      totalUnits: 17,
      percent: 0,
      completedConcepts: 0,
      totalConcepts: 8,
      reviewCompleted: false
    })

    const partial = computeChapterConceptProgress(CH09_CONCEPT_MAP, [
      'ch09-c1-learn',
      'ch09-c1-practice',
      'ch09-c2-learn',
      'ch09-review'
    ])
    expect(partial.completedUnits).toBe(4)
    expect(partial.completedConcepts).toBe(1)
    expect(partial.reviewCompleted).toBe(true)
    expect(partial.percent).toBe(Math.round((4 / 17) * 100))

    const allDone = computeChapterConceptProgress(
      CH09_CONCEPT_MAP,
      getAllConceptSectionIds(CH09_CONCEPT_MAP)
    )
    expect(allDone.percent).toBe(100)
    expect(allDone.completedConcepts).toBe(8)
    expect(allDone.reviewCompleted).toBe(true)
  })
})
