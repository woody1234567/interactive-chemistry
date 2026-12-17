<script setup lang="ts">
const emit = defineEmits<{ (e: 'complete'): void }>()

const { progress, saveQuizAnswer } = useLearningProgress('ch04')

interface Flashcard {
  id: string
  termZh: string
  termEn: string
  definitionZh: string
  exampleZh: string
}

const flashcards: Flashcard[] = [
  {
    id: 'fc-1',
    termZh: '強電解質 vs 弱電解質',
    termEn: 'Strong vs. Weak Electrolyte',
    definitionZh: '強電解質溶於水後幾乎 100% 解離為離子（單箭頭 →）；弱電解質僅小部分游離，與中性分子達成動態平衡（雙箭頭 ⇌）。',
    exampleZh: 'NaCl、HCl 為強電解質；CH₃COOH、NH₃ 為弱電解質；蔗糖與乙醇為非電解質。'
  },
  {
    id: 'fc-2',
    termZh: '水合作用（溶劑化）',
    termEn: 'Solvation',
    definitionZh: '極性水分子以帶部分負電的氧端（δ⁻）包圍陽離子、帶部分正電的氫端（δ⁺）包圍陰離子，穩定分散離子並防止其重新結合。',
    exampleZh: 'NaCl 晶體溶於水形成水合 Na⁺(aq) 與 Cl⁻(aq)。'
  },
  {
    id: 'fc-3',
    termZh: '沉澱反應與複分解',
    termEn: 'Precipitation / Metathesis Reaction',
    definitionZh: '兩種可溶離子溶液混合後，陰陽離子交換夥伴（AX + BY → AY + BX），若產生溶解度低於 0.01 mol/L 的固體即析出沉澱。',
    exampleZh: 'Pb(NO₃)₂(aq) + 2 KI(aq) → PbI₂(s)（鮮黃色）+ 2 KNO₃(aq)。'
  },
  {
    id: 'fc-4',
    termZh: '旁觀離子與淨離子方程式',
    termEn: 'Spectator Ions & Net Ionic Equation',
    definitionZh: '在完全離子方程式兩側形態完全相同的離子稱為旁觀離子；將其消去後僅保留實際參與變化的物種，即為淨離子方程式。',
    exampleZh: '強酸強鹼中和的淨離子方程式皆為 H⁺(aq) + OH⁻(aq) → H₂O(l)。'
  },
  {
    id: 'fc-5',
    termZh: '質子給予者與接受者',
    termEn: 'Acids (Proton Donors) & Bases (Proton Acceptors)',
    definitionZh: '酸在水中解離出 H⁺(aq)（質子）；鹼能接收 H⁺ 或增加溶液中 OH⁻(aq) 的濃度。',
    exampleZh: 'HCl 釋出 H⁺；NH₃ 從水分子接收 H⁺ 生成 NH₄⁺ 與 OH⁻。'
  },
  {
    id: 'fc-6',
    termZh: '單質子酸與雙質子酸',
    termEn: 'Monoprotic & Diprotic Acids',
    definitionZh: '每分子能解離 1 顆 H⁺ 稱單質子酸，能解離 2 顆稱雙質子酸。雙質子酸分兩步解離，通常僅第一步完全進行。',
    exampleZh: 'H₂SO₄ 第一步完全變 HSO₄⁻，第二步 HSO₄⁻ ⇌ H⁺ + SO₄²⁻ 僅部分解離。'
  },
  {
    id: 'fc-7',
    termZh: '酸鹼中和與氣體生成',
    termEn: 'Neutralization & Gas Formation',
    definitionZh: '酸與金屬氫氧化物反應生成水與鹽；若酸與碳酸鹽（CO₃²⁻ / HCO₃⁻）或硫化物（S²⁻）反應，則會分別釋放 CO₂(g) 或 H₂S(g)。',
    exampleZh: '小蘇打 NaHCO₃ 中和胃酸或實驗室酸液潑灑時會冒泡產生 CO₂(g)。'
  },
  {
    id: 'fc-8',
    termZh: '氧化與還原',
    termEn: 'Oxidation & Reduction (Redox)',
    definitionZh: '失去電子（氧化數上升）稱為氧化；獲得電子（氧化數下降）稱為還原。兩者必定同時成對發生。',
    exampleZh: 'Mg(s) + 2 H⁺(aq) → Mg²⁺(aq) + H₂(g) 中，Mg 被氧化，H⁺ 被還原。'
  },
  {
    id: 'fc-9',
    termZh: '氧化數（氧化態）',
    termEn: 'Oxidation Number',
    definitionZh: '用來追蹤電子轉移的假想電荷記帳值：元素態為 0、F 恆為 −1、O 通常 −2（過氧化物 −1）、H 通常 +1（金屬氫化物 −1）。',
    exampleZh: 'SO₄²⁻ 中 S 為 +6；H₂O₂ 中 O 為 −1；NaH 中 H 為 −1。'
  },
  {
    id: 'fc-10',
    termZh: '金屬活性序列',
    termEn: 'Activity Series',
    definitionZh: '依金屬「由易到難被氧化」排列的清單。序列上方的金屬可被下方元素的離子（或 H⁺）氧化，發生置換反應。',
    exampleZh: 'Cu 在 Ag 上方，故 Cu 可置換 Ag⁺；但 Cu 在 H₂ 下方，不與 HCl 產生 H₂。'
  },
  {
    id: 'fc-11',
    termZh: '莫耳濃度與稀釋定律',
    termEn: 'Molarity & Dilution (M₁V₁ = M₂V₂)',
    definitionZh: '莫耳濃度 M = mol / L。加水稀釋時溶液體積變大、濃度變小，但溶質的總莫耳數保持不變。',
    exampleZh: '取 15 mL 之 3.0 M H₂SO₄ 稀釋至 450 mL，可得 0.10 M 溶液。'
  },
  {
    id: 'fc-12',
    termZh: '滴定與當量點',
    termEn: 'Titration & Equivalence Point',
    definitionZh: '以已知精確濃度的標準溶液逐滴與待測溶液反應，兩者恰好達化學計量完全反應的瞬間即為當量點，常由指示劑變色標示。',
    exampleZh: '酚酞在酸性中無色、鹼性中呈粉紅色，可用於酸鹼滴定終點判斷。'
  }
]

