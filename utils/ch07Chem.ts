// Pure TypeScript chemistry models, data tables, and helpers for Chapter 7: Periodic Properties of the Elements

export const SPEED_OF_LIGHT_M_S = 2.99792458e8
export const AVOGADRO_NUMBER = 6.02214076e23

// ============================================================================
// 1. Development of the Periodic Table (Mendeleev & Moseley)
// ============================================================================

export interface DiscoveryEra {
  id: string
  labelZh: string
  periodRange: string
  count: number
  highlightElements: string[]
  summaryZh: string
  colorClass: string
}

export const DISCOVERY_ERAS: DiscoveryEra[] = [
  {
    id: 'ancient',
    labelZh: '古代已知',
    periodRange: '西元前',
    count: 9,
    highlightElements: ['C', 'S', 'Fe', 'Cu', 'Ag', 'Sn', 'Au', 'Hg', 'Pb'],
    summaryZh: '銅、銀、金等低活性金屬能以元素態直接存在於自然界中，因此數千年前即被人類發現與冶煉。',
    colorClass: 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-700'
  },
  {
    id: 'middle-ages',
    labelZh: '中世紀至 1700 年',
    periodRange: '1200–1700',
    count: 6,
    highlightElements: ['P', 'As', 'Sb', 'Bi', 'Zn', 'Pt'],
    summaryZh: '煉金術與早期冶金技術發展，逐步分離出磷、砷、銻、鉍、鋅與鉑。',
    colorClass: 'bg-orange-100 text-orange-900 border-orange-300 dark:bg-orange-950/60 dark:text-orange-200 dark:border-orange-700'
  },
  {
    id: 'early-modern',
    labelZh: '化學革命與電化學時期',
    periodRange: '1735–1843',
    count: 42,
    highlightElements: ['H', 'O', 'N', 'Na', 'K', 'Ca', 'Mg', 'Al', 'Si', 'Cl', 'Br', 'I'],
    summaryZh: '定量化學與電解技術崛起，科學家得以從化合物中分離活潑金屬與氣體，已知元素數量倍增。',
    colorClass: 'bg-teal-100 text-teal-900 border-teal-300 dark:bg-teal-950/60 dark:text-teal-200 dark:border-teal-700'
  },
  {
    id: 'spectroscopy',
    labelZh: '光譜分析與週期律時期',
    periodRange: '1843–1886',
    count: 18,
    highlightElements: ['Rb', 'Cs', 'Ga', 'Sc', 'Ge', 'F', 'He'],
    summaryZh: '原子光譜法與門得列夫週期表引導下，鎵（類鋁）與鍺（類矽）等「空位元素」相繼被發現。',
    colorClass: 'bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-700'
  },
  {
    id: 'noble-radioactive',
    labelZh: '低溫液化與放射性時期',
    periodRange: '1894–1918',
    count: 11,
    highlightElements: ['Ne', 'Ar', 'Kr', 'Xe', 'Rn', 'Ra', 'Po'],
    summaryZh: '低溫冷凍液化空氣技術讓雷姆賽發現氖、氬、氪、氙等鈍氣；同時開啟放射性元素探索。',
    colorClass: 'bg-sky-100 text-sky-900 border-sky-300 dark:bg-sky-950/60 dark:text-sky-200 dark:border-sky-700'
  },
  {
    id: 'nuclear-era',
    labelZh: '核反應與人工合成時期',
    periodRange: '1923–現代',
    count: 32,
    highlightElements: ['Tc', 'Re', 'Fr', 'At', 'Pu', 'Og'],
    summaryZh: '粒子加速器與核反應補齊了自然界極罕見或不存在的放射性元素（如 1937 年確認的「類錳」鎝 Tc）。',
    colorClass: 'bg-indigo-100 text-indigo-900 border-indigo-300 dark:bg-indigo-950/60 dark:text-indigo-200 dark:border-indigo-700'
  }
]

export interface MendeleevPredictionRow {
  propertyZh: string
  predicted1871: string
  observedGe1886: string
}

export const MENDELEEV_EKA_SILICON: MendeleevPredictionRow[] = [
  { propertyZh: '原子量（Atomic Weight）', predicted1871: '72', observedGe1886: '72.59' },
  { propertyZh: '密度（g/cm³）', predicted1871: '5.5', observedGe1886: '5.35' },
  { propertyZh: '比熱（J/g·K）', predicted1871: '0.305', observedGe1886: '0.309' },
  { propertyZh: '熔點（°C）', predicted1871: '高', observedGe1886: '947' },
  { propertyZh: '外觀顏色', predicted1871: '深灰色', observedGe1886: '灰白色' },
  { propertyZh: '氧化物化學式', predicted1871: 'XO₂', observedGe1886: 'GeO₂' },
  { propertyZh: '氧化物密度（g/cm³）', predicted1871: '4.7', observedGe1886: '4.70' },
  { propertyZh: '氯化物化學式', predicted1871: 'XCl₄', observedGe1886: 'GeCl₄' },
  { propertyZh: '氯化物沸點（°C）', predicted1871: '略低於 100', observedGe1886: '84' }
]

export interface MoseleyDataPoint {
  symbol: string
  nameZh: string
  z: number
  wavelengthPm: number
}

export const MOSELEY_XRAY_DATA: MoseleyDataPoint[] = [
  { symbol: 'Ne', nameZh: '氖', z: 10, wavelengthPm: 1461 },
  { symbol: 'Ca', nameZh: '鈣', z: 20, wavelengthPm: 335.8 },
  { symbol: 'Zn', nameZh: '鋅', z: 30, wavelengthPm: 143.5 },
  { symbol: 'Zr', nameZh: '鋯', z: 40, wavelengthPm: 78.6 },
  { symbol: 'Sn', nameZh: '錫', z: 50, wavelengthPm: 49.1 }
]

export function moseleyFrequencyHz(wavelengthPm: number): number {
  const wavelengthM = wavelengthPm * 1e-12
  return SPEED_OF_LIGHT_M_S / wavelengthM
}

export interface MoseleyFit {
  slope: number // sqrt(Hz) per Z
  intercept: number
  rSquared: number
}

export function fitMoseleyLine(points: MoseleyDataPoint[] = MOSELEY_XRAY_DATA): MoseleyFit {
  const n = points.length
  const xs = points.map((p) => p.z)
  const ys = points.map((p) => Math.sqrt(moseleyFrequencyHz(p.wavelengthPm)))

  const meanX = xs.reduce((a, b) => a + b, 0) / n
  const meanY = ys.reduce((a, b) => a + b, 0) / n

  let num = 0
  let den = 0
  for (let i = 0; i < n; i++) {
    const dx = xs[i]! - meanX
    const dy = ys[i]! - meanY
    num += dx * dy
    den += dx * dx
  }
  const slope = num / den
  const intercept = meanY - slope * meanX

  let ssTot = 0
  let ssRes = 0
  for (let i = 0; i < n; i++) {
    const yPred = slope * xs[i]! + intercept
    ssTot += (ys[i]! - meanY) ** 2
    ssRes += (ys[i]! - yPred) ** 2
  }
  const rSquared = 1 - ssRes / ssTot
  return { slope, intercept, rSquared }
}

export function predictMoseleyWavelengthPm(z: number, fit: MoseleyFit = fitMoseleyLine()): number {
  const sqrtNu = fit.slope * z + fit.intercept
  const nu = sqrtNu * sqrtNu
  return (SPEED_OF_LIGHT_M_S / nu) * 1e12
}

export function predictAtomicNumberFromWavelengthPm(wavelengthPm: number, fit: MoseleyFit = fitMoseleyLine()): number {
  const sqrtNu = Math.sqrt(moseleyFrequencyHz(wavelengthPm))
  return (sqrtNu - fit.intercept) / fit.slope
}

// ============================================================================
// 2. Effective Nuclear Charge (Z_eff) & Radial Penetration
// ============================================================================

