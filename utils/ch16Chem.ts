export const KW_25C = 1.0e-14

export interface ConjugatePairItem {
  id: string
  acidFormula: string
  acidNameZh: string
  baseFormula: string
  baseNameZh: string
  acidTier: 'strong' | 'weak' | 'negligible'
  baseTier: 'negligible' | 'weak' | 'strong'
  /** Lower rank = stronger acid & weaker conjugate base */
  rank: number
}

export const CONJUGATE_LADDER: ConjugatePairItem[] = [
  { id: 'hcl', acidFormula: 'HCl', acidNameZh: '鹽酸', baseFormula: 'Cl⁻', baseNameZh: '氯離子', acidTier: 'strong', baseTier: 'negligible', rank: 1 },
  { id: 'h2so4', acidFormula: 'H₂SO₄', acidNameZh: '硫酸', baseFormula: 'HSO₄⁻', baseNameZh: '硫酸氫根', acidTier: 'strong', baseTier: 'negligible', rank: 2 },
  { id: 'hno3', acidFormula: 'HNO₃', acidNameZh: '硝酸', baseFormula: 'NO₃⁻', baseNameZh: '硝酸根', acidTier: 'strong', baseTier: 'negligible', rank: 3 },
  { id: 'h3o', acidFormula: 'H₃O⁺', acidNameZh: '水合氫離子', baseFormula: 'H₂O', baseNameZh: '水', acidTier: 'strong', baseTier: 'negligible', rank: 4 },
  { id: 'hso4', acidFormula: 'HSO₄⁻', acidNameZh: '硫酸氫根', baseFormula: 'SO₄²⁻', baseNameZh: '硫酸根', acidTier: 'weak', baseTier: 'weak', rank: 5 },
  { id: 'h3po4', acidFormula: 'H₃PO₄', acidNameZh: '磷酸', baseFormula: 'H₂PO₄⁻', baseNameZh: '磷酸二氫根', acidTier: 'weak', baseTier: 'weak', rank: 6 },
  { id: 'hf', acidFormula: 'HF', acidNameZh: '氫氟酸', baseFormula: 'F⁻', baseNameZh: '氟離子', acidTier: 'weak', baseTier: 'weak', rank: 7 },
  { id: 'ch3cooh', acidFormula: 'CH₃COOH', acidNameZh: '醋酸', baseFormula: 'CH₃COO⁻', baseNameZh: '醋酸根', acidTier: 'weak', baseTier: 'weak', rank: 8 },
  { id: 'h2co3', acidFormula: 'H₂CO₃', acidNameZh: '碳酸', baseFormula: 'HCO₃⁻', baseNameZh: '碳酸氫根', acidTier: 'weak', baseTier: 'weak', rank: 9 },
  { id: 'h2s', acidFormula: 'H₂S', acidNameZh: '硫化氫', baseFormula: 'HS⁻', baseNameZh: '硫氫根', acidTier: 'weak', baseTier: 'weak', rank: 10 },
  { id: 'h2po4', acidFormula: 'H₂PO₄⁻', acidNameZh: '磷酸二氫根', baseFormula: 'HPO₄²⁻', baseNameZh: '磷酸氫根', acidTier: 'weak', baseTier: 'weak', rank: 11 },
  { id: 'nh4', acidFormula: 'NH₄⁺', acidNameZh: '銨離子', baseFormula: 'NH₃', baseNameZh: '氨', acidTier: 'weak', baseTier: 'weak', rank: 12 },
  { id: 'hco3', acidFormula: 'HCO₃⁻', acidNameZh: '碳酸氫根', baseFormula: 'CO₃²⁻', baseNameZh: '碳酸根', acidTier: 'weak', baseTier: 'weak', rank: 13 },
  { id: 'hpo4', acidFormula: 'HPO₄²⁻', acidNameZh: '磷酸氫根', baseFormula: 'PO₄³⁻', baseNameZh: '磷酸根', acidTier: 'weak', baseTier: 'weak', rank: 14 },
  { id: 'h2o', acidFormula: 'H₂O', acidNameZh: '水', baseFormula: 'OH⁻', baseNameZh: '氫氧根', acidTier: 'negligible', baseTier: 'strong', rank: 15 },
  { id: 'oh', acidFormula: 'OH⁻', acidNameZh: '氫氧根', baseFormula: 'O²⁻', baseNameZh: '氧離子', acidTier: 'negligible', baseTier: 'strong', rank: 16 },
  { id: 'ch4', acidFormula: 'CH₄', acidNameZh: '甲烷', baseFormula: 'CH₃⁻', baseNameZh: '甲基陰離子', acidTier: 'negligible', baseTier: 'strong', rank: 17 }
]

export interface ProtonTransferPrediction {
  acidFormula: string
  baseFormula: string
  conjugateBaseFormula: string
  conjugateAcidFormula: string
  favoredDirection: 'right' | 'left' | 'equal'
  kcRelation: 'Kc > 1' | 'Kc < 1' | 'Kc = 1'
  strongerAcid: string
  strongerBase: string
  explanation: string
}

