/**
 * Pure chemistry calculation utilities for Chapter 3:
 * Chemical Reactions and Stoichiometry (化學反應與化學計量).
 */

export const AVOGADRO_NUMBER = 6.02e23
export const AVOGADRO_EXACT = 6.0221415e23

/**
 * Standard atomic weights rounded to 1 decimal place (amu or g/mol),
 * matching general chemistry stoichiometry conventions.
 */
export const ATOMIC_WEIGHTS: Record<string, number> = {
  H: 1.0,
  Li: 6.9,
  B: 10.8,
  C: 12.0,
  N: 14.0,
  O: 16.0,
  F: 19.0,
  Na: 23.0,
  Mg: 24.3,
  Al: 27.0,
  Si: 28.1,
  P: 31.0,
  S: 32.1,
  Cl: 35.5,
  K: 39.1,
  Ca: 40.1,
  Ti: 47.9,
  Fe: 55.8,
  Cu: 63.5,
  Ga: 69.7,
  As: 74.9,
  Br: 79.9,
  Ag: 107.9,
  I: 126.9,
  Ba: 137.3,
  Ta: 180.9,
  Au: 197.0,
  Hg: 200.6,
  Pb: 207.2
}

export const ELEMENT_NAMES_ZH: Record<string, string> = {
  H: '氫',
  Li: '鋰',
  B: '硼',
  C: '碳',
  N: '氮',
  O: '氧',
  F: '氟',
  Na: '鈉',
  Mg: '鎂',
  Al: '鋁',
  Si: '矽',
  P: '磷',
  S: '硫',
  Cl: '氯',
  K: '鉀',
  Ca: '鈣',
  Ti: '鈦',
  Fe: '鐵',
  Cu: '銅',
  Ga: '鎵',
  As: '砷',
  Br: '溴',
  Ag: '銀',
  I: '碘',
  Ba: '鋇',
  Ta: '鉭',
  Au: '金',
  Hg: '汞',
  Pb: '鉛'
}

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a))
  let y = Math.abs(Math.round(b))
  while (y !== 0) {
    const t = y
    y = x % y
    x = t
  }
  return x || 1
}

function gcdArray(nums: number[]): number {
  return nums.reduce((acc, n) => gcd(acc, n), 0) || 1
}

/**
 * Parses a chemical formula (supporting parentheses such as Ca(NO3)2 or Al(OH)3)
 * into a map of element symbols to atom counts.
 */
export function parseChemicalFormula(formula: string): Record<string, number> {
  const clean = formula.trim()
  if (!clean) {
    throw new Error('Chemical formula cannot be empty')
  }

  const stack: Array<Record<string, number>> = [{}]
  let i = 0

  while (i < clean.length) {
    const ch = clean[i]
    if (ch === '(' || ch === '[') {
      stack.push({})
      i++
    } else if (ch === ')' || ch === ']') {
      if (stack.length <= 1) {
        throw new Error(`Unmatched closing bracket in formula: ${formula}`)
      }
      i++
      let numStr = ''
      while (i < clean.length && /\d/.test(clean[i] ?? '')) {
        numStr += clean[i]
        i++
      }
      const mult = numStr ? Number.parseInt(numStr, 10) : 1
      const group = stack.pop()!
      const top = stack[stack.length - 1]!
      for (const [el, count] of Object.entries(group)) {
        top[el] = (top[el] ?? 0) + count * mult
      }
    } else if (/[A-Z]/.test(ch ?? '')) {
      let symbol = ch!
      i++
      while (i < clean.length && /[a-z]/.test(clean[i] ?? '')) {
        symbol += clean[i]
        i++
      }
      let numStr = ''
      while (i < clean.length && /\d/.test(clean[i] ?? '')) {
        numStr += clean[i]
        i++
      }
      const count = numStr ? Number.parseInt(numStr, 10) : 1
      const top = stack[stack.length - 1]!
      top[symbol] = (top[symbol] ?? 0) + count
    } else {
      throw new Error(`Unexpected character "${ch}" in formula: ${formula}`)
    }
  }

  if (stack.length !== 1) {
    throw new Error(`Unclosed bracket in formula: ${formula}`)
  }

  return stack[0]!
}

