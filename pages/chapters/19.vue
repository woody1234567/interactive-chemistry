<script setup lang="ts">
import SpontaneityAndPathsLab from '~/components/chapters/ch19/SpontaneityAndPathsLab.vue'
import EntropySecondLawLab from '~/components/chapters/ch19/EntropySecondLawLab.vue'
import MicrostatesBoltzmannLab from '~/components/chapters/ch19/MicrostatesBoltzmannLab.vue'
import PredictEntropyThirdLawLab from '~/components/chapters/ch19/PredictEntropyThirdLawLab.vue'
import ReactionEntropyLab from '~/components/chapters/ch19/ReactionEntropyLab.vue'
import GibbsFreeEnergyLab from '~/components/chapters/ch19/GibbsFreeEnergyLab.vue'
import FreeEnergyTemperatureLab from '~/components/chapters/ch19/FreeEnergyTemperatureLab.vue'
import FreeEnergyEquilibriumLab from '~/components/chapters/ch19/FreeEnergyEquilibriumLab.vue'
import CoupledReactionsLab from '~/components/chapters/ch19/CoupledReactionsLab.vue'
import { CH19_ASSESSMENT } from '~/data/assessments/ch19'

useHead({
  title: 'Chapter 19：化學熱力學 | 互動式普通化學'
})

const { markSectionComplete } = useLearningProgress('ch19')

const sections = [
  { id: 'sec-spontaneity-paths', label: '自發過程與可逆路徑' },
  { id: 'sec-entropy-second-law', label: '熵與熱力學第二定律' },
  { id: 'sec-microstates-boltzmann', label: '微觀狀態與分子運動' },
  { id: 'sec-predict-entropy-third-law', label: '定性預測 ΔS 與第三定律' },
  { id: 'sec-reaction-entropy', label: 'S–T 曲線與反應標準熵' },
  { id: 'sec-gibbs-free-energy', label: '吉布斯自由能與平衡谷底' },
  { id: 'sec-free-energy-temp', label: '溫度對自由能的影響' },
  { id: 'sec-free-energy-equilibrium', label: '非標準 ΔG 與平衡常數 K' },
  { id: 'sec-coupled-reactions', label: '偶合反應與能量貨幣' },
  { id: 'sec-assessment', label: '字卡、隨堂測驗與習題' }
]
</script>

<template>
  <ChapterPageShell
    chapter-key="ch19"
    part-label="Part IV · Kinetics, Equilibrium & Thermodynamics · Chapter 19"
    title-zh="化學熱力學"
    subtitle-en="Chemical Thermodynamics"
    :sections="sections"
  >
    <SpontaneityAndPathsLab @complete="markSectionComplete('sec-spontaneity-paths')" />
    <EntropySecondLawLab @complete="markSectionComplete('sec-entropy-second-law')" />
    <MicrostatesBoltzmannLab @complete="markSectionComplete('sec-microstates-boltzmann')" />
    <PredictEntropyThirdLawLab @complete="markSectionComplete('sec-predict-entropy-third-law')" />
    <ReactionEntropyLab @complete="markSectionComplete('sec-reaction-entropy')" />
    <GibbsFreeEnergyLab @complete="markSectionComplete('sec-gibbs-free-energy')" />
    <FreeEnergyTemperatureLab @complete="markSectionComplete('sec-free-energy-temp')" />
    <FreeEnergyEquilibriumLab @complete="markSectionComplete('sec-free-energy-equilibrium')" />
    <CoupledReactionsLab @complete="markSectionComplete('sec-coupled-reactions')" />
    <ChapterAssessment
      :chapter-key="CH19_ASSESSMENT.chapterKey"
      :eyebrow="CH19_ASSESSMENT.eyebrow"
      :title="CH19_ASSESSMENT.title"
      :flashcards="CH19_ASSESSMENT.flashcards"
      :quiz-questions="CH19_ASSESSMENT.quizQuestions"
      :problems="CH19_ASSESSMENT.problems"
      @complete="markSectionComplete('sec-assessment')"
    />
  </ChapterPageShell>
</template>
