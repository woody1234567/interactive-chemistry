/**
 * Pure TypeScript nuclear chemistry models, constants, and SVG coordinate helpers
 * for Chapter 21: Nuclear Chemistry.
 * Uses relative imports only so Vitest resolves cleanly without Nuxt aliases.
 */

export const SPEED_OF_LIGHT_M_S = 2.9979e8
export const AVOGADRO_NUMBER = 6.022e23
export const PROTON_MASS_U = 1.00728
export const NEUTRON_MASS_U = 1.00866
export const ELECTRON_MASS_U = 5.4858e-4
export const CURIE_TO_BQ = 3.7e10
export const WATER_IONIZATION_KJ_MOL = 1216

export const ELEMENT_SYMBOLS: readonly string[] = [
  'n',
  'H', 'He',
  'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne',
  'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar',
  'K', 'Ca', 'Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn',
  'Ga', 'Ge', 'As', 'Se', 'Br', 'Kr',
  'Rb', 'Sr', 'Y', 'Zr', 'Nb', 'Mo', 'Tc', 'Ru', 'Rh', 'Pd', 'Ag', 'Cd',
  'In', 'Sn', 'Sb', 'Te', 'I', 'Xe',
  'Cs', 'Ba', 'La', 'Ce', 'Pr', 'Nd', 'Pm', 'Sm', 'Eu', 'Gd', 'Tb', 'Dy',
  'Ho', 'Er', 'Tm', 'Yb', 'Lu', 'Hf', 'Ta', 'W', 'Re', 'Os', 'Ir', 'Pt',
  'Au', 'Hg', 'Tl', 'Pb', 'Bi', 'Po', 'At', 'Rn',
  'Fr', 'Ra', 'Ac', 'Th', 'Pa', 'U', 'Np', 'Pu', 'Am', 'Cm', 'Bk', 'Cf',
  'Es', 'Fm', 'Md', 'No', 'Lr', 'Rf', 'Db', 'Sg', 'Bh', 'Hs', 'Mt', 'Ds',
  'Rg', 'Cn', 'Nh', 'Fl', 'Mc', 'Lv', 'Ts', 'Og'
]

export function getElementSymbol(z: number): string {
  if (z >= 0 && z < ELEMENT_SYMBOLS.length) {
    return ELEMENT_SYMBOLS[z]!
  }
  return `E${z}`
}

// ---------------------------------------------------------------------------
// Concept 1: Radioactivity and Nuclear Equations
// ---------------------------------------------------------------------------

export type DecayMode = 'alpha' | 'beta' | 'gamma' | 'positron' | 'electron-capture'

export interface DecayResult {
  parentZ: number
  parentA: number
  parentSymbol: string
  daughterZ: number
  daughterA: number
  daughterSymbol: string
  mode: DecayMode
  deltaZ: number
  deltaA: number
  particleSymbol: string
  particleOnReactantSide: boolean
  nucleonTransformZh: string
}

export function computeDecayProduct(
  parentZ: number,
  parentA: number,
  mode: DecayMode
): DecayResult {
  let deltaZ = 0
  let deltaA = 0
  let particleSymbol = '⁰₀γ'
  let particleOnReactantSide = false
  let nucleonTransformZh = '核子由激發態回到基態，釋放高能光子，Z 與 A 不變'

  switch (mode) {
    case 'alpha':
      deltaZ = -2
      deltaA = -4
      particleSymbol = '⁴₂He (α)'
      nucleonTransformZh = '原子核釋出由 2 質子與 2 中子組成的氦-4 核'
      break
    case 'beta':
      deltaZ = 1
      deltaA = 0
      particleSymbol = '⁰₋₁e (β⁻)'
      nucleonTransformZh = '核內 1 個中子轉變為 1 個質子並釋出高速電子（n → p + β⁻）'
      break
    case 'positron':
      deltaZ = -1
      deltaA = 0
      particleSymbol = '⁰₊₁e (β⁺)'
      nucleonTransformZh = '核內 1 個質子轉變為 1 個中子並釋出正電子（p → n + β⁺）'
      break
    case 'electron-capture':
      deltaZ = -1
      deltaA = 0
      particleSymbol = '⁰₋₁e（軌域電子）'
      particleOnReactantSide = true
      nucleonTransformZh = '原子核捕獲內層軌域電子，使 1 個質子轉變為 1 個中子（p + e⁻ → n）'
      break
    case 'gamma':
    default:
      deltaZ = 0
      deltaA = 0
      particleSymbol = '⁰₀γ'
      nucleonTransformZh = '激發態原子核以高能電磁波釋放多餘能量，核子數不變'
      break
  }

  const daughterZ = parentZ + deltaZ
  const daughterA = parentA + deltaA

  return {
    parentZ,
    parentA,
    parentSymbol: getElementSymbol(parentZ),
    daughterZ,
    daughterA,
    daughterSymbol: getElementSymbol(daughterZ),
    mode,
    deltaZ,
    deltaA,
    particleSymbol,
    particleOnReactantSide,
    nucleonTransformZh
  }
}

export interface RadiationProperty {
  id: 'alpha' | 'beta' | 'gamma'
  symbol: string
  nameZh: string
  charge: string
  massG: string
  relativePenetration: number
  stoppedByZh: string
  natureZh: string
}

