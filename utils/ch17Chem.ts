// Chapter 17: Additional Aspects of Aqueous Equilibria
// Pure TypeScript chemistry calculation engine (zero Vue/DOM dependencies)

export const KW = 1.0e-14

// ─── Formatting Helpers ──────────────────────────────────────────────────────

export function formatCh17Sci(value: number, digits = 2): string {
  if (!Number.isFinite(value)) return '—'
  if (value === 0) return '0'
  const abs = Math.abs(value)
  if (abs >= 0.01 && abs < 1000) {
    return Number(value.toPrecision(digits + 1)).toString()
  }
  const exp = Math.floor(Math.log10(abs))
  const mantissa = value / Math.pow(10, exp)
  return `${mantissa.toFixed(digits)} × 10^${exp}`
}

export function formatSciHtml(value: number, digits = 2): string {
  if (!Number.isFinite(value)) return '—'
  if (value === 0) return '0'
  const abs = Math.abs(value)
  if (abs >= 0.005 && abs < 1000) {
    return value.toFixed(digits)
  }
  const exp = Math.floor(Math.log10(abs))
  const mantissa = value / Math.pow(10, exp)
  return `${mantissa.toFixed(digits)} × 10<sup>${exp}</sup>`
}

// ─── 1. Common-Ion Effect ────────────────────────────────────────────────────

export interface CommonIonResult {
  pureHPlus: number
  purePH: number
  purePercentIonization: number
  commonHPlusExact: number
  commonPHExact: number
  commonPHApprox: number
  commonPercentIonization: number
  suppressionFactor: number
  commonIonConcEq: number
  weakSpeciesConcEq: number
}

/**
 * Weak acid HA (Ka) with added conjugate base salt NaA (common ion A-).
 */
export function solveWeakAcidWithConjugateSalt(
  ka: number,
  acidConc: number,
  saltConc: number
): CommonIonResult {
  // Pure weak acid: x^2 + Ka*x - Ka*C = 0
  const pureHPlus = (-ka + Math.sqrt(ka * ka + 4 * ka * acidConc)) / 2
  const purePH = -Math.log10(Math.max(pureHPlus, 1e-14))
  const purePercentIonization = acidConc > 0 ? (pureHPlus / acidConc) * 100 : 0

  // With common ion A- (saltConc): x(saltConc + x)/(acidConc - x) = Ka
  // x^2 + (saltConc + Ka)*x - Ka*acidConc = 0
  const b = saltConc + ka
  const c = -ka * acidConc
  const commonHPlusExact = (-b + Math.sqrt(b * b - 4 * c)) / 2
  const commonPHExact = -Math.log10(Math.max(commonHPlusExact, 1e-14))

  const approxHPlus = saltConc > 0 ? ka * (acidConc / saltConc) : pureHPlus
  const commonPHApprox = -Math.log10(Math.max(approxHPlus, 1e-14))

  const commonPercentIonization = acidConc > 0 ? (commonHPlusExact / acidConc) * 100 : 0
  const suppressionFactor = commonPercentIonization > 0 ? purePercentIonization / commonPercentIonization : 1

  return {
    pureHPlus,
    purePH,
    purePercentIonization,
    commonHPlusExact,
    commonPHExact,
    commonPHApprox,
    commonPercentIonization,
    suppressionFactor,
    commonIonConcEq: saltConc + commonHPlusExact,
    weakSpeciesConcEq: Math.max(0, acidConc - commonHPlusExact)
  }
}

export interface WeakAcidStrongAcidResult {
  pureAnionConc: number
  purePH: number
  purePercentIonization: number
  commonAnionConcExact: number
  commonAnionConcApprox: number
  commonPH: number
  commonPercentIonization: number
  suppressionFactor: number
}

/**
 * Weak acid HA (Ka) in presence of strong acid HCl (common ion H+).
 * Example: 0.20 M HF + 0.10 M HCl -> [F-] = 1.4e-3 M, pH = 1.00.
 */
export function solveWeakAcidWithStrongAcid(
  ka: number,
  weakAcidConc: number,
  strongAcidConc: number
): WeakAcidStrongAcidResult {
  const pureAnionConc = (-ka + Math.sqrt(ka * ka + 4 * ka * weakAcidConc)) / 2
  const purePH = -Math.log10(Math.max(pureAnionConc, 1e-14))
  const purePercentIonization = weakAcidConc > 0 ? (pureAnionConc / weakAcidConc) * 100 : 0

  // (strongAcidConc + x) * x / (weakAcidConc - x) = Ka
  // x^2 + (strongAcidConc + Ka)*x - Ka*weakAcidConc = 0
  const b = strongAcidConc + ka
  const c = -ka * weakAcidConc
  const commonAnionConcExact = (-b + Math.sqrt(b * b - 4 * c)) / 2
  const commonAnionConcApprox = strongAcidConc > 0 ? (ka * weakAcidConc) / strongAcidConc : pureAnionConc
  const totalHPlus = strongAcidConc + commonAnionConcExact
  const commonPH = -Math.log10(Math.max(totalHPlus, 1e-14))
  const commonPercentIonization = weakAcidConc > 0 ? (commonAnionConcExact / weakAcidConc) * 100 : 0
  const suppressionFactor = commonPercentIonization > 0 ? purePercentIonization / commonPercentIonization : 1

  return {
    pureAnionConc,
    purePH,
    purePercentIonization,
    commonAnionConcExact,
    commonAnionConcApprox,
    commonPH,
    commonPercentIonization,
    suppressionFactor
  }
}

