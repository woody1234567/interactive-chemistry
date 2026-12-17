// Pure TypeScript thermochemistry models, constants & helpers for Chapter 5

export const COULOMB_K = 8.99e9 // J·m/C²
export const ELEMENTARY_CHARGE = 1.60e-19 // C
export const AVOGADRO = 6.02214076e23 // mol⁻¹
export const JOULES_PER_CALORIE = 4.184 // J/cal (exact)
export const WATER_SPECIFIC_HEAT = 4.18 // J/(g·K)
export const BENZOIC_ACID_COMBUSTION_KJ_PER_G = 26.38 // kJ/g

// ---------------------------------------------------------------------------
// 1. Electrostatic Potential Energy
// ---------------------------------------------------------------------------

export interface ElectrostaticResult {
  joulesPerPair: number
  attoJoulesPerPair: number // 1 aJ = 1e-18 J
  kJPerMol: number
  interaction: 'repulsive' | 'attractive' | 'neutral'
}

export function calcElectrostaticPotentialEnergy(
  q1Elem: number,
  q2Elem: number,
  distanceNm: number
): ElectrostaticResult {
  const safeDistM = Math.max(distanceNm, 0.05) * 1e-9
  const q1C = q1Elem * ELEMENTARY_CHARGE
  const q2C = q2Elem * ELEMENTARY_CHARGE
  const joulesPerPair = (COULOMB_K * q1C * q2C) / safeDistM
  const attoJoulesPerPair = joulesPerPair * 1e18
  const kJPerMol = (joulesPerPair * AVOGADRO) / 1000

  let interaction: 'repulsive' | 'attractive' | 'neutral' = 'neutral'
  if (joulesPerPair > 0) interaction = 'repulsive'
  else if (joulesPerPair < 0) interaction = 'attractive'

  return {
    joulesPerPair,
    attoJoulesPerPair,
    kJPerMol,
    interaction
  }
}

export interface ElectrostaticCurvePoint {
  dNm: number
  aJ: number
}

export function calcElectrostaticCurve(
  q1Elem: number,
  q2Elem: number,
  minNm = 0.15,
  maxNm = 1.2,
  steps = 40
): ElectrostaticCurvePoint[] {
  const points: ElectrostaticCurvePoint[] = []
  for (let i = 0; i <= steps; i++) {
    const dNm = minNm + ((maxNm - minNm) * i) / steps
    const { attoJoulesPerPair } = calcElectrostaticPotentialEnergy(q1Elem, q2Elem, dNm)
    points.push({ dNm, aJ: attoJoulesPerPair })
  }
  return points
}

// ---------------------------------------------------------------------------
// 2. First Law of Thermodynamics & State Functions
// ---------------------------------------------------------------------------

export interface InternalEnergyResult {
  deltaEJ: number
  deltaEkJ: number
  heatDirection: 'endothermic' | 'exothermic' | 'adiabatic'
  workDirection: 'on-system' | 'by-system' | 'none'
  netDirection: 'gain' | 'loss' | 'unchanged'
}

export function calcInternalEnergyChange(qJ: number, wJ: number): InternalEnergyResult {
  const deltaEJ = qJ + wJ
  const deltaEkJ = deltaEJ / 1000

  const heatDirection = qJ > 0 ? 'endothermic' : qJ < 0 ? 'exothermic' : 'adiabatic'
  const workDirection = wJ > 0 ? 'on-system' : wJ < 0 ? 'by-system' : 'none'
  const netDirection = deltaEJ > 0 ? 'gain' : deltaEJ < 0 ? 'loss' : 'unchanged'

  return { deltaEJ, deltaEkJ, heatDirection, workDirection, netDirection }
}

export interface BatteryPathComparison {
  shortCircuit: { qJ: number; wJ: number; deltaEJ: number }
  motor: { qJ: number; wJ: number; deltaEJ: number }
}

export function calcBatteryDischargePaths(
  totalDeltaEJ: number,
  motorEfficiency: number
): BatteryPathComparison {
  const clampedEff = Math.min(Math.max(motorEfficiency, 0), 0.95)
  const motorWorkJ = totalDeltaEJ * clampedEff
  const motorHeatJ = totalDeltaEJ - motorWorkJ

  return {
    shortCircuit: {
      qJ: totalDeltaEJ,
      wJ: 0,
      deltaEJ: totalDeltaEJ
    },
    motor: {
      qJ: motorHeatJ,
      wJ: motorWorkJ,
      deltaEJ: totalDeltaEJ
    }
  }
}

