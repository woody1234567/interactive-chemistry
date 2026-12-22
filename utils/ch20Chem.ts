// Pure chemistry utilities & data models for Chapter 20: Electrochemistry
// Relative imports only (no Nuxt ~/ aliases) so Vitest resolves cleanly.

export const FARADAY_C_PER_MOL = 96485 // C / mol e- (= J / (V·mol))
export const GAS_CONSTANT_J = 8.314 // J / (mol·K)
export const STANDARD_TEMP_K = 298.15 // 25 °C in K
export const JOULES_PER_KWH = 3.6e6 // 1 kWh = 3.6 × 10^6 J

// ============================================================================
// 20-1. Oxidation States & Redox Reactions
// ============================================================================

export interface OxidationSpeciesAtom {
  element: string
  formula: string
  side: 'reactant' | 'product'
  oxidationNumber: number
  role?: 'oxidized' | 'reduced' | 'unchanged'
}

export interface RedoxReactionExample {
  id: string
  titleZh: string
  titleEn: string
  contextZh: string
  equation: string
  oxidizedElement: string
  reducedElement: string
  oxidizingAgent: string
  reducingAgent: string
  electronsTransferred: number
  oxidationChange: { from: number; to: number }
  reductionChange: { from: number; to: number }
  atoms: OxidationSpeciesAtom[]
  explanationZh: string
}

export const REDOX_REACTION_EXAMPLES: RedoxReactionExample[] = [
  {
    id: 'zn-acid',
    titleZh: '鋅與強酸反應',
    titleEn: 'Zinc in Hydrochloric Acid',
    contextZh: '將鋅片放入鹽酸中，金屬表面立刻冒出大量氫氣泡並放熱。',
    equation: 'Zn(s) + 2 H⁺(aq) → Zn²⁺(aq) + H₂(g)',
    oxidizedElement: 'Zn',
    reducedElement: 'H',
    oxidizingAgent: 'H⁺(aq)',
    reducingAgent: 'Zn(s)',
    electronsTransferred: 2,
    oxidationChange: { from: 0, to: 2 },
    reductionChange: { from: 1, to: 0 },
    atoms: [
      { element: 'Zn', formula: 'Zn(s)', side: 'reactant', oxidationNumber: 0, role: 'oxidized' },
      { element: 'H', formula: '2 H⁺(aq)', side: 'reactant', oxidationNumber: 1, role: 'reduced' },
      { element: 'Zn', formula: 'Zn²⁺(aq)', side: 'product', oxidationNumber: 2, role: 'oxidized' },
      { element: 'H', formula: 'H₂(g)', side: 'product', oxidationNumber: 0, role: 'reduced' }
    ],
    explanationZh: 'Zn 氧化數從 0 升至 +2（失去 2 個電子，被氧化，是還原劑）；H⁺ 氧化數從 +1 降至 0（每個 H⁺ 得到 1 個電子，被還原，是氧化劑）。'
  },
  {
    id: 'h2-o2',
    titleZh: '氫氣燃燒生成水',
    titleEn: 'Combustion of Hydrogen',
    contextZh: '火箭燃料與氫燃料電池都利用氫與氧的劇烈氧化還原釋放能量。',
    equation: '2 H₂(g) + O₂(g) → 2 H₂O(g)',
    oxidizedElement: 'H',
    reducedElement: 'O',
    oxidizingAgent: 'O₂(g)',
    reducingAgent: 'H₂(g)',
    electronsTransferred: 4,
    oxidationChange: { from: 0, to: 1 },
    reductionChange: { from: 0, to: -2 },
    atoms: [
      { element: 'H', formula: '2 H₂(g)', side: 'reactant', oxidationNumber: 0, role: 'oxidized' },
      { element: 'O', formula: 'O₂(g)', side: 'reactant', oxidationNumber: 0, role: 'reduced' },
      { element: 'H', formula: 'H in H₂O', side: 'product', oxidationNumber: 1, role: 'oxidized' },
      { element: 'O', formula: 'O in H₂O', side: 'product', oxidationNumber: -2, role: 'reduced' }
    ],
    explanationZh: '雖然 H₂O 是共價分子而沒有形成自由離子，但透過氧化數記帳法可知 H 從 0 升至 +1（被氧化）、O 從 0 降至 −2（被還原），總計轉移 4 mol 電子。'
  },
  {
    id: 'nicad-battery',
    titleZh: '鎳鎘電池放電反應',
    titleEn: 'Nickel–Cadmium Battery Discharge',
    contextZh: '傳統可充電鎳鎘電池仰賴鎘金屬與氧化鎳之間的電子轉移供電。',
    equation: 'Cd(s) + NiO₂(s) + 2 H₂O(l) → Cd(OH)₂(s) + Ni(OH)₂(s)',
    oxidizedElement: 'Cd',
    reducedElement: 'Ni',
    oxidizingAgent: 'NiO₂(s)',
    reducingAgent: 'Cd(s)',
    electronsTransferred: 2,
    oxidationChange: { from: 0, to: 2 },
    reductionChange: { from: 4, to: 2 },
    atoms: [
      { element: 'Cd', formula: 'Cd(s)', side: 'reactant', oxidationNumber: 0, role: 'oxidized' },
      { element: 'Ni', formula: 'NiO₂(s)', side: 'reactant', oxidationNumber: 4, role: 'reduced' },
      { element: 'Cd', formula: 'Cd(OH)₂(s)', side: 'product', oxidationNumber: 2, role: 'oxidized' },
      { element: 'Ni', formula: 'Ni(OH)₂(s)', side: 'product', oxidationNumber: 2, role: 'reduced' }
    ],
    explanationZh: 'Cd 從 0 氧化至 +2（失去 2 e⁻，作為還原劑）；NiO₂ 中的 Ni 從 +4 還原至 Ni(OH)₂ 中的 +2（獲得 2 e⁻，NiO₂ 為氧化劑）。O(−2) 與 H(+1) 氧化數均不變。'
  },
  {
    id: 'br-h2o2',
    titleZh: '過氧化氫氧化溴離子',
    titleEn: 'Oxidation of Bromide by H₂O₂',
    contextZh: '酸性水溶液中，過氧化氫（O 為特殊氧化數 −1）能把無色溴離子氧化成紅棕色溴。',
    equation: '2 Br⁻(aq) + H₂O₂(aq) + 2 H⁺(aq) → Br₂(aq) + 2 H₂O(l)',
    oxidizedElement: 'Br',
    reducedElement: 'O',
    oxidizingAgent: 'H₂O₂(aq)',
    reducingAgent: 'Br⁻(aq)',
    electronsTransferred: 2,
    oxidationChange: { from: -1, to: 0 },
    reductionChange: { from: -1, to: -2 },
    atoms: [
      { element: 'Br', formula: '2 Br⁻(aq)', side: 'reactant', oxidationNumber: -1, role: 'oxidized' },
      { element: 'O', formula: 'H₂O₂(aq)', side: 'reactant', oxidationNumber: -1, role: 'reduced' },
      { element: 'Br', formula: 'Br₂(aq)', side: 'product', oxidationNumber: 0, role: 'oxidized' },
      { element: 'O', formula: '2 H₂O(l)', side: 'product', oxidationNumber: -2, role: 'reduced' }
    ],
    explanationZh: 'Br⁻ 從 −1 升至 0（失去電子，是還原劑）；過氧化物 H₂O₂ 中的 O 從 −1 降至 H₂O 中的 −2（獲得電子，是氧化劑）。'
  }
]

export function formatOxidationNumber(val: number): string {
  if (val > 0) return `+${val}`
  if (val < 0) return `−${Math.abs(val)}`
  return '0'
}

