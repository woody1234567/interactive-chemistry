/**
 * Chapter 4: Reactions in Aqueous Solution
 * Pure TypeScript chemistry models, constants, and calculation helpers.
 */

export type ElectrolyteCategory = 'strong' | 'weak' | 'nonelectrolyte'

export interface ConductivitySolutionPreset {
  id: string
  formula: string
  nameZh: string
  nameEn: string
  category: ElectrolyteCategory
  categoryZh: string
  /** 0 = no light, 0.28 = dim glow, 1.0 = bright light */
  conductivityLevel: number
  ionizationPercent: number
  equation: string
  arrowType: 'none' | 'reversible' | 'forward'
  speciesSummary: string
  solvationNote: string
  bulbDescription: string
}

export const CONDUCTIVITY_SOLUTIONS: ConductivitySolutionPreset[] = [
  {
    id: 'h2o',
    formula: 'H₂O(l)',
    nameZh: '純水',
    nameEn: 'Pure Water',
    category: 'nonelectrolyte',
    categoryZh: '幾乎不導電（純溶劑）',
    conductivityLevel: 0,
    ionizationPercent: 0,
    equation: 'H₂O(l)（主要以中性分子存在）',
    arrowType: 'none',
    speciesSummary: '幾乎全為中性 H₂O 分子',
    solvationNote: '水分子本身為極性分子（O 帶 δ⁻、H 帶 δ⁺），但幾乎不含自由移動的離子，因此無法形成電流。',
    bulbDescription: '燈泡不亮：缺少帶電離子傳導電流'
  },
  {
    id: 'sucrose',
    formula: 'C₁₂H₂₂O₁₁(aq)',
    nameZh: '蔗糖水溶液',
    nameEn: 'Sucrose Solution',
    category: 'nonelectrolyte',
    categoryZh: '非電解質 (Nonelectrolyte)',
    conductivityLevel: 0,
    ionizationPercent: 0,
    equation: 'C₁₂H₂₂O₁₁(s) → C₁₂H₂₂O₁₁(aq)',
    arrowType: 'forward',
    speciesSummary: '完整分散的 C₁₂H₂₂O₁₁ 中性分子',
    solvationNote: '分子化合物溶於水時通常以完整分子分散，不產生離子，屬於非電解質。',
    bulbDescription: '燈泡不亮：蔗糖分子不帶電，無法導電'
  },
  {
    id: 'methanol',
    formula: 'CH₃OH(aq)',
    nameZh: '甲醇水溶液',
    nameEn: 'Methanol Solution',
    category: 'nonelectrolyte',
    categoryZh: '非電解質 (Nonelectrolyte)',
    conductivityLevel: 0,
    ionizationPercent: 0,
    equation: 'CH₃OH(l) → CH₃OH(aq)',
    arrowType: 'forward',
    speciesSummary: '完整分散的 CH₃OH 中性分子',
    solvationNote: '雖然含有 -OH 基團，但它是醇類分子而非金屬氫氧化物，溶於水不解離出 OH⁻。',
    bulbDescription: '燈泡不亮：分子均勻混合但無自由離子'
  },
  {
    id: 'ch3cooh',
    formula: 'CH₃COOH(aq)',
    nameZh: '醋酸水溶液',
    nameEn: 'Acetic Acid Solution',
    category: 'weak',
    categoryZh: '弱電解質 (Weak Electrolyte)',
    conductivityLevel: 0.3,
    ionizationPercent: 1,
    equation: 'CH₃COOH(aq) ⇌ CH₃COO⁻(aq) + H⁺(aq)',
    arrowType: 'reversible',
    speciesSummary: '約 99% 完整 CH₃COOH 分子 + 約 1% H⁺ 與 CH₃COO⁻ 離子',
    solvationNote: '弱酸溶於水時只有極小比例解離，正向解離與逆向結合達成動態「化學平衡（⇌）」。',
    bulbDescription: '燈泡微亮：僅少量離子可傳導微弱電流'
  },
  {
    id: 'nacl',
    formula: 'NaCl(aq)',
    nameZh: '氯化鈉水溶液',
    nameEn: 'Sodium Chloride Solution',
    category: 'strong',
    categoryZh: '強電解質 (Strong Electrolyte)',
    conductivityLevel: 1,
    ionizationPercent: 100,
    equation: 'NaCl(s) → Na⁺(aq) + Cl⁻(aq)',
    arrowType: 'forward',
    speciesSummary: '完全解離為水合 Na⁺(aq) 與 Cl⁻(aq) 離子',
    solvationNote: '水分子的負電端（O，δ⁻）包圍 Na⁺，正電端（H，δ⁺）包圍 Cl⁻，水合作用（Solvation）穩定離子並阻止其重新結合。',
    bulbDescription: '燈泡大亮：大量自由移動的離子形成強電流'
  },
  {
    id: 'hcl',
    formula: 'HCl(aq)',
    nameZh: '鹽酸（氯化氫水溶液）',
    nameEn: 'Hydrochloric Acid',
    category: 'strong',
    categoryZh: '強電解質（分子強酸）',
    conductivityLevel: 1,
    ionizationPercent: 100,
    equation: 'HCl(aq) → H⁺(aq) + Cl⁻(aq)',
    arrowType: 'forward',
    speciesSummary: '完全游離為 H⁺(aq) 與 Cl⁻(aq) 離子（幾乎無 HCl 分子）',
    solvationNote: '少數分子化合物（如七大強酸）溶於水會完全游離（Ionize），使用單箭頭（→）表示。',
    bulbDescription: '燈泡大亮：完全游離產生高濃度導電離子'
  }
]

export interface IonRatioChallenge {
  id: string
  formula: string
  nameZh: string
  cationSymbol: string
  cationCharge: number
  anionSymbol: string
  anionCharge: number
  cationCount: number
  anionCount: number
  options: string[]
  explanationZh: string
}

export const ION_RATIO_CHALLENGES: IonRatioChallenge[] = [
  {
    id: 'k2so4',
    formula: 'K₂SO₄',
    nameZh: '硫酸鉀',
    cationSymbol: 'K⁺',
    cationCharge: 1,
    anionSymbol: 'SO₄²⁻',
    anionCharge: -2,
    cationCount: 8,
    anionCount: 4,
    options: ['KCl', 'MgCl₂', 'K₂SO₄'],
    explanationZh: '粒子盒中有 8 個 +1 陽離子與 4 個 2− 陰離子，陽離子數為陰離子的 2 倍，且總電荷 8(+1) + 4(−2) = 0，對應 K₂SO₄。'
  },
  {
    id: 'cacl2',
    formula: 'Ca(NO₃)₂',
    nameZh: '硝酸鈣',
    cationSymbol: 'Ca²⁺',
    cationCharge: 2,
    anionSymbol: 'NO₃⁻',
    anionCharge: -1,
    cationCount: 4,
    anionCount: 8,
    options: ['Ca(NO₃)₂', 'NiSO₄', 'Na₃PO₄'],
    explanationZh: '粒子盒中有 4 個 2+ 陽離子與 8 個 −1 陰離子，陰離子數為陽離子的 2 倍，符合 Ca(NO₃)₂。'
  },
  {
    id: 'na3po4',
    formula: 'Na₃PO₄',
    nameZh: '磷酸鈉',
    cationSymbol: 'Na⁺',
    cationCharge: 1,
    anionSymbol: 'PO₄³⁻',
    anionCharge: -3,
    cationCount: 6,
    anionCount: 2,
    options: ['NaCl', 'Na₂CO₃', 'Na₃PO₄'],
    explanationZh: '6 個 +1 陽離子搭配 2 個 3− 陰離子（比例 3 : 1），總電荷為 0，對應 Na₃PO₄。'
  },
  {
    id: 'al2so43',
    formula: 'Al₂(SO₄)₃',
    nameZh: '硫酸鋁',
    cationSymbol: 'Al³⁺',
    cationCharge: 3,
    anionSymbol: 'SO₄²⁻',
    anionCharge: -2,
    cationCount: 4,
    anionCount: 6,
    options: ['AlCl₃', 'Al₂(SO₄)₃', 'MgSO₄'],
    explanationZh: '4 個 3+ 陽離子與 6 個 2− 陰離子（最簡比 2 : 3），總電荷 4(+3) + 6(−2) = 0，對應 Al₂(SO₄)₃。'
  }
]

