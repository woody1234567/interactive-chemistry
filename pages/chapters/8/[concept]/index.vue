<script setup lang="ts">
import type { Component } from 'vue'
import BondStrengthLengthLab from '~/components/chapters/ch08/concepts/BondStrengthLengthLab.vue'
import BondTypesLewisSymbols from '~/components/chapters/ch08/concepts/BondTypesLewisSymbols.vue'
import BornHaberCycleLab from '~/components/chapters/ch08/concepts/BornHaberCycleLab.vue'
import CovalentMultipleBondsLab from '~/components/chapters/ch08/concepts/CovalentMultipleBondsLab.vue'
import IonicLatticeEnergyLab from '~/components/chapters/ch08/concepts/IonicLatticeEnergyLab.vue'
import LewisFormalChargeLab from '~/components/chapters/ch08/concepts/LewisFormalChargeLab.vue'
import OctetExceptionsLab from '~/components/chapters/ch08/concepts/OctetExceptionsLab.vue'
import PolarityDipoleLab from '~/components/chapters/ch08/concepts/PolarityDipoleLab.vue'
import ResonanceHybridLab from '~/components/chapters/ch08/concepts/ResonanceHybridLab.vue'
import { CH08_CONCEPT_MAP } from '~/data/chapterConcepts/ch08'
import { getConceptBySlug } from '~/utils/chapterConcepts'

const route = useRoute()
const slug = computed(() => String(route.params.concept ?? ''))
const concept = computed(() => getConceptBySlug(CH08_CONCEPT_MAP, slug.value))

if (!concept.value) {
  throw createError({
    statusCode: 404,
    statusMessage: `找不到 Chapter 8 的概念頁面：${slug.value}`
  })
}

const componentMap: Record<string, Component> = {
  'c1-lewis-symbols': BondTypesLewisSymbols,
  'c2-ionic-lattice': IonicLatticeEnergyLab,
  'c3-born-haber': BornHaberCycleLab,
  'c4-covalent-bonds': CovalentMultipleBondsLab,
  'c5-polarity-dipole': PolarityDipoleLab,
  'c6-lewis-formal-charge': LewisFormalChargeLab,
  'c7-resonance': ResonanceHybridLab,
  'c8-octet-exceptions': OctetExceptionsLab,
  'c9-bond-strength-length': BondStrengthLengthLab
}

const activeComponent = computed(() => (concept.value ? componentMap[concept.value.slug] : null))

const { markSectionComplete, toggleSectionComplete, isSectionComplete } = useLearningProgress(
  CH08_CONCEPT_MAP.chapterKey
)

const isCompleted = computed(() =>
  concept.value ? isSectionComplete(concept.value.learnSectionId) : false
)

useHead(() => ({
  title: concept.value
    ? `${concept.value.badge} ${concept.value.titleZh} · Chapter 8 | 互動式普通化學`
    : 'Chapter 8 | 互動式普通化學'
}))
</script>

<template>
  <ConceptPageShell
    v-if="concept"
    :concept-map="CH08_CONCEPT_MAP"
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
