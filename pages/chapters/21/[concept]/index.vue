<script setup lang="ts">
import type { Component } from 'vue'
import BeltOfStabilityLab from '~/components/chapters/ch21/concepts/BeltOfStabilityLab.vue'
import DecayKineticsDatingLab from '~/components/chapters/ch21/concepts/DecayKineticsDatingLab.vue'
import DetectionRadiotracersLab from '~/components/chapters/ch21/concepts/DetectionRadiotracersLab.vue'
import MassDefectBindingLab from '~/components/chapters/ch21/concepts/MassDefectBindingLab.vue'
import NuclearEquationsLab from '~/components/chapters/ch21/concepts/NuclearEquationsLab.vue'
import NuclearFissionReactorsLab from '~/components/chapters/ch21/concepts/NuclearFissionReactorsLab.vue'
import NuclearFusionStarsLab from '~/components/chapters/ch21/concepts/NuclearFusionStarsLab.vue'
import NuclearTransmutationsLab from '~/components/chapters/ch21/concepts/NuclearTransmutationsLab.vue'
import RadiationLivingSystemsLab from '~/components/chapters/ch21/concepts/RadiationLivingSystemsLab.vue'
import { CH21_CONCEPT_MAP } from '~/data/chapterConcepts/ch21'
import { getConceptBySlug } from '~/utils/chapterConcepts'

const route = useRoute()
const slug = computed(() => String(route.params.concept ?? ''))
const concept = computed(() => getConceptBySlug(CH21_CONCEPT_MAP, slug.value))

if (!concept.value) {
  throw createError({
    statusCode: 404,
    statusMessage: `找不到 Chapter 21 的概念頁面：${slug.value}`
  })
}

const componentMap: Record<string, Component> = {
  'c1-nuclear-equations': NuclearEquationsLab,
  'c2-belt-of-stability': BeltOfStabilityLab,
  'c3-transmutations': NuclearTransmutationsLab,
  'c4-decay-kinetics-dating': DecayKineticsDatingLab,
  'c5-detection-radiotracers': DetectionRadiotracersLab,
  'c6-mass-defect-binding': MassDefectBindingLab,
  'c7-nuclear-fission-reactors': NuclearFissionReactorsLab,
  'c8-nuclear-fusion-stars': NuclearFusionStarsLab,
  'c9-radiation-living-systems': RadiationLivingSystemsLab
}

const activeComponent = computed(() => (concept.value ? componentMap[concept.value.slug] : null))

const { markSectionComplete, toggleSectionComplete, isSectionComplete } = useLearningProgress(
  CH21_CONCEPT_MAP.chapterKey
)

const isCompleted = computed(() =>
  concept.value ? isSectionComplete(concept.value.learnSectionId) : false
)

useHead(() => ({
  title: concept.value
    ? `${concept.value.badge} ${concept.value.titleZh} · Chapter 21 | 互動式普通化學`
    : 'Chapter 21 | 互動式普通化學'
}))
</script>

<template>
  <ConceptPageShell
    v-if="concept"
    :concept-map="CH21_CONCEPT_MAP"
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