/**
 * Given a number of cations and the ionic charges, returns the exact number of anions needed for electrical neutrality.
 */
export function calculateNeutralAnionCount(
  cationCount: number,
  cationCharge: number,
  anionChargeMagnitude: number
): number {
  if (cationCount <= 0 || cationCharge <= 0 || anionChargeMagnitude <= 0) {
    throw new Error('Counts and charges must be positive numbers')
  }
  return (cationCount * cationCharge) / anionChargeMagnitude
}

// ============================================================================
// Section 2: Solubility Guidelines & Precipitation Reactions
// ============================================================================

export type CommonCation =
  | 'Na+'
  | 'K+'
  | 'NH4+'
  | 'Ag+'
  | 'Pb2+'
  | 'Ba2+'
  | 'Ca2+'
  | 'Sr2+'
  | 'Mg2+'
  | 'Cu2+'
  | 'Fe3+'
  | 'Hg2_2+'

export type CommonAnion =
  | 'NO3-'
  | 'CH3COO-'
  | 'Cl-'
  | 'Br-'
  | 'I-'
  | 'SO4_2-'
  | 'S_2-'
  | 'CO3_2-'
  | 'PO4_3-'
  | 'OH-'

export interface SolubilityResult {
  soluble: boolean
  ruleSummaryZh: string
}

const ALKALI_AND_AMMONIUM = new Set<CommonCation>(['Na+', 'K+', 'NH4+'])
const HALIDE_EXCEPTIONS = new Set<CommonCation>(['Ag+', 'Hg2_2+', 'Pb2+'])
const SULFATE_EXCEPTIONS = new Set<CommonCation>(['Sr2+', 'Ba2+', 'Hg2_2+', 'Pb2+'])
const HEAVY_ALKALINE_EARTH = new Set<CommonCation>(['Ca2+', 'Sr2+', 'Ba2+'])

/**
 * Predicts water solubility of common ionic compounds using standard solubility guidelines.
 */
export function checkSolubility(cation: CommonCation, anion: CommonAnion): SolubilityResult {
  if (anion === 'NO3-' || anion === 'CH3COO-') {
    return {
      soluble: true,
      ruleSummaryZh: '所有常見硝酸鹽（NO₃⁻）與醋酸鹽（CH₃COO⁻）皆可溶於水（無例外）。'
    }
  }

  if (anion === 'Cl-' || anion === 'Br-' || anion === 'I-') {
    if (HALIDE_EXCEPTIONS.has(cation)) {
      return {
        soluble: false,
        ruleSummaryZh: '鹵化物（Cl⁻、Br⁻、I⁻）通常可溶，但 Ag⁺、Hg₂²⁺、Pb²⁺ 為不溶例外，會生成沉澱。'
      }
    }
    return {
      soluble: true,
      ruleSummaryZh: '鹵化物（Cl⁻、Br⁻、I⁻）多數可溶，此陽離子不在例外清單中。'
    }
  }

  if (anion === 'SO4_2-') {
    if (SULFATE_EXCEPTIONS.has(cation)) {
      return {
        soluble: false,
        ruleSummaryZh: '硫酸鹽（SO₄²⁻）通常可溶，但 Sr²⁺、Ba²⁺、Hg₂²⁺、Pb²⁺ 為不溶例外，會生成沉澱。'
      }
    }
    return {
      soluble: true,
      ruleSummaryZh: '硫酸鹽（SO₄²⁻）多數可溶，此陽離子不在例外清單中。'
    }
  }

  if (anion === 'S_2-' || anion === 'OH-') {
    if (ALKALI_AND_AMMONIUM.has(cation) || HEAVY_ALKALINE_EARTH.has(cation)) {
      return {
        soluble: true,
        ruleSummaryZh:
          anion === 'S_2-'
            ? '硫化物（S²⁻）通常難溶，但鹼金屬、NH₄⁺ 及 Ca²⁺、Sr²⁺、Ba²⁺ 為可溶例外。'
            : '氫氧化物（OH⁻）通常難溶，但鹼金屬、NH₄⁺ 及 Ca²⁺、Sr²⁺、Ba²⁺ 為可溶例外。'
      }
    }
    return {
      soluble: false,
      ruleSummaryZh:
        anion === 'S_2-'
          ? '硫化物（S²⁻）除鹼金屬、NH₄⁺ 與 Ca²⁺/Sr²⁺/Ba²⁺ 外皆難溶於水。'
          : '氫氧化物（OH⁻）除鹼金屬、NH₄⁺ 與 Ca²⁺/Sr²⁺/Ba²⁺ 外皆難溶於水。'
    }
  }

  // CO3^2- and PO4^3-
  if (ALKALI_AND_AMMONIUM.has(cation)) {
    return {
      soluble: true,
      ruleSummaryZh: '碳酸鹽（CO₃²⁻）與磷酸鹽（PO₄³⁻）通常難溶，但鹼金屬（第 1 族）與 NH₄⁺ 鹽類可溶。'
    }
  }
  return {
    soluble: false,
    ruleSummaryZh: '碳酸鹽（CO₃²⁻）與磷酸鹽（PO₄³⁻）除鹼金屬與 NH₄⁺ 外皆難溶於水，會形成沉澱。'
  }
}

export interface PrecipitationPreset {
  id: string
  titleZh: string
  reactantA: string
  reactantB: string
  precipitateFormula: string | null
  precipitateNameZh: string
  precipitateColorHex: string
  solutionColorHex: string
  molecularEq: string
  completeIonicEq: string
  spectatorIons: string[]
  netIonicEq: string
  explanationZh: string
}

