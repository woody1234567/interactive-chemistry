<script setup lang="ts">
const emit = defineEmits<{ (e: 'complete'): void }>()

const { progress, saveQuizAnswer } = useLearningProgress('ch02')

interface Flashcard {
  id: string
  termZh: string
  termEn: string
  definition: string
  example: string
}

const flashcards: Flashcard[] = [
  {
    id: 'fc-multiple-prop',
    termZh: '倍比定律',
    termEn: 'Law of Multiple Proportions',
    definition: '若兩種元素 A 與 B 能形成超過一種化合物，則與固定質量 A 結合的 B 質量之間必呈簡單整數比。',
    example: '固定 1.0 g 氫時，水 (H₂O) 與過氧化氫 (H₂O₂) 所含氧質量分別為 8.0 g 與 16.0 g（1 : 2）。'
  },
  {
    id: 'fc-nuclear-model',
    termZh: '核原子模型',
    termEn: 'Nuclear Model of the Atom',
    definition: '原子的幾乎全部質量與所有正電荷都集中在極微小的原子核內；電子則分布於核外廣大空間中。',
    example: '若將氫原子放大到足球場大小，原子核僅如場中央的一顆小彈珠。'
  },
  {
    id: 'fc-atomic-mass-number',
    termZh: '原子序與質量數',
    termEn: 'Atomic Number & Mass Number',
    definition: '原子序 (Z) 為原子核內的質子數，決定元素種類；質量數 (A) 為質子數加上中子數。',
    example: '¹⁴₆C 含有 6 個質子、6 個電子與 14 − 6 = 8 個中子。'
  },
  {
    id: 'fc-isotopes',
    termZh: '同位素',
    termEn: 'Isotopes',
    definition: '質子數相同（同一元素）但中子數不同、因而質量數不同的原子；化學性質幾乎完全相同。',
    example: '¹²C 與 ¹³C 皆為碳原子，都能形成化學性質幾乎一致的二氧化碳分子。'
  },
  {
    id: 'fc-atomic-weight',
    termZh: '平均原子量',
    termEn: 'Atomic Weight',
    definition: '自然界中該元素各同位素質量依其天然豐度（小數比例）加權平均得到的數值，以原子質量單位 (u) 表示。',
    example: '天然氯含 75.78% ³⁵Cl 與 24.22% ³⁷Cl，加權平均原子量為 35.45 u。'
  },
  {
    id: 'fc-periodic-table',
    termZh: '族與週期',
    termEn: 'Groups & Periods',
    definition: '週期表中直行稱為「族」（共 1–18 族，同族元素化學性質相似）；橫列稱為「週期」。',
    example: 'Li、Na、K 同屬第 1 族鹼金屬，皆柔軟且易與水劇烈反應。'
  },
  {
    id: 'fc-diatomic',
    termZh: '雙原子分子',
    termEn: 'Diatomic Molecules',
    definition: '由兩個相同或不同原子組成的分子；自然界中有七種元素常以雙原子分子形式存在。',
    example: 'H₂、N₂、O₂、F₂、Cl₂、Br₂ 與 I₂ 皆為常見雙原子元素。'
  },
  {
    id: 'fc-empirical-molecular',
    termZh: '分子式 vs. 實驗式',
    termEn: 'Molecular vs. Empirical Formula',
    definition: '分子式標示單一分子內實際的原子數量；實驗式則僅呈現各元素原子的最簡整數比。',
    example: '葡萄糖的分子式為 C₆H₁₂O₆，實驗式為 CH₂O；離子化合物一律使用實驗式。'
  },
  {
    id: 'fc-cation-anion',
    termZh: '陽離子與陰離子',
    termEn: 'Cations & Anions',
    definition: '原子失去電子帶正電成為陽離子（多為金屬）；得到電子帶負電成為陰離子（多為非金屬）。',
    example: 'Na 失去 1 個電子成為 Na⁺；Cl 得到 1 個電子成為 Cl⁻。'
  },
  {
    id: 'fc-oxyanions',
    termZh: '含氧陰離子命名',
    termEn: 'Oxyanions (-ate / -ite)',
    definition: '含氧多原子陰離子中，較常見且氧較多者字尾為 -ate，少一個氧者為 -ite；再增減氧則加 per- 或 hypo-。',
    example: 'ClO₄⁻ (perchlorate)、ClO₃⁻ (chlorate)、ClO₂⁻ (chlorite)、ClO⁻ (hypochlorite)。'
  },
  {
    id: 'fc-acids',
    termZh: '酸類命名規則',
    termEn: 'Naming Acids',
    definition: '無氧酸 (-ide) 改為 hydro-___-ic acid；含氧酸則將 -ate 改為 -ic acid、-ite 改為 -ous acid。',
    example: 'HCl 為 hydrochloric acid；H₂SO₄ 為 sulfuric acid；H₂SO₃ 為 sulfurous acid。'
  },
  {
    id: 'fc-isomers',
    termZh: '結構異構物',
    termEn: 'Structural Isomers',
    definition: '擁有完全相同的分子式，但原子彼此連接順序或官能基位置不同的化合物。',
    example: '1-丙醇（—OH 在端碳）與 2-丙醇（—OH 在中間碳）皆為 C₃H₈O。'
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
    prompt: '在某次實驗中，7.0 g 的氮氣與 16.0 g 的氧氣恰好完全反應生成單一化合物。根據質量守恆定律，生成物的總質量應為多少？',
    options: [
      { id: 'a', text: '7.0 g' },
      { id: 'b', text: '16.0 g' },
      { id: 'c', text: '23.0 g' },
      { id: 'd', text: '9.0 g' }
    ],
    correctId: 'c',
    explanation: '化學反應只是原子重新排列，反應前後總質量完全守恆，因此總質量 = 7.0 g + 16.0 g = 23.0 g。'
  },
  {
    id: 'q2',
    prompt: '在密立坎（Millikan）油滴實驗與湯姆森（Thomson）陰極射線實驗中，是哪一項實驗直接測出「單一電子的電量」，進而讓電子質量得以被計算出來？',
    options: [
      { id: 'a', text: '湯姆森陰極射線管實驗' },
      { id: 'b', text: '密立坎油滴實驗' },
      { id: 'c', text: '拉塞福金箔散射實驗' },
      { id: 'd', text: '道耳頓氣體混合實驗' }
    ],
    correctId: 'b',
    explanation: '湯姆森測出電子的荷質比 (e/m)，而密立坎油滴實驗測出單一電子電荷 (1.602 × 10⁻¹⁹ C)，兩者相除即可算出電子質量。'
  },
  {
    id: 'q3',
    prompt: '氧-18 同位素的完整核種符號應如何表示？（已知氧的原子序為 8）',
    options: [
      { id: 'a', text: '¹⁰₈O' },
      { id: 'b', text: '¹⁸₈O' },
      { id: 'c', text: '¹⁰₁₈O' },
      { id: 'd', text: '⁸₁₈O' }
    ],
    correctId: 'b',
    explanation: '左上角標示質量數（18），左下角標示原子序／質子數（8），因此為 ¹⁸₈O。'
  },
  {
    id: 'q4',
    prompt: '溴（Br）在自然界有兩種主要且豐度相近的同位素：⁷⁹Br 與 ⁸¹Br。不需計算機，試估計溴的平均原子量最接近何值？',
    options: [
      { id: 'a', text: '約 79 u' },
      { id: 'b', text: '約 80 u' },
      { id: 'c', text: '約 81 u' },
      { id: 'd', text: '約 160 u' }
    ],
    correctId: 'b',
    explanation: '因為 ⁷⁹Br 與 ⁸¹Br 的天然豐度接近各半（約 50% vs 50%），加權平均約落在兩者正中間 80 u。'
  },
  {
    id: 'q5',
    prompt: '週期表中哪一族元素包含「兩個氣體、一個液體與兩個固體」（常溫下），但化學性質皆非常活潑且常形成 1− 陰離子？',
    options: [
      { id: 'a', text: '鹼金屬（第 1 族）' },
      { id: 'b', text: '鹼土金屬（第 2 族）' },
      { id: 'c', text: '鹵素（第 17 族）' },
      { id: 'd', text: '鈍氣（第 18 族）' }
    ],
    correctId: 'c',
    explanation: '第 17 族鹵素包含 F₂、Cl₂（氣體）、Br₂（液體）與 I₂、At（固體），常得到 1 個電子形成 1− 陰離子。'
  },
  {
    id: 'q6',
    prompt: '運動時肌肉累積的乳酸（Lactic acid）分子式為 C₃H₆O₃，它的實驗式（Empirical Formula）為何？',
    options: [
      { id: 'a', text: 'CHO' },
      { id: 'b', text: 'CH₂O' },
      { id: 'c', text: 'C₃H₆O₃' },
      { id: 'd', text: 'CH₃O' }
    ],
    correctId: 'b',
    explanation: '將 C₃H₆O₃ 的各原子下標同除以最大公因數 3，得到最簡整數比 CH₂O。'
  },
  {
    id: 'q7',
    prompt: '鈉離子（Na⁺）與硫離子（S²⁻）結合形成的離子化合物，其正確化學式為何？',
    options: [
      { id: 'a', text: 'Na₂S' },
      { id: 'b', text: 'NaS' },
      { id: 'c', text: 'NaS₂' },
      { id: 'd', text: 'Na₂S₂' }
    ],
    correctId: 'a',
    explanation: '為使正負電荷總和為 0，需要 2 個 Na⁺（共 +2）來平衡 1 個 S²⁻（−2），化學式為 Na₂S。'
  },
  {
    id: 'q8',
    prompt: '化合物 NaClO₂ 的正確系統英文名稱為何？',
    options: [
      { id: 'a', text: 'Sodium chlorine oxide' },
      { id: 'b', text: 'Sodium chlorite' },
      { id: 'c', text: 'Sodium chlorate' },
      { id: 'd', text: 'Sodium hypochlorite' }
    ],
    correctId: 'b',
    explanation: 'ClO₂⁻ 比氯酸根 ClO₃⁻ (chlorate) 少一個氧原子，故為亞氯酸根 chlorite，合併鈉離子即為 sodium chlorite。'
  }
]

