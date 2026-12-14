<script setup lang="ts">
const emit = defineEmits<{ (e: 'complete'): void }>()

const { progress, saveQuizAnswer } = useLearningProgress('ch01')

interface Flashcard {
  id: string
  termZh: string
  termEn: string
  definition: string
  example: string
}

const flashcards: Flashcard[] = [
  {
    id: 'fc-matter',
    termZh: '純物質 vs. 混合物',
    termEn: 'Pure Substance vs. Mixture',
    definition: '純物質具有固定組成與獨特性質（包含元素與化合物）；混合物則由兩種以上物質物理混合，組成比例可變。',
    example: '純水（H₂O）與鑽石（C）是純物質；空氣、海鹽水與黃銅合金是混合物。'
  },
  {
    id: 'fc-law-const',
    termZh: '定比定律',
    termEn: 'Law of Constant Composition',
    definition: '無論純化合物來自天然或實驗室合成，其所含元素的質量比例永遠固定不變。',
    example: '純水永遠含有約 11% 的氫與 89% 的氧（質量比）。'
  },
  {
    id: 'fc-intensive',
    termZh: '內含性質 vs. 外延性質',
    termEn: 'Intensive vs. Extensive Properties',
    definition: '內含性質與樣品多寡無關，可用來鑑別物質；外延性質則隨樣品的量而改變。',
    example: '密度、沸點、熔點是內含性質；質量與體積是外延性質。'
  },
  {
    id: 'fc-energy',
    termZh: '動能與位能',
    termEn: 'Kinetic & Potential Energy',
    definition: '動能是物體或粒子運動的能量（Eₖ = ½ mv²）；位能則源於物體相對位置或電荷間的吸引與排斥。',
    example: '加熱使分子動能增加；化學鍵則儲存了原子排列的化學位能。'
  },
  {
    id: 'fc-precision',
    termZh: '準確度 vs. 精密度',
    termEn: 'Accuracy vs. Precision',
    definition: '準確度指測量平均值與真實值的接近程度；精密度指多次重複測量彼此之間的一致性。',
    example: '未歸零的天平連續秤出幾乎相同的錯誤數字，代表「高精密度但低準確度」。'
  },
  {
    id: 'fc-dimensional',
    termZh: '因次分析',
    termEn: 'Dimensional Analysis',
    definition: '將物理量的單位視同代數進行乘除與約分消去，確保最終數值擁有正確的目標單位。',
    example: '將 m/s 乘上 (1 km / 1000 m) 與 (3600 s / 1 hr) 即可精確轉換為 km/hr。'
  }
]

const flippedCards = ref<Record<string, boolean>>({})

function toggleCard(id: string) {
  flippedCards.value[id] = !flippedCards.value[id]
  emit('complete')
}

interface QuizQuestion {
  id: string
  prompt: string
  options: { id: string; text: string }[]
  correctId: string
  explanation: string
}

