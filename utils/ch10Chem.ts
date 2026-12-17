export const STANDARD_ATM_KPA = 101.325
export const STANDARD_ATM_PA = 101325
export const STANDARD_ATM_TORR = 760
export const STANDARD_ATM_BAR = 1.01325
export const STANDARD_ATM_PSI = 14.696
export const GRAVITY_M_S2 = 9.81
export const KELVIN_OFFSET = 273.15

export const R_L_ATM = 0.082057
export const R_L_KPA = 8.31446
export const R_J_MOL_K = 8.31446
export const R_L_TORR = 62.3636
export const BOLTZMANN_K = 1.380649e-23

export const STP_TEMP_K = 273.15
export const STP_PRESSURE_KPA = 101.325
export const STP_MOLAR_VOLUME_L = (1 * R_L_KPA * STP_TEMP_K) / STP_PRESSURE_KPA // 22.414 L

export type PressureUnit = 'atm' | 'kPa' | 'Pa' | 'bar' | 'torr' | 'mmHg' | 'psi'

export interface CommonGasInfo {
  id: string
  formula: string
  nameZh: string
  nameEn: string
  molarMass: number
  category: 'element' | 'compound'
  hazard: 'safe' | 'flammable' | 'toxic' | 'irritating'
  characteristicsZh: string
  everydayContextZh: string
}

export const COMMON_GASES: CommonGasInfo[] = [
  {
    id: 'n2',
    formula: 'N₂',
    nameZh: '氮氣',
    nameEn: 'Nitrogen',
    molarMass: 28.014,
    category: 'element',
    hazard: 'safe',
    characteristicsZh: '無色、無味、化學性質穩定',
    everydayContextZh: '佔乾燥空氣約 78%，用於食品充氮保鮮與安全氣囊'
  },
  {
    id: 'o2',
    formula: 'O₂',
    nameZh: '氧氣',
    nameEn: 'Oxygen',
    molarMass: 31.998,
    category: 'element',
    hazard: 'safe',
    characteristicsZh: '無色、無味、具助燃性',
    everydayContextZh: '佔空氣約 21%，維持生物呼吸與燃燒反應'
  },
  {
    id: 'he',
    formula: 'He',
    nameZh: '氦氣',
    nameEn: 'Helium',
    molarMass: 4.003,
    category: 'element',
    hazard: 'safe',
    characteristicsZh: '單原子鈍氣、極輕、不可燃',
    everydayContextZh: '用於氣象氣球、飛船與深海潛水混合氣'
  },
  {
    id: 'co2',
    formula: 'CO₂',
    nameZh: '二氧化碳',
    nameEn: 'Carbon dioxide',
    molarMass: 44.01,
    category: 'compound',
    hazard: 'safe',
    characteristicsZh: '無色、無味、密度大於空氣',
    everydayContextZh: '碳酸飲料氣泡、乾冰昇華白霧與滅火器隔絕氧氣'
  },
  {
    id: 'ch4',
    formula: 'CH₄',
    nameZh: '甲烷',
    nameEn: 'Methane',
    molarMass: 16.04,
    category: 'compound',
    hazard: 'flammable',
    characteristicsZh: '無色、無味、高度易燃',
    everydayContextZh: '天然氣主要成分；輸送時會添加微量乙硫醇作為漏氣警示'
  },
  {
    id: 'c3h8',
    formula: 'C₃H₈',
    nameZh: '丙烷',
    nameEn: 'Propane',
    molarMass: 44.1,
    category: 'compound',
    hazard: 'flammable',
    characteristicsZh: '無色、無味、加壓易液化',
    everydayContextZh: '常見桶裝瓦斯與露營卡式燃料'
  },
  {
    id: 'c2h4',
    formula: 'C₂H₄',
    nameZh: '乙烯',
    nameEn: 'Ethene (Ethylene)',
    molarMass: 28.05,
    category: 'compound',
    hazard: 'flammable',
    characteristicsZh: '無色、略帶甜味、植物荷爾蒙',
    everydayContextZh: '能催熟香蕉與蘋果等水果，也是塑膠工業關鍵原料'
  },
  {
    id: 'n2o',
    formula: 'N₂O',
    nameZh: '一氧化二氮（笑氣）',
    nameEn: 'Nitrous oxide',
    molarMass: 44.01,
    category: 'compound',
    hazard: 'safe',
    characteristicsZh: '無色、微甜氣味、易溶於脂肪',
    everydayContextZh: '醫療與牙科與氧氣混合使用，也作為鮮奶油發泡推進劑'
  },
  {
    id: 'nh3',
    formula: 'NH₃',
    nameZh: '氨氣',
    nameEn: 'Ammonia',
    molarMass: 17.03,
    category: 'compound',
    hazard: 'irritating',
    characteristicsZh: '無色、強烈刺鼻味、極易溶於水',
    everydayContextZh: '化肥製造核心原料與工業冷媒'
  },
  {
    id: 'so2',
    formula: 'SO₂',
    nameZh: '二氧化硫',
    nameEn: 'Sulfur dioxide',
    molarMass: 64.07,
    category: 'compound',
    hazard: 'irritating',
    characteristicsZh: '無色、刺鼻氣味、溶於水呈酸性',
    everydayContextZh: '火山噴發與含硫燃料燃燒產物，是酸雨成因之一'
  },
  {
    id: 'no2',
    formula: 'NO₂',
    nameZh: '二氧化氮',
    nameEn: 'Nitrogen dioxide',
    molarMass: 46.01,
    category: 'compound',
    hazard: 'toxic',
    characteristicsZh: '紅棕色、具毒性與刺激性氣味',
    everydayContextZh: '汽車高溫排放物與光化學煙霧的紅棕色來源'
  },
  {
    id: 'co',
    formula: 'CO',
    nameZh: '一氧化碳',
    nameEn: 'Carbon monoxide',
    molarMass: 28.01,
    category: 'compound',
    hazard: 'toxic',
    characteristicsZh: '無色、無味、劇毒',
    everydayContextZh: '燃氣不完全燃燒產生，會與血紅素強烈結合導致缺氧'
  },
  {
    id: 'h2s',
    formula: 'H₂S',
    nameZh: '硫化氫',
    nameEn: 'Hydrogen sulfide',
    molarMass: 34.08,
    category: 'compound',
    hazard: 'toxic',
    characteristicsZh: '無色、腐蛋臭味、高毒性',
    everydayContextZh: '溫泉區與地熱噴氣孔常見氣體'
  }
]