export interface WeakBaseCommonIonResult {
  pureOH: number
  purePH: number
  purePercentIonization: number
  commonOHExact: number
  commonPHExact: number
  commonPercentIonization: number
  suppressionFactor: number
}

/**
 * Weak base B (Kb) with conjugate acid salt BH+Cl- (common ion BH+).
 * Example: NH3 + NH4Cl.
 */
export function solveWeakBaseWithConjugateSalt(
  kb: number,
  baseConc: number,
  saltConc: number
): WeakBaseCommonIonResult {
  const pureOH = (-kb + Math.sqrt(kb * kb + 4 * kb * baseConc)) / 2
  const purePH = 14 + Math.log10(Math.max(pureOH, 1e-14))
  const purePercentIonization = baseConc > 0 ? (pureOH / baseConc) * 100 : 0

  const b = saltConc + kb
  const c = -kb * baseConc
  const commonOHExact = (-b + Math.sqrt(b * b - 4 * c)) / 2
  const commonPHExact = 14 + Math.log10(Math.max(commonOHExact, 1e-14))
  const commonPercentIonization = baseConc > 0 ? (commonOHExact / baseConc) * 100 : 0
  const suppressionFactor = commonPercentIonization > 0 ? purePercentIonization / commonPercentIonization : 1

  return {
    pureOH,
    purePH,
    purePercentIonization,
    commonOHExact,
    commonPHExact,
    commonPercentIonization,
    suppressionFactor
  }
}

// ─── 2. Buffers & Henderson–Hasselbalch ──────────────────────────────────────

export interface BufferSystem {
  id: string
  nameZh: string
  acidFormula: string
  baseFormula: string
  ka: number
  pKa: number
  useCaseZh: string
}

export const BUFFER_SYSTEMS: BufferSystem[] = [
  {
    id: 'hf',
    nameZh: '氫氟酸／氟離子',
    acidFormula: 'HF',
    baseFormula: 'F⁻',
    ka: 6.8e-4,
    pKa: 3.17,
    useCaseZh: '酸性蝕刻與工業 pH 控制（約 pH 2.2–4.2）'
  },
  {
    id: 'lactic',
    nameZh: '乳酸／乳酸根',
    acidFormula: 'HC₃H₅O₃',
    baseFormula: 'C₃H₅O₃⁻',
    ka: 1.4e-4,
    pKa: 3.85,
    useCaseZh: '發酵食品與肌肉代謝酸性環境（約 pH 2.9–4.9）'
  },
  {
    id: 'acetic',
    nameZh: '醋酸／醋酸根',
    acidFormula: 'CH₃COOH',
    baseFormula: 'CH₃COO⁻',
    ka: 1.8e-5,
    pKa: 4.74,
    useCaseZh: '實驗室標準微酸性緩衝液與食品醃漬（約 pH 3.7–5.7）'
  },
  {
    id: 'phosphate',
    nameZh: '磷酸二氫根／磷酸氫根',
    acidFormula: 'H₂PO₄⁻',
    baseFormula: 'HPO₄²⁻',
    ka: 6.2e-8,
    pKa: 7.21,
    useCaseZh: '細胞內液與生化實驗標準 PBS 緩衝液（約 pH 6.2–8.2）'
  },
  {
    id: 'ammonium',
    nameZh: '銨離子／氨水',
    acidFormula: 'NH₄⁺',
    baseFormula: 'NH₃',
    ka: 5.6e-10,
    pKa: 9.25,
    useCaseZh: '鹼性分析化學與金屬沉澱控制（約 pH 8.3–10.3）'
  }
]

export interface BufferPHResult {
  pKa: number
  ratio: number
  hhPH: number
  exactPH: number
  hPlusExact: number
  deltaPH: number
  isInEffectiveRange: boolean
  isHHAccurate: boolean
}

/**
 * Calculates buffer pH via both Henderson–Hasselbalch approximation and exact quadratic solution.
 * Highlights when H-H breaks down (dilute buffers where concentration is not >> Ka).
 */
export function calcBufferPH(ka: number, acidConc: number, baseConc: number): BufferPHResult {
  const pKa = -Math.log10(ka)
  const safeAcid = Math.max(acidConc, 1e-12)
  const safeBase = Math.max(baseConc, 1e-12)
  const ratio = safeBase / safeAcid
  const hhPH = pKa + Math.log10(ratio)

  // Exact quadratic: x^2 + (baseConc + ka)*x - ka*acidConc = 0
  const b = safeBase + ka
  const c = -ka * safeAcid
  const hPlusExact = (-b + Math.sqrt(b * b - 4 * c)) / 2
  const exactPH = -Math.log10(Math.max(hPlusExact, 1e-14))

  const deltaPH = Math.abs(exactPH - hhPH)
  const isInEffectiveRange = ratio >= 0.1 && ratio <= 10
  const isHHAccurate = deltaPH < 0.05

  return {
    pKa,
    ratio,
    hhPH,
    exactPH,
    hPlusExact,
    deltaPH,
    isInEffectiveRange,
    isHHAccurate
  }
}