export function classifyOxidationChange(
  initial: number,
  final: number
): { process: 'oxidation' | 'reduction' | 'none'; delta: number; labelZh: string } {
  const delta = final - initial
  if (delta > 0) {
    return { process: 'oxidation', delta, labelZh: `氧化（失去 ${delta} e⁻）` }
  }
  if (delta < 0) {
    return { process: 'reduction', delta, labelZh: `還原（得到 ${Math.abs(delta)} e⁻）` }
  }
  return { process: 'none', delta: 0, labelZh: '無氧化還原變化' }
}

// ============================================================================
// 20-2. Balancing Redox Equations (Half-Reaction Method)
// ============================================================================

export interface BalancingStep {
  stepNumber: number
  titleZh: string
  oxidationHalf: string
  reductionHalf: string
  combined?: string
  noteZh: string
}

export interface HalfReactionPreset {
  id: string
  titleZh: string
  medium: 'acidic' | 'basic'
  skeletonEquation: string
  balancedEquation: string
  electronsBalanced: number
  atomSummary: string
  chargeSummary: string
  steps: BalancingStep[]
}

export const HALF_REACTION_PRESETS: HalfReactionPreset[] = [
  {
    id: 'mno4-oxalate',
    titleZh: '過錳酸鉀滴定草酸根（酸性）',
    medium: 'acidic',
    skeletonEquation: 'MnO₄⁻(aq) + C₂O₄²⁻(aq) → Mn²⁺(aq) + CO₂(g)',
    balancedEquation: '16 H⁺(aq) + 2 MnO₄⁻(aq) + 5 C₂O₄²⁻(aq) → 2 Mn²⁺(aq) + 8 H₂O(l) + 10 CO₂(g)',
    electronsBalanced: 10,
    atomSummary: '兩側皆含 16 H、2 Mn、28 O、10 C',
    chargeSummary: '兩側淨電荷皆為 +4',
    steps: [
      {
        stepNumber: 1,
        titleZh: '拆成氧化與還原兩個半反應',
        oxidationHalf: 'C₂O₄²⁻ → CO₂',
        reductionHalf: 'MnO₄⁻ → Mn²⁺',
        noteZh: '將含碳與含錳的物種分別獨立成兩個半反應骨架。'
      },
      {
        stepNumber: 2,
        titleZh: '平衡非 H、O 的原子',
        oxidationHalf: 'C₂O₄²⁻ → 2 CO₂',
        reductionHalf: 'MnO₄⁻ → Mn²⁺',
        noteZh: '草酸根有 2 個 C，因此右邊補係數 2；Mn 兩側各 1 個已平衡。'
      },
      {
        stepNumber: 3,
        titleZh: '加 H₂O 平衡 O、加 H⁺ 平衡 H',
        oxidationHalf: 'C₂O₄²⁻ → 2 CO₂',
        reductionHalf: '8 H⁺ + MnO₄⁻ → Mn²⁺ + 4 H₂O',
        noteZh: 'MnO₄⁻ 左側有 4 個 O，右側補 4 H₂O；再於左側補 8 H⁺ 平衡氫原子。'
      },
      {
        stepNumber: 4,
        titleZh: '加電子 e⁻ 平衡兩側電荷',
        oxidationHalf: 'C₂O₄²⁻ → 2 CO₂ + 2 e⁻',
        reductionHalf: '5 e⁻ + 8 H⁺ + MnO₄⁻ → Mn²⁺ + 4 H₂O',
        noteZh: '氧化半反應失 2 e⁻（C: +3 → +4）；還原半反應得 5 e⁻（Mn: +7 → +2）。'
      },
      {
        stepNumber: 5,
        titleZh: '取電子最小公倍數（10 e⁻）並相加化簡',
        oxidationHalf: '5 C₂O₄²⁻ → 10 CO₂ + 10 e⁻   (×5)',
        reductionHalf: '10 e⁻ + 16 H⁺ + 2 MnO₄⁻ → 2 Mn²⁺ + 8 H₂O   (×2)',
        combined: '16 H⁺(aq) + 2 MnO₄⁻(aq) + 5 C₂O₄²⁻(aq) → 2 Mn²⁺(aq) + 8 H₂O(l) + 10 CO₂(g)',
        noteZh: '兩式相加後 10 e⁻ 消去，檢核原子數與淨電荷（+4）完全守恆。'
      }
    ]
  },
  {
    id: 'cr2o7-cl',
    titleZh: '二鉻酸根氧化氯離子（酸性）',
    medium: 'acidic',
    skeletonEquation: 'Cr₂O₇²⁻(aq) + Cl⁻(aq) → Cr³⁺(aq) + Cl₂(g)',
    balancedEquation: '14 H⁺(aq) + Cr₂O₇²⁻(aq) + 6 Cl⁻(aq) → 2 Cr³⁺(aq) + 7 H₂O(l) + 3 Cl₂(g)',
    electronsBalanced: 6,
    atomSummary: '兩側皆含 14 H、2 Cr、7 O、6 Cl',
    chargeSummary: '兩側淨電荷皆為 +6',
    steps: [
      {
        stepNumber: 1,
        titleZh: '拆成氧化與還原兩個半反應',
        oxidationHalf: 'Cl⁻ → Cl₂',
        reductionHalf: 'Cr₂O₇²⁻ → Cr³⁺',
        noteZh: 'Cl⁻ 氧化為 Cl₂，Cr₂O₇²⁻ 還原為 Cr³⁺。'
      },
      {
        stepNumber: 2,
        titleZh: '平衡非 H、O 的原子',
        oxidationHalf: '2 Cl⁻ → Cl₂',
        reductionHalf: 'Cr₂O₇²⁻ → 2 Cr³⁺',
        noteZh: '左側補 2 Cl⁻ 配平 Cl₂；右側補 2 Cr³⁺ 配平 Cr₂O₇²⁻ 中的 2 個 Cr。'
      },
      {
        stepNumber: 3,
        titleZh: '加 H₂O 平衡 O、加 H⁺ 平衡 H',
        oxidationHalf: '2 Cl⁻ → Cl₂',
        reductionHalf: '14 H⁺ + Cr₂O₇²⁻ → 2 Cr³⁺ + 7 H₂O',
        noteZh: '7 個 O 需在右側補 7 H₂O，左側再補 14 H⁺。'
      },
      {
        stepNumber: 4,
        titleZh: '加電子 e⁻ 平衡兩側電荷',
        oxidationHalf: '2 Cl⁻ → Cl₂ + 2 e⁻',
        reductionHalf: '6 e⁻ + 14 H⁺ + Cr₂O₇²⁻ → 2 Cr³⁺ + 7 H₂O',
        noteZh: '兩個 Cr 由 +6 降至 +3 共得 6 e⁻；兩個 Cl⁻ 由 −1 升至 0 共失 2 e⁻。'
      },
      {
        stepNumber: 5,
        titleZh: '乘倍使電子數相等（6 e⁻）並相加',
        oxidationHalf: '6 Cl⁻ → 3 Cl₂ + 6 e⁻   (×3)',
        reductionHalf: '6 e⁻ + 14 H⁺ + Cr₂O₇²⁻ → 2 Cr³⁺ + 7 H₂O   (×1)',
        combined: '14 H⁺(aq) + Cr₂O₇²⁻(aq) + 6 Cl⁻(aq) → 2 Cr³⁺(aq) + 7 H₂O(l) + 3 Cl₂(g)',
        noteZh: '消去 6 e⁻ 後，兩側淨電荷皆為 +6，原子數全部吻合。'
      }
    ]
  },
  {
    id: 'cn-mno4-basic',
    titleZh: '氰離子與過錳酸根反應（鹼性）',
    medium: 'basic',
    skeletonEquation: 'CN⁻(aq) + MnO₄⁻(aq) → CNO⁻(aq) + MnO₂(s)',
    balancedEquation: '3 CN⁻(aq) + H₂O(l) + 2 MnO₄⁻(aq) → 3 CNO⁻(aq) + 2 MnO₂(s) + 2 OH⁻(aq)',
    electronsBalanced: 6,
    atomSummary: '兩側皆含 3 C、3 N、2 H、9 O、2 Mn',
    chargeSummary: '兩側淨電荷皆為 −5',
    steps: [
      {
        stepNumber: 1,
        titleZh: '先按酸性條件平衡各半反應',
        oxidationHalf: 'CN⁻ + H₂O → CNO⁻ + 2 H⁺ + 2 e⁻',
        reductionHalf: '3 e⁻ + 4 H⁺ + MnO₄⁻ → MnO₂ + 2 H₂O',
        noteZh: '鹼性溶液最不容易出錯的策略：先當成酸性溶液配平 O、H 與電子。'
      },
      {
        stepNumber: 2,
        titleZh: '兩側同加等量 OH⁻ 中和所有 H⁺',
        oxidationHalf: 'CN⁻ + H₂O + 2 OH⁻ → CNO⁻ + 2 H₂O + 2 e⁻',
        reductionHalf: '3 e⁻ + 4 H₂O + MnO₄⁻ → MnO₂ + 2 H₂O + 4 OH⁻',
        noteZh: '將同側的 H⁺ + OH⁻ 合併為 H₂O，另一側則保留 OH⁻。'
      },
      {
        stepNumber: 3,
        titleZh: '消去各半反應兩側多餘的 H₂O',
        oxidationHalf: 'CN⁻ + 2 OH⁻ → CNO⁻ + H₂O + 2 e⁻',
        reductionHalf: '3 e⁻ + 2 H₂O + MnO₄⁻ → MnO₂ + 4 OH⁻',
        noteZh: '化簡水分子後，即可直接檢核每個鹼性半反應的原子與電荷平衡。'
      },
      {
        stepNumber: 4,
        titleZh: '乘倍使電子數相等（6 e⁻）',
        oxidationHalf: '3 CN⁻ + 6 OH⁻ → 3 CNO⁻ + 3 H₂O + 6 e⁻   (×3)',
        reductionHalf: '6 e⁻ + 4 H₂O + 2 MnO₄⁻ → 2 MnO₂ + 8 OH⁻   (×2)',
        noteZh: '氧化式乘 3、還原式乘 2，使轉移電子數同為 6 e⁻。'
      },
      {
        stepNumber: 5,
        titleZh: '相加並消去重複的 H₂O 與 OH⁻',
        oxidationHalf: '消去 6 e⁻、3 H₂O、6 OH⁻',
        reductionHalf: '保留左側 1 H₂O 與右側 2 OH⁻',
        combined: '3 CN⁻(aq) + H₂O(l) + 2 MnO₄⁻(aq) → 3 CNO⁻(aq) + 2 MnO₂(s) + 2 OH⁻(aq)',
        noteZh: '最終方程式不含 H⁺，兩側淨電荷皆為 −5，完美符合鹼性環境。'
      }
    ]
  }
]

