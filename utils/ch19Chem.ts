/**
 * Chapter 19: Chemical Thermodynamics (化學熱力學)
 * Pure TypeScript calculation utilities, datasets, and SVG coordinate helpers.
 */

export const R_JOULE = 8.314 // J / (mol·K)
export const R_KPA = 8.314 // L·kPa / (mol·K)
export const K_BOLTZMANN = 1.380649e-23 // J / K
export const AVOGADRO = 6.02214076e23 // mol^-1
export const KELVIN_OFFSET = 273.15
export const STANDARD_TEMP_K = 298.15

export type SpontaneityState = 'spontaneous' | 'equilibrium' | 'nonspontaneous'
export type SpontaneityRegime =
  | 'always-spontaneous'
  | 'never-spontaneous'
  | 'spontaneous-low-T'
  | 'spontaneous-high-T'

export function celsiusToKelvin(tempC: number): number {
  return tempC + KELVIN_OFFSET
}

export function kelvinToCelsius(tempK: number): number {
  return tempK - KELVIN_OFFSET
}

// ============================================================================
// 1. Phase Changes, Isothermal Expansion & Second Law
// ============================================================================

export interface PhaseChangePreset {
  id: string
  label: string
  processZh: string
  equation: string
  molarMass: number // g/mol
  defaultMassG: number
  tempC: number
  deltaH_kJPerMol: number // signed: + endothermic, - exothermic
}

export const PHASE_CHANGE_PRESETS: PhaseChangePreset[] = [
  {
    id: 'ice-melting',
    label: '冰塊熔化 (H₂O)',
    processZh: '吸熱熔化',
    equation: 'H₂O(s) → H₂O(l)',
    molarMass: 18.015,
    defaultMassG: 18.02,
    tempC: 0.0,
    deltaH_kJPerMol: 6.01
  },
  {
    id: 'hg-freezing',
    label: '液態汞凝固 (Hg)',
    processZh: '放熱凝固',
    equation: 'Hg(l) → Hg(s)',
    molarMass: 200.59,
    defaultMassG: 50.0,
    tempC: -38.9,
    deltaH_kJPerMol: -2.29
  },
  {
    id: 'na-solidifying',
    label: '熔融鈉凝固 (Na)',
    processZh: '放熱凝固',
    equation: 'Na(l) → Na(s)',
    molarMass: 22.99,
    defaultMassG: 50.0,
    tempC: 97.8,
    deltaH_kJPerMol: -2.60
  },
  {
    id: 'water-boiling',
    label: '液態水沸騰 (H₂O)',
    processZh: '吸熱汽化',
    equation: 'H₂O(l) → H₂O(g)',
    molarMass: 18.015,
    defaultMassG: 18.02,
    tempC: 100.0,
    deltaH_kJPerMol: 40.67
  },
  {
    id: 'hg-boiling',
    label: '液態汞沸騰 (Hg)',
    processZh: '吸熱汽化',
    equation: 'Hg(l) → Hg(g)',
    molarMass: 200.59,
    defaultMassG: 401.18,
    tempC: 356.7,
    deltaH_kJPerMol: 59.11
  }
]

export function calcPhaseChangeEntropy(
  deltaH_kJPerMol: number,
  moles: number,
  tempK: number
): number {
  if (tempK <= 0) throw new Error('Temperature must be positive in Kelvin')
  const qJ = moles * deltaH_kJPerMol * 1000
  return qJ / tempK
}

export function calcPhaseChangeEntropyFromMass(
  massG: number,
  molarMassGPerMol: number,
  deltaH_kJPerMol: number,
  tempK: number
): { moles: number; qJ: number; deltaS_JPerK: number } {
  if (molarMassGPerMol <= 0) throw new Error('Molar mass must be positive')
  if (tempK <= 0) throw new Error('Temperature must be positive in Kelvin')
  const moles = massG / molarMassGPerMol
  const qJ = moles * deltaH_kJPerMol * 1000
  const deltaS_JPerK = qJ / tempK
  return { moles, qJ, deltaS_JPerK }
}

export function calcIsothermalGasExpansionEntropy(
  moles: number,
  v1: number,
  v2: number
): number {
  if (v1 <= 0 || v2 <= 0) throw new Error('Volumes must be positive')
  return moles * R_JOULE * Math.log(v2 / v1)
}