export const PRECIPITATION_PRESETS: PrecipitationPreset[] = [
  {
    id: 'pbi2',
    titleZh: '硝酸鉛 + 碘化鉀（黃金雨沉澱）',
    reactantA: 'Pb(NO₃)₂(aq)',
    reactantB: '2 KI(aq)',
    precipitateFormula: 'PbI₂(s)',
    precipitateNameZh: '碘化鉛（鮮黃色沉澱）',
    precipitateColorHex: '#eab308',
    solutionColorHex: '#fef9c3',
    molecularEq: 'Pb(NO₃)₂(aq) + 2 KI(aq) → PbI₂(s) + 2 KNO₃(aq)',
    completeIonicEq: 'Pb²⁺(aq) + 2 NO₃⁻(aq) + 2 K⁺(aq) + 2 I⁻(aq) → PbI₂(s) + 2 K⁺(aq) + 2 NO₃⁻(aq)',
    spectatorIons: ['K⁺(aq)', 'NO₃⁻(aq)'],
    netIonicEq: 'Pb²⁺(aq) + 2 I⁻(aq) → PbI₂(s)',
    explanationZh: 'I⁻ 遇到 Pb²⁺ 屬於鹵化物不溶例外，迅速結合生成亮黃色 PbI₂ 晶體；K⁺ 與 NO₃⁻ 全程留在水中未參與反應。'
  },
  {
    id: 'baso4',
    titleZh: '氯化鋇 + 硫酸鉀（白色硫酸鋇）',
    reactantA: 'BaCl₂(aq)',
    reactantB: 'K₂SO₄(aq)',
    precipitateFormula: 'BaSO₄(s)',
    precipitateNameZh: '硫酸鋇（白色沉澱）',
    precipitateColorHex: '#f1f5f9',
    solutionColorHex: '#e2e8f0',
    molecularEq: 'BaCl₂(aq) + K₂SO₄(aq) → BaSO₄(s) + 2 KCl(aq)',
    completeIonicEq: 'Ba²⁺(aq) + 2 Cl⁻(aq) + 2 K⁺(aq) + SO₄²⁻(aq) → BaSO₄(s) + 2 K⁺(aq) + 2 Cl⁻(aq)',
    spectatorIons: ['K⁺(aq)', 'Cl⁻(aq)'],
    netIonicEq: 'Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)',
    explanationZh: 'SO₄²⁻ 與 Ba²⁺ 屬於硫酸鹽不溶例外，生成醫療 X 光顯影常用的白色難溶鹽 BaSO₄。'
  },
  {
    id: 'caco3',
    titleZh: '氯化鈣 + 碳酸鈉（水垢與石灰岩成分）',
    reactantA: 'CaCl₂(aq)',
    reactantB: 'Na₂CO₃(aq)',
    precipitateFormula: 'CaCO₃(s)',
    precipitateNameZh: '碳酸鈣（白色沉澱）',
    precipitateColorHex: '#f8fafc',
    solutionColorHex: '#e0f2fe',
    molecularEq: 'CaCl₂(aq) + Na₂CO₃(aq) → CaCO₃(s) + 2 NaCl(aq)',
    completeIonicEq: 'Ca²⁺(aq) + 2 Cl⁻(aq) + 2 Na⁺(aq) + CO₃²⁻(aq) → CaCO₃(s) + 2 Na⁺(aq) + 2 Cl⁻(aq)',
    spectatorIons: ['Na⁺(aq)', 'Cl⁻(aq)'],
    netIonicEq: 'Ca²⁺(aq) + CO₃²⁻(aq) → CaCO₃(s)',
    explanationZh: '除鹼金屬與 NH₄⁺ 外，多數碳酸鹽皆難溶，因此 Ca²⁺ 與 CO₃²⁻ 結合沉澱為白色 CaCO₃。'
  },
  {
    id: 'mgoh2',
    titleZh: '硝酸鎂 + 氫氧化鈉（氫氧化鎂沉澱）',
    reactantA: 'Mg(NO₃)₂(aq)',
    reactantB: '2 NaOH(aq)',
    precipitateFormula: 'Mg(OH)₂(s)',
    precipitateNameZh: '氫氧化鎂（白色膠狀沉澱）',
    precipitateColorHex: '#e2e8f0',
    solutionColorHex: '#f0fdfa',
    molecularEq: 'Mg(NO₃)₂(aq) + 2 NaOH(aq) → Mg(OH)₂(s) + 2 NaNO₃(aq)',
    completeIonicEq: 'Mg²⁺(aq) + 2 NO₃⁻(aq) + 2 Na⁺(aq) + 2 OH⁻(aq) → Mg(OH)₂(s) + 2 Na⁺(aq) + 2 NO₃⁻(aq)',
    spectatorIons: ['Na⁺(aq)', 'NO₃⁻(aq)'],
    netIonicEq: 'Mg²⁺(aq) + 2 OH⁻(aq) → Mg(OH)₂(s)',
    explanationZh: 'Mg²⁺ 不在氫氧化物可溶例外（Ca²⁺、Sr²⁺、Ba²⁺）之列，因此形成白色 Mg(OH)₂(s) 沉澱。'
  },
  {
    id: 'no-rxn',
    titleZh: '氫氧化鈉 + 硝酸鉀（無沉澱反應）',
    reactantA: 'NaOH(aq)',
    reactantB: 'KNO₃(aq)',
    precipitateFormula: null,
    precipitateNameZh: '無沉澱生成（維持澄清）',
    precipitateColorHex: 'transparent',
    solutionColorHex: '#e0f2fe',
    molecularEq: 'NaOH(aq) + KNO₃(aq) → 無沉澱反應 (No Reaction)',
    completeIonicEq: 'Na⁺(aq) + OH⁻(aq) + K⁺(aq) + NO₃⁻(aq) → Na⁺(aq) + OH⁻(aq) + K⁺(aq) + NO₃⁻(aq)',
    spectatorIons: ['Na⁺(aq)', 'OH⁻(aq)', 'K⁺(aq)', 'NO₃⁻(aq)'],
    netIonicEq: '所有離子皆為旁觀離子，無淨反應發生！',
    explanationZh: '交換夥伴後的 NaNO₃ 與 KOH 皆完全可溶於水，沒有任何離子離開溶液，因此不發生反應。'
  }
]

// ============================================================================
// Section 3 & 4: Acids, Bases, Classification, Neutralization & Antacids
// ============================================================================

export const STRONG_ACIDS = ['HCl', 'HBr', 'HI', 'HClO₃', 'HClO₄', 'HNO₃', 'H₂SO₄'] as const
export const STRONG_BASES = ['LiOH', 'NaOH', 'KOH', 'RbOH', 'CsOH', 'Ca(OH)₂', 'Sr(OH)₂', 'Ba(OH)₂'] as const

export interface ElectrolyteClassificationItem {
  id: string
  formula: string
  nameZh: string
  bondType: 'ionic' | 'molecular'
  role: 'salt' | 'strong-acid' | 'weak-acid' | 'strong-base' | 'weak-base' | 'nonelectrolyte'
  category: ElectrolyteCategory
  speciesZh: string
  explanationZh: string
}