const flippedIds = ref<string[]>([])

function toggleCard(id: string) {
  if (flippedIds.value.includes(id)) {
    flippedIds.value = flippedIds.value.filter((item) => item !== id)
  } else {
    flippedIds.value = [...flippedIds.value, id]
  }
  emit('complete')
}

interface QuizQuestion {
  id: string
  question: string
  options: { id: string; text: string }[]
  correctId: string
  explanation: string
}

const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    question: '下列哪一組物質溶於水後「全部」都是強電解質？',
    options: [
      { id: 'a', text: 'KBr、SO₂、CaCl₂' },
      { id: 'b', text: 'HCl、NH₃、NaOH' },
      { id: 'c', text: 'NaNO₃、HCl、Rb₂SO₄' },
      { id: 'd', text: 'CH₃COOH、C₂H₅OH、KCl' }
    ],
    correctId: 'c',
    explanation: 'NaNO₃ 與 Rb₂SO₄ 皆為水溶性離子化合物，HCl 為七大強酸之一，三者皆為強電解質。NH₃ 與 CH₃COOH 為弱電解質，C₂H₅OH 為非電解質。'
  },
  {
    id: 'q2',
    question: '混合下列哪一組水溶液時會產生沉澱？',
    options: [
      { id: 'a', text: 'KOH(aq) 與 MgSO₄(aq)' },
      { id: 'b', text: 'NaOH(aq) 與 KNO₃(aq)' },
      { id: 'c', text: 'NH₄Cl(aq) 與 Rb₂CO₃(aq)' },
      { id: 'd', text: 'NaCl(aq) 與 K₂SO₄(aq)' }
    ],
    correctId: 'a',
    explanation: 'KOH 與 MgSO₄ 交換離子後產生 Mg(OH)₂(s) 白色沉澱（Mg²⁺ 不在氫氧化物可溶例外中）；其餘選項產物全為鹼金屬、NH₄⁺ 或 NO₃⁻ 鹽類，皆可溶。'
  },
  {
    id: 'q3',
    question: '含氫氧化鋁 Al(OH)₃(s) 的胃藥制酸劑與胃酸（HCl）反應，正確的淨離子方程式為何？',
    options: [
      { id: 'a', text: 'HCl(aq) + Al(OH)₃(s) → H₂O(l) + AlCl₃(aq)' },
      { id: 'b', text: '3 HCl(aq) + Al(OH)₃(s) → 3 H₂O(l) + AlCl₃(aq)' },
      { id: 'c', text: '3 H⁺(aq) + Al(OH)₃(s) → 3 H₂O(l) + Al³⁺(aq)' },
      { id: 'd', text: 'H⁺(aq) + OH⁻(aq) → H₂O(l)' }
    ],
    correctId: 'c',
    explanation: 'Al(OH)₃(s) 為不溶固體不可拆成離子，HCl 與 AlCl₃ 為可溶強電解質，消去旁觀離子 3 Cl⁻ 後得到 3 H⁺(aq) + Al(OH)₃(s) → 3 H₂O(l) + Al³⁺(aq)。'
  },
  {
    id: 'q4',
    question: '下列哪一種物質中，氧原子（O）的氧化數為 −1？',
    options: [
      { id: 'a', text: 'O₂' },
      { id: 'b', text: 'H₂O' },
      { id: 'c', text: 'H₂SO₄' },
      { id: 'd', text: 'H₂O₂' }
    ],
    correctId: 'd',
    explanation: '過氧化氫（H₂O₂）含有過氧根 O₂²⁻，每個氧的氧化數為 −1；O₂ 中為 0，H₂O 與 H₂SO₄ 中為 −2。'
  },
  {
    id: 'q5',
    question: '依據金屬活性序列（K > Ca > Al > Fe > Pb > H₂ > Cu > Ag），下列哪一組金屬與離子會自發發生氧化還原置換反應？',
    options: [
      { id: 'a', text: 'Ca(s) 與 K⁺(aq)' },
      { id: 'b', text: 'Fe(s) 與 Al³⁺(aq)' },
      { id: 'c', text: 'Ag(s) 與 Cu²⁺(aq)' },
      { id: 'd', text: 'Fe(s) 與 Pb²⁺(aq)' }
    ],
    correctId: 'd',
    explanation: '只有排在序列上方的金屬能被下方元素的離子氧化。Fe 位於 Pb 上方，故 Fe(s) + Pb²⁺(aq) → Fe²⁺(aq) + Pb(s) 會自發進行。'
  },
  {
    id: 'q6',
    question: '等體積的下列三種水溶液中，哪一杯所含的「溶質粒子（離子或分子）總數」最多？',
    options: [
      { id: 'a', text: '1.00 M FeCl₃(aq)' },
      { id: 'b', text: '1.50 M HCl(aq)' },
      { id: 'c', text: '2.00 M C₆H₁₂O₆(aq)（葡萄糖）' },
      { id: 'd', text: '三杯完全一樣多' }
    ],
    correctId: 'a',
    explanation: 'FeCl₃ 解離為 1 Fe³⁺ + 3 Cl⁻（共 4 份離子，總濃度 4.00 M）；HCl 解離為 2 份離子（總濃度 3.00 M）；葡萄糖為非電解質（總濃度 2.00 M）。'
  },
  {
    id: 'q7',
    question: '欲由 1.00 M 葡萄糖儲備液配製 500.0 mL 的 0.0175 M 稀釋溶液，需移取多少毫升儲備液？',
    options: [
      { id: 'a', text: '1.75 mL' },
      { id: 'b', text: '8.75 mL' },
      { id: 'c', text: '17.5 mL' },
      { id: 'd', text: '57.1 mL' }
    ],
    correctId: 'b',
    explanation: '代入稀釋定律 M_conc × V_conc = M_dil × V_dil：(1.00 M)(V_conc) = (0.0175 M)(500.0 mL)，解得 V_conc = 8.75 mL。'
  },
  {
    id: 'q8',
    question: '滴定實驗中，27.3 mL 未知濃度的 HCl(aq) 恰好中和 134.5 mL 的 0.0165 M Ba(OH)₂(aq)，則該 HCl 溶液的濃度約為多少？',
    options: [
      { id: 'a', text: '0.0813 M' },
      { id: 'b', text: '0.163 M' },
      { id: 'c', text: '0.325 M' },
      { id: 'd', text: '0.0444 M' }
    ],
    correctId: 'b',
    explanation: '反應式 2 HCl + Ba(OH)₂ → BaCl₂ + 2 H₂O。n(Ba(OH)₂) = 0.1345 L × 0.0165 M = 2.219 × 10⁻³ mol；需 2 倍莫耳數的 HCl = 4.439 × 10⁻³ mol；M(HCl) = 4.439 × 10⁻³ / 0.0273 L ≈ 0.163 M。'
  }
]