export interface ZeffElement {
  z: number
  symbol: string
  nameZh: string
  period: 2 | 3
  group: number
  config: string
  coreElectrons: number
  sameShellElectrons: number
  nMinus1Electrons: number
  deeperElectrons: number
  advancedZeff: number
}

export const PERIOD_2_3_ZEFF_DATA: ZeffElement[] = [
  { z: 3, symbol: 'Li', nameZh: '鋰', period: 2, group: 1, config: '1s² 2s¹', coreElectrons: 2, sameShellElectrons: 1, nMinus1Electrons: 2, deeperElectrons: 0, advancedZeff: 1.28 },
  { z: 4, symbol: 'Be', nameZh: '鈹', period: 2, group: 2, config: '1s² 2s²', coreElectrons: 2, sameShellElectrons: 2, nMinus1Electrons: 2, deeperElectrons: 0, advancedZeff: 1.91 },
  { z: 5, symbol: 'B', nameZh: '硼', period: 2, group: 13, config: '1s² 2s² 2p¹', coreElectrons: 2, sameShellElectrons: 3, nMinus1Electrons: 2, deeperElectrons: 0, advancedZeff: 2.42 },
  { z: 6, symbol: 'C', nameZh: '碳', period: 2, group: 14, config: '1s² 2s² 2p²', coreElectrons: 2, sameShellElectrons: 4, nMinus1Electrons: 2, deeperElectrons: 0, advancedZeff: 3.14 },
  { z: 7, symbol: 'N', nameZh: '氮', period: 2, group: 15, config: '1s² 2s² 2p³', coreElectrons: 2, sameShellElectrons: 5, nMinus1Electrons: 2, deeperElectrons: 0, advancedZeff: 3.83 },
  { z: 8, symbol: 'O', nameZh: '氧', period: 2, group: 16, config: '1s² 2s² 2p⁴', coreElectrons: 2, sameShellElectrons: 6, nMinus1Electrons: 2, deeperElectrons: 0, advancedZeff: 4.45 },
  { z: 9, symbol: 'F', nameZh: '氟', period: 2, group: 17, config: '1s² 2s² 2p⁵', coreElectrons: 2, sameShellElectrons: 7, nMinus1Electrons: 2, deeperElectrons: 0, advancedZeff: 5.10 },
  { z: 10, symbol: 'Ne', nameZh: '氖', period: 2, group: 18, config: '1s² 2s² 2p⁶', coreElectrons: 2, sameShellElectrons: 8, nMinus1Electrons: 2, deeperElectrons: 0, advancedZeff: 5.76 },
  { z: 11, symbol: 'Na', nameZh: '鈉', period: 3, group: 1, config: '[Ne] 3s¹', coreElectrons: 10, sameShellElectrons: 1, nMinus1Electrons: 8, deeperElectrons: 2, advancedZeff: 2.51 },
  { z: 12, symbol: 'Mg', nameZh: '鎂', period: 3, group: 2, config: '[Ne] 3s²', coreElectrons: 10, sameShellElectrons: 2, nMinus1Electrons: 8, deeperElectrons: 2, advancedZeff: 3.31 },
  { z: 13, symbol: 'Al', nameZh: '鋁', period: 3, group: 13, config: '[Ne] 3s² 3p¹', coreElectrons: 10, sameShellElectrons: 3, nMinus1Electrons: 8, deeperElectrons: 2, advancedZeff: 4.07 },
  { z: 14, symbol: 'Si', nameZh: '矽', period: 3, group: 14, config: '[Ne] 3s² 3p²', coreElectrons: 10, sameShellElectrons: 4, nMinus1Electrons: 8, deeperElectrons: 2, advancedZeff: 4.29 },
  { z: 15, symbol: 'P', nameZh: '磷', period: 3, group: 15, config: '[Ne] 3s² 3p³', coreElectrons: 10, sameShellElectrons: 5, nMinus1Electrons: 8, deeperElectrons: 2, advancedZeff: 4.89 },
  { z: 16, symbol: 'S', nameZh: '硫', period: 3, group: 16, config: '[Ne] 3s² 3p⁴', coreElectrons: 10, sameShellElectrons: 6, nMinus1Electrons: 8, deeperElectrons: 2, advancedZeff: 5.48 },
  { z: 17, symbol: 'Cl', nameZh: '氯', period: 3, group: 17, config: '[Ne] 3s² 3p⁵', coreElectrons: 10, sameShellElectrons: 7, nMinus1Electrons: 8, deeperElectrons: 2, advancedZeff: 6.12 },
  { z: 18, symbol: 'Ar', nameZh: '氬', period: 3, group: 18, config: '[Ne] 3s² 3p⁶', coreElectrons: 10, sameShellElectrons: 8, nMinus1Electrons: 8, deeperElectrons: 2, advancedZeff: 6.76 }
]

export function calcSimpleZeff(z: number, coreElectrons: number): number {
  return z - coreElectrons
}

export function calcSlaterZeff(
  z: number,
  sameShellElectrons: number,
  nMinus1Electrons: number,
  deeperElectrons: number
): { screening: number; zeff: number } {
  const screening = Number(
    (0.35 * Math.max(0, sameShellElectrons - 1) + 0.85 * nMinus1Electrons + 1.0 * deeperElectrons).toFixed(2)
  )
  const zeff = Number((z - screening).toFixed(2))
  return { screening, zeff }
}

export interface RadialProbPoint {
  rPm: number
  p1s: number
  p2s: number
  p2p: number
}

// Hydrogenic radial probability density 4πr²|R_nl(r)|² scaled for visual comparison (a0 = 52.9 pm)
export function generateRadialProbabilityCurves(maxRPm = 800, steps = 80): RadialProbPoint[] {
  const a0 = 52.9177
  const points: RadialProbPoint[] = []
  for (let i = 0; i <= steps; i++) {
    const rPm = (maxRPm * i) / steps
    const rho = rPm / a0
    const p1s = 4 * rho * rho * Math.exp(-2 * rho)
    const p2s = (1 / 8) * rho * rho * (2 - rho) * (2 - rho) * Math.exp(-rho)
    const p2p = (1 / 24) * Math.pow(rho, 4) * Math.exp(-rho)
    points.push({
      rPm,
      p1s,
      p2s,
      p2p
    })
  }
  return points
}

// ============================================================================
// 3. Atomic Radii & Bond Length Estimation
// ============================================================================

export interface AtomicRadiusEntry {
  z: number
  symbol: string
  nameZh: string
  period: number
  group: number
  radiusPm: number
  block: 's' | 'p' | 'd'
}