const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    prompt: '氣泡水是將二氧化碳（CO₂）加壓溶於純水（H₂O）中製成的均勻飲品。在未開瓶前，它屬於下列哪一類物質？',
    options: [
      { id: 'a', text: '元素的均勻溶液' },
      { id: 'b', text: '化合物的均勻溶液' },
      { id: 'c', text: '元素的非均勻混合物' },
      { id: 'd', text: '純化合物' }
    ],
    correctId: 'b',
    explanation: 'H₂O 與 CO₂ 都是化合物，兩者均勻混合且比例可調，因此屬於化合物組成的均勻溶液。'
  },
  {
    id: 'q2',
    prompt: '下列哪一項變化屬於「化學變化（Chemical Change）」？',
    options: [
      { id: 'a', text: '水在鍋中沸騰冒出氣泡' },
      { id: 'b', text: '蠟燭受熱熔化流下' },
      { id: 'c', text: '電池放電驅動手電筒' },
      { id: 'd', text: '將鋁罐壓扁回收' }
    ],
    correctId: 'c',
    explanation: '電池放電涉及內部物質發生氧化還原化學反應並釋放電能；其餘選項僅改變外觀或物態。'
  },
  {
    id: 'q3',
    prompt: '測量某樣品質量為 0.01080 g，此測量值共有幾位有效數字？',
    options: [
      { id: 'a', text: '2 位' },
      { id: 'b', text: '3 位' },
      { id: 'c', text: '4 位' },
      { id: 'd', text: '5 位' }
    ],
    correctId: 'c',
    explanation: '前導的兩個 0（0.0）僅用於標示小數點位置，不計入；從第一個非零數字 1 起算，1、0、8 及末尾有小數點的 0 皆為有效數字，共 4 位。'
  },
  {
    id: 'q4',
    prompt: '一瓶無糖飲料標示含有 21 kJ 的能量。已知 1 cal = 4.184 J，換算成食品營養標示的「大卡（Cal / kcal）」並取正確有效數字應為？',
    options: [
      { id: 'a', text: '5.0 cal' },
      { id: 'b', text: '88 cal' },
      { id: 'c', text: '5.0 Cal (kcal)' },
      { id: 'd', text: '5019 cal' }
    ],
    correctId: 'c',
    explanation: '21,000 J ÷ 4.184 J/cal = 5019 cal = 5.019 kcal；因 21 kJ 只有 2 位有效數字，故報告為 5.0 Cal (kcal)。'
  }
]

function answerQuiz(qId: string, optionId: string) {
  const updatedAnswers = { ...progress.value.quizAnswers, [qId]: optionId }
  const totalCorrect = quizQuestions.filter((q) => updatedAnswers[q.id] === q.correctId).length
  saveQuizAnswer(qId, optionId, totalCorrect)
  emit('complete')
}

const problemAccordions = [
  {
    label: '應用題 1：密度與有效數字的綜合實驗（排水法測銅塊質量）',
    content:
      '題目：已知銅的密度為 8.96 g/mL。先在量筒中加入 105 mL 水，投入銅塊後液面上升至 137 mL。請問此銅塊質量應報告為多少？（注意有效數字）\n' +
      '解答步驟：\n' +
      '1. 銅塊體積 V = 137 mL − 105 mL = 32 mL（減法取最少小數位：個位數，共 2 位有效數字）。\n' +
      '2. 銅塊質量 m = V × d = 32 mL × 8.96 g/mL = 286.72 g。\n' +
      '3. 乘法取最少有效數字位數（32 僅有 2 位），故四捨五入以科學記號報告為 2.9 × 10² g。'
  },
  {
    label: '應用題 2：雙步驟密度與純度辨識（乙醇或甲苯？）',
    content:
      '題目：某生用量筒量取 45.0 mL 未知無色液體，測得質量為 38.5 g。已知該液體為異丙醇（0.785 g/mL）或甲苯（0.866 g/mL），請計算其密度並判斷成分。\n' +
      '解答步驟：\n' +
      '1. 密度 d = 38.5 g / 45.0 mL = 0.8555... g/mL。\n' +
      '2. 兩數皆為 3 位有效數字，故報告為 0.856 g/mL。\n' +
      '3. 與文獻值比較，0.856 g/mL 接近甲苯（0.866 g/mL），最可能為甲苯（微小誤差來自量筒精確度限制）。'
  },
  {
    label: '應用題 3：多步驟因次分析（金箔覆蓋天花板成本估算）',
    content:
      '題目：建築師欲將 30.0 m × 25.0 m 的天花板貼滿厚度為 1.2 × 10⁻⁵ cm 的金箔。已知金的密度為 19.32 g/cm³，金價每金衡盎司（1 troy oz = 31.1035 g）為 1654 美元，試估算所需金箔成本。\n' +
      '解答步驟：\n' +
      '1. 面積轉換為 cm²：(30.0 m × 100 cm/m) × (25.0 m × 100 cm/m) = 7.50 × 10⁶ cm²。\n' +
      '2. 金箔體積 V = 7.50 × 10⁶ cm² × 1.2 × 10⁻⁵ cm = 90 cm³。\n' +
      '3. 所需金質量 m = 90 cm³ × 19.32 g/cm³ ≈ 1.74 × 10³ g。\n' +
      '4. 成本 = (1739 g / 31.1035 g/troy oz) × $1654 ≈ $9.2 × 10⁴ 美元（取 2 位有效數字）。'
  }
]
</script>