export const RADIATION_PROPERTIES: readonly RadiationProperty[] = [
  {
    id: 'alpha',
    symbol: 'α (⁴₂He)',
    nameZh: '阿爾法射線',
    charge: '2+',
    massG: '6.64 × 10⁻²⁴ g',
    relativePenetration: 1,
    stoppedByZh: '一張紙或皮膚角質層即可阻擋',
    natureZh: '氦-4 原子核（2 質子 + 2 中子）'
  },
  {
    id: 'beta',
    symbol: 'β⁻ (⁰₋₁e)',
    nameZh: '貝他射線',
    charge: '1−',
    massG: '9.11 × 10⁻²⁸ g',
    relativePenetration: 100,
    stoppedByZh: '數毫米鋁板或約 1 cm 人體組織',
    natureZh: '原子核釋出的高速電子流'
  },
  {
    id: 'gamma',
    symbol: 'γ (⁰₀γ)',
    nameZh: '伽馬射線',
    charge: '0',
    massG: '0',
    relativePenetration: 10000,
    stoppedByZh: '厚鉛塊或厚混凝土牆才能大幅衰減',
    natureZh: '極短波長的高能電磁波光子'
  }
]

export interface DecayPreset {
  id: string
  label: string
  parentZ: number
  parentA: number
  mode: DecayMode
  contextZh: string
}

export const NUCLEAR_DECAY_PRESETS: readonly DecayPreset[] = [
  {
    id: 'u238-alpha',
    label: '²³⁸U（α 衰變）',
    parentZ: 92,
    parentA: 238,
    mode: 'alpha',
    contextZh: '天然鈾衰變鏈起點，半衰期長達 45 億年。'
  },
  {
    id: 'ra226-alpha',
    label: '²²⁶Ra（α 衰變）',
    parentZ: 88,
    parentA: 226,
    mode: 'alpha',
    contextZh: '鐳-226 釋出 α 粒子後轉變為室內背景輻射主要來源氡-222。'
  },
  {
    id: 'i131-beta',
    label: '¹³¹I（β⁻ 衰變）',
    parentZ: 53,
    parentA: 131,
    mode: 'beta',
    contextZh: '用於甲狀腺功能檢測與治療，中子轉質子生成氙-131。'
  },
  {
    id: 'c11-positron',
    label: '¹¹C（正子發射）',
    parentZ: 6,
    parentA: 11,
    mode: 'positron',
    contextZh: 'PET 腦部造影常用短半衰期正子核種，質子轉中子生成硼-11。'
  },
  {
    id: 'hg201-ec',
    label: '²⁰¹Hg（電子捕獲）',
    parentZ: 80,
    parentA: 201,
    mode: 'electron-capture',
    contextZh: '質子偏多的重核常捕獲內層電子，使汞-201 轉變為金-201。'
  },
  {
    id: 'tc99m-gamma',
    label: '⁹⁹ᵐTc（γ 釋放）',
    parentZ: 43,
    parentA: 99,
    mode: 'gamma',
    contextZh: '亞穩態鎝-99m 僅釋放易偵測的 γ 射線，廣泛用於核醫造影。'
  }
]

// ---------------------------------------------------------------------------
// Concept 2: Belt of Stability, Magic Numbers & Decay Chains
// ---------------------------------------------------------------------------

export const MAGIC_PROTON_NUMBERS: readonly number[] = [2, 8, 20, 28, 50, 82]
export const MAGIC_NEUTRON_NUMBERS: readonly number[] = [2, 8, 20, 28, 50, 82, 126]

export interface EvenOddStat {
  labelZh: string
  protons: '偶' | '奇'
  neutrons: '偶' | '奇'
  stableCount: number
  percent: number
}

export const EVEN_ODD_STABLE_STATS: readonly EvenOddStat[] = [
  { labelZh: '偶質子・偶中子', protons: '偶', neutrons: '偶', stableCount: 157, percent: 59.2 },
  { labelZh: '偶質子・奇中子', protons: '偶', neutrons: '奇', stableCount: 53, percent: 20.0 },
  { labelZh: '奇質子・偶中子', protons: '奇', neutrons: '偶', stableCount: 50, percent: 18.9 },
  { labelZh: '奇質子・奇中子', protons: '奇', neutrons: '奇', stableCount: 5, percent: 1.9 }
]

/**
 * Smooth empirical approximation of the center of the belt of stability (N vs Z)
 * Matches Z<=20 (~1.00), Fe-56 (Z=26, N=30, ratio 1.15), I-127 (Z=53, N=74, ratio 1.40),
 * Au-197 (Z=79, N=118, ratio 1.49), Bi-209 (Z=83, N=126, ratio 1.52).
 */
export function estimateBeltCenterNeutrons(z: number): number {
  if (z <= 20) return z
  const ratio = 1 + 0.00825 * (z - 20)
  return z * ratio
}

export type StabilityRegion = 'on-belt' | 'above-belt' | 'below-belt' | 'heavy-unstable'

export interface StabilityPrediction {
  z: number
  n: number
  a: number
  symbol: string
  nToPRatio: number
  idealN: number
  idealRatio: number
  region: StabilityRegion
  predictedDecayZh: string
  isMagicProton: boolean
  isMagicNeutron: boolean
  isDoublyMagic: boolean
  parityZh: string
}

