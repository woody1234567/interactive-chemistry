<script setup lang="ts">
import AtmosphereLayersLab from '~/components/chapters/ch18/AtmosphereLayersLab.vue'
import PhotochemistryLab from '~/components/chapters/ch18/PhotochemistryLab.vue'
import OzoneDepletionLab from '~/components/chapters/ch18/OzoneDepletionLab.vue'
import AcidRainSmogLab from '~/components/chapters/ch18/AcidRainSmogLab.vue'
import GreenhouseClimateLab from '~/components/chapters/ch18/GreenhouseClimateLab.vue'
import WaterCycleSalinityLab from '~/components/chapters/ch18/WaterCycleSalinityLab.vue'
import WaterQualityOceanLab from '~/components/chapters/ch18/WaterQualityOceanLab.vue'
import WaterPurificationLab from '~/components/chapters/ch18/WaterPurificationLab.vue'
import GreenChemistryLab from '~/components/chapters/ch18/GreenChemistryLab.vue'
import { CH18_ASSESSMENT } from '~/data/assessments/ch18'

useHead({
  title: 'Chapter 18：環境化學 | 互動式普通化學'
})

const { markSectionComplete } = useLearningProgress('ch18')

const sections = [
  { id: 'sec-atmosphere-layers', label: '大氣分層與 ppm 換算' },
  { id: 'sec-photochemistry', label: '光解與光游離防護罩' },
  { id: 'sec-ozone-depletion', label: '臭氧層與 CFC 催化破壞' },
  { id: 'sec-acid-rain-smog', label: '酸雨、脫硫與光化學煙霧' },
  { id: 'sec-greenhouse-climate', label: '溫室效應與燃料碳足跡' },
  { id: 'sec-water-cycle-salinity', label: '水循環與海水鹽度' },
  { id: 'sec-water-quality-ocean', label: '溶氧、優養化與海洋酸化' },
  { id: 'sec-water-purification', label: '逆滲透淡化與淨水流程' },
  { id: 'sec-green-chemistry', label: '綠色化學與原子經濟性' },
  { id: 'sec-assessment', label: '字卡、隨堂測驗與習題' }
]
</script>

<template>
  <ChapterPageShell
    chapter-key="ch18"
    part-label="Part IV · Kinetics, Equilibrium & Thermodynamics · Chapter 18"
    title-zh="環境化學"
    subtitle-en="Chemistry of the Environment"
    :sections="sections"
  >
    <AtmosphereLayersLab @complete="markSectionComplete('sec-atmosphere-layers')" />
    <PhotochemistryLab @complete="markSectionComplete('sec-photochemistry')" />
    <OzoneDepletionLab @complete="markSectionComplete('sec-ozone-depletion')" />
    <AcidRainSmogLab @complete="markSectionComplete('sec-acid-rain-smog')" />
    <GreenhouseClimateLab @complete="markSectionComplete('sec-greenhouse-climate')" />
    <WaterCycleSalinityLab @complete="markSectionComplete('sec-water-cycle-salinity')" />
    <WaterQualityOceanLab @complete="markSectionComplete('sec-water-quality-ocean')" />
    <WaterPurificationLab @complete="markSectionComplete('sec-water-purification')" />
    <GreenChemistryLab @complete="markSectionComplete('sec-green-chemistry')" />
    <ChapterAssessment
      :chapter-key="CH18_ASSESSMENT.chapterKey"
      :eyebrow="CH18_ASSESSMENT.eyebrow"
      :title="CH18_ASSESSMENT.title"
      :flashcards="CH18_ASSESSMENT.flashcards"
      :quiz-questions="CH18_ASSESSMENT.quizQuestions"
      :problems="CH18_ASSESSMENT.problems"
      @complete="markSectionComplete('sec-assessment')"
    />
  </ChapterPageShell>
</template>