<template>
  <section
    id="sec-assessment"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-6"
  >
    <div class="space-y-1">
      <UBadge variant="subtle" color="success" size="sm">
        學習檢核 · 記憶卡、隨堂測驗與應用題
      </UBadge>
      <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
        章節總複習與評量
      </h2>
    </div>

    <!-- 1. Flashcards -->
    <div class="space-y-3">
      <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
        核心概念記憶卡（點擊翻面）
      </h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
        <button
          v-for="card in flashcards"
          :key="card.id"
          type="button"
          class="text-left rounded-xl border p-4 transition-all min-h-[140px] flex flex-col justify-between"
          :class="
            flippedCards[card.id]
              ? 'border-teal-400 bg-teal-50/50 dark:border-teal-700 dark:bg-teal-950/35'
              : 'border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 hover:border-teal-300 dark:hover:border-teal-700'
          "
          @click="toggleCard(card.id)"
        >
          <div v-if="!flippedCards[card.id]" class="space-y-2">
            <UBadge size="xs" color="neutral" variant="soft">點擊查看定義</UBadge>
            <div class="text-base font-bold text-slate-900 dark:text-stone-100">{{ card.termZh }}</div>
            <div class="text-xs font-medium text-teal-700 dark:text-teal-300">{{ card.termEn }}</div>
          </div>
          <div v-else class="space-y-2 text-xs leading-relaxed">
            <div class="font-bold text-teal-800 dark:text-teal-300">{{ card.termZh }}</div>
            <p class="text-slate-700 dark:text-stone-200">{{ card.definition }}</p>
            <p class="text-slate-500 dark:text-stone-400">例：{{ card.example }}</p>
          </div>
        </button>
      </div>
    </div>

    <!-- 2. Quick Check Multiple Choice -->
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
          隨堂檢核測驗
        </h3>
        <UBadge color="primary" variant="soft" size="sm">
          目前得分：{{ progress.quizScore }} / {{ quizQuestions.length }}
        </UBadge>
      </div>

      <div class="space-y-4">
        <div
          v-for="(q, idx) in quizQuestions"
          :key="q.id"
          class="rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-3"
        >
          <div class="text-xs sm:text-sm font-semibold text-slate-900 dark:text-stone-100">
            {{ idx + 1 }}. {{ q.prompt }}
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="opt in q.options"
              :key="opt.id"
              size="xs"
              :color="
                progress.quizAnswers[q.id] === opt.id
                  ? opt.id === q.correctId
                    ? 'success'
                    : 'error'
                  : 'neutral'
              "
              :variant="progress.quizAnswers[q.id] === opt.id ? 'solid' : 'outline'"
              @click="answerQuiz(q.id, opt.id)"
            >
              ({{ opt.id.toUpperCase() }}) {{ opt.text }}
            </UButton>
          </div>
          <p
            v-if="progress.quizAnswers[q.id]"
            class="text-xs leading-relaxed"
            :class="
              progress.quizAnswers[q.id] === q.correctId
                ? 'text-emerald-700 dark:text-emerald-300'
                : 'text-rose-700 dark:text-rose-300'
            "
          >
            {{ progress.quizAnswers[q.id] === q.correctId ? '答對了！' : '再檢視一下：' }}
            {{ q.explanation }}
          </p>
        </div>
      </div>
    </div>

    <!-- 3. Problems and Applications -->
    <div class="space-y-3">
      <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
        進階應用與計算練習（點擊展開逐步詳解）
      </h3>
      <UAccordion :items="problemAccordions">
        <template #body="{ item }">
          <p class="whitespace-pre-line text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
            {{ item.content }}
          </p>
        </template>
      </UAccordion>
    </div>
  </section>
</template>