export function calcIsothermalGasPressureEntropy(
  moles: number,
  p1: number,
  p2: number
): number {
  if (p1 <= 0 || p2 <= 0) throw new Error('Pressures must be positive')
  return moles * R_JOULE * Math.log(p1 / p2)
}

export function calcIsothermalGasExpansionWork(
  moles: number,
  tempK: number,
  v1: number,
  v2: number
): number {
  if (v1 <= 0 || v2 <= 0 || tempK <= 0) throw new Error('Invalid gas parameters')
  return -moles * R_JOULE * tempK * Math.log(v2 / v1)
}

export function calcSurroundingsEntropy(deltaH_sys_kJ: number, tempK: number): number {
  if (tempK <= 0) throw new Error('Temperature must be positive in Kelvin')
  return (-deltaH_sys_kJ * 1000) / tempK
}

export function calcUniverseEntropy(
  deltaS_sys_JPerK: number,
  deltaS_surr_JPerK: number,
  tolerance = 0.05
): { deltaS_univ: number; classification: SpontaneityState } {
  const deltaS_univ = deltaS_sys_JPerK + deltaS_surr_JPerK
  if (Math.abs(deltaS_univ) <= tolerance) {
    return { deltaS_univ, classification: 'equilibrium' }
  }
  return {
    deltaS_univ,
    classification: deltaS_univ > 0 ? 'spontaneous' : 'nonspontaneous'
  }
}

// ============================================================================
// 2. Microstates, Probability & Boltzmann Equation
// ============================================================================

export function binomialCoeff(n: number, k: number): number {
  if (k < 0 || k > n) return 0
  if (k === 0 || k === n) return 1
  const m = Math.min(k, n - k)
  let result = 1
  for (let i = 1; i <= m; i++) {
    result = (result * (n - m + i)) / i
  }
  return Math.round(result)
}

export interface TwoFlaskMacrostate {
  leftCount: number
  rightCount: number
  microstates: number
  probability: number
}

export function calcTwoFlaskDistribution(n: number): TwoFlaskMacrostate[] {
  const total = Math.pow(2, n)
  const states: TwoFlaskMacrostate[] = []
  for (let left = 0; left <= n; left++) {
    const microstates = binomialCoeff(n, left)
    states.push({
      leftCount: left,
      rightCount: n - left,
      microstates,
      probability: microstates / total
    })
  }
  return states
}

export function calcAllInLeftProbability(n: number): number {
  return Math.pow(0.5, n)
}

export function calcBoltzmannEntropy(W: number): number {
  if (W < 1) throw new Error('Number of microstates W must be >= 1')
  return K_BOLTZMANN * Math.log(W)
}

export function calcBoltzmannEntropyChange(wInitial: number, wFinal: number): number {
  if (wInitial <= 0 || wFinal <= 0) throw new Error('W must be positive')
  return K_BOLTZMANN * Math.log(wFinal / wInitial)
}

export interface DiceState {
  sum: number
  microstates: number
  probability: number
}

export function calcTwoDiceDistribution(): DiceState[] {
  const counts = new Map<number, number>()
  for (let d1 = 1; d1 <= 6; d1++) {
    for (let d2 = 1; d2 <= 6; d2++) {
      const s = d1 + d2
      counts.set(s, (counts.get(s) ?? 0) + 1)
    }
  }
  const result: DiceState[] = []
  for (let sum = 2; sum <= 12; sum++) {
    const microstates = counts.get(sum) ?? 0
    result.push({ sum, microstates, probability: microstates / 36 })
  }
  return result
}

// ============================================================================
// 3. Standard Molar Entropies & Reaction Thermodynamics
// ============================================================================

export interface SubstanceThermo {
  id: string
  formula: string
  state: 's' | 'l' | 'g' | 'aq'
  nameZh: string
  s0: number // J/(mol·K)
  dhf0: number // kJ/mol
  dgf0: number // kJ/mol
}

