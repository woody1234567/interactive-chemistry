<script setup lang="ts">
import type { ChapterConceptMap, ChapterConceptMeta } from '~/data/chapterConcepts/types'
import { getAdjacentConcepts } from '~/utils/chapterConcepts'

const props = defineProps<{
  conceptMap: ChapterConceptMap
  concept: ChapterConceptMeta
  page: 'learn' | 'practice'
}>()

const { isSectionComplete } = useLearningProgress(props.conceptMap.chapterKey)

const adjacent = computed(() => getAdjacentConcepts(props.conceptMap, props.concept.slug))

const group = computed(() =>
  props.conceptMap.groups.find((g) => g.id === props.concept.groupId)
)

const learnDone = computed(() => isSectionComplete(props.concept.learnSectionId))
const practiceDone = computed(() => isSectionComplete(props.concept.practiceSectionId))

const learnPath = computed(
  () => `/chapters/${props.conceptMap.chapterNumber}/${props.concept.slug}`
)
const practicePath = computed(
  () => `/chapters/${props.conceptMap.chapterNumber}/${props.concept.slug}/practice`
)
</script>

<template>
  <div>
    <!-- Sticky Top Concept Bar -->
    <div class="sticky top-[53px] sm:top-[61px] z-30 border-b border-stone-200 bg-white/95 backdrop-blur dark:border-stone-800 dark:bg-stone-900/95">
      <div class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-3 py-2 sm:px-6">
        <div class="flex items-center gap-2 min-w-0">
          <UButton
            :to="`/chapters/${conceptMap.chapterNumber}`"
            variant="ghost"
            color="neutral"
            size="xs"
            icon="i-lucide-arrow-left"
          >
            第 {{ conceptMap.chapterNumber }} 章目錄
          </UButton>
          <span class="hidden sm:inline text-xs text-stone-300 dark:text-stone-700">/</span>
          <span class="hidden sm:inline truncate text-xs font-semibold text-slate-700 dark:text-stone-200">
            {{ concept.badge }} {{ concept.titleZh }}
          </span>
        </div>

        <!-- 2-Page Stepper -->
        <div class="flex items-center gap-1.5">
          <UButton
            :to="learnPath"
            size="xs"
            :color="page === 'learn' ? 'primary' : 'neutral'"
            :variant="page === 'learn' ? 'solid' : 'soft'"
            :icon="learnDone ? 'i-lucide-check-circle-2' : 'i-lucide-flask-conical'"
          >
            1. 互動教學
          </UButton>
          <UButton
            :to="practicePath"
            size="xs"
            :color="page === 'practice' ? 'primary' : 'neutral'"
            :variant="page === 'practice' ? 'solid' : 'soft'"
            :icon="practiceDone ? 'i-lucide-check-circle-2' : 'i-lucide-clipboard-check'"
          >
            2. 概念練習
          </UButton>
        </div>
      </div>
    </div>

    <!-- Main Container -->
    <div class="mx-auto max-w-5xl px-3 py-5 sm:px-6 sm:py-8 space-y-6">
      <!-- Compact Concept Header -->
      <header class="rounded-2xl border border-stone-200 bg-gradient-to-r from-teal-950 via-slate-900 to-teal-900 p-4 sm:p-6 text-white dark:border-stone-800">
        <div class="flex flex-wrap items-center gap-2">
          <UBadge color="secondary" variant="solid" size="xs" class="font-mono font-bold text-slate-950">
            {{ concept.badge }}
          </UBadge>
          <span v-if="group" class="text-xs font-medium text-teal-200">
            {{ group.labelZh }}
          </span>
          <span class="text-xs text-teal-300/70">·</span>
          <span class="text-xs text-teal-200">
            {{ page === 'learn' ? 'Page 1 · 互動實驗室' : 'Page 2 · 概念檢核與習題' }}
          </span>
        </div>
        <h1 class="mt-2 text-xl sm:text-2xl font-extrabold tracking-tight">
          {{ concept.titleZh }}
        </h1>
        <p class="mt-0.5 text-xs sm:text-sm text-teal-200">
          {{ concept.titleEn }}
        </p>
        <p class="mt-2 text-xs sm:text-sm leading-relaxed text-teal-100/90">
          {{ concept.summaryZh }}
        </p>
      </header>

      <!-- Page Body -->
      <div class="space-y-6 min-w-0">
        <slot />
      </div>

      <!-- Bottom Navigation -->
      <nav class="flex flex-col gap-3 border-t border-stone-200 pt-5 sm:flex-row sm:items-center sm:justify-between dark:border-stone-800">
        <div>
          <UButton
            v-if="page === 'practice'"
            :to="learnPath"
            variant="outline"
            color="neutral"
            size="sm"
            icon="i-lucide-arrow-left"
          >
            回到 Page 1：互動教學
          </UButton>
          <UButton
            v-else-if="adjacent.prev"
            :to="`/chapters/${conceptMap.chapterNumber}/${adjacent.prev.slug}`"
            variant="outline"
            color="neutral"
            size="sm"
            icon="i-lucide-arrow-left"
          >
            上一概念：{{ adjacent.prev.badge }} {{ adjacent.prev.titleZh }}
          </UButton>
          <UButton
            v-else
            :to="`/chapters/${conceptMap.chapterNumber}`"
            variant="outline"
            color="neutral"
            size="sm"
            icon="i-lucide-layout-grid"
          >
            返回第 {{ conceptMap.chapterNumber }} 章目錄
          </UButton>
        </div>

        <div class="flex flex-wrap items-center gap-2 sm:justify-end">
          <UButton
            v-if="page === 'learn'"
            :to="practicePath"
            color="primary"
            variant="solid"
            size="sm"
            trailing-icon="i-lucide-arrow-right"
          >
            前往 Page 2：概念練習
          </UButton>
          <UButton
            v-else-if="adjacent.next"
            :to="`/chapters/${conceptMap.chapterNumber}/${adjacent.next.slug}`"
            color="primary"
            variant="solid"
            size="sm"
            trailing-icon="i-lucide-arrow-right"
          >
            下一概念：{{ adjacent.next.badge }} {{ adjacent.next.titleZh }}
          </UButton>
          <UButton
            v-else
            :to="`/chapters/${conceptMap.chapterNumber}/review`"
            color="secondary"
            variant="solid"
            size="sm"
            trailing-icon="i-lucide-award"
            class="text-slate-950 font-semibold"
          >
            進入第 {{ conceptMap.chapterNumber }} 章綜合複習
          </UButton>
        </div>
      </nav>
    </div>
  </div>
</template>