/**
 * Computes required moles of conjugate partner to hit targetPH.
 */
export function calcRequiredBufferPartnerMoles(
  pKa: number,
  targetPH: number,
  knownMoles: number,
  knownRole: 'acid' | 'base'
): number {
  const ratioBaseOverAcid = Math.pow(10, targetPH - pKa)
  if (knownRole === 'acid') {
    return knownMoles * ratioBaseOverAcid
  }
  return knownMoles / ratioBaseOverAcid
}

// ─── 3. Buffer Stress Test & Blood Buffer ────────────────────────────────────

export interface BufferAdditionInput {
  ka: number
  acidMol: number
  baseMol: number
  initialVolL: number
  addedType: 'acid' | 'base'
  addedMol: number
  addedVolL?: number
}

export interface BufferAdditionResult {
  initialPH: number
  finalPH: number
  deltaPH: number
  finalAcidMol: number
  finalBaseMol: number
  overwhelmed: boolean
  excessStrongMol: number
  totalVolL: number
  waterInitialPH: number
  waterFinalPH: number
  waterDeltaPH: number
}

export function simulateBufferAddition(input: BufferAdditionInput): BufferAdditionResult {
  const { ka, acidMol, baseMol, initialVolL, addedType, addedMol, addedVolL = 0 } = input
  const totalVolL = Math.max(initialVolL + addedVolL, 1e-6)
  const initialPH = calcBufferPH(ka, acidMol / initialVolL, baseMol / initialVolL).exactPH

  let finalAcidMol = acidMol
  let finalBaseMol = baseMol
  let overwhelmed = false
  let excessStrongMol = 0
  let finalPH = initialPH

  if (addedType === 'base') {
    // OH- reacts with HA -> A- + H2O
    if (addedMol < acidMol) {
      finalAcidMol = acidMol - addedMol
      finalBaseMol = baseMol + addedMol
      finalPH = calcBufferPH(ka, finalAcidMol / totalVolL, finalBaseMol / totalVolL).exactPH
    } else {
      overwhelmed = true
      excessStrongMol = addedMol - acidMol
      finalAcidMol = 0
      finalBaseMol = baseMol + acidMol
      if (excessStrongMol > 1e-9) {
        const ohConc = excessStrongMol / totalVolL
        finalPH = 14 + Math.log10(ohConc)
      } else {
        // Exactly at conjugate base point
        const kb = KW / ka
        const cb = finalBaseMol / totalVolL
        const oh = (-kb + Math.sqrt(kb * kb + 4 * kb * cb)) / 2
        finalPH = 14 + Math.log10(Math.max(oh, 1e-14))
      }
    }
  } else {
    // H+ reacts with A- -> HA
    if (addedMol < baseMol) {
      finalBaseMol = baseMol - addedMol
      finalAcidMol = acidMol + addedMol
      finalPH = calcBufferPH(ka, finalAcidMol / totalVolL, finalBaseMol / totalVolL).exactPH
    } else {
      overwhelmed = true
      excessStrongMol = addedMol - baseMol
      finalBaseMol = 0
      finalAcidMol = acidMol + baseMol
      if (excessStrongMol > 1e-9) {
        const hConc = excessStrongMol / totalVolL
        finalPH = -Math.log10(hConc)
      } else {
        const ca = finalAcidMol / totalVolL
        const h = (-ka + Math.sqrt(ka * ka + 4 * ka * ca)) / 2
        finalPH = -Math.log10(Math.max(h, 1e-14))
      }
    }
  }

  // Pure water comparison
  const waterInitialPH = 7.0
  let waterFinalPH = 7.0
  if (addedMol > 1e-12) {
    const cStrong = addedMol / totalVolL
    if (addedType === 'base') {
      // Exact OH- = (c + sqrt(c^2 + 4Kw))/2
      const oh = (cStrong + Math.sqrt(cStrong * cStrong + 4 * KW)) / 2
      waterFinalPH = 14 + Math.log10(oh)
    } else {
      const h = (cStrong + Math.sqrt(cStrong * cStrong + 4 * KW)) / 2
      waterFinalPH = -Math.log10(h)
    }
  }

  return {
    initialPH,
    finalPH,
    deltaPH: finalPH - initialPH,
    finalAcidMol,
    finalBaseMol,
    overwhelmed,
    excessStrongMol,
    totalVolL,
    waterInitialPH,
    waterFinalPH,
    waterDeltaPH: waterFinalPH - waterInitialPH
  }
}

export interface BloodBufferState {
  pH: number
  ratio: number
  status: 'critical-low' | 'acidosis' | 'normal' | 'alkalosis' | 'critical-high'
  statusZh: string
}