// ============================================================================
// 20-3. Voltaic Cells
// ============================================================================

export interface VoltaicCellPreset {
  id: string
  nameZh: string
  nameEn: string
  anodeMaterial: string
  cathodeMaterial: string
  anodeSolution: string
  cathodeSolution: string
  anodeHalfReaction: string
  cathodeHalfReaction: string
  overallReaction: string
  cellNotation: string
  standardE0: number
  electrons: number
  anodeMassTrend: 'decreases' | 'unchanged'
  cathodeMassTrend: 'increases' | 'unchanged'
  anodeColorHex: string
  cathodeColorHex: string
  noteZh: string
}

export const VOLTAIC_CELL_PRESETS: VoltaicCellPreset[] = [
  {
    id: 'zn-cu',
    nameZh: '鋅–銅伏打電池（丹尼爾電池）',
    nameEn: 'Zn–Cu Daniell Cell',
    anodeMaterial: 'Zn(s)',
    cathodeMaterial: 'Cu(s)',
    anodeSolution: '1.0 M ZnSO₄(aq)',
    cathodeSolution: '1.0 M CuSO₄(aq)',
    anodeHalfReaction: 'Zn(s) → Zn²⁺(aq) + 2 e⁻',
    cathodeHalfReaction: 'Cu²⁺(aq) + 2 e⁻ → Cu(s)',
    overallReaction: 'Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)',
    cellNotation: 'Zn(s) | Zn²⁺(1 M) || Cu²⁺(1 M) | Cu(s)',
    standardE0: 1.10,
    electrons: 2,
    anodeMassTrend: 'decreases',
    cathodeMassTrend: 'increases',
    anodeColorHex: '#e2e8f0',
    cathodeColorHex: '#38bdf8',
    noteZh: '鋅極溶解變輕，銅極表面析出紅棕色銅而變重，藍色 Cu²⁺ 溶液逐漸變淡。'
  },
  {
    id: 'ni-cu',
    nameZh: '鎳–銅伏打電池',
    nameEn: 'Ni–Cu Voltaic Cell',
    anodeMaterial: 'Ni(s)',
    cathodeMaterial: 'Cu(s)',
    anodeSolution: '1.0 M Ni(NO₃)₂(aq)',
    cathodeSolution: '1.0 M Cu(NO₃)₂(aq)',
    anodeHalfReaction: 'Ni(s) → Ni²⁺(aq) + 2 e⁻',
    cathodeHalfReaction: 'Cu²⁺(aq) + 2 e⁻ → Cu(s)',
    overallReaction: 'Ni(s) + Cu²⁺(aq) → Ni²⁺(aq) + Cu(s)',
    cellNotation: 'Ni(s) | Ni²⁺(1 M) || Cu²⁺(1 M) | Cu(s)',
    standardE0: 0.62,
    electrons: 2,
    anodeMassTrend: 'decreases',
    cathodeMassTrend: 'increases',
    anodeColorHex: '#bbf7d0',
    cathodeColorHex: '#38bdf8',
    noteZh: 'Ni 較 Cu 活潑（E°red = −0.28 V < +0.34 V），故 Ni 為負極（陽極）失電子。'
  },
  {
    id: 'al-fe',
    nameZh: '鋁–鐵伏打電池',
    nameEn: 'Al–Fe Voltaic Cell',
    anodeMaterial: 'Al(s)',
    cathodeMaterial: 'Fe(s)',
    anodeSolution: '1.0 M Al₂(SO₄)₃(aq)',
    cathodeSolution: '1.0 M FeSO₄(aq)',
    anodeHalfReaction: '2 Al(s) → 2 Al³⁺(aq) + 6 e⁻',
    cathodeHalfReaction: '3 Fe²⁺(aq) + 6 e⁻ → 3 Fe(s)',
    overallReaction: '2 Al(s) + 3 Fe²⁺(aq) → 2 Al³⁺(aq) + 3 Fe(s)',
    cellNotation: 'Al(s) | Al³⁺(1 M) || Fe²⁺(1 M) | Fe(s)',
    standardE0: 1.22,
    electrons: 6,
    anodeMassTrend: 'decreases',
    cathodeMassTrend: 'increases',
    anodeColorHex: '#f1f5f9',
    cathodeColorHex: '#d9f99d',
    noteZh: '每氧化 2 mol Al 會釋出 6 mol 電子，並於陰極還原析出 3 mol Fe。'
  },
  {
    id: 'i-cr2o7',
    nameZh: '惰性白金電極電池（I⁻ / Cr₂O₇²⁻）',
    nameEn: 'Inert Pt Electrode Cell',
    anodeMaterial: 'Pt(s) 惰性電極',
    cathodeMaterial: 'Pt(s) 惰性電極',
    anodeSolution: 'KI(aq)',
    cathodeSolution: 'K₂Cr₂O₇ + H₂SO₄(aq)',
    anodeHalfReaction: '6 I⁻(aq) → 3 I₂(s) + 6 e⁻',
    cathodeHalfReaction: 'Cr₂O₇²⁻(aq) + 14 H⁺(aq) + 6 e⁻ → 2 Cr³⁺(aq) + 7 H₂O(l)',
    overallReaction: 'Cr₂O₇²⁻(aq) + 14 H⁺(aq) + 6 I⁻(aq) → 2 Cr³⁺(aq) + 3 I₂(s) + 7 H₂O(l)',
    cellNotation: 'Pt(s) | I⁻(aq), I₂(s) || Cr₂O₇²⁻(aq), H⁺(aq), Cr³⁺(aq) | Pt(s)',
    standardE0: 0.79,
    electrons: 6,
    anodeMassTrend: 'unchanged',
    cathodeMassTrend: 'unchanged',
    anodeColorHex: '#fef08a',
    cathodeColorHex: '#fdba74',
    noteZh: '反應物與產物皆無金屬單質，因此使用惰性白金（Pt）電極僅作為電子傳導界面，本身質量不增減。'
  }
]

