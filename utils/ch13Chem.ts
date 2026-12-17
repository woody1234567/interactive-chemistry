// Pure chemistry calculations, constants, and SVG coordinate helpers for Chapter 13: Properties of Solutions

export const R_KPA_L = 8.314462618 // L·kPa / (mol·K), numerically equal to m³·Pa / (mol·K)
export const R_TEXTBOOK_KPA_L = 8.314 // Standard 4-sig-fig value used in general chemistry

// ─── 1. Solution Enthalpy & Calorimetry ──────────────────────────────────────

export interface SolutionEnthalpyPreset {
  id: string
  nameZh: string
  formula: string
  deltaHSolute: number // kJ/mol (> 0)
  deltaHSolvent: number // kJ/mol (> 0)
  deltaHMix: number // kJ/mol (< 0)
  deltaHSoln: number // kJ/mol
  spontaneous: boolean
  applicationZh: string
  mechanismZh: string
}

export const SOLUTION_ENTHALPY_PRESETS: SolutionEnthalpyPreset[] = [
  {
    id: 'mgso4',
    nameZh: '硫酸鎂（運動急用熱敷包）',
    formula: 'MgSO₄(s) + H₂O',
    deltaHSolute: 2880,
    deltaHSolvent: 120,
    deltaHMix: -3091.2,
    deltaHSoln: -91.2,
    spontaneous: true,
    applicationZh: '捏破內袋讓水與無水硫酸鎂混合，強烈放熱可用於運動熱敷。',
    mechanismZh: 'Mg²⁺ 電荷高、半徑小，水合放出的能量遠大於拆開晶格與水分子氫鍵所需的能量。'
  },
  {
    id: 'cacl2',
    nameZh: '氯化鈣（除濕劑／快速融雪劑）',
    formula: 'CaCl₂(s) + H₂O',
    deltaHSolute: 2255,
    deltaHSolvent: 95,
    deltaHMix: -2431.3,
    deltaHSoln: -81.3,
    spontaneous: true,
    applicationZh: '撒在結冰路面除了降低冰點，溶解時放出大量熱能也有助融冰。',
    mechanismZh: 'Ca²⁺ 與 Cl⁻ 強烈水合（ΔH_mix 極負），整體溶解明顯放熱。'
  },
  {
    id: 'nacl',
    nameZh: '氯化鈉（日常食鹽）',
    formula: 'NaCl(s) + H₂O',
    deltaHSolute: 787,
    deltaHSolvent: 56,
    deltaHMix: -839.1,
    deltaHSoln: 3.9,
    spontaneous: true,
    applicationZh: '日常料理溶解食鹽時溫度幾乎不變，卻能輕易大量溶解。',
    mechanismZh: '雖然略微吸熱（+3.9 kJ/mol），但離子分散到水中使系統亂度（熵 ΔS）大幅增加，足以驅動自發溶解。'
  },
  {
    id: 'nh4no3',
    nameZh: '硝酸銨（運動急用冰敷袋）',
    formula: 'NH₄NO₃(s) + H₂O',
    deltaHSolute: 646,
    deltaHSolvent: 50,
    deltaHMix: -669.6,
    deltaHSoln: 26.4,
    spontaneous: true,
    applicationZh: '急用冰敷袋不需冷凍，捏破水袋混合硝酸銨即迅速吸熱降溫。',
    mechanismZh: '拆開晶格與水分子所需的能量略大於水合放熱（+26.4 kJ/mol），但熵增仍足以推動溶解並從周圍吸熱。'
  },
  {
    id: 'octane-water',
    nameZh: '辛烷與水（油水分離）',
    formula: 'C₈H₁₈(l) + H₂O',
    deltaHSolute: 42,
    deltaHSolvent: 185,
    deltaHMix: -32,
    deltaHSoln: 195,
    spontaneous: false,
    applicationZh: '汽油與水搖晃後迅速分層，無法形成均勻溶液。',
    mechanismZh: '破壞水分子間強氫鍵需極高能量，非極性辛烷與水間微弱的色散力完全無法補償，ΔH_soln 過大而不互溶。'
  }
]

export interface SolutionEnthalpyResult {
  deltaHBreak: number
  deltaHMix: number
  deltaHSoln: number
  thermalType: 'exothermic' | 'endothermic' | 'athermal'
  likelyDissolves: boolean
}

export function calculateSolutionEnthalpy(
  deltaHSolute: number,
  deltaHSolvent: number,
  deltaHMix: number
): SolutionEnthalpyResult {
  const deltaHBreak = deltaHSolute + deltaHSolvent
  const deltaHSoln = Number((deltaHBreak + deltaHMix).toFixed(2))
  const thermalType =
    deltaHSoln < -0.5 ? 'exothermic' : deltaHSoln > 0.5 ? 'endothermic' : 'athermal'
  // Moderate endothermicity (< ~45 kJ/mol) can still be overcome by entropy of mixing
  const likelyDissolves = deltaHSoln <= 45
  return {
    deltaHBreak: Number(deltaHBreak.toFixed(2)),
    deltaHMix: Number(deltaHMix.toFixed(2)),
    deltaHSoln,
    thermalType,
    likelyDissolves
  }
}

