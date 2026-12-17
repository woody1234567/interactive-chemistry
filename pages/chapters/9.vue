<script setup lang="ts">
import VseprBasicLab from '~/components/chapters/ch09/VseprBasicLab.vue'
import ExpandedVseprLab from '~/components/chapters/ch09/ExpandedVseprLab.vue'
import MolecularPolarityLab from '~/components/chapters/ch09/MolecularPolarityLab.vue'
import OrbitalOverlapLab from '~/components/chapters/ch09/OrbitalOverlapLab.vue'
import HybridOrbitalLab from '~/components/chapters/ch09/HybridOrbitalLab.vue'
import MultipleDelocalizedBondsLab from '~/components/chapters/ch09/MultipleDelocalizedBondsLab.vue'
import MoTheoryBasicsLab from '~/components/chapters/ch09/MoTheoryBasicsLab.vue'
import Period2MoLab from '~/components/chapters/ch09/Period2MoLab.vue'
import { CH09_ASSESSMENT } from '~/data/assessments/ch09'

useHead({
  title: 'Chapter 9：分子幾何與鍵結理論 | 互動式普通化學'
})

const { markSectionComplete } = useLearningProgress('ch09')

const sections = [
  { id: 'sec-vsepr-basic', label: '立體形狀與 VSEPR 基礎' },
  { id: 'sec-expanded-vsepr', label: '超價分子與多中心大分子' },
  { id: 'sec-molecular-polarity', label: '分子形狀與分子極性' },
  { id: 'sec-orbital-overlap', label: '價鍵理論與軌域重疊' },
  { id: 'sec-hybrid-orbitals', label: '混成軌域與模型邊界' },
  { id: 'sec-multiple-bonds', label: '多重鍵與離域 π 系統' },
  { id: 'sec-mo-basics', label: '分子軌域基礎與相位' },
  { id: 'sec-period2-mo', label: '第二週期 MO 與 HOMO–LUMO' },
  { id: 'sec-assessment', label: '字卡、隨堂測驗與習題' }
]
</script>

<template>
  <ChapterPageShell
    chapter-key="ch09"
    part-label="Part II · Atomic Structure & Bonding · Chapter 9"
    title-zh="分子幾何與鍵結理論"
    subtitle-en="Molecular Geometry and Bonding Theories"
    :sections="sections"
  >
    <VseprBasicLab @complete="markSectionComplete('sec-vsepr-basic')" />
    <ExpandedVseprLab @complete="markSectionComplete('sec-expanded-vsepr')" />
    <MolecularPolarityLab @complete="markSectionComplete('sec-molecular-polarity')" />
    <OrbitalOverlapLab @complete="markSectionComplete('sec-orbital-overlap')" />
    <HybridOrbitalLab @complete="markSectionComplete('sec-hybrid-orbitals')" />
    <MultipleDelocalizedBondsLab @complete="markSectionComplete('sec-multiple-bonds')" />
    <MoTheoryBasicsLab @complete="markSectionComplete('sec-mo-basics')" />
    <Period2MoLab @complete="markSectionComplete('sec-period2-mo')" />
    <ChapterAssessment
      :chapter-key="CH09_ASSESSMENT.chapterKey"
      :eyebrow="CH09_ASSESSMENT.eyebrow"
      :title="CH09_ASSESSMENT.title"
      :flashcards="CH09_ASSESSMENT.flashcards"
      :quiz-questions="CH09_ASSESSMENT.quizQuestions"
      :problems="CH09_ASSESSMENT.problems"
      @complete="markSectionComplete('sec-assessment')"
    />
  </ChapterPageShell>
</template>