// ── Section 2: Pressure, Barometer & Manometer ───────────────────────────────

const PRESSURE_TO_KPA_FACTOR: Record<PressureUnit, number> = {
  kPa: 1,
  Pa: 0.001,
  atm: STANDARD_ATM_KPA,
  bar: 100,
  torr: STANDARD_ATM_KPA / STANDARD_ATM_TORR,
  mmHg: STANDARD_ATM_KPA / STANDARD_ATM_TORR,
  psi: STANDARD_ATM_KPA / STANDARD_ATM_PSI
}

export function convertPressure(value: number, from: PressureUnit, to: PressureUnit): number {
  const inKpa = value * PRESSURE_TO_KPA_FACTOR[from]
  return inKpa / PRESSURE_TO_KPA_FACTOR[to]
}

export function convertPressureAll(value: number, from: PressureUnit): Record<PressureUnit, number> {
  const inKpa = value * PRESSURE_TO_KPA_FACTOR[from]
  return {
    atm: inKpa / PRESSURE_TO_KPA_FACTOR.atm,
    kPa: inKpa,
    Pa: inKpa / PRESSURE_TO_KPA_FACTOR.Pa,
    bar: inKpa / PRESSURE_TO_KPA_FACTOR.bar,
    torr: inKpa / PRESSURE_TO_KPA_FACTOR.torr,
    mmHg: inKpa / PRESSURE_TO_KPA_FACTOR.mmHg,
    psi: inKpa / PRESSURE_TO_KPA_FACTOR.psi
  }
}

export function hydrostaticPressureKpa(
  depthM: number,
  densityKgPerM3 = 1000,
  pAtmKpa = STANDARD_ATM_KPA,
  g = GRAVITY_M_S2
): { waterPressureKpa: number; totalPressureKpa: number; totalPressureAtm: number } {
  const waterPressureKpa = (densityKgPerM3 * depthM * g) / 1000
  const totalPressureKpa = pAtmKpa + waterPressureKpa
  return {
    waterPressureKpa,
    totalPressureKpa,
    totalPressureAtm: convertPressure(totalPressureKpa, 'kPa', 'atm')
  }
}

