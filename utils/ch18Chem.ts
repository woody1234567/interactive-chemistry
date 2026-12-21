// Chapter 18: Chemistry of the Environment — Pure deterministic chemistry models & helpers

export const PLANCK_H = 6.62607015e-34 // J·s
export const SPEED_OF_LIGHT = 2.99792458e8 // m/s
export const AVOGADRO_NA = 6.02214076e23 // mol^-1
export const GAS_CONSTANT_R_KPA = 8.314462618 // L·kPa/(mol·K)
export const GAS_CONSTANT_R_ATM = 0.082057366 // L·atm/(mol·K)
export const FARADAY_F = 96485.33212 // C/mol
export const OZONE_CL_K_298 = 7.2e9 // M^-1 s^-1 at 298 K (Cl + O3 -> ClO + O2)
export const KSP_CA_CO3 = 4.5e-9
export const KSP_AL_OH3 = 1.3e-33

// ============================================================
// 1. Earth's Atmosphere: Layers, Temperature, Pressure & ppm
// ============================================================

export type AtmosphereLayerId = 'troposphere' | 'stratosphere' | 'mesosphere' | 'thermosphere'

export interface AtmosphereLayerInfo {
  id: AtmosphereLayerId
  nameZh: string
  nameEn: string
  minKm: number
  maxKm: number
  tempTrend: string
  summary: string
  massNote: string
}

export const ATMOSPHERE_LAYERS: AtmosphereLayerInfo[] = [
  {
    id: 'troposphere',
    nameZh: '對流層',
    nameEn: 'Troposphere',
    minKm: 0,
    maxKm: 10,
    tempTrend: '隨高度上升而下降（約 288 K → 215 K）',
    summary: '幾乎所有天氣現象（風、雨、雲）與生命活動都發生於此；噴射客機巡航高度接近層頂（對流層頂 Tropopause）。',
    massNote: '約占大氣總質量 75%'
  },
  {
    id: 'stratosphere',
    nameZh: '平流層',
    nameEn: 'Stratosphere',
    minKm: 10,
    maxKm: 50,
    tempTrend: '隨高度上升而回升（約 215 K → 275 K）',
    summary: '約 90% 的臭氧集中於此，吸收太陽紫外線並釋放熱量，形成平流層頂（Stratopause）的溫度極大值。',
    massNote: '與對流層合計占 99.9% 大氣質量'
  },
  {
    id: 'mesosphere',
    nameZh: '中氣層',
    nameEn: 'Mesosphere',
    minKm: 50,
    maxKm: 85,
    tempTrend: '隨高度上升而下降（約 275 K → 180 K）',
    summary: '氣體極稀薄，缺乏臭氧吸熱，頂端（中氣層頂 Mesopause）為大氣層最低溫區域。',
    massNote: '僅占不到 0.1% 大氣質量'
  },
  {
    id: 'thermosphere',
    nameZh: '熱氣層',
    nameEn: 'Thermosphere',
    minKm: 85,
    maxKm: 110,
    tempTrend: '隨高度上升而急劇升溫',
    summary: '直接吸收極短波長太陽輻射與高能粒子，發生光解、光游離與極光（Aurora Borealis）現象。',
    massNote: '氣體密度極低，分子平均質量較小'
  }
]

export interface DryAirComponent {
  id: string
  nameZh: string
  formula: string
  moleFraction: number
  ppm: number
  molarMass: number
  note: string
}