export const THERMO_SUBSTANCES: SubstanceThermo[] = [
  { id: 'H2_g', formula: 'H₂(g)', state: 'g', nameZh: '氫氣', s0: 130.6, dhf0: 0, dgf0: 0 },
  { id: 'N2_g', formula: 'N₂(g)', state: 'g', nameZh: '氮氣', s0: 191.5, dhf0: 0, dgf0: 0 },
  { id: 'O2_g', formula: 'O₂(g)', state: 'g', nameZh: '氧氣', s0: 205.0, dhf0: 0, dgf0: 0 },
  { id: 'Cl2_g', formula: 'Cl₂(g)', state: 'g', nameZh: '氯氣', s0: 223.0, dhf0: 0, dgf0: 0 },
  { id: 'NH3_g', formula: 'NH₃(g)', state: 'g', nameZh: '氨氣', s0: 192.5, dhf0: -46.19, dgf0: -16.66 },
  { id: 'NO_g', formula: 'NO(g)', state: 'g', nameZh: '一氧化氮', s0: 210.6, dhf0: 90.37, dgf0: 86.71 },
  { id: 'NO2_g', formula: 'NO₂(g)', state: 'g', nameZh: '二氧化氮', s0: 240.45, dhf0: 33.84, dgf0: 51.84 },
  { id: 'H2O_l', formula: 'H₂O(l)', state: 'l', nameZh: '液態水', s0: 69.9, dhf0: -285.83, dgf0: -237.13 },
  { id: 'H2O_g', formula: 'H₂O(g)', state: 'g', nameZh: '水蒸氣', s0: 188.8, dhf0: -241.82, dgf0: -228.57 },
  { id: 'CO2_g', formula: 'CO₂(g)', state: 'g', nameZh: '二氧化碳', s0: 213.6, dhf0: -393.5, dgf0: -394.4 },
  { id: 'CH4_g', formula: 'CH₄(g)', state: 'g', nameZh: '甲烷', s0: 186.3, dhf0: -74.8, dgf0: -50.8 },
  { id: 'C2H6_g', formula: 'C₂H₆(g)', state: 'g', nameZh: '乙烷', s0: 229.6, dhf0: -84.68, dgf0: -32.89 },
  { id: 'C3H8_g', formula: 'C₃H₈(g)', state: 'g', nameZh: '丙烷', s0: 270.3, dhf0: -103.85, dgf0: -23.47 },
  { id: 'C4H10_g', formula: 'C₄H₁₀(g)', state: 'g', nameZh: '丁烷', s0: 310.1, dhf0: -126.15, dgf0: -17.15 },
  { id: 'CH3OH_l', formula: 'CH₃OH(l)', state: 'l', nameZh: '液態甲醇', s0: 126.8, dhf0: -238.6, dgf0: -166.23 },
  { id: 'CH3OH_g', formula: 'CH₃OH(g)', state: 'g', nameZh: '氣態甲醇', s0: 237.6, dhf0: -201.2, dgf0: -161.9 },
  { id: 'C6H6_l', formula: 'C₆H₆(l)', state: 'l', nameZh: '液態苯', s0: 172.8, dhf0: 49.0, dgf0: 124.5 },
  { id: 'C6H6_g', formula: 'C₆H₆(g)', state: 'g', nameZh: '氣態苯', s0: 269.2, dhf0: 82.9, dgf0: 129.7 },
  { id: 'P4_g', formula: 'P₄(g)', state: 'g', nameZh: '白磷氣體', s0: 280.0, dhf0: 58.9, dgf0: 24.4 },
  { id: 'PCl3_g', formula: 'PCl₃(g)', state: 'g', nameZh: '三氯化磷氣體', s0: 311.7, dhf0: -288.07, dgf0: -269.6 },
  { id: 'Li_s', formula: 'Li(s)', state: 's', nameZh: '固態鋰', s0: 29.1, dhf0: 0, dgf0: 0 },
  { id: 'Na_s', formula: 'Na(s)', state: 's', nameZh: '固態鈉', s0: 51.4, dhf0: 0, dgf0: 0 },
  { id: 'K_s', formula: 'K(s)', state: 's', nameZh: '固態鉀', s0: 64.7, dhf0: 0, dgf0: 0 },
  { id: 'Fe_s', formula: 'Fe(s)', state: 's', nameZh: '固態鐵', s0: 27.23, dhf0: 0, dgf0: 0 },
  { id: 'NaCl_s', formula: 'NaCl(s)', state: 's', nameZh: '氯化鈉晶體', s0: 72.3, dhf0: -410.9, dgf0: -384.0 },
  { id: 'FeCl3_s', formula: 'FeCl₃(s)', state: 's', nameZh: '氯化鐵晶體', s0: 142.3, dhf0: -399.5, dgf0: -334.0 }
]