export function predictProtonTransfer(acidPairId: string, basePairId: string): ProtonTransferPrediction {
  const acidPair = CONJUGATE_LADDER.find(p => p.id === acidPairId) ?? CONJUGATE_LADDER[4]!
  const basePair = CONJUGATE_LADDER.find(p => p.id === basePairId) ?? CONJUGATE_LADDER[12]!

  if (acidPair.rank === basePair.rank) {
    return {
      acidFormula: acidPair.acidFormula,
      baseFormula: basePair.baseFormula,
      conjugateBaseFormula: acidPair.baseFormula,
      conjugateAcidFormula: basePair.acidFormula,
      favoredDirection: 'equal',
      kcRelation: 'Kc = 1',
      strongerAcid: acidPair.acidFormula,
      strongerBase: basePair.baseFormula,
      explanation: '反應物與生成物為同一組共軛酸鹼對，質子交換前後完全對稱，因此 Kc = 1。'
    }
  }

  // Forward reaction: acidPair.acid + basePair.base ⇌ acidPair.base + basePair.acid
  // Acid on left = acidPair.acid (rank = acidPair.rank)
  // Acid on right = basePair.acid (rank = basePair.rank)
  // Smaller rank = stronger acid; larger rank = stronger base.
  const forwardFavored = acidPair.rank < basePair.rank
  return {
    acidFormula: acidPair.acidFormula,
    baseFormula: basePair.baseFormula,
    conjugateBaseFormula: acidPair.baseFormula,
    conjugateAcidFormula: basePair.acidFormula,
    favoredDirection: forwardFavored ? 'right' : 'left',
    kcRelation: forwardFavored ? 'Kc > 1' : 'Kc < 1',
    strongerAcid: forwardFavored ? acidPair.acidFormula : basePair.acidFormula,
    strongerBase: forwardFavored ? basePair.baseFormula : acidPair.baseFormula,
    explanation: forwardFavored
      ? `${acidPair.acidFormula} 是比 ${basePair.acidFormula} 更強的酸，且 ${basePair.baseFormula} 是比 ${acidPair.baseFormula} 更強的鹼；質子傾向由強酸轉移給強鹼，平衡偏向右側生成物（Kc > 1）。`
      : `${basePair.acidFormula} 其實是比 ${acidPair.acidFormula} 更強的酸，且 ${acidPair.baseFormula} 是比 ${basePair.baseFormula} 更強的鹼；逆反應更能奪取質子，平衡偏向左側反應物（Kc < 1）。`
  }
}

export interface KwTemperaturePreset {
  id: string
  tempC: number
  labelZh: string
  kw: number
  noteZh: string
}

export const KW_BY_TEMPERATURE: KwTemperaturePreset[] = [
  { id: 't10', tempC: 10, labelZh: '10 °C（冰涼山泉）', kw: 2.93e-15, noteZh: '低溫抑制吸熱的自解離，Kw 變小，純水中性 pH 升至 7.27。' },
  { id: 't25', tempC: 25, labelZh: '25 °C（標準室溫）', kw: 1.0e-14, noteZh: '教科書與實驗室最常用的標準條件，中性 pH 恰好為 7.00。' },
  { id: 't37', tempC: 37, labelZh: '37 °C（人體體溫）', kw: 2.4e-14, noteZh: '在體溫下純水中性 pH 約為 6.81，因此動脈血 pH 7.40 屬微鹼性。' },
  { id: 't50', tempC: 50, labelZh: '50 °C（溫熱純水）', kw: 5.48e-14, noteZh: '升溫促進水分子自解離，[H⁺] 與 [OH⁻] 同步上升，中性 pH 降至 6.63。' },
  { id: 't100', tempC: 100, labelZh: '100 °C（沸騰純水）', kw: 5.6e-13, noteZh: '沸水中中性 pH 僅 6.13，但 [H⁺] 依然等於 [OH⁻]，純水完全沒有變酸！' }
]

export interface PhSystemState {
  hConc: number
  ohConc: number
  pH: number
  pOH: number
  pKw: number
  neutralPh: number
  classification: 'acidic' | 'neutral' | 'basic'
}

export function calcNeutralWaterState(kw: number = KW_25C): PhSystemState {
  const hConc = Math.sqrt(kw)
  const pKw = -Math.log10(kw)
  const neutralPh = pKw / 2
  return {
    hConc,
    ohConc: hConc,
    pH: neutralPh,
    pOH: neutralPh,
    pKw,
    neutralPh,
    classification: 'neutral'
  }
}

export function calcPhSystemFromPh(pH: number, kw: number = KW_25C): PhSystemState {
  const pKw = -Math.log10(kw)
  const neutralPh = pKw / 2
  const hConc = Math.pow(10, -pH)
  const ohConc = kw / hConc
  const pOH = pKw - pH
  const classification: 'acidic' | 'neutral' | 'basic' =
    Math.abs(pH - neutralPh) < 0.015 ? 'neutral' : pH < neutralPh ? 'acidic' : 'basic'
  return { hConc, ohConc, pH, pOH, pKw, neutralPh, classification }
}

export function calcPhSystemFromH(hConc: number, kw: number = KW_25C): PhSystemState {
  const safeH = Math.max(hConc, 1e-16)
  return calcPhSystemFromPh(-Math.log10(safeH), kw)
}

export function calcPhSystemFromOH(ohConc: number, kw: number = KW_25C): PhSystemState {
  const safeOH = Math.max(ohConc, 1e-16)
  const hConc = kw / safeOH
  return calcPhSystemFromH(hConc, kw)
}

export interface CommonPhSubstance {
  id: string
  nameZh: string
  nameEn: string
  pH: number
  noteZh: string
}