export function calcBloodBufferState(hco3Conc: number, h2co3Conc: number, pKa1 = 6.1): BloodBufferState {
  const ratio = hco3Conc / Math.max(h2co3Conc, 1e-6)
  const pH = pKa1 + Math.log10(ratio)
  let status: BloodBufferState['status'] = 'normal'
  let statusZh = '正常生理範圍（7.35–7.45）'
  if (pH < 6.8) {
    status = 'critical-low'
    statusZh = '嚴重酸中毒危險（pH < 6.8）'
  } else if (pH < 7.35) {
    status = 'acidosis'
    statusZh = '酸中毒（Acidosis，pH < 7.35）'
  } else if (pH > 7.8) {
    status = 'critical-high'
    statusZh = '嚴重鹼中毒危險（pH > 7.8）'
  } else if (pH > 7.45) {
    status = 'alkalosis'
    statusZh = '鹼中毒（Alkalosis，pH > 7.45）'
  }
  return { pH, ratio, status, statusZh }
}

// ─── 4 & 5. Acid–Base Titrations, Indicators & Polyprotic Acids ─────────────

function bisectPH(chargeBalanceFn: (h: number) => number): number {
  let lo = 0.0
  let hi = 14.0
  for (let i = 0; i < 55; i++) {
    const mid = (lo + hi) / 2
    const h = Math.pow(10, -mid)
    const val = chargeBalanceFn(h)
    if (val > 0) {
      lo = mid
    } else {
      hi = mid
    }
  }
  return (lo + hi) / 2
}

/**
 * Exact pH for Strong Acid (Va, Ma) titrated with Strong Base (Vb, Mb).
 */
export function calcStrongAcidStrongBasePH(
  acidVolML: number,
  acidM: number,
  baseVolML: number,
  baseM: number
): number {
  const vTot = acidVolML + baseVolML
  const ca = (acidVolML * acidM) / vTot
  const cb = (baseVolML * baseM) / vTot
  return bisectPH((h) => h + cb - KW / h - ca)
}

/**
 * Exact pH for Strong Base (Vb, Mb) titrated with Strong Acid (Va, Ma).
 */
export function calcStrongBaseStrongAcidPH(
  baseVolML: number,
  baseM: number,
  acidVolML: number,
  acidM: number
): number {
  return calcStrongAcidStrongBasePH(acidVolML, acidM, baseVolML, baseM)
}

/**
 * Exact pH for Weak Monoprotic Acid (Va, Ma, Ka) titrated with Strong Base (Vb, Mb).
 */
export function calcWeakAcidStrongBasePH(
  acidVolML: number,
  acidM: number,
  ka: number,
  baseVolML: number,
  baseM: number
): number {
  const vTot = acidVolML + baseVolML
  const ca = (acidVolML * acidM) / vTot
  const cb = (baseVolML * baseM) / vTot
  return bisectPH((h) => h + cb - KW / h - ca * (ka / (h + ka)))
}

/**
 * Exact pH for Weak Base (Vb, Mb, Kb) titrated with Strong Acid (Va, Ma).
 */
export function calcWeakBaseStrongAcidPH(
  baseVolML: number,
  baseM: number,
  kb: number,
  acidVolML: number,
  acidM: number
): number {
  const vTot = baseVolML + acidVolML
  const cb = (baseVolML * baseM) / vTot
  const ca = (acidVolML * acidM) / vTot
  const kaConj = KW / kb
  return bisectPH((h) => h + cb * (h / (h + kaConj)) - KW / h - ca)
}

/**
 * Exact pH and species fractions (alpha0, alpha1, alpha2) for Diprotic Acid (H2A) titrated with Strong Base.
 */
export function calcDiproticAcidTitration(
  acidVolML: number,
  acidM: number,
  ka1: number,
  ka2: number,
  baseVolML: number,
  baseM: number
): { pH: number; alpha0: number; alpha1: number; alpha2: number } {
  const vTot = acidVolML + baseVolML
  const ca = (acidVolML * acidM) / vTot
  const cb = (baseVolML * baseM) / vTot

  const pH = bisectPH((h) => {
    const denom = h * h + h * ka1 + ka1 * ka2
    const a1 = (h * ka1) / denom
    const a2 = (ka1 * ka2) / denom
    return h + cb - KW / h - ca * (a1 + 2 * a2)
  })

  const h = Math.pow(10, -pH)
  const denom = h * h + h * ka1 + ka1 * ka2
  return {
    pH,
    alpha0: (h * h) / denom,
    alpha1: (h * ka1) / denom,
    alpha2: (ka1 * ka2) / denom
  }
}

export interface AcidBaseIndicator {
  id: string
  nameZh: string
  nameEn: string
  pHLow: number
  pHHigh: number
  colorAcid: string
  colorMid: string
  colorBase: string
  colorAcidZh: string
  colorBaseZh: string
}

