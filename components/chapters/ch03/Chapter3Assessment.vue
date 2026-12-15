<script setup lang="ts">
const emit = defineEmits<{ (e: 'complete'): void }>()

const { progress, saveQuizAnswer } = useLearningProgress('ch03')

interface Flashcard {
  id: string
  termZh: string
  termEn: string
  definition: string
  example: string
}

const flashcards: Flashcard[] = [
  {
    id: 'fc-stoichiometry',
    termZh: '化學計量',
    termEn: 'Stoichiometry',
    definition: '研究化學反應中反應物消耗量與產物生成量之間定量關係的學科，建立在質量守恆定律與原子量基礎上。',
    example: '透過平衡方程式可算出燃燒 1.00 g 丁烷會產生 3.03 g 二氧化碳。'
  },
  {
    id: 'fc-conservation-mass',
    termZh: '質量守恆與方程式係數',
    termEn: 'Conservation of Mass & Coefficients',
    definition: '化學反應只會重新排列原子，不會創造或消滅原子；平衡時只能調整化學式前的係數，不可更改下標。',
    example: '2 H₂ + O₂ → 2 H₂O 兩側各有 4 個 H 與 2 個 O；若把 H₂O 改成 H₂O₂ 則會變成雙氧水。'
  },
  {
    id: 'fc-reaction-patterns',
    termZh: '化合、分解與燃燒反應',
    termEn: 'Combination, Decomposition & Combustion',
    definition: '化合為 A + B → C；分解為單一物質裂解 C → A + B；燃燒則是燃料與 O₂ 快速反應生焰，碳氫化合物生成 CO₂ 與 H₂O。',
    example: '安全氣囊 2 NaN₃(s) → 2 Na(s) + 3 N₂(g) 為分解反應；丙烷燃燒為燃燒反應。'
  },
  {
    id: 'fc-formula-weight',
    termZh: '式量與分子量',
    termEn: 'Formula Weight (FW) & Molecular Weight (MW)',
    definition: '化學式中所有原子的原子量總和。對分子化合物可稱為分子量；對離子固體則以最簡化學式（實驗式）計算式量。',
    example: 'H₂SO₄ 分子量為 98.1 u；Ca(NO₃)₂ 式量為 40.1 + 2×14.0 + 6×16.0 = 164.1 u。'
  },
  {
    id: 'fc-percent-comp',
    termZh: '元素質量百分比',
    termEn: 'Percent Composition by Mass',
    definition: '化合物中某元素的總原子質量除以總式量再乘以 100%，所有元素的質量百分比總和為 100%。',
    example: 'H₂SO₄ 中硫佔 (32.1 / 98.1) × 100% = 32.7%。'
  },
  {
    id: 'fc-mole-avogadro',
    termZh: '莫耳與亞佛加厥數',
    termEn: 'Mole (mol) & Avogadro’s Number',
    definition: '1 mol 物質所含的粒子數等於 12 g 純 ¹²C 的原子數，約為 6.02 × 10²³ mol⁻¹（亞佛加厥數 Nₐ）。',
    example: '1 mol H₂O 含有 6.02 × 10²³ 個水分子與 2 × (6.02 × 10²³) 個氫原子。'
  },
  {
    id: 'fc-molar-mass',
    termZh: '莫耳質量',
    termEn: 'Molar Mass (g/mol)',
    definition: '1 莫耳物質的質量（單位 g/mol），其數值等於該物質以原子質量單位 (u) 表示的式量。',
    example: 'NaCl 式量為 58.5 u，因此 1 mol NaCl 重 58.5 g。'
  },
  {
    id: 'fc-empirical-molecular',
    termZh: '實驗式與分子式',
    termEn: 'Empirical vs. Molecular Formula',
    definition: '實驗式表示各元素原子的最簡整數比；分子式的下標則是實驗式的整數倍（分子量 ÷ 實驗式量）。',
    example: '維生素 C 實驗式為 C₃H₄O₃（式量 88.0 u），分子量 176 u，故分子式為 C₆H₈O₆。'
  },
  {
    id: 'fc-limiting-reactant',
    termZh: '限量試劑與過量試劑',
    termEn: 'Limiting & Excess Reactants',
    definition: '反應中最先完全消耗完畢的反應物稱為限量試劑，它決定了產物的最大生成量；其餘未用完者為過量試劑。',
    example: '2 H₂ + O₂ → 2 H₂O 中，若 10 mol H₂ 與 7 mol O₂ 反應，H₂ 先用完為限量試劑，剩餘 2 mol O₂。'
  },
  {
    id: 'fc-percent-yield',
    termZh: '理論產率與百分產率',
    termEn: 'Theoretical Yield & Percent Yield',
    definition: '依限量試劑算出的最大可能產量為理論產率；實際回收量除以理論產率再乘以 100% 即為百分產率。',
    example: '理論產率 43.5 g、實際僅得 33.5 g 時，百分產率為 (33.5 / 43.5) × 100% = 77.0%。'
  }
]