export const DRY_AIR_COMPONENTS: DryAirComponent[] = [
  { id: 'n2', nameZh: '氮氣', formula: 'N₂', moleFraction: 0.78084, ppm: 780840, molarMass: 28.013, note: '三鍵鍵能高（941 kJ/mol），化學性質穩定' },
  { id: 'o2', nameZh: '氧氣', formula: 'O₂', moleFraction: 0.20948, ppm: 209480, molarMass: 31.998, note: '雙鍵鍵能 495 kJ/mol，活潑度遠高於 N₂' },
  { id: 'ar', nameZh: '氬氣', formula: 'Ar', moleFraction: 0.00934, ppm: 9340, molarMass: 39.948, note: '含量最高的鈍氣' },
  { id: 'co2', nameZh: '二氧化碳', formula: 'CO₂', moleFraction: 0.000400, ppm: 400, molarMass: 44.010, note: '主要溫室氣體之一，隨化石燃料燃燒持續上升' },
  { id: 'ne', nameZh: '氖氣', formula: 'Ne', moleFraction: 0.00001818, ppm: 18.18, molarMass: 20.183, note: '微量鈍氣' },
  { id: 'he', nameZh: '氦氣', formula: 'He', moleFraction: 0.00000524, ppm: 5.24, molarMass: 4.003, note: '極輕氣體，高空占比會相對提高' },
  { id: 'ch4', nameZh: '甲烷', formula: 'CH₄', moleFraction: 0.000002, ppm: 2.0, molarMass: 16.043, note: '強效溫室氣體，主要來自農業與天然氣逸散' },
  { id: 'kr', nameZh: '氪氣', formula: 'Kr', moleFraction: 0.00000114, ppm: 1.14, molarMass: 83.80, note: '微量鈍氣' },
  { id: 'h2', nameZh: '氫氣', formula: 'H₂', moleFraction: 0.0000005, ppm: 0.5, molarMass: 2.016, note: '極輕雙原子分子' },
  { id: 'n2o', nameZh: '氧化亞氮', formula: 'N₂O', moleFraction: 0.0000005, ppm: 0.5, molarMass: 44.013, note: '微量溫室氣體' },
  { id: 'xe', nameZh: '氙氣', formula: 'Xe', moleFraction: 0.000000087, ppm: 0.087, molarMass: 131.30, note: '最重的常見微量鈍氣' }
]

export interface MinorGasSource {
  formula: string
  nameZh: string
  sources: string
  cleanPpm: string
  pollutedPpm: string
}

export const MINOR_GAS_SOURCES: MinorGasSource[] = [
  { formula: 'CO₂', nameZh: '二氧化碳', sources: '有機物分解、海洋釋放、化石燃料燃燒', cleanPpm: '約 400 ppm', pollutedPpm: '對流層均勻分布 ~400 ppm' },
  { formula: 'CO', nameZh: '一氧化碳', sources: '不完全燃燒、工業製程、汽機車排放', cleanPpm: '0.05 ppm', pollutedPpm: '1–50 ppm（都會區）' },
  { formula: 'CH₄', nameZh: '甲烷', sources: '厭氧分解、沼澤、稻田、反芻動物、天然氣洩漏', cleanPpm: '約 1.82 ppm', pollutedPpm: '全球均勻累積中' },
  { formula: 'NO', nameZh: '一氧化氮', sources: '閃電放電、內燃機高溫燃燒', cleanPpm: '0.01 ppm', pollutedPpm: '0.2 ppm（光化學煙霧）' },
  { formula: 'O₃', nameZh: '臭氧（地表）', sources: '放電、平流層擴散、光化學煙霧', cleanPpm: '0–0.01 ppm', pollutedPpm: '0.5 ppm（嚴重煙霧）' },
  { formula: 'SO₂', nameZh: '二氧化硫', sources: '火山噴發、森林野火、燃煤與燃油電廠', cleanPpm: '0–0.01 ppm', pollutedPpm: '0.1–2 ppm（污染都會）' }
]

/** Piecewise-linear standard atmospheric temperature profile (K) for 0–110 km */
export function getAtmosphereTempK(altitudeKm: number): number {
  const z = Math.max(0, Math.min(110, altitudeKm))
  if (z <= 10) return 288 - 7.3 * z // 288 K -> 215 K at tropopause
  if (z <= 20) return 215 // lower stratosphere plateau
  if (z <= 50) return 215 + 2.0 * (z - 20) // 215 K -> 275 K at stratopause
  if (z <= 85) return 275 - (95 / 35) * (z - 50) // 275 K -> 180 K at mesopause
  return 180 + 3.6 * (z - 85) // thermosphere warming (up to ~270 K at 110 km)
}