const selectedOptions = computed(() => progress.value.quizAnswers)

function selectAnswer(q: QuizQuestion, optId: string) {
  const nextAnswers = { ...progress.value.quizAnswers, [q.id]: optId }
  const totalCorrect = quizQuestions.filter((item) => nextAnswers[item.id] === item.correctId).length
  saveQuizAnswer(q.id, optId, totalCorrect)
  emit('complete')
}

const scoreCount = computed(() =>
  quizQuestions.filter((q) => selectedOptions.value[q.id] === q.correctId).length
)

const answeredCount = computed(() =>
  quizQuestions.filter((q) => Boolean(selectedOptions.value[q.id])).length
)

const problems = [
  {
    label: '題目 1｜原子尺度計算：硬幣與鉛筆線上的原子數',
    content:
      '一顆碳原子的直徑約為 1.54 Å（1 Å = 10⁻¹⁰ m = 100 pm）。(a) 請將此直徑換算為皮米（pm）。(b) 一條寬 0.20 mm 的鉛筆線橫切面上，大約可以並排多少顆碳原子？',
    solution:
      '(a) 1.54 Å × (100 pm / 1 Å) = 154 pm。\n(b) 先將 0.20 mm 換算為 pm：0.20 mm × (10⁻³ m / 1 mm) × (1 pm / 10⁻¹² m) = 2.0 × 10⁸ pm。再除以單顆碳原子直徑 154 pm，得 (2.0 × 10⁸) / 154 ≈ 1.3 × 10⁶ 顆碳原子（約 130 萬顆）！'
  },
  {
    label: '題目 2｜同位素組成與離子記號',
    content:
      '請寫出包含左上角質量數的完整化學符號：(a) 含有 22 個質子、26 個中子與 19 個電子的離子；(b) 含有 16 個中子與 18 個電子的硫離子（已知硫的原子序為 16）。',
    solution:
      '(a) 質子數 22 對應元素鈦（Ti），質量數 = 22 + 26 = 48；質子比電子多 3 個，淨電荷為 3+，故為 ⁴⁸Ti³⁺。\n(b) 硫（S）有 16 個質子，質量數 = 16 + 16 = 32；電子比質子多 2 個，淨電荷為 2−，故為 ³²S²⁻。'
  },
  {
    label: '題目 3｜由同位素質量與豐度計算平均原子量',
    content:
      '天然矽（Si）由三種穩定同位素組成：²⁸Si（質量 27.97693 u，豐度 92.23%）、²⁹Si（質量 28.97649 u，豐度 4.68%）與 ³⁰Si（質量 29.97377 u，豐度 3.09%）。試計算矽的平均原子量。',
    solution:
      '將各同位素質量乘以小數豐度後相加：\n(0.9223 × 27.97693 u) + (0.0468 × 28.97649 u) + (0.0309 × 29.97377 u)\n= 25.8031 + 1.3561 + 0.9262 = 28.0854 u ≈ 28.09 u。'
  },
  {
    label: '題目 4｜由平均原子量反推雙同位素豐度',
    content:
      '銅（Cu）有兩種天然同位素，質量分別為 62.9296 u（⁶³Cu）與 64.9278 u（⁶⁵Cu）。已知銅的平均原子量為 63.55 u，試求兩種同位素各自的天然豐度百分比。',
    solution:
      '設 ⁶³Cu 的分數豐度為 x，則 ⁶⁵Cu 為 (1 − x)：\n62.9296 x + 64.9278 (1 − x) = 63.55\n整理得：−1.9982 x = −1.3778 → x ≈ 0.6895（68.95%）。\n因此 ⁶³Cu 豐度約 68.95%（或依有效數字寫 69%），⁶⁵Cu 豐度約 31.05%（31%）。'
  },
  {
    label: '題目 5｜無機化合物命名與化學式寫法',
    content:
      '請寫出下列物質的英文系統名稱或化學式：(a) Fe(NO₃)₂、(b) Cr₂(CO₃)₃、(c) iron(III) carbonate、(d) chloric acid、(e) dinitrogen tetroxide。',
    solution:
      '(a) iron(II) nitrate（硝酸根 NO₃⁻ 為 1−，兩個共 2−，故鐵為 2+）。\n(b) chromium(III) carbonate（碳酸根 CO₃²⁻ 共 3 個得 6−，2 個鉻分攤得每個 Cr³⁺）。\n(c) Fe₂(CO₃)₃。\n(d) HClO₃（-ic acid 對應 -ate 陰離子 chlorate ClO₃⁻）。\n(e) N₂O₄（di- 代表 2，tetra- 遇 oxide 省去 a 成 tetroxide 代表 4）。'
  },
  {
    label: '題目 6｜簡單有機化合物與異構物',
    content:
      '(a) 寫出含六個碳的直鏈烷類「己烷（hexane）」之分子式。(b) 若將己烷的其中一個 H 原子替換為 —OH 官能基，所衍生的醇類名稱與分子式為何？(c) 正丁烷與異丁烷為何屬於結構異構物？',
    solution:
      '(a) 烷類通式為 CₙH₂ₙ₊₂，n = 6 時分子式為 C₆H₁₄。\n(b) 稱為己醇（hexanol，例如 1-hexanol），分子式為 C₆H₁₃OH（或 C₆H₁₄O）。\n(c) 兩者分子式皆為 C₄H₁₀，但正丁烷四個碳連成一直鏈，異丁烷則具有支鏈結構，因原子連接順序不同而成為異構物。'
  }
]
</script>