const answers = computed(() => progress.value.quizAnswers)

const totalCorrect = computed(() =>
  quizQuestions.reduce((acc, q) => acc + (answers.value[q.id] === q.correctId ? 1 : 0), 0)
)

function chooseOption(qId: string, optId: string) {
  const nextAnswers = { ...answers.value, [qId]: optId }
  const nextScore = quizQuestions.reduce(
    (acc, q) => acc + (nextAnswers[q.id] === q.correctId ? 1 : 0),
    0
  )
  saveQuizAnswer(qId, optId, nextScore)
  emit('complete')
}

const applicationProblems = [
  {
    label: '應用題 1 · 實驗室硫酸潑灑緊急中和（氣體生成計量）',
    content:
      '【題目】實驗桌打翻了 27.0 mL 的 6.0 M H₂SO₄，需撒上固體碳酸氫鈉（NaHCO₃，莫耳質量 84.01 g/mol）直到不再冒出 CO₂ 氣泡為止。依據反應 2 NaHCO₃(s) + H₂SO₄(aq) → Na₂SO₄(aq) + 2 H₂O(l) + 2 CO₂(g)，至少需要多少公克的 NaHCO₃？\n\n'
      + '【詳解】\n'
      + '1. 計算潑灑硫酸莫耳數：n(H₂SO₄) = 0.0270 L × 6.0 mol/L = 0.162 mol。\n'
      + '2. 依方程式 1 mol H₂SO₄ 需 2 mol NaHCO₃：n(NaHCO₃) = 2 × 0.162 = 0.324 mol。\n'
      + '3. 換算質量：m(NaHCO₃) = 0.324 mol × 84.01 g/mol ≈ 27 g（兩位有效數字）。'
  },
  {
    label: '應用題 2 · 兩溶液混合之限量試劑與剩餘離子濃度',
    content:
      '【題目】將 105.0 mL 的 0.300 M NaOH(aq) 與 150.0 mL 的 0.060 M AlCl₃(aq) 混合（假設體積具加成性，Al(OH)₃ 莫耳質量 78.00 g/mol）。求：(a) 沉澱物與限量試劑為何？(b) 生成幾克沉澱？(c) 反應後溶液中各殘留離子濃度？\n\n'
      + '【詳解】\n'
      + '1. 平衡方程式：3 NaOH(aq) + AlCl₃(aq) → Al(OH)₃(s) + 3 NaCl(aq)。沉澱物為 Al(OH)₃(s)。\n'
      + '2. 初始莫耳數：n(OH⁻) = 0.1050 × 0.300 = 0.0315 mol；n(Al³⁺) = 0.1500 × 0.060 = 0.0090 mol。\n'
      + '3. 限量試劑：0.0090 mol Al³⁺ 僅需 3 × 0.0090 = 0.0270 mol OH⁻，故 AlCl₃ 為限量試劑，剩餘 OH⁻ = 0.0315 − 0.0270 = 0.0045 mol。\n'
      + '4. 沉澱質量：0.0090 mol × 78.00 g/mol = 0.70 g Al(OH)₃(s)。\n'
      + '5. 總體積 V = 0.1050 + 0.1500 = 0.2550 L；剩餘離子濃度：[Al³⁺] ≈ 0 M；[OH⁻] = 0.0045 / 0.2550 = 0.018 M；[Na⁺] = 0.0315 / 0.2550 = 0.124 M；[Cl⁻] = (3 × 0.0090) / 0.2550 = 0.106 M。'
  },
  {
    label: '應用題 3 · 滴定鑑定未知鹼金屬氫氧化物 (MOH)',
    content:
      '【題目】將 4.36 g 未知的第 1 族鹼金屬氫氧化物（MOH）溶於水，以 2.50 M HCl(aq) 滴定，加入 17.0 mL 時達當量點。求該化合物的莫耳質量並鑑定其陽離子（原子量：Li 6.94、Na 22.99、K 39.10、Rb 85.47、Cs 132.91；OH = 17.01）。\n\n'
      + '【詳解】\n'
      + '1. 反應式為 1 : 1：MOH(aq) + HCl(aq) → MCl(aq) + H₂O(l)。\n'
      + '2. n(HCl) = n(MOH) = 0.0170 L × 2.50 mol/L = 0.0425 mol。\n'
      + '3. 莫耳質量 MM = 4.36 g ÷ 0.0425 mol = 102.6 g/mol。\n'
      + '4. 扣除 OH⁻ 質量：102.6 − 17.01 = 85.6 g/mol，與銣（Rb，85.47 g/mol）最接近，故陽離子為 Rb⁺（化合物為 RbOH）。'
  },
  {
    label: '應用題 4 · 不純鎂乳樣品之反滴定（Back Titration）分析',
    content:
      '【題目】取 0.5895 g 不純的氫氧化鎂 Mg(OH)₂（莫耳質量 58.32 g/mol）樣品，先以過量的 100.0 mL、0.2050 M HCl 完全溶解反應；剩餘未反應的酸液再用 0.1020 M NaOH 反滴定，消耗 19.85 mL 達當量點。假設雜質不與酸反應，求樣品中 Mg(OH)₂ 的質量百分率。\n\n'
      + '【詳解】\n'
      + '1. 加入 HCl 總莫耳數：0.1000 L × 0.2050 M = 0.02050 mol。\n'
      + '2. 過量 HCl 莫耳數（等於消耗之 NaOH）：0.01985 L × 0.1020 M = 0.002025 mol。\n'
      + '3. 與 Mg(OH)₂ 反應的 HCl：0.02050 − 0.002025 = 0.01848 mol。\n'
      + '4. 依 Mg(OH)₂ + 2 HCl → MgCl₂ + 2 H₂O，n(Mg(OH)₂) = 0.01848 ÷ 2 = 0.009238 mol。\n'
      + '5. 質量 = 0.009238 mol × 58.32 g/mol = 0.5387 g；質量百分率 = (0.5387 / 0.5895) × 100% = 91.39%。'
  },
  {
    label: '實驗設計 · 鑑別三瓶標籤脫落的白色粉末（Na₂S、NaHCO₃、NaCl）',
    content:
      '【情境】整理實驗室時發現三瓶未貼標籤的白色固體，旁邊掉落了三張標籤：「硫化鈉 Na₂S」、「碳酸氫鈉 NaHCO₃」與「氯化鈉 NaCl」。如何只用簡單的化學試劑設計一套鑑定流程？\n\n'
      + '【實驗設計思路】\n'
      + '1. 步驟一（取少量各溶於水，於抽氣櫃中分別滴加稀鹽酸 HCl(aq)）：\n'
      + '   • 產生「無色無味」氣泡（CO₂(g)）者 ⇒ 必為 NaHCO₃（H⁺ + HCO₃⁻ → H₂O + CO₂↑）。\n'
      + '   • 產生「臭雞蛋氣味」氣體（H₂S(g)，或使醋酸鉛試紙變黑）者 ⇒ 必為 Na₂S（2 H⁺ + S²⁻ → H₂S↑）。\n'
      + '   • 無氣泡、無反應者 ⇒ 必為 NaCl。\n'
      + '2. 交叉驗證（沉澱反應）：對未反應的 NaCl 水溶液滴加 AgNO₃(aq)，會立即產生白色 AgCl(s) 沉澱，進一步確認 Cl⁻ 存在！'
  }
]
</script>