export const ELECTROLYTE_CLASSIFIER_ITEMS: ElectrolyteClassificationItem[] = [
  {
    id: 'cacl2',
    formula: 'CaCl₂',
    nameZh: '氯化鈣',
    bondType: 'ionic',
    role: 'salt',
    category: 'strong',
    speciesZh: 'Ca²⁺(aq)、Cl⁻(aq)',
    explanationZh: '金屬與非金屬構成的水溶性離子化合物，溶於水完全解離，屬於強電解質。'
  },
  {
    id: 'hno3',
    formula: 'HNO₃',
    nameZh: '硝酸',
    bondType: 'molecular',
    role: 'strong-acid',
    category: 'strong',
    speciesZh: 'H⁺(aq)、NO₃⁻(aq)',
    explanationZh: '七大常見強酸之一，雖為分子化合物，但在水中幾乎 100% 游離為離子，屬於強電解質。'
  },
  {
    id: 'koh',
    formula: 'KOH',
    nameZh: '氫氧化鉀',
    bondType: 'ionic',
    role: 'strong-base',
    category: 'strong',
    speciesZh: 'K⁺(aq)、OH⁻(aq)',
    explanationZh: '第 1 族鹼金屬氫氧化物，屬於水溶性離子強鹼與強電解質。'
  },
  {
    id: 'hcooh',
    formula: 'HCOOH',
    nameZh: '甲酸（蟻酸）',
    bondType: 'molecular',
    role: 'weak-acid',
    category: 'weak',
    speciesZh: '主要為 HCOOH(aq)，含少量 H⁺(aq) 與 HCOO⁻(aq)',
    explanationZh: '含有羧基 (-COOH) 的有機酸，不在七大強酸清單內，僅部分游離，屬於弱酸與弱電解質。'
  },
  {
    id: 'nh3',
    formula: 'NH₃',
    nameZh: '氨（阿摩尼亞）',
    bondType: 'molecular',
    role: 'weak-base',
    category: 'weak',
    speciesZh: '主要為 NH₃(aq)，含約 1% NH₄⁺(aq) 與 OH⁻(aq)',
    explanationZh: '常見分子弱鹼，從水分子接收質子產生少量 OH⁻，屬於弱電解質。'
  },
  {
    id: 'c2h5oh',
    formula: 'C₂H₅OH',
    nameZh: '乙醇（酒精）',
    bondType: 'molecular',
    role: 'nonelectrolyte',
    category: 'nonelectrolyte',
    speciesZh: '完整的 C₂H₅OH(aq) 中性分子',
    explanationZh: '雖然化學式末端有 -OH，但它鍵結在碳上（醇類），不是金屬氫氧化物也不是酸，屬於非電解質。'
  },
  {
    id: 'hf',
    formula: 'HF',
    nameZh: '氫氟酸',
    bondType: 'molecular',
    role: 'weak-acid',
    category: 'weak',
    speciesZh: '主要為 HF(aq)，含少量 H⁺(aq) 與 F⁻(aq)',
    explanationZh: '注意陷阱！雖然 HF 腐蝕性極強（能蝕刻玻璃），但它只在水中部分游離，是弱酸與弱電解質。'
  },
  {
    id: 'nh4no3',
    formula: 'NH₄NO₃',
    nameZh: '硝酸銨',
    bondType: 'ionic',
    role: 'salt',
    category: 'strong',
    speciesZh: 'NH₄⁺(aq)、NO₃⁻(aq)',
    explanationZh: '雖全由非金屬組成，但含有銨根離子 NH₄⁺ 與 NO₃⁻，屬於水溶性離子化合物與強電解質。'
  }
]

export interface AntacidAgent {
  id: string
  formula: string
  nameZh: string
  commonExamples: string
  molarMass: number
  hPlusPerMole: number
  producesCO2: boolean
  netIonicEq: string
  noteZh: string
}

export const ANTACID_AGENTS: AntacidAgent[] = [
  {
    id: 'nahco3',
    formula: 'NaHCO₃',
    nameZh: '碳酸氫鈉（小蘇打）',
    commonExamples: '發泡型制酸劑、實驗室酸液潑灑中和劑',
    molarMass: 84.01,
    hPlusPerMole: 1,
    producesCO2: true,
    netIonicEq: 'H⁺(aq) + HCO₃⁻(aq) → H₂O(l) + CO₂(g)',
    noteZh: '作用快速且易溶，但會釋放 CO₂ 氣體造成打嗝脹氣，且含鈉離子。'
  },
  {
    id: 'caco3',
    formula: 'CaCO₃',
    nameZh: '碳酸鈣',
    commonExamples: '咀嚼型鈣質制酸錠',
    molarMass: 100.09,
    hPlusPerMole: 2,
    producesCO2: true,
    netIonicEq: 'CaCO₃(s) + 2 H⁺(aq) → Ca²⁺(aq) + H₂O(l) + CO₂(g)',
    noteZh: '每莫耳可中和 2 莫耳胃酸並補充鈣質，反應同樣會產生 CO₂ 氣泡。'
  },
  {
    id: 'mgoh2',
    formula: 'Mg(OH)₂',
    nameZh: '氫氧化鎂（鎂乳）',
    commonExamples: '乳狀懸浮制酸劑',
    molarMass: 58.32,
    hPlusPerMole: 2,
    producesCO2: false,
    netIonicEq: 'Mg(OH)₂(s) + 2 H⁺(aq) → Mg²⁺(aq) + 2 H₂O(l)',
    noteZh: '原本為白色難溶懸浮液，遇胃酸後迅速中和溶解成澄清溶液，且不產生 CO₂ 氣體！'
  },
  {
    id: 'aloh3',
    formula: 'Al(OH)₃',
    nameZh: '氫氧化鋁',
    commonExamples: '複方胃乳片常用成分',
    molarMass: 78.0,
    hPlusPerMole: 3,
    producesCO2: false,
    netIonicEq: 'Al(OH)₃(s) + 3 H⁺(aq) → Al³⁺(aq) + 3 H₂O(l)',
    noteZh: '每莫耳可中和高達 3 莫耳 H⁺ 且不產氣，單位質量中和能力極高。'
  }
]

/**
 * Computes moles of H+ neutralized by a given mass (g) of an antacid agent.
 */
export function calculateAntacidNeutralizedMoles(agent: AntacidAgent, massG: number): number {
  if (massG < 0) return 0
  return (massG / agent.molarMass) * agent.hPlusPerMole
}

// ============================================================================
// Section 5 & 6: Oxidation Numbers, Redox & Activity Series
// ============================================================================

export interface OxidationNumberCase {
  id: string
  formula: string
  nameZh: string
  targetElement: string
  targetCount: number
  totalCharge: number
  knownContributions: { element: string; count: number; oxNum: number; ruleZh: string }[]
  expectedOxNum: number
  highlightNoteZh: string
}

/**
 * Pure algebraic solver for oxidation number of a target element:
 * totalCharge = targetCount * x + sum(count_i * oxNum_i)
 */
export function solveOxidationNumber(
  totalCharge: number,
  knownContributions: { count: number; oxNum: number }[],
  targetCount: number
): number {
  if (targetCount <= 0) {
    throw new Error('targetCount must be positive')
  }
  const knownSum = knownContributions.reduce((acc, item) => acc + item.count * item.oxNum, 0)
  return (totalCharge - knownSum) / targetCount
}