export const INDICATORS: AcidBaseIndicator[] = [
  {
    id: 'methyl-red',
    nameZh: '甲基紅',
    nameEn: 'Methyl Red',
    pHLow: 4.2,
    pHHigh: 6.0,
    colorAcid: '#ef4444',
    colorMid: '#f97316',
    colorBase: '#facc15',
    colorAcidZh: '紅色',
    colorBaseZh: '黃色'
  },
  {
    id: 'bromothymol-blue',
    nameZh: '溴瑞香草酚藍',
    nameEn: 'Bromothymol Blue',
    pHLow: 6.0,
    pHHigh: 7.6,
    colorAcid: '#facc15',
    colorMid: '#22c55e',
    colorBase: '#3b82f6',
    colorAcidZh: '黃色',
    colorBaseZh: '藍色'
  },
  {
    id: 'phenolphthalein',
    nameZh: '酚酞',
    nameEn: 'Phenolphthalein',
    pHLow: 8.3,
    pHHigh: 10.0,
    colorAcid: '#e2e8f0',
    colorMid: '#f9a8d4',
    colorBase: '#db2777',
    colorAcidZh: '無色',
    colorBaseZh: '粉紅／紫紅色'
  }
]

export function getIndicatorColorAtPH(ind: AcidBaseIndicator, pH: number): string {
  if (pH <= ind.pHLow) return ind.colorAcid
  if (pH >= ind.pHHigh) return ind.colorBase
  return ind.colorMid
}

export function isIndicatorSuitable(
  ind: AcidBaseIndicator,
  steepMinPH: number,
  steepMaxPH: number
): boolean {
  const mid = (ind.pHLow + ind.pHHigh) / 2
  return mid >= steepMinPH && mid <= steepMaxPH
}

// ─── 6. Solubility Equilibria & Ksp ──────────────────────────────────────────

export interface SlightlySolubleSalt {
  id: string
  nameZh: string
  formula: string
  cationFormula: string
  anionFormula: string
  a: number // cation stoichiometry
  b: number // anion stoichiometry
  ksp: number
  molarMass: number // g/mol
  noteZh: string
}

export const SLIGHTLY_SOLUBLE_SALTS: SlightlySolubleSalt[] = [
  {
    id: 'baso4',
    nameZh: '硫酸鋇',
    formula: 'BaSO₄',
    cationFormula: 'Ba²⁺',
    anionFormula: 'SO₄²⁻',
    a: 1,
    b: 1,
    ksp: 1.1e-10,
    molarMass: 233.39,
    noteZh: '醫用消化道 X 光造影劑（鋇餐），極低溶解度確保安全'
  },
  {
    id: 'caf2',
    nameZh: '氟化鈣',
    formula: 'CaF₂',
    cationFormula: 'Ca²⁺',
    anionFormula: 'F⁻',
    a: 1,
    b: 2,
    ksp: 3.9e-11,
    molarMass: 78.07,
    noteZh: '螢石礦主要成分，1:2 化學計量（Ksp = 4s³）'
  },
  {
    id: 'ag2cro4',
    nameZh: '鉻酸銀',
    formula: 'Ag₂CrO₄',
    cationFormula: 'Ag⁺',
    anionFormula: 'CrO₄²⁻',
    a: 2,
    b: 1,
    ksp: 1.1e-12,
    molarMass: 331.73,
    noteZh: '磚紅色沉澱，2:1 化學計量（Ksp = 4s³）'
  },
  {
    id: 'agcl',
    nameZh: '氯化銀',
    formula: 'AgCl',
    cationFormula: 'Ag⁺',
    anionFormula: 'Cl⁻',
    a: 1,
    b: 1,
    ksp: 1.8e-10,
    molarMass: 143.32,
    noteZh: '感光材料與鹵離子檢驗常用白色沉澱（Ksp = s²）'
  },
  {
    id: 'cu3po42',
    nameZh: '磷酸銅(II)',
    formula: 'Cu₃(PO₄)₂',
    cationFormula: 'Cu²⁺',
    anionFormula: 'PO₄³⁻',
    a: 3,
    b: 2,
    ksp: 1.4e-37,
    molarMass: 380.58,
    noteZh: '3:2 化學計量（Ksp = 108s⁵），展示高次方對數值的影響'
  }
]

/**
 * Molar solubility s (mol/L) from Ksp for M_a X_b: Ksp = (a*s)^a * (b*s)^b = a^a * b^b * s^(a+b)
 */
export function calcMolarSolubilityFromKsp(ksp: number, a: number, b: number): number {
  const coeff = Math.pow(a, a) * Math.pow(b, b)
  return Math.pow(ksp / coeff, 1 / (a + b))
}

/**
 * Ksp from molar solubility s (mol/L) for M_a X_b.
 */
export function calcKspFromMolarSolubility(s: number, a: number, b: number): number {
  return Math.pow(a * s, a) * Math.pow(b * s, b)
}

export function calcMassSolubilityFromMolar(s: number, molarMass: number): number {
  return s * molarMass
}

// ─── 7. Factors Affecting Solubility (Common Ion & pH) ───────────────────────

/**
 * Exact molar solubility of CaF2 (Ksp = 3.9e-11) in presence of added Ca2+ or F-.
 * CaF2(s) <=> Ca2+ + 2 F-
 */
