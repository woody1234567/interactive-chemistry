<script setup lang="ts">
import type { ChapterConceptMap, ConceptGroupColor } from '~/data/chapterConcepts/types'
import { computeChapterConceptProgress } from '~/utils/chapterConcepts'

const props = defineProps<{
  conceptMap: ChapterConceptMap
}>()

const { progress, resetProgress, isSectionComplete } = useLearningProgress(
  props.conceptMap.chapterKey
)

const toast = useToast()

const summary = computed(() =>
  computeChapterConceptProgress(props.conceptMap, progress.value.completedSections)
)

const hasAnyProgress = computed(
  () =>
    progress.value.completedSections.length > 0 ||
    Object.keys(progress.value.quizAnswers).length > 0
)

const firstIncompleteConcept = computed(
  () =>
    props.conceptMap.concepts.find(
      (c) => !isSectionComplete(c.learnSectionId) || !isSectionComplete(c.practiceSectionId)
    ) ?? props.conceptMap.concepts[0]
)

function conceptsInGroup(groupId: string) {
  return props.conceptMap.concepts.filter((c) => c.groupId === groupId)
}

function groupAccentClasses(color: ConceptGroupColor) {
  if (color === 'amber') {
    return {
      dot: 'bg-amber-500',
      badge: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
      borderHover: 'hover:border-amber-400 dark:hover:border-amber-500'
    }
  }
  if (color === 'emerald') {
    return {
      dot: 'bg-emerald-500',
      badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
      borderHover: 'hover:border-emerald-400 dark:hover:border-emerald-500'
    }
  }
  return {
    dot: 'bg-teal-500',
    badge: 'bg-teal-100 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300',
    borderHover: 'hover:border-teal-400 dark:hover:border-teal-500'
  }
}

function handleReset() {
  resetProgress()
  toast.add({
    title: '已重設本章學習進度',
    description: '本機儲存的單元完成紀錄與測驗作答已清除。',
    icon: 'i-lucide-rotate-ccw',
    color: 'neutral'
  })
}
</script>