// ============================================================================
// 20-4. Standard Reduction Potentials
// ============================================================================

export interface StandardReductionHalfCell {
  id: string
  label: string
  oxidizedForm: string
  reducedForm: string
  halfReaction: string
  e0Red: number // Volts
  electrons: number
}

export const STANDARD_REDUCTION_POTENTIALS: StandardReductionHalfCell[] = [
  { id: 'f2', label: 'F₂ / F⁻', oxidizedForm: 'F₂(g)', reducedForm: 'F⁻(aq)', halfReaction: 'F₂(g) + 2 e⁻ → 2 F⁻(aq)', e0Red: 2.87, electrons: 2 },
  { id: 'mno4-acid', label: 'MnO₄⁻ / Mn²⁺', oxidizedForm: 'MnO₄⁻(aq)', reducedForm: 'Mn²⁺(aq)', halfReaction: 'MnO₄⁻(aq) + 8 H⁺ + 5 e⁻ → Mn²⁺(aq) + 4 H₂O', e0Red: 1.51, electrons: 5 },
  { id: 'cl2', label: 'Cl₂ / Cl⁻', oxidizedForm: 'Cl₂(g)', reducedForm: 'Cl⁻(aq)', halfReaction: 'Cl₂(g) + 2 e⁻ → 2 Cl⁻(aq)', e0Red: 1.36, electrons: 2 },
  { id: 'cr2o7', label: 'Cr₂O₇²⁻ / Cr³⁺', oxidizedForm: 'Cr₂O₇²⁻(aq)', reducedForm: 'Cr³⁺(aq)', halfReaction: 'Cr₂O₇²⁻(aq) + 14 H⁺ + 6 e⁻ → 2 Cr³⁺(aq) + 7 H₂O', e0Red: 1.33, electrons: 6 },
  { id: 'o2-acid', label: 'O₂ / H₂O (酸)', oxidizedForm: 'O₂(g)', reducedForm: 'H₂O(l)', halfReaction: 'O₂(g) + 4 H⁺ + 4 e⁻ → 2 H₂O(l)', e0Red: 1.23, electrons: 4 },
  { id: 'br2', label: 'Br₂ / Br⁻', oxidizedForm: 'Br₂(l)', reducedForm: 'Br⁻(aq)', halfReaction: 'Br₂(l) + 2 e⁻ → 2 Br⁻(aq)', e0Red: 1.06, electrons: 2 },
  { id: 'ag', label: 'Ag⁺ / Ag', oxidizedForm: 'Ag⁺(aq)', reducedForm: 'Ag(s)', halfReaction: 'Ag⁺(aq) + e⁻ → Ag(s)', e0Red: 0.80, electrons: 1 },
  { id: 'fe3-fe2', label: 'Fe³⁺ / Fe²⁺', oxidizedForm: 'Fe³⁺(aq)', reducedForm: 'Fe²⁺(aq)', halfReaction: 'Fe³⁺(aq) + e⁻ → Fe²⁺(aq)', e0Red: 0.77, electrons: 1 },
  { id: 'i2', label: 'I₂ / I⁻', oxidizedForm: 'I₂(s)', reducedForm: 'I⁻(aq)', halfReaction: 'I₂(s) + 2 e⁻ → 2 I⁻(aq)', e0Red: 0.54, electrons: 2 },
  { id: 'cu', label: 'Cu²⁺ / Cu', oxidizedForm: 'Cu²⁺(aq)', reducedForm: 'Cu(s)', halfReaction: 'Cu²⁺(aq) + 2 e⁻ → Cu(s)', e0Red: 0.34, electrons: 2 },
  { id: 'she', label: 'H⁺ / H₂ (SHE)', oxidizedForm: 'H⁺(aq)', reducedForm: 'H₂(g)', halfReaction: '2 H⁺(aq) + 2 e⁻ → H₂(g)', e0Red: 0.00, electrons: 2 },
  { id: 'sn', label: 'Sn²⁺ / Sn', oxidizedForm: 'Sn²⁺(aq)', reducedForm: 'Sn(s)', halfReaction: 'Sn²⁺(aq) + 2 e⁻ → Sn(s)', e0Red: -0.14, electrons: 2 },
  { id: 'ni', label: 'Ni²⁺ / Ni', oxidizedForm: 'Ni²⁺(aq)', reducedForm: 'Ni(s)', halfReaction: 'Ni²⁺(aq) + 2 e⁻ → Ni(s)', e0Red: -0.28, electrons: 2 },
  { id: 'cd', label: 'Cd²⁺ / Cd', oxidizedForm: 'Cd²⁺(aq)', reducedForm: 'Cd(s)', halfReaction: 'Cd²⁺(aq) + 2 e⁻ → Cd(s)', e0Red: -0.40, electrons: 2 },
  { id: 'fe', label: 'Fe²⁺ / Fe', oxidizedForm: 'Fe²⁺(aq)', reducedForm: 'Fe(s)', halfReaction: 'Fe²⁺(aq) + 2 e⁻ → Fe(s)', e0Red: -0.44, electrons: 2 },
  { id: 'zn', label: 'Zn²⁺ / Zn', oxidizedForm: 'Zn²⁺(aq)', reducedForm: 'Zn(s)', halfReaction: 'Zn²⁺(aq) + 2 e⁻ → Zn(s)', e0Red: -0.76, electrons: 2 },
  { id: 'al', label: 'Al³⁺ / Al', oxidizedForm: 'Al³⁺(aq)', reducedForm: 'Al(s)', halfReaction: 'Al³⁺(aq) + 3 e⁻ → Al(s)', e0Red: -1.66, electrons: 3 },
  { id: 'mg', label: 'Mg²⁺ / Mg', oxidizedForm: 'Mg²⁺(aq)', reducedForm: 'Mg(s)', halfReaction: 'Mg²⁺(aq) + 2 e⁻ → Mg(s)', e0Red: -2.37, electrons: 2 },
  { id: 'li', label: 'Li⁺ / Li', oxidizedForm: 'Li⁺(aq)', reducedForm: 'Li(s)', halfReaction: 'Li⁺(aq) + e⁻ → Li(s)', e0Red: -3.05, electrons: 1 }
]

export function calculateStandardCellPotential(cathodeE0: number, anodeE0: number): number {
  return Number((cathodeE0 - anodeE0).toFixed(4))
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a)
  let y = Math.abs(b)
  while (y !== 0) {
    const t = y
    y = x % y
    x = t
  }
  return x || 1
}