export function barometerColumnHeightM(
  pressureKpa: number,
  liquidDensityKgPerM3: number,
  g = GRAVITY_M_S2
): number {
  if (liquidDensityKgPerM3 <= 0) return 0
  return (pressureKpa * 1000) / (liquidDensityKgPerM3 * g)
}

export function openManometerPressureTorr(
  pAtmTorr: number,
  hOpenArmMm: number,
  hGasArmMm: number
): { deltaHMm: number; pGasTorr: number; pGasAtm: number; pGasKpa: number } {
  const deltaHMm = hOpenArmMm - hGasArmMm
  const pGasTorr = Math.max(0, pAtmTorr + deltaHMm)
  return {
    deltaHMm,
    pGasTorr,
    pGasAtm: convertPressure(pGasTorr, 'torr', 'atm'),
    pGasKpa: convertPressure(pGasTorr, 'torr', 'kPa')
  }
}

// ── Section 3 & 4: Gas Laws, Ideal Gas Equation & Combined Gas Law ───────────

export function gasCelsiusToKelvin(celsius: number): number {
  return celsius + KELVIN_OFFSET
}

export function gasKelvinToCelsius(kelvin: number): number {
  return kelvin - KELVIN_OFFSET
}

export function boyleVolume(p1: number, v1: number, p2: number): number {
  return (p1 * v1) / p2
}

export function boylePressure(p1: number, v1: number, v2: number): number {
  return (p1 * v1) / v2
}

export function charlesVolume(v1: number, t1K: number, t2K: number): number {
  return (v1 * t2K) / t1K
}

export function avogadroVolume(v1: number, n1: number, n2: number): number {
  return (v1 * n2) / n1
}

export interface IdealGasInput {
  pKpa?: number
  vL?: number
  nMol?: number
  tK?: number
}

export interface IdealGasResult {
  solvedFor: 'P' | 'V' | 'n' | 'T'
  pKpa: number
  pAtm: number
  vL: number
  nMol: number
  tK: number
  tC: number
}

export function solveIdealGas(input: IdealGasInput): IdealGasResult {
  const { pKpa, vL, nMol, tK } = input
  if (pKpa === undefined && vL !== undefined && nMol !== undefined && tK !== undefined) {
    const p = (nMol * R_L_KPA * tK) / vL
    return { solvedFor: 'P', pKpa: p, pAtm: convertPressure(p, 'kPa', 'atm'), vL, nMol, tK, tC: gasKelvinToCelsius(tK) }
  }
  if (vL === undefined && pKpa !== undefined && nMol !== undefined && tK !== undefined) {
    const v = (nMol * R_L_KPA * tK) / pKpa
    return { solvedFor: 'V', pKpa, pAtm: convertPressure(pKpa, 'kPa', 'atm'), vL: v, nMol, tK, tC: gasKelvinToCelsius(tK) }
  }
  if (nMol === undefined && pKpa !== undefined && vL !== undefined && tK !== undefined) {
    const n = (pKpa * vL) / (R_L_KPA * tK)
    return { solvedFor: 'n', pKpa, pAtm: convertPressure(pKpa, 'kPa', 'atm'), vL, nMol: n, tK, tC: gasKelvinToCelsius(tK) }
  }
  if (tK === undefined && pKpa !== undefined && vL !== undefined && nMol !== undefined) {
    const t = (pKpa * vL) / (nMol * R_L_KPA)
    return { solvedFor: 'T', pKpa, pAtm: convertPressure(pKpa, 'kPa', 'atm'), vL, nMol, tK: t, tC: gasKelvinToCelsius(t) }
  }
  throw new Error('Exactly three of pKpa, vL, nMol, tK must be provided.')
}

export interface CombinedGasInput {
  p1Kpa: number
  v1L: number
  t1K: number
  p2Kpa?: number
  v2L?: number
  t2K?: number
}