export const ATOMIC_RADII_DATA: AtomicRadiusEntry[] = [
  // Period 1
  { z: 1, symbol: 'H', nameZh: '氫', period: 1, group: 1, radiusPm: 31, block: 's' },
  { z: 2, symbol: 'He', nameZh: '氦', period: 1, group: 18, radiusPm: 28, block: 'p' },
  // Period 2
  { z: 3, symbol: 'Li', nameZh: '鋰', period: 2, group: 1, radiusPm: 128, block: 's' },
  { z: 4, symbol: 'Be', nameZh: '鈹', period: 2, group: 2, radiusPm: 96, block: 's' },
  { z: 5, symbol: 'B', nameZh: '硼', period: 2, group: 13, radiusPm: 84, block: 'p' },
  { z: 6, symbol: 'C', nameZh: '碳', period: 2, group: 14, radiusPm: 76, block: 'p' },
  { z: 7, symbol: 'N', nameZh: '氮', period: 2, group: 15, radiusPm: 71, block: 'p' },
  { z: 8, symbol: 'O', nameZh: '氧', period: 2, group: 16, radiusPm: 66, block: 'p' },
  { z: 9, symbol: 'F', nameZh: '氟', period: 2, group: 17, radiusPm: 57, block: 'p' },
  { z: 10, symbol: 'Ne', nameZh: '氖', period: 2, group: 18, radiusPm: 58, block: 'p' },
  // Period 3
  { z: 11, symbol: 'Na', nameZh: '鈉', period: 3, group: 1, radiusPm: 166, block: 's' },
  { z: 12, symbol: 'Mg', nameZh: '鎂', period: 3, group: 2, radiusPm: 141, block: 's' },
  { z: 13, symbol: 'Al', nameZh: '鋁', period: 3, group: 13, radiusPm: 121, block: 'p' },
  { z: 14, symbol: 'Si', nameZh: '矽', period: 3, group: 14, radiusPm: 111, block: 'p' },
  { z: 15, symbol: 'P', nameZh: '磷', period: 3, group: 15, radiusPm: 107, block: 'p' },
  { z: 16, symbol: 'S', nameZh: '硫', period: 3, group: 16, radiusPm: 105, block: 'p' },
  { z: 17, symbol: 'Cl', nameZh: '氯', period: 3, group: 17, radiusPm: 102, block: 'p' },
  { z: 18, symbol: 'Ar', nameZh: '氬', period: 3, group: 18, radiusPm: 106, block: 'p' },
  // Period 4 (main group + representative d-block)
  { z: 19, symbol: 'K', nameZh: '鉀', period: 4, group: 1, radiusPm: 203, block: 's' },
  { z: 20, symbol: 'Ca', nameZh: '鈣', period: 4, group: 2, radiusPm: 176, block: 's' },
  { z: 26, symbol: 'Fe', nameZh: '鐵', period: 4, group: 8, radiusPm: 132, block: 'd' },
  { z: 29, symbol: 'Cu', nameZh: '銅', period: 4, group: 11, radiusPm: 132, block: 'd' },
  { z: 30, symbol: 'Zn', nameZh: '鋅', period: 4, group: 12, radiusPm: 122, block: 'd' },
  { z: 31, symbol: 'Ga', nameZh: '鎵', period: 4, group: 13, radiusPm: 122, block: 'p' },
  { z: 32, symbol: 'Ge', nameZh: '鍺', period: 4, group: 14, radiusPm: 120, block: 'p' },
  { z: 33, symbol: 'As', nameZh: '砷', period: 4, group: 15, radiusPm: 119, block: 'p' },
  { z: 34, symbol: 'Se', nameZh: '硒', period: 4, group: 16, radiusPm: 120, block: 'p' },
  { z: 35, symbol: 'Br', nameZh: '溴', period: 4, group: 17, radiusPm: 120, block: 'p' },
  { z: 36, symbol: 'Kr', nameZh: '氪', period: 4, group: 18, radiusPm: 116, block: 'p' },
  // Period 5 (main group)
  { z: 37, symbol: 'Rb', nameZh: '銣', period: 5, group: 1, radiusPm: 220, block: 's' },
  { z: 38, symbol: 'Sr', nameZh: '鍶', period: 5, group: 2, radiusPm: 195, block: 's' },
  { z: 49, symbol: 'In', nameZh: '銦', period: 5, group: 13, radiusPm: 142, block: 'p' },
  { z: 50, symbol: 'Sn', nameZh: '錫', period: 5, group: 14, radiusPm: 139, block: 'p' },
  { z: 51, symbol: 'Sb', nameZh: '銻', period: 5, group: 15, radiusPm: 139, block: 'p' },
  { z: 52, symbol: 'Te', nameZh: '碲', period: 5, group: 16, radiusPm: 138, block: 'p' },
  { z: 53, symbol: 'I', nameZh: '碘', period: 5, group: 17, radiusPm: 139, block: 'p' },
  { z: 54, symbol: 'Xe', nameZh: '氙', period: 5, group: 18, radiusPm: 140, block: 'p' }
]

export function getAtomicRadiusPm(symbol: string): number {
  const found = ATOMIC_RADII_DATA.find((e) => e.symbol === symbol)
  if (!found) {
    throw new Error(`Unknown atomic radius for symbol: ${symbol}`)
  }
  return found.radiusPm
}

export function estimateBondLengthPm(symbolA: string, symbolB: string): number {
  return getAtomicRadiusPm(symbolA) + getAtomicRadiusPm(symbolB)
}

export interface BondLengthPreset {
  id: string
  moleculeZh: string
  formula: string
  bondLabel: string
  atomA: string
  atomB: string
  experimentalPm: number
  noteZh: string
}

export const BOND_LENGTH_PRESETS: BondLengthPreset[] = [
  {
    id: 'ch3sh-cs',
    moleculeZh: '甲硫醇（天然氣加臭劑）',
    formula: 'CH₃SH',
    bondLabel: 'C—S 鍵',
    atomA: 'C',
    atomB: 'S',
    experimentalPm: 182,
    noteZh: '估算值 181 pm 與實驗值 182 pm 極為接近。'
  },
  {
    id: 'ch3sh-ch',
    moleculeZh: '甲硫醇（天然氣加臭劑）',
    formula: 'CH₃SH',
    bondLabel: 'C—H 鍵',
    atomA: 'C',
    atomB: 'H',
    experimentalPm: 110,
    noteZh: '含氫化學鍵的估算誤差通常略大於較大原子之間的鍵。'
  },
  {
    id: 'ccl4',
    moleculeZh: '四氯化碳',
    formula: 'CCl₄',
    bondLabel: 'C—Cl 鍵',
    atomA: 'C',
    atomB: 'Cl',
    experimentalPm: 177,
    noteZh: '碳（76 pm）與氯（102 pm）相加得 178 pm，與實驗值僅差 1 pm。'
  },
  {
    id: 'pcl3',
    moleculeZh: '三氯化磷',
    formula: 'PCl₃',
    bondLabel: 'P—Cl 鍵',
    atomA: 'P',
    atomB: 'Cl',
    experimentalPm: 204,
    noteZh: '磷（107 pm）與氯（102 pm）相加得 209 pm。'
  },
  {
    id: 'pbr3',
    moleculeZh: '三溴化磷',
    formula: 'PBr₃',
    bondLabel: 'P—Br 鍵',
    atomA: 'P',
    atomB: 'Br',
    experimentalPm: 222,
    noteZh: '估算鍵長 227 pm，長於 AsCl₃ 中的 As—Cl 鍵（估算 221 pm）。'
  }
]

// ============================================================================
// 4. Ionic Radii & Isoelectronic Series
// ============================================================================

export interface IonSizePair {
  symbol: string
  nameZh: string
  group: number
  period: number
  atomRadiusPm: number
  ionFormula: string
  ionRadiusPm: number
  ionType: 'cation' | 'anion'
}