export const HYDROCARBON_ENTROPY_SERIES = [
  { formula: 'CH₄', nameZh: '甲烷', atoms: 5, s0: 186.3 },
  { formula: 'C₂H₆', nameZh: '乙烷', atoms: 8, s0: 229.6 },
  { formula: 'C₃H₈', nameZh: '丙烷', atoms: 11, s0: 270.3 },
  { formula: 'C₄H₁₀', nameZh: '丁烷', atoms: 14, s0: 310.1 }
]

export interface ReactionTerm {
  formula: string
  coeff: number
  s0: number // J/(mol·K)
  dhf0: number // kJ/mol
  dgf0: number // kJ/mol
}

export interface ReactionPreset {
  id: string
  nameZh: string
  equation: string
  reactants: ReactionTerm[]
  products: ReactionTerm[]
  noteZh: string
}

export const REACTION_PRESETS: ReactionPreset[] = [
  {
    id: 'haber',
    nameZh: '哈伯法合成氨',
    equation: 'N₂(g) + 3 H₂(g) → 2 NH₃(g)',
    reactants: [
      { formula: 'N₂(g)', coeff: 1, s0: 191.5, dhf0: 0, dgf0: 0 },
      { formula: 'H₂(g)', coeff: 3, s0: 130.6, dhf0: 0, dgf0: 0 }
    ],
    products: [
      { formula: 'NH₃(g)', coeff: 2, s0: 192.5, dhf0: -46.19, dgf0: -16.66 }
    ],
    noteZh: '氣體分子數由 4 減為 2，系統熵減少（ΔS° < 0），但因放熱使環境熵大幅增加，室溫下總熵變為正、具自發性。'
  },
  {
    id: 'water-splitting',
    nameZh: '水分解產生氫與氧',
    equation: '2 H₂O(l) → 2 H₂(g) + O₂(g)',
    reactants: [
      { formula: 'H₂O(l)', coeff: 2, s0: 69.9, dhf0: -285.83, dgf0: -237.13 }
    ],
    products: [
      { formula: 'H₂(g)', coeff: 2, s0: 130.6, dhf0: 0, dgf0: 0 },
      { formula: 'O₂(g)', coeff: 1, s0: 205.0, dhf0: 0, dgf0: 0 }
    ],
    noteZh: '液體變成 3 mol 氣體，系統熵大幅增加（+326.4 J/K），但強烈吸熱使室溫下 ΔG° > 0，必須靠外加電能驅動。'
  },
  {
    id: 'pcl3-synthesis',
    nameZh: '白磷與氯氣合成三氯化磷',
    equation: 'P₄(g) + 6 Cl₂(g) → 4 PCl₃(g)',
    reactants: [
      { formula: 'P₄(g)', coeff: 1, s0: 280.0, dhf0: 58.9, dgf0: 24.4 },
      { formula: 'Cl₂(g)', coeff: 6, s0: 223.0, dhf0: 0, dgf0: 0 }
    ],
    products: [
      { formula: 'PCl₃(g)', coeff: 4, s0: 311.7, dhf0: -288.07, dgf0: -269.6 }
    ],
    noteZh: '注意 P₄(g) 並非磷的標準狀態（固態白磷才是），因此其 ΔG°f 不為零；反應大幅放熱且 ΔG° 極負。'
  },
  {
    id: 'propane-combustion',
    nameZh: '丙烷完全燃燒',
    equation: 'C₃H₈(g) + 5 O₂(g) → 3 CO₂(g) + 4 H₂O(l)',
    reactants: [
      { formula: 'C₃H₈(g)', coeff: 1, s0: 270.3, dhf0: -103.85, dgf0: -23.47 },
      { formula: 'O₂(g)', coeff: 5, s0: 205.0, dhf0: 0, dgf0: 0 }
    ],
    products: [
      { formula: 'CO₂(g)', coeff: 3, s0: 213.6, dhf0: -393.5, dgf0: -394.4 },
      { formula: 'H₂O(l)', coeff: 4, s0: 69.9, dhf0: -285.83, dgf0: -237.13 }
    ],
    noteZh: '氣體分子數由 6 減為 3（產生液態水），因此 ΔS° < 0，使得 ΔG°（−2108 kJ）負值幅度略小於 ΔH°（−2220 kJ）。'
  },
  {
    id: 'no-formation',
    nameZh: '氮與氧生成一氧化氮',
    equation: 'N₂(g) + O₂(g) → 2 NO(g)',
    reactants: [
      { formula: 'N₂(g)', coeff: 1, s0: 191.5, dhf0: 0, dgf0: 0 },
      { formula: 'O₂(g)', coeff: 1, s0: 205.0, dhf0: 0, dgf0: 0 }
    ],
    products: [
      { formula: 'NO(g)', coeff: 2, s0: 210.6, dhf0: 90.37, dgf0: 86.71 }
    ],
    noteZh: '室溫下 ΔH° = +180.7 kJ、ΔS° = +24.7 J/K，ΔG° 遠大於 0，因此在常溫空氣中氮氣與氧氣不會自發反應生成 NO。'
  }
]

