<script setup lang="ts">
import type { Component } from 'vue'
import Ch02AtomicTheoryLab from '~/components/chapters/ch02/concepts/Ch02AtomicTheoryLab.vue'
import Ch02AtomicWeightLab from '~/components/chapters/ch02/concepts/Ch02AtomicWeightLab.vue'
import Ch02DiscoveryLab from '~/components/chapters/ch02/concepts/Ch02DiscoveryLab.vue'
import Ch02IonsLab from '~/components/chapters/ch02/concepts/Ch02IonsLab.vue'
import Ch02ModernAtomLab from '~/components/chapters/ch02/concepts/Ch02ModernAtomLab.vue'
import Ch02MoleculesLab from '~/components/chapters/ch02/concepts/Ch02MoleculesLab.vue'
import Ch02NomenclatureLab from '~/components/chapters/ch02/concepts/Ch02NomenclatureLab.vue'
import Ch02OrganicIntroLab from '~/components/chapters/ch02/concepts/Ch02OrganicIntroLab.vue'
import Ch02PeriodicTableLab from '~/components/chapters/ch02/concepts/Ch02PeriodicTableLab.vue'
import { CH02_CONCEPT_MAP } from '~/data/chapterConcepts/ch02'
import { getConceptBySlug } from '~/utils/chapterConcepts'

const route = useRoute()
const slug = computed(() => String(route.params.concept ?? ''))
const concept = computed(() => getConceptBySlug(CH02_CONCEPT_MAP, slug.value))

if (!concept.value) {
  throw createError({
    statusCode: 404,
    statusMessage: `找不到 Chapter 2 的概念頁面：${slug.value}`
  })
}

const componentMap: Record<string, Component> = {
  'c1-atomic-theory': Ch02AtomicTheoryLab,
  'c2-discovery': Ch02DiscoveryLab,
  'c3-modern-atom': Ch02ModernAtomLab,
  'c4-atomic-weight': Ch02AtomicWeightLab,
  'c5-periodic-table': Ch02PeriodicTableLab,
  'c6-molecules': Ch02MoleculesLab,
  'c7-ions': Ch02IonsLab,
  'c8-nomenclature': Ch02NomenclatureLab,
  'c9-organic-intro': Ch02OrganicIntroLab
}

const activeComponent = computed(() => (concept.value ? componentMap[concept.value.slug] : null))

const { markSectionComplete, toggleSectionComplete, isSectionComplete } = useLearningProgress(
  CH02_CONCEPT_MAP.chapterKey
)

const isCompleted = computed(() =>
  concept.value ? isSectionComplete(concept.value.learnSectionId) : false
)

useHead(() => ({
  title: concept.value
    ? `${concept.value.badge} ${concept.value.titleZh} · Chapter 2 | 互動式普通化學`
    : 'Chapter 2 | 互動式普通化學'
}))
</script>

<template>
  <ConceptPageShell
    v-if="concept"
    :concept-map="CH02_CONCEPT_MAP"
    :concept="concept"
    page="learn"
  >
    <component
      :is="activeComponent"
      v-if="activeComponent"
      @complete="markSectionComplete(concept.learnSectionId)"
    />

    <!-- Quick Completion Bar -->
    <div class="flex flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between dark:border-stone-800 dark:bg-stone-900">
      <div class="flex items-center gap-2.5 text-xs sm:text-sm">
        <UIcon
          :name="isCompleted ? 'i-lucide-check-circle-2' : 'i-lucide-sparkles'"
          class="h-5 w-5 shrink-0"
          :class="isCompleted ? 'text-emerald-500' : 'text-teal-600 dark:text-teal-400'"
        />
        <span class="font-medium text-slate-700 dark:text-stone-200">
          {{
            isCompleted
              ? '已完成本概念的互動教學！接著可前往概念練習自我檢核。'
              : '操作上方互動實驗室即會自動記錄完成，或可手動標記進度。'
          }}
        </span>
      </div>
      <UButton
        size="xs"
        :color="isCompleted ? 'success' : 'primary'"
        :variant="isCompleted ? 'soft' : 'outline'"
        :icon="isCompleted ? 'i-lucide-check' : 'i-lucide-check-circle-2'"
        class="self-start sm:self-auto shrink-0"
        @click="toggleSectionComplete(concept.learnSectionId)"
      >
        {{ isCompleted ? '已完成互動教學' : '標記教學已完成' }}
      </UButton>
    </div>
  </ConceptPageShell>
</template>
