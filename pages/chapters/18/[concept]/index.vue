<script setup lang="ts">
import type { Component } from 'vue'
import AcidRainSmogLab from '~/components/chapters/ch18/concepts/AcidRainSmogLab.vue'
import AtmosphereLayersLab from '~/components/chapters/ch18/concepts/AtmosphereLayersLab.vue'
import GreenChemistryLab from '~/components/chapters/ch18/concepts/GreenChemistryLab.vue'
import GreenhouseClimateLab from '~/components/chapters/ch18/concepts/GreenhouseClimateLab.vue'
import OzoneDepletionLab from '~/components/chapters/ch18/concepts/OzoneDepletionLab.vue'
import PhotochemistryLab from '~/components/chapters/ch18/concepts/PhotochemistryLab.vue'
import WaterCycleSalinityLab from '~/components/chapters/ch18/concepts/WaterCycleSalinityLab.vue'
import WaterPurificationLab from '~/components/chapters/ch18/concepts/WaterPurificationLab.vue'
import WaterQualityOceanLab from '~/components/chapters/ch18/concepts/WaterQualityOceanLab.vue'
import { CH18_CONCEPT_MAP } from '~/data/chapterConcepts/ch18'
import { getConceptBySlug } from '~/utils/chapterConcepts'

const route = useRoute()
const slug = computed(() => String(route.params.concept ?? ''))
const concept = computed(() => getConceptBySlug(CH18_CONCEPT_MAP, slug.value))

if (!concept.value) {
  throw createError({
    statusCode: 404,
    statusMessage: `找不到 Chapter 18 的概念頁面：${slug.value}`
  })
}

const componentMap: Record<string, Component> = {
  'c1-atmosphere-layers': AtmosphereLayersLab,
  'c2-photochemistry': PhotochemistryLab,
  'c3-ozone-depletion': OzoneDepletionLab,
  'c4-acid-rain-smog': AcidRainSmogLab,
  'c5-greenhouse-climate': GreenhouseClimateLab,
  'c6-water-cycle-salinity': WaterCycleSalinityLab,
  'c7-water-quality-ocean': WaterQualityOceanLab,
  'c8-water-purification': WaterPurificationLab,
  'c9-green-chemistry': GreenChemistryLab
}

const activeComponent = computed(() => (concept.value ? componentMap[concept.value.slug] : null))

const { markSectionComplete, toggleSectionComplete, isSectionComplete } = useLearningProgress(
  CH18_CONCEPT_MAP.chapterKey
)

const isCompleted = computed(() =>
  concept.value ? isSectionComplete(concept.value.learnSectionId) : false
)

useHead(() => ({
  title: concept.value
    ? `${concept.value.badge} ${concept.value.titleZh} · Chapter 18 | 互動式普通化學`
    : 'Chapter 18 | 互動式普通化學'
}))
</script>

<template>
  <ConceptPageShell
    v-if="concept"
    :concept-map="CH18_CONCEPT_MAP"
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