// ---------------------------------------------------------------------------
// 3. Enthalpy & Pressure-Volume (P-V) Work
// ---------------------------------------------------------------------------

export interface PVWorkResult {
  deltaVL: number
  workJ: number
  workkJ: number
  direction: 'expansion' | 'compression' | 'isochoric'
}

/**
 * 1 L·kPa = 1 J
 * w = -P * ΔV
 */
export function calcPVWork(
  pressureKPa: number,
  initialVolL: number,
  finalVolL: number
): PVWorkResult {
  const deltaVL = finalVolL - initialVolL
  const workJ = -pressureKPa * deltaVL
  const workkJ = workJ / 1000

  let direction: 'expansion' | 'compression' | 'isochoric' = 'isochoric'
  if (deltaVL > 1e-9) direction = 'expansion'
  else if (deltaVL < -1e-9) direction = 'compression'

  return { deltaVL, workJ, workkJ, direction }
}

export interface ConstantConditionResult {
  qJ: number
  wJ: number
  deltaEJ: number
  deltaHJ: number
  pDeltaVJ: number
}

export function calcEnthalpyAndInternalEnergy(
  qJ: number,
  pressureKPa: number,
  initialVolL: number,
  finalVolL: number,
  mode: 'constant-pressure' | 'constant-volume'
): ConstantConditionResult {
  if (mode === 'constant-volume') {
    return {
      qJ,
      wJ: 0,
      deltaEJ: qJ,
      deltaHJ: qJ,
      pDeltaVJ: 0
    }
  }
  const { workJ } = calcPVWork(pressureKPa, initialVolL, finalVolL)
  const pDeltaVJ = -workJ
  const deltaEJ = qJ + workJ
  const deltaHJ = qJ // At constant pressure with only P-V work, ΔH = q_P
  return {
    qJ,
    wJ: workJ,
    deltaEJ,
    deltaHJ,
    pDeltaVJ
  }
}

// ---------------------------------------------------------------------------
// 4. Enthalpies of Reaction & Thermochemical Equations
// ---------------------------------------------------------------------------

export interface ThermochemicalReactionPreset {
  id: string
  nameZh: string
  reactantsFormula: string
  productsFormula: string
  deltaHkJ: number
  trackedSpecies: string
  trackedCoeff: number
  trackedMolarMass: number
  defaultMassG: number
  altPhaseLabel?: string
  altPhaseDeltaHkJ?: number
  altProductsFormula?: string
}

export const THERMOCHEMICAL_REACTIONS: ThermochemicalReactionPreset[] = [
  {
    id: 'ch4-combustion',
    nameZh: '甲烷燃燒（天然氣）',
    reactantsFormula: 'CH₄(g) + 2 O₂(g)',
    productsFormula: 'CO₂(g) + 2 H₂O(l)',
    deltaHkJ: -890,
    trackedSpecies: 'CH₄',
    trackedCoeff: 1,
    trackedMolarMass: 16.04,
    defaultMassG: 4.5,
    altPhaseLabel: '產物為水蒸氣 H₂O(g)',
    altPhaseDeltaHkJ: -802,
    altProductsFormula: 'CO₂(g) + 2 H₂O(g)'
  },
  {
    id: 'h2-combustion',
    nameZh: '氫氣燃燒',
    reactantsFormula: '2 H₂(g) + O₂(g)',
    productsFormula: '2 H₂O(g)',
    deltaHkJ: -483.6,
    trackedSpecies: 'H₂',
    trackedCoeff: 2,
    trackedMolarMass: 2.016,
    defaultMassG: 4.0,
    altPhaseLabel: '產物為液態水 H₂O(l)',
    altPhaseDeltaHkJ: -571.6,
    altProductsFormula: '2 H₂O(l)'
  },
  {
    id: 'h2o2-decomp',
    nameZh: '雙氧水催化分解',
    reactantsFormula: '2 H₂O₂(l)',
    productsFormula: '2 H₂O(l) + O₂(g)',
    deltaHkJ: -196,
    trackedSpecies: 'H₂O₂',
    trackedCoeff: 2,
    trackedMolarMass: 34.01,
    defaultMassG: 5.0
  },
  {
    id: 'mg-combustion',
    nameZh: '鎂帶燃燒',
    reactantsFormula: '2 Mg(s) + O₂(g)',
    productsFormula: '2 MgO(s)',
    deltaHkJ: -1204,
    trackedSpecies: 'Mg',
    trackedCoeff: 2,
    trackedMolarMass: 24.305,
    defaultMassG: 3.55
  },
  {
    id: 'agcl-precip',
    nameZh: '氯化銀沉澱',
    reactantsFormula: 'Ag⁺(aq) + Cl⁻(aq)',
    productsFormula: 'AgCl(s)',
    deltaHkJ: -65.5,
    trackedSpecies: 'AgCl',
    trackedCoeff: 1,
    trackedMolarMass: 143.32,
    defaultMassG: 9.0
  }
]