export interface ElementBreakdownItem {
  symbol: string
  nameZh: string
  count: number
  atomicWeight: number
  totalMass: number
  massPercent: number
}

export interface FormulaCompositionResult {
  formula: string
  formulaWeight: number
  elements: ElementBreakdownItem[]
}

/**
 * Calculates formula weight (amu / g·mol⁻¹) and elemental mass percentages.
 */
export function calculateFormulaComposition(
  formula: string,
  customAtomicWeights: Record<string, number> = ATOMIC_WEIGHTS
): FormulaCompositionResult {
  const counts = parseChemicalFormula(formula)
  let totalWeight = 0

  const rawItems = Object.entries(counts).map(([symbol, count]) => {
    const aw = customAtomicWeights[symbol]
    if (aw === undefined) {
      throw new Error(`Unknown atomic weight for element: ${symbol}`)
    }
    const totalMass = count * aw
    totalWeight += totalMass
    return {
      symbol,
      nameZh: ELEMENT_NAMES_ZH[symbol] ?? symbol,
      count,
      atomicWeight: aw,
      totalMass
    }
  })

  const elements: ElementBreakdownItem[] = rawItems.map((item) => ({
    ...item,
    massPercent: totalWeight > 0 ? (item.totalMass / totalWeight) * 100 : 0
  }))

  return {
    formula,
    formulaWeight: Number(totalWeight.toFixed(2)),
    elements
  }
}

// ---------------------------------------------------------------------------
// Section 1: Equation Balancing & Atom Inventory
// ---------------------------------------------------------------------------

export interface EquationSpecies {
  formula: string
  displayHtml: string
  state?: 's' | 'l' | 'g' | 'aq'
  atoms: Record<string, number>
  expectedCoeff: number
}

export interface EquationPreset {
  id: string
  titleZh: string
  titleEn: string
  conditionLabel?: string
  reactants: EquationSpecies[]
  products: EquationSpecies[]
  hintZh: string
}