export const COMMON_PH_SUBSTANCES: CommonPhSubstance[] = [
  { id: 'stomach', nameZh: '胃酸', nameEn: 'Stomach acid', pH: 1.5, noteZh: '含鹽酸以活化消化酵素並殺菌' },
  { id: 'lemon', nameZh: '檸檬汁', nameEn: 'Lemon juice', pH: 2.2, noteZh: '富含檸檬酸與維生素 C' },
  { id: 'vinegar', nameZh: '白醋／可樂', nameEn: 'Vinegar / Cola', pH: 3.0, noteZh: '醋酸或磷酸帶來鮮明酸味' },
  { id: 'tomato', nameZh: '番茄汁', nameEn: 'Tomatoes', pH: 4.2, noteZh: '含蘋果酸與檸檬酸' },
  { id: 'coffee', nameZh: '黑咖啡', nameEn: 'Black coffee', pH: 5.0, noteZh: '烘焙有機酸使其呈弱酸性' },
  { id: 'rain', nameZh: '潔淨雨水', nameEn: 'Unpolluted rain', pH: 5.6, noteZh: '大氣 CO₂ 溶於水生成碳酸' },
  { id: 'milk', nameZh: '鮮奶', nameEn: 'Milk', pH: 6.5, noteZh: '接近中性的微酸乳液' },
  { id: 'water', nameZh: '純水 (25 °C)', nameEn: 'Pure water', pH: 7.0, noteZh: '[H⁺] = [OH⁻] = 1.0 × 10⁻⁷ M' },
  { id: 'blood', nameZh: '人體血液', nameEn: 'Human blood', pH: 7.4, noteZh: '必須精密維持在 7.35–7.45' },
  { id: 'seawater', nameZh: '海水', nameEn: 'Seawater', pH: 8.4, noteZh: '碳酸氫根緩衝維持微鹼性' },
  { id: 'borax', nameZh: '硼砂水溶液', nameEn: 'Borax', pH: 9.2, noteZh: '常見清潔與緩衝用鹼性鹽' },
  { id: 'lime', nameZh: '石灰水', nameEn: 'Lime water', pH: 10.5, noteZh: '氫氧化鈣稀溶液' },
  { id: 'ammonia', nameZh: '家用氨水', nameEn: 'Household ammonia', pH: 11.6, noteZh: '弱鹼 NH₃ 常用於去油污' },
  { id: 'bleach', nameZh: '家用漂白水', nameEn: 'Household bleach', pH: 12.6, noteZh: '約 5% NaClO 鹼性溶液' }
]

export interface IndicatorSpec {
  id: string
  nameZh: string
  nameEn: string
  lowPh: number
  highPh: number
  acidColorHex: string
  midColorHex: string
  baseColorHex: string
  acidColorZh: string
  midColorZh: string
  baseColorZh: string
}

export const ACID_BASE_INDICATORS: IndicatorSpec[] = [
  {
    id: 'methyl-violet',
    nameZh: '甲基紫',
    nameEn: 'Methyl violet',
    lowPh: 0.0,
    highPh: 1.6,
    acidColorHex: '#eab308',
    midColorHex: '#84cc16',
    baseColorHex: '#7c3aed',
    acidColorZh: '黃色',
    midColorZh: '黃綠色（變色中）',
    baseColorZh: '紫色'
  },
  {
    id: 'methyl-orange',
    nameZh: '甲基橙',
    nameEn: 'Methyl orange',
    lowPh: 3.1,
    highPh: 4.4,
    acidColorHex: '#ef4444',
    midColorHex: '#f97316',
    baseColorHex: '#facc15',
    acidColorZh: '紅色',
    midColorZh: '橙色（變色中）',
    baseColorZh: '黃色'
  },
  {
    id: 'methyl-red',
    nameZh: '甲基紅',
    nameEn: 'Methyl red',
    lowPh: 4.5,
    highPh: 6.0,
    acidColorHex: '#dc2626',
    midColorHex: '#f97316',
    baseColorHex: '#fde047',
    acidColorZh: '紅色',
    midColorZh: '橘黃色（變色中）',
    baseColorZh: '黃色'
  },
  {
    id: 'bromthymol-blue',
    nameZh: '溴瑞香草酚藍',
    nameEn: 'Bromthymol blue',
    lowPh: 6.0,
    highPh: 7.6,
    acidColorHex: '#facc15',
    midColorHex: '#22c55e',
    baseColorHex: '#2563eb',
    acidColorZh: '黃色',
    midColorZh: '綠色（中性附近）',
    baseColorZh: '藍色'
  },
  {
    id: 'phenolphthalein',
    nameZh: '酚酞',
    nameEn: 'Phenolphthalein',
    lowPh: 8.2,
    highPh: 10.0,
    acidColorHex: '#e2e8f0',
    midColorHex: '#f9a8d4',
    baseColorHex: '#ec4899',
    acidColorZh: '無色',
    midColorZh: '淡粉紅（變色中）',
    baseColorZh: '桃紅色'
  },
  {
    id: 'alizarin-yellow',
    nameZh: '茜素黃 R',
    nameEn: 'Alizarin yellow R',
    lowPh: 10.1,
    highPh: 12.0,
    acidColorHex: '#fde047',
    midColorHex: '#f97316',
    baseColorHex: '#dc2626',
    acidColorZh: '黃色',
    midColorZh: '橙紅色（變色中）',
    baseColorZh: '紅色'
  }
]

export function getIndicatorAppearance(indicator: IndicatorSpec, pH: number): {
  state: 'acid' | 'transition' | 'base'
  colorHex: string
  colorZh: string
} {
  if (pH <= indicator.lowPh) {
    return { state: 'acid', colorHex: indicator.acidColorHex, colorZh: indicator.acidColorZh }
  }
  if (pH >= indicator.highPh) {
    return { state: 'base', colorHex: indicator.baseColorHex, colorZh: indicator.baseColorZh }
  }
  return { state: 'transition', colorHex: indicator.midColorHex, colorZh: indicator.midColorZh }
}

export interface StrongSpeciesPreset {
  id: string
  formula: string
  nameZh: string
  nameEn: string
  kind: 'acid' | 'base'
  equivalents: number
  equation: string
  noteZh: string
}