export function lcm(a: number, b: number): number {
  return Math.abs(a * b) / gcd(a, b)
}

export function buildSpontaneousCell(
  halfA: StandardReductionHalfCell,
  halfB: StandardReductionHalfCell
): {
  cathode: StandardReductionHalfCell
  anode: StandardReductionHalfCell
  e0Cell: number
  electronsTransferred: number
  sameHalfCell: boolean
} {
  if (halfA.e0Red === halfB.e0Red) {
    return {
      cathode: halfA,
      anode: halfB,
      e0Cell: 0,
      electronsTransferred: lcm(halfA.electrons, halfB.electrons),
      sameHalfCell: true
    }
  }
  const cathode = halfA.e0Red > halfB.e0Red ? halfA : halfB
  const anode = halfA.e0Red > halfB.e0Red ? halfB : halfA
  return {
    cathode,
    anode,
    e0Cell: calculateStandardCellPotential(cathode.e0Red, anode.e0Red),
    electronsTransferred: lcm(cathode.electrons, anode.electrons),
    sameHalfCell: false
  }
}

export function potentialToSvgY(
  e0: number,
  minE = -3.2,
  maxE = 3.0,
  topY = 24,
  bottomY = 256
): number {
  const clamped = Math.max(minE, Math.min(maxE, e0))
  // Higher (more positive) E0 at bottom or top? In Table 20.1 / Fig 20.11, more positive is at top.
  const ratio = (maxE - clamped) / (maxE - minE)
  return Number((topY + ratio * (bottomY - topY)).toFixed(2))
}

// ============================================================================
// 20-5. Free Energy, Equilibrium Constant & Electrical Work
// ============================================================================

export function calculateDeltaGFromE(n: number, eCellV: number): number {
  // Returns ΔG in J/mol
  return -n * FARADAY_C_PER_MOL * eCellV
}

export function calculateDeltaGkJFromE(n: number, eCellV: number): number {
  return calculateDeltaGFromE(n, eCellV) / 1000
}

export function calculateLog10KFromE0(
  n: number,
  e0V: number,
  tempK = STANDARD_TEMP_K
): number {
  // E° = (RT / nF) ln K => log10 K = (n * F * E°) / (R * T * ln(10))
  return (n * FARADAY_C_PER_MOL * e0V) / (GAS_CONSTANT_J * tempK * Math.LN10)
}

export function calculateKFromE0(
  n: number,
  e0V: number,
  tempK = STANDARD_TEMP_K
): number {
  const log10K = calculateLog10KFromE0(n, e0V, tempK)
  return Math.pow(10, log10K)
}

export function calculateE0FromK(
  n: number,
  kVal: number,
  tempK = STANDARD_TEMP_K
): number {
  if (kVal <= 0 || n <= 0) return 0
  return ((GAS_CONSTANT_J * tempK) / (n * FARADAY_C_PER_MOL)) * Math.log(kVal)
}

export function calculateMaxElectricalWork(
  molesReaction: number,
  nPerMolReaction: number,
  eCellV: number
): { workJoules: number; workKj: number; workKwh: number } {
  const workJoules = -molesReaction * nPerMolReaction * FARADAY_C_PER_MOL * eCellV
  return {
    workJoules,
    workKj: workJoules / 1000,
    workKwh: Math.abs(workJoules) / JOULES_PER_KWH
  }
}

export function scaleRedoxThermodynamics(
  e0V: number,
  baseN: number,
  factor: number,
  tempK = STANDARD_TEMP_K
): {
  e0V: number
  n: number
  deltaGkJ: number
  log10K: number
} {
  const scaledN = baseN * factor
  return {
    e0V, // intensive: unchanged
    n: scaledN,
    deltaGkJ: calculateDeltaGkJFromE(scaledN, e0V),
    log10K: calculateLog10KFromE0(scaledN, e0V, tempK)
  }
}

export function formatScientificFromLog10(log10Val: number): string {
  if (!Number.isFinite(log10Val)) return '—'
  if (Math.abs(log10Val) < 3) {
    const val = Math.pow(10, log10Val)
    return val >= 10 ? val.toFixed(1) : val.toPrecision(3)
  }
  const exp = Math.floor(log10Val)
  const mantissa = Math.pow(10, log10Val - exp)
  return `${mantissa.toFixed(2)} × 10^${exp}`
}

// ============================================================================
// 20-6. Nernst Equation & Concentration Cells
// ============================================================================

export function calculateNernstE(
  e0V: number,
  n: number,
  qVal: number,
  tempK = STANDARD_TEMP_K
): number {
  if (n <= 0 || qVal <= 0) return e0V
  return e0V - ((GAS_CONSTANT_J * tempK) / (n * FARADAY_C_PER_MOL)) * Math.log(qVal)
}

export function calculateNernstSlope298(n: number, tempK = STANDARD_TEMP_K): number {
  // 2.303 RT / (nF)
  return (Math.LN10 * GAS_CONSTANT_J * tempK) / (n * FARADAY_C_PER_MOL)
}

export interface NernstCurvePoint {
  logQ: number
  eCell: number
  svgX: number
  svgY: number
}

export function generateNernstCurvePoints(
  e0V: number,
  n: number,
  logQMin = -6,
  logQMax = 6,
  steps = 24,
  tempK = STANDARD_TEMP_K,
  xLeft = 50,
  xRight = 340,
  yTop = 24,
  yBottom = 200,
  eMin = -0.2,
  eMax = 1.6
): NernstCurvePoint[] {
  const slope = calculateNernstSlope298(n, tempK)
  const pts: NernstCurvePoint[] = []
  for (let i = 0; i <= steps; i++) {
    const logQ = logQMin + ((logQMax - logQMin) * i) / steps
    const eCell = e0V - slope * logQ
    const svgX = xLeft + ((logQ - logQMin) / (logQMax - logQMin)) * (xRight - xLeft)
    const clampedE = Math.max(eMin, Math.min(eMax, eCell))
    const svgY = yTop + ((eMax - clampedE) / (eMax - eMin)) * (yBottom - yTop)
    pts.push({
      logQ: Number(logQ.toFixed(2)),
      eCell: Number(eCell.toFixed(4)),
      svgX: Number(svgX.toFixed(2)),
      svgY: Number(svgY.toFixed(2))
    })
  }
  return pts
}

export function calculateConcentrationCellE(
  n: number,
  cLeft: number,
  cRight: number,
  tempK = STANDARD_TEMP_K
): {
  eCellV: number
  anodeSide: 'left' | 'right' | 'equilibrium'
  cathodeSide: 'left' | 'right' | 'equilibrium'
  qRatio: number
} {
  if (Math.abs(cLeft - cRight) < 1e-12 || cLeft <= 0 || cRight <= 0) {
    return {
      eCellV: 0,
      anodeSide: 'equilibrium',
      cathodeSide: 'equilibrium',
      qRatio: 1
    }
  }
  const dilute = Math.min(cLeft, cRight)
  const conc = Math.max(cLeft, cRight)
  const qRatio = dilute / conc
  const eCellV = calculateNernstE(0, n, qRatio, tempK)
  const anodeSide = cLeft < cRight ? 'left' : 'right'
  const cathodeSide = cLeft < cRight ? 'right' : 'left'
  return {
    eCellV,
    anodeSide,
    cathodeSide,
    qRatio
  }
}