export function calculateDissolutionTempChange(
  molesSolute: number,
  deltaHSolnKjPerMol: number,
  solutionMassG: number,
  specificHeatJPerGK = 4.18
): { heatReleasedJ: number; deltaTC: number } {
  if (solutionMassG <= 0 || specificHeatJPerGK <= 0) {
    return { heatReleasedJ: 0, deltaTC: 0 }
  }
  const qSolnJ = -molesSolute * deltaHSolnKjPerMol * 1000
  const deltaTC = qSolnJ / (solutionMassG * specificHeatJPerGK)
  return {
    heatReleasedJ: Number(qSolnJ.toFixed(2)),
    deltaTC: Number(deltaTC.toFixed(3))
  }
}

// ─── 2. Saturation, Dynamic Equilibrium & Supersaturation ────────────────────

export type SaturationState = 'unsaturated' | 'saturated' | 'supersaturated'

export interface SaturationEvaluation {
  state: SaturationState
  solubilityLimitG: number
  addedMassG: number
  dissolvedBeforeSeedG: number
  dissolvedAfterSeedG: number
  precipitatedMassG: number
  remainingCapacityG: number
}

export function evaluateSaturationState(
  addedMassG: number,
  solubilityPer100gWater: number,
  waterMassG = 100,
  seeded = false
): SaturationEvaluation {
  const limit = Number(((solubilityPer100gWater * waterMassG) / 100).toFixed(2))
  const added = Math.max(0, addedMassG)

  if (added < limit - 0.05) {
    return {
      state: 'unsaturated',
      solubilityLimitG: limit,
      addedMassG: added,
      dissolvedBeforeSeedG: added,
      dissolvedAfterSeedG: added,
      precipitatedMassG: 0,
      remainingCapacityG: Number((limit - added).toFixed(2))
    }
  }

  if (Math.abs(added - limit) <= 0.05) {
    return {
      state: 'saturated',
      solubilityLimitG: limit,
      addedMassG: added,
      dissolvedBeforeSeedG: limit,
      dissolvedAfterSeedG: limit,
      precipitatedMassG: 0,
      remainingCapacityG: 0
    }
  }

  const excess = Number((added - limit).toFixed(2))
  return {
    state: seeded ? 'saturated' : 'supersaturated',
    solubilityLimitG: limit,
    addedMassG: added,
    dissolvedBeforeSeedG: added,
    dissolvedAfterSeedG: limit,
    precipitatedMassG: seeded ? excess : 0,
    remainingCapacityG: 0
  }
}

// Sodium acetate solubility (g / 100 g H2O) vs temperature (°C)
export const SODIUM_ACETATE_POINTS: Array<{ tempC: number; solubility: number }> = [
  { tempC: 0, solubility: 36 },
  { tempC: 20, solubility: 46 },
  { tempC: 40, solubility: 65 },
  { tempC: 60, solubility: 139 },
  { tempC: 80, solubility: 153 },
  { tempC: 100, solubility: 170 }
]

export function interpolateCurve(
  points: Array<{ tempC: number; solubility: number }>,
  tempC: number
): number {
  if (points.length === 0) return 0
  if (tempC <= points[0]!.tempC) return points[0]!.solubility
  if (tempC >= points[points.length - 1]!.tempC) return points[points.length - 1]!.solubility
  for (let i = 0; i < points.length - 1; i++) {
    const p1 = points[i]!
    const p2 = points[i + 1]!
    if (tempC >= p1.tempC && tempC <= p2.tempC) {
      const ratio = (tempC - p1.tempC) / (p2.tempC - p1.tempC)
      return Number((p1.solubility + ratio * (p2.solubility - p1.solubility)).toFixed(2))
    }
  }
  return points[points.length - 1]!.solubility
}

// ─── 3. Solute–Solvent Interactions & Alcohol Chain Series ───────────────────

export interface AlcoholSolubilityEntry {
  carbons: number
  nameZh: string
  nameEn: string
  formula: string
  /** mol alcohol / 100 g H2O at 20 °C; null means completely miscible (∞) */
  solubilityWater: number | null
  /** mol alcohol / 100 g C6H14 at 20 °C; null means completely miscible (∞) */
  solubilityHexane: number | null
  polarityNoteZh: string
}

export const ALCOHOL_SOLUBILITIES: AlcoholSolubilityEntry[] = [
  {
    carbons: 1,
    nameZh: '甲醇',
    nameEn: 'Methanol',
    formula: 'CH₃OH',
    solubilityWater: null,
    solubilityHexane: 0.12,
    polarityNoteZh: '碳鏈極短，極性 −OH 基團主導分子性質，與水完全互溶，但在非極性己烷中溶解度有限。'
  },
  {
    carbons: 2,
    nameZh: '乙醇',
    nameEn: 'Ethanol',
    formula: 'CH₃CH₂OH',
    solubilityWater: null,
    solubilityHexane: null,
    polarityNoteZh: '兼具氫鍵能力與短碳鏈，是極佳的兩親性溶劑，與水及己烷皆完全互溶。'
  },
  {
    carbons: 3,
    nameZh: '丙醇',
    nameEn: 'Propanol',
    formula: 'CH₃(CH₂)₂OH',
    solubilityWater: null,
    solubilityHexane: null,
    polarityNoteZh: '三個碳的疏水尾巴仍未壓過 −OH 氫鍵，對水與己烷依然完全互溶。'
  },
  {
    carbons: 4,
    nameZh: '丁醇',
    nameEn: 'Butanol',
    formula: 'CH₃(CH₂)₃OH',
    solubilityWater: 0.11,
    solubilityHexane: null,
    polarityNoteZh: '碳鏈拉長至 4 個碳，分子逐漸偏向非極性，在水中的溶解度驟降至 0.11 mol/100 g。'
  },
  {
    carbons: 5,
    nameZh: '戊醇',
    nameEn: 'Pentanol',
    formula: 'CH₃(CH₂)₄OH',
    solubilityWater: 0.030,
    solubilityHexane: null,
    polarityNoteZh: '疏水碳鏈佔比越來越大，水分子不願為它破壞彼此氫鍵，水中溶解度續降。'
  },
  {
    carbons: 6,
    nameZh: '己醇',
    nameEn: 'Hexanol',
    formula: 'CH₃(CH₂)₅OH',
    solubilityWater: 0.0058,
    solubilityHexane: null,
    polarityNoteZh: '行為已高度近似己烷，幾乎難溶於水（0.0058 mol/100 g），但在己烷中完全互溶。'
  }
]