export function solveCombinedGas(input: CombinedGasInput): {
  solvedFor: 'P2' | 'V2' | 'T2'
  p2Kpa: number
  v2L: number
  t2K: number
} {
  const { p1Kpa, v1L, t1K, p2Kpa, v2L, t2K } = input
  if (p2Kpa === undefined && v2L !== undefined && t2K !== undefined) {
    return { solvedFor: 'P2', p2Kpa: (p1Kpa * v1L * t2K) / (t1K * v2L), v2L, t2K }
  }
  if (v2L === undefined && p2Kpa !== undefined && t2K !== undefined) {
    return { solvedFor: 'V2', p2Kpa, v2L: (p1Kpa * v1L * t2K) / (t1K * p2Kpa), t2K }
  }
  if (t2K === undefined && p2Kpa !== undefined && v2L !== undefined) {
    return { solvedFor: 'T2', p2Kpa, v2L, t2K: (p2Kpa * v2L * t1K) / (p1Kpa * v1L) }
  }
  throw new Error('Exactly two of p2Kpa, v2L, t2K must be provided.')
}

// ── Section 5: Gas Density, Molar Mass & Stoichiometry ───────────────────────

export function gasDensityGPerL(pKpa: number, molarMassGPerMol: number, tK: number): number {
  return (pKpa * molarMassGPerMol) / (R_L_KPA * tK)
}

export function molarMassFromDensity(densityGPerL: number, tK: number, pKpa: number): number {
  return (densityGPerL * R_L_KPA * tK) / pKpa
}

export function dumasBulbMolarMass(params: {
  emptyFlaskG: number
  gasFlaskG: number
  waterFlaskG: number
  waterDensityGPerMl: number
  pKpa: number
  tC: number
}): {
  waterMassG: number
  volumeL: number
  gasMassG: number
  densityGPerL: number
  molarMassGPerMol: number
} {
  const waterMassG = params.waterFlaskG - params.emptyFlaskG
  const volumeL = waterMassG / params.waterDensityGPerMl / 1000
  const gasMassG = params.gasFlaskG - params.emptyFlaskG
  const densityGPerL = gasMassG / volumeL
  const molarMassGPerMol = molarMassFromDensity(densityGPerL, gasCelsiusToKelvin(params.tC), params.pKpa)
  return { waterMassG, volumeL, gasMassG, densityGPerL, molarMassGPerMol }
}

export function reactantMassForGasVolume(params: {
  targetVolumeL: number
  pKpa: number
  tK: number
  stoichReactantPerGas: number
  reactantMolarMass: number
}): { gasMoles: number; reactantMoles: number; reactantMassG: number } {
  const gasMoles = (params.pKpa * params.targetVolumeL) / (R_L_KPA * params.tK)
  const reactantMoles = gasMoles * params.stoichReactantPerGas
  const reactantMassG = reactantMoles * params.reactantMolarMass
  return { gasMoles, reactantMoles, reactantMassG }
}

export function gasVolumeFromReactantMass(params: {
  reactantMassG: number
  reactantMolarMass: number
  stoichGasPerReactant: number
  pKpa: number
  tK: number
}): { reactantMoles: number; gasMoles: number; gasVolumeL: number } {
  const reactantMoles = params.reactantMassG / params.reactantMolarMass
  const gasMoles = reactantMoles * params.stoichGasPerReactant
  const gasVolumeL = (gasMoles * R_L_KPA * params.tK) / params.pKpa
  return { reactantMoles, gasMoles, gasVolumeL }
}

// ── Section 6: Gas Mixtures, Dalton's Law & Water Vapor Pressure ─────────────

export interface VaporPressurePoint {
  tempC: number
  pressureKpa: number
}

export const WATER_VAPOR_PRESSURE_TABLE: VaporPressurePoint[] = [
  { tempC: 0, pressureKpa: 0.611 },
  { tempC: 5, pressureKpa: 0.872 },
  { tempC: 10, pressureKpa: 1.228 },
  { tempC: 15, pressureKpa: 1.705 },
  { tempC: 20, pressureKpa: 2.339 },
  { tempC: 23, pressureKpa: 2.810 },
  { tempC: 25, pressureKpa: 3.169 },
  { tempC: 30, pressureKpa: 4.246 },
  { tempC: 35, pressureKpa: 5.629 },
  { tempC: 40, pressureKpa: 7.384 }
]

