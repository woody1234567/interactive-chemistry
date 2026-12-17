import type { ChapterAssessmentData } from './types'

export const CH04_ASSESSMENT: ChapterAssessmentData = {
  chapterKey: 'ch04',
  flashcards: [
    {
      id: 'fc-1',
      termZh: '強電解質 vs 弱電解質',
      termEn: 'Strong vs. Weak Electrolyte',
      definition: '強電解質溶於水後幾乎 100% 解離為離子（單箭頭 →）；弱電解質僅小部分游離，與中性分子達成動態平衡（雙箭頭 ⇌）。',
      example: 'NaCl、HCl 為強電解質；CH₃COOH、NH₃ 為弱電解質；蔗糖與乙醇為非電解質。'
    },
    {
      id: 'fc-2',
      termZh: '水合作用（溶劑化）',
      termEn: 'Solvation',
      definition: '極性水分子以帶部分負電的氧端（δ⁻）包圍陽離子、帶部分正電的氫端（δ⁺）包圍陰離子，穩定分散離子並防止其重新結合。',
      example: 'NaCl 晶體溶於水形成水合 Na⁺(aq) 與 Cl⁻(aq)。'
    },
    {
      id: 'fc-3',
      termZh: '沉澱反應與複分解',
      termEn: 'Precipitation / Metathesis Reaction',
      definition: '兩種可溶離子溶液混合後，陰陽離子交換夥伴（AX + BY → AY + BX），若產生溶解度低於 0.01 mol/L 的固體即析出沉澱。',
      example: 'Pb(NO₃)₂(aq) + 2 KI(aq) → PbI₂(s)（鮮黃色）+ 2 KNO₃(aq)。'
    },
    {
      id: 'fc-4',
      termZh: '旁觀離子與淨離子方程式',
      termEn: 'Spectator Ions & Net Ionic Equation',
      definition: '在完全離子方程式兩側形態完全相同的離子稱為旁觀離子；將其消去後僅保留實際參與變化的物種，即為淨離子方程式。',
      example: '強酸強鹼中和的淨離子方程式皆為 H⁺(aq) + OH⁻(aq) → H₂O(l)。'
    },
    {
      id: 'fc-5',
      termZh: '質子給予者與接受者',
      termEn: 'Acids (Proton Donors) & Bases (Proton Acceptors)',
      definition: '酸在水中解離出 H⁺(aq)（質子）；鹼能接收 H⁺ 或增加溶液中 OH⁻(aq) 的濃度。',
      example: 'HCl 釋出 H⁺；NH₃ 從水分子接收 H⁺ 生成 NH₄⁺ 與 OH⁻。'
    },
    {
      id: 'fc-6',
      termZh: '單質子酸與雙質子酸',
      termEn: 'Monoprotic & Diprotic Acids',
      definition: '每分子能解離 1 顆 H⁺ 稱單質子酸，能解離 2 顆稱雙質子酸。雙質子酸分兩步解離，通常僅第一步完全進行。',
      example: 'H₂SO₄ 第一步完全變 HSO₄⁻，第二步 HSO₄⁻ ⇌ H⁺ + SO₄²⁻ 僅部分解離。'
    },
    {
      id: 'fc-7',
      termZh: '酸鹼中和與氣體生成',
      termEn: 'Neutralization & Gas Formation',
      definition: '酸與金屬氫氧化物反應生成水與鹽；若酸與碳酸鹽（CO₃²⁻ / HCO₃⁻）或硫化物（S²⁻）反應，則會分別釋放 CO₂(g) 或 H₂S(g)。',
      example: '小蘇打 NaHCO₃ 中和胃酸或實驗室酸液潑灑時會冒泡產生 CO₂(g)。'
    },
    {
      id: 'fc-8',
      termZh: '氧化與還原',
      termEn: 'Oxidation & Reduction (Redox)',
      definition: '失去電子（氧化數上升）稱為氧化；獲得電子（氧化數下降）稱為還原。兩者必定同時成對發生。',
      example: 'Mg(s) + 2 H⁺(aq) → Mg²⁺(aq) + H₂(g) 中，Mg 被氧化，H⁺ 被還原。'
    },
    {
      id: 'fc-9',
      termZh: '氧化數（氧化態）',
      termEn: 'Oxidation Number',
      definition: '用來追蹤電子轉移的假想電荷記帳值：元素態為 0、F 恆為 −1、O 通常 −2（過氧化物 −1）、H 通常 +1（金屬氫化物 −1）。',
      example: 'SO₄²⁻ 中 S 為 +6；H₂O₂ 中 O 為 −1；NaH 中 H 為 −1。'
    },
    {
      id: 'fc-10',
      termZh: '金屬活性序列',
      termEn: 'Activity Series',
      definition: '依金屬「由易到難被氧化」排列的清單。序列上方的金屬可被下方元素的離子（或 H⁺）氧化，發生置換反應。',
      example: 'Cu 在 Ag 上方，故 Cu 可置換 Ag⁺；但 Cu 在 H₂ 下方，不與 HCl 產生 H₂。'
    },
    {
      id: 'fc-11',
      termZh: '莫耳濃度與稀釋定律',
      termEn: 'Molarity & Dilution (M₁V₁ = M₂V₂)',
      definition: '莫耳濃度 M = mol / L。加水稀釋時溶液體積變大、濃度變小，但溶質的總莫耳數保持不變。',
      example: '取 15 mL 之 3.0 M H₂SO₄ 稀釋至 450 mL，可得 0.10 M 溶液。'
    },
    {
      id: 'fc-12',
      termZh: '滴定與當量點',
      termEn: 'Titration & Equivalence Point',
      definition: '以已知精確濃度的標準溶液逐滴與待測溶液反應，兩者恰好達化學計量完全反應的瞬間即為當量點，常由指示劑變色標示。',
      example: '酚酞在酸性中無色、鹼性中呈粉紅色，可用於酸鹼滴定終點判斷。'
    }
  ],
  quizQuestions: [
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
  ],
  problems: [
    {
      id: 'p1',
      label: '應用題 1 · 實驗室硫酸潑灑緊急中和（氣體生成計量）',
      question: '實驗桌打翻了 27.0 mL 的 6.0 M H₂SO₄，需撒上固體碳酸氫鈉（NaHCO₃，莫耳質量 84.01 g/mol）直到不再冒出 CO₂ 氣泡為止。依據反應 2 NaHCO₃(s) + H₂SO₄(aq) → Na₂SO₄(aq) + 2 H₂O(l) + 2 CO₂(g)，至少需要多少公克的 NaHCO₃？',
      solution: [
        '1. 計算潑灑硫酸莫耳數：n(H₂SO₄) = 0.0270 L × 6.0 mol/L = 0.162 mol。',
        '2. 依方程式 1 mol H₂SO₄ 需 2 mol NaHCO₃：n(NaHCO₃) = 2 × 0.162 = 0.324 mol。',
        '3. 換算質量：m(NaHCO₃) = 0.324 mol × 84.01 g/mol ≈ 27 g（兩位有效數字）。'
      ]
    },
    {
      id: 'p2',
      label: '應用題 2 · 兩溶液混合之限量試劑與剩餘離子濃度',
      question: '將 105.0 mL 的 0.300 M NaOH(aq) 與 150.0 mL 的 0.060 M AlCl₃(aq) 混合（假設體積具加成性，Al(OH)₃ 莫耳質量 78.00 g/mol）。求：(a) 沉澱物與限量試劑為何？(b) 生成幾克沉澱？(c) 反應後溶液中各殘留離子濃度？',
      solution: [
        '1. 平衡方程式：3 NaOH(aq) + AlCl₃(aq) → Al(OH)₃(s) + 3 NaCl(aq)。沉澱物為 Al(OH)₃(s)。',
        '2. 初始莫耳數：n(OH⁻) = 0.1050 × 0.300 = 0.0315 mol；n(Al³⁺) = 0.1500 × 0.060 = 0.0090 mol。',
        '3. 限量試劑：0.0090 mol Al³⁺ 僅需 3 × 0.0090 = 0.0270 mol OH⁻，故 AlCl₃ 為限量試劑，剩餘 OH⁻ = 0.0315 − 0.0270 = 0.0045 mol。',
        '4. 沉澱質量：0.0090 mol × 78.00 g/mol = 0.70 g Al(OH)₃(s)。',
        '5. 總體積 V = 0.1050 + 0.1500 = 0.2550 L；剩餘離子濃度：[Al³⁺] ≈ 0 M；[OH⁻] = 0.0045 / 0.2550 = 0.018 M；[Na⁺] = 0.0315 / 0.2550 = 0.124 M；[Cl⁻] = (3 × 0.0090) / 0.2550 = 0.106 M。'
      ]
    },
    {
      id: 'p3',
      label: '應用題 3 · 滴定鑑定未知鹼金屬氫氧化物 (MOH)',
      question: '將 4.36 g 未知的第 1 族鹼金屬氫氧化物（MOH）溶於水，以 2.50 M HCl(aq) 滴定，加入 17.0 mL 時達當量點。求該化合物的莫耳質量並鑑定其陽離子（原子量：Li 6.94、Na 22.99、K 39.10、Rb 85.47、Cs 132.91；OH = 17.01）。',
      solution: [
        '1. 反應式為 1 : 1：MOH(aq) + HCl(aq) → MCl(aq) + H₂O(l)。',
        '2. n(HCl) = n(MOH) = 0.0170 L × 2.50 mol/L = 0.0425 mol。',
        '3. 莫耳質量 MM = 4.36 g ÷ 0.0425 mol = 102.6 g/mol。',
        '4. 扣除 OH⁻ 質量：102.6 − 17.01 = 85.6 g/mol，與銣（Rb，85.47 g/mol）最接近，故陽離子為 Rb⁺（化合物為 RbOH）。'
      ]
    },
    {
      id: 'p4',
      label: '應用題 4 · 不純鎂乳樣品之反滴定（Back Titration）分析',
      question: '取 0.5895 g 不純的氫氧化鎂 Mg(OH)₂（莫耳質量 58.32 g/mol）樣品，先以過量的 100.0 mL、0.2050 M HCl 完全溶解反應；剩餘未反應的酸液再用 0.1020 M NaOH 反滴定，消耗 19.85 mL 達當量點。假設雜質不與酸反應，求樣品中 Mg(OH)₂ 的質量百分率。',
      solution: [
        '1. 加入 HCl 總莫耳數：0.1000 L × 0.2050 M = 0.02050 mol。',
        '2. 過量 HCl 莫耳數（等於消耗之 NaOH）：0.01985 L × 0.1020 M = 0.002025 mol。',
        '3. 與 Mg(OH)₂ 反應的 HCl：0.02050 − 0.002025 = 0.01848 mol。',
        '4. 依 Mg(OH)₂ + 2 HCl → MgCl₂ + 2 H₂O，n(Mg(OH)₂) = 0.01848 ÷ 2 = 0.009238 mol。',
        '5. 質量 = 0.009238 mol × 58.32 g/mol = 0.5387 g；質量百分率 = (0.5387 / 0.5895) × 100% = 91.39%。'
      ]
    },
    {
      id: 'p5',
      label: '實驗設計 · 鑑別三瓶標籤脫落的白色粉末（Na₂S、NaHCO₃、NaCl）',
      question: '整理實驗室時發現三瓶未貼標籤的白色固體，旁邊掉落了三張標籤：「硫化鈉 Na₂S」、「碳酸氫鈉 NaHCO₃」與「氯化鈉 NaCl」。如何只用簡單的化學試劑設計一套鑑定流程？',
      solution: [
        '1. 步驟一（取少量各溶於水，於抽氣櫃中分別滴加稀鹽酸 HCl(aq)）：\n   • 產生「無色無味」氣泡（CO₂(g)）者 ⇒ 必為 NaHCO₃（H⁺ + HCO₃⁻ → H₂O + CO₂↑）。\n   • 產生「臭雞蛋氣味」氣體（H₂S(g)，或使醋酸鉛試紙變黑）者 ⇒ 必為 Na₂S（2 H⁺ + S²⁻ → H₂S↑）。\n   • 無氣泡、無反應者 ⇒ 必為 NaCl。',
        '2. 交叉驗證（沉澱反應）：對未反應的 NaCl 水溶液滴加 AgNO₃(aq)，會立即產生白色 AgCl(s) 沉澱，進一步確認 Cl⁻ 存在！'
      ]
    }
  ]
}