export function calculateMembranePotentialMv(
  cInsideMm: number,
  cOutsideMm: number,
  tempC = 37,
  z = 1
): number {
  // E = -(RT / zF) ln([ion]in / [ion]out) in mV (moving ion from ECF to ICF)
  if (cInsideMm <= 0 || cOutsideMm <= 0 || z <= 0) return 0
  const tempK = tempC + 273.15
  const eVolts = -((GAS_CONSTANT_J * tempK) / (z * FARADAY_C_PER_MOL)) * Math.log(cInsideMm / cOutsideMm)
  return eVolts * 1000
}

export function calculatePhFromZnH2Cell(
  measuredEV: number,
  concZn2: number,
  pH2Bar = 1.0,
  tempK = STANDARD_TEMP_K
): { pH: number; concHPlus: number; qVal: number } {
  // Zn(s) + 2 H+(aq) -> Zn2+(aq) + H2(g), E° = +0.76 V, n = 2
  const e0 = 0.76
  const slope = calculateNernstSlope298(2, tempK)
  const logQ = (e0 - measuredEV) / slope
  const qVal = Math.pow(10, logQ)
  // Q = ([Zn2+] * P_H2) / [H+]^2
  const hPlusSq = (concZn2 * pH2Bar) / qVal
  const concHPlus = Math.sqrt(Math.max(hPlusSq, 1e-30))
  const pH = -Math.log10(concHPlus)
  return { pH, concHPlus, qVal }
}

// ============================================================================
// 20-7. Batteries & Fuel Cells
// ============================================================================

export interface BatterySystemSpec {
  id: string
  nameZh: string
  nameEn: string
  category: 'primary' | 'secondary' | 'fuel-cell'
  categoryZh: string
  cellVoltageV: number
  typicalCellsInSeries: number
  specificEnergyWhKg: number
  volumetricEnergyWhL: number
  anodeEq: string
  cathodeEq: string
  overallEq: string
  electrolyteZh: string
  highlightsZh: string
  limitationsZh: string
  colorHex: string
}

export const BATTERY_SYSTEMS: BatterySystemSpec[] = [
  {
    id: 'alkaline',
    nameZh: '鹼性電池',
    nameEn: 'Alkaline Dry Cell',
    category: 'primary',
    categoryZh: '一次電池（不可充電）',
    cellVoltageV: 1.5,
    typicalCellsInSeries: 2,
    specificEnergyWhKg: 110,
    volumetricEnergyWhL: 280,
    anodeEq: 'Zn(s) + 2 OH⁻(aq) → Zn(OH)₂(s) + 2 e⁻',
    cathodeEq: '2 MnO₂(s) + 2 H₂O(l) + 2 e⁻ → 2 MnO(OH)(s) + 2 OH⁻(aq)',
    overallEq: 'Zn(s) + 2 MnO₂(s) + 2 H₂O(l) → Zn(OH)₂(s) + 2 MnO(OH)(s)',
    electrolyteZh: '濃 KOH 凝膠（鹼性電解質）',
    highlightsZh: '保存壽命長、價格低廉、輸出電壓平穩，廣泛用於手電筒與遙控器。',
    limitationsZh: '屬於一次電池，放電完畢後不可充電，須回收處理。',
    colorHex: '#0d9488'
  },
  {
    id: 'lead-acid',
    nameZh: '鉛蓄電池',
    nameEn: 'Lead–Acid Battery',
    category: 'secondary',
    categoryZh: '二次電池（可充電）',
    cellVoltageV: 2.05,
    typicalCellsInSeries: 6,
    specificEnergyWhKg: 40,
    volumetricEnergyWhL: 80,
    anodeEq: 'Pb(s) + HSO₄⁻(aq) → PbSO₄(s) + H⁺(aq) + 2 e⁻',
    cathodeEq: 'PbO₂(s) + HSO₄⁻(aq) + 3 H⁺(aq) + 2 e⁻ → PbSO₄(s) + 2 H₂O(l)',
    overallEq: 'Pb(s) + PbO₂(s) + 2 HSO₄⁻(aq) + 2 H⁺(aq) ⇌ 2 PbSO₄(s) + 2 H₂O(l)',
    electrolyteZh: '稀硫酸 H₂SO₄(aq)',
    highlightsZh: '瞬間輸出大電流啟動汽車引擎；固體 PbSO₄ 附著電極使充放電高度可逆且放電電壓穩定。',
    limitationsZh: '鉛密度高導致質量與體積能量密度皆偏低，且含重金屬鉛需嚴格回收。',
    colorHex: '#64748b'
  },
  {
    id: 'nicad',
    nameZh: '鎳鎘電池（NiCad）',
    nameEn: 'Nickel–Cadmium Battery',
    category: 'secondary',
    categoryZh: '二次電池（可充電）',
    cellVoltageV: 1.30,
    typicalCellsInSeries: 3,
    specificEnergyWhKg: 60,
    volumetricEnergyWhL: 140,
    anodeEq: 'Cd(s) + 2 OH⁻(aq) → Cd(OH)₂(s) + 2 e⁻',
    cathodeEq: '2 NiO(OH)(s) + 2 H₂O(l) + 2 e⁻ → 2 Ni(OH)₂(s) + 2 OH⁻(aq)',
    overallEq: 'Cd(s) + 2 NiO(OH)(s) + 2 H₂O(l) ⇌ Cd(OH)₂(s) + 2 Ni(OH)₂(s)',
    electrolyteZh: 'KOH 鹼性電解液',
    highlightsZh: '耐高倍率放電、循環壽命佳。',
    limitationsZh: '鎘（Cd）具高毒性且密度高，已逐步被鎳氫與鋰離子電池取代。',
    colorHex: '#10b981'
  },
  {
    id: 'nimh',
    nameZh: '鎳氫電池（NiMH）',
    nameEn: 'Nickel–Metal Hydride Battery',
    category: 'secondary',
    categoryZh: '二次電池（可充電）',
    cellVoltageV: 1.30,
    typicalCellsInSeries: 4,
    specificEnergyWhKg: 105,
    volumetricEnergyWhL: 210,
    anodeEq: 'MH(s) + OH⁻(aq) → M(s) + H₂O(l) + e⁻',
    cathodeEq: 'NiO(OH)(s) + H₂O(l) + e⁻ → Ni(OH)₂(s) + OH⁻(aq)',
    overallEq: 'MH(s) + NiO(OH)(s) ⇌ M(s) + Ni(OH)₂(s)',
    electrolyteZh: 'KOH 鹼性電解液（陽極為儲氫合金 AM₅）',
    highlightsZh: '不含劇毒鎘、能量密度約為鉛蓄電池 3 倍，曾廣泛應用於油電混合車。',
    limitationsZh: '單顆電壓（1.3 V）與能量密度仍不及鋰離子電池。',
    colorHex: '#f59e0b'
  },
  {
    id: 'li-ion',
    nameZh: '鋰離子電池（Li-ion）',
    nameEn: 'Lithium-Ion Battery',
    category: 'secondary',
    categoryZh: '二次電池（可充電）',
    cellVoltageV: 3.70,
    typicalCellsInSeries: 1,
    specificEnergyWhKg: 185,
    volumetricEnergyWhL: 310,
    anodeEq: 'LiₓC₆(s) → x Li⁺ + 6 C(石墨) + x e⁻',
    cathodeEq: 'Li₁₋ₓCoO₂(s) + x Li⁺ + x e⁻ → LiCoO₂(s)',
    overallEq: 'LiₓC₆ + Li₁₋ₓCoO₂ ⇌ 6 C + LiCoO₂（電動車常改用更安全的 LiMn₂O₄）',
    electrolyteZh: '非水有機溶劑含鋰鹽（傳導 Li⁺）',
    highlightsZh: '鋰極輕且 E°red = −3.05 V 極負，單胞電壓達 3.7 V，質量與體積能量密度居商用電池之冠。',
    limitationsZh: '過充或過熱可能引發熱失控；電動車常以尖晶石 LiMn₂O₄ 取代 LiCoO₂ 換取高安全性與低成本（容量約為 2/3）。',
    colorHex: '#6366f1'
  },
  {
    id: 'h2-pem',
    nameZh: '氫氣 PEM 燃料電池',
    nameEn: 'Hydrogen–PEM Fuel Cell',
    category: 'fuel-cell',
    categoryZh: '燃料電池（持續供料）',
    cellVoltageV: 1.00,
    typicalCellsInSeries: 100,
    specificEnergyWhKg: 230,
    volumetricEnergyWhL: 160,
    anodeEq: '2 H₂(g) → 4 H⁺ + 4 e⁻',
    cathodeEq: 'O₂(g) + 4 H⁺ + 4 e⁻ → 2 H₂O(l)',
    overallEq: '2 H₂(g) + O₂(g) → 2 H₂O(l)',
    electrolyteZh: '質子交換膜（PEM，僅允許 H⁺ 通過，約 80 °C 並以 Pt 催化）',
    highlightsZh: '轉換效率可達內燃機 2 倍以上，且副產物僅有純水；只要持續供應 H₂ 與空氣即可發電。',
    limitationsZh: '非封閉式儲能裝置，需仰賴昂貴白金（Pt）催化劑與氫氣儲運基礎設施。',
    colorHex: '#0ea5e9'
  }
]

