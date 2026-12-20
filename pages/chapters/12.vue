<script setup lang="ts">
import SolidClassificationLab from '~/components/chapters/ch12/SolidClassificationLab.vue'
import CrystalLatticeLab from '~/components/chapters/ch12/CrystalLatticeLab.vue'
import MetallicPackingLab from '~/components/chapters/ch12/MetallicPackingLab.vue'
import AlloysAndBandTheoryLab from '~/components/chapters/ch12/AlloysAndBandTheoryLab.vue'
import IonicCrystalLab from '~/components/chapters/ch12/IonicCrystalLab.vue'
import CovalentSolidsLab from '~/components/chapters/ch12/CovalentSolidsLab.vue'
import SemiconductorLedLab from '~/components/chapters/ch12/SemiconductorLedLab.vue'
import PolymerMaterialsLab from '~/components/chapters/ch12/PolymerMaterialsLab.vue'
import NanomaterialsLab from '~/components/chapters/ch12/NanomaterialsLab.vue'
import { CH12_ASSESSMENT } from '~/data/assessments/ch12'

useHead({
  title: 'Chapter 12：固體與現代材料 | 互動式普通化學'
})

const { markSectionComplete } = useLearningProgress('ch12')

const sections = [
  { id: 'sec-solid-classification', label: '固體分類與結晶構造' },
  { id: 'sec-crystal-lattice', label: '晶格、晶胞與 X 射線繞射' },
  { id: 'sec-metallic-packing', label: '金屬堆積與密度推算' },
  { id: 'sec-alloys-band-theory', label: '合金設計與金屬能帶' },
  { id: 'sec-ionic-crystals', label: '離子晶體與半徑比' },
  { id: 'sec-covalent-solids', label: '分子與共價網狀固體' },
  { id: 'sec-semiconductor-led', label: '半導體、摻雜與 LED' },
  { id: 'sec-polymer-materials', label: '高分子、結晶度與交聯' },
  { id: 'sec-nanomaterials', label: '奈米材料與低維度碳' },
  { id: 'sec-assessment', label: '字卡、隨堂測驗與習題' }
]
</script>

<template>
  <ChapterPageShell
    chapter-key="ch12"
    part-label="Part III · States of Matter & Solutions · Chapter 12"
    title-zh="固體與現代材料"
    subtitle-en="Solids and Modern Materials"
    :sections="sections"
  >
    <SolidClassificationLab @complete="markSectionComplete('sec-solid-classification')" />
    <CrystalLatticeLab @complete="markSectionComplete('sec-crystal-lattice')" />
    <MetallicPackingLab @complete="markSectionComplete('sec-metallic-packing')" />
    <AlloysAndBandTheoryLab @complete="markSectionComplete('sec-alloys-band-theory')" />
    <IonicCrystalLab @complete="markSectionComplete('sec-ionic-crystals')" />
    <CovalentSolidsLab @complete="markSectionComplete('sec-covalent-solids')" />
    <SemiconductorLedLab @complete="markSectionComplete('sec-semiconductor-led')" />
    <PolymerMaterialsLab @complete="markSectionComplete('sec-polymer-materials')" />
    <NanomaterialsLab @complete="markSectionComplete('sec-nanomaterials')" />
    <ChapterAssessment
      :chapter-key="CH12_ASSESSMENT.chapterKey"
      :eyebrow="CH12_ASSESSMENT.eyebrow"
      :title="CH12_ASSESSMENT.title"
      :flashcards="CH12_ASSESSMENT.flashcards"
      :quiz-questions="CH12_ASSESSMENT.quizQuestions"
      :problems="CH12_ASSESSMENT.problems"
      @complete="markSectionComplete('sec-assessment')"
    />
  </ChapterPageShell>
</template>