export const OXIDATION_NUMBER_CASES: OxidationNumberCase[] = [
  {
    id: 'h2s',
    formula: 'H₂S',
    nameZh: '硫化氫',
    targetElement: 'S',
    targetCount: 1,
    totalCharge: 0,
    knownContributions: [{ element: 'H', count: 2, oxNum: +1, ruleZh: 'H 與非金屬鍵結時氧化數為 +1' }],
    expectedOxNum: -2,
    highlightNoteZh: '硫在 H₂S 中處於最低常見氧化態 −2。'
  },
  {
    id: 's8',
    formula: 'S₈',
    nameZh: '斜方硫（元素態）',
    targetElement: 'S',
    targetCount: 8,
    totalCharge: 0,
    knownContributions: [],
    expectedOxNum: 0,
    highlightNoteZh: '任何元素態物質（如 S₈、O₂、P₄、Fe）的原子氧化數一律為 0。'
  },
  {
    id: 'scl2',
    formula: 'SCl₂',
    nameZh: '二氯化硫',
    targetElement: 'S',
    targetCount: 1,
    totalCharge: 0,
    knownContributions: [{ element: 'Cl', count: 2, oxNum: -1, ruleZh: '鹵素在二元化合物中通常為 −1' }],
    expectedOxNum: +2,
    highlightNoteZh: '與電負度更高的氯鍵結時，硫呈現正氧化數 +2。'
  },
  {
    id: 'na2so3',
    formula: 'Na₂SO₃',
    nameZh: '亞硫酸鈉',
    targetElement: 'S',
    targetCount: 1,
    totalCharge: 0,
    knownContributions: [
      { element: 'Na', count: 2, oxNum: +1, ruleZh: '第 1 族鹼金屬在化合物中恆為 +1' },
      { element: 'O', count: 3, oxNum: -2, ruleZh: '氧在一般化合物中通常為 −2' }
    ],
    expectedOxNum: +4,
    highlightNoteZh: '2(+1) + x + 3(−2) = 0，解得 S = +4。'
  },
  {
    id: 'so4-2',
    formula: 'SO₄²⁻',
    nameZh: '硫酸根離子',
    targetElement: 'S',
    targetCount: 1,
    totalCharge: -2,
    knownContributions: [{ element: 'O', count: 4, oxNum: -2, ruleZh: '氧在含氧酸根中通常為 −2' }],
    expectedOxNum: +6,
    highlightNoteZh: '多原子離子的氧化數總和等於離子電荷 (−2)，解得 S = +6（硫的最高氧化態）。'
  },
  {
    id: 'h2o2',
    formula: 'H₂O₂',
    nameZh: '過氧化氫（雙氧水）',
    targetElement: 'O',
    targetCount: 2,
    totalCharge: 0,
    knownContributions: [{ element: 'H', count: 2, oxNum: +1, ruleZh: 'H 與非金屬鍵結為 +1' }],
    expectedOxNum: -1,
    highlightNoteZh: '重要例外！過氧化物含 O₂²⁻ 結構，每個氧原子的氧化數為 −1 而非 −2。'
  },
  {
    id: 'nah',
    formula: 'NaH',
    nameZh: '氫化鈉（金屬氫化物）',
    targetElement: 'H',
    targetCount: 1,
    totalCharge: 0,
    knownContributions: [{ element: 'Na', count: 1, oxNum: +1, ruleZh: '第 1 族鹼金屬在化合物中恆為 +1' }],
    expectedOxNum: -1,
    highlightNoteZh: '重要例外！當 H 與金屬鍵結形成氫化物時，H 的氧化數為 −1。'
  },
  {
    id: 'of2',
    formula: 'OF₂',
    nameZh: '二氟化氧',
    targetElement: 'O',
    targetCount: 1,
    totalCharge: 0,
    knownContributions: [{ element: 'F', count: 2, oxNum: -1, ruleZh: '氟在所有化合物中氧化數永遠為 −1（優先權最高）' }],
    expectedOxNum: +2,
    highlightNoteZh: '極少見例外！氟比氧更會搶電子，因此在 OF₂ 中氧罕見地呈現 +2。'
  },
  {
    id: 'naclo4',
    formula: 'NaClO₄',
    nameZh: '過氯酸鈉',
    targetElement: 'Cl',
    targetCount: 1,
    totalCharge: 0,
    knownContributions: [
      { element: 'Na', count: 1, oxNum: +1, ruleZh: '第 1 族鹼金屬恆為 +1' },
      { element: 'O', count: 4, oxNum: -2, ruleZh: '氧通常為 −2' }
    ],
    expectedOxNum: +7,
    highlightNoteZh: '鹵素與氧組成含氧陰離子時會呈現正氧化態，此處 Cl 高達 +7。'
  }
]

export interface ActivitySeriesEntry {
  rank: number // 0 = most easily oxidized (Li), higher = harder to oxidize (Au)
  symbol: string
  nameZh: string
  ionFormula: string
  ionCharge: number
  oxidationHalfEq: string
  groupTag: 'active' | 'moderate' | 'hydrogen' | 'noble'
}

export const ACTIVITY_SERIES: ActivitySeriesEntry[] = [
  { rank: 0, symbol: 'Li', nameZh: '鋰', ionFormula: 'Li⁺', ionCharge: 1, oxidationHalfEq: 'Li(s) → Li⁺(aq) + e⁻', groupTag: 'active' },
  { rank: 1, symbol: 'K', nameZh: '鉀', ionFormula: 'K⁺', ionCharge: 1, oxidationHalfEq: 'K(s) → K⁺(aq) + e⁻', groupTag: 'active' },
  { rank: 2, symbol: 'Ba', nameZh: '鋇', ionFormula: 'Ba²⁺', ionCharge: 2, oxidationHalfEq: 'Ba(s) → Ba²⁺(aq) + 2e⁻', groupTag: 'active' },
  { rank: 3, symbol: 'Ca', nameZh: '鈣', ionFormula: 'Ca²⁺', ionCharge: 2, oxidationHalfEq: 'Ca(s) → Ca²⁺(aq) + 2e⁻', groupTag: 'active' },
  { rank: 4, symbol: 'Na', nameZh: '鈉', ionFormula: 'Na⁺', ionCharge: 1, oxidationHalfEq: 'Na(s) → Na⁺(aq) + e⁻', groupTag: 'active' },
  { rank: 5, symbol: 'Mg', nameZh: '鎂', ionFormula: 'Mg²⁺', ionCharge: 2, oxidationHalfEq: 'Mg(s) → Mg²⁺(aq) + 2e⁻', groupTag: 'active' },
  { rank: 6, symbol: 'Al', nameZh: '鋁', ionFormula: 'Al³⁺', ionCharge: 3, oxidationHalfEq: 'Al(s) → Al³⁺(aq) + 3e⁻', groupTag: 'moderate' },
  { rank: 7, symbol: 'Mn', nameZh: '錳', ionFormula: 'Mn²⁺', ionCharge: 2, oxidationHalfEq: 'Mn(s) → Mn²⁺(aq) + 2e⁻', groupTag: 'moderate' },
  { rank: 8, symbol: 'Zn', nameZh: '鋅', ionFormula: 'Zn²⁺', ionCharge: 2, oxidationHalfEq: 'Zn(s) → Zn²⁺(aq) + 2e⁻', groupTag: 'moderate' },
  { rank: 9, symbol: 'Cr', nameZh: '鉻', ionFormula: 'Cr³⁺', ionCharge: 3, oxidationHalfEq: 'Cr(s) → Cr³⁺(aq) + 3e⁻', groupTag: 'moderate' },
  { rank: 10, symbol: 'Fe', nameZh: '鐵', ionFormula: 'Fe²⁺', ionCharge: 2, oxidationHalfEq: 'Fe(s) → Fe²⁺(aq) + 2e⁻', groupTag: 'moderate' },
  { rank: 11, symbol: 'Co', nameZh: '鈷', ionFormula: 'Co²⁺', ionCharge: 2, oxidationHalfEq: 'Co(s) → Co²⁺(aq) + 2e⁻', groupTag: 'moderate' },
  { rank: 12, symbol: 'Ni', nameZh: '鎳', ionFormula: 'Ni²⁺', ionCharge: 2, oxidationHalfEq: 'Ni(s) → Ni²⁺(aq) + 2e⁻', groupTag: 'moderate' },
  { rank: 13, symbol: 'Sn', nameZh: '錫', ionFormula: 'Sn²⁺', ionCharge: 2, oxidationHalfEq: 'Sn(s) → Sn²⁺(aq) + 2e⁻', groupTag: 'moderate' },
  { rank: 14, symbol: 'Pb', nameZh: '鉛', ionFormula: 'Pb²⁺', ionCharge: 2, oxidationHalfEq: 'Pb(s) → Pb²⁺(aq) + 2e⁻', groupTag: 'moderate' },
  { rank: 15, symbol: 'H₂', nameZh: '氫（酸中 H⁺ 基準線）', ionFormula: 'H⁺', ionCharge: 1, oxidationHalfEq: 'H₂(g) → 2 H⁺(aq) + 2e⁻', groupTag: 'hydrogen' },
  { rank: 16, symbol: 'Cu', nameZh: '銅', ionFormula: 'Cu²⁺', ionCharge: 2, oxidationHalfEq: 'Cu(s) → Cu²⁺(aq) + 2e⁻', groupTag: 'noble' },
  { rank: 17, symbol: 'Ag', nameZh: '銀', ionFormula: 'Ag⁺', ionCharge: 1, oxidationHalfEq: 'Ag(s) → Ag⁺(aq) + e⁻', groupTag: 'noble' },
  { rank: 18, symbol: 'Hg', nameZh: '汞', ionFormula: 'Hg²⁺', ionCharge: 2, oxidationHalfEq: 'Hg(l) → Hg²⁺(aq) + 2e⁻', groupTag: 'noble' },
  { rank: 19, symbol: 'Pt', nameZh: '鉑', ionFormula: 'Pt²⁺', ionCharge: 2, oxidationHalfEq: 'Pt(s) → Pt²⁺(aq) + 2e⁻', groupTag: 'noble' },
  { rank: 20, symbol: 'Au', nameZh: '金', ionFormula: 'Au³⁺', ionCharge: 3, oxidationHalfEq: 'Au(s) → Au³⁺(aq) + 3e⁻', groupTag: 'noble' }
]