export function calculateSeriesPackVoltage(cellVoltageV: number, cellCount: number): number {
  return Number((cellVoltageV * Math.max(1, Math.round(cellCount))).toFixed(2))
}

export function energyDensityToSvgPoint(
  specWhKg: number,
  volWhL: number,
  xLeft = 52,
  xRight = 336,
  yTop = 24,
  yBottom = 200
): { x: number; y: number } {
  const x = xLeft + (Math.min(250, Math.max(0, specWhKg)) / 250) * (xRight - xLeft)
  const y = yBottom - (Math.min(400, Math.max(0, volWhL)) / 400) * (yBottom - yTop)
  return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) }
}

// ============================================================================
// 20-8. Corrosion & Cathodic Protection
// ============================================================================

export interface CorrosionProtectionCase {
  id: string
  nameZh: string
  metalSymbol: string | null
  e0RedMetal: number | null // null for barrier/pure iron
  scratched: boolean
  protectsIron: boolean
  mechanismZh: string
  anodeEq: string
  cathodeEq: string
}

export const CORROSION_PROTECTION_CASES: CorrosionProtectionCase[] = [
  {
    id: 'bare-fe',
    nameZh: '裸露純鐵（無保護）',
    metalSymbol: 'Fe',
    e0RedMetal: -0.44,
    scratched: false,
    protectsIron: false,
    mechanismZh: '水滴中央氧氣較少成為陽極（Fe 氧化為 Fe²⁺），水滴邊緣氧氣充足成為陰極（O₂ 還原），Fe²⁺ 隨後氧化為紅棕色鐵鏽 Fe₂O₃·xH₂O。',
    anodeEq: 'Fe(s) → Fe²⁺(aq) + 2 e⁻   (E°red = −0.44 V)',
    cathodeEq: 'O₂(g) + 4 H⁺(aq) + 4 e⁻ → 2 H₂O(l)   (E°red = +1.23 V)'
  },
  {
    id: 'galvanized-zn',
    nameZh: '鍍鋅鐵（刮傷仍受陰極保護）',
    metalSymbol: 'Zn',
    e0RedMetal: -0.76,
    scratched: true,
    protectsIron: true,
    mechanismZh: '鋅的 E°red (−0.76 V) 比鐵 (−0.44 V) 更負，即使表面刮傷露出鐵，鋅仍優先被氧化充當犧牲陽極，強迫鐵成為陰極而不生鏽。',
    anodeEq: 'Zn(s) → Zn²⁺(aq) + 2 e⁻   (E°red = −0.76 V，犧牲陽極)',
    cathodeEq: 'O₂(g) + 4 H⁺(aq) + 4 e⁻ → 2 H₂O(l)（在鐵表面進行）'
  },
  {
    id: 'tin-plated',
    nameZh: '鍍錫馬口鐵（刮傷反而加速生鏽）',
    metalSymbol: 'Sn',
    e0RedMetal: -0.14,
    scratched: true,
    protectsIron: false,
    mechanismZh: '錫的 E°red (−0.14 V) 比鐵 (−0.44 V) 更正！塗層完整時能隔絕空氣，但一旦刮傷露出底層鐵，鐵會變成陽極而被錫加速腐蝕。',
    anodeEq: 'Fe(s) → Fe²⁺(aq) + 2 e⁻   (E°red = −0.44 V，鐵被迫當陽極)',
    cathodeEq: 'O₂(g) + 4 H⁺(aq) + 4 e⁻ → 2 H₂O(l)（在錫表面加速進行）'
  },
  {
    id: 'sacrificial-mg',
    nameZh: '埋地鐵管＋鎂犧牲陽極',
    metalSymbol: 'Mg',
    e0RedMetal: -2.37,
    scratched: false,
    protectsIron: true,
    mechanismZh: '將極活潑的鎂塊（E°red = −2.37 V）以導線連接地下鐵管，潮濕土壤作為電解質，電子由鎂流向鐵管，使整條鐵管成為陰極免受腐蝕。',
    anodeEq: 'Mg(s) → Mg²⁺(aq) + 2 e⁻   (E°red = −2.37 V，犧牲陽極)',
    cathodeEq: 'O₂(g) + 4 H⁺(aq) + 4 e⁻ → 2 H₂O(l)（在鐵管陰極進行）'
  },
  {
    id: 'cu-contact',
    nameZh: '鐵與銅直接接觸（無絕緣墊片）',
    metalSymbol: 'Cu',
    e0RedMetal: 0.34,
    scratched: false,
    protectsIron: false,
    mechanismZh: '銅的 E°red (+0.34 V) 遠高於鐵 (−0.44 V)，直接接觸會構成強烈的伽凡尼腐蝕電池使鐵骨架急速鏽蝕（自由女神像翻修時正是加裝鐵氟龍絕緣墊片解決）。',
    anodeEq: 'Fe(s) → Fe²⁺(aq) + 2 e⁻   (急速氧化)',
    cathodeEq: 'O₂(g) + 4 H⁺(aq) + 4 e⁻ → 2 H₂O(l)（在銅表面進行）'
  }
]