export const ION_SIZE_PAIRS: IonSizePair[] = [
  // Group 1
  { symbol: 'Li', nameZh: '鋰', group: 1, period: 2, atomRadiusPm: 128, ionFormula: 'Li⁺', ionRadiusPm: 90, ionType: 'cation' },
  { symbol: 'Na', nameZh: '鈉', group: 1, period: 3, atomRadiusPm: 166, ionFormula: 'Na⁺', ionRadiusPm: 116, ionType: 'cation' },
  { symbol: 'K', nameZh: '鉀', group: 1, period: 4, atomRadiusPm: 203, ionFormula: 'K⁺', ionRadiusPm: 152, ionType: 'cation' },
  { symbol: 'Rb', nameZh: '銣', group: 1, period: 5, atomRadiusPm: 220, ionFormula: 'Rb⁺', ionRadiusPm: 166, ionType: 'cation' },
  // Group 2
  { symbol: 'Be', nameZh: '鈹', group: 2, period: 2, atomRadiusPm: 96, ionFormula: 'Be²⁺', ionRadiusPm: 59, ionType: 'cation' },
  { symbol: 'Mg', nameZh: '鎂', group: 2, period: 3, atomRadiusPm: 141, ionFormula: 'Mg²⁺', ionRadiusPm: 86, ionType: 'cation' },
  { symbol: 'Ca', nameZh: '鈣', group: 2, period: 4, atomRadiusPm: 176, ionFormula: 'Ca²⁺', ionRadiusPm: 114, ionType: 'cation' },
  { symbol: 'Sr', nameZh: '鍶', group: 2, period: 5, atomRadiusPm: 195, ionFormula: 'Sr²⁺', ionRadiusPm: 132, ionType: 'cation' },
  // Group 13
  { symbol: 'B', nameZh: '硼', group: 13, period: 2, atomRadiusPm: 84, ionFormula: 'B³⁺', ionRadiusPm: 41, ionType: 'cation' },
  { symbol: 'Al', nameZh: '鋁', group: 13, period: 3, atomRadiusPm: 121, ionFormula: 'Al³⁺', ionRadiusPm: 68, ionType: 'cation' },
  { symbol: 'Ga', nameZh: '鎵', group: 13, period: 4, atomRadiusPm: 122, ionFormula: 'Ga³⁺', ionRadiusPm: 76, ionType: 'cation' },
  { symbol: 'In', nameZh: '銦', group: 13, period: 5, atomRadiusPm: 142, ionFormula: 'In³⁺', ionRadiusPm: 94, ionType: 'cation' },
  // Group 16
  { symbol: 'O', nameZh: '氧', group: 16, period: 2, atomRadiusPm: 66, ionFormula: 'O²⁻', ionRadiusPm: 126, ionType: 'anion' },
  { symbol: 'S', nameZh: '硫', group: 16, period: 3, atomRadiusPm: 105, ionFormula: 'S²⁻', ionRadiusPm: 170, ionType: 'anion' },
  { symbol: 'Se', nameZh: '硒', group: 16, period: 4, atomRadiusPm: 120, ionFormula: 'Se²⁻', ionRadiusPm: 184, ionType: 'anion' },
  { symbol: 'Te', nameZh: '碲', group: 16, period: 5, atomRadiusPm: 138, ionFormula: 'Te²⁻', ionRadiusPm: 207, ionType: 'anion' },
  // Group 17
  { symbol: 'F', nameZh: '氟', group: 17, period: 2, atomRadiusPm: 57, ionFormula: 'F⁻', ionRadiusPm: 119, ionType: 'anion' },
  { symbol: 'Cl', nameZh: '氯', group: 17, period: 3, atomRadiusPm: 102, ionFormula: 'Cl⁻', ionRadiusPm: 167, ionType: 'anion' },
  { symbol: 'Br', nameZh: '溴', group: 17, period: 4, atomRadiusPm: 120, ionFormula: 'Br⁻', ionRadiusPm: 182, ionType: 'anion' },
  { symbol: 'I', nameZh: '碘', group: 17, period: 5, atomRadiusPm: 139, ionFormula: 'I⁻', ionRadiusPm: 206, ionType: 'anion' }
]

export interface IsoelectronicIon {
  formula: string
  protons: number
  electrons: number
  radiusPm: number
  config: string
}

export const ISOELECTRONIC_SERIES_10: IsoelectronicIon[] = [
  { formula: 'O²⁻', protons: 8, electrons: 10, radiusPm: 126, config: '1s² 2s² 2p⁶' },
  { formula: 'F⁻', protons: 9, electrons: 10, radiusPm: 119, config: '1s² 2s² 2p⁶' },
  { formula: 'Na⁺', protons: 11, electrons: 10, radiusPm: 116, config: '1s² 2s² 2p⁶' },
  { formula: 'Mg²⁺', protons: 12, electrons: 10, radiusPm: 86, config: '1s² 2s² 2p⁶' },
  { formula: 'Al³⁺', protons: 13, electrons: 10, radiusPm: 68, config: '1s² 2s² 2p⁶' }
]

export const ISOELECTRONIC_SERIES_18: IsoelectronicIon[] = [
  { formula: 'S²⁻', protons: 16, electrons: 18, radiusPm: 170, config: '[Ne] 3s² 3p⁶' },
  { formula: 'Cl⁻', protons: 17, electrons: 18, radiusPm: 167, config: '[Ne] 3s² 3p⁶' },
  { formula: 'K⁺', protons: 19, electrons: 18, radiusPm: 152, config: '[Ne] 3s² 3p⁶' },
  { formula: 'Ca²⁺', protons: 20, electrons: 18, radiusPm: 114, config: '[Ne] 3s² 3p⁶' }
]

export function sortIsoelectronicDescending(series: IsoelectronicIon[]): IsoelectronicIon[] {
  return [...series].sort((a, b) => a.protons - b.protons)
}

// ============================================================================
// 5. Ionization Energy & Ion Electron Configurations
// ============================================================================

export interface FirstIEPoint {
  z: number
  symbol: string
  nameZh: string
  period: number
  group: number
  i1KjMol: number
  anomalyNoteZh?: string
}

export const FIRST_IE_DATA: FirstIEPoint[] = [
  { z: 1, symbol: 'H', nameZh: '氫', period: 1, group: 1, i1KjMol: 1312 },
  { z: 2, symbol: 'He', nameZh: '氦', period: 1, group: 18, i1KjMol: 2372 },
  { z: 3, symbol: 'Li', nameZh: '鋰', period: 2, group: 1, i1KjMol: 520 },
  { z: 4, symbol: 'Be', nameZh: '鈹', period: 2, group: 2, i1KjMol: 899 },
  { z: 5, symbol: 'B', nameZh: '硼', period: 2, group: 13, i1KjMol: 801, anomalyNoteZh: 'B 的第 3 個價電子進入能量較高、穿透力較弱的 2p 軌域，因此 I₁ 略低於 Be。' },
  { z: 6, symbol: 'C', nameZh: '碳', period: 2, group: 14, i1KjMol: 1086 },
  { z: 7, symbol: 'N', nameZh: '氮', period: 2, group: 15, i1KjMol: 1402 },
  { z: 8, symbol: 'O', nameZh: '氧', period: 2, group: 16, i1KjMol: 1314, anomalyNoteZh: 'O 的 2p⁴ 組態必須在同一 2p 軌域中配對電子，電子間排斥力增加，使 I₁ 略低於半滿 2p³ 的 N。' },
  { z: 9, symbol: 'F', nameZh: '氟', period: 2, group: 17, i1KjMol: 1681 },
  { z: 10, symbol: 'Ne', nameZh: '氖', period: 2, group: 18, i1KjMol: 2081 },
  { z: 11, symbol: 'Na', nameZh: '鈉', period: 3, group: 1, i1KjMol: 496 },
  { z: 12, symbol: 'Mg', nameZh: '鎂', period: 3, group: 2, i1KjMol: 738 },
  { z: 13, symbol: 'Al', nameZh: '鋁', period: 3, group: 13, i1KjMol: 578, anomalyNoteZh: 'Al 的價電子進入能量較高的 3p 軌域，因此 I₁ 低於 Mg（與 Be → B 相同原理）。' },
  { z: 14, symbol: 'Si', nameZh: '矽', period: 3, group: 14, i1KjMol: 786 },
  { z: 15, symbol: 'P', nameZh: '磷', period: 3, group: 15, i1KjMol: 1012 },
  { z: 16, symbol: 'S', nameZh: '硫', period: 3, group: 16, i1KjMol: 1000, anomalyNoteZh: 'S 的 3p⁴ 軌域出現成對電子排斥，因此 I₁ 略低於半滿 3p³ 的 P（與 N → O 相同原理）。' },
  { z: 17, symbol: 'Cl', nameZh: '氯', period: 3, group: 17, i1KjMol: 1251 },
  { z: 18, symbol: 'Ar', nameZh: '氬', period: 3, group: 18, i1KjMol: 1521 },
  { z: 19, symbol: 'K', nameZh: '鉀', period: 4, group: 1, i1KjMol: 419 },
  { z: 20, symbol: 'Ca', nameZh: '鈣', period: 4, group: 2, i1KjMol: 590 },
  { z: 31, symbol: 'Ga', nameZh: '鎵', period: 4, group: 13, i1KjMol: 579 },
  { z: 32, symbol: 'Ge', nameZh: '鍺', period: 4, group: 14, i1KjMol: 762 },
  { z: 33, symbol: 'As', nameZh: '砷', period: 4, group: 15, i1KjMol: 947 },
  { z: 34, symbol: 'Se', nameZh: '硒', period: 4, group: 16, i1KjMol: 941 },
  { z: 35, symbol: 'Br', nameZh: '溴', period: 4, group: 17, i1KjMol: 1140 },
  { z: 36, symbol: 'Kr', nameZh: '氪', period: 4, group: 18, i1KjMol: 1351 }
]

