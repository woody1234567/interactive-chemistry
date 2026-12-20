<script setup lang="ts">
import StatesComparisonLab from '~/components/chapters/ch11/StatesComparisonLab.vue'
import VanDerWaalsLab from '~/components/chapters/ch11/VanDerWaalsLab.vue'
import HydrogenBondLab from '~/components/chapters/ch11/HydrogenBondLab.vue'
import LiquidPropertiesLab from '~/components/chapters/ch11/LiquidPropertiesLab.vue'
import HeatingCurveLab from '~/components/chapters/ch11/HeatingCurveLab.vue'
import VaporPressureLab from '~/components/chapters/ch11/VaporPressureLab.vue'
import PhaseDiagramLab from '~/components/chapters/ch11/PhaseDiagramLab.vue'
import LiquidCrystalLab from '~/components/chapters/ch11/LiquidCrystalLab.vue'
import { CH11_ASSESSMENT } from '~/data/assessments/ch11'

useHead({
  title: 'Chapter 11：液體與分子間作用力 | 互動式普通化學'
})

const { markSectionComplete } = useLearningProgress('ch11')

const sections = [
  { id: 'sec-states-comparison', label: '三態微觀比較與拔河' },
  { id: 'sec-van-der-waals', label: '凡得瓦力：分散力與偶極力' },
  { id: 'sec-hydrogen-bond', label: '氫鍵、離子–偶極力與排序' },
  { id: 'sec-liquid-properties', label: '黏度、表面張力與毛細現象' },
  { id: 'sec-heating-curve', label: '相變能量與加熱曲線' },
  { id: 'sec-vapor-pressure', label: '蒸氣壓與克勞修斯–克拉佩龍' },
  { id: 'sec-phase-diagram', label: '相圖與超臨界流體' },
  { id: 'sec-liquid-crystal', label: '液晶相態與 LCD 原理' },
  { id: 'sec-assessment', label: '字卡、隨堂測驗與習題' }
]
</script>

<template>
  <ChapterPageShell
    chapter-key="ch11"
    part-label="Part III · States of Matter & Solutions · Chapter 11"
    title-zh="液體與分子間作用力"
    subtitle-en="Liquids and Intermolecular Forces"
    :sections="sections"
  >
    <StatesComparisonLab @complete="markSectionComplete('sec-states-comparison')" />
    <VanDerWaalsLab @complete="markSectionComplete('sec-van-der-waals')" />
    <HydrogenBondLab @complete="markSectionComplete('sec-hydrogen-bond')" />
    <LiquidPropertiesLab @complete="markSectionComplete('sec-liquid-properties')" />
    <HeatingCurveLab @complete="markSectionComplete('sec-heating-curve')" />
    <VaporPressureLab @complete="markSectionComplete('sec-vapor-pressure')" />
    <PhaseDiagramLab @complete="markSectionComplete('sec-phase-diagram')" />
    <LiquidCrystalLab @complete="markSectionComplete('sec-liquid-crystal')" />
    <ChapterAssessment
      :chapter-key="CH11_ASSESSMENT.chapterKey"
      :eyebrow="CH11_ASSESSMENT.eyebrow"
      :title="CH11_ASSESSMENT.title"
      :flashcards="CH11_ASSESSMENT.flashcards"
      :quiz-questions="CH11_ASSESSMENT.quizQuestions"
      :problems="CH11_ASSESSMENT.problems"
      @complete="markSectionComplete('sec-assessment')"
    />
  </ChapterPageShell>
</template>