// ─── 4. Henry's Law & Temperature Solubility Curves ──────────────────────────

export interface GasHenryConstant {
  id: string
  formula: string
  nameZh: string
  molarMass: number
  /** Henry's law constant at 25 °C in M/kPa (== mol/(m³·Pa)) */
  k25C: number
  /** Solubility in water at 20 °C and 101.3 kPa (in mM) */
  solubility20C_mM: number
  color: string
}

export const GAS_HENRY_CONSTANTS: GasHenryConstant[] = [
  {
    id: 'He',
    formula: 'He',
    nameZh: '氦氣',
    molarMass: 4.0,
    k25C: 3.7e-6,
    solubility20C_mM: 0.39,
    color: '#8b5cf6'
  },
  {
    id: 'N2',
    formula: 'N₂',
    nameZh: '氮氣',
    molarMass: 28.0,
    k25C: 6.1e-6,
    solubility20C_mM: 0.69,
    color: '#0284c7'
  },
  {
    id: 'O2',
    formula: 'O₂',
    nameZh: '氧氣',
    molarMass: 32.0,
    k25C: 1.3e-5,
    solubility20C_mM: 1.38,
    color: '#0d9488'
  },
  {
    id: 'Ar',
    formula: 'Ar',
    nameZh: '氬氣',
    molarMass: 39.9,
    k25C: 1.4e-5,
    solubility20C_mM: 1.50,
    color: '#059669'
  },
  {
    id: 'Kr',
    formula: 'Kr',
    nameZh: '氪氣',
    molarMass: 83.8,
    k25C: 2.5e-5,
    solubility20C_mM: 2.79,
    color: '#d97706'
  },
  {
    id: 'CO2',
    formula: 'CO₂',
    nameZh: '二氧化碳',
    molarMass: 44.0,
    k25C: 3.4e-4,
    solubility20C_mM: 38.6,
    color: '#e11d48'
  }
]

/**
 * Henry's Law: Sg = k * Pg
 * @param kMPerKpa Henry's law constant in M/kPa (numerically identical to mol/(m³·Pa))
 * @param partialPressureKpa Partial pressure of gas above solution in kPa
 * @returns Solubility in mol/L (M)
 */
export function calculateHenrySolubility(kMPerKpa: number, partialPressureKpa: number): number {
  if (kMPerKpa < 0 || partialPressureKpa < 0) return 0
  return kMPerKpa * partialPressureKpa
}

export interface DivingGasProfile {
  depthMeters: number
  totalPressureKpa: number
  pO2Kpa: number
  pInertKpa: number
  inertGasLabel: string
  dissolvedInertMm: number
  surfaceInertMm: number
  excessInertMm: number
}

export function calculateDivingGasProfile(
  depthMeters: number,
  gasMix: 'air' | 'heliox'
): DivingGasProfile {
  const depth = Math.max(0, depthMeters)
  // Every 10 m of water adds ~101.3 kPa (1 atm)
  const totalPressureKpa = Number((101.3 * (1 + depth / 10)).toFixed(1))
  const o2Fraction = gasMix === 'air' ? 0.21 : 0.05
  const inertFraction = gasMix === 'air' ? 0.78 : 0.95
  const kInert = gasMix === 'air' ? 6.1e-6 : 3.7e-6 // N2 vs He in M/kPa

  const pO2Kpa = Number((totalPressureKpa * o2Fraction).toFixed(1))
  const pInertKpa = Number((totalPressureKpa * inertFraction).toFixed(1))
  const dissolvedInertMm = Number((calculateHenrySolubility(kInert, pInertKpa) * 1000).toFixed(3))
  const surfaceInertMm = Number((calculateHenrySolubility(kInert, 101.3 * inertFraction) * 1000).toFixed(3))
  const excessInertMm = Number(Math.max(0, dissolvedInertMm - surfaceInertMm).toFixed(3))

  return {
    depthMeters: depth,
    totalPressureKpa,
    pO2Kpa,
    pInertKpa,
    inertGasLabel: gasMix === 'air' ? 'N₂（氮氣）' : 'He（氦氣）',
    dissolvedInertMm,
    surfaceInertMm,
    excessInertMm
  }
}