const flippedCards = ref<Record<string, boolean>>({})

function toggleCard(id: string) {
  flippedCards.value = {
    ...flippedCards.value,
    [id]: !flippedCards.value[id]
  }
  emit('complete')
}

interface QuizQuestion {
  id: string
  question: string
  options: Array<{ id: string; text: string }>
  correctId: string
  explanation: string
}

const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    question: '化學式 3 Mg(OH)₂ 共代表含有多少個氧（O）原子？',
    options: [
      { id: 'a', text: '2 個' },
      { id: 'b', text: '3 個' },
      { id: 'c', text: '5 個' },
      { id: 'd', text: '6 個' }
    ],
    correctId: 'd',
    explanation: '括號內的 (OH)₂ 代表每個式單位有 2 個 O 原子，乘以前方係數 3 後共有 3 × 2 = 6 個氧原子。'
  },
  {
    id: 'q2',
    question: '當甲烷與溴反應：__ CH₄(g) + __ Br₂(l) → __ CBr₄(s) + __ HBr(g) 以最小整數平衡後，Br₂ 前方的係數為何？',
    options: [
      { id: 'a', text: '1' },
      { id: 'b', text: '2' },
      { id: 'c', text: '4' },
      { id: 'd', text: '6' }
    ],
    correctId: 'c',
    explanation: '平衡後方程式為 CH₄ + 4 Br₂ → CBr₄ + 4 HBr。右側共有 4 + 4 = 8 個 Br 原子，因此左側 Br₂ 係數為 4。'
  },
  {
    id: 'q3',
    question: '當乙二醇 C₂H₄(OH)₂ 在空氣中完全燃燒時，平衡後的化學方程式為何？',
    options: [
      { id: 'a', text: 'C₂H₄(OH)₂(l) + 5 O₂(g) → 2 CO₂(g) + 3 H₂O(g)' },
      { id: 'b', text: '2 C₂H₄(OH)₂(l) + 5 O₂(g) → 4 CO₂(g) + 6 H₂O(g)' },
      { id: 'c', text: 'C₂H₄(OH)₂(l) + 3 O₂(g) → 2 CO₂(g) + 3 H₂O(g)' },
      { id: 'd', text: '4 C₂H₄(OH)₂(l) + 10 O₂(g) → 8 CO₂(g) + 12 H₂O(g)' }
    ],
    correctId: 'b',
    explanation: '1 分子乙二醇燃燒會產生 2 CO₂ 與 3 H₂O（共需 7 個 O 原子），扣除本身的 2 個 O 原子後還需 5/2 個 O₂；全式同乘 2 得最小整數係數 2, 5, 4, 6。'
  },
  {
    id: 'q4',
    question: '硝酸鈣 Ca(NO₃)₂（式量 164.1 amu，N 原子量 14.0 amu）中，氮元素的質量百分比最接近多少？',
    options: [
      { id: 'a', text: '8.54%' },
      { id: 'b', text: '13.7%' },
      { id: 'c', text: '17.1%' },
      { id: 'd', text: '24.4%' }
    ],
    correctId: 'c',
    explanation: '1 個 Ca(NO₃)₂ 含 2 個 N 原子，質量為 2 × 14.0 = 28.0 amu。%N = (28.0 / 164.1) × 100% ≈ 17.1%。'
  },
  {
    id: 'q5',
    question: '12.2 g 四氯化碳（CCl₄，莫耳質量 153.8 g/mol）樣品中，約含有多少個氯（Cl）原子？',
    options: [
      { id: 'a', text: '4.77 × 10²² 個' },
      { id: 'b', text: '1.91 × 10²³ 個' },
      { id: 'c', text: '6.02 × 10²³ 個' },
      { id: 'd', text: '7.34 × 10²⁴ 個' }
    ],
    correctId: 'b',
    explanation: 'CCl₄ 莫耳數 = 12.2 / 153.8 = 0.0793 mol；分子數 = 0.0793 × 6.02 × 10²³ = 4.77 × 10²² 個；每個分子含 4 個 Cl 原子，故 4 × 4.77 × 10²² = 1.91 × 10²³ 個 Cl 原子。'
  },
  {
    id: 'q6',
    question: '某碳氫氧化合物 2.203 g 完全燃燒後產生 4.401 g CO₂ 與 1.802 g H₂O，且測得莫耳質量為 88.1 g/mol。其分子式為何？',
    options: [
      { id: 'a', text: 'C₂H₄O' },
      { id: 'b', text: 'C₄H₄O₂' },
      { id: 'c', text: 'CH₂' },
      { id: 'd', text: 'C₄H₈O₂' }
    ],
    correctId: 'd',
    explanation: 'C 莫耳數 = 4.401 / 44.01 = 0.100 mol (1.201 g)；H 莫耳數 = (1.802 / 18.02) × 2 = 0.200 mol (0.202 g)；O 質量 = 2.203 - 1.201 - 0.202 = 0.800 g (0.0500 mol)。實驗式為 C₂H₄O (式量 44.05 g/mol)，乘以 2 得分子式 C₄H₈O₂。'
  },
  {
    id: 'q7',
    question: '在反應 2 CH₃OH(l) + 3 O₂(g) → 2 CO₂(g) + 4 H₂O(g) 中，若將 24 mol 甲醇與 15 mol 氧氣混合反應，反應結束時過量試劑及其剩餘莫耳數為何？',
    options: [
      { id: 'a', text: '9 mol CH₃OH(l)' },
      { id: 'b', text: '14 mol CH₃OH(l)' },
      { id: 'c', text: '10 mol CH₃OH(l)' },
      { id: 'd', text: '1 mol O₂(g)' }
    ],
    correctId: 'b',
    explanation: '15 mol O₂ 僅能與 15 × (2/3) = 10 mol CH₃OH 反應，故 O₂ 為限量試劑；反應後剩餘過量甲醇 24 − 10 = 14 mol CH₃OH。'
  },
  {
    id: 'q8',
    question: '將 3.00 g 鈦金屬（Ti，47.9 g/mol）與 6.00 g 氯氣（Cl₂，70.9 g/mol）進行化合反應 Ti(s) + 2 Cl₂(g) → TiCl₄(l)（189.7 g/mol），實際得到 7.7 g TiCl₄。百分產率最接近何者？',
    options: [
      { id: 'a', text: '48%' },
      { id: 'b', text: '65%' },
      { id: 'c', text: '86%' },
      { id: 'd', text: '96%' }
    ],
    correctId: 'd',
    explanation: 'Ti 為 3.00/47.9 = 0.0626 mol；Cl₂ 為 6.00/70.9 = 0.0846 mol（需 2 倍於 Ti，故 Cl₂ 先耗盡為限量試劑）。理論產率 = (0.0846 / 2) × 189.7 = 8.02 g。百分產率 = (7.7 / 8.02) × 100% ≈ 96%。'
  }
]