export function scaleThermochemicalDeltaH(
  baseDeltaHkJ: number,
  multiplier: number,
  reversed: boolean
): number {
  const sign = reversed ? -1 : 1
  return baseDeltaHkJ * multiplier * sign
}

export interface ReactionStoichHeatResult {
  moles: number
  heatkJ: number
  isExothermic: boolean
}

export function calcReactionHeatFromMass(
  massG: number,
  molarMassGPerMol: number,
  coeffInEquation: number,
  deltaHkJ: number
): ReactionStoichHeatResult {
  const moles = massG / molarMassGPerMol
  const heatkJ = (moles / coeffInEquation) * deltaHkJ
  return {
    moles,
    heatkJ,
    isExothermic: heatkJ < 0
  }
}

// ---------------------------------------------------------------------------
// 5. Calorimetry & Specific Heat
// ---------------------------------------------------------------------------

export interface SpecificHeatSubstance {
  id: string
  nameZh: string
  formula: string
  specificHeat: number // J/(g·K)
  molarMass: number // g/mol
  category: 'liquid' | 'solid' | 'gas'
}

export const SPECIFIC_HEAT_SUBSTANCES: SpecificHeatSubstance[] = [
  { id: 'h2o', nameZh: '液態水', formula: 'H₂O(l)', specificHeat: 4.18, molarMass: 18.02, category: 'liquid' },
  { id: 'ch4', nameZh: '甲烷', formula: 'CH₄(g)', specificHeat: 2.20, molarMass: 16.04, category: 'gas' },
  { id: 'n2', nameZh: '氮氣', formula: 'N₂(g)', specificHeat: 1.04, molarMass: 28.01, category: 'gas' },
  { id: 'al', nameZh: '鋁金屬', formula: 'Al(s)', specificHeat: 0.90, molarMass: 26.98, category: 'solid' },
  { id: 'co2', nameZh: '二氧化碳', formula: 'CO₂(g)', specificHeat: 0.84, molarMass: 44.01, category: 'gas' },
  { id: 'caco3', nameZh: '碳酸鈣／岩石', formula: 'CaCO₃(s)', specificHeat: 0.82, molarMass: 100.09, category: 'solid' },
  { id: 'fe', nameZh: '鐵金屬', formula: 'Fe(s)', specificHeat: 0.45, molarMass: 55.85, category: 'solid' },
  { id: 'hg', nameZh: '液態汞', formula: 'Hg(l)', specificHeat: 0.14, molarMass: 200.59, category: 'liquid' }
]

export function calcHeatFromSpecificHeat(
  specificHeatJPerGK: number,
  massG: number,
  deltaT: number
): { qJ: number; qkJ: number } {
  const qJ = specificHeatJPerGK * massG * deltaT
  return { qJ, qkJ: qJ / 1000 }
}

export function calcTempChangeFromHeat(
  qJ: number,
  specificHeatJPerGK: number,
  massG: number
): number {
  if (specificHeatJPerGK <= 0 || massG <= 0) return 0
  return qJ / (specificHeatJPerGK * massG)
}

export function calcMolarHeatCapacity(
  specificHeatJPerGK: number,
  molarMassGPerMol: number
): number {
  return specificHeatJPerGK * molarMassGPerMol
}

export interface CoffeeCupParams {
  solutionMassG: number
  specificHeatJPerGK?: number
  initialTempC: number
  finalTempC: number
  reactantMoles: number
}