export interface DisplacementPrediction {
  occurs: boolean
  metalEntry: ActivitySeriesEntry
  ionEntry: ActivitySeriesEntry
  netIonicEq: string
  observationZh: string
  explanationZh: string
  producesH2Gas: boolean
  solutionTurnsBlue: boolean
  solutionFadesBlue: boolean
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b)
}

/**
 * Predicts whether elemental metal (metalSymbol) is oxidized by aqueous ions of targetSymbol (e.g. 'H₂', 'Cu', 'Ag', 'Fe', 'Ni', 'Mg').
 */
export function predictDisplacementReaction(
  metalSymbol: string,
  targetIonParentSymbol: string
): DisplacementPrediction {
  const metalEntry = ACTIVITY_SERIES.find((e) => e.symbol === metalSymbol)
  const ionEntry = ACTIVITY_SERIES.find((e) => e.symbol === targetIonParentSymbol)
  if (!metalEntry || !ionEntry) {
    throw new Error(`Unknown activity series symbol: ${metalSymbol} or ${targetIonParentSymbol}`)
  }

  // Metal is oxidized iff it sits strictly ABOVE the ion's element (lower rank number = more active)
  const occurs = metalEntry.rank < ionEntry.rank

  if (!occurs) {
    const same = metalEntry.rank === ionEntry.rank
    return {
      occurs: false,
      metalEntry,
      ionEntry,
      netIonicEq: `${metalEntry.symbol}(s) + ${ionEntry.ionFormula}(aq) → 無反應 (NR)`,
      observationZh: same
        ? '金屬與同種離子相遇，無淨化學變化。'
        : `試管中無氣泡、無顏色改變，也無金屬析出（${metalEntry.symbol} 活性低於 ${ionEntry.symbol}）。`,
      explanationZh: same
        ? '同種元素之間沒有電子轉移驅動力。'
        : `在活性序列中 ${metalEntry.nameZh}（${metalEntry.symbol}）位於 ${ionEntry.nameZh}（${ionEntry.symbol}）下方，較不易失去電子，因此無法被 ${ionEntry.ionFormula} 氧化。`,
      producesH2Gas: false,
      solutionTurnsBlue: false,
      solutionFadesBlue: false
    }
  }

  // Balance net ionic equation using electron LCM
  let netIonicEq: string
  if (ionEntry.symbol === 'H₂') {
    const mCharge = metalEntry.ionCharge
    const lcm = (mCharge * 2) / gcd(mCharge, 2)
    const mCoeff = lcm / mCharge
    const h2Coeff = lcm / 2
    const hCoeff = h2Coeff * 2
    const mPrefix = mCoeff === 1 ? '' : `${mCoeff} `
    const h2Prefix = h2Coeff === 1 ? '' : `${h2Coeff} `
    netIonicEq = `${mPrefix}${metalEntry.symbol}(s) + ${hCoeff} H⁺(aq) → ${mPrefix}${metalEntry.ionFormula}(aq) + ${h2Prefix}H₂(g)`
  } else {
    const mCharge = metalEntry.ionCharge
    const iCharge = ionEntry.ionCharge
    const lcm = (mCharge * iCharge) / gcd(mCharge, iCharge)
    const mCoeff = lcm / mCharge
    const iCoeff = lcm / iCharge
    const mPrefix = mCoeff === 1 ? '' : `${mCoeff} `
    const iPrefix = iCoeff === 1 ? '' : `${iCoeff} `
    netIonicEq = `${mPrefix}${metalEntry.symbol}(s) + ${iPrefix}${ionEntry.ionFormula}(aq) → ${mPrefix}${metalEntry.ionFormula}(aq) + ${iPrefix}${ionEntry.symbol}(s)`
  }

  const producesH2Gas = ionEntry.symbol === 'H₂'
  const solutionTurnsBlue = metalEntry.symbol === 'Cu'
  const solutionFadesBlue = ionEntry.symbol === 'Cu'

  let observationZh = `${metalEntry.nameZh}金屬表面逐漸溶解，同時有固體${ionEntry.nameZh}（${ionEntry.symbol}）析出附著！`
  if (producesH2Gas) {
    observationZh = `${metalEntry.nameZh}金屬表面劇烈冒出無色氫氣（H₂）氣泡，金屬逐漸溶解成 ${metalEntry.ionFormula}(aq)！`
  } else if (solutionTurnsBlue && ionEntry.symbol === 'Ag') {
    observationZh = '銅線表面長出閃亮銀白色銀結晶（Ag），無色溶液逐漸轉為美麗的藍色 Cu²⁺(aq)！'
  } else if (solutionFadesBlue) {
    observationZh = `金屬表面析出紅棕色銅（Cu），原本藍色的 Cu²⁺ 溶液逐漸變淡！`
  }

  return {
    occurs: true,
    metalEntry,
    ionEntry,
    netIonicEq,
    observationZh,
    explanationZh: `${metalEntry.nameZh}（${metalEntry.symbol}）在活性序列中位於 ${ionEntry.nameZh}（${ionEntry.symbol}）上方，較容易失去電子被氧化為 ${metalEntry.ionFormula}，並將 ${ionEntry.ionFormula} 還原為 ${ionEntry.symbol}。`,
    producesH2Gas,
    solutionTurnsBlue,
    solutionFadesBlue
  }
}

