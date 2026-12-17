<script setup lang="ts">
import ChemicalEnergyElectrostaticsLab from '~/components/chapters/ch05/ChemicalEnergyElectrostaticsLab.vue'
import FirstLawStateFunctionLab from '~/components/chapters/ch05/FirstLawStateFunctionLab.vue'
import EnthalpyPVWorkLab from '~/components/chapters/ch05/EnthalpyPVWorkLab.vue'
import ReactionEnthalpyLab from '~/components/chapters/ch05/ReactionEnthalpyLab.vue'
import CalorimetryLab from '~/components/chapters/ch05/CalorimetryLab.vue'
import HessLawLab from '~/components/chapters/ch05/HessLawLab.vue'
import FormationEnthalpyLab from '~/components/chapters/ch05/FormationEnthalpyLab.vue'
import BondEnthalpyLab from '~/components/chapters/ch05/BondEnthalpyLab.vue'
import FoodsAndFuelsLab from '~/components/chapters/ch05/FoodsAndFuelsLab.vue'
import { CH05_ASSESSMENT } from '~/data/assessments/ch05'

useHead({
  title: 'Chapter 5：熱化學 | 互動式普通化學'
})

const { markSectionComplete } = useLearningProgress('ch05')

const sections = [
  { id: 'sec-chemical-energy', label: '化學能與靜電位能' },
  { id: 'sec-first-law', label: '熱力學第一定律與狀態函數' },
  { id: 'sec-enthalpy-pv', label: '焓與壓力–體積功' },
  { id: 'sec-reaction-enthalpy', label: '反應焓與熱化學方程式' },
  { id: 'sec-calorimetry', label: '熱量計與比熱實驗室' },
  { id: 'sec-hess-law', label: '黑斯定律與反應路徑' },
  { id: 'sec-formation-enthalpy', label: '標準生成焓計算器' },
  { id: 'sec-bond-enthalpy', label: '鍵能估算反應焓' },
  { id: 'sec-foods-fuels', label: '食物熱值與能源燃料' },
  { id: 'sec-assessment', label: '字卡、隨堂測驗與習題' }
]
</script>

<template>
  <ChapterPageShell
    chapter-key="ch05"
    part-label="Part I · Foundations & Stoichiometry · Chapter 5"
    title-zh="熱化學"
    subtitle-en="Thermochemistry"
    :sections="sections"
  >
    <ChemicalEnergyElectrostaticsLab @complete="markSectionComplete('sec-chemical-energy')" />
    <FirstLawStateFunctionLab @complete="markSectionComplete('sec-first-law')" />
    <EnthalpyPVWorkLab @complete="markSectionComplete('sec-enthalpy-pv')" />
    <ReactionEnthalpyLab @complete="markSectionComplete('sec-reaction-enthalpy')" />
    <CalorimetryLab @complete="markSectionComplete('sec-calorimetry')" />
    <HessLawLab @complete="markSectionComplete('sec-hess-law')" />
    <FormationEnthalpyLab @complete="markSectionComplete('sec-formation-enthalpy')" />
    <BondEnthalpyLab @complete="markSectionComplete('sec-bond-enthalpy')" />
    <FoodsAndFuelsLab @complete="markSectionComplete('sec-foods-fuels')" />
    <ChapterAssessment
      :chapter-key="CH05_ASSESSMENT.chapterKey"
      :eyebrow="CH05_ASSESSMENT.eyebrow"
      :title="CH05_ASSESSMENT.title"
      :flashcards="CH05_ASSESSMENT.flashcards"
      :quiz-questions="CH05_ASSESSMENT.quizQuestions"
      :problems="CH05_ASSESSMENT.problems"
      @complete="markSectionComplete('sec-assessment')"
    />
  </ChapterPageShell>
</template>
