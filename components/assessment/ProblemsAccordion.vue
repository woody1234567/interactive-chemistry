<script setup lang="ts">
import type { AssessmentProblem } from '~/data/assessments/types'

const props = withDefaults(
  defineProps<{
    problems: AssessmentProblem[]
    title?: string
  }>(),
  {
    title: '進階計算與實驗設計習題（展開觀看步驟詳解）'
  }
)

const accordionItems = computed(() =>
  props.problems.map((p) => ({
    label: p.label,
    value: p.id,
    question: p.question,
    solution: p.solution
  }))
)
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-4">
    <h3 class="text-sm font-bold text-slate-900 sm:text-base dark:text-stone-100">
      {{ title }}
    </h3>
    <UAccordion :items="accordionItems" type="multiple">
      <template #body="{ item }">
        <div class="space-y-3 pb-2 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-stone-300">
          <p class="font-medium text-slate-900 dark:text-stone-100">
            {{ item.question }}
          </p>
          <div class="space-y-1.5 rounded-xl border border-teal-200 bg-teal-50/50 p-3.5 dark:border-teal-800/70 dark:bg-teal-950/30">
            <div class="text-xs font-bold text-teal-800 dark:text-teal-300">
              分步解析
            </div>
            <p
              v-for="(line, i) in item.solution"
              :key="i"
              class="whitespace-pre-line text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-stone-300"
            >
              {{ line }}
            </p>
          </div>
        </div>
      </template>
    </UAccordion>
  </section>
</template>