export function waterVaporPressureKpa(tempC: number): number {
  const clamped = Math.max(0, Math.min(40, tempC))
  for (let i = 0; i < WATER_VAPOR_PRESSURE_TABLE.length - 1; i++) {
    const a = WATER_VAPOR_PRESSURE_TABLE[i]!
    const b = WATER_VAPOR_PRESSURE_TABLE[i + 1]!
    if (clamped >= a.tempC && clamped <= b.tempC) {
      const ratio = (clamped - a.tempC) / (b.tempC - a.tempC)
      return a.pressureKpa + ratio * (b.pressureKpa - a.pressureKpa)
    }
  }
  return WATER_VAPOR_PRESSURE_TABLE[WATER_VAPOR_PRESSURE_TABLE.length - 1]!.pressureKpa
}

export interface GasComponentInput {
  id: string
  label: string
  moles: number
  color?: string
}

export interface GasComponentPartialResult extends GasComponentInput {
  moleFraction: number
  partialPressureKpa: number
  partialPressureAtm: number
}

export function daltonMixture(params: {
  components: GasComponentInput[]
  volumeL: number
  tempK: number
}): {
  totalMoles: number
  totalPressureKpa: number
  totalPressureAtm: number
  components: GasComponentPartialResult[]
} {
  const totalMoles = params.components.reduce((sum, c) => sum + Math.max(0, c.moles), 0)
  const totalPressureKpa = (totalMoles * R_L_KPA * params.tempK) / params.volumeL
  const components: GasComponentPartialResult[] = params.components.map((c) => {
    const moles = Math.max(0, c.moles)
    const moleFraction = totalMoles > 0 ? moles / totalMoles : 0
    const partialPressureKpa = (moles * R_L_KPA * params.tempK) / params.volumeL
    return {
      ...c,
      moles,
      moleFraction,
      partialPressureKpa,
      partialPressureAtm: convertPressure(partialPressureKpa, 'kPa', 'atm')
    }
  })
  return {
    totalMoles,
    totalPressureKpa,
    totalPressureAtm: convertPressure(totalPressureKpa, 'kPa', 'atm'),
    components
  }
}

export function stopcockMixTwoBulbs(params: {
  p1Kpa: number
  v1L: number
  p2Kpa: number
  v2L: number
}): {
  totalVolumeL: number
  p1AfterKpa: number
  p2AfterKpa: number
  pTotalKpa: number
  x1: number
  x2: number
} {
  const totalVolumeL = params.v1L + params.v2L
  const p1AfterKpa = (params.p1Kpa * params.v1L) / totalVolumeL
  const p2AfterKpa = (params.p2Kpa * params.v2L) / totalVolumeL
  const pTotalKpa = p1AfterKpa + p2AfterKpa
  const x1 = pTotalKpa > 0 ? p1AfterKpa / pTotalKpa : 0
  const x2 = pTotalKpa > 0 ? p2AfterKpa / pTotalKpa : 0
  return { totalVolumeL, p1AfterKpa, p2AfterKpa, pTotalKpa, x1, x2 }
}

// ── Section 7: Kinetic-Molecular Theory & Maxwell-Boltzmann ──────────────────

export function averageKineticEnergyKJPerMol(tempK: number): number {
  return (1.5 * R_J_MOL_K * tempK) / 1000
}

export function rmsSpeedMS(tempK: number, molarMassGPerMol: number): number {
  const molarMassKg = molarMassGPerMol * 1e-3
  return Math.sqrt((3 * R_J_MOL_K * tempK) / molarMassKg)
}

export function avgSpeedMS(tempK: number, molarMassGPerMol: number): number {
  const molarMassKg = molarMassGPerMol * 1e-3
  return Math.sqrt((8 * R_J_MOL_K * tempK) / (Math.PI * molarMassKg))
}

export function mostProbableSpeedMS(tempK: number, molarMassGPerMol: number): number {
  const molarMassKg = molarMassGPerMol * 1e-3
  return Math.sqrt((2 * R_J_MOL_K * tempK) / molarMassKg)
}

