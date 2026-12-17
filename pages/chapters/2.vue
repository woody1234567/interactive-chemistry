<script setup lang="ts">
import Ch02AtomicTheoryLab from '~/components/chapters/ch02/Ch02AtomicTheoryLab.vue'
import Ch02AtomicWeightLab from '~/components/chapters/ch02/Ch02AtomicWeightLab.vue'
import Ch02DiscoveryLab from '~/components/chapters/ch02/Ch02DiscoveryLab.vue'
import Ch02IonsLab from '~/components/chapters/ch02/Ch02IonsLab.vue'
import Ch02ModernAtomLab from '~/components/chapters/ch02/Ch02ModernAtomLab.vue'
import Ch02MoleculesLab from '~/components/chapters/ch02/Ch02MoleculesLab.vue'
import Ch02NomenclatureLab from '~/components/chapters/ch02/Ch02NomenclatureLab.vue'
import Ch02OrganicIntroLab from '~/components/chapters/ch02/Ch02OrganicIntroLab.vue'
import Ch02PeriodicTableLab from '~/components/chapters/ch02/Ch02PeriodicTableLab.vue'
import { CH02_ASSESSMENT } from '~/data/assessments/ch02'

useHead({
  title: 'Chapter 2：原子、分子與離子 | 互動式普通化學'
})

const { markSectionComplete } = useLearningProgress('ch02')

const sections = [
  { id: 'sec-atomic-theory', label: '原子說與倍比定律' },
  { id: 'sec-discovery', label: '原子結構的發現史' },
  { id: 'sec-modern-atom', label: '現代原子結構與同位素' },
  { id: 'sec-atomic-weight', label: '原子量與質譜分析' },
  { id: 'sec-periodic-table', label: '週期表的結構與分類' },
  { id: 'sec-molecules', label: '分子、化學式與模型' },
  { id: 'sec-ions', label: '離子與離子化合物' },
  { id: 'sec-nomenclature', label: '無機化合物命名工坊' },
  { id: 'sec-organic', label: '簡單有機化合物入門' },
  { id: 'sec-assessment', label: '字卡、隨堂測驗與習題' }
]
</script>

<template>
  <ChapterPageShell
    chapter-key="ch02"
    part-label="Part I · Foundations & Stoichiometry · Chapter 2"
    title-zh="原子、分子與離子"
    subtitle-en="Atoms, Molecules, and Ions"
    :sections="sections"
  >
    <Ch02AtomicTheoryLab @complete="markSectionComplete('sec-atomic-theory')" />
    <Ch02DiscoveryLab @complete="markSectionComplete('sec-discovery')" />
    <Ch02ModernAtomLab @complete="markSectionComplete('sec-modern-atom')" />
    <Ch02AtomicWeightLab @complete="markSectionComplete('sec-atomic-weight')" />
    <Ch02PeriodicTableLab @complete="markSectionComplete('sec-periodic-table')" />
    <Ch02MoleculesLab @complete="markSectionComplete('sec-molecules')" />
    <Ch02IonsLab @complete="markSectionComplete('sec-ions')" />
    <Ch02NomenclatureLab @complete="markSectionComplete('sec-nomenclature')" />
    <Ch02OrganicIntroLab @complete="markSectionComplete('sec-organic')" />
    <ChapterAssessment
      :chapter-key="CH02_ASSESSMENT.chapterKey"
      :flashcards="CH02_ASSESSMENT.flashcards"
      :quiz-questions="CH02_ASSESSMENT.quizQuestions"
      :problems="CH02_ASSESSMENT.problems"
      @complete="markSectionComplete('sec-assessment')"
    />
  </ChapterPageShell>
</template>