export function predictNuclearStability(z: number, n: number): StabilityPrediction {
  const safeZ = Math.max(1, Math.round(z))
  const safeN = Math.max(0, Math.round(n))
  const a = safeZ + safeN
  const nToPRatio = safeN / safeZ
  const idealN = estimateBeltCenterNeutrons(Math.min(safeZ, 83))
  const idealRatio = idealN / Math.min(safeZ, 83)

  const isMagicProton = MAGIC_PROTON_NUMBERS.includes(safeZ)
  const isMagicNeutron = MAGIC_NEUTRON_NUMBERS.includes(safeN)
  const isDoublyMagic = isMagicProton && isMagicNeutron

  const pEven = safeZ % 2 === 0
  const nEven = safeN % 2 === 0
  const parityZh = pEven && nEven
    ? '偶質子・偶中子（最易穩定）'
    : !pEven && !nEven
      ? '奇質子・奇中子（極少穩定核）'
      : pEven
        ? '偶質子・奇中子'
        : '奇質子・偶中子'

  const tolerance = safeZ <= 20 ? 1.5 : Math.max(2.5, safeZ * 0.065)

  let region: StabilityRegion
  let predictedDecayZh: string

  if (safeZ >= 84) {
    region = 'heavy-unstable'
    predictedDecayZh = 'α 衰變（質子數 ≥ 84 皆具放射性，同時減少 2 質子與 2 中子）'
  } else if (safeN > idealN + tolerance) {
    region = 'above-belt'
    predictedDecayZh = 'β⁻ 衰變（中子偏多，位於穩定帶上方，中子轉質子以降低 n/p 比）'
  } else if (safeN < idealN - tolerance) {
    region = 'below-belt'
    predictedDecayZh = safeZ < 30
      ? '正子發射 β⁺（質子偏多且核較輕，質子轉中子以提高 n/p 比）'
      : '電子捕獲或正子發射（質子偏多，重核較常採電子捕獲以提高 n/p 比）'
  } else {
    region = 'on-belt'
    predictedDecayZh = '位於核穩定帶內（具高度穩定傾向，仍受魔數與偶偶配對影響）'
  }

  return {
    z: safeZ,
    n: safeN,
    a,
    symbol: getElementSymbol(safeZ),
    nToPRatio,
    idealN,
    idealRatio,
    region,
    predictedDecayZh,
    isMagicProton,
    isMagicNeutron,
    isDoublyMagic,
    parityZh
  }
}

export interface DecayChainStep {
  step: number
  z: number
  a: number
  symbol: string
  nextDecay: 'alpha' | 'beta' | 'stable'
}

export const U238_DECAY_CHAIN: readonly DecayChainStep[] = [
  { step: 0, z: 92, a: 238, symbol: 'U', nextDecay: 'alpha' },
  { step: 1, z: 90, a: 234, symbol: 'Th', nextDecay: 'beta' },
  { step: 2, z: 91, a: 234, symbol: 'Pa', nextDecay: 'beta' },
  { step: 3, z: 92, a: 234, symbol: 'U', nextDecay: 'alpha' },
  { step: 4, z: 90, a: 230, symbol: 'Th', nextDecay: 'alpha' },
  { step: 5, z: 88, a: 226, symbol: 'Ra', nextDecay: 'alpha' },
  { step: 6, z: 86, a: 222, symbol: 'Rn', nextDecay: 'alpha' },
  { step: 7, z: 84, a: 218, symbol: 'Po', nextDecay: 'alpha' },
  { step: 8, z: 82, a: 214, symbol: 'Pb', nextDecay: 'beta' },
  { step: 9, z: 83, a: 214, symbol: 'Bi', nextDecay: 'beta' },
  { step: 10, z: 84, a: 214, symbol: 'Po', nextDecay: 'alpha' },
  { step: 11, z: 82, a: 210, symbol: 'Pb', nextDecay: 'beta' },
  { step: 12, z: 83, a: 210, symbol: 'Bi', nextDecay: 'beta' },
  { step: 13, z: 84, a: 210, symbol: 'Po', nextDecay: 'alpha' },
  { step: 14, z: 82, a: 206, symbol: 'Pb', nextDecay: 'stable' }
]

export function countDecayChainEmissions(
  startZ: number,
  startA: number,
  endZ: number,
  endA: number
): { alphaCount: number; betaCount: number } {
  const alphaCount = (startA - endA) / 4
  const betaCount = endZ - (startZ - 2 * alphaCount)
  return { alphaCount, betaCount }
}

// ---------------------------------------------------------------------------
// Concept 3: Nuclear Transmutations & Particle Accelerators
// ---------------------------------------------------------------------------

export type ParticleKey = 'n' | 'p' | 'd' | 'alpha' | 'beta' | 'gamma'

export interface TransmutationParticle {
  key: ParticleKey
  short: string
  formula: string
  z: number
  a: number
  charged: boolean
  labelZh: string
}

export const TRANSMUTATION_PARTICLES: Record<ParticleKey, TransmutationParticle> = {
  n: { key: 'n', short: 'n', formula: '¹₀n', z: 0, a: 1, charged: false, labelZh: '中子' },
  p: { key: 'p', short: 'p', formula: '¹₁H', z: 1, a: 1, charged: true, labelZh: '質子' },
  d: { key: 'd', short: 'd', formula: '²₁H', z: 1, a: 2, charged: true, labelZh: '氘核' },
  alpha: { key: 'alpha', short: 'α', formula: '⁴₂He', z: 2, a: 4, charged: true, labelZh: 'α 粒子' },
  beta: { key: 'beta', short: 'β⁻', formula: '⁰₋₁e', z: -1, a: 0, charged: true, labelZh: 'β⁻ 粒子' },
  gamma: { key: 'gamma', short: 'γ', formula: '⁰₀γ', z: 0, a: 0, charged: false, labelZh: 'γ 光子' }
}

export interface TransmutationResult {
  targetZ: number
  targetA: number
  targetSymbol: string
  bombarding: TransmutationParticle
  ejected: TransmutationParticle
  productZ: number
  productA: number
  productSymbol: string
  needsAccelerator: boolean
  shorthand: string
}