export function calcCaF2SolubilityWithCommonIon(
  commonIon: 'Ca2+' | 'F-',
  commonIonConc: number,
  ksp = 3.9e-11
): { exactS: number; approxS: number; pureWaterS: number } {
  const pureWaterS = calcMolarSolubilityFromKsp(ksp, 1, 2)
  if (commonIonConc <= 0) {
    return { exactS: pureWaterS, approxS: pureWaterS, pureWaterS }
  }

  let approxS = pureWaterS
  if (commonIon === 'Ca2+') {
    // (c + s)(2s)^2 = Ksp => 4*c*s^2 ≈ Ksp
    approxS = Math.sqrt(ksp / (4 * commonIonConc))
  } else {
    // s*(c + 2s)^2 = Ksp => s*c^2 ≈ Ksp
    approxS = ksp / (commonIonConc * commonIonConc)
  }

  // Exact bisection on s in [0, pureWaterS]
  let lo = 0
  let hi = pureWaterS * 1.05
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2
    const val =
      commonIon === 'Ca2+'
        ? (commonIonConc + mid) * Math.pow(2 * mid, 2)
        : mid * Math.pow(commonIonConc + 2 * mid, 2)
    if (val < ksp) {
      lo = mid
    } else {
      hi = mid
    }
  }
  const exactS = (lo + hi) / 2

  return { exactS, approxS, pureWaterS }
}

/**
 * Molar solubility of M(OH)2 (e.g. Mg(OH)2, Ksp = 1.8e-11) in a solution buffered at pH.
 */
export function calcHydroxideSolubilityAtPH(ksp: number, pH: number, ohCount = 2): number {
  const pOH = 14 - pH
  const ohConc = Math.pow(10, -pOH)
  return ksp / Math.pow(ohConc, ohCount)
}

/**
 * Molar solubility of MF2 (e.g. PbF2, Ksp = 3.3e-8, HF Ka = 6.8e-4) in a solution buffered at pH.
 * [F-] = 2s * (Ka / ([H+] + Ka)) => Ksp = s * (2s * alphaF)^2 => s = (Ksp / (4 * alphaF^2))^(1/3)
 */
export function calcFluorideSaltSolubilityAtPH(ksp: number, pH: number, kaHF = 6.8e-4): number {
  const h = Math.pow(10, -pH)
  const alphaF = kaHF / (h + kaHF)
  return Math.pow(ksp / (4 * alphaF * alphaF), 1 / 3)
}

// ─── 8. Complex-Ion Equilibria & Amphoterism ─────────────────────────────────

export interface ComplexIonEntry {
  id: string
  formula: string
  metalIon: string
  ligand: string
  coordNumber: number
  kf: number
  equation: string
}

export const COMPLEX_IONS: ComplexIonEntry[] = [
  {
    id: 'ag-nh3',
    formula: 'Ag(NH₃)₂⁺',
    metalIon: 'Ag⁺',
    ligand: 'NH₃',
    coordNumber: 2,
    kf: 1.7e7,
    equation: 'Ag⁺(aq) + 2 NH₃(aq) ⇌ Ag(NH₃)₂⁺(aq)'
  },
  {
    id: 'ag-s2o3',
    formula: 'Ag(S₂O₃)₂³⁻',
    metalIon: 'Ag⁺',
    ligand: 'S₂O₃²⁻',
    coordNumber: 2,
    kf: 2.9e13,
    equation: 'Ag⁺(aq) + 2 S₂O₃²⁻(aq) ⇌ Ag(S₂O₃)₂³⁻(aq)'
  },
  {
    id: 'ag-cn',
    formula: 'Ag(CN)₂⁻',
    metalIon: 'Ag⁺',
    ligand: 'CN⁻',
    coordNumber: 2,
    kf: 1.0e21,
    equation: 'Ag⁺(aq) + 2 CN⁻(aq) ⇌ Ag(CN)₂⁻(aq)'
  },
  {
    id: 'cu-nh3',
    formula: 'Cu(NH₃)₄²⁺',
    metalIon: 'Cu²⁺',
    ligand: 'NH₃',
    coordNumber: 4,
    kf: 5.0e12,
    equation: 'Cu²⁺(aq) + 4 NH₃(aq) ⇌ Cu(NH₃)₄²⁺(aq)'
  },
  {
    id: 'zn-oh',
    formula: 'Zn(OH)₄²⁻',
    metalIon: 'Zn²⁺',
    ligand: 'OH⁻',
    coordNumber: 4,
    kf: 4.6e17,
    equation: 'Zn²⁺(aq) + 4 OH⁻(aq) ⇌ Zn(OH)₄²⁻(aq)'
  },
  {
    id: 'al-oh',
    formula: 'Al(OH)₄⁻',
    metalIon: 'Al³⁺',
    ligand: 'OH⁻',
    coordNumber: 4,
    kf: 1.1e33,
    equation: 'Al³⁺(aq) + 4 OH⁻(aq) ⇌ Al(OH)₄⁻(aq)'
  }
]

/**
 * Calculates free metal ion concentration at equilibrium when excess ligand is present.
 * Sample Exercise 17.15: 0.010 M Ag+ with equilibrium [NH3] = 0.20 M, Kf = 1.7e7 -> [Ag+] = 1.5e-8 M.
 */
