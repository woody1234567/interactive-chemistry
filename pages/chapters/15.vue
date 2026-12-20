<script setup lang="ts">
import DynamicEquilibriumLab from '~/components/chapters/ch15/DynamicEquilibriumLab.vue'
import EquilibriumExpressionLab from '~/components/chapters/ch15/EquilibriumExpressionLab.vue'
import MagnitudeOfKLab from '~/components/chapters/ch15/MagnitudeOfKLab.vue'
import ManipulatingKLab from '~/components/chapters/ch15/ManipulatingKLab.vue'
import HeterogeneousEquilibriaLab from '~/components/chapters/ch15/HeterogeneousEquilibriaLab.vue'
import ReactionQuotientLab from '~/components/chapters/ch15/ReactionQuotientLab.vue'
import IceTableLab from '~/components/chapters/ch15/IceTableLab.vue'
import LeChatelierLab from '~/components/chapters/ch15/LeChatelierLab.vue'
import IndustrialEquilibriumLab from '~/components/chapters/ch15/IndustrialEquilibriumLab.vue'
import { CH15_ASSESSMENT } from '~/data/assessments/ch15'

useHead({
  title: 'Chapter 15：化學平衡 | 互動式普通化學'
})

const { markSectionComplete } = useLearningProgress('ch15')

const sections = [
  { id: 'sec-dynamic-eq', label: '動態平衡的本質與速率' },
  { id: 'sec-eq-expression', label: '質量作用定律與 Kc／Kp' },
  { id: 'sec-magnitude-k', label: '平衡常數 K 的大小與粒子世界' },
  { id: 'sec-manipulating-k', label: '改寫方程式與組合 K 值' },
  { id: 'sec-heterogeneous', label: '異相平衡與固液活性' },
  { id: 'sec-reaction-quotient', label: '反應商 Q 與方向預測' },
  { id: 'sec-ice-table', label: 'ICE 表與二次方程式求解' },
  { id: 'sec-le-chatelier', label: '勒沙特列原理與動力學解密' },
  { id: 'sec-industrial-eq', label: '哈伯法與汽車廢氣 NO 控制' },
  { id: 'sec-assessment', label: '字卡、隨堂測驗與習題' }
]
</script>

<template>
  <ChapterPageShell
    chapter-key="ch15"
    part-label="Part IV · Kinetics, Equilibrium & Thermodynamics · Chapter 15"
    title-zh="化學平衡"
    subtitle-en="Chemical Equilibrium"
    :sections="sections"
  >
    <DynamicEquilibriumLab @complete="markSectionComplete('sec-dynamic-eq')" />
    <EquilibriumExpressionLab @complete="markSectionComplete('sec-eq-expression')" />
    <MagnitudeOfKLab @complete="markSectionComplete('sec-magnitude-k')" />
    <ManipulatingKLab @complete="markSectionComplete('sec-manipulating-k')" />
    <HeterogeneousEquilibriaLab @complete="markSectionComplete('sec-heterogeneous')" />
    <ReactionQuotientLab @complete="markSectionComplete('sec-reaction-quotient')" />
    <IceTableLab @complete="markSectionComplete('sec-ice-table')" />
    <LeChatelierLab @complete="markSectionComplete('sec-le-chatelier')" />
    <IndustrialEquilibriumLab @complete="markSectionComplete('sec-industrial-eq')" />
    <ChapterAssessment
      :chapter-key="CH15_ASSESSMENT.chapterKey"
      :eyebrow="CH15_ASSESSMENT.eyebrow"
      :title="CH15_ASSESSMENT.title"
      :flashcards="CH15_ASSESSMENT.flashcards"
      :quiz-questions="CH15_ASSESSMENT.quizQuestions"
      :problems="CH15_ASSESSMENT.problems"
      @complete="markSectionComplete('sec-assessment')"
    />
  </ChapterPageShell>
</template>