export const STRONG_SPECIES_PRESETS: StrongSpeciesPreset[] = [
  { id: 'hcl', formula: 'HCl', nameZh: '鹽酸', nameEn: 'Hydrochloric acid', kind: 'acid', equivalents: 1, equation: 'HCl(aq) → H⁺(aq) + Cl⁻(aq)', noteZh: '最常見的一元強酸，完全解離成 H⁺ 與 Cl⁻。' },
  { id: 'hno3', formula: 'HNO₃', nameZh: '硝酸', nameEn: 'Nitric acid', kind: 'acid', equivalents: 1, equation: 'HNO₃(aq) → H⁺(aq) + NO₃⁻(aq)', noteZh: '具氧化性的一元強酸，工業肥料重要原料。' },
  { id: 'hclo4', formula: 'HClO₄', nameZh: '過氯酸', nameEn: 'Perchloric acid', kind: 'acid', equivalents: 1, equation: 'HClO₄(aq) → H⁺(aq) + ClO₄⁻(aq)', noteZh: '七大強酸中酸性極強的一元含氧酸。' },
  { id: 'naoh', formula: 'NaOH', nameZh: '氫氧化鈉', nameEn: 'Sodium hydroxide', kind: 'base', equivalents: 1, equation: 'NaOH(aq) → Na⁺(aq) + OH⁻(aq)', noteZh: '鹼金屬強鹼，每莫耳釋放 1 莫耳 OH⁻。' },
  { id: 'caoh2', formula: 'Ca(OH)₂', nameZh: '氫氧化鈣', nameEn: 'Calcium hydroxide', kind: 'base', equivalents: 2, equation: 'Ca(OH)₂(aq) → Ca²⁺(aq) + 2 OH⁻(aq)', noteZh: '重鹼土金屬強鹼，溶解度雖有限但溶入部分完全解離，每莫耳釋放 2 莫耳 OH⁻！' },
  { id: 'na2o', formula: 'Na₂O', nameZh: '氧化鈉', nameEn: 'Sodium oxide', kind: 'base', equivalents: 2, equation: 'Na₂O(s) + H₂O(l) → 2 Na⁺(aq) + 2 OH⁻(aq)', noteZh: '離子氧化物中的 O²⁻ 會與水劇烈放熱反應，每莫耳 Na₂O 產生 2 莫耳 OH⁻。' }
]

export interface StrongSolutionResult {
  effectiveConc: number
  naivePh: number
  exactPh: number
  pOH: number
  hConc: number
  ohConc: number
  waterCorrectionNeeded: boolean
}

export function calcStrongSolutionPh(
  kind: 'acid' | 'base',
  molarity: number,
  equivalents: number,
  kw: number = KW_25C
): StrongSolutionResult {
  const C = Math.max(molarity * equivalents, 1e-12)
  const waterCorrectionNeeded = C <= 1e-6

  if (kind === 'acid') {
    const naivePh = -Math.log10(C)
    // Exact charge balance: [H+] = C + Kw/[H+] => [H+]^2 - C[H+] - Kw = 0
    const hConc = (C + Math.sqrt(C * C + 4 * kw)) / 2
    const ohConc = kw / hConc
    const exactPh = -Math.log10(hConc)
    const pOH = -Math.log10(ohConc)
    return { effectiveConc: C, naivePh, exactPh, pOH, hConc, ohConc, waterCorrectionNeeded }
  } else {
    const naivePoh = -Math.log10(C)
    const naivePh = -Math.log10(kw) - naivePoh
    // Exact charge balance: [OH-] = C + Kw/[OH-] => [OH-]^2 - C[OH-] - Kw = 0
    const ohConc = (C + Math.sqrt(C * C + 4 * kw)) / 2
    const hConc = kw / ohConc
    const exactPh = -Math.log10(hConc)
    const pOH = -Math.log10(ohConc)
    return { effectiveConc: C, naivePh, exactPh, pOH, hConc, ohConc, waterCorrectionNeeded }
  }
}

export interface WeakAcidPreset {
  id: string
  formula: string
  conjugateBase: string
  nameZh: string
  nameEn: string
  ka: number
  noteZh: string
}

export const WEAK_ACIDS: WeakAcidPreset[] = [
  { id: 'hclo2', formula: 'HClO₂', conjugateBase: 'ClO₂⁻', nameZh: '亞氯酸', nameEn: 'Chlorous acid', ka: 1.0e-2, noteZh: 'Ka 較大，幾乎所有常見濃度下皆超過 5% 門檻，必須用二次公式求解。' },
  { id: 'hf', formula: 'HF', conjugateBase: 'F⁻', nameZh: '氫氟酸', nameEn: 'Hydrofluoric acid', ka: 6.8e-4, noteZh: '0.10 M 時解離約 7.9%，正好是檢驗 5% 近似法失效的經典例子。' },
  { id: 'hno2', formula: 'HNO₂', conjugateBase: 'NO₂⁻', nameZh: '亞硝酸', nameEn: 'Nitrous acid', ka: 4.5e-4, noteZh: '中等強度的弱酸，0.035 M 時解離率約 11%。' },
  { id: 'hcooh', formula: 'HCOOH', conjugateBase: 'HCOO⁻', nameZh: '甲酸（蟻酸）', nameEn: 'Formic acid', ka: 1.8e-4, noteZh: '螞蟻防禦液中的有機酸，0.10 M 時 pH ≈ 2.38。' },
  { id: 'benzoic', formula: 'C₆H₅COOH', conjugateBase: 'C₆H₅COO⁻', nameZh: '苯甲酸', nameEn: 'Benzoic acid', ka: 6.3e-5, noteZh: '食品防腐劑苯甲酸鈉的母體弱酸。' },
  { id: 'acetic', formula: 'CH₃COOH', conjugateBase: 'CH₃COO⁻', nameZh: '醋酸（乙酸）', nameEn: 'Acetic acid', ka: 1.8e-5, noteZh: '食醋的主要成分，0.30 M 時解離率僅 0.77%，5% 近似法極精準。' },
  { id: 'hocl', formula: 'HOCl', conjugateBase: 'OCl⁻', nameZh: '次氯酸', nameEn: 'Hypochlorous acid', ka: 3.0e-8, noteZh: '消毒殺菌的活性成分，酸性相當微弱。' },
  { id: 'hcn', formula: 'HCN', conjugateBase: 'CN⁻', nameZh: '氫氰酸', nameEn: 'Hydrocyanic acid', ka: 4.9e-10, noteZh: '極弱酸，0.20 M 溶液的 pH 高達 5.00。' }
]

