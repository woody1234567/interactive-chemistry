<script setup lang="ts">
import type { Component } from 'vue'
import AtomicRadiiBondLengthLab from '~/components/chapters/ch07/concepts/AtomicRadiiBondLengthLab.vue'
import EffectiveNuclearChargeLab from '~/components/chapters/ch07/concepts/EffectiveNuclearChargeLab.vue'
import ElectronAffinityLab from '~/components/chapters/ch07/concepts/ElectronAffinityLab.vue'
import Group1And2MetalsLab from '~/components/chapters/ch07/concepts/Group1And2MetalsLab.vue'
import IonicRadiiBatteryLab from '~/components/chapters/ch07/concepts/IonicRadiiBatteryLab.vue'
import IonizationEnergyLab from '~/components/chapters/ch07/concepts/IonizationEnergyLab.vue'
import MetalsNonmetalsOxidesLab from '~/components/chapters/ch07/concepts/MetalsNonmetalsOxidesLab.vue'
import PeriodicTableHistoryLab from '~/components/chapters/ch07/concepts/PeriodicTableHistoryLab.vue'
import SelectedNonmetalsLab from '~/components/chapters/ch07/concepts/SelectedNonmetalsLab.vue'
import { CH07_CONCEPT_MAP } from '~/data/chapterConcepts/ch07'
import { getConceptBySlug } from '~/utils/chapterConcepts'

const route = useRoute()
const slug = computed(() => String(route.params.concept ?? ''))
const concept = computed(() => getConceptBySlug(CH07_CONCEPT_MAP, slug.value))

if (!concept.value) {
  throw createError({
    statusCode: 404,
    statusMessage: `找不到 Chapter 7 的概念頁面：${slug.value}`
  })
}

const componentMap: Record<string, Component> = {
  'c1-periodic-history': PeriodicTableHistoryLab,
  'c2-zeff': EffectiveNuclearChargeLab,
  'c3-atomic-radii': AtomicRadiiBondLengthLab,
  'c4-ionic-radii': IonicRadiiBatteryLab,
  'c5-ionization-energy': IonizationEnergyLab,
  'c6-electron-affinity': ElectronAffinityLab,
  'c7-metals-oxides': MetalsNonmetalsOxidesLab,
  'c8-group-1-2': Group1And2MetalsLab,
  'c9-nonmetals': SelectedNonmetalsLab
}

const activeComponent = computed(() => (concept.value ? componentMap[concept.value.slug] : null))

const { markSectionComplete, toggleSectionComplete, isSectionComplete } = useLearningProgress(
  CH07_CONCEPT_MAP.chapterKey
)

const isCompleted = computed(() =>
  concept.value ? isSectionComplete(concept.value.learnSectionId) : false
)

useHead(() => ({
  title: concept.value
    ? `${concept.value.badge} ${concept.value.titleZh} · Chapter 7 | 互動式普通化學`
    : 'Chapter 7 | 互動式普通化學'
}))
</script>

<template>
  <ConceptPageShell
    v-if="concept"
    :concept-map="CH07_CONCEPT_MAP"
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