export function maxwellBoltzmannPdf(speedMS: number, tempK: number, molarMassGPerMol: number): number {
  if (speedMS <= 0 || tempK <= 0 || molarMassGPerMol <= 0) return 0
  const molarMassKg = molarMassGPerMol * 1e-3
  const factor = molarMassKg / (2 * Math.PI * R_J_MOL_K * tempK)
  return 4 * Math.PI * Math.pow(factor, 1.5) * speedMS * speedMS * Math.exp((-molarMassKg * speedMS * speedMS) / (2 * R_J_MOL_K * tempK))
}

export function maxwellBoltzmannFractionAbove(
  thresholdSpeedMS: number,
  tempK: number,
  molarMassGPerMol: number
): number {
  if (thresholdSpeedMS <= 0) return 1
  // Integrate from 0 to thresholdSpeedMS and subtract from 1 for accuracy
  const steps = 200
  const dv = thresholdSpeedMS / steps
  let areaBelow = 0
  for (let i = 0; i < steps; i++) {
    const v0 = i * dv
    const v1 = (i + 1) * dv
    areaBelow += 0.5 * (maxwellBoltzmannPdf(v0, tempK, molarMassGPerMol) + maxwellBoltzmannPdf(v1, tempK, molarMassGPerMol)) * dv
  }
  return Math.max(0, Math.min(1, 1 - areaBelow))
}

// ── Section 8: Effusion, Diffusion, Graham's Law & Mean Free Path ────────────

export function grahamEffusionRatio(molarMass1: number, molarMass2: number): number {
  return Math.sqrt(molarMass2 / molarMass1)
}

export function unknownMolarMassFromEffusion(knownMolarMass: number, rateUnknownOverKnown: number): number {
  return knownMolarMass / (rateUnknownOverKnown * rateUnknownOverKnown)
}

export function diffusionMeetingPosition(
  tubeLengthCm: number,
  molarMassLeft: number,
  molarMassRight: number
): {
  distanceFromLeftCm: number
  distanceFromRightCm: number
  rateLeftOverRight: number
} {
  const rateLeftOverRight = grahamEffusionRatio(molarMassLeft, molarMassRight)
  const distanceFromLeftCm = (tubeLengthCm * rateLeftOverRight) / (1 + rateLeftOverRight)
  return {
    distanceFromLeftCm,
    distanceFromRightCm: tubeLengthCm - distanceFromLeftCm,
    rateLeftOverRight
  }
}

export function uraniumEnrichmentFraction(
  initialFraction235: number,
  stages: number,
  alpha = Math.sqrt(352.04 / 349.03)
): number {
  const initialOdds = initialFraction235 / (1 - initialFraction235)
  const enrichedOdds = initialOdds * Math.pow(alpha, stages)
  return enrichedOdds / (1 + enrichedOdds)
}

export function meanFreePathNm(
  tempK: number,
  pressureKpa: number,
  collisionDiameterNm = 0.37
): number {
  const pressurePa = pressureKpa * 1000
  const dM = collisionDiameterNm * 1e-9
  const lambdaM = (BOLTZMANN_K * tempK) / (Math.SQRT2 * Math.PI * dM * dM * pressurePa)
  return lambdaM * 1e9
}

// ── Section 9: Real Gases & van der Waals Equation ───────────────────────────

export interface VanDerWaalsGas {
  id: string
  formula: string
  nameZh: string
  molarMass: number
  /** L²·kPa / mol² */
  a: number
  /** L / mol */
  b: number
  color: string
}

