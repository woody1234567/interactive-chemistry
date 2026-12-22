<script setup lang="ts">
import type { Component } from 'vue'
import BondEnthalpyLab from '~/components/chapters/ch05/concepts/BondEnthalpyLab.vue'
import CalorimetryLab from '~/components/chapters/ch05/concepts/CalorimetryLab.vue'
import ChemicalEnergyElectrostaticsLab from '~/components/chapters/ch05/concepts/ChemicalEnergyElectrostaticsLab.vue'
import EnthalpyPVWorkLab from '~/components/chapters/ch05/concepts/EnthalpyPVWorkLab.vue'
import FirstLawStateFunctionLab from '~/components/chapters/ch05/concepts/FirstLawStateFunctionLab.vue'
import FoodsAndFuelsLab from '~/components/chapters/ch05/concepts/FoodsAndFuelsLab.vue'
import FormationEnthalpyLab from '~/components/chapters/ch05/concepts/FormationEnthalpyLab.vue'
import HessLawLab from '~/components/chapters/ch05/concepts/HessLawLab.vue'
import ReactionEnthalpyLab from '~/components/chapters/ch05/concepts/ReactionEnthalpyLab.vue'
import { CH05_CONCEPT_MAP } from '~/data/chapterConcepts/ch05'
import { getConceptBySlug } from '~/utils/chapterConcepts'

const route = useRoute()
const slug = computed(() => String(route.params.concept ?? ''))
const concept = computed(() => getConceptBySlug(CH05_CONCEPT_MAP, slug.value))

if (!concept.value) {
  throw createError({
    statusCode: 404,
    statusMessage: `找不到 Chapter 5 的概念頁面：${slug.value}`
  })
}

const componentMap: Record<string, Component> = {
  'c1-chemical-energy': ChemicalEnergyElectrostaticsLab,
  'c2-first-law': FirstLawStateFunctionLab,
  'c3-enthalpy-pv': EnthalpyPVWorkLab,
  'c4-reaction-enthalpy': ReactionEnthalpyLab,
  'c5-calorimetry': CalorimetryLab,
  'c6-hess-law': HessLawLab,
  'c7-formation-enthalpy': FormationEnthalpyLab,
  'c8-bond-enthalpy': BondEnthalpyLab,
  'c9-foods-fuels': FoodsAndFuelsLab
}

const activeComponent = computed(() => (concept.value ? componentMap[concept.value.slug] : null))

const { markSectionComplete, toggleSectionComplete, isSectionComplete } = useLearningProgress(
  CH05_CONCEPT_MAP.chapterKey
)

const isCompleted = computed(() =>
  concept.value ? isSectionComplete(concept.value.learnSectionId) : false
)

useHead(() => ({
  title: concept.value
    ? `${concept.value.badge} ${concept.value.titleZh} · Chapter 5 | 互動式普通化學`
    : 'Chapter 5 | 互動式普通化學'
}))
</script>

<template>
  <ConceptPageShell
    v-if="concept"
    :concept-map="CH05_CONCEPT_MAP"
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