export interface CoffeeCupResult {
  deltaTC: number
  qSolnJ: number
  qRxnJ: number
  qRxnkJ: number
  deltaHkJPerMol: number
  isExothermic: boolean
}

export function calcCoffeeCupCalorimetry(params: CoffeeCupParams): CoffeeCupResult {
  const c = params.specificHeatJPerGK ?? WATER_SPECIFIC_HEAT
  const deltaTC = params.finalTempC - params.initialTempC
  const qSolnJ = c * params.solutionMassG * deltaTC
  const qRxnJ = -qSolnJ
  const qRxnkJ = qRxnJ / 1000
  const deltaHkJPerMol = params.reactantMoles > 0 ? qRxnkJ / params.reactantMoles : 0
  return {
    deltaTC,
    qSolnJ,
    qRxnJ,
    qRxnkJ,
    deltaHkJPerMol,
    isExothermic: qRxnJ < 0
  }
}

export function calcBombCalibration(
  benzoicAcidMassG: number,
  deltaTC: number,
  heatPerGramkJ = BENZOIC_ACID_COMBUSTION_KJ_PER_G
): number {
  if (deltaTC <= 0) return 0
  return (benzoicAcidMassG * heatPerGramkJ) / deltaTC
}

export interface BombCalorimetryParams {
  cCalKJPerC: number
  initialTempC: number
  finalTempC: number
  sampleMassG: number
  molarMassGPerMol: number
}

export interface BombCalorimetryResult {
  deltaTC: number
  qRxnkJ: number
  kJPerGram: number
  kJPerMol: number
}

export function calcBombCalorimetry(params: BombCalorimetryParams): BombCalorimetryResult {
  const deltaTC = params.finalTempC - params.initialTempC
  const qRxnkJ = -params.cCalKJPerC * deltaTC
  const kJPerGram = params.sampleMassG > 0 ? qRxnkJ / params.sampleMassG : 0
  const moles = params.molarMassGPerMol > 0 ? params.sampleMassG / params.molarMassGPerMol : 0
  const kJPerMol = moles > 0 ? qRxnkJ / moles : 0
  return { deltaTC, qRxnkJ, kJPerGram, kJPerMol }
}

// ---------------------------------------------------------------------------
// 6. Hess's Law
// ---------------------------------------------------------------------------

export interface HessStepConfig {
  id: string
  reactants: string
  products: string
  baseDeltaHkJ: number
  targetMultiplier: number
  targetReversed: boolean
}

export interface HessPuzzle {
  id: string
  titleZh: string
  targetEquation: string
  targetDeltaHkJ: number
  cancelledSpecies: string[]
  hintZh: string
  steps: HessStepConfig[]
}