export interface WeakEquilibriumResult {
  xApprox: number
  xExact: number
  pctApprox: number
  pctExact: number
  pHApprox: number
  pHExact: number
  pOHExact: number
  eqUndissociated: number
  approxValid: boolean
}

export function solveWeakAcidEquilibrium(ka: number, initialConc: number, kw: number = KW_25C): WeakEquilibriumResult {
  const C = Math.max(initialConc, 1e-6)
  const xApprox = Math.sqrt(ka * C)
  const pctApprox = (xApprox / C) * 100
  const xExact = (-ka + Math.sqrt(ka * ka + 4 * ka * C)) / 2
  const pctExact = (xExact / C) * 100
  const pHApprox = -Math.log10(xApprox)
  const pHExact = -Math.log10(xExact)
  const pOHExact = -Math.log10(kw) - pHExact
  const eqUndissociated = Math.max(0, C - xExact)
  return {
    xApprox,
    xExact,
    pctApprox,
    pctExact,
    pHApprox,
    pHExact,
    pOHExact,
    eqUndissociated,
    approxValid: pctApprox <= 5.0
  }
}

export function calcKaFromPh(initialConc: number, pH: number): {
  hConc: number
  eqHA: number
  kaExact: number
  kaApprox: number
  percentIonization: number
} {
  const hConc = Math.pow(10, -pH)
  const eqHA = Math.max(1e-12, initialConc - hConc)
  const kaExact = (hConc * hConc) / eqHA
  const kaApprox = (hConc * hConc) / initialConc
  const percentIonization = (hConc / initialConc) * 100
  return { hConc, eqHA, kaExact, kaApprox, percentIonization }
}

export function buildPercentIonizationCurve(ka: number, maxConc = 0.20, steps = 40): Array<{ conc: number; pct: number }> {
  const points: Array<{ conc: number; pct: number }> = []
  const minConc = 0.002
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    // Use quadratic spacing so low-concentration steep rise is smooth
    const conc = minConc + (maxConc - minConc) * t * t
    const res = solveWeakAcidEquilibrium(ka, conc)
    points.push({ conc, pct: res.pctExact })
  }
  return points
}

export interface PolyproticAcidPreset {
  id: string
  nameZh: string
  nameEn: string
  formula: string
  species: string[]
  kaList: number[]
  noteZh: string
}

export const POLYPROTIC_ACIDS: PolyproticAcidPreset[] = [
  {
    id: 'h3po4',
    nameZh: '磷酸',
    nameEn: 'Phosphoric acid',
    formula: 'H₃PO₄',
    species: ['H₃PO₄', 'H₂PO₄⁻', 'HPO₄²⁻', 'PO₄³⁻'],
    kaList: [7.5e-3, 6.2e-8, 4.2e-13],
    noteZh: '三步 pKa（2.12、7.21、12.67）間隔超過 5 個 pH 單位，各物種主導區間涇渭分明。'
  },
  {
    id: 'h2co3',
    nameZh: '碳酸',
    nameEn: 'Carbonic acid',
    formula: 'H₂CO₃',
    species: ['H₂CO₃', 'HCO₃⁻', 'CO₃²⁻'],
    kaList: [4.3e-7, 5.6e-11],
    noteZh: '二氧化碳溶於水形成碳酸，在人體血液（pH 7.4）中主要以碳酸氫根 HCO₃⁻ 形式存在。'
  },
  {
    id: 'h2so3',
    nameZh: '亞硫酸',
    nameEn: 'Sulfurous acid',
    formula: 'H₂SO₃',
    species: ['H₂SO₃', 'HSO₃⁻', 'SO₃²⁻'],
    kaList: [1.7e-2, 6.4e-8],
    noteZh: 'Ka1 與 Ka2 相差超過 10⁵ 倍，計算溶液 pH 時幾乎完全由第一步解離決定。'
  },
  {
    id: 'citric',
    nameZh: '檸檬酸',
    nameEn: 'Citric acid',
    formula: 'H₃C₆H₅O₇',
    species: ['H₃Cit', 'H₂Cit⁻', 'HCit²⁻', 'Cit³⁻'],
    kaList: [7.4e-4, 1.7e-5, 4.0e-7],
    noteZh: '柑橘酸味的來源，三個 pKa（3.13、4.77、6.40）非常接近，在弱酸區會出現多物種共存。'
  },
  {
    id: 'oxalic',
    nameZh: '草酸',
    nameEn: 'Oxalic acid',
    formula: 'H₂C₂O₄',
    species: ['H₂C₂O₄', 'HC₂O₄⁻', 'C₂O₄²⁻'],
    kaList: [5.9e-2, 6.4e-5],
    noteZh: '常見於菠菜與除鏽劑中的雙羧酸，第一步酸性相當強（pKa1 = 1.23）。'
  }
]

export function calcPolyproticSpeciation(pH: number, kaList: number[]): number[] {
  const H = Math.pow(10, -pH)
  if (kaList.length === 2) {
    const [k1, k2] = kaList as [number, number]
    const denom = H * H + k1 * H + k1 * k2
    return [(H * H) / denom, (k1 * H) / denom, (k1 * k2) / denom]
  }
  if (kaList.length === 3) {
    const [k1, k2, k3] = kaList as [number, number, number]
    const denom = H * H * H + k1 * H * H + k1 * k2 * H + k1 * k2 * k3
    return [
      (H * H * H) / denom,
      (k1 * H * H) / denom,
      (k1 * k2 * H) / denom,
      (k1 * k2 * k3) / denom
    ]
  }
  const k1 = kaList[0] ?? 1e-5
  const denom = H + k1
  return [H / denom, k1 / denom]
}

