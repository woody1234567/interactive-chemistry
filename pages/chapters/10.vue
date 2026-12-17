<script setup lang="ts">
import GasCharacteristicsExplorer from '~/components/chapters/ch10/GasCharacteristicsExplorer.vue'
import PressureManometerLab from '~/components/chapters/ch10/PressureManometerLab.vue'
import GasLawsPistonLab from '~/components/chapters/ch10/GasLawsPistonLab.vue'
import IdealGasCombinedLab from '~/components/chapters/ch10/IdealGasCombinedLab.vue'
import GasDensityStoichLab from '~/components/chapters/ch10/GasDensityStoichLab.vue'
import DaltonPartialPressureLab from '~/components/chapters/ch10/DaltonPartialPressureLab.vue'
import KineticTheorySpeedLab from '~/components/chapters/ch10/KineticTheorySpeedLab.vue'
import EffusionDiffusionLab from '~/components/chapters/ch10/EffusionDiffusionLab.vue'
import RealGasesVanDerWaalsLab from '~/components/chapters/ch10/RealGasesVanDerWaalsLab.vue'
import { CH10_ASSESSMENT } from '~/data/assessments/ch10'

useHead({
  title: 'Chapter 10：氣體 | 互動式普通化學'
})

const { markSectionComplete } = useLearningProgress('ch10')

const sections = [
  { id: 'sec-gas-characteristics', label: '氣體特性與微觀空隙' },
  { id: 'sec-pressure-manometer', label: '壓力、氣壓計與壓力計' },
  { id: 'sec-gas-laws', label: '三大基礎氣體定律' },
  { id: 'sec-ideal-combined', label: '理想氣體與聯合定律' },
  { id: 'sec-density-stoich', label: '密度、莫耳質量與計量' },
  { id: 'sec-dalton-partial', label: '混合氣體與道耳頓分壓' },
  { id: 'sec-kmt-speed', label: '氣體動力論與速率分布' },
  { id: 'sec-effusion-diffusion', label: '逸散、擴散與平均自由徑' },
  { id: 'sec-real-gases', label: '真實氣體與凡得瓦修正' },
  { id: 'sec-assessment', label: '字卡、隨堂測驗與習題' }
]
</script>

<template>
  <ChapterPageShell
    chapter-key="ch10"
    part-label="Part III · States of Matter & Solutions · Chapter 10"
    title-zh="氣體"
    subtitle-en="Gases"
    :sections="sections"
  >
    <GasCharacteristicsExplorer @complete="markSectionComplete('sec-gas-characteristics')" />
    <PressureManometerLab @complete="markSectionComplete('sec-pressure-manometer')" />
    <GasLawsPistonLab @complete="markSectionComplete('sec-gas-laws')" />
    <IdealGasCombinedLab @complete="markSectionComplete('sec-ideal-combined')" />
    <GasDensityStoichLab @complete="markSectionComplete('sec-density-stoich')" />
    <DaltonPartialPressureLab @complete="markSectionComplete('sec-dalton-partial')" />
    <KineticTheorySpeedLab @complete="markSectionComplete('sec-kmt-speed')" />
    <EffusionDiffusionLab @complete="markSectionComplete('sec-effusion-diffusion')" />
    <RealGasesVanDerWaalsLab @complete="markSectionComplete('sec-real-gases')" />
    <ChapterAssessment
      :chapter-key="CH10_ASSESSMENT.chapterKey"
      :eyebrow="CH10_ASSESSMENT.eyebrow"
      :title="CH10_ASSESSMENT.title"
      :flashcards="CH10_ASSESSMENT.flashcards"
      :quiz-questions="CH10_ASSESSMENT.quizQuestions"
      :problems="CH10_ASSESSMENT.problems"
      @complete="markSectionComplete('sec-assessment')"
    />
  </ChapterPageShell>
</template>