export const HESS_PUZZLES: HessPuzzle[] = [
  {
    id: 'co-formation',
    titleZh: '碳不完全燃燒生成 CO',
    targetEquation: 'C(s) + ½ O₂(g) → CO(g)',
    targetDeltaHkJ: -110.5,
    cancelledSpecies: ['CO₂(g)', '½ O₂(g)'],
    hintZh: '目標中 C(s) 在反應物側、CO(g) 在產物側，因此保留第 1 式並反轉第 2 式。',
    steps: [
      {
        id: 's1',
        reactants: 'C(s) + O₂(g)',
        products: 'CO₂(g)',
        baseDeltaHkJ: -393.5,
        targetMultiplier: 1,
        targetReversed: false
      },
      {
        id: 's2',
        reactants: 'CO(g) + ½ O₂(g)',
        products: 'CO₂(g)',
        baseDeltaHkJ: -283.0,
        targetMultiplier: 1,
        targetReversed: true
      }
    ]
  },
  {
    id: 'acetylene-synthesis',
    titleZh: '從元素合成乙炔 C₂H₂',
    targetEquation: '2 C(s) + H₂(g) → C₂H₂(g)',
    targetDeltaHkJ: 226.8,
    cancelledSpecies: ['2 CO₂(g)', 'H₂O(l)', '⁵⁄₂ O₂(g)'],
    hintZh: '目標需要 C₂H₂ 在產物側（反轉第 1 式）以及 2 mol C(s) 在反應物側（第 2 式 × 2），第 3 式維持不變。',
    steps: [
      {
        id: 'a1',
        reactants: 'C₂H₂(g) + ⁵⁄₂ O₂(g)',
        products: '2 CO₂(g) + H₂O(l)',
        baseDeltaHkJ: -1299.6,
        targetMultiplier: 1,
        targetReversed: true
      },
      {
        id: 'a2',
        reactants: 'C(s) + O₂(g)',
        products: 'CO₂(g)',
        baseDeltaHkJ: -393.5,
        targetMultiplier: 2,
        targetReversed: false
      },
      {
        id: 'a3',
        reactants: 'H₂(g) + ½ O₂(g)',
        products: 'H₂O(l)',
        baseDeltaHkJ: -285.8,
        targetMultiplier: 1,
        targetReversed: false
      }
    ]
  },
  {
    id: 'no-oxygen-atom',
    titleZh: '大氣中 NO 與氧原子反應',
    targetEquation: 'NO(g) + O(g) → NO₂(g)',
    targetDeltaHkJ: -304.1,
    cancelledSpecies: ['O₃(g)', '³⁄₂ O₂(g)'],
    hintZh: '保留第 1 式讓 NO 與 NO₂ 位置正確；反轉第 2 式抵銷 O₃；反轉並乘以 ½ 第 3 式讓 1 mol O(g) 在反應物側。',
    steps: [
      {
        id: 'n1',
        reactants: 'NO(g) + O₃(g)',
        products: 'NO₂(g) + O₂(g)',
        baseDeltaHkJ: -198.9,
        targetMultiplier: 1,
        targetReversed: false
      },
      {
        id: 'n2',
        reactants: 'O₃(g)',
        products: '³⁄₂ O₂(g)',
        baseDeltaHkJ: -142.3,
        targetMultiplier: 1,
        targetReversed: true
      },
      {
        id: 'n3',
        reactants: 'O₂(g)',
        products: '2 O(g)',
        baseDeltaHkJ: 495.0,
        targetMultiplier: 0.5,
        targetReversed: true
      }
    ]
  }
]

export function evaluateHessSteps(
  steps: Array<{ deltaHkJ: number; multiplier: number; reversed: boolean }>
): { stepValues: number[]; totalDeltaHkJ: number } {
  const stepValues = steps.map((s) => scaleThermochemicalDeltaH(s.deltaHkJ, s.multiplier, s.reversed))
  const totalDeltaHkJ = stepValues.reduce((acc, v) => acc + v, 0)
  return { stepValues, totalDeltaHkJ }
}

// ---------------------------------------------------------------------------
// 7. Standard Enthalpies of Formation
// ---------------------------------------------------------------------------

export interface FormationSubstance {
  formula: string
  nameZh: string
  deltaHf: number // kJ/mol at 298 K
  isElementStandard?: boolean
}

export const STANDARD_FORMATION_TABLE: FormationSubstance[] = [
  { formula: 'C(graphite)', nameZh: '碳（石墨）', deltaHf: 0, isElementStandard: true },
  { formula: 'C(diamond)', nameZh: '碳（鑽石）', deltaHf: 1.88 },
  { formula: 'H₂(g)', nameZh: '氫氣', deltaHf: 0, isElementStandard: true },
  { formula: 'O₂(g)', nameZh: '氧氣', deltaHf: 0, isElementStandard: true },
  { formula: 'N₂(g)', nameZh: '氮氣', deltaHf: 0, isElementStandard: true },
  { formula: 'Al(s)', nameZh: '鋁', deltaHf: 0, isElementStandard: true },
  { formula: 'Fe(s)', nameZh: '鐵', deltaHf: 0, isElementStandard: true },
  { formula: 'CH₄(g)', nameZh: '甲烷', deltaHf: -74.80 },
  { formula: 'C₂H₂(g)', nameZh: '乙炔', deltaHf: 226.7 },
  { formula: 'C₂H₄(g)', nameZh: '乙烯', deltaHf: 52.30 },
  { formula: 'C₂H₆(g)', nameZh: '乙烷', deltaHf: -84.68 },
  { formula: 'C₃H₈(g)', nameZh: '丙烷', deltaHf: -103.85 },
  { formula: 'C₆H₆(l)', nameZh: '苯', deltaHf: 49.0 },
  { formula: 'CH₃OH(l)', nameZh: '甲醇', deltaHf: -238.6 },
  { formula: 'C₂H₅OH(l)', nameZh: '乙醇', deltaHf: -277.7 },
  { formula: 'C₆H₁₂O₆(s)', nameZh: '葡萄糖', deltaHf: -1273 },
  { formula: 'CO(g)', nameZh: '一氧化碳', deltaHf: -110.5 },
  { formula: 'CO₂(g)', nameZh: '二氧化碳', deltaHf: -393.5 },
  { formula: 'H₂O(l)', nameZh: '液態水', deltaHf: -285.8 },
  { formula: 'H₂O(g)', nameZh: '水蒸氣', deltaHf: -241.8 },
  { formula: 'H₂O₂(l)', nameZh: '過氧化氫', deltaHf: -187.8 },
  { formula: 'NH₃(g)', nameZh: '氨', deltaHf: -46.19 },
  { formula: 'CaO(s)', nameZh: '氧化鈣', deltaHf: -635.5 },
  { formula: 'CaCO₃(s)', nameZh: '碳酸鈣', deltaHf: -1207.1 },
  { formula: 'Fe₂O₃(s)', nameZh: '氧化鐵(III)', deltaHf: -824.2 },
  { formula: 'Al₂O₃(s)', nameZh: '氧化鋁', deltaHf: -1675.7 }
]