export interface SolubilityCurveDef {
  id: string
  formula: string
  nameZh: string
  color: string
  trend: 'increase' | 'flat' | 'decrease'
  points: Array<{ tempC: number; solubility: number }>
}

// Ionic solids solubility in water (g salt / 100 g H2O) from 0 to 100 °C
export const SOLID_SOLUBILITY_CURVES: SolubilityCurveDef[] = [
  {
    id: 'NaNO3',
    formula: 'NaNO₃',
    nameZh: '硝酸鈉',
    color: '#e11d48',
    trend: 'increase',
    points: [
      { tempC: 0, solubility: 73 },
      { tempC: 20, solubility: 88 },
      { tempC: 35, solubility: 100 }
    ]
  },
  {
    id: 'CaCl2',
    formula: 'CaCl₂',
    nameZh: '氯化鈣',
    color: '#d97706',
    trend: 'increase',
    points: [
      { tempC: 0, solubility: 59 },
      { tempC: 10, solubility: 65 },
      { tempC: 20, solubility: 75 },
      { tempC: 30, solubility: 100 }
    ]
  },
  {
    id: 'KNO3',
    formula: 'KNO₃',
    nameZh: '硝酸鉀',
    color: '#0d9488',
    trend: 'increase',
    points: [
      { tempC: 0, solubility: 13 },
      { tempC: 20, solubility: 32 },
      { tempC: 40, solubility: 63 },
      { tempC: 55, solubility: 100 }
    ]
  },
  {
    id: 'K2Cr2O7',
    formula: 'K₂Cr₂O₇',
    nameZh: '重鉻酸鉀',
    color: '#7c3aed',
    trend: 'increase',
    points: [
      { tempC: 0, solubility: 5 },
      { tempC: 20, solubility: 12 },
      { tempC: 40, solubility: 26 },
      { tempC: 60, solubility: 45 },
      { tempC: 80, solubility: 67 },
      { tempC: 100, solubility: 80 }
    ]
  },
  {
    id: 'KCl',
    formula: 'KCl',
    nameZh: '氯化鉀',
    color: '#2563eb',
    trend: 'increase',
    points: [
      { tempC: 0, solubility: 28 },
      { tempC: 20, solubility: 34 },
      { tempC: 40, solubility: 40 },
      { tempC: 60, solubility: 46 },
      { tempC: 80, solubility: 51 },
      { tempC: 100, solubility: 57 }
    ]
  },
  {
    id: 'NaCl',
    formula: 'NaCl',
    nameZh: '氯化鈉',
    color: '#475569',
    trend: 'flat',
    points: [
      { tempC: 0, solubility: 35.7 },
      { tempC: 20, solubility: 36.0 },
      { tempC: 50, solubility: 37.0 },
      { tempC: 80, solubility: 38.4 },
      { tempC: 100, solubility: 39.8 }
    ]
  },
  {
    id: 'KClO3',
    formula: 'KClO₃',
    nameZh: '氯酸鉀',
    color: '#059669',
    trend: 'increase',
    points: [
      { tempC: 0, solubility: 3.3 },
      { tempC: 20, solubility: 7.3 },
      { tempC: 40, solubility: 14 },
      { tempC: 60, solubility: 24 },
      { tempC: 80, solubility: 38 },
      { tempC: 100, solubility: 56 }
    ]
  },
  {
    id: 'Ce2SO43',
    formula: 'Ce₂(SO₄)₃',
    nameZh: '硫酸鈰(III)',
    color: '#db2777',
    trend: 'decrease',
    points: [
      { tempC: 0, solubility: 19 },
      { tempC: 10, solubility: 11 },
      { tempC: 20, solubility: 6 },
      { tempC: 40, solubility: 3 },
      { tempC: 60, solubility: 2 },
      { tempC: 100, solubility: 1.5 }
    ]
  }
]

// Gas solubility in water (mM at 101.3 kPa) from 0 to 50 °C
export const GAS_TEMP_SOLUBILITY_CURVES: SolubilityCurveDef[] = [
  {
    id: 'CH4',
    formula: 'CH₄',
    nameZh: '甲烷',
    color: '#e11d48',
    trend: 'decrease',
    points: [
      { tempC: 0, solubility: 2.50 },
      { tempC: 10, solubility: 1.90 },
      { tempC: 20, solubility: 1.50 },
      { tempC: 30, solubility: 1.25 },
      { tempC: 40, solubility: 1.07 },
      { tempC: 50, solubility: 0.96 }
    ]
  },
  {
    id: 'O2',
    formula: 'O₂',
    nameZh: '氧氣',
    color: '#0d9488',
    trend: 'decrease',
    points: [
      { tempC: 0, solubility: 2.18 },
      { tempC: 10, solubility: 1.70 },
      { tempC: 20, solubility: 1.38 },
      { tempC: 30, solubility: 1.16 },
      { tempC: 40, solubility: 1.01 },
      { tempC: 50, solubility: 0.90 }
    ]
  },
  {
    id: 'CO',
    formula: 'CO',
    nameZh: '一氧化碳',
    color: '#2563eb',
    trend: 'decrease',
    points: [
      { tempC: 0, solubility: 1.58 },
      { tempC: 10, solubility: 1.26 },
      { tempC: 20, solubility: 1.04 },
      { tempC: 30, solubility: 0.89 },
      { tempC: 40, solubility: 0.79 },
      { tempC: 50, solubility: 0.72 }
    ]
  },
  {
    id: 'N2',
    formula: 'N₂',
    nameZh: '氮氣',
    color: '#d97706',
    trend: 'decrease',
    points: [
      { tempC: 0, solubility: 1.05 },
      { tempC: 10, solubility: 0.84 },
      { tempC: 20, solubility: 0.69 },
      { tempC: 30, solubility: 0.60 },
      { tempC: 40, solubility: 0.53 },
      { tempC: 50, solubility: 0.49 }
    ]
  },
  {
    id: 'He',
    formula: 'He',
    nameZh: '氦氣',
    color: '#7c3aed',
    trend: 'decrease',
    points: [
      { tempC: 0, solubility: 0.42 },
      { tempC: 10, solubility: 0.40 },
      { tempC: 20, solubility: 0.39 },
      { tempC: 30, solubility: 0.38 },
      { tempC: 40, solubility: 0.37 },
      { tempC: 50, solubility: 0.37 }
    ]
  }
]

