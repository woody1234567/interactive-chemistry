import type {
  AssessmentFlashcard,
  AssessmentProblem,
  AssessmentQuizQuestion
} from '../data/assessments/types'
import type { ChapterConceptMap, ChapterConceptMeta } from '../data/chapterConcepts/types'

export function getConceptBySlug(
  map: ChapterConceptMap,
  slug: string
): ChapterConceptMeta | undefined {
  return map.concepts.find((c) => c.slug === slug)
}

export function getAdjacentConcepts(
  map: ChapterConceptMap,
  slug: string
): {
  prev: ChapterConceptMeta | null
  next: ChapterConceptMeta | null
  index: number
} {
  const index = map.concepts.findIndex((c) => c.slug === slug)
  if (index === -1) {
    return { prev: null, next: null, index: -1 }
  }
  return {
    prev: index > 0 ? map.concepts[index - 1]! : null,
    next: index < map.concepts.length - 1 ? map.concepts[index + 1]! : null,
    index
  }
}

export function getAllConceptSectionIds(map: ChapterConceptMap): string[] {
  const ids: string[] = []
  for (const concept of map.concepts) {
    ids.push(concept.learnSectionId, concept.practiceSectionId)
  }
  ids.push(map.reviewSectionId)
  return ids
}

export function getAllChapterFlashcards(map: ChapterConceptMap): AssessmentFlashcard[] {
  return map.concepts.flatMap((concept) => concept.flashcards)
}

export function getAllChapterProblems(map: ChapterConceptMap): AssessmentProblem[] {
  return map.concepts.flatMap((concept) => concept.problems)
}

export function countAnsweredQuizQuestions(
  questions: AssessmentQuizQuestion[],
  quizAnswers: Record<string, string>
): number {
  return questions.filter((q) => Boolean(quizAnswers[q.id])).length
}

export function countCorrectQuizAnswers(
  questions: AssessmentQuizQuestion[],
  quizAnswers: Record<string, string>
): number {
  return questions.reduce((acc, q) => acc + (quizAnswers[q.id] === q.correctId ? 1 : 0), 0)
}

export interface ChapterConceptProgressSummary {
  completedUnits: number
  totalUnits: number
  percent: number
  completedConcepts: number
  totalConcepts: number
  reviewCompleted: boolean
}

export function computeChapterConceptProgress(
  map: ChapterConceptMap,
  completedSections: string[]
): ChapterConceptProgressSummary {
  const completedSet = new Set(completedSections)
  const allIds = getAllConceptSectionIds(map)
  const totalUnits = allIds.length
  const completedUnits = allIds.filter((id) => completedSet.has(id)).length
  const completedConcepts = map.concepts.filter(
    (c) => completedSet.has(c.learnSectionId) && completedSet.has(c.practiceSectionId)
  ).length
  const reviewCompleted = completedSet.has(map.reviewSectionId)
  const percent = totalUnits === 0 ? 0 : Math.min(100, Math.round((completedUnits / totalUnits) * 100))

  return {
    completedUnits,
    totalUnits,
    percent,
    completedConcepts,
    totalConcepts: map.concepts.length,
    reviewCompleted
  }
}