export function calcReactionStandardThermo(preset: ReactionPreset): {
  deltaH0_kJ: number
  deltaS0_JPerK: number
  deltaG0_kJ: number
  deltaS0_surr_298_JPerK: number
  deltaS0_univ_298_JPerK: number
} {
  const sumProductsH = preset.products.reduce((acc, p) => acc + p.coeff * p.dhf0, 0)
  const sumReactantsH = preset.reactants.reduce((acc, r) => acc + r.coeff * r.dhf0, 0)
  const deltaH0_kJ = sumProductsH - sumReactantsH

  const sumProductsS = preset.products.reduce((acc, p) => acc + p.coeff * p.s0, 0)
  const sumReactantsS = preset.reactants.reduce((acc, r) => acc + r.coeff * r.s0, 0)
  const deltaS0_JPerK = sumProductsS - sumReactantsS

  const sumProductsG = preset.products.reduce((acc, p) => acc + p.coeff * p.dgf0, 0)
  const sumReactantsG = preset.reactants.reduce((acc, r) => acc + r.coeff * r.dgf0, 0)
  const deltaG0_kJ = sumProductsG - sumReactantsG

  const deltaS0_surr_298_JPerK = calcSurroundingsEntropy(deltaH0_kJ, 298)
  const deltaS0_univ_298_JPerK = deltaS0_JPerK + deltaS0_surr_298_JPerK

  return {
    deltaH0_kJ,
    deltaS0_JPerK,
    deltaG0_kJ,
    deltaS0_surr_298_JPerK,
    deltaS0_univ_298_JPerK
  }
}

/**
 * Schematic molar entropy S(T) in J/(mol·K) for water from 0 K to 450 K
 * Used to plot the S–T curve with vertical jumps at 273 K (melting) and 373 K (boiling).
 */
export function calcWaterSchematicEntropy(tempK: number): {
  phase: 'solid' | 'melting' | 'liquid' | 'boiling' | 'gas'
  s_JPerMolK: number
} {
  const t = Math.max(0, Math.min(450, tempK))
  if (t < 273) {
    // Smooth curve from 0 at 0 K to 41.3 J/(mol·K) at 273 K
    const s = 41.3 * Math.pow(t / 273, 1.35)
    return { phase: 'solid', s_JPerMolK: s }
  }
  if (t === 273) {
    return { phase: 'melting', s_JPerMolK: 52.3 }
  }
  if (t < 373) {
    // Liquid from 63.3 J/(mol·K) at 273 K to 86.7 J/(mol·K) at 373 K
    const s = 63.3 + 75.3 * Math.log(t / 273)
    return { phase: 'liquid', s_JPerMolK: s }
  }
  if (t === 373) {
    return { phase: 'boiling', s_JPerMolK: 141.2 }
  }
  // Gas from 195.7 J/(mol·K) at 373 K upward
  const s = 195.7 + 34.0 * Math.log(t / 373)
  return { phase: 'gas', s_JPerMolK: s }
}

// ============================================================================
// 4. Gibbs Free Energy & Temperature Dependence
// ============================================================================

export function calcDeltaG(
  deltaH_kJ: number,
  deltaS_JPerK: number,
  tempK: number,
  tolerance = 0.05
): {
  deltaG_kJ: number
  enthalpyTerm_kJ: number
  entropyTerm_kJ: number
  spontaneity: SpontaneityState
} {
  if (tempK <= 0) throw new Error('Temperature must be positive in Kelvin')
  const enthalpyTerm_kJ = deltaH_kJ
  const entropyTerm_kJ = (-tempK * deltaS_JPerK) / 1000
  const deltaG_kJ = enthalpyTerm_kJ + entropyTerm_kJ

  let spontaneity: SpontaneityState = 'equilibrium'
  if (deltaG_kJ < -tolerance) spontaneity = 'spontaneous'
  else if (deltaG_kJ > tolerance) spontaneity = 'nonspontaneous'

  return { deltaG_kJ, enthalpyTerm_kJ, entropyTerm_kJ, spontaneity }
}