// ============================================================================
// Section 7: Molarity, Ion Concentrations & Dilution
// ============================================================================

export interface SolutePreset {
  id: string
  formula: string
  nameZh: string
  molarMass: number
  cationFormula: string
  cationSubscript: number
  anionFormula: string
  anionSubscript: number
  isElectrolyte: boolean
  colorRgb: [number, number, number]
}

export const MOLARITY_SOLUTES: SolutePreset[] = [
  {
    id: 'cuso4',
    formula: 'CuSO₄',
    nameZh: '硫酸銅',
    molarMass: 159.61,
    cationFormula: 'Cu²⁺',
    cationSubscript: 1,
    anionFormula: 'SO₄²⁻',
    anionSubscript: 1,
    isElectrolyte: true,
    colorRgb: [2, 132, 199] // vivid sky/copper blue
  },
  {
    id: 'na2so4',
    formula: 'Na₂SO₄',
    nameZh: '硫酸鈉',
    molarMass: 142.04,
    cationFormula: 'Na⁺',
    cationSubscript: 2,
    anionFormula: 'SO₄²⁻',
    anionSubscript: 1,
    isElectrolyte: true,
    colorRgb: [14, 165, 233]
  },
  {
    id: 'cano32',
    formula: 'Ca(NO₃)₂',
    nameZh: '硝酸鈣',
    molarMass: 164.09,
    cationFormula: 'Ca²⁺',
    cationSubscript: 1,
    anionFormula: 'NO₃⁻',
    anionSubscript: 2,
    isElectrolyte: true,
    colorRgb: [20, 184, 166]
  },
  {
    id: 'fecl3',
    formula: 'FeCl₃',
    nameZh: '氯化鐵(III)',
    molarMass: 162.2,
    cationFormula: 'Fe³⁺',
    cationSubscript: 1,
    anionFormula: 'Cl⁻',
    anionSubscript: 3,
    isElectrolyte: true,
    colorRgb: [217, 119, 6] // amber/yellow-brown
  },
  {
    id: 'sucrose',
    formula: 'C₁₂H₂₂O₁₁',
    nameZh: '蔗糖（非電解質）',
    molarMass: 342.3,
    cationFormula: 'C₁₂H₂₂O₁₁',
    cationSubscript: 1,
    anionFormula: '',
    anionSubscript: 0,
    isElectrolyte: false,
    colorRgb: [100, 116, 139]
  }
]

export interface MolarityResult {
  moles: number
  volumeL: number
  molarity: number
}

export function calculateMolarityFromMass(
  massG: number,
  molarMassGPerMol: number,
  volumeML: number
): MolarityResult {
  if (molarMassGPerMol <= 0 || volumeML <= 0) {
    throw new Error('Molar mass and volume must be positive')
  }
  const moles = Math.max(0, massG) / molarMassGPerMol
  const volumeL = volumeML / 1000
  return {
    moles,
    volumeL,
    molarity: moles / volumeL
  }
}

export function calculateMassForMolarity(
  targetMolarity: number,
  volumeL: number,
  molarMassGPerMol: number
): { moles: number; massG: number } {
  if (targetMolarity < 0 || volumeL < 0 || molarMassGPerMol <= 0) {
    throw new Error('Invalid molarity calculation inputs')
  }
  const moles = targetMolarity * volumeL
  return {
    moles,
    massG: moles * molarMassGPerMol
  }
}

export interface IonConcentrationResult {
  cationMolarity: number
  anionMolarity: number
  totalParticleMolarity: number
}

export function calculateIonConcentrations(
  compoundMolarity: number,
  cationSubscript: number,
  anionSubscript: number,
  isElectrolyte = true
): IonConcentrationResult {
  const m = Math.max(0, compoundMolarity)
  if (!isElectrolyte) {
    return {
      cationMolarity: m,
      anionMolarity: 0,
      totalParticleMolarity: m
    }
  }
  const cationMolarity = m * cationSubscript
  const anionMolarity = m * anionSubscript
  return {
    cationMolarity,
    anionMolarity,
    totalParticleMolarity: cationMolarity + anionMolarity
  }
}

/**
 * Calculates stock solution volume (mL) required to prepare vDilML of mDil solution from mConc stock:
 * M_conc * V_conc = M_dil * V_dil
 */
export function calculateStockVolumeNeeded(
  mConc: number,
  mDil: number,
  vDilML: number
): { vConcML: number; molesSolute: number; waterToAddML: number } {
  if (mConc <= 0 || mDil < 0 || vDilML <= 0) {
    throw new Error('Concentrations and volume must be valid positive values')
  }
  const vConcML = (mDil * vDilML) / mConc
  const molesSolute = mDil * (vDilML / 1000)
  return {
    vConcML,
    molesSolute,
    waterToAddML: Math.max(0, vDilML - vConcML)
  }
}

export function calculateDilutedMolarity(
  mConc: number,
  vConcML: number,
  vDilML: number
): { mDil: number; molesSolute: number } {
  if (mConc < 0 || vConcML < 0 || vDilML <= 0) {
    throw new Error('Invalid dilution parameters')
  }
  const molesSolute = mConc * (vConcML / 1000)
  const mDil = (mConc * vConcML) / vDilML
  return { mDil, molesSolute }
}

/**
 * Calculates molarity of a liquid solute using its volume (mL), density (g/mL), molar mass, and total solution volume (L).
 */
export function calculateLiquidSoluteMolarity(
  soluteVolumeML: number,
  densityGPerML: number,
  molarMassGPerMol: number,
  totalSolutionL: number
): { massG: number; moles: number; molarity: number } {
  if (molarMassGPerMol <= 0 || totalSolutionL <= 0) {
    throw new Error('Molar mass and total solution volume must be positive')
  }
  const massG = soluteVolumeML * densityGPerML
  const moles = massG / molarMassGPerMol
  return {
    massG,
    moles,
    molarity: moles / totalSolutionL
  }
}

// ============================================================================
// Section 8: Solution Stoichiometry & Titration Analysis
// ============================================================================

export interface TitrationScenario {
  id: string
  titleZh: string
  type: 'acid-base' | 'precipitation'
  standardName: string
  standardMolarity: number
  analyteName: string
  analyteVolumeML: number
  /** True unknown concentration (M) in the virtual flask */
  trueAnalyteMolarity: number
  /** Stoichiometric ratio: mol analyte / mol standard */
  stoichAnalytePerStandard: number
  balancedEq: string
  indicatorNameZh: string
  beforeColor: string
  afterColor: string
  contextStoryZh: string
}