export const EQUATION_PRESETS: EquationPreset[] = [
  {
    id: 'water',
    titleZh: '氫氣燃燒生成水',
    titleEn: 'Hydrogen Combustion',
    reactants: [
      { formula: 'H2', displayHtml: 'H<sub>2</sub>', state: 'g', atoms: { H: 2 }, expectedCoeff: 2 },
      { formula: 'O2', displayHtml: 'O<sub>2</sub>', state: 'g', atoms: { O: 2 }, expectedCoeff: 1 }
    ],
    products: [
      { formula: 'H2O', displayHtml: 'H<sub>2</sub>O', state: 'l', atoms: { H: 2, O: 1 }, expectedCoeff: 2 }
    ],
    hintZh: '先觀察氧原子：左邊有 2 個 O，右邊水分子只有 1 個 O，因此需在 H₂O 前放係數 2，再回頭補齊 H₂ 的係數。'
  },
  {
    id: 'methane',
    titleZh: '天然氣（甲烷）燃燒',
    titleEn: 'Methane Combustion',
    reactants: [
      { formula: 'CH4', displayHtml: 'CH<sub>4</sub>', state: 'g', atoms: { C: 1, H: 4 }, expectedCoeff: 1 },
      { formula: 'O2', displayHtml: 'O<sub>2</sub>', state: 'g', atoms: { O: 2 }, expectedCoeff: 2 }
    ],
    products: [
      { formula: 'CO2', displayHtml: 'CO<sub>2</sub>', state: 'g', atoms: { C: 1, O: 2 }, expectedCoeff: 1 },
      { formula: 'H2O', displayHtml: 'H<sub>2</sub>O', state: 'g', atoms: { H: 2, O: 1 }, expectedCoeff: 2 }
    ],
    hintZh: '先平衡只出現在少數物質中的 C 與 H，最後再調整出現次數較多的 O₂ 係數。'
  },
  {
    id: 'no-o2',
    titleZh: '一氧化氮氧化為二氧化氮',
    titleEn: 'Nitric Oxide Oxidation',
    reactants: [
      { formula: 'NO', displayHtml: 'NO', state: 'g', atoms: { N: 1, O: 1 }, expectedCoeff: 2 },
      { formula: 'O2', displayHtml: 'O<sub>2</sub>', state: 'g', atoms: { O: 2 }, expectedCoeff: 1 }
    ],
    products: [
      { formula: 'NO2', displayHtml: 'NO<sub>2</sub>', state: 'g', atoms: { N: 1, O: 2 }, expectedCoeff: 2 }
    ],
    hintZh: '若右邊先放 2 個 NO₂，氮原子變為 2，回頭將左邊 NO 也設為 2，氧原子正好為 2 + 2 = 4。'
  },
  {
    id: 'sodium-water',
    titleZh: '金屬鈉與水反應',
    titleEn: 'Sodium + Water',
    reactants: [
      { formula: 'Na', displayHtml: 'Na', state: 's', atoms: { Na: 1 }, expectedCoeff: 2 },
      { formula: 'H2O', displayHtml: 'H<sub>2</sub>O', state: 'l', atoms: { H: 2, O: 1 }, expectedCoeff: 2 }
    ],
    products: [
      { formula: 'NaOH', displayHtml: 'NaOH', state: 'aq', atoms: { Na: 1, O: 1, H: 1 }, expectedCoeff: 2 },
      { formula: 'H2', displayHtml: 'H<sub>2</sub>', state: 'g', atoms: { H: 2 }, expectedCoeff: 1 }
    ],
    hintZh: '右邊 H 原子總數為奇數（1 + 2 = 3），先把 H₂O 係數設為 2，接著把 NaOH 與 Na 各自調整為 2。'
  },
  {
    id: 'iron-rust',
    titleZh: '鐵生鏽生成氧化鐵(III)',
    titleEn: 'Iron Oxidation',
    reactants: [
      { formula: 'Fe', displayHtml: 'Fe', state: 's', atoms: { Fe: 1 }, expectedCoeff: 4 },
      { formula: 'O2', displayHtml: 'O<sub>2</sub>', state: 'g', atoms: { O: 2 }, expectedCoeff: 3 }
    ],
    products: [
      { formula: 'Fe2O3', displayHtml: 'Fe<sub>2</sub>O<sub>3</sub>', state: 's', atoms: { Fe: 2, O: 3 }, expectedCoeff: 2 }
    ],
    hintZh: '氧原子左邊是 2 的倍數、右邊是 3 的倍數，取最小公倍數 6：設 3 O₂ 與 2 Fe₂O₃，再平衡 Fe。'
  }
]

export interface AtomInventoryItem {
  element: string
  nameZh: string
  left: number
  right: number
  balanced: boolean
}

export interface EquationEvaluation {
  inventory: AtomInventoryItem[]
  isBalanced: boolean
  isSmallestWholeNumbers: boolean
}

export function evaluateEquationBalance(
  preset: EquationPreset,
  reactantCoeffs: number[],
  productCoeffs: number[]
): EquationEvaluation {
  const leftCounts: Record<string, number> = {}
  const rightCounts: Record<string, number> = {}
  const elements = new Set<string>()

  preset.reactants.forEach((sp, idx) => {
    const c = Math.max(0, Math.round(reactantCoeffs[idx] ?? 1))
    for (const [el, count] of Object.entries(sp.atoms)) {
      elements.add(el)
      leftCounts[el] = (leftCounts[el] ?? 0) + count * c
    }
  })

  preset.products.forEach((sp, idx) => {
    const c = Math.max(0, Math.round(productCoeffs[idx] ?? 1))
    for (const [el, count] of Object.entries(sp.atoms)) {
      elements.add(el)
      rightCounts[el] = (rightCounts[el] ?? 0) + count * c
    }
  })

  const inventory: AtomInventoryItem[] = Array.from(elements).map((el) => {
    const left = leftCounts[el] ?? 0
    const right = rightCounts[el] ?? 0
    return {
      element: el,
      nameZh: ELEMENT_NAMES_ZH[el] ?? el,
      left,
      right,
      balanced: left === right && left > 0
    }
  })

  const allCoeffs = [...reactantCoeffs, ...productCoeffs].map((c) => Math.max(0, Math.round(c)))
  const allPositive = allCoeffs.every((c) => c > 0)
  const isBalanced = allPositive && inventory.every((item) => item.balanced)
  const isSmallestWholeNumbers = isBalanced && gcdArray(allCoeffs) === 1

  return {
    inventory,
    isBalanced,
    isSmallestWholeNumbers
  }
}

