<script setup lang="ts">
import { CH13_CONCEPT_MAP } from '~/data/chapterConcepts/ch13'
import {
  computeChapterConceptProgress,
  getAllChapterFlashcards,
  getAllChapterProblems
} from '~/utils/chapterConcepts'

useHead({
  title: 'Chapter 13 綜合複習：溶液的性質 | 互動式普通化學'
})

const { progress, markSectionComplete, isSectionComplete } = useLearningProgress(
  CH13_CONCEPT_MAP.chapterKey
)

const allFlashcards = computed(() => getAllChapterFlashcards(CH13_CONCEPT_MAP))
const allProblems = computed(() => getAllChapterProblems(CH13_CONCEPT_MAP))
const summary = computed(() =>
  computeChapterConceptProgress(CH13_CONCEPT_MAP, progress.value.completedSections)
)
</script>

<template>
  <div class="mx-auto max-w-5xl px-3 py-5 sm:px-6 sm:py-8 space-y-6">
    <!-- Top Bar -->
    <div class="flex items-center justify-between gap-2">
      <UButton
        to="/chapters/13"
        variant="link"
        color="primary"
        size="xs"
        icon="i-lucide-arrow-left"
        class="px-0 font-semibold"
      >
        返回第 13 章概念目錄
      </UButton>
      <UBadge
        :color="summary.reviewCompleted ? 'success' : 'primary'"
        variant="subtle"
        size="xs"
      >
        本章進度：{{ summary.percent }}%（{{ summary.completedUnits }}/{{ summary.totalUnits }}）
      </UBadge>
    </div>

    <!-- Review Banner -->
    <header class="rounded-2xl bg-gradient-to-r from-teal-950 via-slate-900 to-teal-900 p-5 sm:p-7 text-white dark:ring-1 dark:ring-white/10">
      <div class="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-amber-300">
        {{ CH13_CONCEPT_MAP.partLabel }} · 綜合複習
      </div>
      <h1 class="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight">
        Chapter 13 綜合複習與跨概念測驗
      </h1>
      <p class="mt-1 text-xs sm:text-sm text-teal-200">
        {{ CH13_CONCEPT_MAP.titleZh }} · {{ CH13_CONCEPT_MAP.subtitleEn }}
      </p>
      <p class="mt-3 text-xs sm:text-sm leading-relaxed text-teal-100/90">
        一次串聯三步驟溶解焓與熵增、動態溶解平衡與過飽和、相似相溶與分子結構、亨利定律與溶解度曲線、五大濃度換算與溫度效應、拉午耳定律、沸點上升／凝固點下降與凡特荷夫因子、滲透壓與莫耳質量測定，以及膠體廷得耳效應與布朗運動，檢驗你是否已融會貫通全章重點。
      </p>
    </header>

    <!-- Quick-Jump Concept Status Strip -->
    <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-5 dark:border-stone-800 dark:bg-stone-900 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h2 class="text-sm font-bold text-slate-900 dark:text-stone-100">
          各概念完成狀態（點擊快速跳轉複習）
        </h2>
        <span class="text-xs text-slate-500 dark:text-stone-400">
          已完成 {{ summary.completedConcepts }} / {{ summary.totalConcepts }} 個完整概念
        </span>
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="c in CH13_CONCEPT_MAP.concepts"
          :key="c.slug"
          :to="`/chapters/13/${c.slug}`"
          size="xs"
          :color="
            isSectionComplete(c.learnSectionId) && isSectionComplete(c.practiceSectionId)
              ? 'success'
              : 'neutral'
          "
          :variant="
            isSectionComplete(c.learnSectionId) && isSectionComplete(c.practiceSectionId)
              ? 'soft'
              : 'outline'
          "
          :icon="
            isSectionComplete(c.learnSectionId) && isSectionComplete(c.practiceSectionId)
              ? 'i-lucide-check-circle-2'
              : 'i-lucide-circle'
          "
        >
          {{ c.badge }} {{ c.titleZh }}
        </UButton>
      </div>
    </section>

    <!-- Comprehensive Review Assessment -->
    <AssessmentQuickCheckQuiz
      :chapter-key="CH13_CONCEPT_MAP.chapterKey"
      :questions="CH13_CONCEPT_MAP.reviewQuizQuestions"
      title="一、跨概念綜合測驗（10 題）"
      subtitle="涵蓋第 13 章全部 9 個核心概念；完成全部 10 題即可標記綜合複習完成。"
      @complete="markSectionComplete(CH13_CONCEPT_MAP.reviewSectionId)"
    />

    <AssessmentFlashcardDeck
      :flashcards="allFlashcards"
      title="二、全章核心概念字卡總覽（點擊翻面複習）"
    />

    <AssessmentProblemsAccordion
      :problems="allProblems"
      title="三、全章進階計算與實驗設計習題"
    />

    <!-- Bottom Navigation -->
    <nav class="flex flex-col gap-3 border-t border-stone-200 pt-5 sm:flex-row sm:items-center sm:justify-between dark:border-stone-800">
      <UButton
        to="/chapters/13"
        variant="outline"
        color="neutral"
        size="sm"
        icon="i-lucide-layout-grid"
      >
        返回第 13 章目錄
      </UButton>
      <UButton
        to="/chapters/14"
        color="primary"
        variant="solid"
        size="sm"
        trailing-icon="i-lucide-arrow-right"
      >
        前往 Chapter 14：化學動力學
      </UButton>
    </nav>
  </div>
</template>