/** Exponential barometric approximation anchored to sea level 101.3 kPa and 100 km ≈ 3.1e-4 kPa */
export function getAtmospherePressureKpa(altitudeKm: number): number {
  const z = Math.max(0, Math.min(200, altitudeKm))
  // Scale height ≈ 7.87 km matches 101.3 kPa at 0 km and ~3.1e-4 kPa at 100 km
  return 101.3 * Math.exp(-z / 7.87)
}

export function getAtmosphereLayer(altitudeKm: number): AtmosphereLayerInfo {
  const z = Math.max(0, altitudeKm)
  if (z < 10) return ATMOSPHERE_LAYERS[0]!
  if (z < 50) return ATMOSPHERE_LAYERS[1]!
  if (z < 85) return ATMOSPHERE_LAYERS[2]!
  return ATMOSPHERE_LAYERS[3]!
}

/** Convert partial pressure and total pressure to ppm (by volume / mole fraction) */
export function partialPressureToPpm(partialPressureKpa: number, totalPressureKpa: number): number {
  if (totalPressureKpa <= 0) return 0
  return (partialPressureKpa / totalPressureKpa) * 1e6
}

/** Convert ppm to partial pressure (kPa) */
export function ppmToPartialPressure(ppm: number, totalPressureKpa: number): number {
  return (ppm / 1e6) * totalPressureKpa
}

/** Compute number of gas molecules in 1.0 L of air from ppm, total pressure (kPa), and temperature (K) */
export function ppmToMoleculesPerLiter(ppm: number, totalPressureKpa: number, tempK: number): number {
  if (tempK <= 0 || totalPressureKpa <= 0 || ppm <= 0) return 0
  const pGas = ppmToPartialPressure(ppm, totalPressureKpa)
  const molesPerLiter = pGas / (GAS_CONSTANT_R_KPA * tempK)
  return molesPerLiter * AVOGADRO_NA
}

// ============================================================
// 2. Photochemistry: Photodissociation & Photoionization
// ============================================================

export interface PhotochemicalThreshold {
  id: string
  processType: 'dissociation' | 'ionization'
  species: string
  equation: string
  energyKjMol: number
  lambdaMaxNm: number
  note: string
}

/** Calculate photon energy in kJ/mol from wavelength in nm */
export function wavelengthToEnergyKjMol(wavelengthNm: number): number {
  if (wavelengthNm <= 0) return 0
  const lambdaM = wavelengthNm * 1e-9
  const energyPerPhoton = (PLANCK_H * SPEED_OF_LIGHT) / lambdaM
  return (energyPerPhoton * AVOGADRO_NA) / 1000
}

/** Calculate maximum wavelength in nm for a given bond/ionization energy in kJ/mol */
export function energyKjMolToWavelengthNm(energyKjMol: number): number {
  if (energyKjMol <= 0) return 0
  const energyPerPhoton = (energyKjMol * 1000) / AVOGADRO_NA
  const lambdaM = (PLANCK_H * SPEED_OF_LIGHT) / energyPerPhoton
  return lambdaM * 1e9
}

export function getSpectralRegion(wavelengthNm: number): { label: string; category: 'euv' | 'uvc' | 'uvb' | 'uva' | 'vis' | 'ir' } {
  if (wavelengthNm < 100) return { label: '極紫外線（EUV）', category: 'euv' }
  if (wavelengthNm < 280) return { label: 'UV-C（100–280 nm）', category: 'uvc' }
  if (wavelengthNm < 315) return { label: 'UV-B（280–315 nm）', category: 'uvb' }
  if (wavelengthNm < 400) return { label: 'UV-A（315–400 nm）', category: 'uva' }
  if (wavelengthNm <= 700) return { label: '可見光（400–700 nm）', category: 'vis' }
  return { label: '紅外線（IR > 700 nm）', category: 'ir' }
}