export function classifySpontaneityRegime(
  deltaH_kJ: number,
  deltaS_JPerK: number
): SpontaneityRegime {
  if (deltaH_kJ < 0 && deltaS_JPerK > 0) return 'always-spontaneous'
  if (deltaH_kJ > 0 && deltaS_JPerK < 0) return 'never-spontaneous'
  if (deltaH_kJ <= 0 && deltaS_JPerK <= 0) return 'spontaneous-low-T'
  return 'spontaneous-high-T'
}

export function calcCrossoverTempK(deltaH_kJ: number, deltaS_JPerK: number): number | null {
  if (deltaS_JPerK === 0) return null
  if ((deltaH_kJ > 0 && deltaS_JPerK > 0) || (deltaH_kJ < 0 && deltaS_JPerK < 0)) {
    return (deltaH_kJ * 1000) / deltaS_JPerK
  }
  return null
}

export interface TempReactionPreset {
  id: string
  nameZh: string
  equation: string
  deltaH_kJ: number
  deltaS_JPerK: number
  defaultTempK: number
  minTempK: number
  maxTempK: number
  insightZh: string
}

export const TEMP_REACTION_PRESETS: TempReactionPreset[] = [
  {
    id: 'haber-temp',
    nameZh: '哈伯法合成氨',
    equation: 'N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)',
    deltaH_kJ: -92.38,
    deltaS_JPerK: -198.3,
    defaultTempK: 298,
    minTempK: 200,
    maxTempK: 900,
    insightZh: 'ΔH < 0、ΔS < 0：低溫自發（25°C 時 ΔG° = −33.3 kJ），超過約 466 K（193°C）後 −TΔS 勝出，500°C 時 ΔG ≈ +61 kJ 轉為逆向自發。'
  },
  {
    id: 'ice-melt-temp',
    nameZh: '冰塊熔化',
    equation: 'H₂O(s) ⇌ H₂O(l)',
    deltaH_kJ: 6.01,
    deltaS_JPerK: 22.0,
    defaultTempK: 298,
    minTempK: 220,
    maxTempK: 340,
    insightZh: 'ΔH > 0、ΔS > 0：低於 273 K（0°C）時吸熱項主導而結冰；高於 273 K 時熵項 −TΔS 勝出而自發熔化。'
  },
  {
    id: 'ccl4-boil-temp',
    nameZh: '四氯化碳沸點估算',
    equation: 'CCl₄(l) ⇌ CCl₄(g)',
    deltaH_kJ: 32.6,
    deltaS_JPerK: 95.0,
    defaultTempK: 343,
    minTempK: 250,
    maxTempK: 450,
    insightZh: '利用正常沸點 ΔG° = 0，估算 T_b = ΔH°/ΔS° = 32,600 / 95.0 ≈ 343 K（70°C），相當接近實驗沸點 76.5°C。'
  },
  {
    id: 'ozone-decomp',
    nameZh: '臭氧分解為氧氣',
    equation: '2 O₃(g) → 3 O₂(g)',
    deltaH_kJ: -285.4,
    deltaS_JPerK: 137.4,
    defaultTempK: 298,
    minTempK: 200,
    maxTempK: 800,
    insightZh: 'ΔH < 0 且 ΔS > 0：焓與熵兩股力量同向合作，無論任何溫度 ΔG 恆小於零（永遠自發）。'
  },
  {
    id: 'ozone-form',
    nameZh: '氧氣直接生成臭氧',
    equation: '3 O₂(g) → 2 O₃(g)',
    deltaH_kJ: 285.4,
    deltaS_JPerK: -137.4,
    defaultTempK: 298,
    minTempK: 200,
    maxTempK: 800,
    insightZh: 'ΔH > 0 且 ΔS < 0：既吸熱又減熵，任何溫度下皆非自發，必須靠紫外線或放電提供能量。'
  }
]

// ============================================================================
// 5. Nonstandard ΔG, Equilibrium Constant K & Free Energy Curve
// ============================================================================