export interface SuccessiveIERow {
  symbol: string
  nameZh: string
  valenceCount: number
  config: string
  valuesKjMol: number[]
}

export const SUCCESSIVE_IE_PERIOD3: SuccessiveIERow[] = [
  { symbol: 'Na', nameZh: '鈉', valenceCount: 1, config: '[Ne] 3s¹', valuesKjMol: [496, 4562] },
  { symbol: 'Mg', nameZh: '鎂', valenceCount: 2, config: '[Ne] 3s²', valuesKjMol: [738, 1451, 7733] },
  { symbol: 'Al', nameZh: '鋁', valenceCount: 3, config: '[Ne] 3s² 3p¹', valuesKjMol: [578, 1817, 2745, 11577] },
  { symbol: 'Si', nameZh: '矽', valenceCount: 4, config: '[Ne] 3s² 3p²', valuesKjMol: [786, 1577, 3232, 4356, 16091] },
  { symbol: 'P', nameZh: '磷', valenceCount: 5, config: '[Ne] 3s² 3p³', valuesKjMol: [1012, 1907, 2914, 4964, 6274, 21267] },
  { symbol: 'S', nameZh: '硫', valenceCount: 6, config: '[Ne] 3s² 3p⁴', valuesKjMol: [1000, 2252, 3357, 4556, 7004, 8496, 27107] },
  { symbol: 'Cl', nameZh: '氯', valenceCount: 7, config: '[Ne] 3s² 3p⁵', valuesKjMol: [1251, 2298, 3822, 5159, 6542, 9362, 11018] },
  { symbol: 'Ar', nameZh: '氬', valenceCount: 8, config: '[Ne] 3s² 3p⁶', valuesKjMol: [1521, 2666, 3931, 5771, 7238, 8781, 11995] }
]

export interface CoreJumpResult {
  fromStep: number
  toStep: number
  ratio: number
  beforeKjMol: number
  afterKjMol: number
}

export function findLargestIonizationJump(valuesKjMol: number[]): CoreJumpResult {
  let bestRatio = 0
  let bestIdx = 0
  for (let i = 0; i < valuesKjMol.length - 1; i++) {
    const ratio = valuesKjMol[i + 1]! / valuesKjMol[i]!
    if (ratio > bestRatio) {
      bestRatio = ratio
      bestIdx = i
    }
  }
  return {
    fromStep: bestIdx + 1,
    toStep: bestIdx + 2,
    ratio: Number(bestRatio.toFixed(2)),
    beforeKjMol: valuesKjMol[bestIdx]!,
    afterKjMol: valuesKjMol[bestIdx + 1]!
  }
}

export interface IonConfigExample {
  id: string
  ionFormula: string
  atomSymbol: string
  atomZ: number
  neutralConfig: string
  ionConfig: string
  isNobleGasConfig: boolean
  ruleZh: string
}

export const ION_CONFIG_EXAMPLES: IonConfigExample[] = [
  {
    id: 'ca2',
    ionFormula: 'Ca²⁺',
    atomSymbol: 'Ca',
    atomZ: 20,
    neutralConfig: '[Ar] 4s²',
    ionConfig: '[Ar]',
    isNobleGasConfig: true,
    ruleZh: '移除最大主量子數 n = 4 的兩顆 4s 電子，達到與 Ar 相同的鈍氣組態。'
  },
  {
    id: 'fe2',
    ionFormula: 'Fe²⁺',
    atomSymbol: 'Fe',
    atomZ: 26,
    neutralConfig: '[Ar] 4s² 3d⁶',
    ionConfig: '[Ar] 3d⁶',
    isNobleGasConfig: false,
    ruleZh: '過渡金屬形成陽離子時，必須先移除最大 n 層的 4s² 電子，而不是 3d 電子！'
  },
  {
    id: 'fe3',
    ionFormula: 'Fe³⁺',
    atomSymbol: 'Fe',
    atomZ: 26,
    neutralConfig: '[Ar] 4s² 3d⁶',
    ionConfig: '[Ar] 3d⁵',
    isNobleGasConfig: false,
    ruleZh: '先移除兩顆 4s 電子後，n = 4 層已空，第 3 顆電子再由 3d 移除，得到穩定的半滿 3d⁵。'
  },
  {
    id: 'co3',
    ionFormula: 'Co³⁺',
    atomSymbol: 'Co',
    atomZ: 27,
    neutralConfig: '[Ar] 4s² 3d⁷',
    ionConfig: '[Ar] 3d⁶',
    isNobleGasConfig: false,
    ruleZh: '先移除 4s² 的兩顆電子，再從 3d⁷ 移除一顆，最終為 [Ar] 3d⁶。'
  },
  {
    id: 'sn2',
    ionFormula: 'Sn²⁺',
    atomSymbol: 'Sn',
    atomZ: 50,
    neutralConfig: '[Kr] 5s² 4d¹⁰ 5p²',
    ionConfig: '[Kr] 5s² 4d¹⁰',
    isNobleGasConfig: false,
    ruleZh: '同一主量子數 n = 5 有多個副殼層時，先移除角動量量子數 l 較高的 5p²，保留 5s²。'
  },
  {
    id: 's2m',
    ionFormula: 'S²⁻',
    atomSymbol: 'S',
    atomZ: 16,
    neutralConfig: '[Ne] 3s² 3p⁴',
    ionConfig: '[Ne] 3s² 3p⁶ = [Ar]',
    isNobleGasConfig: true,
    ruleZh: '形成陰離子時，電子填入最低 n 層的空位或半滿軌域（3p），達成鈍氣組態。'
  }
]

// ============================================================================
// 6. Electron Affinity (EA)
// ============================================================================

export interface ElectronAffinityEntry {
  symbol: string
  nameZh: string
  period: number
  group: number
  eaKjMol: number | null // null represents > 0 (endothermic / unstable anion)
  displayValue: string
  reasonZh: string
}