export interface FormationTerm {
  formula: string
  coeff: number
  deltaHf: number
}

export interface FormationCalculationResult {
  sumProducts: number
  sumReactants: number
  deltaHRxn: number
}

export function calcReactionEnthalpyFromFormation(
  products: Array<{ coeff: number; deltaHf: number }>,
  reactants: Array<{ coeff: number; deltaHf: number }>
): FormationCalculationResult {
  const sumProducts = products.reduce((acc, p) => acc + p.coeff * p.deltaHf, 0)
  const sumReactants = reactants.reduce((acc, r) => acc + r.coeff * r.deltaHf, 0)
  const deltaHRxn = sumProducts - sumReactants
  return { sumProducts, sumReactants, deltaHRxn }
}

export function solveUnknownReactantFormationEnthalpy(
  deltaHRxn: number,
  products: Array<{ coeff: number; deltaHf: number }>,
  knownReactants: Array<{ coeff: number; deltaHf: number }>,
  unknownCoeff: number
): number {
  const sumProducts = products.reduce((acc, p) => acc + p.coeff * p.deltaHf, 0)
  const sumKnownReactants = knownReactants.reduce((acc, r) => acc + r.coeff * r.deltaHf, 0)
  // deltaHRxn = sumProducts - (sumKnownReactants + unknownCoeff * unknownDeltaHf)
  return (sumProducts - sumKnownReactants - deltaHRxn) / unknownCoeff
}

// ---------------------------------------------------------------------------
// 8. Bond Enthalpies
// ---------------------------------------------------------------------------

export const AVERAGE_BOND_ENTHALPIES: Record<string, number> = {
  'C—H': 413,
  'C—C': 348,
  'C=C': 614,
  'C—N': 293,
  'C—O': 358,
  'C=O': 799,
  'C—F': 485,
  'C—Cl': 328,
  'C—Br': 276,
  'C—I': 240,
  'N—H': 391,
  'N—N': 163,
  'O—H': 463,
  'O—O': 146,
  'O=O': 495,
  'H—H': 436,
  'H—F': 567,
  'H—Cl': 431,
  'H—Br': 366,
  'H—I': 299,
  'F—F': 155,
  'Cl—Cl': 242,
  'Br—Br': 193,
  'I—I': 151
}

export interface BondItem {
  bond: string
  count: number
  enthalpy: number
}

export interface BondEnthalpyResult {
  totalBroken: number
  totalFormed: number
  estimatedDeltaH: number
  isExothermic: boolean
}

export function calcEnthalpyFromBondEnthalpies(
  bondsBroken: BondItem[],
  bondsFormed: BondItem[]
): BondEnthalpyResult {
  const totalBroken = bondsBroken.reduce((acc, b) => acc + b.count * b.enthalpy, 0)
  const totalFormed = bondsFormed.reduce((acc, b) => acc + b.count * b.enthalpy, 0)
  const estimatedDeltaH = totalBroken - totalFormed
  return {
    totalBroken,
    totalFormed,
    estimatedDeltaH,
    isExothermic: estimatedDeltaH < 0
  }
}

