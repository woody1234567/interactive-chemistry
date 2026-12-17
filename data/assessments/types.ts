export interface AssessmentFlashcard {
  id: string
  termZh: string
  termEn: string
  definition: string
  example: string
}

export interface AssessmentQuizOption {
  id: string
  text: string
}

export interface AssessmentQuizQuestion {
  id: string
  question: string
  options: AssessmentQuizOption[]
  correctId: string
  explanation: string
}

export interface AssessmentProblem {
  id: string
  label: string
  question: string
  solution: string[]
}

export interface ChapterAssessmentData {
  chapterKey: string
  eyebrow?: string
  title?: string
  flashcards: AssessmentFlashcard[]
  quizQuestions: AssessmentQuizQuestion[]
  problems: AssessmentProblem[]
}