const selectedAnswers = computed(() => progress.value.quizAnswers ?? {})

function chooseOption(q: QuizQuestion, optId: string) {
  const nextAnswers = { ...selectedAnswers.value, [q.id]: optId }
  const totalCorrect = quizQuestions.filter((item) => nextAnswers[item.id] === item.correctId).length
  saveQuizAnswer(q.id, optId, totalCorrect)
  emit('complete')
}

const problems = [
  {
    id: 'p1',
    label: '問題 1 · 鑑識化學：從燃燒產物與質量判定未知液體',
    question:
      '實驗室有一瓶未標示的無色液體，疑似為丙烯酸（C₃H₄O₂，莫耳質量 72.06 g/mol）。取 0.275 g 該液體完全燃燒後，測得產生 0.374 g CO₂ 與 0.102 g H₂O（原子量 C=12.01, H=1.008, O=16.00）。請計算驗證這瓶未知液體是否為丙烯酸？',
    solution: [
      '步驟 1：計算樣品中碳的質量與莫耳數：n(C) = 0.374 g ÷ 44.01 g/mol = 0.00850 mol → m(C) = 0.00850 × 12.01 = 0.102 g（佔樣品 37.1%）。',
      '步驟 2：計算樣品中氫的質量與莫耳數：n(H) = (0.102 g ÷ 18.02 g/mol) × 2 = 0.0113 mol → m(H) = 0.0113 × 1.008 = 0.0114 g（佔樣品 4.1%）。',
      '步驟 3：計算氧的質量與莫耳數：m(O) = 0.275 − (0.102 + 0.0114) = 0.162 g → n(O) = 0.162 ÷ 16.00 = 0.0101 mol。',
      '步驟 4：求莫耳比 C : H : O = 0.00850 : 0.0113 : 0.0101 ≈ 1 : 1.33 : 1.19（實驗式並非 C₃H₄O₂；丙烯酸理論含碳量為 36.03/72.06 = 50.0%，與測得的 37.1% 不符）。結論：該未知液體不是丙烯酸！'
    ]
  },
  {
    id: 'p2',
    label: '問題 2 · 太空救生與化學計量：氫氧化鈉吸收二氧化碳',
    question:
      '固體氫氧化鈉可吸收二氧化碳形成碳酸鈉與水：2 NaOH(s) + CO₂(g) → Na₂CO₃(s) + H₂O(l)。若使用 2.40 g NaOH（40.0 g/mol）與足量 CO₂ 反應，最多可製備多少克 Na₂CO₃（106.0 g/mol）？',
    solution: [
      '步驟 1：將 NaOH 質量換算為莫耳數：n(NaOH) = 2.40 g ÷ 40.0 g/mol = 0.0600 mol。',
      '步驟 2：依係數比（2 mol NaOH ≙ 1 mol Na₂CO₃）計算產物莫耳數：n(Na₂CO₃) = 0.0600 × (1/2) = 0.0300 mol。',
      '步驟 3：換算為克數：m(Na₂CO₃) = 0.0300 mol × 106.0 g/mol = 3.18 g。'
    ]
  },
  {
    id: 'p3',
    label: '問題 3 · 限量試劑與質量守恆驗算：氨氧化製硝酸',
    question:
      '工業製備硝酸的關鍵步驟為 4 NH₃(g) + 5 O₂(g) → 4 NO(g) + 6 H₂O(g)。若將 2.00 g NH₃（17.03 g/mol）與 2.50 g O₂（32.00 g/mol）混合反應：(a) 何者為限量試劑？(b) 生成多少克 NO（30.01 g/mol）與 H₂O（18.02 g/mol）？(c) 反應後過量反應物剩餘多少克？並驗證質量守恆。',
    solution: [
      '(a) 計算初始莫耳數：n(NH₃) = 2.00 ÷ 17.03 = 0.1174 mol；n(O₂) = 2.50 ÷ 32.00 = 0.07813 mol。消耗全部 NH₃ 需 0.1174 × (5/4) = 0.1468 mol O₂，但 O₂ 僅有 0.07813 mol，因此 O₂ 是限量試劑。',
      '(b) 以 O₂ 計算產物：n(NO) = 0.07813 × (4/5) = 0.06250 mol → m(NO) = 0.06250 × 30.01 = 1.88 g；n(H₂O) = 0.07813 × (6/5) = 0.09375 mol → m(H₂O) = 0.09375 × 18.02 = 1.69 g。',
      '(c) 消耗的 NH₃ = 0.07813 × (4/5) = 0.06250 mol (1.06 g)，剩餘 NH₃ = 2.00 − 1.06 = 0.94 g。驗算總質量：反應前 2.00 + 2.50 = 4.50 g；反應後 1.88 + 1.69 + 0.94 = 4.51 g（四捨五入誤差內完全守恆）。'
    ]
  },
  {
    id: 'p4',
    label: '問題 4 · 實驗設計思考：控制硫與氧反應的產物比例',
    question:
      '硫與氧氣在 200 °C 密封透明反應管中加熱反應，可能生成 SO₂、SO₃ 或兩者混合物。手邊僅有硫粉、O₂ 鋼瓶、可抽真空密封的透明容器、精密分析天平與 200 °C 加熱爐。若起始放入 0.10 mol 硫（3.21 g）：(a) 僅生成 SO₂ 或僅生成 SO₃ 分別需加入幾莫耳 O₂？(b) 沒有流量計時如何確認加入正確莫耳數的 O₂？(c) 如何用不同 S : O₂ 比例設計實驗驗證產物是否受反應物比例控制？',
    solution: [
      '(a) 生成 SO₂（S + O₂ → SO₂）需 0.10 mol O₂（3.20 g）；生成 SO₃（2 S + 3 O₂ → 2 SO₃）需 0.15 mol O₂（4.80 g）。',
      '(b) 利用精密分析天平：先稱量抽真空容器＋硫的總質量，再分段充入 O₂ 並密封稱重，增重 3.20 g 即代表加入了 0.10 mol O₂，增重 4.80 g 即代表加入了 0.15 mol O₂。',
      '(c) 實驗設計：準備多組相同 0.10 mol 硫的密封管，分別充入 0.05、0.10、0.15、0.20 mol O₂，皆加熱至 200 °C 反應後冷卻觀察物理性質差異（SO₂ 常溫常壓下沸點 -10 °C 為氣體；SO₃ 沸點 45 °C 且室溫下易凝結為液體或白色針狀固體）並量測剩餘 O₂ 或產物總質量變化，即可判斷產物組成是否隨 S : O₂ 比例改變。'
    ]
  }
]
</script>

