<script setup lang="ts">
import ElectrolyteConductivityLab from '~/components/chapters/ch04/ElectrolyteConductivityLab.vue'
import PrecipitationNetIonicLab from '~/components/chapters/ch04/PrecipitationNetIonicLab.vue'
import AcidsBasesClassificationLab from '~/components/chapters/ch04/AcidsBasesClassificationLab.vue'
import NeutralizationGasAntacidsLab from '~/components/chapters/ch04/NeutralizationGasAntacidsLab.vue'
import OxidationNumbersRedoxLab from '~/components/chapters/ch04/OxidationNumbersRedoxLab.vue'
import ActivitySeriesDisplacementLab from '~/components/chapters/ch04/ActivitySeriesDisplacementLab.vue'
import MolarityDilutionLab from '~/components/chapters/ch04/MolarityDilutionLab.vue'
import TitrationStoichiometryLab from '~/components/chapters/ch04/TitrationStoichiometryLab.vue'
import { CH04_ASSESSMENT } from '~/data/assessments/ch04'

useHead({
  title: 'Chapter 4：水溶液中的反應 | 互動式普通化學'
})

const { markSectionComplete } = useLearningProgress('ch04')

const sections = [
  { id: 'sec-electrolytes', label: '水溶液與強弱電解質' },
  { id: 'sec-precipitation', label: '沉澱反應與淨離子式' },
  { id: 'sec-acids-bases', label: '酸鹼本質與電解質判別' },
  { id: 'sec-neutralization', label: '酸鹼中和、產氣與制酸劑' },
  { id: 'sec-oxidation-numbers', label: '氧化還原與氧化數記帳' },
  { id: 'sec-activity-series', label: '金屬活性序列與置換' },
  { id: 'sec-molarity-dilution', label: '莫耳濃度與溶液稀釋' },
  { id: 'sec-titration', label: '溶液計量與滴定分析' },
  { id: 'sec-assessment', label: '字卡、隨堂測驗與習題' }
]
</script>

<template>
  <ChapterPageShell
    chapter-key="ch04"
    part-label="Part I · Foundations & Stoichiometry · Chapter 4"
    title-zh="水溶液中的反應"
    subtitle-en="Reactions in Aqueous Solution"
    :sections="sections"
  >
    <ElectrolyteConductivityLab @complete="markSectionComplete('sec-electrolytes')" />
    <PrecipitationNetIonicLab @complete="markSectionComplete('sec-precipitation')" />
    <AcidsBasesClassificationLab @complete="markSectionComplete('sec-acids-bases')" />
    <NeutralizationGasAntacidsLab @complete="markSectionComplete('sec-neutralization')" />
    <OxidationNumbersRedoxLab @complete="markSectionComplete('sec-oxidation-numbers')" />
    <ActivitySeriesDisplacementLab @complete="markSectionComplete('sec-activity-series')" />
    <MolarityDilutionLab @complete="markSectionComplete('sec-molarity-dilution')" />
    <TitrationStoichiometryLab @complete="markSectionComplete('sec-titration')" />
    <ChapterAssessment
      :chapter-key="CH04_ASSESSMENT.chapterKey"
      :flashcards="CH04_ASSESSMENT.flashcards"
      :quiz-questions="CH04_ASSESSMENT.quizQuestions"
      :problems="CH04_ASSESSMENT.problems"
      @complete="markSectionComplete('sec-assessment')"
    />
  </ChapterPageShell>
</template>