// ─── 5. Concentration Units & Interconversion ────────────────────────────────

export interface ConcentrationInput {
  soluteMassG: number
  solventMassG: number
  soluteMolarMass: number
  solventMolarMass: number
  solutionDensityGPerMl: number
}

export interface ConcentrationResult {
  totalMassG: number
  soluteMoles: number
  solventMoles: number
  solutionVolumeL: number
  massPercent: number
  ppm: number
  ppb: number
  moleFractionSolute: number
  moleFractionSolvent: number
  molality: number
  molarity: number
}

export function calculateAllConcentrations(input: ConcentrationInput): ConcentrationResult {
  const { soluteMassG, solventMassG, soluteMolarMass, solventMolarMass, solutionDensityGPerMl } =
    input
  const totalMassG = soluteMassG + solventMassG
  if (
    totalMassG <= 0 ||
    solventMassG <= 0 ||
    soluteMolarMass <= 0 ||
    solventMolarMass <= 0 ||
    solutionDensityGPerMl <= 0
  ) {
    return {
      totalMassG: 0,
      soluteMoles: 0,
      solventMoles: 0,
      solutionVolumeL: 0,
      massPercent: 0,
      ppm: 0,
      ppb: 0,
      moleFractionSolute: 0,
      moleFractionSolvent: 1,
      molality: 0,
      molarity: 0
    }
  }

  const soluteMoles = soluteMassG / soluteMolarMass
  const solventMoles = solventMassG / solventMolarMass
  const totalMoles = soluteMoles + solventMoles
  const solutionVolumeMl = totalMassG / solutionDensityGPerMl
  const solutionVolumeL = solutionVolumeMl / 1000
  const massFraction = soluteMassG / totalMassG

  return {
    totalMassG,
    soluteMoles,
    solventMoles,
    solutionVolumeL,
    massPercent: massFraction * 100,
    ppm: massFraction * 1e6,
    ppb: massFraction * 1e9,
    moleFractionSolute: soluteMoles / totalMoles,
    moleFractionSolvent: solventMoles / totalMoles,
    molality: soluteMoles / (solventMassG / 1000),
    molarity: soluteMoles / solutionVolumeL
  }
}

export interface ConcentrationPreset {
  id: string
  labelZh: string
  soluteName: string
  solventName: string
  input: ConcentrationInput
  noteZh: string
}

export const CONCENTRATION_PRESETS: ConcentrationPreset[] = [
  {
    id: 'glucose-aq',
    labelZh: '葡萄糖水溶液（13.5 g / 100 g 水）',
    soluteName: '葡萄糖 C₆H₁₂O₆',
    solventName: '水 H₂O',
    input: {
      soluteMassG: 13.5,
      solventMassG: 100.0,
      soluteMolarMass: 180.16,
      solventMolarMass: 18.015,
      solutionDensityGPerMl: 1.045
    },
    noteZh: '重量百分率為 11.9%，屬於典型稀水溶液，體積莫耳濃度 M 與重量莫耳濃度 m 數值接近。'
  },
  {
    id: 'hcl-36',
    labelZh: '濃鹽酸（36% HCl）',
    soluteName: '氯化氫 HCl',
    solventName: '水 H₂O',
    input: {
      soluteMassG: 36.0,
      solventMassG: 64.0,
      soluteMolarMass: 36.46,
      solventMolarMass: 18.015,
      solutionDensityGPerMl: 1.18
    },
    noteZh: '假設 100 g 溶液含 36 g HCl 與 64 g 水：X_HCl ≈ 0.22，m ≈ 15.4 m，M ≈ 11.7 M。'
  },
  {
    id: 'toluene-benzene',
    labelZh: '甲苯溶於苯（有機溶液）',
    soluteName: '甲苯 C₇H₈',
    solventName: '苯 C₆H₆',
    input: {
      soluteMassG: 5.0,
      solventMassG: 225.0,
      soluteMolarMass: 92.14,
      solventMolarMass: 78.11,
      solutionDensityGPerMl: 0.876
    },
    noteZh: '密度低於水（0.876 g/mL），溶液體積 263 mL 對應 0.225 kg 溶劑，M ≈ 0.21 M、m ≈ 0.24 m。'
  },
  {
    id: 'nh3-28',
    labelZh: '市售濃氨水（28% NH₃）',
    soluteName: '氨 NH₃',
    solventName: '水 H₂O',
    input: {
      soluteMassG: 28.0,
      solventMassG: 72.0,
      soluteMolarMass: 17.03,
      solventMolarMass: 18.015,
      solutionDensityGPerMl: 0.90
    },
    noteZh: '濃氨水密度僅 0.90 g/mL（比水輕），換算可得莫耳濃度約 14.8 M（≈ 15 M）。'
  },
  {
    id: 'vitamin-c',
    labelZh: '高濃度維生素 C 水溶液',
    soluteName: '抗壞血酸 C₆H₈O₆',
    solventName: '水 H₂O',
    input: {
      soluteMassG: 80.5,
      solventMassG: 210.0,
      soluteMolarMass: 176.12,
      solventMolarMass: 18.015,
      solutionDensityGPerMl: 1.22
    },
    noteZh: '在 55 °C 下密度達 1.22 g/mL，重量百分率 27.7%、m ≈ 2.18 m、M ≈ 1.92 M。'
  }
]