<template>
  <section
    id="sec-assessment"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-8"
  >
    <div>
      <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
        綜合評量與練習
      </div>
      <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
        核心字卡、隨堂測驗與進階應用題
      </h2>
    </div>

    <!-- 1. Flashcards -->
    <div class="space-y-3">
      <div class="flex items-center justify-between gap-2">
        <h3 class="text-base font-bold text-slate-900 dark:text-stone-100">
          一、核心概念字卡（點擊翻面）
        </h3>
        <span class="text-xs text-slate-500 dark:text-stone-400">共 {{ flashcards.length }} 張</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
        <button
          v-for="card in flashcards"
          :key="card.id"
          type="button"
          class="text-left rounded-xl border p-4 transition-all cursor-pointer min-h-[140px] flex flex-col justify-between"
          :class="
            flippedCards[card.id]
              ? 'border-teal-300 dark:border-teal-700 bg-teal-50/50 dark:bg-teal-950/35'
              : 'border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 hover:border-teal-300 dark:hover:border-teal-700'
          "
          @click="toggleCard(card.id)"
        >
          <div v-if="!flippedCards[card.id]" class="space-y-1.5">
            <div class="text-[11px] font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
              點擊查看定義
            </div>
            <div class="text-base font-bold text-slate-900 dark:text-stone-100">{{ card.termZh }}</div>
            <div class="text-xs text-slate-500 dark:text-stone-400">{{ card.termEn }}</div>
          </div>
          <div v-else class="space-y-2">
            <div class="text-xs font-bold text-teal-800 dark:text-teal-300">{{ card.termZh }}</div>
            <p class="text-xs text-slate-700 dark:text-stone-200 leading-relaxed">{{ card.definition }}</p>
            <p class="text-[11px] text-slate-500 dark:text-stone-400 border-t border-teal-200/70 dark:border-teal-800/70 pt-1.5">
              例：{{ card.example }}
            </p>
          </div>
        </button>
      </div>
    </div>

    <!-- 2. Quick Check Multiple Choice -->
    <div class="space-y-4">
      <div class="flex items-center justify-between gap-2">
        <h3 class="text-base font-bold text-slate-900 dark:text-stone-100">
          二、隨堂測驗（作答自動記錄進度）
        </h3>
        <UBadge color="primary" variant="soft" size="sm">
          已完成 {{ Object.keys(selectedAnswers).length }} / {{ quizQuestions.length }} 題
        </UBadge>
      </div>

      <div class="space-y-4">
        <div
          v-for="(q, idx) in quizQuestions"
          :key="q.id"
          class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/30 p-4 space-y-3"
        >
          <div class="text-sm font-semibold text-slate-900 dark:text-stone-100">
            {{ idx + 1 }}. {{ q.question }}
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <UButton
              v-for="opt in q.options"
              :key="opt.id"
              size="sm"
              class="justify-start text-left h-auto py-2 px-3 whitespace-normal"
              :color="
                selectedAnswers[q.id] === opt.id
                  ? opt.id === q.correctId
                    ? 'success'
                    : 'error'
                  : 'neutral'
              "
              :variant="selectedAnswers[q.id] === opt.id ? 'solid' : 'outline'"
              @click="chooseOption(q, opt.id)"
            >
              <span class="font-mono font-bold mr-1.5">({{ opt.id.toUpperCase() }})</span>
              <span>{{ opt.text }}</span>
            </UButton>
          </div>
          <UAlert
            v-if="selectedAnswers[q.id]"
            :color="selectedAnswers[q.id] === q.correctId ? 'success' : 'error'"
            variant="soft"
            :icon="selectedAnswers[q.id] === q.correctId ? 'i-lucide-check-circle-2' : 'i-lucide-alert-circle'"
            :title="selectedAnswers[q.id] === q.correctId ? '回答正確！' : '再檢視一下計算步驟'"
            :description="q.explanation"
          />
        </div>
      </div>
    </div>

    <!-- 3. Problems and Applications -->
    <div class="space-y-3">
      <h3 class="text-base font-bold text-slate-900 dark:text-stone-100">
        三、進階應用與實驗設計習題
      </h3>
      <UAccordion
        :items="problems.map((p) => ({ label: p.label, content: p.question, slot: p.id }))"
        type="multiple"
      >
        <template v-for="p in problems" :key="p.id" #[p.id]>
          <div class="space-y-3 pb-2 text-xs sm:text-sm text-slate-700 dark:text-stone-300">
            <p class="leading-relaxed font-medium text-slate-900 dark:text-stone-100">{{ p.question }}</p>
            <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/40 dark:bg-teal-950/30 p-3.5 space-y-1.5">
              <div class="text-xs font-bold text-teal-800 dark:text-teal-300">分步解析</div>
              <p v-for="(line, i) in p.solution" :key="i" class="leading-relaxed text-xs sm:text-sm">
                {{ line }}
              </p>
            </div>
          </div>
        </template>
      </UAccordion>
    </div>
  </section>
</template>