export function calcHaberQ(pN2: number, pH2: number, pNH3: number): number {
  if (pN2 <= 0 || pH2 <= 0 || pNH3 <= 0) {
    throw new Error('Partial pressures must be positive')
  }
  return (pNH3 * pNH3) / (pN2 * Math.pow(pH2, 3))
}

export function calcNonstandardDeltaG(
  deltaG0_kJ: number,
  tempK: number,
  Q: number
): number {
  if (tempK <= 0) throw new Error('Temperature must be positive')
  if (Q <= 0) throw new Error('Reaction quotient Q must be positive')
  return deltaG0_kJ + (R_JOULE * tempK * Math.log(Q)) / 1000
}

export function calcEquilibriumConstant(deltaG0_kJ: number, tempK: number): number {
  if (tempK <= 0) throw new Error('Temperature must be positive')
  return Math.exp((-deltaG0_kJ * 1000) / (R_JOULE * tempK))
}

export function calcDeltaG0FromK(K: number, tempK: number): number {
  if (tempK <= 0) throw new Error('Temperature must be positive')
  if (K <= 0) throw new Error('Equilibrium constant K must be positive')
  return (-R_JOULE * tempK * Math.log(K)) / 1000
}

/**
 * Generates a convex free-energy curve G(ξ) vs reaction extent ξ in [0.02, 0.98]
 * for a schematic A ⇌ B reaction with equilibrium extent determined by ΔG° and T.
 * G(ξ) = (1 - ξ) G_A° + ξ G_B° + RT [(1 - ξ) ln(1 - ξ) + ξ ln(ξ)]
 * Setting G_A° = 0 and G_B° = deltaG0_kJ.
 */
export function calcFreeEnergyExtent(
  extent: number,
  deltaG0_kJ: number,
  tempK = 298
): number {
  const x = Math.max(0.005, Math.min(0.995, extent))
  const rt_kJ = (R_JOULE * tempK) / 1000
  const mixing = rt_kJ * ((1 - x) * Math.log(1 - x) + x * Math.log(x))
  return x * deltaG0_kJ + mixing
}

export function calcEquilibriumExtent(deltaG0_kJ: number, tempK = 298): number {
  const K = calcEquilibriumConstant(deltaG0_kJ, tempK)
  if (!Number.isFinite(K)) return 0.995
  return Math.max(0.005, Math.min(0.995, K / (1 + K)))
}

export interface SaltSolubilityThermo {
  id: string
  formula: string
  nameZh: string
  equation: string
  deltaH_kJ: number
  deltaS_JPerK: number
  deltaG_kJ: number
  kspAt298: number
  solubilityNoteZh: string
}

export const SALT_SOLUBILITY_CASES: SaltSolubilityThermo[] = [
  {
    id: 'nacl',
    formula: 'NaCl(s)',
    nameZh: '氯化鈉（可溶鹽）',
    equation: 'NaCl(s) ⇌ Na⁺(aq) + Cl⁻(aq)',
    deltaH_kJ: 3.6,
    deltaS_JPerK: 43.2,
    deltaG_kJ: -9.1,
    kspAt298: calcEquilibriumConstant(-9.1, 298),
    solubilityNoteZh: '溶解僅微幅吸熱（+3.6 kJ/mol），熵增項（−TΔS° ≈ −12.9 kJ/mol）輕易勝出，使 ΔG° < 0、Ksp ≫ 1，屬於高度可溶鹽。'
  },
  {
    id: 'agcl',
    formula: 'AgCl(s)',
    nameZh: '氯化銀（難溶鹽）',
    equation: 'AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)',
    deltaH_kJ: 65.7,
    deltaS_JPerK: 34.3,
    deltaG_kJ: 55.6,
    kspAt298: calcEquilibriumConstant(55.6, 298),
    solubilityNoteZh: '兩者熵增相近，但 AgCl 拆散晶格吸熱極大（+65.7 kJ/mol），熵項無法抵銷，使 ΔG° = +55.6 kJ/mol、Ksp ≈ 1.8 × 10⁻¹⁰，極難溶於水。'
  }
]

// ============================================================================
// 6. Coupled Reactions (Metallurgy & Bioenergetics)
// ============================================================================

export interface CoupledSystem {
  id: string
  titleZh: string
  domainZh: string
  step1Equation: string
  step1Label: string
  step1DeltaG_kJ: number
  step2Equation: string
  step2Label: string
  step2DeltaG_kJ: number
  netEquation: string
  explanationZh: string
}