export const ELECTRON_AFFINITY_DATA: ElectronAffinityEntry[] = [
  { symbol: 'H', nameZh: '氫', period: 1, group: 1, eaKjMol: -73, displayValue: '−73', reasonZh: '獲得 1 顆電子填滿 1s²（同 He 組態），釋放 73 kJ/mol。' },
  { symbol: 'He', nameZh: '氦', period: 1, group: 18, eaKjMol: null, displayValue: '> 0', reasonZh: '1s² 已全滿，新增電子被迫進入能量更高的 2s 軌域，陰離子不穩定。' },
  { symbol: 'Li', nameZh: '鋰', period: 2, group: 1, eaKjMol: -60, displayValue: '−60', reasonZh: '新增電子填滿 2s² 副殼層，略為放熱。' },
  { symbol: 'Be', nameZh: '鈹', period: 2, group: 2, eaKjMol: null, displayValue: '> 0', reasonZh: '2s² 已全滿，新增電子需進入能量較高的空 2p 軌域，能量不利。' },
  { symbol: 'B', nameZh: '硼', period: 2, group: 13, eaKjMol: -27, displayValue: '−27', reasonZh: '電子進入空的 2p 軌域，僅小幅放熱。' },
  { symbol: 'C', nameZh: '碳', period: 2, group: 14, eaKjMol: -122, displayValue: '−122', reasonZh: '獲得 1 顆電子形成穩定的半滿 2p³ 組態，放熱明顯大於 B 與 N。' },
  { symbol: 'N', nameZh: '氮', period: 2, group: 15, eaKjMol: null, displayValue: '> 0', reasonZh: '原本已是半滿 2p³，新增電子必須配對並承受強烈電子排斥力，故 EA > 0。' },
  { symbol: 'O', nameZh: '氧', period: 2, group: 16, eaKjMol: -141, displayValue: '−141', reasonZh: '高有效核電荷吸引電子，但緊密 2p 軌域的排斥力使放熱少於 S。' },
  { symbol: 'F', nameZh: '氟', period: 2, group: 17, eaKjMol: -328, displayValue: '−328', reasonZh: '僅差 1 顆電子即達鈍氣組態，大幅放熱；但因 2p 體積極小、排斥力較大，略遜於 Cl。' },
  { symbol: 'Ne', nameZh: '氖', period: 2, group: 18, eaKjMol: null, displayValue: '> 0', reasonZh: '2p⁶ 全滿，新增電子被迫進入 3s 高能層，無法形成穩定陰離子。' },
  { symbol: 'Na', nameZh: '鈉', period: 3, group: 1, eaKjMol: -53, displayValue: '−53', reasonZh: '填滿 3s²，放熱程度與 Li 相近。' },
  { symbol: 'Mg', nameZh: '鎂', period: 3, group: 2, eaKjMol: null, displayValue: '> 0', reasonZh: '3s² 全滿，新增電子被迫進入能量更高的 3p 軌域，EA > 0。' },
  { symbol: 'Al', nameZh: '鋁', period: 3, group: 13, eaKjMol: -43, displayValue: '−43', reasonZh: '電子進入空 3p 軌域，小幅放熱。' },
  { symbol: 'Si', nameZh: '矽', period: 3, group: 14, eaKjMol: -134, displayValue: '−134', reasonZh: '得電子形成半滿 3p³，顯著放熱。' },
  { symbol: 'P', nameZh: '磷', period: 3, group: 15, eaKjMol: -72, displayValue: '−72', reasonZh: '原為半滿 3p³，電子配對排斥使放熱遠小於 Si 與 S。' },
  { symbol: 'S', nameZh: '硫', period: 3, group: 16, eaKjMol: -200, displayValue: '−200', reasonZh: '3p 軌域空間較 2p 寬鬆、電子排斥較小，因此比 O 更放熱。' },
  { symbol: 'Cl', nameZh: '氯', period: 3, group: 17, eaKjMol: -349, displayValue: '−349', reasonZh: '所有元素中電子親和力最負（最放熱），3p 空間適中且核引力強。' },
  { symbol: 'Ar', nameZh: '氬', period: 3, group: 18, eaKjMol: null, displayValue: '> 0', reasonZh: '3p⁶ 全滿，新增電子需進入 4s 軌域，Ar⁻ 不穩定。' },
  { symbol: 'K', nameZh: '鉀', period: 4, group: 1, eaKjMol: -48, displayValue: '−48', reasonZh: '填滿 4s²，放熱略小於 Na。' },
  { symbol: 'Ca', nameZh: '鈣', period: 4, group: 2, eaKjMol: -2, displayValue: '−2', reasonZh: '幾乎不放熱。' },
  { symbol: 'Br', nameZh: '溴', period: 4, group: 17, eaKjMol: -325, displayValue: '−325', reasonZh: '鹵素高電子親和力，容易形成 Br⁻。' },
  { symbol: 'Kr', nameZh: '氪', period: 4, group: 18, eaKjMol: null, displayValue: '> 0', reasonZh: '4p⁶ 全滿，不形成穩定陰離子。' },
  { symbol: 'I', nameZh: '碘', period: 5, group: 17, eaKjMol: -295, displayValue: '−295', reasonZh: '距離原子核較遠但 5p 排斥較弱，仍維持高度放熱。' },
  { symbol: 'Xe', nameZh: '氙', period: 5, group: 18, eaKjMol: null, displayValue: '> 0', reasonZh: '5p⁶ 全滿，不形成穩定陰離子。' }
]

export function classifyElectronAffinity(eaKjMol: number | null): 'exothermic-stable' | 'endothermic-unstable' {
  return eaKjMol !== null && eaKjMol < 0 ? 'exothermic-stable' : 'endothermic-unstable'
}

export function calcGasPhaseElectronTransferKjMol(i1DonorKjMol: number, eaAcceptorKjMol: number): number {
  return i1DonorKjMol + eaAcceptorKjMol
}

// ============================================================================
// 7. Metals, Nonmetals, Metalloids & Oxides
// ============================================================================

export interface OxideExperiment {
  id: string
  formula: string
  nameZh: string
  category: 'metal-basic' | 'nonmetal-acidic'
  stateAtRT: string
  waterSoluble: boolean
  waterEquation: string
  acidOrBaseEquation: string
  btbWaterColor: 'blue' | 'yellow' | 'unchanged'
  btbWaterHex: string
  explanationZh: string
}

export const OXIDE_EXPERIMENTS: OxideExperiment[] = [
  {
    id: 'na2o',
    formula: 'Na₂O',
    nameZh: '氧化鈉',
    category: 'metal-basic',
    stateAtRT: '離子固體',
    waterSoluble: true,
    waterEquation: 'Na₂O(s) + H₂O(l) → 2 NaOH(aq)',
    acidOrBaseEquation: 'O²⁻(aq) + H₂O(l) → 2 OH⁻(aq)',
    btbWaterColor: 'blue',
    btbWaterHex: '#2563eb',
    explanationZh: '金屬氧化物中的 O²⁻ 離子在水中奪取質子產生 OH⁻，使水溶液呈強鹼性（溴瑞香草酚藍呈深藍色）。'
  },
  {
    id: 'cao',
    formula: 'CaO',
    nameZh: '氧化鈣（生石灰）',
    category: 'metal-basic',
    stateAtRT: '高熔點離子固體',
    waterSoluble: true,
    waterEquation: 'CaO(s) + H₂O(l) → Ca(OH)₂(aq)',
    acidOrBaseEquation: 'CaO(s) + 2 HCl(aq) → CaCl₂(aq) + H₂O(l)',
    btbWaterColor: 'blue',
    btbWaterHex: '#2563eb',
    explanationZh: '氧化鈣溶於水生成氫氧化鈣（石灰水），屬於典型鹼性金屬氧化物。'
  },
  {
    id: 'nio',
    formula: 'NiO',
    nameZh: '氧化鎳',
    category: 'metal-basic',
    stateAtRT: '不溶性離子固體',
    waterSoluble: false,
    waterEquation: '不溶於純水（燒杯底部沉積綠色固體）',
    acidOrBaseEquation: 'NiO(s) + 2 HNO₃(aq) → Ni(NO₃)₂(aq) + H₂O(l)',
    btbWaterColor: 'unchanged',
    btbWaterHex: '#10b981',
    explanationZh: '即使不溶於水，金屬氧化物仍具鹼性：加入硝酸後會反應溶解，生成綠色 Ni(NO₃)₂ 鹽類與水。'
  },
  {
    id: 'co2',
    formula: 'CO₂',
    nameZh: '二氧化碳（乾冰）',
    category: 'nonmetal-acidic',
    stateAtRT: '分子氣體（乾冰為固態）',
    waterSoluble: true,
    waterEquation: 'CO₂(g) + H₂O(l) → H₂CO₃(aq)',
    acidOrBaseEquation: 'CO₂(g) + 2 NaOH(aq) → Na₂CO₃(aq) + H₂O(l)',
    btbWaterColor: 'yellow',
    btbWaterHex: '#eab308',
    explanationZh: '將乾冰投入含指示劑的微鹼性水中，生成碳酸（H₂CO₃）使溶液由藍轉黃；遇強鹼則中和生成鹽與水。'
  },
  {
    id: 'p4o10',
    formula: 'P₄O₁₀',
    nameZh: '十氧化四磷',
    category: 'nonmetal-acidic',
    stateAtRT: '分子固體',
    waterSoluble: true,
    waterEquation: 'P₄O₁₀(s) + 6 H₂O(l) → 4 H₃PO₄(aq)',
    acidOrBaseEquation: 'P₄O₁₀(s) + 12 NaOH(aq) → 4 Na₃PO₄(aq) + 6 H₂O(l)',
    btbWaterColor: 'yellow',
    btbWaterHex: '#eab308',
    explanationZh: '非金屬氧化物溶於水生成磷酸（H₃PO₄），讓指示劑迅速轉黃。'
  },
  {
    id: 'so2',
    formula: 'SO₂',
    nameZh: '二氧化硫',
    category: 'nonmetal-acidic',
    stateAtRT: '分子氣體',
    waterSoluble: true,
    waterEquation: 'SO₂(g) + H₂O(l) → H₂SO₃(aq)',
    acidOrBaseEquation: 'SO₂(g) + 2 NaOH(aq) → Na₂SO₃(aq) + H₂O(l)',
    btbWaterColor: 'yellow',
    btbWaterHex: '#eab308',
    explanationZh: '燃煤與石油含硫燃燒產生 SO₂，溶於雨水形成亞硫酸，是酸雨的主要成因之一。'
  }
]

