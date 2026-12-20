<script setup lang="ts">
import BronstedLowryExplorer from '~/components/chapters/ch16/BronstedLowryExplorer.vue'
import WaterAutoionizationAndPhLab from '~/components/chapters/ch16/WaterAutoionizationAndPhLab.vue'
import StrongAcidBaseLab from '~/components/chapters/ch16/StrongAcidBaseLab.vue'
import WeakAcidKaLab from '~/components/chapters/ch16/WeakAcidKaLab.vue'
import PolyproticSpeciationLab from '~/components/chapters/ch16/PolyproticSpeciationLab.vue'
import WeakBaseAndConjugateLab from '~/components/chapters/ch16/WeakBaseAndConjugateLab.vue'
import SaltHydrolysisLab from '~/components/chapters/ch16/SaltHydrolysisLab.vue'
import MolecularStructureAcidityLab from '~/components/chapters/ch16/MolecularStructureAcidityLab.vue'
import LewisAcidBaseLab from '~/components/chapters/ch16/LewisAcidBaseLab.vue'
import { CH16_ASSESSMENT } from '~/data/assessments/ch16'

useHead({
  title: 'Chapter 16：酸鹼平衡 | 互動式普通化學'
})

const { markSectionComplete } = useLearningProgress('ch16')

const sections = [
  { id: 'sec-bronsted', label: '酸鹼定義與共軛酸鹼對' },
  { id: 'sec-water-ph', label: '水的自解離、pH 與指示劑' },
  { id: 'sec-strong-acid-base', label: '強酸與強鹼完全解離' },
  { id: 'sec-weak-acid', label: '弱酸 Ka、ICE 表與解離率' },
  { id: 'sec-polyprotic', label: '多元酸與 pH 物種分布' },
  { id: 'sec-weak-base', label: '弱鹼 Kb 與 Ka × Kb = Kw' },
  { id: 'sec-salt-hydrolysis', label: '鹽類水解與酸鹼性預測' },
  { id: 'sec-structure-acidity', label: '分子結構與酸鹼強度' },
  { id: 'sec-lewis', label: '路易斯酸鹼與電子對' },
  { id: 'sec-assessment', label: '字卡、隨堂測驗與習題' }
]
</script>

<template>
  <ChapterPageShell
    chapter-key="ch16"
    part-label="Part IV · Kinetics, Equilibrium & Thermodynamics · Chapter 16"
    title-zh="酸鹼平衡"
    subtitle-en="Acid–Base Equilibria"
    :sections="sections"
  >
    <BronstedLowryExplorer @complete="markSectionComplete('sec-bronsted')" />
    <WaterAutoionizationAndPhLab @complete="markSectionComplete('sec-water-ph')" />
    <StrongAcidBaseLab @complete="markSectionComplete('sec-strong-acid-base')" />
    <WeakAcidKaLab @complete="markSectionComplete('sec-weak-acid')" />
    <PolyproticSpeciationLab @complete="markSectionComplete('sec-polyprotic')" />
    <WeakBaseAndConjugateLab @complete="markSectionComplete('sec-weak-base')" />
    <SaltHydrolysisLab @complete="markSectionComplete('sec-salt-hydrolysis')" />
    <MolecularStructureAcidityLab @complete="markSectionComplete('sec-structure-acidity')" />
    <LewisAcidBaseLab @complete="markSectionComplete('sec-lewis')" />
    <ChapterAssessment
      :chapter-key="CH16_ASSESSMENT.chapterKey"
      :eyebrow="CH16_ASSESSMENT.eyebrow"
      :title="CH16_ASSESSMENT.title"
      :flashcards="CH16_ASSESSMENT.flashcards"
      :quiz-questions="CH16_ASSESSMENT.quizQuestions"
      :problems="CH16_ASSESSMENT.problems"
      @complete="markSectionComplete('sec-assessment')"
    />
  </ChapterPageShell>
</template>
