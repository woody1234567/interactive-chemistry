<script setup lang="ts">
import CommonIonLab from '~/components/chapters/ch17/CommonIonLab.vue'
import BufferHendersonLab from '~/components/chapters/ch17/BufferHendersonLab.vue'
import BufferStressBloodLab from '~/components/chapters/ch17/BufferStressBloodLab.vue'
import AcidBaseTitrationLab from '~/components/chapters/ch17/AcidBaseTitrationLab.vue'
import IndicatorPolyproticLab from '~/components/chapters/ch17/IndicatorPolyproticLab.vue'
import SolubilityKspLab from '~/components/chapters/ch17/SolubilityKspLab.vue'
import SolubilityFactorsLab from '~/components/chapters/ch17/SolubilityFactorsLab.vue'
import ComplexIonAmphotericLab from '~/components/chapters/ch17/ComplexIonAmphotericLab.vue'
import PrecipitationAnalysisLab from '~/components/chapters/ch17/PrecipitationAnalysisLab.vue'
import { CH17_ASSESSMENT } from '~/data/assessments/ch17'

useHead({
  title: 'Chapter 17：水溶液平衡的進階主題 | 互動式普通化學'
})

const { markSectionComplete } = useLearningProgress('ch17')

const sections = [
  { id: 'sec-common-ion', label: '同離子效應實驗室' },
  { id: 'sec-buffer-hh', label: '緩衝溶液與 H–H 方程式' },
  { id: 'sec-buffer-stress', label: '緩衝壓力測試與血液緩衝' },
  { id: 'sec-titration', label: '強弱酸鹼滴定曲線' },
  { id: 'sec-indicator-polyprotic', label: '指示劑選擇與多元酸滴定' },
  { id: 'sec-solubility-ksp', label: '溶解度平衡與 Ksp 換算' },
  { id: 'sec-solubility-factors', label: '影響溶解度的因素與案例' },
  { id: 'sec-complex-amphoteric', label: '錯離子平衡與兩性行為' },
  { id: 'sec-precipitation-analysis', label: '沉澱預測與陽離子定性分析' },
  { id: 'sec-assessment', label: '字卡、隨堂測驗與習題' }
]
</script>

<template>
  <ChapterPageShell
    chapter-key="ch17"
    part-label="Part IV · Kinetics, Equilibrium & Thermodynamics · Chapter 17"
    title-zh="水溶液平衡的進階主題"
    subtitle-en="Additional Aspects of Aqueous Equilibria"
    :sections="sections"
  >
    <CommonIonLab @complete="markSectionComplete('sec-common-ion')" />
    <BufferHendersonLab @complete="markSectionComplete('sec-buffer-hh')" />
    <BufferStressBloodLab @complete="markSectionComplete('sec-buffer-stress')" />
    <AcidBaseTitrationLab @complete="markSectionComplete('sec-titration')" />
    <IndicatorPolyproticLab @complete="markSectionComplete('sec-indicator-polyprotic')" />
    <SolubilityKspLab @complete="markSectionComplete('sec-solubility-ksp')" />
    <SolubilityFactorsLab @complete="markSectionComplete('sec-solubility-factors')" />
    <ComplexIonAmphotericLab @complete="markSectionComplete('sec-complex-amphoteric')" />
    <PrecipitationAnalysisLab @complete="markSectionComplete('sec-precipitation-analysis')" />
    <ChapterAssessment
      :chapter-key="CH17_ASSESSMENT.chapterKey"
      :eyebrow="CH17_ASSESSMENT.eyebrow"
      :title="CH17_ASSESSMENT.title"
      :flashcards="CH17_ASSESSMENT.flashcards"
      :quiz-questions="CH17_ASSESSMENT.quizQuestions"
      :problems="CH17_ASSESSMENT.problems"
      @complete="markSectionComplete('sec-assessment')"
    />
  </ChapterPageShell>
</template>