// ============================================================================
// 8. Group 1 & Group 2 Metals
// ============================================================================

export interface GroupMetalEntry {
  symbol: string
  nameZh: string
  group: 1 | 2
  config: string
  meltingPointC: number
  densityGCm3: number
  radiusPm: number
  i1KjMol: number
  waterReactivityLevel: 0 | 1 | 2 | 3 | 4 | 5
  waterReactionZh: string
  waterEquation: string
  oxygenProductNameZh?: string
  oxygenEquation: string
  flameColorHex?: string
  flameColorZh?: string
}

export const ALKALI_METALS_DATA: GroupMetalEntry[] = [
  {
    symbol: 'Li',
    nameZh: '鋰',
    group: 1,
    config: '[He] 2s¹',
    meltingPointC: 181,
    densityGCm3: 0.53,
    radiusPm: 128,
    i1KjMol: 520,
    waterReactivityLevel: 3,
    waterReactionZh: '在水面快速嘶嘶冒泡，釋放氫氣與熱。',
    waterEquation: '2 Li(s) + 2 H₂O(l) → 2 LiOH(aq) + H₂(g)',
    oxygenProductNameZh: '氧化物（Li₂O，含 O²⁻）',
    oxygenEquation: '4 Li(s) + O₂(g) → 2 Li₂O(s)',
    flameColorHex: '#dc2626',
    flameColorZh: '深紅色（洋紅）'
  },
  {
    symbol: 'Na',
    nameZh: '鈉',
    group: 1,
    config: '[Ne] 3s¹',
    meltingPointC: 98,
    densityGCm3: 0.97,
    radiusPm: 166,
    i1KjMol: 496,
    waterReactivityLevel: 4,
    waterReactionZh: '劇烈放熱熔成銀球四處遊走，常引燃氫氣起火。',
    waterEquation: '2 Na(s) + 2 H₂O(l) → 2 NaOH(aq) + H₂(g)',
    oxygenProductNameZh: '過氧化物（Na₂O₂，含 O₂²⁻）',
    oxygenEquation: '2 Na(s) + O₂(g) → Na₂O₂(s)',
    flameColorHex: '#f59e0b',
    flameColorZh: '亮黃色（589 nm，鈉燈光源）'
  },
  {
    symbol: 'K',
    nameZh: '鉀',
    group: 1,
    config: '[Ar] 4s¹',
    meltingPointC: 63,
    densityGCm3: 0.86,
    radiusPm: 203,
    i1KjMol: 419,
    waterReactivityLevel: 5,
    waterReactionZh: '瞬間劇烈反應並伴隨淡紫色火焰與爆炸風險！',
    waterEquation: '2 K(s) + 2 H₂O(l) → 2 KOH(aq) + H₂(g)',
    oxygenProductNameZh: '超氧化物（KO₂，含 O₂⁻，用於消防呼吸器）',
    oxygenEquation: 'K(s) + O₂(g) → KO₂(s)',
    flameColorHex: '#a855f7',
    flameColorZh: '淡紫色（丁香紫）'
  },
  {
    symbol: 'Rb',
    nameZh: '銣',
    group: 1,
    config: '[Kr] 5s¹',
    meltingPointC: 39,
    densityGCm3: 1.53,
    radiusPm: 220,
    i1KjMol: 403,
    waterReactivityLevel: 5,
    waterReactionZh: '游離能更低，遇水立刻猛烈爆炸。',
    waterEquation: '2 Rb(s) + 2 H₂O(l) → 2 RbOH(aq) + H₂(g)',
    oxygenProductNameZh: '超氧化物（RbO₂）',
    oxygenEquation: 'Rb(s) + O₂(g) → RbO₂(s)',
    flameColorHex: '#c026d3',
    flameColorZh: '紅紫色'
  },
  {
    symbol: 'Cs',
    nameZh: '銫',
    group: 1,
    config: '[Xe] 6s¹',
    meltingPointC: 28,
    densityGCm3: 1.88,
    radiusPm: 244,
    i1KjMol: 376,
    waterReactivityLevel: 5,
    waterReactionZh: '第一游離能最低，室溫接近熔點，遇水瞬間爆裂。',
    waterEquation: '2 Cs(s) + 2 H₂O(l) → 2 CsOH(aq) + H₂(g)',
    oxygenProductNameZh: '超氧化物（CsO₂）',
    oxygenEquation: 'Cs(s) + O₂(g) → CsO₂(s)',
    flameColorHex: '#3b82f6',
    flameColorZh: '藍紫色'
  }
]

export const ALKALINE_EARTH_DATA: GroupMetalEntry[] = [
  {
    symbol: 'Be',
    nameZh: '鈹',
    group: 2,
    config: '[He] 2s²',
    meltingPointC: 1287,
    densityGCm3: 1.85,
    radiusPm: 96,
    i1KjMol: 899,
    waterReactivityLevel: 0,
    waterReactionZh: '即使加熱到紅熱，也不與液態水或水蒸氣反應。',
    waterEquation: 'Be(s) + H₂O → 無明顯反應',
    oxygenEquation: '2 Be(s) + O₂(g) → 2 BeO(s)'
  },
  {
    symbol: 'Mg',
    nameZh: '鎂',
    group: 2,
    config: '[Ne] 3s²',
    meltingPointC: 650,
    densityGCm3: 1.74,
    radiusPm: 141,
    i1KjMol: 738,
    waterReactivityLevel: 1,
    waterReactionZh: '與冷水反應極慢，但與高溫水蒸氣反應生成 MgO 與 H₂；表面緻密 MgO 保護膜讓鎂合金可用於輕量輪圈。',
    waterEquation: 'Mg(s) + H₂O(g) → MgO(s) + H₂(g)',
    oxygenEquation: '2 Mg(s) + O₂(g) → 2 MgO(s)（發出刺眼白光）'
  },
  {
    symbol: 'Ca',
    nameZh: '鈣',
    group: 2,
    config: '[Ar] 4s²',
    meltingPointC: 842,
    densityGCm3: 1.55,
    radiusPm: 176,
    i1KjMol: 590,
    waterReactivityLevel: 2,
    waterReactionZh: '室溫下即可穩定與冷水反應，產生大量 H₂ 氣泡與微溶的 Ca(OH)₂。',
    waterEquation: 'Ca(s) + 2 H₂O(l) → Ca(OH)₂(aq) + H₂(g)',
    oxygenEquation: '2 Ca(s) + O₂(g) → 2 CaO(s)',
    flameColorHex: '#ea580c',
    flameColorZh: '磚紅色'
  },
  {
    symbol: 'Sr',
    nameZh: '鍶',
    group: 2,
    config: '[Kr] 5s²',
    meltingPointC: 777,
    densityGCm3: 2.63,
    radiusPm: 195,
    i1KjMol: 549,
    waterReactivityLevel: 3,
    waterReactionZh: '比鈣更快與冷水反應釋放氫氣；鍶鹽是煙火亮紅色的主角。',
    waterEquation: 'Sr(s) + 2 H₂O(l) → Sr(OH)₂(aq) + H₂(g)',
    oxygenEquation: '2 Sr(s) + O₂(g) → 2 SrO(s)',
    flameColorHex: '#ef4444',
    flameColorZh: '亮紅色（煙火紅光）'
  },
  {
    symbol: 'Ba',
    nameZh: '鋇',
    group: 2,
    config: '[Xe] 6s²',
    meltingPointC: 727,
    densityGCm3: 3.51,
    radiusPm: 215,
    i1KjMol: 503,
    waterReactivityLevel: 4,
    waterReactionZh: '第 2 族中游離能最低，遇冷水劇烈反應；鋇鹽賦予煙火鮮綠色。',
    waterEquation: 'Ba(s) + 2 H₂O(l) → Ba(OH)₂(aq) + H₂(g)',
    oxygenEquation: '2 Ba(s) + O₂(g) → 2 BaO(s)',
    flameColorHex: '#22c55e',
    flameColorZh: '黃綠色（煙火綠光）'
  }
]