<template>
  <div class="mx-auto max-w-6xl px-3 py-5 sm:px-6 sm:py-8 lg:px-8 space-y-6 sm:space-y-8">
    <!-- Top Breadcrumb -->
    <div class="flex items-center justify-between gap-2">
      <UButton
        to="/"
        variant="link"
        color="primary"
        size="xs"
        icon="i-lucide-arrow-left"
        class="px-0 font-semibold"
      >
        返回全書章節目錄
      </UButton>
      <UButton
        v-if="firstIncompleteConcept"
        :to="`/chapters/${conceptMap.chapterNumber}/${firstIncompleteConcept.slug}`"
        size="xs"
        color="primary"
        variant="soft"
        trailing-icon="i-lucide-play"
      >
        {{ hasAnyProgress ? '繼續學習' : '開始第一個概念' }}
      </UButton>
    </div>

    <!-- Chapter Banner -->
    <section class="rounded-2xl bg-gradient-to-r from-teal-950 via-slate-900 to-teal-900 p-5 text-white sm:p-7 lg:p-8 dark:ring-1 dark:ring-white/10">
      <div class="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
        <div class="min-w-0 max-w-3xl">
          <div class="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-amber-300">
            {{ conceptMap.partLabel }}
          </div>
          <h1 class="mt-1.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Chapter {{ conceptMap.chapterNumber }} · {{ conceptMap.titleZh }}
          </h1>
          <p class="mt-1 text-xs sm:text-sm text-teal-200">
            {{ conceptMap.subtitleEn }}
          </p>
          <p class="mt-3 text-xs sm:text-sm leading-relaxed text-teal-100/90">
            {{ conceptMap.introStory }}
          </p>
        </div>

        <div class="w-full lg:w-auto lg:min-w-[250px] shrink-0 rounded-xl bg-white/10 p-4 backdrop-blur ring-1 ring-white/15">
          <div class="flex items-center justify-between text-xs font-semibold text-teal-100">
            <span>本章快速複習進度</span>
            <span class="font-mono text-amber-300">{{ summary.percent }}%</span>
          </div>
          <UProgress
            :model-value="summary.percent"
            color="secondary"
            size="sm"
            class="mt-2"
          />
          <div class="mt-2.5 flex items-center justify-between text-[11px] text-teal-200/85">
            <span>已完成 {{ summary.completedUnits }} / {{ summary.totalUnits }} 單元</span>
            <button
              v-if="hasAnyProgress"
              type="button"
              class="inline-flex items-center gap-1 hover:text-white underline cursor-pointer"
              @click="handleReset"
            >
              <UIcon name="i-lucide-rotate-ccw" class="h-3 w-3" />
              重設
            </button>
          </div>
          <div class="mt-1.5 text-[11px] text-teal-200/75">
            概念完成：{{ summary.completedConcepts }} / {{ summary.totalConcepts }} · 綜合複習：{{ summary.reviewCompleted ? '已完成' : '未完成' }}
          </div>
        </div>
      </div>
    </section>

    <!-- Concept Groups -->
    <div class="space-y-6 sm:space-y-8">
      <section
        v-for="group in conceptMap.groups"
        :key="group.id"
        class="space-y-3 sm:space-y-4"
      >
        <div class="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div class="flex items-center gap-2">
              <span class="h-2.5 w-2.5 rounded-full" :class="groupAccentClasses(group.color).dot" />
              <h2 class="text-base sm:text-lg font-bold text-slate-900 dark:text-stone-100">
                {{ group.labelZh }}
              </h2>
              <span class="hidden sm:inline text-xs font-medium text-slate-400 dark:text-stone-500">
                {{ group.labelEn }}
              </span>
            </div>
            <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-stone-400">
              {{ group.descriptionZh }}
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div
            v-for="concept in conceptsInGroup(group.id)"
            :key="concept.slug"
            class="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-4 sm:p-5 shadow-sm transition-all dark:border-stone-800 dark:bg-stone-900"
            :class="groupAccentClasses(group.color).borderHover"
          >
            <div>
              <div class="flex items-center justify-between gap-2">
                <span
                  class="inline-flex items-center rounded-md px-2 py-0.5 font-mono text-xs font-bold"
                  :class="groupAccentClasses(group.color).badge"
                >
                  {{ concept.badge }}
                </span>
                <span class="text-[11px] text-slate-400 dark:text-stone-500">
                  約 {{ concept.estimatedMinutes }} 分鐘
                </span>
              </div>

              <h3 class="mt-2.5 text-base font-bold text-slate-900 dark:text-stone-100">
                {{ concept.titleZh }}
              </h3>
              <div class="text-xs font-medium text-slate-500 dark:text-stone-400">
                {{ concept.titleEn }}
              </div>
              <p class="mt-2 text-xs leading-relaxed text-slate-600 dark:text-stone-400">
                {{ concept.summaryZh }}
              </p>
            </div>

            <div class="mt-4 pt-3 border-t border-stone-100 dark:border-stone-800 space-y-2.5">
              <div class="flex items-center gap-3 text-[11px] font-medium">
                <span
                  class="inline-flex items-center gap-1"
                  :class="
                    isSectionComplete(concept.learnSectionId)
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-slate-400 dark:text-stone-500'
                  "
                >
                  <UIcon
                    :name="
                      isSectionComplete(concept.learnSectionId)
                        ? 'i-lucide-check-circle-2'
                        : 'i-lucide-circle'
                    "
                    class="h-3.5 w-3.5"
                  />
                  互動教學
                </span>
                <span
                  class="inline-flex items-center gap-1"
                  :class="
                    isSectionComplete(concept.practiceSectionId)
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-slate-400 dark:text-stone-500'
                  "
                >
                  <UIcon
                    :name="
                      isSectionComplete(concept.practiceSectionId)
                        ? 'i-lucide-check-circle-2'
                        : 'i-lucide-circle'
                    "
                    class="h-3.5 w-3.5"
                  />
                  概念練習（{{ concept.quizQuestions.length }} 題）
                </span>
              </div>

              <div class="grid grid-cols-2 gap-2">
                <UButton
                  :to="`/chapters/${conceptMap.chapterNumber}/${concept.slug}`"
                  color="primary"
                  variant="solid"
                  size="xs"
                  block
                  icon="i-lucide-flask-conical"
                >
                  互動教學
                </UButton>
                <UButton
                  :to="`/chapters/${conceptMap.chapterNumber}/${concept.slug}/practice`"
                  color="neutral"
                  variant="outline"
                  size="xs"
                  block
                  icon="i-lucide-clipboard-check"
                >
                  概念練習
                </UButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>

    <!-- Comprehensive Review CTA -->
    <section class="rounded-2xl border border-teal-200 bg-gradient-to-r from-teal-50 via-white to-amber-50/70 p-5 sm:p-6 dark:border-teal-900/60 dark:from-teal-950/40 dark:via-stone-900 dark:to-amber-950/30">
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div class="space-y-1">
          <div class="flex items-center gap-2">
            <UBadge color="secondary" variant="subtle" size="xs">
              全章總複習
            </UBadge>
            <UBadge
              v-if="summary.reviewCompleted"
              color="success"
              variant="subtle"
              size="xs"
              icon="i-lucide-check-circle-2"
            >
              已完成
            </UBadge>
          </div>
          <h2 class="text-lg font-bold text-slate-900 dark:text-stone-100">
            Chapter {{ conceptMap.chapterNumber }} 綜合複習與跨概念測驗
          </h2>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-stone-400">
            包含 {{ conceptMap.reviewQuizQuestions.length }} 題跨概念綜合選擇題、全章核心字卡總覽與所有進階計算／實驗設計習題。
          </p>
        </div>

        <UButton
          :to="`/chapters/${conceptMap.chapterNumber}/review`"
          color="primary"
          size="md"
          trailing-icon="i-lucide-arrow-right"
          class="shrink-0 justify-center"
        >
          前往綜合複習頁
        </UButton>
      </div>
    </section>
  </div>
</template>