export const PHOTOCHEMICAL_THRESHOLDS: PhotochemicalThreshold[] = [
  { id: 'br2', processType: 'dissociation', species: 'Br₂', equation: 'Br₂ + hν → 2 Br', energyKjMol: 193, lambdaMaxNm: 620, note: '較弱的單鍵，可見光即可斷裂' },
  { id: 'ch3i', processType: 'dissociation', species: 'CH₃I', equation: 'CH₃I + hν → CH₃ + I', energyKjMol: 241, lambdaMaxNm: 496, note: 'C–I 鍵能較低，藍綠光即可光解' },
  { id: 'no2', processType: 'dissociation', species: 'NO₂', equation: 'NO₂ + hν → NO + O', energyKjMol: 304, lambdaMaxNm: 393, note: '啟動對流層光化學煙霧的關鍵反應' },
  { id: 'o2-diss', processType: 'dissociation', species: 'O₂', equation: 'O₂ + hν → O + O', energyKjMol: 495, lambdaMaxNm: 242, note: '吸收 < 242 nm 紫外線並產生臭氧原料 O 原子' },
  { id: 'n2-diss', processType: 'dissociation', species: 'N₂', equation: 'N₂ + hν → N + N', energyKjMol: 941, lambdaMaxNm: 127, note: '三鍵極強且不易吸收光子，高空極少光解' },
  { id: 'no-ion', processType: 'ionization', species: 'NO', equation: 'NO + hν → NO⁺ + e⁻', energyKjMol: 890, lambdaMaxNm: 134.5, note: '四大高空物種中最容易發生光游離' },
  { id: 'o2-ion', processType: 'ionization', species: 'O₂', equation: 'O₂ + hν → O₂⁺ + e⁻', energyKjMol: 1205, lambdaMaxNm: 99.3, note: '產生電離層自由電子的重要來源' },
  { id: 'o-ion', processType: 'ionization', species: 'O', equation: 'O + hν → O⁺ + e⁻', energyKjMol: 1313, lambdaMaxNm: 91.2, note: '高空原子氧游離反應' },
  { id: 'n2-ion', processType: 'ionization', species: 'N₂', equation: 'N₂ + hν → N₂⁺ + e⁻', energyKjMol: 1495, lambdaMaxNm: 80.1, note: '游離能最高，僅極高能短波輻射能達成' }
]

// ============================================================
// 3. Ozone Layer & Catalytic Depletion
// ============================================================

/** Approximate stratospheric ozone number density (molecules/cm^3), peaking ~25 km */
export function getOzoneConcentrationAtKm(altitudeKm: number): number {
  const z = Math.max(0, Math.min(70, altitudeKm))
  // Log-Gaussian profile centered at 25 km with peak ~5e12 molecules/cm^3
  const peak = 5.0e12
  const base = 1.0e11
  const sigma = z < 25 ? 9.5 : 11.5
  return base + (peak - base) * Math.exp(-0.5 * ((z - 25) / sigma) ** 2)
}

/** Second-order reaction rate for Cl + O3 -> ClO + O2 at 298 K (M/s) */
export function calcOzoneDepletionRate(clMolar: number, o3Molar: number): number {
  if (clMolar <= 0 || o3Molar <= 0) return 0
  return OZONE_CL_K_298 * clMolar * o3Molar
}

/** Relative ozone UV absorption cross-section profile (normalized 0–1) for 200–300 nm */
export function getOzoneUvAbsorption(wavelengthNm: number): number {
  if (wavelengthNm < 200 || wavelengthNm > 310) return 0.02
  return Math.exp(-0.5 * ((wavelengthNm - 254) / 20) ** 2)
}

// ============================================================
// 4. Acid Rain, Lake Liming & Photochemical Smog
// ============================================================

/**
 * Calculate minimum mass of CaO (in kg) needed to raise a lake's pH from pHInitial to pHFinal.
 * Assumes strong acid neutralization: CaO + 2 H+ -> Ca2+ + H2O.
 */
