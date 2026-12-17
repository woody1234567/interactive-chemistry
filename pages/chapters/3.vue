<script setup lang="ts">
import EquationBalancingLab from '~/components/chapters/ch03/EquationBalancingLab.vue'
import ReactionPatternsLab from '~/components/chapters/ch03/ReactionPatternsLab.vue'
import FormulaWeightCompositionLab from '~/components/chapters/ch03/FormulaWeightCompositionLab.vue'
import MoleAvogadroBridgeLab from '~/components/chapters/ch03/MoleAvogadroBridgeLab.vue'
import EmpiricalMolecularFormulaLab from '~/components/chapters/ch03/EmpiricalMolecularFormulaLab.vue'
import ReactionStoichiometryLab from '~/components/chapters/ch03/ReactionStoichiometryLab.vue'
import LimitingReactantYieldLab from '~/components/chapters/ch03/LimitingReactantYieldLab.vue'
import { CH03_ASSESSMENT } from '~/data/assessments/ch03'

useHead({
  title: 'Chapter 3：化學反應與化學計量 | 互動式普通化學'
})

const { markSectionComplete } = useLearningProgress('ch03')

const sections = [
  { id: 'sec-balancing', label: '質量守恆與方程式平衡' },
  { id: 'sec-patterns', label: '三大基本反應模式' },
  { id: 'sec-formula-weight', label: '式量與元素質量組成' },
  { id: 'sec-mole-bridge', label: '亞佛加厥數與莫耳橋樑' },
  { id: 'sec-empirical-molecular', label: '實驗式與分子式推導' },
  { id: 'sec-stoichiometry', label: '反應化學計量換算' },
  { id: 'sec-limiting-reactant', label: '限量試劑與百分產率' },
  { id: 'sec-assessment', label: '字卡、隨堂測驗與習題' }
]
</script>

<template>
  <ChapterPageShell
    chapter-key="ch03"
    part-label="Part I · Foundations & Stoichiometry · Chapter 3"
    title-zh="化學反應與化學計量"
    subtitle-en="Chemical Reactions and Stoichiometry"
    :sections="sections"
  >
    <EquationBalancingLab @complete="markSectionComplete('sec-balancing')" />
    <ReactionPatternsLab @complete="markSectionComplete('sec-patterns')" />
    <FormulaWeightCompositionLab @complete="markSectionComplete('sec-formula-weight')" />
    <MoleAvogadroBridgeLab @complete="markSectionComplete('sec-mole-bridge')" />
    <EmpiricalMolecularFormulaLab @complete="markSectionComplete('sec-empirical-molecular')" />
    <ReactionStoichiometryLab @complete="markSectionComplete('sec-stoichiometry')" />
    <LimitingReactantYieldLab @complete="markSectionComplete('sec-limiting-reactant')" />
    <ChapterAssessment
      :chapter-key="CH03_ASSESSMENT.chapterKey"
      :flashcards="CH03_ASSESSMENT.flashcards"
      :quiz-questions="CH03_ASSESSMENT.quizQuestions"
      :problems="CH03_ASSESSMENT.problems"
      @complete="markSectionComplete('sec-assessment')"
    />
  </ChapterPageShell>
</template>