// ---------------------------------------------------------------------------
// Section 2: Reaction Patterns (Combination, Decomposition, Combustion)
// ---------------------------------------------------------------------------

export function predictIonicFormula(
  metalSymbol: string,
  metalCharge: number,
  nonmetalSymbol: string,
  nonmetalChargeAbs: number
): string {
  const divisor = gcd(metalCharge, nonmetalChargeAbs)
  const mSub = nonmetalChargeAbs / divisor
  const nSub = metalCharge / divisor
  return `${metalSymbol}${mSub > 1 ? mSub : ''}${nonmetalSymbol}${nSub > 1 ? nSub : ''}`
}

// ---------------------------------------------------------------------------
// Section 4: Avogadro's Number & Mole Bridge
// ---------------------------------------------------------------------------

export interface MoleBridgeResult {
  moles: number
  grams: number
  particles: number
  targetAtoms: number
}

export function convertFromGrams(
  grams: number,
  molarMass: number,
  targetAtomsPerUnit = 1
): MoleBridgeResult {
  const safeGrams = Math.max(0, grams)
  const moles = molarMass > 0 ? safeGrams / molarMass : 0
  const particles = moles * AVOGADRO_NUMBER
  const targetAtoms = particles * targetAtomsPerUnit
  return { moles, grams: safeGrams, particles, targetAtoms }
}

export function convertFromMoles(
  moles: number,
  molarMass: number,
  targetAtomsPerUnit = 1
): MoleBridgeResult {
  const safeMoles = Math.max(0, moles)
  const grams = safeMoles * molarMass
  const particles = safeMoles * AVOGADRO_NUMBER
  const targetAtoms = particles * targetAtomsPerUnit
  return { moles: safeMoles, grams, particles, targetAtoms }
}

// ---------------------------------------------------------------------------
// Section 5: Empirical & Molecular Formulas + Combustion Analysis
// ---------------------------------------------------------------------------

export interface EmpiricalInputElement {
  symbol: string
  massOrPercent: number
  atomicWeight?: number
}

export interface EmpiricalStepElement {
  symbol: string
  mass: number
  atomicWeight: number
  moles: number
  rawRatio: number
  subscript: number
}

export interface EmpiricalFormulaResult {
  elements: EmpiricalStepElement[]
  multiplier: number
  empiricalFormula: string
  empiricalWeight: number
}

/**
 * Computes empirical formula from element masses (or mass percentages assuming 100 g).
 */
export function calculateEmpiricalFormula(
  inputs: EmpiricalInputElement[]
): EmpiricalFormulaResult {
  const valid = inputs.filter((el) => el.massOrPercent > 0)
  if (valid.length === 0) {
    throw new Error('At least one element with positive mass is required')
  }

  const withMoles = valid.map((item) => {
    const aw = item.atomicWeight ?? ATOMIC_WEIGHTS[item.symbol]
    if (!aw) {
      throw new Error(`Unknown atomic weight for ${item.symbol}`)
    }
    const moles = item.massOrPercent / aw
    return {
      symbol: item.symbol,
      mass: item.massOrPercent,
      atomicWeight: aw,
      moles
    }
  })

  const minMoles = Math.min(...withMoles.map((e) => e.moles))
  const rawRatios = withMoles.map((e) => e.moles / minMoles)

  // Find smallest integer multiplier (1..12) so all ratios are within 0.08 of an integer
  let bestMultiplier = 1
  for (let m = 1; m <= 12; m++) {
    const allClose = rawRatios.every((r) => Math.abs(r * m - Math.round(r * m)) < 0.08)
    if (allClose) {
      bestMultiplier = m
      break
    }
  }

  const elements: EmpiricalStepElement[] = withMoles.map((e, idx) => {
    const rawRatio = rawRatios[idx]!
    const subscript = Math.max(1, Math.round(rawRatio * bestMultiplier))
    return {
      ...e,
      rawRatio,
      subscript
    }
  })

  const empiricalFormula = elements
    .map((e) => `${e.symbol}${e.subscript > 1 ? e.subscript : ''}`)
    .join('')

  const empiricalWeight = elements.reduce((sum, e) => sum + e.subscript * e.atomicWeight, 0)

  return {
    elements,
    multiplier: bestMultiplier,
    empiricalFormula,
    empiricalWeight: Number(empiricalWeight.toFixed(2))
  }
}

