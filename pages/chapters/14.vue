<script setup lang="ts">
import ReactionFactorsLab from '~/components/chapters/ch14/ReactionFactorsLab.vue'
import ReactionRatesStoichLab from '~/components/chapters/ch14/ReactionRatesStoichLab.vue'
import RateLawInitialRatesLab from '~/components/chapters/ch14/RateLawInitialRatesLab.vue'
import IntegratedRateLawsLab from '~/components/chapters/ch14/IntegratedRateLawsLab.vue'
import HalfLifeDecayLab from '~/components/chapters/ch14/HalfLifeDecayLab.vue'
import CollisionActivationLab from '~/components/chapters/ch14/CollisionActivationLab.vue'
import ArrheniusPlotLab from '~/components/chapters/ch14/ArrheniusPlotLab.vue'
import ReactionMechanismsLab from '~/components/chapters/ch14/ReactionMechanismsLab.vue'
import CatalysisEnzymesLab from '~/components/chapters/ch14/CatalysisEnzymesLab.vue'
import { CH14_ASSESSMENT } from '~/data/assessments/ch14'

useHead({
  title: 'Chapter 14：化學動力學 | 互動式普通化學'
})

const { markSectionComplete } = useLearningProgress('ch14')

const sections = [
  { id: 'sec-reaction-factors', label: '影響反應速率的四大因素' },
  { id: 'sec-reaction-rates', label: '平均／瞬時速率、計量與光譜' },
  { id: 'sec-rate-laws', label: '速率定律與初速率法' },
  { id: 'sec-integrated-rates', label: '零／一／二級積分速率定律' },
  { id: 'sec-half-life', label: '半衰期與環境醫藥動力學' },
  { id: 'sec-collision-activation', label: '碰撞理論、活化能與能量分布' },
  { id: 'sec-arrhenius', label: '阿瑞尼斯方程式與圖解法' },
  { id: 'sec-mechanisms', label: '反應機構與速率決定步驟' },
  { id: 'sec-catalysis', label: '均相、異相催化與生物酵素' },
  { id: 'sec-assessment', label: '字卡、隨堂測驗與習題' }
]
</script>

<template>
  <ChapterPageShell
    chapter-key="ch14"
    part-label="Part IV · Kinetics, Equilibrium & Thermodynamics · Chapter 14"
    title-zh="化學動力學"
    subtitle-en="Chemical Kinetics"
    :sections="sections"
  >
    <ReactionFactorsLab @complete="markSectionComplete('sec-reaction-factors')" />
    <ReactionRatesStoichLab @complete="markSectionComplete('sec-reaction-rates')" />
    <RateLawInitialRatesLab @complete="markSectionComplete('sec-rate-laws')" />
    <IntegratedRateLawsLab @complete="markSectionComplete('sec-integrated-rates')" />
    <HalfLifeDecayLab @complete="markSectionComplete('sec-half-life')" />
    <CollisionActivationLab @complete="markSectionComplete('sec-collision-activation')" />
    <ArrheniusPlotLab @complete="markSectionComplete('sec-arrhenius')" />
    <ReactionMechanismsLab @complete="markSectionComplete('sec-mechanisms')" />
    <CatalysisEnzymesLab @complete="markSectionComplete('sec-catalysis')" />
    <ChapterAssessment
      :chapter-key="CH14_ASSESSMENT.chapterKey"
      :eyebrow="CH14_ASSESSMENT.eyebrow"
      :title="CH14_ASSESSMENT.title"
      :flashcards="CH14_ASSESSMENT.flashcards"
      :quiz-questions="CH14_ASSESSMENT.quizQuestions"
      :problems="CH14_ASSESSMENT.problems"
      @complete="markSectionComplete('sec-assessment')"
    />
  </ChapterPageShell>
</template>
