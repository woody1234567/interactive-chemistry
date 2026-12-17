import type { ChapterAssessmentData } from './types'

export const CH02_ASSESSMENT: ChapterAssessmentData = {
  chapterKey: 'ch02',
  flashcards: [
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
  ],
  quizQuestions: [
    {
      id: 'q1',
      question: '在某次實驗中，7.0 g 的氮氣與 16.0 g 的氧氣恰好完全反應生成單一化合物。根據質量守恆定律，生成物的總質量應為多少？',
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
      question: '在密立坎（Millikan）油滴實驗與湯姆森（Thomson）陰極射線實驗中，是哪一項實驗直接測出「單一電子的電量」，進而讓電子質量得以被計算出來？',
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
      question: '氧-18 同位素的完整核種符號應如何表示？（已知氧的原子序為 8）',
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
      question: '溴（Br）在自然界有兩種主要且豐度相近的同位素：⁷⁹Br 與 ⁸¹Br。不需計算機，試估計溴的平均原子量最接近何值？',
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
      question: '週期表中哪一族元素包含「兩個氣體、一個液體與兩個固體」（常溫下），但化學性質皆非常活潑且常形成 1− 陰離子？',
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
      question: '運動時肌肉累積的乳酸（Lactic acid）分子式為 C₃H₆O₃，它的實驗式（Empirical Formula）為何？',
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
      question: '鈉離子（Na⁺）與硫離子（S²⁻）結合形成的離子化合物，其正確化學式為何？',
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
      question: '化合物 NaClO₂ 的正確系統英文名稱為何？',
      options: [
        { id: 'a', text: 'Sodium chlorine oxide' },
        { id: 'b', text: 'Sodium chlorite' },
        { id: 'c', text: 'Sodium chlorate' },
        { id: 'd', text: 'Sodium hypochlorite' }
      ],
      correctId: 'b',
      explanation: 'ClO₂⁻ 比氯酸根 ClO₃⁻ (chlorate) 少一個氧原子，故為亞氯酸根 chlorite，合併鈉離子即為 sodium chlorite。'
    }
  ],
  problems: [
    {
      id: 'p1',
      label: '題目 1 · 原子尺度計算：硬幣與鉛筆線上的原子數',
      question: '一顆碳原子的直徑約為 1.54 Å（1 Å = 10⁻¹⁰ m = 100 pm）。(a) 請將此直徑換算為皮米（pm）。(b) 一條寬 0.20 mm 的鉛筆線橫切面上，大約可以並排多少顆碳原子？',
      solution: [
        '(a) 1.54 Å × (100 pm / 1 Å) = 154 pm。',
        '(b) 先將 0.20 mm 換算為 pm：0.20 mm × (10⁻³ m / 1 mm) × (1 pm / 10⁻¹² m) = 2.0 × 10⁸ pm。再除以單顆碳原子直徑 154 pm，得 (2.0 × 10⁸) / 154 ≈ 1.3 × 10⁶ 顆碳原子（約 130 萬顆）！'
      ]
    },
    {
      id: 'p2',
      label: '題目 2 · 同位素組成與離子記號',
      question: '請寫出包含左上角質量數的完整化學符號：(a) 含有 22 個質子、26 個中子與 19 個電子的離子；(b) 含有 16 個中子與 18 個電子的硫離子（已知硫的原子序為 16）。',
      solution: [
        '(a) 質子數 22 對應元素鈦（Ti），質量數 = 22 + 26 = 48；質子比電子多 3 個，淨電荷為 3+，故為 ⁴⁸Ti³⁺。',
        '(b) 硫（S）有 16 個質子，質量數 = 16 + 16 = 32；電子比質子多 2 個，淨電荷為 2−，故為 ³²S²⁻。'
      ]
    },
    {
      id: 'p3',
      label: '題目 3 · 由同位素質量與豐度計算平均原子量',
      question: '天然矽（Si）由三種穩定同位素組成：²⁸Si（質量 27.97693 u，豐度 92.23%）、²⁹Si（質量 28.97649 u，豐度 4.68%）與 ³⁰Si（質量 29.97377 u，豐度 3.09%）。試計算矽的平均原子量。',
      solution: [
        '將各同位素質量乘以小數豐度後相加：',
        '(0.9223 × 27.97693 u) + (0.0468 × 28.97649 u) + (0.0309 × 29.97377 u)',
        '= 25.8031 + 1.3561 + 0.9262 = 28.0854 u ≈ 28.09 u。'
      ]
    },
    {
      id: 'p4',
      label: '題目 4 · 由平均原子量反推雙同位素豐度',
      question: '銅（Cu）有兩種天然同位素，質量分別為 62.9296 u（⁶³Cu）與 64.9278 u（⁶⁵Cu）。已知銅的平均原子量為 63.55 u，試求兩種同位素各自的天然豐度百分比。',
      solution: [
        '設 ⁶³Cu 的分數豐度為 x，則 ⁶⁵Cu 為 (1 − x)：',
        '62.9296 x + 64.9278 (1 − x) = 63.55',
        '整理得：−1.9982 x = −1.3778 → x ≈ 0.6895（68.95%）。',
        '因此 ⁶³Cu 豐度約 68.95%（或依有效數字寫 69%），⁶⁵Cu 豐度約 31.05%（31%）。'
      ]
    },
    {
      id: 'p5',
      label: '題目 5 · 無機化合物命名與化學式寫法',
      question: '請寫出下列物質的英文系統名稱或化學式：(a) Fe(NO₃)₂、(b) Cr₂(CO₃)₃、(c) iron(III) carbonate、(d) chloric acid、(e) dinitrogen tetroxide。',
      solution: [
        '(a) iron(II) nitrate（硝酸根 NO₃⁻ 為 1−，兩個共 2−，故鐵為 2+）。',
        '(b) chromium(III) carbonate（碳酸根 CO₃²⁻ 共 3 個得 6−，2 個鉻分攤得每個 Cr³⁺）。',
        '(c) Fe₂(CO₃)₃。',
        '(d) HClO₃（-ic acid 對應 -ate 陰離子 chlorate ClO₃⁻）。',
        '(e) N₂O₄（di- 代表 2，tetra- 遇 oxide 省去 a 成 tetroxide 代表 4）。'
      ]
    },
    {
      id: 'p6',
      label: '題目 6 · 簡單有機化合物與異構物',
      question: '(a) 寫出含六個碳的直鏈烷類「己烷（hexane）」之分子式。(b) 若將己烷的其中一個 H 原子替換為 —OH 官能基，所衍生的醇類名稱與分子式為何？(c) 正丁烷與異丁烷為何屬於結構異構物？',
      solution: [
        '(a) 烷類通式為 CₙH₂ₙ₊₂，n = 6 時分子式為 C₆H₁₄。',
        '(b) 稱為己醇（hexanol，例如 1-hexanol），分子式為 C₆H₁₃OH（或 C₆H₁₄O）。',
        '(c) 兩者分子式皆為 C₄H₁₀，但正丁烷四個碳連成一直鏈，異丁烷則具有支鏈結構，因原子連接順序不同而成為異構物。'
      ]
    }
  ]
}