<template>
  <section
    id="sec-assessment"
    class="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm p-4 sm:p-6 space-y-6"
  >
    <div>
      <div class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
        自我評量 · 綜合複習與應用
      </div>
      <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
        關鍵字卡、隨堂測驗與應用習題
      </h2>
    </div>

    <!-- 1. Flashcards -->
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-sm font-bold text-slate-800 dark:text-stone-100">
          一、核心概念字卡（點擊翻面檢視定義與實例）
        </h3>
        <UBadge color="primary" variant="subtle" size="xs">
          已翻閱 {{ flippedIds.length }} / {{ flashcards.length }} 張
        </UBadge>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
        <button
          v-for="card in flashcards"
          :key="card.id"
          type="button"
          class="text-left rounded-xl border p-4 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-teal-500"
          :class="flippedIds.includes(card.id)
            ? 'bg-teal-50/60 dark:bg-teal-950/35 border-teal-300 dark:border-teal-700'
            : 'bg-stone-50/60 dark:bg-stone-800/50 border-stone-200 dark:border-stone-700 hover:border-teal-300 dark:hover:border-teal-700'"
          @click="toggleCard(card.id)"
        >
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="text-sm font-bold text-slate-900 dark:text-stone-100">{{ card.termZh }}</div>
              <div class="text-[11px] font-medium text-teal-700 dark:text-teal-400">{{ card.termEn }}</div>
            </div>
            <UIcon
              :name="flippedIds.includes(card.id) ? 'i-lucide-eye-off' : 'i-lucide-repeat-2'"
              class="w-4 h-4 text-slate-400 shrink-0 mt-0.5"
            />
          </div>

          <div v-if="flippedIds.includes(card.id)" class="mt-3 pt-2.5 border-t border-teal-200/70 dark:border-teal-800/70 space-y-1.5 text-xs leading-relaxed">
            <p class="text-slate-700 dark:text-stone-200">{{ card.definitionZh }}</p>
            <p class="text-teal-800 dark:text-teal-300 font-medium">例：{{ card.exampleZh }}</p>
          </div>
          <div v-else class="mt-3 text-[11px] text-slate-400 dark:text-stone-500">
            點擊卡片查看詳細解析 →
          </div>
        </button>
      </div>
    </div>

    <!-- 2. Quick Check Multiple Choice -->
    <div class="space-y-4 pt-2 border-t border-stone-200 dark:border-stone-800">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-sm font-bold text-slate-800 dark:text-stone-100">
          二、隨堂檢核測驗（作答紀錄將自動保存）
        </h3>
        <UBadge :color="totalCorrect === quizQuestions.length ? 'success' : 'primary'" variant="solid" size="sm">
          目前答對 {{ totalCorrect }} / {{ quizQuestions.length }} 題
        </UBadge>
      </div>

      <div class="space-y-3">
        <div
          v-for="(q, qIdx) in quizQuestions"
          :key="q.id"
          class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4 space-y-3"
        >
          <div class="text-xs sm:text-sm font-semibold text-slate-900 dark:text-stone-100">
            {{ qIdx + 1 }}. {{ q.question }}
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <UButton
              v-for="opt in q.options"
              :key="opt.id"
              size="sm"
              class="justify-start text-left h-auto py-2 whitespace-normal"
              :color="answers[q.id] === opt.id
                ? (opt.id === q.correctId ? 'success' : 'error')
                : 'neutral'"
              :variant="answers[q.id] === opt.id ? 'solid' : 'outline'"
              @click="chooseOption(q.id, opt.id)"
            >
              <span class="font-mono font-bold mr-1.5 uppercase">{{ opt.id }}.</span>
              <span>{{ opt.text }}</span>
            </UButton>
          </div>

          <div
            v-if="answers[q.id]"
            class="rounded-lg p-3 text-xs leading-relaxed"
            :class="answers[q.id] === q.correctId
              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
              : 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800'"
          >
            <strong>{{ answers[q.id] === q.correctId ? '答對了！' : `正確答案為 (${q.correctId.toUpperCase()})：` }}</strong>
            {{ q.explanation }}
          </div>
        </div>
      </div>
    </div>

    <!-- 3. Problems & Applications Accordion -->
    <div class="space-y-3 pt-2 border-t border-stone-200 dark:border-stone-800">
      <h3 class="text-sm font-bold text-slate-800 dark:text-stone-100">
        三、進階計算與實驗設計習題（展開觀看步驟詳解）
      </h3>
      <UAccordion
        :items="applicationProblems"
        :ui="{ body: 'whitespace-pre-line text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300' }"
      />
    </div>
  </section>
</template>