export function calcLakeLimingCaOKg(volumeLiters: number, pHInitial: number, pHFinal: number): {
  hInitialM: number
  hFinalM: number
  molesHNeutralized: number
  molesCaO: number
  massCaOKg: number
} {
  const hInitialM = 10 ** (-pHInitial)
  const hFinalM = 10 ** (-pHFinal)
  const deltaH = Math.max(0, hInitialM - hFinalM)
  const molesHNeutralized = deltaH * volumeLiters
  const molesCaO = molesHNeutralized / 2
  const massCaOKg = (molesCaO * 56.077) / 1000
  return { hInitialM, hFinalM, molesHNeutralized, molesCaO, massCaOKg }
}

/** Estimate equilibrium constants for NO formation (endothermic) and NO2 formation (exothermic) via van 't Hoff scaling */
export function getNoxEquilibrium(tempK: number): { kNO: number; kNO2: number } {
  const T = Math.max(250, Math.min(2800, tempK))
  // Anchored to textbook values: N2+O2 <=> 2NO (K=1e-15 at 300 K, 0.05 at 2400 K)
  // ln(K) linear in 1/T
  const invT = 1 / T
  const invT1 = 1 / 300
  const invT2 = 1 / 2400
  const frac = (invT - invT1) / (invT2 - invT1)

  const lnKNO = Math.log(1e-15) + frac * (Math.log(0.05) - Math.log(1e-15))
  const lnKNO2 = Math.log(1e12) + frac * (Math.log(1e-5) - Math.log(1e12))
  return {
    kNO: Math.exp(lnKNO),
    kNO2: Math.exp(lnKNO2)
  }
}

// ============================================================
// 5. Greenhouse Effect & Fuel Combustion CO2
// ============================================================

export interface FuelSpec {
  id: 'gasoline' | 'propane' | 'butane'
  nameZh: string
  formula: string
  molarMass: number
  co2PerMol: number
  densityGPerMl: number
  equation: string
}

export const FUEL_SPECS: FuelSpec[] = [
  {
    id: 'gasoline',
    nameZh: '汽油（辛烷近似）',
    formula: 'C₈H₁₈',
    molarMass: 114.23,
    co2PerMol: 8,
    densityGPerMl: 0.70,
    equation: '2 C₈H₁₈(l) + 25 O₂(g) → 16 CO₂(g) + 18 H₂O(g)'
  },
  {
    id: 'propane',
    nameZh: '丙烷（桶裝瓦斯）',
    formula: 'C₃H₈',
    molarMass: 44.10,
    co2PerMol: 3,
    densityGPerMl: 0.50,
    equation: 'C₃H₈(g) + 5 O₂(g) → 3 CO₂(g) + 4 H₂O(g)'
  },
  {
    id: 'butane',
    nameZh: '丁烷（卡式爐瓦斯）',
    formula: 'C₄H₁₀',
    molarMass: 58.12,
    co2PerMol: 4,
    densityGPerMl: 0.58,
    equation: '2 C₄H₁₀(g) + 13 O₂(g) → 8 CO₂(g) + 10 H₂O(g)'
  }
]

/** Calculate CO2 mass (kg) produced from burning a fuel given its mass in kg */
export function calcCombustionCO2FromMassKg(fuelId: FuelSpec['id'], fuelMassKg: number): number {
  const fuel = FUEL_SPECS.find(f => f.id === fuelId)
  if (!fuel || fuelMassKg <= 0) return 0
  const molesFuel = (fuelMassKg * 1000) / fuel.molarMass
  const molesCO2 = molesFuel * fuel.co2PerMol
  return (molesCO2 * 44.01) / 1000
}

/** Calculate CO2 mass (kg) produced from burning a liquid fuel volume in liters */
export function calcCombustionCO2FromLiters(fuelId: FuelSpec['id'], liters: number): number {
  const fuel = FUEL_SPECS.find(f => f.id === fuelId)
  if (!fuel || liters <= 0) return 0
  const massKg = liters * fuel.densityGPerMl // (L * 1000 mL/L * g/mL) / 1000 g/kg = liters * density
  return calcCombustionCO2FromMassKg(fuelId, massKg)
}