export interface MolecularFormulaResult {
  empiricalFormula: string
  empiricalWeight: number
  molecularWeight: number
  factor: number
  molecularFormula: string
}

export function calculateMolecularFormula(
  empiricalElements: Array<{ symbol: string; subscript: number; atomicWeight?: number }>,
  molecularWeight: number
): MolecularFormulaResult {
  const empiricalWeight = empiricalElements.reduce((sum, el) => {
    const aw = el.atomicWeight ?? ATOMIC_WEIGHTS[el.symbol] ?? 0
    return sum + el.subscript * aw
  }, 0)

  const rawFactor = empiricalWeight > 0 ? molecularWeight / empiricalWeight : 1
  const factor = Math.max(1, Math.round(rawFactor))

  const empiricalFormula = empiricalElements
    .map((e) => `${e.symbol}${e.subscript > 1 ? e.subscript : ''}`)
    .join('')

  const molecularFormula = empiricalElements
    .map((e) => `${e.symbol}${e.subscript * factor > 1 ? e.subscript * factor : ''}`)
    .join('')

  return {
    empiricalFormula,
    empiricalWeight: Number(empiricalWeight.toFixed(2)),
    molecularWeight,
    factor,
    molecularFormula
  }
}

export interface CombustionAnalysisResult {
  sampleMassG: number
  co2MassG: number
  h2oMassG: number
  massC: number
  massH: number
  massO: number
  molesC: number
  molesH: number
  molesO: number
  empirical: EmpiricalFormulaResult
}

/**
 * Determines C, H, and optional O masses and empirical formula from combustion analysis.
 */
export function analyzeCombustionSample(
  sampleMassG: number,
  co2MassG: number,
  h2oMassG: number
): CombustionAnalysisResult {
  const mwCO2 = 44.01
  const mwH2O = 18.02
  const awC = 12.01
  const awH = 1.008
  const awO = 16.0

  const molesC = (co2MassG / mwCO2) * 1
  const massC = molesC * awC

  const molesH = (h2oMassG / mwH2O) * 2
  const massH = molesH * awH

  const rawMassO = sampleMassG - (massC + massH)
  const massO = rawMassO > 0.002 ? rawMassO : 0
  const molesO = massO / awO

  const inputs: EmpiricalInputElement[] = [
    { symbol: 'C', massOrPercent: massC, atomicWeight: awC },
    { symbol: 'H', massOrPercent: massH, atomicWeight: awH }
  ]
  if (massO > 0) {
    inputs.push({ symbol: 'O', massOrPercent: massO, atomicWeight: awO })
  }

  const empirical = calculateEmpiricalFormula(inputs)

  return {
    sampleMassG,
    co2MassG,
    h2oMassG,
    massC,
    massH,
    massO,
    molesC,
    molesH,
    molesO,
    empirical
  }
}

export function calculateHydrateWaterCount(
  hydrateMassG: number,
  anhydrousMassG: number,
  anhydrousMolarMass: number
): { waterMassG: number; molesAnhydrous: number; molesWater: number; xRounded: number; xRaw: number } {
  const waterMassG = Math.max(0, hydrateMassG - anhydrousMassG)
  const molesAnhydrous = anhydrousMolarMass > 0 ? anhydrousMassG / anhydrousMolarMass : 0
  const molesWater = waterMassG / 18.02
  const xRaw = molesAnhydrous > 0 ? molesWater / molesAnhydrous : 0
  const xRounded = Math.max(1, Math.round(xRaw))
  return { waterMassG, molesAnhydrous, molesWater, xRounded, xRaw }
}

// ---------------------------------------------------------------------------
// Section 6: Reaction Stoichiometry (Mass-to-Mass)
// ---------------------------------------------------------------------------

