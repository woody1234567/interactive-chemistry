<script setup lang="ts">
import { CH16_CONCEPT_MAP } from '~/data/chapterConcepts/ch16'
import { getConceptBySlug } from '~/utils/chapterConcepts'

const route = useRoute()
const slug = computed(() => String(route.params.concept ?? ''))
const concept = computed(() => getConceptBySlug(CH16_CONCEPT_MAP, slug.value))

if (!concept.value) {
  throw createError({
    statusCode: 404,
    statusMessage: `找不到 Chapter 16 的概念練習頁：${slug.value}`
  })
}

const { markSectionComplete } = useLearningProgress(CH16_CONCEPT_MAP.chapterKey)

useHead(() => ({
  title: concept.value
    ? `${concept.value.badge} ${concept.value.titleZh}（練習） · Chapter 16 | 互動式普通化學`
    : 'Chapter 16 練習 | 互動式普通化學'
}))
</script>

<template>
  <ConceptPageShell
    v-if="concept"
    :concept-map="CH16_CONCEPT_MAP"
    :concept="concept"
    page="practice"
  >
    <AssessmentQuickCheckQuiz
      :chapter-key="CH16_CONCEPT_MAP.chapterKey"
      :questions="concept.quizQuestions"
      title="一、概念檢核測驗（3 題）"
      subtitle="作答紀錄將自動保存；完成全部 3 題即標記本概念練習完成。"
      @complete="markSectionComplete(concept.practiceSectionId)"
    />

    <AssessmentFlashcardDeck
      :flashcards="concept.flashcards"
      title="二、本概念核心字卡（點擊翻面檢視定義與實例）"
    />

    <AssessmentProblemsAccordion
      :problems="concept.problems"
      title="三、計算與實驗設計應用題（展開觀看步驟詳解）"
    />
  </ConceptPageShell>
</template>