export interface BondReactionPreset {
  id: string
  nameZh: string
  equation: string
  bondsBroken: BondItem[]
  bondsFormed: BondItem[]
  exactDeltaHkJ: number
  noteZh: string
}

export const BOND_REACTION_PRESETS: BondReactionPreset[] = [
  {
    id: 'ch4-cl2',
    nameZh: '甲烷氯化反應（氣相）',
    equation: 'CH₄(g) + Cl₂(g) → CH₃Cl(g) + HCl(g)',
    bondsBroken: [
      { bond: 'C—H', count: 1, enthalpy: AVERAGE_BOND_ENTHALPIES['C—H']! },
      { bond: 'Cl—Cl', count: 1, enthalpy: AVERAGE_BOND_ENTHALPIES['Cl—Cl']! }
    ],
    bondsFormed: [
      { bond: 'C—Cl', count: 1, enthalpy: AVERAGE_BOND_ENTHALPIES['C—Cl']! },
      { bond: 'H—Cl', count: 1, enthalpy: AVERAGE_BOND_ENTHALPIES['H—Cl']! }
    ],
    exactDeltaHkJ: -99.8,
    noteZh: '僅有 1 個 C—H 與 1 個 Cl—Cl 斷裂，其餘 3 個 C—H 鍵未改變，因此估算值與精確值極為接近。'
  },
  {
    id: 'c2h6-combustion',
    nameZh: '乙烷完全燃燒（氣相）',
    equation: '2 C₂H₆(g) + 7 O₂(g) → 4 CO₂(g) + 6 H₂O(g)',
    bondsBroken: [
      { bond: 'C—H', count: 12, enthalpy: AVERAGE_BOND_ENTHALPIES['C—H']! },
      { bond: 'C—C', count: 2, enthalpy: AVERAGE_BOND_ENTHALPIES['C—C']! },
      { bond: 'O=O', count: 7, enthalpy: AVERAGE_BOND_ENTHALPIES['O=O']! }
    ],
    bondsFormed: [
      { bond: 'C=O', count: 8, enthalpy: AVERAGE_BOND_ENTHALPIES['C=O']! },
      { bond: 'O—H', count: 12, enthalpy: AVERAGE_BOND_ENTHALPIES['O—H']! }
    ],
    exactDeltaHkJ: -2856,
    noteZh: '生成高強度的 C=O 雙鍵（799 kJ/mol）與 O—H 鍵（463 kJ/mol），是烴類燃燒大幅放熱的主因。'
  },
  {
    id: 'h2-o2-gas',
    nameZh: '氫氣燃燒生成水蒸氣',
    equation: '2 H₂(g) + O₂(g) → 2 H₂O(g)',
    bondsBroken: [
      { bond: 'H—H', count: 2, enthalpy: AVERAGE_BOND_ENTHALPIES['H—H']! },
      { bond: 'O=O', count: 1, enthalpy: AVERAGE_BOND_ENTHALPIES['O=O']! }
    ],
    bondsFormed: [
      { bond: 'O—H', count: 4, enthalpy: AVERAGE_BOND_ENTHALPIES['O—H']! }
    ],
    exactDeltaHkJ: -483.6,
    noteZh: '若產物改為液態水 H₂O(l)，實際 ΔH 為 −571.6 kJ，因鍵能法無法計入氣體凝結為液體的放熱（−88 kJ）。'
  },
  {
    id: 'h2-br2',
    nameZh: '氫氣與溴氣合成溴化氫',
    equation: 'H₂(g) + Br₂(g) → 2 HBr(g)',
    bondsBroken: [
      { bond: 'H—H', count: 1, enthalpy: AVERAGE_BOND_ENTHALPIES['H—H']! },
      { bond: 'Br—Br', count: 1, enthalpy: AVERAGE_BOND_ENTHALPIES['Br—Br']! }
    ],
    bondsFormed: [
      { bond: 'H—Br', count: 2, enthalpy: AVERAGE_BOND_ENTHALPIES['H—Br']! }
    ],
    exactDeltaHkJ: -103.4,
    noteZh: '若反應物是常溫液態 Br₂(l)，還必須多消耗汽化熱（+30.9 kJ/mol）才能變為氣態斷鍵。'
  }
]