export const TITRATION_SCENARIOS: TitrationScenario[] = [
  {
    id: 'hcl-naoh',
    titleZh: '標準 NaOH 滴定未知鹽酸 (1 : 1)',
    type: 'acid-base',
    standardName: 'NaOH(aq)',
    standardMolarity: 0.1,
    analyteName: 'HCl(aq)',
    analyteVolumeML: 20.0,
    trueAnalyteMolarity: 0.125,
    stoichAnalytePerStandard: 1,
    balancedEq: 'HCl(aq) + NaOH(aq) → H₂O(l) + NaCl(aq)',
    indicatorNameZh: '酚酞（Phenolphthalein）：酸性無色 → 鹼性粉紅',
    beforeColor: 'rgba(241, 245, 249, 0.35)',
    afterColor: 'rgba(244, 63, 94, 0.55)',
    contextStoryZh: '取 20.0 mL 未知濃度 HCl 置於錐形瓶中，滴入數滴酚酞，再以 0.100 M 標準 NaOH 逐滴加入直到粉紅色持續不退。'
  },
  {
    id: 'h2so4-naoh',
    titleZh: '食品廠去皮鹼液 NaOH 濃度檢測 (1 : 2)',
    type: 'acid-base',
    standardName: 'H₂SO₄(aq)',
    standardMolarity: 0.5,
    analyteName: 'NaOH(aq)',
    analyteVolumeML: 20.0,
    trueAnalyteMolarity: 2.285,
    stoichAnalytePerStandard: 2,
    balancedEq: 'H₂SO₄(aq) + 2 NaOH(aq) → 2 H₂O(l) + Na₂SO₄(aq)',
    indicatorNameZh: '酚酞（Phenolphthalein）：鹼性粉紅 → 中和無色',
    beforeColor: 'rgba(244, 63, 94, 0.55)',
    afterColor: 'rgba(241, 245, 249, 0.35)',
    contextStoryZh: '商業馬鈴薯去皮槽使用濃 NaOH 浸泡並定期分析。以 0.500 M H₂SO₄ 滴定 20.0 mL 槽液，注意 1 mol H₂SO₄ 可中和 2 mol NaOH！'
  },
  {
    id: 'ag-cl',
    titleZh: '自來水氯離子 (Cl⁻) 沉澱滴定 (1 : 1)',
    type: 'precipitation',
    standardName: 'AgNO₃(aq)',
    standardMolarity: 0.1,
    analyteName: 'Cl⁻(aq)',
    analyteVolumeML: 25.0,
    trueAnalyteMolarity: 0.0808,
    stoichAnalytePerStandard: 1,
    balancedEq: 'Ag⁺(aq) + Cl⁻(aq) → AgCl(s)',
    indicatorNameZh: '白色 AgCl 沉澱生成（達當量點時沉澱不再增加）',
    beforeColor: 'rgba(224, 242, 254, 0.45)',
    afterColor: 'rgba(226, 232, 240, 0.85)',
    contextStoryZh: '以 0.100 M Ag⁺ 標準液滴定水樣中的 Cl⁻，直到所有 Cl⁻ 皆轉化為白色 AgCl(s) 沉澱（20.2 mL 達當量點）。'
  }
]

/**
 * Computes equivalence volume (mL) of standard solution needed for a given scenario.
 */
export function calculateEquivalenceVolumeML(scenario: TitrationScenario): number {
  const molesAnalyte = scenario.trueAnalyteMolarity * (scenario.analyteVolumeML / 1000)
  const molesStandardNeeded = molesAnalyte / scenario.stoichAnalytePerStandard
  return (molesStandardNeeded / scenario.standardMolarity) * 1000
}

/**
 * Computes unknown analyte molarity from observed equivalence volume of standard solution.
 */
export function calculateTitrationUnknownMolarity(
  standardMolarity: number,
  standardVolumeML: number,
  analyteVolumeML: number,
  stoichAnalytePerStandard: number
): { molesStandard: number; molesAnalyte: number; analyteMolarity: number } {
  if (analyteVolumeML <= 0) {
    throw new Error('Analyte volume must be positive')
  }
  const molesStandard = standardMolarity * (standardVolumeML / 1000)
  const molesAnalyte = molesStandard * stoichAnalytePerStandard
  const analyteMolarity = molesAnalyte / (analyteVolumeML / 1000)
  return { molesStandard, molesAnalyte, analyteMolarity }
}

/**
 * Computes normalized titration progress & sharp S-curve indicator signal (0..1) for SVG plotting.
 */
export function calculateTitrationSignal(addedVolumeML: number, equivalenceVolumeML: number): {
  phase: 'before' | 'equivalence' | 'after'
  signal: number
  percentComplete: number
} {
  const diff = addedVolumeML - equivalenceVolumeML
  // Sharp logistic jump centered at equivalence point
  const k = 2.8
  const signal = 1 / (1 + Math.exp(-k * diff))
  const percentComplete = Math.min(100, Math.max(0, (addedVolumeML / equivalenceVolumeML) * 100))

  let phase: 'before' | 'equivalence' | 'after' = 'before'
  if (Math.abs(diff) <= 0.35) {
    phase = 'equivalence'
  } else if (diff > 0.35) {
    phase = 'after'
  }

  return { phase, signal, percentComplete }
}

/**
 * Calculates analyte mass (g) and mass percent (%) from precipitation titration.
 */
export function calculatePrecipitationTitrationMassPercent(
  standardMolarity: number,
  standardVolumeML: number,
  analyteMolarMass: number,
  stoichAnalytePerStandard: number,
  sampleMassG: number
): { molesStandard: number; molesAnalyte: number; analyteMassG: number; massPercent: number } {
  if (sampleMassG <= 0) {
    throw new Error('Sample mass must be positive')
  }
  const molesStandard = standardMolarity * (standardVolumeML / 1000)
  const molesAnalyte = molesStandard * stoichAnalytePerStandard
  const analyteMassG = molesAnalyte * analyteMolarMass
  const massPercent = (analyteMassG / sampleMassG) * 100
  return { molesStandard, molesAnalyte, analyteMassG, massPercent }
}

export interface SolutionLimitingResult {
  molesSolid: number
  molesSolution: number
  limitingReactant: 'solid' | 'solution' | 'stoichiometric'
  molesProduct: number
  productMassG: number
}

/**
 * Computes limiting reactant and theoretical precipitate yield for a solid + solution reaction.
 * Default example: K3PO4(aq) + 3 AgNO3(aq) -> Ag3PO4(s) + 3 KNO3(aq)
 */
export function calculateSolutionLimitingReactant(
  solidMassMg: number,
  solidMolarMass: number,
  solidCoeff: number,
  solnVolumeML: number,
  solnMolarity: number,
  solnCoeff: number,
  productCoeff: number,
  productMolarMass: number
): SolutionLimitingResult {
  const molesSolid = (solidMassMg / 1000) / solidMolarMass
  const molesSolution = (solnVolumeML / 1000) * solnMolarity
  const rxnExtentsSolid = molesSolid / solidCoeff
  const rxnExtentsSoln = molesSolution / solnCoeff

  let limitingReactant: 'solid' | 'solution' | 'stoichiometric'
  let limitingExtent: number
  if (Math.abs(rxnExtentsSolid - rxnExtentsSoln) < 1e-9) {
    limitingReactant = 'stoichiometric'
    limitingExtent = rxnExtentsSolid
  } else if (rxnExtentsSolid < rxnExtentsSoln) {
    limitingReactant = 'solid'
    limitingExtent = rxnExtentsSolid
  } else {
    limitingReactant = 'solution'
    limitingExtent = rxnExtentsSoln
  }

  const molesProduct = limitingExtent * productCoeff
  const productMassG = molesProduct * productMolarMass

  return {
    molesSolid,
    molesSolution,
    limitingReactant,
    molesProduct,
    productMassG
  }
}
