<script setup lang="ts">
import BondTypesLewisSymbols from '~/components/chapters/ch08/BondTypesLewisSymbols.vue'
import IonicLatticeEnergyLab from '~/components/chapters/ch08/IonicLatticeEnergyLab.vue'
import BornHaberCycleLab from '~/components/chapters/ch08/BornHaberCycleLab.vue'
import CovalentMultipleBondsLab from '~/components/chapters/ch08/CovalentMultipleBondsLab.vue'
import PolarityDipoleLab from '~/components/chapters/ch08/PolarityDipoleLab.vue'
import LewisFormalChargeLab from '~/components/chapters/ch08/LewisFormalChargeLab.vue'
import ResonanceHybridLab from '~/components/chapters/ch08/ResonanceHybridLab.vue'
import OctetExceptionsLab from '~/components/chapters/ch08/OctetExceptionsLab.vue'
import BondStrengthLengthLab from '~/components/chapters/ch08/BondStrengthLengthLab.vue'
import { CH08_ASSESSMENT } from '~/data/assessments/ch08'

useHead({
  title: 'Chapter 8：化學鍵結的基本概念 | 互動式普通化學'
})

const { markSectionComplete } = useLearningProgress('ch08')

const sections = [
  { id: 'sec-lewis-symbols', label: '三大化學鍵與路易斯點符號' },
  { id: 'sec-ionic-lattice', label: '離子鍵、晶格能與離子組態' },
  { id: 'sec-born-haber', label: '波恩–哈伯循環' },
  { id: 'sec-covalent-bonds', label: '共價鍵與單／雙／參鍵' },
  { id: 'sec-polarity-dipole', label: '電負度、鍵極性與偶極矩' },
  { id: 'sec-lewis-formal-charge', label: '路易斯結構與形式電荷' },
  { id: 'sec-resonance', label: '共振結構與苯環穩定性' },
  { id: 'sec-octet-exceptions', label: '八隅體規則的三大例外' },
  { id: 'sec-bond-strength-length', label: '鍵能、鍵長與反應焓估算' },
  { id: 'sec-assessment', label: '字卡、隨堂測驗與習題' }
]
</script>

<template>
  <ChapterPageShell
    chapter-key="ch08"
    part-label="Part II · Atomic Structure & Bonding · Chapter 8"
    title-zh="化學鍵結的基本概念"
    subtitle-en="Basic Concepts of Chemical Bonding"
    :sections="sections"
  >
    <BondTypesLewisSymbols @complete="markSectionComplete('sec-lewis-symbols')" />
    <IonicLatticeEnergyLab @complete="markSectionComplete('sec-ionic-lattice')" />
    <BornHaberCycleLab @complete="markSectionComplete('sec-born-haber')" />
    <CovalentMultipleBondsLab @complete="markSectionComplete('sec-covalent-bonds')" />
    <PolarityDipoleLab @complete="markSectionComplete('sec-polarity-dipole')" />
    <LewisFormalChargeLab @complete="markSectionComplete('sec-lewis-formal-charge')" />
    <ResonanceHybridLab @complete="markSectionComplete('sec-resonance')" />
    <OctetExceptionsLab @complete="markSectionComplete('sec-octet-exceptions')" />
    <BondStrengthLengthLab @complete="markSectionComplete('sec-bond-strength-length')" />
    <ChapterAssessment
      :chapter-key="CH08_ASSESSMENT.chapterKey"
      :eyebrow="CH08_ASSESSMENT.eyebrow"
      :title="CH08_ASSESSMENT.title"
      :flashcards="CH08_ASSESSMENT.flashcards"
      :quiz-questions="CH08_ASSESSMENT.quizQuestions"
      :problems="CH08_ASSESSMENT.problems"
      @complete="markSectionComplete('sec-assessment')"
    />
  </ChapterPageShell>
</template>