export const COUPLED_SYSTEMS: CoupledSystem[] = [
  {
    id: 'copper-smelting',
    titleZh: '輝銅礦冶煉純銅',
    domainZh: '工業冶金',
    step1Equation: 'Cu₂S(s) → 2 Cu(s) + S(s)',
    step1Label: '目標反應（非自發）',
    step1DeltaG_kJ: 86.2,
    step2Equation: 'S(s) + O₂(g) → SO₂(g)',
    step2Label: '驅動反應（強自發）',
    step2DeltaG_kJ: -300.4,
    netEquation: 'Cu₂S(s) + O₂(g) → 2 Cu(s) + SO₂(g)',
    explanationZh: '直接分解 Cu₂S 需克服 +86.2 kJ 的自由能障礙；將其與硫在氧氣中燃燒（−300.4 kJ）偶合後，淨 ΔG° = −214.2 kJ，就能自發煉出純銅。'
  },
  {
    id: 'atp-biosynthesis',
    titleZh: 'ATP 水解驅動細胞合成',
    domainZh: '生物能量學',
    step1Equation: '簡單前驅物 → 複雜生物分子（如麩醯胺酸合成）',
    step1Label: '目標合成（非自發）',
    step1DeltaG_kJ: 14.2,
    step2Equation: 'ATP + H₂O → ADP + Pᵢ',
    step2Label: '能量貨幣水解（自發）',
    step2DeltaG_kJ: -30.5,
    netEquation: '簡單前驅物 + ATP → 複雜生物分子 + ADP + Pᵢ',
    explanationZh: '細胞先藉葡萄糖氧化（ΔG° = −2880 kJ/mol）把 ADP 充電成 ATP，再將 ATP 水解（−30.5 kJ/mol）與吸能合成步驟偶合，使淨 ΔG° = −16.3 kJ/mol 順利進行。'
  },
  {
    id: 'methane-coupling',
    titleZh: '天然氣（甲烷）轉化為乙烷',
    domainZh: '石化工業',
    step1Equation: '2 CH₄(g) → C₂H₆(g) + H₂(g)',
    step1Label: '直接脫氫（非自發）',
    step1DeltaG_kJ: 68.7,
    step2Equation: 'H₂(g) + ½ O₂(g) → H₂O(g)',
    step2Label: '氫氣氧化成水（強自發）',
    step2DeltaG_kJ: -228.6,
    netEquation: '2 CH₄(g) + ½ O₂(g) → C₂H₆(g) + H₂O(g)',
    explanationZh: '直接將甲烷耦合為乙烷並釋放 H₂ 在室溫為非自發（+68.7 kJ）；導入適量 O₂ 將 H₂ 轉成 H₂O(g) 後，淨 ΔG° = −159.9 kJ 成為自發過程。'
  }
]

export function calcCoupledDeltaG(
  step1_kJ: number,
  step2_kJ: number
): { netDeltaG_kJ: number; isSpontaneous: boolean } {
  const netDeltaG_kJ = step1_kJ + step2_kJ
  return { netDeltaG_kJ, isSpontaneous: netDeltaG_kJ < 0 }
}

export function calcMaxAtpMoles(
  glucoseDeltaG_kJ = -2880,
  atpHydrolysisDeltaG_kJ = -30.5
): { exactRatio: number; maxWholeAtp: number } {
  const exactRatio = Math.abs(glucoseDeltaG_kJ) / Math.abs(atpHydrolysisDeltaG_kJ)
  return { exactRatio, maxWholeAtp: Math.floor(exactRatio) }
}

// ============================================================================
// Formatting Helpers
// ============================================================================

export function formatScientific(value: number, sigFigs = 2): string {
  if (value === 0) return '0'
  const absVal = Math.abs(value)
  if (absVal >= 0.01 && absVal < 1000) {
    return Number(value.toPrecision(sigFigs + 1)).toString()
  }
  const exp = Math.floor(Math.log10(absVal))
  const mantissa = value / Math.pow(10, exp)
  const digits = Math.max(0, sigFigs - 1)
  return `${mantissa.toFixed(digits)} × 10^${exp}`
}

export function formatSigned(value: number, decimals = 1): string {
  const rounded = Number(value.toFixed(decimals))
  const sign = rounded > 0 ? '+' : ''
  return `${sign}${rounded.toFixed(decimals)}`
}
