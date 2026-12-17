<script setup lang="ts">
import PeriodicTableHistoryLab from '~/components/chapters/ch07/PeriodicTableHistoryLab.vue'
import EffectiveNuclearChargeLab from '~/components/chapters/ch07/EffectiveNuclearChargeLab.vue'
import AtomicRadiiBondLengthLab from '~/components/chapters/ch07/AtomicRadiiBondLengthLab.vue'
import IonicRadiiBatteryLab from '~/components/chapters/ch07/IonicRadiiBatteryLab.vue'
import IonizationEnergyLab from '~/components/chapters/ch07/IonizationEnergyLab.vue'
import ElectronAffinityLab from '~/components/chapters/ch07/ElectronAffinityLab.vue'
import MetalsNonmetalsOxidesLab from '~/components/chapters/ch07/MetalsNonmetalsOxidesLab.vue'
import Group1And2MetalsLab from '~/components/chapters/ch07/Group1And2MetalsLab.vue'
import SelectedNonmetalsLab from '~/components/chapters/ch07/SelectedNonmetalsLab.vue'
import { CH07_ASSESSMENT } from '~/data/assessments/ch07'

useHead({
  title: 'Chapter 7：元素的週期性質 | 互動式普通化學'
})

const { markSectionComplete } = useLearningProgress('ch07')

const sections = [
  { id: 'sec-periodic-history', label: '週期表的誕生與原子序密碼' },
  { id: 'sec-zeff', label: '有效核電荷與遮蔽效應' },
  { id: 'sec-atomic-radii', label: '原子半徑與分子鍵長預測' },
  { id: 'sec-ionic-radii', label: '離子半徑、等電子系列與鋰電池' },
  { id: 'sec-ionization-energy', label: '游離能、逐級躍升與離子組態' },
  { id: 'sec-electron-affinity', label: '電子親和力與正負符號解密' },
  { id: 'sec-metals-oxides', label: '金屬、非金屬與氧化物酸鹼性' },
  { id: 'sec-group-1-2', label: '第 1 族與第 2 族金屬趨勢' },
  { id: 'sec-nonmetals', label: '代表性非金屬家族趨勢' },
  { id: 'sec-assessment', label: '字卡、隨堂測驗與習題' }
]
</script>

<template>
  <ChapterPageShell
    chapter-key="ch07"
    part-label="Part II · Atomic Structure & Bonding · Chapter 7"
    title-zh="元素的週期性質"
    subtitle-en="Periodic Properties of the Elements"
    :sections="sections"
  >
    <PeriodicTableHistoryLab @complete="markSectionComplete('sec-periodic-history')" />
    <EffectiveNuclearChargeLab @complete="markSectionComplete('sec-zeff')" />
    <AtomicRadiiBondLengthLab @complete="markSectionComplete('sec-atomic-radii')" />
    <IonicRadiiBatteryLab @complete="markSectionComplete('sec-ionic-radii')" />
    <IonizationEnergyLab @complete="markSectionComplete('sec-ionization-energy')" />
    <ElectronAffinityLab @complete="markSectionComplete('sec-electron-affinity')" />
    <MetalsNonmetalsOxidesLab @complete="markSectionComplete('sec-metals-oxides')" />
    <Group1And2MetalsLab @complete="markSectionComplete('sec-group-1-2')" />
    <SelectedNonmetalsLab @complete="markSectionComplete('sec-nonmetals')" />
    <ChapterAssessment
      :chapter-key="CH07_ASSESSMENT.chapterKey"
      :eyebrow="CH07_ASSESSMENT.eyebrow"
      :title="CH07_ASSESSMENT.title"
      :flashcards="CH07_ASSESSMENT.flashcards"
      :quiz-questions="CH07_ASSESSMENT.quizQuestions"
      :problems="CH07_ASSESSMENT.problems"
      @complete="markSectionComplete('sec-assessment')"
    />
  </ChapterPageShell>
</template>