export function evaluateIronCorrosion(
  pH: number,
  salinity: 'low' | 'medium' | 'high',
  protectionId: string
): {
  o2EffectivePotentialV: number
  drivingVoltageV: number
  ironProtected: boolean
  corrosionIndex: number // 0..100
  statusZh: string
} {
  // O2 + 4H+ + 4e- -> 2H2O, E = 1.23 - 0.0592 * pH (at P_O2 = 1 bar, 25 °C)
  const o2EffectivePotentialV = Number((1.23 - 0.0592 * pH).toFixed(3))
  const e0Fe = -0.44
  const found = CORROSION_PROTECTION_CASES.find((c) => c.id === protectionId) ?? CORROSION_PROTECTION_CASES[0]!

  if (found.protectsIron) {
    return {
      o2EffectivePotentialV,
      drivingVoltageV: Number((o2EffectivePotentialV - (found.e0RedMetal ?? e0Fe)).toFixed(2)),
      ironProtected: true,
      corrosionIndex: 0,
      statusZh: `陰極保護生效：${found.metalSymbol} 作為犧牲陽極優先氧化，鐵免於生鏽。`
    }
  }

  if (pH > 9) {
    return {
      o2EffectivePotentialV,
      drivingVoltageV: Number((o2EffectivePotentialV - e0Fe).toFixed(2)),
      ironProtected: true,
      corrosionIndex: 4,
      statusZh: '鹼性抑制（pH > 9）：H⁺ 極稀少使 O₂ 還原電位下降且鐵表面鈍化，幾乎不生鏽。'
    }
  }

  const saltFactor = salinity === 'high' ? 1.45 : salinity === 'medium' ? 1.15 : 0.75
  const galvanicBoost =
    found.e0RedMetal !== null && found.e0RedMetal > e0Fe
      ? 1 + (found.e0RedMetal - e0Fe) * 0.6
      : 1.0
  const pHBoost = Math.max(0.25, (9.5 - pH) / 5.5)
  const raw = Math.round(Math.min(100, 42 * saltFactor * galvanicBoost * pHBoost))

  return {
    o2EffectivePotentialV,
    drivingVoltageV: Number((o2EffectivePotentialV - e0Fe).toFixed(2)),
    ironProtected: false,
    corrosionIndex: raw,
    statusZh:
      raw >= 75
        ? '嚴重腐蝕風險：強電解質、酸性環境或接觸貴金屬大幅加速鐵氧化！'
        : raw >= 40
          ? '中度腐蝕進行中：鐵持續轉化為 Fe²⁺ 與紅棕色鐵鏽。'
          : '緩慢腐蝕：環境導電度較低或偏中性，但長期仍會生鏽。'
  }
}

// ============================================================================
// 20-9. Electrolysis & Faraday Stoichiometry
// ============================================================================

export interface ElectrolysisPreset {
  id: string
  nameZh: string
  nameEn: string
  mediumType: 'molten' | 'aqueous' | 'active-plating'
  productSymbol: string
  productNameZh: string
  electronsPerMol: number
  molarMassGPerMol: number
  minVoltageV: number
  defaultCurrentA: number
  defaultTimeMinutes: number
  cathodeEq: string
  anodeEq: string
  noteZh: string
}

export const ELECTROLYSIS_PRESETS: ElectrolysisPreset[] = [
  {
    id: 'al-hall-heroult',
    nameZh: '熔融氧化鋁／冰晶石煉鋁（霍爾–埃魯法）',
    nameEn: 'Hall–Héroult Al Electrolysis',
    mediumType: 'molten',
    productSymbol: 'Al',
    productNameZh: '鋁金屬 Al(l)',
    electronsPerMol: 3,
    molarMassGPerMol: 26.98,
    minVoltageV: 4.5,
    defaultCurrentA: 10.0,
    defaultTimeMinutes: 60,
    cathodeEq: 'Al³⁺(l) + 3 e⁻ → Al(l)',
    anodeEq: 'C(s) + 2 O²⁻(l) → CO₂(g) + 4 e⁻',
    noteZh: '將 Al₂O₃ 溶於 1012 °C 熔融冰晶石（Na₃AlF₆）降低熔點；回收鋁僅需新煉鋁約 5% 的電能。'
  },
  {
    id: 'na-molten-nacl',
    nameZh: '熔融氯化鈉電解（製鈉與氯氣）',
    nameEn: 'Molten NaCl Electrolysis',
    mediumType: 'molten',
    productSymbol: 'Na',
    productNameZh: '鈉金屬 Na(l)',
    electronsPerMol: 1,
    molarMassGPerMol: 22.99,
    minVoltageV: 4.07,
    defaultCurrentA: 15.0,
    defaultTimeMinutes: 30,
    cathodeEq: '2 Na⁺(l) + 2 e⁻ → 2 Na(l)',
    anodeEq: '2 Cl⁻(l) → Cl₂(g) + 2 e⁻',
    noteZh: '不可用水溶液電解製鈉，因為水（E°red = −0.83 V）比 Na⁺（−2.71 V）更容易還原，水溶液只會產生 H₂。'
  },
  {
    id: 'ni-plating',
    nameZh: '主動電極電鍍鎳（鋼件鍍鎳）',
    nameEn: 'Nickel Electroplating',
    mediumType: 'active-plating',
    productSymbol: 'Ni',
    productNameZh: '鎳鍍層 Ni(s)',
    electronsPerMol: 2,
    molarMassGPerMol: 58.69,
    minVoltageV: 0.5,
    defaultCurrentA: 5.0,
    defaultTimeMinutes: 45,
    cathodeEq: 'Ni²⁺(aq) + 2 e⁻ → Ni(s)（鋼件陰極）',
    anodeEq: 'Ni(s) → Ni²⁺(aq) + 2 e⁻（鎳陽極溶解補充離子）',
    noteZh: '由於 E°red(Ni²⁺) = −0.28 V 比水（−0.83 V）更正，Ni²⁺ 優先在陰極析出；總反應 E°cell = 0 V，僅需極小外加電壓。'
  },
  {
    id: 'cr-plating',
    nameZh: '水溶液電鍍鉻（CrCl₃）',
    nameEn: 'Chromium Electroplating',
    mediumType: 'aqueous',
    productSymbol: 'Cr',
    productNameZh: '鉻鍍層 Cr(s)',
    electronsPerMol: 3,
    molarMassGPerMol: 52.00,
    minVoltageV: 2.0,
    defaultCurrentA: 1.5,
    defaultTimeMinutes: 62,
    cathodeEq: 'Cr³⁺(aq) + 3 e⁻ → Cr(s)',
    anodeEq: '2 H₂O(l) → O₂(g) + 4 H⁺(aq) + 4 e⁻',
    noteZh: '每析出 1 mol Cr 需要 3 mol 電子；常見於汽車保險桿與防鏽亮面鍍層。'
  }
]

export interface FaradayCalculationInput {
  currentA: number
  timeSeconds: number
  electronsPerMol: number
  molarMassGPerMol: number
  efficiency?: number // 0..1
  appliedVoltageV?: number
}

export interface FaradayCalculationResult {
  chargeC: number
  molesElectrons: number
  effectiveMolesElectrons: number
  molesProduct: number
  massGrams: number
  energyJoules: number
  energyKwh: number
}

export function calculateFaradayElectrolysis(
  input: FaradayCalculationInput
): FaradayCalculationResult {
  const efficiency = Math.max(0.01, Math.min(1, input.efficiency ?? 1))
  const appliedVoltageV = Math.max(0, input.appliedVoltageV ?? 5.0)
  const chargeC = Math.max(0, input.currentA) * Math.max(0, input.timeSeconds)
  const molesElectrons = chargeC / FARADAY_C_PER_MOL
  const effectiveMolesElectrons = molesElectrons * efficiency
  const molesProduct = input.electronsPerMol > 0 ? effectiveMolesElectrons / input.electronsPerMol : 0
  const massGrams = molesProduct * input.molarMassGPerMol
  const energyJoules = chargeC * appliedVoltageV
  const energyKwh = energyJoules / JOULES_PER_KWH

  return {
    chargeC,
    molesElectrons,
    effectiveMolesElectrons,
    molesProduct,
    massGrams,
    energyJoules,
    energyKwh
  }
}

export function calculateTimeForMassSeconds(params: {
  targetMassG: number
  currentA: number
  electronsPerMol: number
  molarMassGPerMol: number
  efficiency?: number
}): number {
  const efficiency = Math.max(0.01, Math.min(1, params.efficiency ?? 1))
  if (params.currentA <= 0 || params.molarMassGPerMol <= 0 || params.electronsPerMol <= 0) return 0
  const molesProduct = params.targetMassG / params.molarMassGPerMol
  const molesElectronsNeeded = (molesProduct * params.electronsPerMol) / efficiency
  const chargeC = molesElectronsNeeded * FARADAY_C_PER_MOL
  return chargeC / params.currentA
}