export function solveTransmutation(
  targetZ: number,
  targetA: number,
  bombardingKey: ParticleKey,
  ejectedKey: ParticleKey
): TransmutationResult {
  const bombarding = TRANSMUTATION_PARTICLES[bombardingKey]
  const ejected = TRANSMUTATION_PARTICLES[ejectedKey]
  const productZ = targetZ + bombarding.z - ejected.z
  const productA = targetA + bombarding.a - ejected.a
  const targetSymbol = getElementSymbol(targetZ)
  const productSymbol = getElementSymbol(productZ)

  return {
    targetZ,
    targetA,
    targetSymbol,
    bombarding,
    ejected,
    productZ,
    productA,
    productSymbol,
    needsAccelerator: bombarding.charged,
    shorthand: `${targetA}${targetSymbol}(${bombarding.short}, ${ejected.short})${productA}${productSymbol}`
  }
}

export interface TransmutationPreset {
  id: string
  label: string
  targetZ: number
  targetA: number
  bombardingKey: ParticleKey
  ejectedKey: ParticleKey
  noteZh: string
}

export const TRANSMUTATION_PRESETS: readonly TransmutationPreset[] = [
  {
    id: 'rutherford-1919',
    label: '¹⁴N(α, p)¹⁷O（拉塞福首次蛻變）',
    targetZ: 7,
    targetA: 14,
    bombardingKey: 'alpha',
    ejectedKey: 'p',
    noteZh: '1919 年首次人工核蛻變：以 α 粒子轟擊氮-14 產生氧-17 與質子。'
  },
  {
    id: 'al27-na24',
    label: '²⁷Al(n, α)²⁴Na',
    targetZ: 13,
    targetA: 27,
    bombardingKey: 'n',
    ejectedKey: 'alpha',
    noteZh: '中子不帶電，無須加速器克服靜電斥力即可進入鋁-27 原子核。'
  },
  {
    id: 'u238-np239',
    label: '²³⁸U(n, β⁻)²³⁹Np（超鈾元素）',
    targetZ: 92,
    targetA: 238,
    bombardingKey: 'n',
    ejectedKey: 'beta',
    noteZh: '鈾-238 捕獲中子後經 β⁻ 衰變合成第一個超鈾元素錼（Z = 93）。'
  },
  {
    id: 'co59-co60',
    label: '⁵⁹Co(n, γ)⁶⁰Co（放療核種）',
    targetZ: 27,
    targetA: 59,
    bombardingKey: 'n',
    ejectedKey: 'gamma',
    noteZh: '反應爐中以中子捕獲合成鈷-60，供癌症放射治療與滅菌使用。'
  },
  {
    id: 'pu239-cm242',
    label: '²³⁹Pu(α, n)²⁴²Cm（加速器合成）',
    targetZ: 94,
    targetA: 239,
    bombardingKey: 'alpha',
    ejectedKey: 'n',
    noteZh: '以高速加速的 α 粒子轟擊鈽-239，合成原子序 96 的鋦-242。'
  }
]

// ---------------------------------------------------------------------------
// Concept 4: Rates of Radioactive Decay & Radiometric Dating
// ---------------------------------------------------------------------------

export function decayConstantFromHalfLife(halfLife: number): number {
  if (halfLife <= 0) return 0
  return Math.LN2 / halfLife
}

export function halfLifeFromDecayConstant(k: number): number {
  if (k <= 0) return 0
  return Math.LN2 / k
}

export function remainingAmount(n0: number, halfLife: number, time: number): number {
  if (n0 <= 0 || halfLife <= 0) return 0
  if (time <= 0) return n0
  return n0 * Math.pow(0.5, time / halfLife)
}

export function elapsedTimeFromFraction(fractionRemaining: number, halfLife: number): number {
  if (fractionRemaining <= 0 || fractionRemaining >= 1 || halfLife <= 0) return 0
  return (-halfLife * Math.log(fractionRemaining)) / Math.LN2
}

export function halfLifeFromTwoPoints(n0: number, nt: number, time: number): number {
  if (n0 <= 0 || nt <= 0 || nt >= n0 || time <= 0) return 0
  return (time * Math.LN2) / Math.log(n0 / nt)
}

export function curieToBecquerel(ci: number): number {
  return ci * CURIE_TO_BQ
}

export function becquerelToCurie(bq: number): number {
  return bq / CURIE_TO_BQ
}

export function radiocarbonAge(
  currentActivity: number,
  modernActivity: number,
  halfLifeYr = 5700
): number {
  if (currentActivity <= 0 || modernActivity <= 0 || currentActivity >= modernActivity) return 0
  return elapsedTimeFromFraction(currentActivity / modernActivity, halfLifeYr)
}

export interface UraniumLeadAgeResult {
  originalU238Mg: number
  fractionRemaining: number
  decayConstantPerYr: number
  ageYr: number
}

export function uraniumLeadRockAge(
  u238Mg: number,
  pb206Mg: number,
  halfLifeYr = 4.5e9
): UraniumLeadAgeResult {
  const originalU238Mg = u238Mg + (238 / 206) * pb206Mg
  const fractionRemaining = originalU238Mg > 0 ? u238Mg / originalU238Mg : 1
  const decayConstantPerYr = decayConstantFromHalfLife(halfLifeYr)
  const ageYr = elapsedTimeFromFraction(fractionRemaining, halfLifeYr)
  return { originalU238Mg, fractionRemaining, decayConstantPerYr, ageYr }
}

export interface DecayCurvePoint {
  t: number
  amount: number
  fraction: number
}