export function calculateThermalMolarityShift(
  molarityAt20C: number,
  molality: number,
  tempC: number,
  thermalExpansionPerK = 0.00035
): { tempC: number; volumeFactor: number; molarityAtT: number; molalityAtT: number } {
  const volumeFactor = 1 + thermalExpansionPerK * (tempC - 20)
  return {
    tempC,
    volumeFactor: Number(volumeFactor.toFixed(4)),
    molarityAtT: Number((molarityAt20C / volumeFactor).toFixed(4)),
    molalityAtT: Number(molality.toFixed(4))
  }
}

// ─── 6. Raoult's Law & Binary Volatile Ideal Solutions ───────────────────────

export interface RaoultNonvolatileResult {
  xSolvent: number
  xSolute: number
  pSolnKpa: number
  deltaPKpa: number
  percentRetained: number
}

export function calculateRaoultNonvolatile(
  molesSolvent: number,
  molesSolute: number,
  pPureSolventKpa: number,
  vantHoffI = 1
): RaoultNonvolatileResult {
  const effectiveSoluteMoles = Math.max(0, molesSolute) * Math.max(1, vantHoffI)
  const totalMoles = molesSolvent + effectiveSoluteMoles
  if (totalMoles <= 0 || molesSolvent <= 0) {
    return {
      xSolvent: 0,
      xSolute: 1,
      pSolnKpa: 0,
      deltaPKpa: pPureSolventKpa,
      percentRetained: 0
    }
  }
  const xSolvent = molesSolvent / totalMoles
  const xSolute = effectiveSoluteMoles / totalMoles
  const pSolnKpa = xSolvent * pPureSolventKpa
  const deltaPKpa = xSolute * pPureSolventKpa
  return {
    xSolvent,
    xSolute,
    pSolnKpa,
    deltaPKpa,
    percentRetained: xSolvent * 100
  }
}

export interface BinaryIdealResult {
  xA: number
  xB: number
  pAKpa: number
  pBKpa: number
  pTotalKpa: number
  yA: number // Mole fraction of A in vapor
  yB: number // Mole fraction of B in vapor
}

export function calculateBinaryIdealSolution(
  xA: number,
  pPureAKpa: number,
  pPureBKpa: number
): BinaryIdealResult {
  const clampedXA = Math.min(1, Math.max(0, xA))
  const xB = 1 - clampedXA
  const pAKpa = clampedXA * pPureAKpa
  const pBKpa = xB * pPureBKpa
  const pTotalKpa = pAKpa + pBKpa
  const yA = pTotalKpa > 0 ? pAKpa / pTotalKpa : 0
  return {
    xA: clampedXA,
    xB,
    pAKpa,
    pBKpa,
    pTotalKpa,
    yA,
    yB: 1 - yA
  }
}

// ─── 7. Boiling-Point Elevation, Freezing-Point Depression & van't Hoff ──────

export interface SolventColligativeConstant {
  id: string
  nameZh: string
  formula: string
  tbPureC: number
  kbCPerM: number
  tfPureC: number
  kfCPerM: number
}

export const SOLVENT_COLLIGATIVE_CONSTANTS: SolventColligativeConstant[] = [
  { id: 'water', nameZh: '水', formula: 'H₂O', tbPureC: 100.0, kbCPerM: 0.51, tfPureC: 0.0, kfCPerM: 1.86 },
  { id: 'benzene', nameZh: '苯', formula: 'C₆H₆', tbPureC: 80.1, kbCPerM: 2.53, tfPureC: 5.5, kfCPerM: 5.12 },
  { id: 'ethanol', nameZh: '乙醇', formula: 'C₂H₅OH', tbPureC: 78.4, kbCPerM: 1.22, tfPureC: -114.6, kfCPerM: 1.99 },
  { id: 'ccl4', nameZh: '四氯化碳', formula: 'CCl₄', tbPureC: 76.8, kbCPerM: 5.02, tfPureC: -22.3, kfCPerM: 29.8 },
  { id: 'chcl3', nameZh: '氯仿（三氯甲烷）', formula: 'CHCl₃', tbPureC: 61.2, kbCPerM: 3.63, tfPureC: -63.5, kfCPerM: 4.68 }
]

export interface BoilingFreezingResult {
  deltaTbC: number
  tbSolutionC: number
  deltaTfC: number // Negative value
  tfSolutionC: number
  liquidRangePureC: number
  liquidRangeSolutionC: number
}