export function calcFreeMetalWithComplex(
  initialMetalM: number,
  eqLigandM: number,
  kf: number,
  coordNumber: number
): { freeMetalM: number; complexM: number; fractionComplexed: number } {
  const denom = 1 + kf * Math.pow(eqLigandM, coordNumber)
  const freeMetalM = initialMetalM / denom
  const complexM = initialMetalM - freeMetalM
  const fractionComplexed = initialMetalM > 0 ? complexM / initialMetalM : 0
  return { freeMetalM, complexM, fractionComplexed }
}

/**
 * Solubility of AgCl (Ksp = 1.8e-10) in initial NH3(aq) concentration (M).
 * AgCl(s) + 2 NH3(aq) <=> Ag(NH3)2+(aq) + Cl-(aq), K = Ksp * Kf
 * s^2 / (C_NH3 - 2s)^2 = K  =>  s / (C_NH3 - 2s) = sqrt(K)
 */
export function calcAgClSolubilityInNH3(
  initialNH3M: number,
  ksp = 1.8e-10,
  kf = 1.7e7
): { molarSolubility: number; pureWaterSolubility: number; enhancementFactor: number; kOverall: number } {
  const pureWaterSolubility = Math.sqrt(ksp)
  const kOverall = ksp * kf
  if (initialNH3M <= 0) {
    return { molarSolubility: pureWaterSolubility, pureWaterSolubility, enhancementFactor: 1, kOverall }
  }
  const sqrtK = Math.sqrt(kOverall)
  const s = (sqrtK * initialNH3M) / (1 + 2 * sqrtK)
  return {
    molarSolubility: Math.max(s, pureWaterSolubility),
    pureWaterSolubility,
    enhancementFactor: Math.max(s, pureWaterSolubility) / pureWaterSolubility,
    kOverall
  }
}

/**
 * Amphoteric solubility of Al(OH)3 vs pH:
 * Ksp(Al(OH)3) = 1.3e-33, Kf(Al(OH)4-) = 1.1e33 -> K_base = Ksp * Kf ≈ 1.43
 * Total soluble Al = [Al3+] + [Al(OH)4-] = Ksp/[OH-]^3 + Ksp*Kf*[OH-]
 */
export function calcAlOH3AmphotericSolubility(
  pH: number,
  ksp = 1.3e-33,
  kf = 1.1e33
): { al3Plus: number; alOH4Minus: number; totalSolubility: number; dominantForm: 'Al³⁺ (酸性溶解)' | 'Al(OH)₃(s) 沉澱區' | 'Al(OH)₄⁻ (鹼性錯合溶解)' } {
  const oh = Math.pow(10, pH - 14)
  const al3Plus = Math.min(ksp / Math.pow(oh, 3), 10)
  const alOH4Minus = Math.min(ksp * kf * oh, 10)
  const totalSolubility = al3Plus + alOH4Minus

  let dominantForm: 'Al³⁺ (酸性溶解)' | 'Al(OH)₃(s) 沉澱區' | 'Al(OH)₄⁻ (鹼性錯合溶解)' = 'Al(OH)₃(s) 沉澱區'
  if (totalSolubility >= 1e-4) {
    dominantForm = al3Plus >= alOH4Minus ? 'Al³⁺ (酸性溶解)' : 'Al(OH)₄⁻ (鹼性錯合溶解)'
  }

  return { al3Plus, alOH4Minus, totalSolubility, dominantForm }
}

// ─── 9. Precipitation Prediction (Q vs Ksp), Selective Precipitation & Qual Analysis ──

export interface PrecipitationPrediction {
  totalVolL: number
  cationConc: number
  anionConc: number
  qValue: number
  ksp: number
  status: 'unsaturated' | 'saturated' | 'precipitates'
  statusZh: string
}

export function predictPrecipitation(params: {
  vol1L: number
  conc1M: number
  vol2L: number
  conc2M: number
  a: number
  b: number
  ksp: number
}): PrecipitationPrediction {
  const { vol1L, conc1M, vol2L, conc2M, a, b, ksp } = params
  const totalVolL = vol1L + vol2L
  const cationConc = (vol1L * conc1M) / totalVolL
  const anionConc = (vol2L * conc2M) / totalVolL
  const qValue = Math.pow(cationConc, a) * Math.pow(anionConc, b)

  const ratio = qValue / ksp
  let status: PrecipitationPrediction['status'] = 'unsaturated'
  let statusZh = 'Q < Ksp：未飽和，不會產生沉澱'
  if (Math.abs(ratio - 1) < 0.02) {
    status = 'saturated'
    statusZh = 'Q ≈ Ksp：剛好飽和（臨界平衡）'
  } else if (qValue > ksp) {
    status = 'precipitates'
    statusZh = 'Q > Ksp：過飽和，會產生沉澱！'
  }

  return {
    totalVolL,
    cationConc,
    anionConc,
    qValue,
    ksp,
    status,
    statusZh
  }
}

export interface SelectivePrecipitationWindow {
  firstSalt: string
  secondSalt: string
  clThresholdAgCl: number
  clThresholdPbCl2: number
  remainingAgAtPbStart: number
  percentAgRemoved: number
}

/**
 * Selective precipitation of Ag+ (AgCl, Ksp = 1.8e-10) and Pb2+ (PbCl2, Ksp = 1.7e-5) using Cl-.
 */