export function generateDecayCurvePoints(
  n0: number,
  halfLife: number,
  maxTime: number,
  steps = 40
): DecayCurvePoint[] {
  const pts: DecayCurvePoint[] = []
  const count = Math.max(2, steps)
  for (let i = 0; i <= count; i++) {
    const t = (maxTime * i) / count
    const amount = remainingAmount(n0, halfLife, t)
    pts.push({ t, amount, fraction: n0 > 0 ? amount / n0 : 0 })
  }
  return pts
}

export interface RadioisotopePreset {
  id: string
  symbol: string
  nameZh: string
  halfLife: number
  unitZh: string
  decayType: string
  maxTime: number
  useZh: string
}

export const RADIOISOTOPE_PRESETS: readonly RadioisotopePreset[] = [
  {
    id: 'sr90',
    symbol: '⁹⁰Sr',
    nameZh: '鍶-90',
    halfLife: 28.8,
    unitZh: '年',
    decayType: 'β⁻',
    maxTime: 120,
    useZh: '核分裂長壽產物，需存放約 10 個半衰期（近 300 年）才降至安全水準。'
  },
  {
    id: 'c14',
    symbol: '¹⁴C',
    nameZh: '碳-14',
    halfLife: 5700,
    unitZh: '年',
    decayType: 'β⁻',
    maxTime: 28500,
    useZh: '有機古物放射性碳定年，有效測定範圍最高約 50,000 年。'
  },
  {
    id: 'co60',
    symbol: '⁶⁰Co',
    nameZh: '鈷-60',
    halfLife: 5.27,
    unitZh: '年',
    decayType: 'β⁻ / γ',
    maxTime: 25,
    useZh: '癌症外部放射治療與醫療器材滅菌用 γ 射線源。'
  },
  {
    id: 'i131',
    symbol: '¹³¹I',
    nameZh: '碘-131',
    halfLife: 8.04,
    unitZh: '天',
    decayType: 'β⁻',
    maxTime: 40,
    useZh: '甲狀腺疾病診斷與甲狀腺癌治療用核醫同位素。'
  }
]

// ---------------------------------------------------------------------------
// Concept 5: Detection of Radioactivity & Radiotracers
// ---------------------------------------------------------------------------

export interface MedicalRadiotracer {
  id: string
  nuclide: string
  halfLifeZh: string
  decayMode: string
  targetOrganZh: string
  applicationZh: string
}

export const MEDICAL_RADIOTRACERS: readonly MedicalRadiotracer[] = [
  {
    id: 'tc99m',
    nuclide: '⁹⁹ᵐTc',
    halfLifeZh: '6.0 小時',
    decayMode: 'γ 射線（無 α/β）',
    targetOrganZh: '心臟、骨骼、肝臟、肺臟、腎臟',
    applicationZh: '最廣泛使用的核醫造影劑，24 小時內約 95% 衰變並排出體外。'
  },
  {
    id: 'i131',
    nuclide: '¹³¹I',
    halfLifeZh: '8.04 天',
    decayMode: 'β⁻ 與 γ',
    targetOrganZh: '甲狀腺',
    applicationZh: '口服含微量 ¹³¹I 的 NaI 溶液，以蓋革計數器測定甲狀腺攝取率（正常約 12%）。'
  },
  {
    id: 'f18',
    nuclide: '¹⁸F',
    halfLifeZh: '110 分鐘',
    decayMode: 'β⁺（正子發射）',
    targetOrganZh: '大腦、心肌、高代謝腫瘤',
    applicationZh: '標記於氟去氧葡萄糖（FDG）用於 PET 掃描，追蹤細胞葡萄糖代謝。'
  },
  {
    id: 'c11',
    nuclide: '¹¹C',
    halfLifeZh: '20.4 分鐘',
    decayMode: 'β⁺（正子發射）',
    targetOrganZh: '大腦代謝與神經受體',
    applicationZh: '半衰期極短，須由院內迴旋加速器現場合成並立即進行 PET 掃描。'
  },
  {
    id: 'p32',
    nuclide: '³²P',
    halfLifeZh: '14.3 天',
    decayMode: 'β⁻',
    targetOrganZh: '眼睛、肝臟、腫瘤',
    applicationZh: '標記核酸與磷脂，追蹤快速增生腫瘤與 DNA 分子。'
  },
  {
    id: 'fe59',
    nuclide: '⁵⁹Fe',
    halfLifeZh: '44.5 天',
    decayMode: 'β⁻ / γ',
    targetOrganZh: '紅血球與造血組織',
    applicationZh: '追蹤鐵質吸收、血紅素合成與紅血球壽命。'
  }
]

/**
 * Time-of-flight difference (in picoseconds) between two back-to-back 180-degree
 * annihilation gamma rays arriving at opposite detectors of a PET ring when
 * emission occurs at offsetCm from the ring center.
 * Δt = 2 * offset / c.
 */
export function computePetCoincidenceTimeDiffPs(offsetCm: number): number {
  const offsetM = offsetCm / 100
  const deltaSec = (2 * offsetM) / SPEED_OF_LIGHT_M_S
  return deltaSec * 1e12
}

// ---------------------------------------------------------------------------
// Concept 6: Mass–Energy Equivalence, Mass Defect & Binding Energy
// ---------------------------------------------------------------------------

export function energyFromMassChangeKg(deltaMassKg: number): number {
  return deltaMassKg * SPEED_OF_LIGHT_M_S * SPEED_OF_LIGHT_M_S
}

export function energyPerMolFromDeltaU(deltaMassU: number): number {
  // 1 u per nucleus = 1 g/mol = 1e-3 kg/mol
  return energyFromMassChangeKg(deltaMassU / 1000)
}

export function nuclearMassFromAtomicMass(atomicMassU: number, z: number): number {
  return atomicMassU - z * ELECTRON_MASS_U
}