/** Approximate Mauna Loa CO2 concentration curve (1960–2015) with seasonal sawtooth */
export function getMaunaLoaCO2Curve(points = 112): Array<{ year: number; ppm: number }> {
  const data: Array<{ year: number; ppm: number }> = []
  for (let i = 0; i < points; i++) {
    const year = 1960 + i * 0.5
    const t = year - 1960
    const trend = 317 + 1.0 * t + 0.01 * t * t
    const seasonal = 3.0 * Math.sin(2 * Math.PI * t + 0.6)
    data.push({ year, ppm: Number((trend + seasonal).toFixed(1)) })
  }
  return data
}

/** Earth's thermal radiation budget (W/m^2) */
export const EARTH_ENERGY_BUDGET = {
  incomingSolar: 342,
  reflectedCloudsAtmosphere: 77,
  reflectedSurface: 30,
  absorbedByAtmosphere: 67,
  absorbedBySurface: 168,
  convectiveHeating: 24,
  evapotranspiration: 78,
  surfaceRadiation: 390,
  backRadiation: 324,
  windowToSpace: 40,
  emittedByAtmosphere: 195
}

// ============================================================
// 6. Earth's Water, Salinity & Depth Profile
// ============================================================

export interface SeawaterIon {
  nameZh: string
  formula: string
  salinityGPerKg: number
  molarity: number
  charge: number
}

export const SEAWATER_IONS: SeawaterIon[] = [
  { nameZh: '氯離子', formula: 'Cl⁻', salinityGPerKg: 19.35, molarity: 0.55, charge: -1 },
  { nameZh: '鈉離子', formula: 'Na⁺', salinityGPerKg: 10.76, molarity: 0.47, charge: +1 },
  { nameZh: '硫酸根', formula: 'SO₄²⁻', salinityGPerKg: 2.71, molarity: 0.028, charge: -2 },
  { nameZh: '鎂離子', formula: 'Mg²⁺', salinityGPerKg: 1.29, molarity: 0.054, charge: +2 },
  { nameZh: '鈣離子', formula: 'Ca²⁺', salinityGPerKg: 0.412, molarity: 0.010, charge: +2 },
  { nameZh: '鉀離子', formula: 'K⁺', salinityGPerKg: 0.40, molarity: 0.010, charge: +1 },
  { nameZh: '碳酸氫根／碳酸根*', formula: 'CO₂ (HCO₃⁻/CO₃²⁻)', salinityGPerKg: 0.106, molarity: 2.3e-3, charge: -1 },
  { nameZh: '溴離子', formula: 'Br⁻', salinityGPerKg: 0.067, molarity: 8.3e-4, charge: -1 },
  { nameZh: '硼酸', formula: 'H₃BO₃', salinityGPerKg: 0.027, molarity: 4.3e-4, charge: 0 },
  { nameZh: '鍶離子', formula: 'Sr²⁺', salinityGPerKg: 0.0079, molarity: 9.1e-5, charge: +2 },
  { nameZh: '氟離子', formula: 'F⁻', salinityGPerKg: 0.0013, molarity: 7.0e-5, charge: -1 }
]

/** Compute total cation and anion charge (Coulombs/L) for the six major seawater ions */
export function calcSeawaterChargeBalance(): { cationCoulombs: number; anionCoulombs: number } {
  const major = SEAWATER_IONS.slice(0, 6)
  let cationMolCharge = 0
  let anionMolCharge = 0
  for (const ion of major) {
    if (ion.charge > 0) cationMolCharge += ion.molarity * ion.charge
    if (ion.charge < 0) anionMolCharge += ion.molarity * Math.abs(ion.charge)
  }
  return {
    cationCoulombs: cationMolCharge * FARADAY_F,
    anionCoulombs: anionMolCharge * FARADAY_F
  }
}