export function calcSelectivePrecipitationAgPb(
  agConcM: number,
  pbConcM: number,
  kspAgCl = 1.8e-10,
  kspPbCl2 = 1.7e-5
): SelectivePrecipitationWindow {
  const clThresholdAgCl = kspAgCl / agConcM
  const clThresholdPbCl2 = Math.sqrt(kspPbCl2 / pbConcM)
  const firstSalt = clThresholdAgCl <= clThresholdPbCl2 ? 'AgCl' : 'PbCl₂'
  const secondSalt = firstSalt === 'AgCl' ? 'PbCl₂' : 'AgCl'
  const remainingAgAtPbStart = Math.min(agConcM, kspAgCl / clThresholdPbCl2)
  const percentAgRemoved = agConcM > 0 ? ((agConcM - remainingAgAtPbStart) / agConcM) * 100 : 0

  return {
    firstSalt,
    secondSalt,
    clThresholdAgCl,
    clThresholdPbCl2,
    remainingAgAtPbStart,
    percentAgRemoved
  }
}

export interface CationQualInfo {
  id: string
  formula: string
  nameZh: string
  group: 1 | 2 | 3 | 4 | 5
  precipitateFormula: string
  precipitateColorZh: string
}

export const QUAL_CATIONS: CationQualInfo[] = [
  { id: 'Ag+', formula: 'Ag⁺', nameZh: '銀離子', group: 1, precipitateFormula: 'AgCl(s)', precipitateColorZh: '白色沉澱' },
  { id: 'Pb2+', formula: 'Pb²⁺', nameZh: '鉛離子', group: 1, precipitateFormula: 'PbCl₂(s)', precipitateColorZh: '白色沉澱' },
  { id: 'Cu2+', formula: 'Cu²⁺', nameZh: '銅離子', group: 2, precipitateFormula: 'CuS(s)', precipitateColorZh: '黑色沉澱' },
  { id: 'Cd2+', formula: 'Cd²⁺', nameZh: '鎘離子', group: 2, precipitateFormula: 'CdS(s)', precipitateColorZh: '黃色沉澱' },
  { id: 'Zn2+', formula: 'Zn²⁺', nameZh: '鋅離子', group: 3, precipitateFormula: 'ZnS(s)', precipitateColorZh: '白色沉澱' },
  { id: 'Fe3+', formula: 'Fe³⁺', nameZh: '鐵(III)離子', group: 3, precipitateFormula: 'Fe(OH)₃(s)', precipitateColorZh: '紅棕色沉澱' },
  { id: 'Al3+', formula: 'Al³⁺', nameZh: '鋁離子', group: 3, precipitateFormula: 'Al(OH)₃(s)', precipitateColorZh: '白色膠狀沉澱' },
  { id: 'Ca2+', formula: 'Ca²⁺', nameZh: '鈣離子', group: 4, precipitateFormula: 'Ca₃(PO₄)₂(s)', precipitateColorZh: '白色沉澱' },
  { id: 'Ba2+', formula: 'Ba²⁺', nameZh: '鋇離子', group: 4, precipitateFormula: 'Ba₃(PO₄)₂(s)', precipitateColorZh: '白色沉澱' },
  { id: 'K+', formula: 'K⁺', nameZh: '鉀離子', group: 5, precipitateFormula: '不沉澱（紫色焰色）', precipitateColorZh: '留於濾液' },
  { id: 'Na+', formula: 'Na⁺', nameZh: '鈉離子', group: 5, precipitateFormula: '不沉澱（黃色焰色）', precipitateColorZh: '留於濾液' }
]

export interface QualStepResult {
  group: 1 | 2 | 3 | 4 | 5
  reagent: string
  groupNameZh: string
  precipitated: CationQualInfo[]
  remaining: CationQualInfo[]
}

export function runQualitativeAnalysis(selectedIds: string[]): QualStepResult[] {
  const pool = QUAL_CATIONS.filter((c) => selectedIds.includes(c.id))
  const stepsMeta: Array<{ group: 1 | 2 | 3 | 4 | 5; reagent: string; groupNameZh: string }> = [
    { group: 1, reagent: '加入 6 M HCl', groupNameZh: '第 1 群：難溶氯化物' },
    { group: 2, reagent: '在酸性（0.2 M HCl, pH ≈ 1）通入 H₂S', groupNameZh: '第 2 群：酸不溶硫化物' },
    { group: 3, reagent: '調至弱鹼性（pH ≈ 8）加入 (NH₄)₂S', groupNameZh: '第 3 群：鹼不溶硫化物與氫氧化物' },
    { group: 4, reagent: '加入 (NH₄)₂HPO₄ 與 NH₃', groupNameZh: '第 4 群：難溶磷酸鹽' },
    { group: 5, reagent: '焰色試驗與個別檢定', groupNameZh: '第 5 群：鹼金屬離子與 NH₄⁺' }
  ]

  let remaining = [...pool]
  return stepsMeta.map((meta) => {
    const precipitated = remaining.filter((c) => c.group === meta.group)
    remaining = remaining.filter((c) => c.group !== meta.group)
    return {
      ...meta,
      precipitated,
      remaining: [...remaining]
    }
  })
}