export interface StoichiometryPreset {
  id: string
  titleZh: string
  equationHtml: string
  speciesA: { formula: string; nameZh: string; molarMass: number; coeff: number }
  speciesB: { formula: string; nameZh: string; molarMass: number; coeff: number }
  defaultGramsA: number
  minGramsA: number
  maxGramsA: number
  stepGramsA: number
  contextZh: string
}

export const STOICHIOMETRY_PRESETS: StoichiometryPreset[] = [
  {
    id: 'spacecraft-lioh',
    titleZh: '太空艙 CO₂ 吸收器（LiOH）',
    equationHtml: '2 LiOH(s) + CO<sub>2</sub>(g) → Li<sub>2</sub>CO<sub>3</sub>(s) + H<sub>2</sub>O(l)',
    speciesA: { formula: 'LiOH', nameZh: '氫氧化鋰', molarMass: 23.95, coeff: 2 },
    speciesB: { formula: 'CO₂', nameZh: '二氧化碳', molarMass: 44.01, coeff: 1 },
    defaultGramsA: 1.0,
    minGramsA: 0.5,
    maxGramsA: 50,
    stepGramsA: 0.5,
    contextZh: '太空船使用固體氫氧化鋰吸收太空人呼出的二氧化碳，每消耗 2 mol LiOH 可吸收 1 mol CO₂。'
  },
  {
    id: 'butane-lighter',
    titleZh: '打火機丁烷燃燒',
    equationHtml: '2 C<sub>4</sub>H<sub>10</sub>(l) + 13 O<sub>2</sub>(g) → 8 CO<sub>2</sub>(g) + 10 H<sub>2</sub>O(g)',
    speciesA: { formula: 'C₄H₁₀', nameZh: '丁烷', molarMass: 58.0, coeff: 2 },
    speciesB: { formula: 'CO₂', nameZh: '二氧化碳', molarMass: 44.0, coeff: 8 },
    defaultGramsA: 1.0,
    minGramsA: 0.5,
    maxGramsA: 20,
    stepGramsA: 0.5,
    contextZh: '1 mol 丁烷含有 4 個碳原子，燃燒後會產生 4 mol 二氧化碳（係數比 2 : 8）。'
  },
  {
    id: 'glucose-oxidation',
    titleZh: '體內葡萄糖氧化產水',
    equationHtml: 'C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>(s) + 6 O<sub>2</sub>(g) → 6 CO<sub>2</sub>(g) + 6 H<sub>2</sub>O(l)',
    speciesA: { formula: 'C₆H₁₂O₆', nameZh: '葡萄糖', molarMass: 180.0, coeff: 1 },
    speciesB: { formula: 'H₂O', nameZh: '水', molarMass: 18.0, coeff: 6 },
    defaultGramsA: 1.0,
    minGramsA: 0.5,
    maxGramsA: 30,
    stepGramsA: 0.5,
    contextZh: '細胞代謝 1 mol 葡萄糖時會產生 6 mol 水與能量，是生物體內重要的能量反應。'
  },
  {
    id: 'airbag-nan3',
    titleZh: '安全氣囊疊氮化鈉分解',
    equationHtml: '2 NaN<sub>3</sub>(s) → 2 Na(s) + 3 N<sub>2</sub>(g)',
    speciesA: { formula: 'NaN₃', nameZh: '疊氮化鈉', molarMass: 65.0, coeff: 2 },
    speciesB: { formula: 'N₂', nameZh: '氮氣', molarMass: 28.0, coeff: 3 },
    defaultGramsA: 100.0,
    minGramsA: 10,
    maxGramsA: 150,
    stepGramsA: 5,
    contextZh: '撞擊瞬間約 100 g NaN₃ 迅速分解產生大量氮氣，在數十毫秒內撐開安全氣囊。'
  }
]

export interface StoichiometryResult {
  gramsA: number
  molesA: number
  molesB: number
  gramsB: number
}

export function calculateStoichiometry(
  gramsA: number,
  molarMassA: number,
  coeffA: number,
  molarMassB: number,
  coeffB: number
): StoichiometryResult {
  const safeGramsA = Math.max(0, gramsA)
  const molesA = molarMassA > 0 ? safeGramsA / molarMassA : 0
  const molesB = coeffA > 0 ? molesA * (coeffB / coeffA) : 0
  const gramsB = molesB * molarMassB
  return {
    gramsA: safeGramsA,
    molesA,
    molesB,
    gramsB
  }
}