<template>
  <section
    id="sec-assessment"
    class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900"
  >
    <div>
      <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
        學習檢核 · 綜合複習與評量
      </div>
      <h2 class="mt-0.5 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
        重點字卡、隨堂測驗與綜合習題（Review & Assessment）
      </h2>
    </div>

    <!-- 1. Flashcards -->
    <div class="mt-5">
      <div class="mb-2 flex items-center justify-between">
        <h3 class="text-sm font-bold text-slate-800 sm:text-base dark:text-stone-200">
          1. 核心概念翻轉字卡（點擊卡片翻面）
        </h3>
        <span class="text-xs text-slate-500 dark:text-stone-400">共 {{ flashcards.length }} 張</span>
      </div>
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <button
          v-for="card in flashcards"
          :key="card.id"
          type="button"
          class="min-h-[136px] cursor-pointer rounded-xl border p-4 text-left transition-all"
          :class="
            flippedCards[card.id]
              ? 'border-teal-500 bg-teal-50/70 dark:border-teal-600 dark:bg-teal-950/40'
              : 'border-stone-200 bg-stone-50/60 hover:border-teal-300 dark:border-stone-800 dark:bg-stone-800/40 dark:hover:border-teal-700'
          "
          @click="toggleCard(card.id)"
        >
          <div v-if="!flippedCards[card.id]" class="flex h-full flex-col justify-between">
            <div>
              <div class="text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                {{ card.termEn }}
              </div>
              <div class="mt-1 text-base font-extrabold text-slate-900 dark:text-stone-100">
                {{ card.termZh }}
              </div>
            </div>
            <div class="mt-3 flex items-center gap-1 text-[11px] font-semibold text-slate-400 dark:text-stone-500">
              <UIcon name="i-lucide-refresh-cw" class="h-3.5 w-3.5" />
              點擊查看定義與舉例
            </div>
          </div>
          <div v-else class="space-y-1.5 text-xs leading-relaxed">
            <div class="font-bold text-teal-800 dark:text-teal-300">{{ card.termZh }}</div>
            <p class="text-slate-700 dark:text-stone-200">{{ card.definition }}</p>
            <p class="text-[11px] text-amber-800 dark:text-amber-300">例：{{ card.example }}</p>
          </div>
        </button>
      </div>
    </div>

    <!-- 2. Quick Check Multiple Choice -->
    <div class="mt-7">
      <div class="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h3 class="text-sm font-bold text-slate-800 sm:text-base dark:text-stone-200">
          2. 隨堂自我測驗（Quick Check）
        </h3>
        <UBadge color="primary" variant="subtle" size="sm">
          作答進度：{{ answeredCount }} / {{ quizQuestions.length }} · 答對 {{ scoreCount }} 題
        </UBadge>
      </div>

      <div class="space-y-4">
        <div
          v-for="(q, idx) in quizQuestions"
          :key="q.id"
          class="rounded-xl border border-stone-200 bg-stone-50/40 p-4 dark:border-stone-800 dark:bg-stone-800/30"
        >
          <div class="text-xs font-bold text-slate-900 sm:text-sm dark:text-stone-100">
            Q{{ idx + 1 }}. {{ q.prompt }}
          </div>
          <div class="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              v-for="opt in q.options"
              :key="opt.id"
              type="button"
              class="cursor-pointer rounded-lg border px-3 py-2 text-left text-xs transition-all sm:text-sm"
              :class="[
                selectedOptions[q.id] === opt.id
                  ? opt.id === q.correctId
                    ? 'border-emerald-500 bg-emerald-50 font-semibold text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-200'
                    : 'border-rose-500 bg-rose-50 font-semibold text-rose-900 dark:border-rose-600 dark:bg-rose-950/50 dark:text-rose-200'
                  : 'border-stone-200 bg-white text-slate-700 hover:border-teal-300 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-teal-700'
              ]"
              @click="selectAnswer(q, opt.id)"
            >
              <span class="mr-1.5 font-mono font-bold uppercase">{{ opt.id }}.</span>
              {{ opt.text }}
            </button>
          </div>
          <div
            v-if="selectedOptions[q.id]"
            class="mt-2.5 rounded-lg p-2.5 text-xs leading-relaxed"
            :class="
              selectedOptions[q.id] === q.correctId
                ? 'bg-emerald-50/80 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                : 'bg-rose-50/80 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200'
            "
          >
            <strong>{{ selectedOptions[q.id] === q.correctId ? '答對了！' : `再想一下（正確答案為 ${q.correctId.toUpperCase()}）：` }}</strong>
            {{ q.explanation }}
          </div>
        </div>
      </div>
    </div>

    <!-- 3. Problems and Applications -->
    <div class="mt-7">
      <h3 class="mb-3 text-sm font-bold text-slate-800 sm:text-base dark:text-stone-200">
        3. 綜合計算與應用題（展開查看詳解）
      </h3>
      <UAccordion
        :items="problems.map((p, i) => ({ label: p.label, content: p.content, solution: p.solution, value: `prob-${i}` }))"
        type="multiple"
      >
        <template #body="{ item }">
          <div class="space-y-2 text-xs leading-relaxed sm:text-sm">
            <p class="font-medium text-slate-800 dark:text-stone-200">{{ item.content }}</p>
            <div class="whitespace-pre-line rounded-lg border border-teal-200 bg-teal-50/50 p-3 font-mono text-xs text-slate-700 dark:border-teal-800/70 dark:bg-teal-950/30 dark:text-stone-300">
              {{ item.solution }}
            </div>
          </div>
        </template>
      </UAccordion>
    </div>
  </section>
</template>