export interface BindingEnergyResult {
  z: number
  n: number
  a: number
  constituentMassU: number
  nuclearMassU: number
  massDefectU: number
  bindingEnergyJ: number
  bindingEnergyPerNucleonJ: number
  bindingEnergyPerMolKJ: number
}

export function computeBindingEnergy(
  z: number,
  a: number,
  nuclearMassU: number
): BindingEnergyResult {
  const n = a - z
  const constituentMassU = z * PROTON_MASS_U + n * NEUTRON_MASS_U
  const massDefectU = Math.max(0, constituentMassU - nuclearMassU)
  const massDefectKgPerNucleus = (massDefectU / AVOGADRO_NUMBER) / 1000
  const bindingEnergyJ = energyFromMassChangeKg(massDefectKgPerNucleus)
  const bindingEnergyPerNucleonJ = a > 0 ? bindingEnergyJ / a : 0
  const bindingEnergyPerMolKJ = (bindingEnergyJ * AVOGADRO_NUMBER) / 1000

  return {
    z,
    n,
    a,
    constituentMassU,
    nuclearMassU,
    massDefectU,
    bindingEnergyJ,
    bindingEnergyPerNucleonJ,
    bindingEnergyPerMolKJ
  }
}

export interface BindingEnergyNuclidePreset {
  id: string
  label: string
  z: number
  a: number
  nuclearMassU: number
  noteZh: string
}

export const BINDING_ENERGY_PRESETS: readonly BindingEnergyNuclidePreset[] = [
  {
    id: 'h2',
    label: '²₁H（氘核）',
    z: 1,
    a: 2,
    nuclearMassU: 2.01355,
    noteZh: '極輕核，每核子束縛能低，彼此融合時會釋放龐大能量。'
  },
  {
    id: 'he4',
    label: '⁴₂He（氦-4）',
    z: 2,
    a: 4,
    nuclearMassU: 4.00150,
    noteZh: '雙魔數核（Z=2, N=2），每核子束縛能出現明顯尖峰（1.13 × 10⁻¹² J）。'
  },
  {
    id: 'c12',
    label: '¹²₆C（碳-12）',
    z: 6,
    a: 12,
    nuclearMassU: 11.99671,
    noteZh: '生命化學核心元素，恆星氦燃燒產物。'
  },
  {
    id: 'fe56',
    label: '⁵⁶₂₆Fe（鐵-56）',
    z: 26,
    a: 56,
    nuclearMassU: 55.92068,
    noteZh: '位於束縛能曲線頂峰區域（1.41 × 10⁻¹² J/核子），是核穩定性的指標。'
  },
  {
    id: 'ni62',
    label: '⁶²₂₈Ni（鎳-62）',
    z: 28,
    a: 62,
    nuclearMassU: 61.91298,
    noteZh: '已知所有同位素中每核子束縛能最高者（約 1.41 × 10⁻¹² J/核子）。'
  },
  {
    id: 'u238',
    label: '²³⁸₉₂U（鈾-238）',
    z: 92,
    a: 238,
    nuclearMassU: 238.00031,
    noteZh: '重核因質子斥力累積，每核子束縛能降至 1.21 × 10⁻¹² J，分裂可釋能。'
  }
]

/**
 * Representative curve of binding energy per nucleon (in 10⁻¹² J) vs mass number A
 */
export const BINDING_ENERGY_CURVE_POINTS: readonly { a: number; bePerNucleon12: number; label?: string }[] = [
  { a: 2, bePerNucleon12: 0.18 },
  { a: 4, bePerNucleon12: 1.13, label: '⁴He' },
  { a: 7, bePerNucleon12: 0.90 },
  { a: 12, bePerNucleon12: 1.23, label: '¹²C' },
  { a: 16, bePerNucleon12: 1.28 },
  { a: 28, bePerNucleon12: 1.35 },
  { a: 40, bePerNucleon12: 1.37 },
  { a: 56, bePerNucleon12: 1.41, label: '⁵⁶Fe' },
  { a: 62, bePerNucleon12: 1.41 },
  { a: 90, bePerNucleon12: 1.39 },
  { a: 120, bePerNucleon12: 1.36 },
  { a: 160, bePerNucleon12: 1.32 },
  { a: 200, bePerNucleon12: 1.26 },
  { a: 235, bePerNucleon12: 1.22, label: '²³⁵U' },
  { a: 238, bePerNucleon12: 1.21 }
]

// ---------------------------------------------------------------------------
// Concept 7: Nuclear Fission & Power Reactors
// ---------------------------------------------------------------------------

export type CriticalityState = 'subcritical' | 'critical' | 'supercritical'

export interface ChainReactionSimulation {
  kEff: number
  state: CriticalityState
  stateZh: string
  generations: number[]
}

export function simulateChainReactionGenerations(
  kEff: number,
  numGenerations = 5
): ChainReactionSimulation {
  const generations: number[] = []
  for (let g = 0; g <= numGenerations; g++) {
    generations.push(Number(Math.pow(kEff, g).toFixed(2)))
  }

  let state: CriticalityState
  let stateZh: string
  if (kEff < 0.95) {
    state = 'subcritical'
    stateZh = '次臨界（Subcritical）：中子逸散率 > 產生率，反應逐漸熄滅'
  } else if (kEff <= 1.05) {
    state = 'critical'
    stateZh = '臨界（Critical）：每次分裂平均恰有 1 顆中子引發下一次分裂，穩定發電'
  } else {
    state = 'supercritical'
    stateZh = '超臨界（Supercritical）：中子數指數倍增，能量急劇上升'
  }

  return { kEff, state, stateZh, generations }
}