export function calculateBoilingFreezingPoints(
  solvent: SolventColligativeConstant,
  molality: number,
  vantHoffI = 1
): BoilingFreezingResult {
  const m = Math.max(0, molality)
  const i = Math.max(1, vantHoffI)
  const deltaTbC = i * solvent.kbCPerM * m
  const deltaTfC = -i * solvent.kfCPerM * m
  const tbSolutionC = solvent.tbPureC + deltaTbC
  const tfSolutionC = solvent.tfPureC + deltaTfC
  return {
    deltaTbC,
    tbSolutionC,
    deltaTfC,
    tfSolutionC,
    liquidRangePureC: solvent.tbPureC - solvent.tfPureC,
    liquidRangeSolutionC: tbSolutionC - tfSolutionC
  }
}

export interface VantHoffEntry {
  id: string
  formula: string
  nameZh: string
  ionCharges: string
  i0100: number
  i0010: number
  i0001: number
  iExpected: number
  noteZh: string
}

export const VANT_HOFF_DATA: VantHoffEntry[] = [
  {
    id: 'sucrose',
    formula: 'C₁₂H₂₂O₁₁',
    nameZh: '蔗糖（非電解質）',
    ionCharges: '無離子（中性分子）',
    i0100: 1.00,
    i0010: 1.00,
    i0001: 1.00,
    iExpected: 1.00,
    noteZh: '不解離也不產生離子對，在各濃度下實測 i 恆為 1.00。'
  },
  {
    id: 'nacl',
    formula: 'NaCl',
    nameZh: '氯化鈉',
    ionCharges: '+1 / −1',
    i0100: 1.87,
    i0010: 1.94,
    i0001: 1.97,
    iExpected: 2.00,
    noteZh: '一價離子間靜電吸引較弱，0.100 m 時已有輕微離子對，稀釋後迅速逼近 2.00。'
  },
  {
    id: 'k2so4',
    formula: 'K₂SO₄',
    nameZh: '硫酸鉀',
    ionCharges: '+1 / −2（3 個離子）',
    i0100: 2.32,
    i0010: 2.70,
    i0001: 2.84,
    iExpected: 3.00,
    noteZh: '含二價硫酸根離子 SO₄²⁻，較濃時靜電吸引明顯（i = 2.32），稀釋後顯著回升至 2.84。'
  },
  {
    id: 'mgso4',
    formula: 'MgSO₄',
    nameZh: '硫酸鎂',
    ionCharges: '+2 / −2',
    i0100: 1.21,
    i0010: 1.53,
    i0001: 1.82,
    iExpected: 2.00,
    noteZh: '陰陽離子皆為二價，靜電引力最強，0.100 m 時大量形成離子對，實測 i 僅 1.21！'
  }
]

export function calculateMeasuredVantHoff(
  measuredColligative: number,
  nonelectrolyteExpected: number
): number {
  if (nonelectrolyteExpected === 0) return 1
  return measuredColligative / nonelectrolyteExpected
}

// ─── 8. Osmotic Pressure & Molar Mass Determination ──────────────────────────

export function calculateOsmoticPressureKPa(
  molarityM: number,
  tempC: number,
  vantHoffI = 1
): number {
  const tempK = tempC + 273.15
  if (molarityM <= 0 || tempK <= 0) return 0
  return vantHoffI * molarityM * R_TEXTBOOK_KPA_L * tempK
}

export type TonicityClass = 'hypotonic' | 'isotonic' | 'hypertonic'

export function classifyTonicity(effectiveOsmolarityM: number): {
  tonicity: TonicityClass
  cellOutcomeZh: string
  waterFlowZh: string
} {
  // Human blood plasma is ~0.30–0.32 osmol/L (0.31 M glucose or 0.155 M NaCl -> 0.31 M particles)
  if (effectiveOsmolarityM < 0.27) {
    return {
      tonicity: 'hypotonic',
      cellOutcomeZh: '溶血（Hemolysis）：水分大量湧入紅血球，細胞膨脹甚至破裂。',
      waterFlowZh: '水分由細胞外淨流入紅血球內部'
    }
  }
  if (effectiveOsmolarityM > 0.35) {
    return {
      tonicity: 'hypertonic',
      cellOutcomeZh: '皺縮（Crenation）：細胞內水分大量滲出，紅血球萎縮成鋸齒狀。',
      waterFlowZh: '水分由紅血球內部淨流出至細胞外'
    }
  }
  return {
    tonicity: 'isotonic',
    cellOutcomeZh: '等張平衡（Isotonic）：水分進出速率相等，紅血球維持正常雙凹圓盤形狀。',
    waterFlowZh: '進出細胞膜之水分子速率達動態平衡'
  }
}

export function calculateMolarMassFromBoilingElevation(
  soluteMassG: number,
  solventMassKg: number,
  deltaTbC: number,
  kbCPerM: number,
  vantHoffI = 1
): { molality: number; moles: number; molarMassGPerMol: number } {
  if (deltaTbC <= 0 || kbCPerM <= 0 || solventMassKg <= 0 || soluteMassG <= 0) {
    return { molality: 0, moles: 0, molarMassGPerMol: 0 }
  }
  const molality = deltaTbC / (vantHoffI * kbCPerM)
  const moles = molality * solventMassKg
  return {
    molality,
    moles,
    molarMassGPerMol: soluteMassG / moles
  }
}