// ---------------------------------------------------------------------------
// 9. Foods and Fuels
// ---------------------------------------------------------------------------

export const FOOD_FUEL_KJ_PER_G = {
  carb: 17,
  protein: 17,
  fat: 38
} as const

export interface FoodFuelResult {
  carbkJ: number
  proteinkJ: number
  fatkJ: number
  totalkJ: number
  totalDietaryCal: number // 1 Cal (kcal) = 4.184 kJ
  fatPercent: number
  runningKm: number // ~420 kJ/km
  lightActivityMin: number // ~7 kJ/min
}

export function calcFoodFuelValue(
  carbG: number,
  proteinG: number,
  fatG: number
): FoodFuelResult {
  const carbkJ = Math.max(0, carbG) * FOOD_FUEL_KJ_PER_G.carb
  const proteinkJ = Math.max(0, proteinG) * FOOD_FUEL_KJ_PER_G.protein
  const fatkJ = Math.max(0, fatG) * FOOD_FUEL_KJ_PER_G.fat
  const totalkJ = carbkJ + proteinkJ + fatkJ
  const totalDietaryCal = totalkJ / JOULES_PER_CALORIE
  const fatPercent = totalkJ > 0 ? (fatkJ / totalkJ) * 100 : 0
  const runningKm = totalkJ / 420
  const lightActivityMin = totalkJ / 7

  return {
    carbkJ,
    proteinkJ,
    fatkJ,
    totalkJ,
    totalDietaryCal,
    fatPercent,
    runningKm,
    lightActivityMin
  }
}

export interface FoodPreset {
  id: string
  nameZh: string
  servingDesc: string
  carbG: number
  proteinG: number
  fatG: number
}

export const FOOD_PRESETS: FoodPreset[] = [
  { id: 'cereal', nameZh: '早餐麥片＋脫脂牛奶', servingDesc: '1 份（28 g + 120 mL）', carbG: 26, proteinG: 8, fatG: 2 },
  { id: 'burger', nameZh: '經典牛肉漢堡', servingDesc: '1 顆', carbG: 46, proteinG: 25, fatG: 28 },
  { id: 'peanuts', nameZh: '烘焙花生', servingDesc: '50 g', carbG: 11, proteinG: 13, fatG: 19.5 },
  { id: 'milk', nameZh: '全脂鮮奶', servingDesc: '1 杯（236 mL）', carbG: 12, proteinG: 8, fatG: 8 },
  { id: 'soup', nameZh: '雞肉麵湯', servingDesc: '1 碗', carbG: 15, proteinG: 13, fatG: 5 }
]

export interface FuelData {
  id: string
  nameZh: string
  cPercent: number
  hPercent: number
  oPercent: number
  fuelValuekJPerG: number
  category: 'biomass' | 'fossil' | 'clean'
}

export const COMMON_FUELS: FuelData[] = [
  { id: 'wood', nameZh: '松木（木材）', cPercent: 50, hPercent: 6, oPercent: 44, fuelValuekJPerG: 18, category: 'biomass' },
  { id: 'anthracite', nameZh: '無煙煤', cPercent: 82, hPercent: 1, oPercent: 2, fuelValuekJPerG: 31, category: 'fossil' },
  { id: 'bituminous', nameZh: '煙煤', cPercent: 77, hPercent: 5, oPercent: 7, fuelValuekJPerG: 32, category: 'fossil' },
  { id: 'charcoal', nameZh: '木炭', cPercent: 100, hPercent: 0, oPercent: 0, fuelValuekJPerG: 34, category: 'biomass' },
  { id: 'crude-oil', nameZh: '原油', cPercent: 85, hPercent: 12, oPercent: 0, fuelValuekJPerG: 45, category: 'fossil' },
  { id: 'gasoline', nameZh: '汽油', cPercent: 85, hPercent: 15, oPercent: 0, fuelValuekJPerG: 48, category: 'fossil' },
  { id: 'natural-gas', nameZh: '天然氣', cPercent: 70, hPercent: 23, oPercent: 0, fuelValuekJPerG: 49, category: 'fossil' },
  { id: 'hydrogen', nameZh: '氫氣（H₂）', cPercent: 0, hPercent: 100, oPercent: 0, fuelValuekJPerG: 142, category: 'clean' }
]
