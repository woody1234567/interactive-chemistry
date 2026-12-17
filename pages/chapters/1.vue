<script setup lang="ts">
import Ch01DimensionalAnalysis from '~/components/chapters/ch01/Ch01DimensionalAnalysis.vue'
import Ch01EnergyNature from '~/components/chapters/ch01/Ch01EnergyNature.vue'
import Ch01MatterClassification from '~/components/chapters/ch01/Ch01MatterClassification.vue'
import Ch01MicroscopicPerspective from '~/components/chapters/ch01/Ch01MicroscopicPerspective.vue'
import Ch01PropertiesSeparation from '~/components/chapters/ch01/Ch01PropertiesSeparation.vue'
import Ch01UncertaintySigFigs from '~/components/chapters/ch01/Ch01UncertaintySigFigs.vue'
import Ch01UnitsDensity from '~/components/chapters/ch01/Ch01UnitsDensity.vue'
import { CH01_ASSESSMENT } from '~/data/assessments/ch01'

useHead({
  title: 'Chapter 1：緒論：物質、能量與測量 | 互動式普通化學'
})

const { markSectionComplete } = useLearningProgress('ch01')

const sections = [
  { id: 'sec-microscopic', label: '微觀視角與科學思維' },
  { id: 'sec-classification', label: '物質的三態與分類' },
  { id: 'sec-properties', label: '物質性質與分離技術' },
  { id: 'sec-energy', label: '能量的本質與轉換' },
  { id: 'sec-units-density', label: 'SI 單位、溫度與密度' },
  { id: 'sec-uncertainty', label: '測量誤差與有效數字' },
  { id: 'sec-dimensional', label: '因次分析與單位換算' },
  { id: 'sec-assessment', label: '字卡、隨堂測驗與習題' }
]
</script>

<template>
  <ChapterPageShell
    chapter-key="ch01"
    part-label="Part I · Foundations & Stoichiometry · Chapter 1"
    title-zh="緒論：物質、能量與測量"
    subtitle-en="Introduction: Matter, Energy, and Measurement"
    :sections="sections"
  >
    <Ch01MicroscopicPerspective @complete="markSectionComplete('sec-microscopic')" />
    <Ch01MatterClassification @complete="markSectionComplete('sec-classification')" />
    <Ch01PropertiesSeparation @complete="markSectionComplete('sec-properties')" />
    <Ch01EnergyNature @complete="markSectionComplete('sec-energy')" />
    <Ch01UnitsDensity @complete="markSectionComplete('sec-units-density')" />
    <Ch01UncertaintySigFigs @complete="markSectionComplete('sec-uncertainty')" />
    <Ch01DimensionalAnalysis @complete="markSectionComplete('sec-dimensional')" />
    <ChapterAssessment
      :chapter-key="CH01_ASSESSMENT.chapterKey"
      :flashcards="CH01_ASSESSMENT.flashcards"
      :quiz-questions="CH01_ASSESSMENT.quizQuestions"
      :problems="CH01_ASSESSMENT.problems"
      @complete="markSectionComplete('sec-assessment')"
    />
  </ChapterPageShell>
</template>