export const VAN_DER_WAALS_GASES: VanDerWaalsGas[] = [
  { id: 'he', formula: 'He', nameZh: '氦氣', molarMass: 4.003, a: 3.46, b: 0.0237, color: '#0284c7' },
  { id: 'h2', formula: 'H₂', nameZh: '氫氣', molarMass: 2.016, a: 24.7, b: 0.0266, color: '#0d9488' },
  { id: 'n2', formula: 'N₂', nameZh: '氮氣', molarMass: 28.014, a: 141, b: 0.0391, color: '#2563eb' },
  { id: 'o2', formula: 'O₂', nameZh: '氧氣', molarMass: 31.998, a: 138, b: 0.0318, color: '#059669' },
  { id: 'ch4', formula: 'CH₄', nameZh: '甲烷', molarMass: 16.04, a: 228, b: 0.0428, color: '#d97706' },
  { id: 'co2', formula: 'CO₂', nameZh: '二氧化碳', molarMass: 44.01, a: 364, b: 0.0427, color: '#dc2626' },
  { id: 'nh3', formula: 'NH₃', nameZh: '氨氣', molarMass: 17.03, a: 423, b: 0.0371, color: '#7c3aed' },
  { id: 'h2o', formula: 'H₂O', nameZh: '水蒸氣', molarMass: 18.015, a: 553, b: 0.0305, color: '#0891b2' },
  { id: 'cl2', formula: 'Cl₂', nameZh: '氯氣', molarMass: 70.906, a: 658, b: 0.0562, color: '#65a30d' },
  { id: 'ccl4', formula: 'CCl₄', nameZh: '四氯化碳', molarMass: 153.82, a: 2067, b: 0.1383, color: '#be123c' }
]

export interface VanDerWaalsResult {
  pIdealKpa: number
  pVolumeCorrectedKpa: number
  pAttractionDropKpa: number
  pRealKpa: number
  compressibilityZ: number
  deviationPercent: number
  dominantFactor: 'ideal' | 'attraction' | 'volume'
}

export function vanDerWaalsPressure(params: {
  nMol: number
  vL: number
  tK: number
  a: number
  b: number
}): VanDerWaalsResult {
  const { nMol, vL, tK, a, b } = params
  const freeVolume = vL - nMol * b
  if (freeVolume <= 0) {
    throw new Error('Container volume must be larger than excluded molecular volume (n * b).')
  }
  const pIdealKpa = (nMol * R_L_KPA * tK) / vL
  const pVolumeCorrectedKpa = (nMol * R_L_KPA * tK) / freeVolume
  const pAttractionDropKpa = (nMol * nMol * a) / (vL * vL)
  const pRealKpa = pVolumeCorrectedKpa - pAttractionDropKpa
  const compressibilityZ = pRealKpa / pIdealKpa
  const deviationPercent = ((pRealKpa - pIdealKpa) / pIdealKpa) * 100

  let dominantFactor: 'ideal' | 'attraction' | 'volume' = 'ideal'
  if (Math.abs(deviationPercent) >= 1) {
    dominantFactor = pRealKpa < pIdealKpa ? 'attraction' : 'volume'
  }

  return {
    pIdealKpa,
    pVolumeCorrectedKpa,
    pAttractionDropKpa,
    pRealKpa,
    compressibilityZ,
    deviationPercent,
    dominantFactor
  }
}

export interface CompressibilityPoint {
  pMpa: number
  z: number
}

/**
 * Computes Z = PV/(nRT) vs P (MPa) for 1 mol of a van der Waals gas at temperature tK
 * by sweeping molar volume Vm from large volume down toward b.
 */
export function compressibilityCurvePoints(params: {
  a: number
  b: number
  tK: number
  pMaxMpa?: number
}): CompressibilityPoint[] {
  const { a, b, tK, pMaxMpa = 100 } = params
  const points: CompressibilityPoint[] = [{ pMpa: 0, z: 1 }]
  // Sweep log-spaced molar volumes from 25 L/mol down to 1.06 * b
  const vMax = 25
  const vMin = b * 1.08
  const steps = 160
  const logMin = Math.log(vMin)
  const logMax = Math.log(vMax)

  for (let i = 0; i <= steps; i++) {
    const vm = Math.exp(logMax - ((logMax - logMin) * i) / steps)
    const pKpa = (R_L_KPA * tK) / (vm - b) - a / (vm * vm)
    const pMpa = pKpa / 1000
    if (pMpa <= 0) continue
    const z = (pKpa * vm) / (R_L_KPA * tK)
    if (pMpa <= pMaxMpa * 1.05 && z > 0 && z <= 3.5) {
      points.push({ pMpa, z })
    }
    if (pMpa > pMaxMpa * 1.05) break
  }

  // Sort by pMpa in case subcritical loop occurs
  points.sort((p1, p2) => p1.pMpa - p2.pMpa)
  return points.filter((p) => p.pMpa <= pMaxMpa)
}
