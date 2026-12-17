<script setup lang="ts">
import SolutionEnthalpyLab from '~/components/chapters/ch13/SolutionEnthalpyLab.vue'
import SaturationEquilibriumLab from '~/components/chapters/ch13/SaturationEquilibriumLab.vue'
import LikeDissolvesLikeLab from '~/components/chapters/ch13/LikeDissolvesLikeLab.vue'
import GasSolidSolubilityLab from '~/components/chapters/ch13/GasSolidSolubilityLab.vue'
import ConcentrationConverterLab from '~/components/chapters/ch13/ConcentrationConverterLab.vue'
import RaoultVaporPressureLab from '~/components/chapters/ch13/RaoultVaporPressureLab.vue'
import BoilingFreezingPhaseLab from '~/components/chapters/ch13/BoilingFreezingPhaseLab.vue'
import OsmosisMolarMassLab from '~/components/chapters/ch13/OsmosisMolarMassLab.vue'
import ColloidsTyndallLab from '~/components/chapters/ch13/ColloidsTyndallLab.vue'
import { CH13_ASSESSMENT } from '~/data/assessments/ch13'

useHead({
  title: 'Chapter 13：溶液的性質 | 互動式普通化學'
})

const { markSectionComplete } = useLearningProgress('ch13')

const sections = [
  { id: 'sec-solution-enthalpy', label: '溶解過程、熵增與焓循環' },
  { id: 'sec-saturation-equilibrium', label: '動態溶解平衡與過飽和' },
  { id: 'sec-like-dissolves-like', label: '相似相溶與分子結構' },
  { id: 'sec-gas-solid-solubility', label: '壓力與溫度對溶解度影響' },
  { id: 'sec-concentration-converter', label: '五大溶液濃度表示與互換' },
  { id: 'sec-raoult-vapor-pressure', label: '蒸氣壓下降與拉午耳定律' },
  { id: 'sec-boiling-freezing', label: '沸點上升、凝固點下降與 i 值' },
  { id: 'sec-osmosis-molarmass', label: '滲透壓、紅血球與莫耳質量' },
  { id: 'sec-colloids-tyndall', label: '膠體、廷得耳效應與布朗運動' },
  { id: 'sec-assessment', label: '字卡、隨堂測驗與習題' }
]
</script>

<template>
  <ChapterPageShell
    chapter-key="ch13"
    part-label="Part III · States of Matter & Solutions · Chapter 13"
    title-zh="溶液的性質"
    subtitle-en="Properties of Solutions"
    :sections="sections"
  >
    <SolutionEnthalpyLab @complete="markSectionComplete('sec-solution-enthalpy')" />
    <SaturationEquilibriumLab @complete="markSectionComplete('sec-saturation-equilibrium')" />
    <LikeDissolvesLikeLab @complete="markSectionComplete('sec-like-dissolves-like')" />
    <GasSolidSolubilityLab @complete="markSectionComplete('sec-gas-solid-solubility')" />
    <ConcentrationConverterLab @complete="markSectionComplete('sec-concentration-converter')" />
    <RaoultVaporPressureLab @complete="markSectionComplete('sec-raoult-vapor-pressure')" />
    <BoilingFreezingPhaseLab @complete="markSectionComplete('sec-boiling-freezing')" />
    <OsmosisMolarMassLab @complete="markSectionComplete('sec-osmosis-molarmass')" />
    <ColloidsTyndallLab @complete="markSectionComplete('sec-colloids-tyndall')" />
    <ChapterAssessment
      :chapter-key="CH13_ASSESSMENT.chapterKey"
      :eyebrow="CH13_ASSESSMENT.eyebrow"
      :title="CH13_ASSESSMENT.title"
      :flashcards="CH13_ASSESSMENT.flashcards"
      :quiz-questions="CH13_ASSESSMENT.quizQuestions"
      :problems="CH13_ASSESSMENT.problems"
      @complete="markSectionComplete('sec-assessment')"
    />
  </ChapterPageShell>
</template>
