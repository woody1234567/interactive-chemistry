<script setup lang="ts">
import WaveSpectrumLab from '~/components/chapters/ch06/WaveSpectrumLab.vue'
import PhotoelectricPhotonLab from '~/components/chapters/ch06/PhotoelectricPhotonLab.vue'
import BohrSpectrumLab from '~/components/chapters/ch06/BohrSpectrumLab.vue'
import MatterWaveUncertaintyLab from '~/components/chapters/ch06/MatterWaveUncertaintyLab.vue'
import QuantumNumbersExplorer from '~/components/chapters/ch06/QuantumNumbersExplorer.vue'
import OrbitalShapesRadialLab from '~/components/chapters/ch06/OrbitalShapesRadialLab.vue'
import ManyElectronSpinLab from '~/components/chapters/ch06/ManyElectronSpinLab.vue'
import OrbitalDiagramBuilder from '~/components/chapters/ch06/OrbitalDiagramBuilder.vue'
import PeriodicBlocksLab from '~/components/chapters/ch06/PeriodicBlocksLab.vue'
import { CH06_ASSESSMENT } from '~/data/assessments/ch06'

useHead({
  title: 'Chapter 6：原子的電子結構 | 互動式普通化學'
})

const { markSectionComplete } = useLearningProgress('ch06')

const sections = [
  { id: 'sec-wave-spectrum', label: '光的波動性與電磁光譜' },
  { id: 'sec-photoelectric', label: '光子能量與光電效應' },
  { id: 'sec-bohr-model', label: '線狀光譜與波耳模型' },
  { id: 'sec-matter-wave', label: '物質波與測不準原理' },
  { id: 'sec-quantum-numbers', label: '駐波與三大空間量子數' },
  { id: 'sec-orbital-shapes', label: '軌域形狀與徑向機率' },
  { id: 'sec-many-electron', label: '多電子能階、自旋與 MRI' },
  { id: 'sec-orbital-diagram', label: '洪德定則與軌域圖' },
  { id: 'sec-periodic-blocks', label: '週期表區塊與反常組態' },
  { id: 'sec-assessment', label: '字卡、隨堂測驗與習題' }
]
</script>

<template>
  <ChapterPageShell
    chapter-key="ch06"
    part-label="Part II · Atomic Structure & Bonding · Chapter 6"
    title-zh="原子的電子結構"
    subtitle-en="Electronic Structure of Atoms"
    :sections="sections"
  >
    <WaveSpectrumLab @complete="markSectionComplete('sec-wave-spectrum')" />
    <PhotoelectricPhotonLab @complete="markSectionComplete('sec-photoelectric')" />
    <BohrSpectrumLab @complete="markSectionComplete('sec-bohr-model')" />
    <MatterWaveUncertaintyLab @complete="markSectionComplete('sec-matter-wave')" />
    <QuantumNumbersExplorer @complete="markSectionComplete('sec-quantum-numbers')" />
    <OrbitalShapesRadialLab @complete="markSectionComplete('sec-orbital-shapes')" />
    <ManyElectronSpinLab @complete="markSectionComplete('sec-many-electron')" />
    <OrbitalDiagramBuilder @complete="markSectionComplete('sec-orbital-diagram')" />
    <PeriodicBlocksLab @complete="markSectionComplete('sec-periodic-blocks')" />
    <ChapterAssessment
      :chapter-key="CH06_ASSESSMENT.chapterKey"
      :eyebrow="CH06_ASSESSMENT.eyebrow"
      :title="CH06_ASSESSMENT.title"
      :flashcards="CH06_ASSESSMENT.flashcards"
      :quiz-questions="CH06_ASSESSMENT.quizQuestions"
      :problems="CH06_ASSESSMENT.problems"
      @complete="markSectionComplete('sec-assessment')"
    />
  </ChapterPageShell>
</template>