export type ModeratorType = 'h2o' | 'd2o' | 'graphite'

export interface ReactorControlState {
  kEff: number
  thermalOutputPct: number
  criticality: CriticalityState
  statusLabelZh: string
  enrichmentNeededZh: string
}

export function estimateReactorPowerState(
  controlRodInsertionPct: number,
  moderator: ModeratorType
): ReactorControlState {
  const clamped = Math.max(0, Math.min(100, controlRodInsertionPct))
  const moderatorBonus = moderator === 'h2o' ? 0 : moderator === 'd2o' ? 0.08 : 0.05
  // Around 50% insertion yields kEff ≈ 1.00 for H2O
  const kEff = Number(Math.max(0.2, 1.5 - (clamped / 100) * 1.0 + moderatorBonus).toFixed(2))

  let criticality: CriticalityState
  let statusLabelZh: string
  if (kEff < 0.95) {
    criticality = 'subcritical'
    statusLabelZh = '次臨界（反應減弱／停機中）'
  } else if (kEff <= 1.05) {
    criticality = 'critical'
    statusLabelZh = '穩定臨界（商業發電最佳運轉區）'
  } else {
    criticality = 'supercritical'
    statusLabelZh = '功率上升中（須插下控制棒吸收多餘中子）'
  }

  const thermalOutputPct = Math.round(Math.max(0, Math.min(150, (100 - clamped) * 2)))
  const enrichmentNeededZh = moderator === 'h2o'
    ? '需 3%–5% 濃縮 ²³⁵U（因 H₂O 會吸收部分中子）'
    : '可用天然鈾或較低濃縮度燃料（D₂O 與石墨中子吸收率低）'

  return {
    kEff,
    thermalOutputPct,
    criticality,
    statusLabelZh,
    enrichmentNeededZh
  }
}

export function wasteStorageYears(halfLifeYr: number, halfLivesRequired = 10): number {
  return halfLifeYr * halfLivesRequired
}

// ---------------------------------------------------------------------------
// Concept 8: Nuclear Fusion & Stellar Nucleosynthesis
// ---------------------------------------------------------------------------

export interface FusionReadiness {
  tempMillionK: number
  stageZh: string
  canOvercomeCoulomb: boolean
  relativeReactionRate: number
  noteZh: string
}

export function evaluateFusionReadiness(tempMillionK: number): FusionReadiness {
  if (tempMillionK < 15) {
    return {
      tempMillionK,
      stageZh: '尚未點火（動能不足以克服原子核間靜電斥力）',
      canOvercomeCoulomb: false,
      relativeReactionRate: Math.round((tempMillionK / 15) * 10),
      noteZh: '質子與氘/氚核皆帶正電，溫度不夠高時只會彼此彈開。'
    }
  }
  if (tempMillionK < 40) {
    return {
      tempMillionK,
      stageZh: '太陽核心區間（約 1,500 萬 K，依靠巨大重力與量子穿隧慢速融合）',
      canOvercomeCoulomb: false,
      relativeReactionRate: Math.round(15 + ((tempMillionK - 15) / 25) * 30),
      noteZh: '地球上缺乏恆星級重力壓縮，因此仍低於地面 D–T 融合最低門檻（4,000 萬 K）。'
    }
  }
  if (tempMillionK < 100) {
    return {
      tempMillionK,
      stageZh: '達 D–T 融合門檻（≥ 4,000 萬 K，氘與氚開始顯著融合）',
      canOvercomeCoulomb: true,
      relativeReactionRate: Math.round(50 + ((tempMillionK - 40) / 60) * 35),
      noteZh: '²₁H + ³₁H → ⁴₂He + ¹₀n 開始釋放高能中子與氦核，需強力磁場約束電漿。'
    }
  }
  return {
    tempMillionK,
    stageZh: '托卡馬克高峰區（≥ 1 億 K，高速熱核融合電漿）',
    canOvercomeCoulomb: true,
    relativeReactionRate: Math.min(100, Math.round(85 + ((tempMillionK - 100) / 50) * 15)),
    noteZh: '托卡馬克已可達超過 1 億 K，但持續穩定輸出淨能量（Q > 1）仍是關鍵工程挑戰。'
  }
}

export interface StellarBurningStage {
  id: string
  nameZh: string
  fuelZh: string
  productZh: string
  equation: string
  tempRangeZh: string
  noteZh: string
}

export const STELLAR_BURNING_STAGES: readonly StellarBurningStage[] = [
  {
    id: 'hydrogen',
    nameZh: '1. 氫燃燒（主序星時期）',
    fuelZh: '氫核（¹H）',
    productZh: '氦-4（⁴He）',
    equation: '4 ¹₁H → ⁴₂He + 2 ⁰₊₁e',
    tempRangeZh: '約 1.5 × 10⁷ K',
    noteZh: '佔恆星一生絕大多數時間，因 ⁴He 束縛能遠高於鄰近輕核而釋放巨量能量。'
  },
  {
    id: 'helium',
    nameZh: '2. 氦燃燒（紅巨星時期）',
    fuelZh: '氦-4（α 粒子）',
    productZh: '碳-12、氧-16',
    equation: '3 ⁴₂He → ¹²₆C；¹²₆C + ⁴₂He → ¹⁶₈O',
    tempRangeZh: '約 1 × 10⁸ K',
    noteZh: '跳過不穩定的 ⁸Be 直接形成碳與氧，解釋宇宙中碳、氧含量遠高於鋰、鈹、硼。'
  },
  {
    id: 'advanced',
    nameZh: '3. 進階燃燒（大質量恆星核心）',
    fuelZh: '碳、氧、氖、矽',
    productZh: '氖（Ne）至鐵-56（⁵⁶Fe）',
    equation: '多階段 α 捕獲與重核融合 → ⁵⁶₂₆Fe 核心',
    tempRangeZh: '5 × 10⁸ – 3 × 10⁹ K',
    noteZh: '核心逐層累積成洋蔥狀結構，直到中心轉變為最穩定的鐵-56 核心。'
  },
  {
    id: 'supernova',
    nameZh: '4. 超新星爆發（重元素誕生）',
    fuelZh: '鐵核重力崩塌 + 高密中子流',
    productZh: '比鐵、鎳更重的所有天然元素（Ag, Au, I, Pb, U）',
    equation: '快中子捕獲 + 連續 β⁻ 衰變',
    tempRangeZh: '> 10¹⁰ K',
    noteZh: '鐵-56 繼續融合反而吸熱，核心失去支撐而塌縮爆炸，將重元素撒向宇宙。'
  }
]