// ============================================================================
// 9. Selected Nonmetals (Group 16, 17, 18)
// ============================================================================

export interface NonmetalRow {
  symbol: string
  nameZh: string
  config: string
  stateAtRT: string
  meltingOrBoilingLabel: string
  densityLabel: string
  radiusPm: number
  i1KjMol: number
  highlightZh: string
}

export const GROUP16_DATA: NonmetalRow[] = [
  { symbol: 'O', nameZh: '氧', config: '[He] 2s² 2p⁴', stateAtRT: '無色氣體', meltingOrBoilingLabel: '熔點 −218 °C', densityLabel: '1.43 g/L', radiusPm: 66, i1KjMol: 1314, highlightZh: '具 O₂ 與 O₃（臭氧）兩種同素異形體；強氧化劑。' },
  { symbol: 'S', nameZh: '硫', config: '[Ne] 3s² 3p⁴', stateAtRT: '黃色固體', meltingOrBoilingLabel: '熔點 115 °C', densityLabel: '1.96 g/cm³', radiusPm: 105, i1KjMol: 1000, highlightZh: '最穩定形式為八員環狀 S₈ 分子；燃燒生成 SO₂。' },
  { symbol: 'Se', nameZh: '硒', config: '[Ar] 3d¹⁰ 4s² 4p⁴', stateAtRT: '固體', meltingOrBoilingLabel: '熔點 221 °C', densityLabel: '4.82 g/cm³', radiusPm: 120, i1KjMol: 941, highlightZh: '微量為生命必需，高劑量有毒；具類似 S₈ 的環狀同素異形體。' },
  { symbol: 'Te', nameZh: '碲', config: '[Kr] 4d¹⁰ 5s² 5p⁴', stateAtRT: '類金屬固體', meltingOrBoilingLabel: '熔點 450 °C', densityLabel: '6.24 g/cm³', radiusPm: 138, i1KjMol: 869, highlightZh: '類金屬，由長而扭曲的 Te—Te 鏈構成。' },
  { symbol: 'Po', nameZh: '釙', config: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴', stateAtRT: '放射性金屬', meltingOrBoilingLabel: '熔點 254 °C', densityLabel: '9.20 g/cm³', radiusPm: 140, i1KjMol: 812, highlightZh: '第 16 族最下方已轉變為金屬，具強烈放射性。' }
]

export const HALOGENS_DATA: NonmetalRow[] = [
  { symbol: 'F₂', nameZh: '氟', config: '[He] 2s² 2p⁵', stateAtRT: '淡黃色氣體', meltingOrBoilingLabel: '熔點 −220 °C', densityLabel: '1.69 g/L', radiusPm: 57, i1KjMol: 1681, highlightZh: '極強氧化力，與水及玻璃（SiO₂）皆劇烈放熱反應。' },
  { symbol: 'Cl₂', nameZh: '氯', config: '[Ne] 3s² 3p⁵', stateAtRT: '黃綠色氣體', meltingOrBoilingLabel: '熔點 −102 °C', densityLabel: '3.12 g/L', radiusPm: 102, i1KjMol: 1251, highlightZh: '工業電解製備；溶於水生成 HCl 與次氯酸 HOCl 用於飲水與泳池消毒。' },
  { symbol: 'Br₂', nameZh: '溴', config: '[Ar] 3d¹⁰ 4s² 4p⁵', stateAtRT: '紅棕色液體', meltingOrBoilingLabel: '熔點 −7.3 °C', densityLabel: '3.12 g/cm³', radiusPm: 120, i1KjMol: 1140, highlightZh: '室溫唯一液態非金屬，密度約為氯氣的 1000 倍（因液態分子緊密堆積）。' },
  { symbol: 'I₂', nameZh: '碘', config: '[Kr] 4d¹⁰ 5s² 5p⁵', stateAtRT: '紫黑色固體', meltingOrBoilingLabel: '熔點 114 °C', densityLabel: '4.94 g/cm³', radiusPm: 139, i1KjMol: 1008, highlightZh: '室溫為具揮發性的雙原子分子固體，加熱易昇華為紫色蒸氣。' }
]

export const NOBLE_GASES_DATA: NonmetalRow[] = [
  { symbol: 'He', nameZh: '氦', config: '1s²', stateAtRT: '單原子氣體', meltingOrBoilingLabel: '沸點 4.2 K', densityLabel: '0.18 g/L', radiusPm: 28, i1KjMol: 2372, highlightZh: '所有元素中第一游離能最高，完全不形成穩定中性化合物。' },
  { symbol: 'Ne', nameZh: '氖', config: '[He] 2s² 2p⁶', stateAtRT: '單原子氣體', meltingOrBoilingLabel: '沸點 27.1 K', densityLabel: '0.90 g/L', radiusPm: 58, i1KjMol: 2081, highlightZh: '游離能極高，連最強氧化劑氟氣也無法奪走其電子。' },
  { symbol: 'Ar', nameZh: '氬', config: '[Ne] 3s² 3p⁶', stateAtRT: '單原子氣體', meltingOrBoilingLabel: '沸點 87.3 K', densityLabel: '1.78 g/L', radiusPm: 106, i1KjMol: 1521, highlightZh: '2000 年芬蘭科學家在極低溫下首度合成含氬中性分子 HArF。' },
  { symbol: 'Kr', nameZh: '氪', config: '[Ar] 3d¹⁰ 4s² 4p⁶', stateAtRT: '單原子氣體', meltingOrBoilingLabel: '沸點 120 K', densityLabel: '3.75 g/L', radiusPm: 116, i1KjMol: 1351, highlightZh: '僅知一種穩定化合物 KrF₂。' },
  { symbol: 'Xe', nameZh: '氙', config: '[Kr] 4d¹⁰ 5s² 5p⁶', stateAtRT: '單原子氣體', meltingOrBoilingLabel: '沸點 165 K', densityLabel: '5.90 g/L', radiusPm: 140, i1KjMol: 1170, highlightZh: '1962 年巴特利特以 PtF₆ 破冰合成首個鈍氣化合物；可直接與 F₂ 生成 XeF₂、XeF₄、XeF₆。' },
  { symbol: 'Rn', nameZh: '氡', config: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶', stateAtRT: '放射性氣體', meltingOrBoilingLabel: '沸點 211 K', densityLabel: '9.73 g/L', radiusPm: 150, i1KjMol: 1037, highlightZh: '游離能最低，但因強放射性限制了其反應化學研究。' }
]