export function solveDiproticSolution(ka1: number, ka2: number, initialConc: number): {
  hConc: number
  pH: number
  firstConjugateConc: number
  secondConjugateConc: number
  step2Negligible: boolean
} {
  const step1 = solveWeakAcidEquilibrium(ka1, initialConc)
  const step2Negligible = ka1 / ka2 >= 1000
  // When Ka1 >> Ka2, [A2-] ≈ Ka2 because [H+] ≈ [HA-]
  const secondConjugateConc = ka2
  return {
    hConc: step1.xExact,
    pH: step1.pHExact,
    firstConjugateConc: step1.xExact,
    secondConjugateConc,
    step2Negligible
  }
}

export interface WeakBasePreset {
  id: string
  formula: string
  conjugateAcid: string
  nameZh: string
  nameEn: string
  category: 'amine' | 'anion'
  kb: number
  noteZh: string
}

export const WEAK_BASES: WeakBasePreset[] = [
  { id: 'ch3nh2', formula: 'CH₃NH₂', conjugateAcid: 'CH₃NH₃⁺', nameZh: '甲胺', nameEn: 'Methylamine', category: 'amine', kb: 4.4e-4, noteZh: '魚腥味的主要揮發性胺類，擠上檸檬汁可轉為無味的銨鹽。' },
  { id: 'co3', formula: 'CO₃²⁻', conjugateAcid: 'HCO₃⁻', nameZh: '碳酸根', nameEn: 'Carbonate ion', category: 'anion', kb: 1.8e-4, noteZh: '洗滌鹼（Na₂CO₃）呈明顯鹼性的主因。' },
  { id: 'nh3', formula: 'NH₃', conjugateAcid: 'NH₄⁺', nameZh: '氨', nameEn: 'Ammonia', category: 'amine', kb: 1.8e-5, noteZh: '最經典的弱鹼，氮原子上的孤對電子可從水分子奪取質子。' },
  { id: 'clo', formula: 'ClO⁻', conjugateAcid: 'HClO', nameZh: '次氯酸根', nameEn: 'Hypochlorite ion', category: 'anion', kb: 3.3e-7, noteZh: '家用漂白水（NaClO）呈強鹼性（pH 10.5–12.6）的原因。' },
  { id: 'honh2', formula: 'HONH₂', conjugateAcid: 'HONH₃⁺', nameZh: '羥胺', nameEn: 'Hydroxylamine', category: 'amine', kb: 1.1e-8, noteZh: '雖然 N 與 O 都有孤對電子，但由氮原子接受質子較穩定。' },
  { id: 'c5h5n', formula: 'C₅H₅N', conjugateAcid: 'C₅H₅NH⁺', nameZh: '吡啶', nameEn: 'Pyridine', category: 'amine', kb: 1.7e-9, noteZh: '含氮芳香環弱鹼，常用作有機合成溶劑與催化鹼。' },
  { id: 'ch3coo', formula: 'CH₃COO⁻', conjugateAcid: 'CH₃COOH', nameZh: '醋酸根', nameEn: 'Acetate ion', category: 'anion', kb: 5.6e-10, noteZh: '醋酸的共軛鹼，可由 Kw / Ka(CH₃COOH) 推算得知。' },
  { id: 'f', formula: 'F⁻', conjugateAcid: 'HF', nameZh: '氟離子', nameEn: 'Fluoride ion', category: 'anion', kb: 1.5e-11, noteZh: '氫氟酸的共軛鹼，使氟化鈉水溶液呈微鹼性。' }
]

export function solveWeakBaseEquilibrium(kb: number, initialConc: number, kw: number = KW_25C): WeakEquilibriumResult {
  const C = Math.max(initialConc, 1e-6)
  const pKw = -Math.log10(kw)
  const xApprox = Math.sqrt(kb * C)
  const pctApprox = (xApprox / C) * 100
  const xExact = (-kb + Math.sqrt(kb * kb + 4 * kb * C)) / 2
  const pctExact = (xExact / C) * 100
  const pOHApprox = -Math.log10(xApprox)
  const pOHExact = -Math.log10(xExact)
  const pHApprox = pKw - pOHApprox
  const pHExact = pKw - pOHExact
  const eqUndissociated = Math.max(0, C - xExact)
  return {
    xApprox,
    xExact,
    pctApprox,
    pctExact,
    pHApprox,
    pHExact,
    pOHExact,
    eqUndissociated,
    approxValid: pctApprox <= 5.0
  }
}

export function calcConjugatePairConstants(pKa: number, pKw = 14.0): {
  pKa: number
  pKb: number
  ka: number
  kb: number
} {
  const clampedPka = Math.min(Math.max(pKa, 0), pKw)
  const pKb = pKw - clampedPka
  return {
    pKa: clampedPka,
    pKb,
    ka: Math.pow(10, -clampedPka),
    kb: Math.pow(10, -pKb)
  }
}

export interface SaltIonOption {
  id: string
  formula: string
  nameZh: string
  role: 'neutral' | 'acidic' | 'basic' | 'amphiprotic'
  ka?: number
  kb?: number
  hydrolysisEq: string
  noteZh: string
}