// ---------------------------------------------------------------------------
// Concept 9: Radiation Doses & Biological Effects
// ---------------------------------------------------------------------------

export function gyToRad(gy: number): number {
  return gy * 100
}

export function radToGy(rad: number): number {
  return rad / 100
}

export function svToRem(sv: number): number {
  return sv * 100
}

export function remToSv(rem: number): number {
  return rem / 100
}

export type DoseRadiationType = 'gamma' | 'beta' | 'alpha'

export function getDefaultRbe(type: DoseRadiationType): number {
  return type === 'alpha' ? 10 : 1
}

export interface EffectiveDoseResult {
  absorbedGy: number
  absorbedRad: number
  rbe: number
  effectiveSv: number
  effectiveRem: number
  effectiveMSv: number
  clinicalEffectZh: string
  severity: 'safe' | 'mild' | 'moderate' | 'severe'
}

export function computeEffectiveDose(
  absorbedGy: number,
  radiationType: DoseRadiationType,
  customRbe?: number
): EffectiveDoseResult {
  const rbe = customRbe ?? getDefaultRbe(radiationType)
  const absorbedRad = gyToRad(absorbedGy)
  const effectiveSv = absorbedGy * rbe
  const effectiveRem = svToRem(effectiveSv)
  const effectiveMSv = effectiveSv * 1000

  let clinicalEffectZh: string
  let severity: 'safe' | 'mild' | 'moderate' | 'severe'

  if (effectiveSv < 0.25) {
    clinicalEffectZh = '無明顯短期臨床症狀（仍建議遵循合理抑低原則）'
    severity = 'safe'
  } else if (effectiveSv < 0.5) {
    clinicalEffectZh = '白血球計數輕微、暫時性下降'
    severity = 'mild'
  } else if (effectiveSv < 2.0) {
    clinicalEffectZh = '噁心、嘔吐，白血球顯著下降，免疫功能受損'
    severity = 'moderate'
  } else if (effectiveSv < 5.0) {
    clinicalEffectZh = '嚴重急性輻射症候群，造血與骨髓組織嚴重受損'
    severity = 'severe'
  } else {
    clinicalEffectZh = '極高度致死風險（5 Sv 約為 30 天內半數致死劑量 LD₅₀；6 Sv 對多數人致命）'
    severity = 'severe'
  }

  return {
    absorbedGy,
    absorbedRad,
    rbe,
    effectiveSv,
    effectiveRem,
    effectiveMSv,
    clinicalEffectZh,
    severity
  }
}

export interface ExposureCalculationResult {
  activityBq: number
  totalAbsorbedJ: number
  absorbedGy: number
  absorbedRad: number
  effectiveSv: number
  effectiveRem: number
}

export function computeExposedDoseFromActivity(
  activityCi: number,
  exposureSeconds: number,
  energyPerParticleJ: number,
  absorbedFraction: number,
  bodyMassKg: number,
  rbe: number
): ExposureCalculationResult {
  const activityBq = curieToBecquerel(activityCi)
  const totalParticles = activityBq * exposureSeconds
  const totalAbsorbedJ = totalParticles * absorbedFraction * energyPerParticleJ
  const absorbedGy = bodyMassKg > 0 ? totalAbsorbedJ / bodyMassKg : 0
  const absorbedRad = gyToRad(absorbedGy)
  const effectiveSv = absorbedGy * rbe
  const effectiveRem = svToRem(effectiveSv)
  return {
    activityBq,
    totalAbsorbedJ,
    absorbedGy,
    absorbedRad,
    effectiveSv,
    effectiveRem
  }
}

export interface BackgroundRadiationSource {
  id: string
  labelZh: string
  category: 'natural' | 'human-made'
  mSvPerYear: number
}

export const ANNUAL_BACKGROUND_SOURCES: readonly BackgroundRadiationSource[] = [
  { id: 'radon', labelZh: '氡氣（Radon）', category: 'natural', mSvPerYear: 2.0 },
  { id: 'internal', labelZh: '體內天然放射性核種（⁴⁰K 等）', category: 'natural', mSvPerYear: 0.4 },
  { id: 'xray', labelZh: '醫療 X 光檢查', category: 'human-made', mSvPerYear: 0.39 },
  { id: 'terrestrial', labelZh: '地表岩石與土壤', category: 'natural', mSvPerYear: 0.28 },
  { id: 'cosmic', labelZh: '宇宙射線', category: 'natural', mSvPerYear: 0.27 },
  { id: 'nucmed', labelZh: '核子醫學檢查', category: 'human-made', mSvPerYear: 0.14 },
  { id: 'consumer', labelZh: '消費性產品', category: 'human-made', mSvPerYear: 0.11 }
]
