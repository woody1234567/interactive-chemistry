import type {
  AssessmentFlashcard,
  AssessmentProblem,
  AssessmentQuizQuestion
} from '../assessments/types'

export type ConceptGroupColor = 'teal' | 'amber' | 'emerald'

export interface ConceptGroup {
  id: string
  labelZh: string
  labelEn: string
  descriptionZh: string
  color: ConceptGroupColor
}

export interface ChapterConceptMeta {
  slug: string
  badge: string
  groupId: string
  titleZh: string
  titleEn: string
  summaryZh: string
  estimatedMinutes: number
  learnSectionId: string
  practiceSectionId: string
  flashcards: AssessmentFlashcard[]
  quizQuestions: AssessmentQuizQuestion[]
  problems: AssessmentProblem[]
}

export interface ChapterConceptMap {
  chapterNumber: number
  chapterKey: string
  partLabel: string
  titleZh: string
  subtitleEn: string
  introStory: string
  groups: ConceptGroup[]
  concepts: ChapterConceptMeta[]
  reviewSectionId: string
  reviewQuizQuestions: AssessmentQuizQuestion[]
}