/** Typical mid-latitude ocean temperature (°C) vs depth (m) */
export function getOceanTempAtDepth(depthM: number): number {
  const d = Math.max(0, Math.min(1800, depthM))
  if (d <= 200) return 18 - (7.5 * d) / 200
  if (d <= 600) return 10.5 - (2.0 * (d - 200)) / 400
  if (d <= 1000) return 8.5 - (4.0 * (d - 600)) / 400
  return Math.max(2.8, 4.5 - (1.7 * (d - 1000)) / 800)
}

/** Solar water evaporation (g) over a patch of 1 m^2 with given irradiance (W/m^2) and hours */
export function calcSolarEvaporationGrams(irradianceWPerM2: number, hours: number): number {
  if (irradianceWPerM2 <= 0 || hours <= 0) return 0
  const energyJ = irradianceWPerM2 * hours * 3600
  const deltaHvapJPerMol = 40.67e3
  const moles = energyJ / deltaHvapJPerMol
  return moles * 18.015
}

// ============================================================
// 7. Dissolved Oxygen, Eutrophication & Ocean Acidification
// ============================================================

/** Approximate saturated dissolved O2 (ppm = mg/L) in freshwater at 101.3 kPa */
export function getDissolvedO2SaturationPpm(tempC: number): number {
  const T = Math.max(0, Math.min(40, tempC))
  // Matches ~14.6 at 0°C, ~9.1 at 20°C, ~7.5 at 30°C, ~6.4 at 40°C
  return 14.62 - 0.365 * T + 0.0056 * T * T - 0.00004 * T * T * T
}

/** Estimate ocean surface pH and relative carbonate ion index from atmospheric CO2 (ppm) */
export function estimateOceanAcidification(co2Ppm: number): {
  pH: number
  relativeCarbonatePct: number
  riskLevel: 'healthy' | 'caution' | 'critical'
} {
  const c = Math.max(200, Math.min(1000, co2Ppm))
  // Pre-industrial 280 ppm -> pH ~8.20; current ~400 ppm -> pH ~8.07; double/high ~750-800 ppm -> pH ~7.82
  const pH = 8.20 - 0.85 * Math.log10(c / 280)
  // Higher [H+] shifts CO3^2- + H+ <=> HCO3^- right, reducing CO3^2- availability
  const hRatio = 10 ** (8.20 - pH)
  const relativeCarbonatePct = Math.max(15, Math.min(100, 100 / (0.65 + 0.35 * hRatio)))
  const riskLevel = pH >= 8.05 ? 'healthy' : pH >= 7.90 ? 'caution' : 'critical'
  return { pH, relativeCarbonatePct, riskLevel }
}

// ============================================================
// 8. Water Purification: Reverse Osmosis & Distillation Energy
// ============================================================

/** Minimum osmotic pressure (atm) required for reverse osmosis: π = ΔM · R · T */
export function calcReverseOsmosisPressureAtm(feedMolarity: number, permeateMolarity: number, tempC: number): number {
  const deltaM = Math.max(0, feedMolarity - permeateMolarity)
  const tempK = tempC + 273.15
  return deltaM * GAS_CONSTANT_R_ATM * tempK
}

/** Calculate energy (kWh) and cost (USD) to distill 1.00 L of water from initialTempC to vapor at 100 °C */
export function calcDistillationCostPerLiter(initialTempC: number, usdPerKwh = 0.085): {
  heatToBoilKj: number
  vaporizationKj: number
  totalKj: number
  totalKwh: number
  costUsd: number
} {
  const massG = 1000
  const heatToBoilKj = (massG * 4.184 * Math.max(0, 100 - initialTempC)) / 1000
  const vaporizationKj = ((massG / 18.015) * 40.67)
  const totalKj = heatToBoilKj + vaporizationKj
  const totalKwh = totalKj / 3600
  const costUsd = totalKwh * usdPerKwh
  return { heatToBoilKj, vaporizationKj, totalKj, totalKwh, costUsd }
}

// ============================================================
// 9. Green Chemistry: 12 Principles & Atom Economy
// ============================================================

export type GreenCategory = 'all' | 'waste' | 'safety' | 'energy' | 'lifecycle'