export const SALT_CATIONS: SaltIonOption[] = [
  { id: 'na', formula: 'Na⁺', nameZh: '鈉離子（第 1 族）', role: 'neutral', hydrolysisEq: '不與水發生水解（旁觀離子）', noteZh: '電荷低、半徑大，不影響溶液 pH。' },
  { id: 'ca', formula: 'Ca²⁺', nameZh: '鈣離子（重第 2 族）', role: 'neutral', hydrolysisEq: '不與水發生水解（旁觀離子）', noteZh: '強鹼 Ca(OH)₂ 的陽離子，對 pH 幾乎無影響。' },
  { id: 'nh4', formula: 'NH₄⁺', nameZh: '銨離子', role: 'acidic', ka: 5.6e-10, hydrolysisEq: 'NH₄⁺(aq) + H₂O(l) ⇌ NH₃(aq) + H₃O⁺(aq)', noteZh: '弱鹼 NH₃ 的共軛酸，會釋放 H₃O⁺ 使溶液呈酸性。' },
  { id: 'ch3nh3', formula: 'CH₃NH₃⁺', nameZh: '甲銨離子', role: 'acidic', ka: 2.3e-11, hydrolysisEq: 'CH₃NH₃⁺(aq) + H₂O(l) ⇌ CH₃NH₂(aq) + H₃O⁺(aq)', noteZh: '弱鹼甲胺的共軛酸，釋放質子呈弱酸性。' },
  { id: 'zn2', formula: 'Zn²⁺', nameZh: '鋅離子（過渡金屬）', role: 'acidic', ka: 2.5e-10, hydrolysisEq: '[Zn(H₂O)₆]²⁺ + H₂O ⇌ [Zn(H₂O)₅OH]⁺ + H₃O⁺', noteZh: '較小的 2+ 金屬離子，水合後呈微酸性。' },
  { id: 'al3', formula: 'Al³⁺', nameZh: '鋁離子（高價小陽離子）', role: 'acidic', ka: 1.4e-5, hydrolysisEq: '[Al(H₂O)₆]³⁺ + H₂O ⇌ [Al(H₂O)₅OH]²⁺ + H₃O⁺', noteZh: '硫酸鋁能讓土壤酸化並讓繡球花開出藍花的幕後推手！' },
  { id: 'fe3', formula: 'Fe³⁺', nameZh: '鐵(III)離子（高價小陽離子）', role: 'acidic', ka: 6.3e-3, hydrolysisEq: '[Fe(H₂O)₆]³⁺ + H₂O ⇌ [Fe(H₂O)₅OH]²⁺ + H₃O⁺', noteZh: '3+ 高正電荷強力極化水分子 O–H 鍵，酸性堪比亞硝酸！' }
]

export const SALT_ANIONS: SaltIonOption[] = [
  { id: 'cl', formula: 'Cl⁻', nameZh: '氯離子（強酸共軛鹼）', role: 'neutral', hydrolysisEq: '不與水發生水解（旁觀離子）', noteZh: '強酸 HCl 的共軛鹼，鹼性可忽略。' },
  { id: 'no3', formula: 'NO₃⁻', nameZh: '硝酸根（強酸共軛鹼）', role: 'neutral', hydrolysisEq: '不與水發生水解（旁觀離子）', noteZh: '強酸 HNO₃ 的共軛鹼，不影響 pH。' },
  { id: 'f', formula: 'F⁻', nameZh: '氟離子（弱酸共軛鹼）', role: 'basic', kb: 1.5e-11, hydrolysisEq: 'F⁻(aq) + H₂O(l) ⇌ HF(aq) + OH⁻(aq)', noteZh: '弱酸 HF 的共軛鹼，水解產生微量 OH⁻。' },
  { id: 'ch3coo', formula: 'CH₃COO⁻', nameZh: '醋酸根（弱酸共軛鹼）', role: 'basic', kb: 5.6e-10, hydrolysisEq: 'CH₃COO⁻(aq) + H₂O(l) ⇌ CH₃COOH(aq) + OH⁻(aq)', noteZh: '弱酸醋酸的共軛鹼，使醋酸鈉溶液呈鹼性。' },
  { id: 'clo', formula: 'ClO⁻', nameZh: '次氯酸根（弱酸共軛鹼）', role: 'basic', kb: 3.3e-7, hydrolysisEq: 'ClO⁻(aq) + H₂O(l) ⇌ HClO(aq) + OH⁻(aq)', noteZh: '漂白水的主要陰離子，呈明顯鹼性。' },
  { id: 'co3', formula: 'CO₃²⁻', nameZh: '碳酸根（弱酸共軛鹼）', role: 'basic', kb: 1.8e-4, hydrolysisEq: 'CO₃²⁻(aq) + H₂O(l) ⇌ HCO₃⁻(aq) + OH⁻(aq)', noteZh: '水解能力強，使碳酸鈉／碳酸鉀溶液呈強鹼性。' },
  { id: 'h2po4', formula: 'H₂PO₄⁻', nameZh: '磷酸二氫根（兩性陰離子）', role: 'amphiprotic', ka: 6.2e-8, kb: 1.3e-12, hydrolysisEq: 'Ka = 6.2×10⁻⁸ > Kb = 1.3×10⁻¹² → 偏酸性', noteZh: '解離出 H⁺ 的能力遠勝水解出 OH⁻，故溶液呈酸性。' },
  { id: 'hpo4', formula: 'HPO₄²⁻', nameZh: '磷酸氫根（兩性陰離子）', role: 'amphiprotic', ka: 4.2e-13, kb: 1.6e-7, hydrolysisEq: 'Kb = 1.6×10⁻⁷ > Ka = 4.2×10⁻¹³ → 偏鹼性', noteZh: '水解產生 OH⁻ 的傾向高出 10⁵ 倍，故 Na₂HPO₄ 呈鹼性。' },
  { id: 'hco3', formula: 'HCO₃⁻', nameZh: '碳酸氫根（兩性陰離子）', role: 'amphiprotic', ka: 5.6e-11, kb: 2.3e-8, hydrolysisEq: 'Kb = 2.3×10⁻⁸ > Ka = 5.6×10⁻¹¹ → 偏鹼性', noteZh: '小蘇打（NaHCO₃）水溶液呈弱鹼性（pH ≈ 8.3）。' }
]