// ---------------------------------------------------------------------------
// Section 7: Limiting Reactant, Before/Change/After Table & Percent Yield
// ---------------------------------------------------------------------------

export interface LimitingReactantPreset {
  id: string
  titleZh: string
  equationHtml: string
  reactant1: { formula: string; nameZh: string; coeff: number; molarMass: number; color: string }
  reactant2: { formula: string; nameZh: string; coeff: number; molarMass: number; color: string }
  product: { formula: string; nameZh: string; coeff: number; molarMass: number; color: string }
  defaultMol1: number
  defaultMol2: number
  maxMol: number
}

export const LIMITING_REACTANT_PRESETS: LimitingReactantPreset[] = [
  {
    id: 'h2-o2',
    titleZh: '氫氧燃料電池（H₂ + O₂ → H₂O）',
    equationHtml: '2 H<sub>2</sub>(g) + O<sub>2</sub>(g) → 2 H<sub>2</sub>O(g)',
    reactant1: { formula: 'H₂', nameZh: '氫氣', coeff: 2, molarMass: 2.02, color: '#0d9488' },
    reactant2: { formula: 'O₂', nameZh: '氧氣', coeff: 1, molarMass: 32.0, color: '#e11d48' },
    product: { formula: 'H₂O', nameZh: '水蒸氣', coeff: 2, molarMass: 18.0, color: '#0284c7' },
    defaultMol1: 10,
    defaultMol2: 7,
    maxMol: 16
  },
  {
    id: 'haber-nh3',
    titleZh: '哈柏法合成氨（N₂ + H₂ → NH₃）',
    equationHtml: 'N<sub>2</sub>(g) + 3 H<sub>2</sub>(g) → 2 NH<sub>3</sub>(g)',
    reactant1: { formula: 'N₂', nameZh: '氮氣', coeff: 1, molarMass: 28.0, color: '#4f46e5' },
    reactant2: { formula: 'H₂', nameZh: '氫氣', coeff: 3, molarMass: 2.02, color: '#0d9488' },
    product: { formula: 'NH₃', nameZh: '氨氣', coeff: 2, molarMass: 17.0, color: '#d97706' },
    defaultMol1: 3,
    defaultMol2: 6,
    maxMol: 12
  }
]

export interface LimitingReactantResult {
  limitingReactant: 'reactant1' | 'reactant2' | 'stoichiometric'
  before: { r1: number; r2: number; prod: number }
  change: { r1: number; r2: number; prod: number }
  after: { r1: number; r2: number; prod: number }
  theoreticalYieldGrams: number
}

export function calculateLimitingReactant(
  mol1: number,
  mol2: number,
  coeff1: number,
  coeff2: number,
  coeffProd: number,
  prodMolarMass: number
): LimitingReactantResult {
  const safe1 = Math.max(0, mol1)
  const safe2 = Math.max(0, mol2)

  const extents1 = coeff1 > 0 ? safe1 / coeff1 : 0
  const extents2 = coeff2 > 0 ? safe2 / coeff2 : 0

  const eps = 1e-9
  let limitingReactant: 'reactant1' | 'reactant2' | 'stoichiometric' = 'stoichiometric'
  if (Math.abs(extents1 - extents2) > eps) {
    limitingReactant = extents1 < extents2 ? 'reactant1' : 'reactant2'
  }

  const reactionExtent = Math.min(extents1, extents2)
  const d1 = -reactionExtent * coeff1
  const d2 = -reactionExtent * coeff2
  const dProd = reactionExtent * coeffProd

  const after1 = Math.max(0, safe1 + d1)
  const after2 = Math.max(0, safe2 + d2)

  return {
    limitingReactant,
    before: { r1: safe1, r2: safe2, prod: 0 },
    change: { r1: d1, r2: d2, prod: dProd },
    after: { r1: after1, r2: after2, prod: dProd },
    theoreticalYieldGrams: dProd * prodMolarMass
  }
}

export function calculatePercentYield(actualYield: number, theoreticalYield: number): number {
  if (theoreticalYield <= 0) return 0
  return Math.max(0, (actualYield / theoreticalYield) * 100)
}