export interface GreenPrinciple {
  number: number
  titleZh: string
  titleEn: string
  category: Exclude<GreenCategory, 'all'>
  summary: string
}

export const GREEN_PRINCIPLES: GreenPrinciple[] = [
  { number: 1, titleZh: '源頭預防廢物', titleEn: 'Prevention', category: 'waste', summary: '避免產生廢棄物，勝過事後清理與處理。' },
  { number: 2, titleZh: '原子經濟性', titleEn: 'Atom Economy', category: 'waste', summary: '盡可能讓所有反應物原子都進入最終產物。' },
  { number: 3, titleZh: '低毒性合成路徑', titleEn: 'Less Hazardous Syntheses', category: 'safety', summary: '設計使用與產生對人體及環境低毒或無毒的合成方法。' },
  { number: 4, titleZh: '設計更安全的化學品', titleEn: 'Design of Safer Chemicals', category: 'safety', summary: '在維持產品功能的同時，盡量降低化學毒性。' },
  { number: 5, titleZh: '更安全的溶劑與助劑', titleEn: 'Safer Solvents and Auxiliaries', category: 'safety', summary: '減少非必要溶劑使用，改採無毒溶劑（如超臨界 CO₂、水）。' },
  { number: 6, titleZh: '提升能源效率', titleEn: 'Design for Energy Efficiency', category: 'energy', summary: '盡可能於常溫常壓下進行反應，降低加熱與加壓耗能。' },
  { number: 7, titleZh: '使用可再生原料', titleEn: 'Use of Renewable Feedstocks', category: 'lifecycle', summary: '在技術與經濟可行下，優先採用生質等可再生資源。' },
  { number: 8, titleZh: '減少衍生化步驟', titleEn: 'Reduction of Derivatives', category: 'waste', summary: '省略非必要的保護基與中間改質步驟，減少試劑消耗與廢料。' },
  { number: 9, titleZh: '善用催化劑', titleEn: 'Catalysis', category: 'energy', summary: '高選擇性催化劑可提高產率、降低活化能與能耗。' },
  { number: 10, titleZh: '設計可降解產品', titleEn: 'Design for Degradation', category: 'lifecycle', summary: '產品在使用壽命結束後能分解為無害物質，不長期殘留。' },
  { number: 11, titleZh: '即時分析防污染', titleEn: 'Real-Time Analysis', category: 'lifecycle', summary: '建立製程中即時監測方法，在危害物質形成前即予控制。' },
  { number: 12, titleZh: '本質安全防事故', titleEn: 'Inherently Safer Chemistry', category: 'safety', summary: '挑選低風險物質，降低外洩、火災與爆炸等工安意外機率。' }
]

/** Atom economy (%) = (desired product molar mass / sum of reactant molar masses) * 100 */
export function calcAtomEconomy(desiredProductMass: number, totalReactantsMass: number): number {
  if (totalReactantsMass <= 0) return 0
  return (desiredProductMass / totalReactantsMass) * 100
}

/** Kinetic conversion comparison data for hydrogenation in scCO2 vs CH2Cl2 (time in h, conversion %) */
export const SCCO2_KINETICS_DATA: Array<{ timeH: number; scCO2: number; ch2cl2: number }> = [
  { timeH: 0, scCO2: 0, ch2cl2: 0 },
  { timeH: 0.25, scCO2: 40, ch2cl2: 14 },
  { timeH: 0.5, scCO2: 72, ch2cl2: 24 },
  { timeH: 0.75, scCO2: 91, ch2cl2: 31 },
  { timeH: 1.0, scCO2: 99, ch2cl2: 37 },
  { timeH: 2.0, scCO2: 100, ch2cl2: 49 },
  { timeH: 4.0, scCO2: 100, ch2cl2: 64 },
  { timeH: 6.0, scCO2: 100, ch2cl2: 73 },
  { timeH: 8.0, scCO2: 100, ch2cl2: 79 },
  { timeH: 10.0, scCO2: 100, ch2cl2: 83 },
  { timeH: 24.0, scCO2: 100, ch2cl2: 98 }
]