export interface SaltHydrolysisEvaluation {
  cation: SaltIonOption
  anion: SaltIonOption
  category: 'neutral' | 'basic' | 'acidic' | 'both' | 'amphiprotic'
  result: 'acidic' | 'neutral' | 'basic'
  approxPh: number
  summaryZh: string
}

export function evaluateSaltSolution(cationId: string, anionId: string, conc = 0.10): SaltHydrolysisEvaluation {
  const cation = SALT_CATIONS.find(c => c.id === cationId) ?? SALT_CATIONS[0]!
  const anion = SALT_ANIONS.find(a => a.id === anionId) ?? SALT_ANIONS[0]!

  // Case 1: Neutral cation + Neutral anion
  if (cation.role === 'neutral' && anion.role === 'neutral') {
    return {
      cation,
      anion,
      category: 'neutral',
      result: 'neutral',
      approxPh: 7.0,
      summaryZh: `${cation.formula} 與 ${anion.formula} 皆為旁觀離子，不與水發生水解，因此 25 °C 下溶液維持中性（pH = 7.00）。`
    }
  }

  // Case 2: Neutral cation + Basic anion
  if (cation.role === 'neutral' && anion.role === 'basic') {
    const res = solveWeakBaseEquilibrium(anion.kb!, conc)
    return {
      cation,
      anion,
      category: 'basic',
      result: 'basic',
      approxPh: res.pHExact,
      summaryZh: `${cation.formula} 不水解，但 ${anion.formula} 是弱酸共軛鹼（Kb = ${formatCh16Sci(anion.kb!)}），會從水奪取質子產生 OH⁻，溶液呈鹼性。`
    }
  }

  // Case 3: Neutral cation + Amphiprotic anion
  if (cation.role === 'neutral' && anion.role === 'amphiprotic') {
    const ka = anion.ka!
    const kb = anion.kb!
    const kaConj = KW_25C / kb
    // Approximate pH of amphiprotic salt ≈ 0.5 * (pKa_conj + pKa_self)
    const approxPh = 0.5 * (-Math.log10(kaConj) + -Math.log10(ka))
    const isAcidic = ka > kb
    return {
      cation,
      anion,
      category: 'amphiprotic',
      result: isAcidic ? 'acidic' : 'basic',
      approxPh,
      summaryZh: `${anion.formula} 為兩性陰離子：Ka = ${formatCh16Sci(ka)}、Kb = ${formatCh16Sci(kb)}。由於 ${isAcidic ? 'Ka > Kb，釋放質子占優勢，溶液呈酸性' : 'Kb > Ka，接受質子產生 OH⁻ 占優勢，溶液呈鹼性'}。`
    }
  }

  // Case 4: Acidic cation + Neutral anion
  if (cation.role === 'acidic' && anion.role === 'neutral') {
    const res = solveWeakAcidEquilibrium(cation.ka!, conc)
    return {
      cation,
      anion,
      category: 'acidic',
      result: 'acidic',
      approxPh: res.pHExact,
      summaryZh: `${anion.formula} 為旁觀離子，而 ${cation.formula} 具酸性（Ka = ${formatCh16Sci(cation.ka!)}），會釋放 H₃O⁺ 使溶液呈酸性。`
    }
  }

  // Case 5: Both hydrolyze (acidic cation + basic or amphiprotic anion)
  const kaCat = cation.ka!
  const kbAn = anion.kb ?? 0
  const kaAn = anion.ka ?? 0

  if (anion.role === 'amphiprotic' && kaAn > kbAn) {
    const res = solveWeakAcidEquilibrium(Math.max(kaCat, kaAn), conc)
    return {
      cation,
      anion,
      category: 'both',
      result: 'acidic',
      approxPh: res.pHExact,
      summaryZh: `陽離子 ${cation.formula} 與兩性陰離子 ${anion.formula} 皆偏向釋放質子，雙重酸性作用使溶液明確呈酸性。`
    }
  }

  const ratio = kaCat / Math.max(kbAn, 1e-18)
  const result: 'acidic' | 'neutral' | 'basic' =
    Math.abs(Math.log10(ratio)) < 0.08 ? 'neutral' : kaCat > kbAn ? 'acidic' : 'basic'
  // Approximate pH of weak-acid-weak-base salt: pH ≈ 7 + 0.5*(pKa_anion_conj - pKb_cation_conj) = 0.5*(pKa_cat + pKa_an_conj)
  const pKaCat = -Math.log10(kaCat)
  const pKaAnConj = 14 + Math.log10(Math.max(kbAn, 1e-18))
  const approxPh = 0.5 * (pKaCat + pKaAnConj)

  return {
    cation,
    anion,
    category: 'both',
    result,
    approxPh,
    summaryZh: `兩離子同時水解！比較陽離子 Ka = ${formatCh16Sci(kaCat)} 與陰離子 Kb = ${formatCh16Sci(kbAn)}：${
      result === 'neutral'
        ? '兩者水解能力幾乎相等，溶液接近中性。'
        : result === 'acidic'
          ? '陽離子 Ka > 陰離子 Kb，產生的 H₃O⁺ 較多，溶液呈酸性。'
          : '陰離子 Kb > 陽離子 Ka，產生的 OH⁻ 較多，溶液呈鹼性。'
    }`
  }
}

const SUPERSCRIPT_MAP: Record<string, string> = {
  '-': '⁻',
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹'
}

export function formatCh16Sci(val: number, decimals = 1): string {
  if (!Number.isFinite(val) || val === 0) return '0'
  const exp = Math.floor(Math.log10(Math.abs(val)))
  const mantissa = val / Math.pow(10, exp)
  const expStr = String(exp)
    .split('')
    .map(ch => SUPERSCRIPT_MAP[ch] ?? ch)
    .join('')
  return `${mantissa.toFixed(decimals)} × 10${expStr}`
}
