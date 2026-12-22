<script setup lang="ts">
import { CH19_CONCEPT_MAP } from '~/data/chapterConcepts/ch19'
import { getConceptBySlug } from '~/utils/chapterConcepts'

const route = useRoute()
const slug = computed(() => String(route.params.concept ?? ''))
const concept = computed(() => getConceptBySlug(CH19_CONCEPT_MAP, slug.value))

if (!concept.value) {
  throw createError({
    statusCode: 404,
    statusMessage: `找不到 Chapter 19 的概念練習頁：${slug.value}`
  })
}

const { markSectionComplete } = useLearningProgress(CH19_CONCEPT_MAP.chapterKey)

useHead(() => ({
  title: concept.value
    ? `${concept.value.badge} ${concept.value.titleZh}（練習） · Chapter 19 | 互動式普通化學`
    : 'Chapter 19 練習 | 互動式普通化學'
}))
</script>

<template>
  <ConceptPageShell
    v-if="concept"
    :concept-map="CH19_CONCEPT_MAP"
    :concept="concept"
    page="practice"
  >
    <AssessmentQuickCheckQuiz
      :chapter-key="CH19_CONCEPT_MAP.chapterKey"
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