export function calculateMolarMassFromFreezingDepression(
  soluteMassG: number,
  solventMassKg: number,
  absDeltaTfC: number,
  kfCPerM: number,
  vantHoffI = 1
): { molality: number; moles: number; molarMassGPerMol: number } {
  if (absDeltaTfC <= 0 || kfCPerM <= 0 || solventMassKg <= 0 || soluteMassG <= 0) {
    return { molality: 0, moles: 0, molarMassGPerMol: 0 }
  }
  const molality = absDeltaTfC / (vantHoffI * kfCPerM)
  const moles = molality * solventMassKg
  return {
    molality,
    moles,
    molarMassGPerMol: soluteMassG / moles
  }
}

export function calculateMolarMassFromOsmoticPressure(
  soluteMassG: number,
  volumeL: number,
  osmoticPressureKpa: number,
  tempC: number,
  vantHoffI = 1
): { molarity: number; moles: number; molarMassGPerMol: number } {
  const tempK = tempC + 273.15
  if (osmoticPressureKpa <= 0 || volumeL <= 0 || soluteMassG <= 0 || tempK <= 0) {
    return { molarity: 0, moles: 0, molarMassGPerMol: 0 }
  }
  const molarity = osmoticPressureKpa / (vantHoffI * R_TEXTBOOK_KPA_L * tempK)
  const moles = molarity * volumeL
  return {
    molarity,
    moles,
    molarMassGPerMol: soluteMassG / moles
  }
}

// ─── 9. Colloids & Brownian Motion ───────────────────────────────────────────

export type DispersionClass = 'solution' | 'colloid' | 'suspension'

export function classifyDispersionBySize(diameterNm: number): {
  category: DispersionClass
  labelZh: string
  tyndall: boolean
  settlesByGravity: boolean
  summaryZh: string
} {
  if (diameterNm < 5) {
    return {
      category: 'solution',
      labelZh: '真溶液（True Solution）',
      tyndall: false,
      settlesByGravity: false,
      summaryZh: '粒子直徑小於 5 nm（如離子、葡萄糖分子），均勻透明、不散射可見光、靜置不沉澱。'
    }
  }
  if (diameterNm <= 1000) {
    return {
      category: 'colloid',
      labelZh: '膠體分散系（Colloid）',
      tyndall: true,
      settlesByGravity: false,
      summaryZh: '粒子介於 5–1000 nm，大到足以散射光線（廷得耳效應），但仍小到能靠布朗運動與表面作用力長期懸浮不沉澱。'
    }
  }
  return {
    category: 'suspension',
    labelZh: '懸浮液（Suspension）',
    tyndall: true,
    settlesByGravity: true,
    summaryZh: '粒子直徑大於 1000 nm（如泥水、粗黏土），粒子過重會在重力下逐漸沉降分離。'
  }
}

export interface ColloidTypeEntry {
  phaseZh: string
  dispersingZh: string
  dispersedZh: string
  typeZh: string
  typeEn: string
  exampleZh: string
}

export const COLLOID_TYPES: ColloidTypeEntry[] = [
  { phaseZh: '氣態', dispersingZh: '氣體', dispersedZh: '液體', typeZh: '液態氣膠', typeEn: 'Aerosol', exampleZh: '霧、雲、噴霧' },
  { phaseZh: '氣態', dispersingZh: '氣體', dispersedZh: '固體', typeZh: '固態氣膠', typeEn: 'Aerosol', exampleZh: '煙塵、空氣懸浮微粒' },
  { phaseZh: '液態', dispersingZh: '液體', dispersedZh: '氣體', typeZh: '泡沫', typeEn: 'Foam', exampleZh: '鮮奶油、肥皂泡' },
  { phaseZh: '液態', dispersingZh: '液體', dispersedZh: '液體', typeZh: '乳濁液', typeEn: 'Emulsion', exampleZh: '牛奶、美乃滋' },
  { phaseZh: '液態', dispersingZh: '液體', dispersedZh: '固體', typeZh: '溶膠', typeEn: 'Sol', exampleZh: '油漆、金奈米膠體' },
  { phaseZh: '固態', dispersingZh: '固體', dispersedZh: '氣體', typeZh: '固體泡沫', typeEn: 'Solid foam', exampleZh: '棉花糖、浮石' },
  { phaseZh: '固態', dispersingZh: '固體', dispersedZh: '液體', typeZh: '固體乳濁液', typeEn: 'Solid emulsion', exampleZh: '奶油、起司' },
  { phaseZh: '固態', dispersingZh: '固體', dispersedZh: '固體', typeZh: '固體溶膠', typeEn: 'Solid sol', exampleZh: '紅寶石玻璃、蛋白石' }
]

/**
 * Calculated mean free path (mm) after 1 hour for uncharged colloidal spheres in water at 20 °C.
 * Scales inversely with sqrt(radius_nm): 1 nm -> 1.23 mm, 10 nm -> 0.390 mm, 100 nm -> 0.123 mm, 1000 nm -> 0.039 mm.
 */
export function calculateBrownianMeanFreePathMm(radiusNm: number): number {
  const r = Math.max(0.5, radiusNm)
  return Number((1.23 / Math.sqrt(r)).toFixed(3))
}
