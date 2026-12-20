// Pure TypeScript chemistry models, constants, datasets, and SVG helpers for Chapter 14: Chemical Kinetics

export const R_J_MOL_K = 8.314 // J / (mol·K)
export const LN2 = Math.LN2 // ~0.693147 (commonly rounded to 0.693)

export type ReactionOrder = 0 | 1 | 2

// ─── Formatting Helpers ──────────────────────────────────────────────────────

export function formatSci(value: number, sigFigs = 2): string {
  if (!Number.isFinite(value)) return '—'
  if (value === 0) return '0'
  const abs = Math.abs(value)
  if (abs >= 0.01 && abs < 10000) {
    return Number(value.toPrecision(sigFigs)).toString()
  }
  const expStr = value.toExponential(Math.max(0, sigFigs - 1))
  const [mantissa, expRaw] = expStr.split('e')
  const exp = Number(expRaw)
  return `${mantissa} × 10${toSuperscript(exp)}`
}

export function toSuperscript(n: number): string {
  const map: Record<string, string> = {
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
  return String(n)
    .split('')
    .map((ch) => map[ch] ?? ch)
    .join('')
}

// ─── 1. Factors Affecting Reaction Rates ─────────────────────────────────────

export interface RateFactorInput {
  surfaceAreaFactor: number // 1 to 5
  concentrationFactor: number // 1 to 5
  tempC: number // 0 to 80
  eaKj: number // baseline activation energy in kJ/mol
  hasCatalyst: boolean
  catalystDeltaEaKj?: number
}

export interface RateFactorPreset {
  id: string
  labelZh: string
  badgeZh: string
  descriptionZh: string
  input: RateFactorInput
}

export const RATE_FACTOR_PRESETS: RateFactorPreset[] = [
  {
    id: 'baseline',
    labelZh: '常溫基準條件',
    badgeZh: '1.0× 基準',
    descriptionZh: '25 °C、一般塊狀固體（1× 接觸面積）、1× 濃度且無催化劑時的參考速率。',
    input: {
      surfaceAreaFactor: 1,
      concentrationFactor: 1,
      tempC: 25,
      eaKj: 55,
      hasCatalyst: false
    }
  },
  {
    id: 'arctic-squirrel',
    labelZh: '北極地松鼠冬眠（3 °C）',
    badgeZh: '極低溫減速',
    descriptionZh: '冬眠期間體溫降至約 3 °C，分子動能大幅下降，超過活化門檻的有效碰撞驟減，代謝速率慢了數倍。',
    input: {
      surfaceAreaFactor: 1,
      concentrationFactor: 1,
      tempC: 3,
      eaKj: 55,
      hasCatalyst: false
    }
  },
  {
    id: 'steel-wool-o2',
    labelZh: '鋼絲絨於純氧（100% O₂）',
    badgeZh: '高濃度加速',
    descriptionZh: '空氣僅含約 20% 氧氣；改用 100% 純氧等於將 O₂ 濃度提升 5 倍，碰撞頻率隨之暴增而劇烈燃燒。',
    input: {
      surfaceAreaFactor: 3,
      concentrationFactor: 5,
      tempC: 45,
      eaKj: 55,
      hasCatalyst: false
    }
  },
  {
    id: 'powder-medicine',
    labelZh: '磨碎藥粉 vs. 整顆藥錠',
    badgeZh: '表面積加速',
    descriptionZh: '固液異相反應受限於接觸面積；把藥錠磨成細粉可增加數倍表面積，加速溶解與吸收。',
    input: {
      surfaceAreaFactor: 4,
      concentrationFactor: 1,
      tempC: 37,
      eaKj: 55,
      hasCatalyst: false
    }
  },
  {
    id: 'catalyzed-h2o2',
    labelZh: '加入催化劑（降低 Ea）',
    badgeZh: '催化大幅加速',
    descriptionZh: '催化劑不改變溫度與濃度，卻能提供較低活化能的新途徑，讓原本緩慢的反應在室溫下瞬間湧出大量氣泡。',
    input: {
      surfaceAreaFactor: 1,
      concentrationFactor: 1,
      tempC: 25,
      eaKj: 55,
      hasCatalyst: true,
      catalystDeltaEaKj: 15
    }
  }
]

export function relativeCollisionRate(input: RateFactorInput) {
  const refTempK = 25 + 273.15
  const tempK = input.tempC + 273.15
  const deltaEa = input.hasCatalyst ? (input.catalystDeltaEaKj ?? 15) : 0
  const effectiveEaKj = Math.max(5, input.eaKj - deltaEa)

  const refFraction = Math.exp(-(input.eaKj * 1000) / (R_J_MOL_K * refTempK))
  const currentFraction = Math.exp(-(effectiveEaKj * 1000) / (R_J_MOL_K * tempK))

  const collisionFreqFactor = input.surfaceAreaFactor * input.concentrationFactor * Math.sqrt(tempK / refTempK)
  const energyFactor = currentFraction / refFraction
  const totalRateMultiplier = collisionFreqFactor * energyFactor

  return {
    tempK,
    effectiveEaKj,
    collisionFreqFactor,
    energyFactor,
    totalRateMultiplier,
    effectiveFraction: currentFraction
  }
}

// ─── 2. Reaction Rates, Tangents, Stoichiometry & Beer's Law ─────────────────

export interface KineticDataPoint {
  t: number
  c: number
}

export const CHLOROBUTANE_K = 2.0e-3 // s⁻¹ (first-order fit for C4H9Cl + H2O at standard condition)
export const CHLOROBUTANE_C0 = 0.1 // M

export const CHLOROBUTANE_DATA: KineticDataPoint[] = [
  { t: 0.0, c: 0.1 },
  { t: 50.0, c: 0.0905 },
  { t: 100.0, c: 0.082 },
  { t: 150.0, c: 0.0741 },
  { t: 200.0, c: 0.0671 },
  { t: 300.0, c: 0.0549 },
  { t: 400.0, c: 0.0448 },
  { t: 500.0, c: 0.0368 },
  { t: 800.0, c: 0.02 }
]

export function averageRate(c1: number, c2: number, t1: number, t2: number, isReactant = true): number {
  const dt = t2 - t1
  if (dt === 0) return 0
  const raw = (c2 - c1) / dt
  return isReactant ? -raw : raw
}

export function firstOrderConcentration(c0: number, k: number, t: number): number {
  return c0 * Math.exp(-k * Math.max(0, t))
}

export function firstOrderInstantRate(c0: number, k: number, t: number): number {
  return k * firstOrderConcentration(c0, k, t)
}

export interface StoichSpecies {
  id: string
  label: string
  coeff: number
  role: 'reactant' | 'product'
}

export interface StoichReactionPreset {
  id: string
  equation: string
  titleZh: string
  defaultRefSpeciesId: string
  defaultRefRate: number // M/s (positive magnitude)
  species: StoichSpecies[]
}

export const STOICH_REACTIONS: StoichReactionPreset[] = [
  {
    id: 'ozone',
    equation: '2 O₃(g) → 3 O₂(g)',
    titleZh: '臭氧分解為氧氣',
    defaultRefSpeciesId: 'O2',
    defaultRefRate: 6.0e-5,
    species: [
      { id: 'O3', label: 'O₃', coeff: 2, role: 'reactant' },
      { id: 'O2', label: 'O₂', coeff: 3, role: 'product' }
    ]
  },
  {
    id: 'hi',
    equation: '2 HI(g) → H₂(g) + I₂(g)',
    titleZh: '碘化氫熱分解',
    defaultRefSpeciesId: 'HI',
    defaultRefRate: 8.0e-4,
    species: [
      { id: 'HI', label: 'HI', coeff: 2, role: 'reactant' },
      { id: 'H2', label: 'H₂', coeff: 1, role: 'product' },
      { id: 'I2', label: 'I₂', coeff: 1, role: 'product' }
    ]
  },
  {
    id: 'ostwald',
    equation: '4 NH₃(g) + 5 O₂(g) → 4 NO(g) + 6 H₂O(g)',
    titleZh: '氨的催化氧化',
    defaultRefSpeciesId: 'NH3',
    defaultRefRate: 4.0e-3,
    species: [
      { id: 'NH3', label: 'NH₃', coeff: 4, role: 'reactant' },
      { id: 'O2', label: 'O₂', coeff: 5, role: 'reactant' },
      { id: 'NO', label: 'NO', coeff: 4, role: 'product' },
      { id: 'H2O', label: 'H₂O', coeff: 6, role: 'product' }
    ]
  }
]

export function stoichiometricRates(
  reaction: StoichReactionPreset,
  referenceSpeciesId: string,
  referenceRate: number
) {
  const refSpecies = reaction.species.find((s) => s.id === referenceSpeciesId) ?? reaction.species[0]!
  const normalizedRate = Math.max(0, referenceRate) / refSpecies.coeff
  const speciesRates = reaction.species.map((s) => ({
    ...s,
    rateMagnitude: normalizedRate * s.coeff,
    signedRate: s.role === 'reactant' ? -normalizedRate * s.coeff : normalizedRate * s.coeff
  }))
  return {
    normalizedRate,
    speciesRates
  }
}

export function beersLawAbsorbance(epsilon: number, pathLengthCm: number, concentrationM: number): number {
  return Math.max(0, epsilon * pathLengthCm * concentrationM)
}

export function beersLawConcentration(absorbance: number, epsilon: number, pathLengthCm: number): number {
  const denom = epsilon * pathLengthCm
  if (denom <= 0) return 0
  return Math.max(0, absorbance / denom)
}

// ─── 3. Rate Laws & Method of Initial Rates ─────────────────────────────────

export interface InitialRateTrial {
  trial: number
  cA: number
  cB: number
  rate: number
}

export interface InitialRateDataset {
  id: string
  equation: string
  titleZh: string
  labelA: string
  labelB: string
  orderA: number
  orderB: number
  k: number
  defaultPairA: [number, number] // 0-based indices comparing [A]
  defaultPairB: [number, number] // 0-based indices comparing [B]
  trials: InitialRateTrial[]
  insightZh: string
}

export const INITIAL_RATE_DATASETS: InitialRateDataset[] = [
  {
    id: 'nh4-no2',
    equation: 'NH₄⁺(aq) + NO₂⁻(aq) → N₂(g) + 2 H₂O(l)',
    titleZh: '銨離子與亞硝酸根反應',
    labelA: 'NH₄⁺',
    labelB: 'NO₂⁻',
    orderA: 1,
    orderB: 1,
    k: 2.7e-4,
    defaultPairA: [0, 1],
    defaultPairB: [3, 4],
    trials: [
      { trial: 1, cA: 0.01, cB: 0.2, rate: 5.4e-7 },
      { trial: 2, cA: 0.02, cB: 0.2, rate: 10.8e-7 },
      { trial: 3, cA: 0.04, cB: 0.2, rate: 21.5e-7 },
      { trial: 4, cA: 0.2, cB: 0.0202, rate: 10.8e-7 },
      { trial: 5, cA: 0.2, cB: 0.0404, rate: 21.6e-7 },
      { trial: 6, cA: 0.2, cB: 0.0808, rate: 43.3e-7 }
    ],
    insightZh: '固定 [NO₂⁻] 時，[NH₄⁺] 加倍則速率加倍（1 級）；固定 [NH₄⁺] 時，[NO₂⁻] 加倍則速率也加倍（1 級），總級數為 2 級。'
  },
  {
    id: 'abc-zero-order',
    equation: 'A + B → C',
    titleZh: '含零級反應物的合成實驗',
    labelA: 'A',
    labelB: 'B',
    orderA: 2,
    orderB: 0,
    k: 4.0e-3,
    defaultPairA: [0, 2],
    defaultPairB: [0, 1],
    trials: [
      { trial: 1, cA: 0.1, cB: 0.1, rate: 4.0e-5 },
      { trial: 2, cA: 0.1, cB: 0.2, rate: 4.0e-5 },
      { trial: 3, cA: 0.2, cB: 0.1, rate: 16.0e-5 }
    ],
    insightZh: '[B] 加倍時速率完全不變（零級！）；[A] 加倍時速率變為 4 倍（二級）。因此 B 不出現在速率定律中：Rate = k[A]²。'
  },
  {
    id: 'no-o2',
    equation: '2 NO(g) + O₂(g) → 2 NO₂(g)',
    titleZh: '一氧化氮氧化（總三級）',
    labelA: 'NO',
    labelB: 'O₂',
    orderA: 2,
    orderB: 1,
    k: 7.11e3,
    defaultPairA: [0, 1],
    defaultPairB: [1, 2],
    trials: [
      { trial: 1, cA: 0.0126, cB: 0.0125, rate: 1.41e-2 },
      { trial: 2, cA: 0.0252, cB: 0.0125, rate: 5.64e-2 },
      { trial: 3, cA: 0.0252, cB: 0.025, rate: 1.13e-1 }
    ],
    insightZh: '將 [NO] 加倍速率暴增 4 倍（2 級），將 [O₂] 加倍速率增為 2 倍（1 級），總反應級數為 2 + 1 = 3 級。'
  }
]

export function solveOrderFromPair(c1: number, c2: number, r1: number, r2: number): number {
  if (c1 <= 0 || c2 <= 0 || r1 <= 0 || r2 <= 0 || c1 === c2) return NaN
  return Math.log(r2 / r1) / Math.log(c2 / c1)
}

export function rateConstantUnit(overallOrder: number): string {
  const rounded = Math.round(overallOrder * 2) / 2
  if (rounded === 0) return 'M·s⁻¹'
  if (rounded === 1) return 's⁻¹'
  if (rounded === 2) return 'M⁻¹·s⁻¹'
  if (rounded === 3) return 'M⁻²·s⁻¹'
  if (rounded === 1.5) return 'M⁻¹/²·s⁻¹'
  const concExp = 1 - overallOrder
  if (concExp === 0) return 's⁻¹'
  if (Number.isInteger(concExp)) return `M${toSuperscript(concExp)}·s⁻¹`
  return `M^(${concExp})·s⁻¹`
}

export function computeRate(k: number, concA: number, orderA: number, concB: number, orderB: number): number {
  return k * Math.pow(Math.max(0, concA), orderA) * Math.pow(Math.max(0, concB), orderB)
}

export function particleBoxRelativeRate(countA: number, countB: number, orderA: number, orderB: number): number {
  return Math.pow(countA, orderA) * Math.pow(countB, orderB)
}

// ─── 4. Integrated Rate Laws & Linear Regression ─────────────────────────────

export interface RegressionResult {
  slope: number
  intercept: number
  r2: number
}

export function linearRegression(points: { x: number; y: number }[]): RegressionResult {
  const n = points.length
  if (n < 2) return { slope: 0, intercept: points[0]?.y ?? 0, r2: 1 }

  const sumX = points.reduce((acc, p) => acc + p.x, 0)
  const sumY = points.reduce((acc, p) => acc + p.y, 0)
  const meanX = sumX / n
  const meanY = sumY / n

  let num = 0
  let denX = 0
  let denY = 0
  for (const p of points) {
    const dx = p.x - meanX
    const dy = p.y - meanY
    num += dx * dy
    denX += dx * dx
    denY += dy * dy
  }

  const slope = denX === 0 ? 0 : num / denX
  const intercept = meanY - slope * meanX

  let ssRes = 0
  for (const p of points) {
    const pred = slope * p.x + intercept
    ssRes += (p.y - pred) ** 2
  }
  const r2 = denY === 0 ? 1 : Math.max(0, Math.min(1, 1 - ssRes / denY))

  return { slope, intercept, r2 }
}

export function concAtTime(order: ReactionOrder, c0: number, k: number, t: number): number {
  const time = Math.max(0, t)
  if (c0 <= 0) return 0
  if (order === 0) return Math.max(0, c0 - k * time)
  if (order === 1) return c0 * Math.exp(-k * time)
  return 1 / (1 / c0 + k * time)
}

export function timeToReachConc(order: ReactionOrder, c0: number, ct: number, k: number): number {
  if (c0 <= 0 || ct <= 0 || k <= 0 || ct >= c0) return 0
  if (order === 0) return (c0 - ct) / k
  if (order === 1) return -Math.log(ct / c0) / k
  return (1 / ct - 1 / c0) / k
}

export interface IntegratedDataset {
  id: string
  titleZh: string
  equation: string
  trueOrder: ReactionOrder
  concUnit: string
  timeUnit: string
  kDisplay: number
  kUnit: string
  points: { t: number; c: number }[]
  insightZh: string
}

export const INTEGRATED_DATASETS: IntegratedDataset[] = [
  {
    id: 'ch3nc-1st',
    titleZh: '異腈甲烷異構化（199 °C）',
    equation: 'CH₃NC(g) → CH₃CN(g)',
    trueOrder: 1,
    concUnit: 'kPa',
    timeUnit: 's',
    kDisplay: 5.1e-5,
    kUnit: 's⁻¹',
    points: [
      { t: 0, c: 20.0 },
      { t: 5000, c: 15.5 },
      { t: 10000, c: 12.0 },
      { t: 15000, c: 9.31 },
      { t: 20000, c: 7.21 },
      { t: 25000, c: 5.59 },
      { t: 30000, c: 4.33 }
    ],
    insightZh: '氣體定溫定容時分壓正比於濃度。只有 ln[P] 對 t 呈現完美直線，斜率 = −k = −5.1 × 10⁻⁵ s⁻¹，屬於一級反應。'
  },
  {
    id: 'no2-2nd',
    titleZh: '二氧化氮熱分解（300 °C）',
    equation: 'NO₂(g) → NO(g) + ½ O₂(g)',
    trueOrder: 2,
    concUnit: 'M',
    timeUnit: 's',
    kDisplay: 0.543,
    kUnit: 'M⁻¹·s⁻¹',
    points: [
      { t: 0.0, c: 0.01 },
      { t: 50.0, c: 0.00787 },
      { t: 100.0, c: 0.00649 },
      { t: 200.0, c: 0.00481 },
      { t: 300.0, c: 0.0038 }
    ],
    insightZh: '只有 1/[NO₂] 對 t 呈現直線（R² > 0.999），斜率為正值 +k = 0.543 M⁻¹·s⁻¹，證實對 NO₂ 為二級反應。'
  },
  {
    id: 'nh3-0th',
    titleZh: '固體表面催化分解（零級）',
    equation: '2 NH₃(g) → N₂(g) + 3 H₂(g)',
    trueOrder: 0,
    concUnit: 'M',
    timeUnit: 's',
    kDisplay: 2.0e-4,
    kUnit: 'M·s⁻¹',
    points: [
      { t: 0, c: 0.1 },
      { t: 100, c: 0.08 },
      { t: 200, c: 0.06 },
      { t: 300, c: 0.04 },
      { t: 400, c: 0.02 }
    ],
    insightZh: '當金屬表面被氣體分子完全覆蓋時，反應速率不受氣相濃度影響，[A] 對 t 直接是一條斜率為 −k 的直線。'
  }
]

export type PlotTransform = 'zero' | 'first' | 'second'

export function transformPointsForOrder(points: { t: number; c: number }[], transform: PlotTransform) {
  return points
    .filter((p) => (transform === 'zero' ? p.c >= 0 : p.c > 0))
    .map((p) => {
      if (transform === 'zero') return { x: p.t, y: p.c }
      if (transform === 'first') return { x: p.t, y: Math.log(p.c) }
      return { x: p.t, y: 1 / p.c }
    })
}

// ─── 5. Half-Life Across Reaction Orders ─────────────────────────────────────

export function halfLife(order: ReactionOrder, k: number, c0: number): number {
  if (k <= 0 || c0 <= 0) return Infinity
  if (order === 0) return c0 / (2 * k)
  if (order === 1) return LN2 / k
  return 1 / (k * c0)
}

export interface HalfLifeStep {
  step: number
  cStart: number
  cEnd: number
  duration: number
  cumulativeTime: number
  remainingPct: number
}

export function successiveHalfLives(order: ReactionOrder, k: number, c0: number, steps = 4): HalfLifeStep[] {
  const result: HalfLifeStep[] = []
  let currentC = c0
  let cumulative = 0
  for (let i = 1; i <= steps; i++) {
    const dt = halfLife(order, k, currentC)
    const nextC = currentC / 2
    cumulative += dt
    result.push({
      step: i,
      cStart: currentC,
      cEnd: nextC,
      duration: dt,
      cumulativeTime: cumulative,
      remainingPct: 100 / Math.pow(2, i)
    })
    currentC = nextC
  }
  return result
}

export interface HalfLifeRealWorldPreset {
  id: string
  nameZh: string
  formula: string
  k: number
  timeUnit: string
  halfLifeValue: number
  contextZh: string
}

export const HALF_LIFE_REAL_WORLD_PRESETS: HalfLifeRealWorldPreset[] = [
  {
    id: 'ch3br',
    nameZh: '溴甲烷（大氣降解）',
    formula: 'CH₃Br',
    k: 0.866,
    timeUnit: 'yr',
    halfLifeValue: 0.8,
    contextZh: '農業燻蒸劑進入低層大氣後與水氣反應，半衰期約 0.8 年，仍足以部分擴散至平流層破壞臭氧。'
  },
  {
    id: 'co60',
    nameZh: '鈷-60（癌症放射治療）',
    formula: '⁶⁰Co',
    k: 0.131,
    timeUnit: 'yr',
    halfLifeValue: 5.29,
    contextZh: '核衰變為典型一級反應；半衰期約 5.3 年，衰變速度比鐵-59 慢得多。'
  },
  {
    id: 'fe59',
    nameZh: '鐵-59（鐵代謝追蹤劑）',
    formula: '⁵⁹Fe',
    k: 1.55e-2,
    timeUnit: 'day',
    halfLifeValue: 44.7,
    contextZh: '用於醫療代謝追蹤，半衰期約 44.7 天，適合中短期臨床觀測。'
  },
  {
    id: 'antibiotic',
    nameZh: '體內抗生素代謝',
    formula: 'Antibiotic',
    k: 1.9e-2,
    timeUnit: 'min',
    halfLifeValue: 36.5,
    contextZh: 'k = 1.9 × 10⁻² min⁻¹ 時，每約 36 分鐘體內血藥濃度減半，是決定給藥間隔的關鍵依據。'
  },
  {
    id: 'c4h9cl',
    nameZh: '氯丁烷水解',
    formula: 'C₄H₉Cl',
    k: 2.04e-3,
    timeUnit: 's',
    halfLifeValue: 340,
    contextZh: '從 0.100 M 降至 0.050 M 需 340 s，再過 340 s 則降至 0.025 M。'
  }
]

// ─── 6. Collision Model, Activation Energy & Energy Distribution ─────────────

export function boltzmannFractionAboveEa(eaKj: number, tempK: number): number {
  if (tempK <= 0) return 0
  return Math.exp(-(eaKj * 1000) / (R_J_MOL_K * tempK))
}

export function reverseActivationEnergy(eaForwardKj: number, deltaEKj: number): number {
  return eaForwardKj - deltaEKj
}

// 3D Maxwell-Boltzmann kinetic energy distribution: f(E) = (2/sqrt(pi)) * (1/RT)^(3/2) * sqrt(E) * exp(-E/RT)
// Scaled in kJ/mol so integral over E in [0, inf) equals 1.
export function maxwellBoltzmannEnergyPdf(eKj: number, tempK: number): number {
  if (eKj <= 0 || tempK <= 0) return 0
  const rtKj = (R_J_MOL_K * tempK) / 1000
  const prefactor = (2 / Math.sqrt(Math.PI)) * Math.pow(1 / rtKj, 1.5)
  return prefactor * Math.sqrt(eKj) * Math.exp(-eKj / rtKj)
}

export function buildEnergyDistributionCurve(tempK: number, maxEKj: number, steps = 80): { e: number; p: number }[] {
  const pts: { e: number; p: number }[] = []
  for (let i = 0; i <= steps; i++) {
    const e = (maxEKj * i) / steps
    pts.push({ e, p: maxwellBoltzmannEnergyPdf(e, tempK) })
  }
  return pts
}

export function energyProfileCurve(eaForwardKj: number, deltaEKj: number, samples = 80): { x: number; y: number }[] {
  const reactantY = 0
  const peakY = eaForwardKj
  const productY = deltaEKj
  const peakX = 0.5
  const pts: { x: number; y: number }[] = []

  for (let i = 0; i <= samples; i++) {
    const x = i / samples
    let y: number
    if (x <= peakX) {
      const u = x / peakX
      const s = 3 * u * u - 2 * u * u * u
      y = reactantY + (peakY - reactantY) * s
    } else {
      const u = (x - peakX) / (1 - peakX)
      const s = 3 * u * u - 2 * u * u * u
      y = peakY + (productY - peakY) * s
    }
    pts.push({ x, y })
  }
  return pts
}

// ─── 7. Arrhenius Equation & Graphical Analysis ──────────────────────────────

export function arrheniusK(freqA: number, eaKj: number, tempK: number): number {
  if (tempK <= 0 || freqA <= 0) return 0
  return freqA * Math.exp(-(eaKj * 1000) / (R_J_MOL_K * tempK))
}

export function arrheniusTwoPointK(k1: number, t1K: number, t2K: number, eaKj: number): number {
  if (k1 <= 0 || t1K <= 0 || t2K <= 0) return 0
  const exponent = (eaKj * 1000) / R_J_MOL_K * (1 / t1K - 1 / t2K)
  return k1 * Math.exp(exponent)
}

export function arrheniusEaFromTwoPoints(k1: number, t1K: number, k2: number, t2K: number): number {
  if (k1 <= 0 || k2 <= 0 || t1K <= 0 || t2K <= 0 || t1K === t2K) return NaN
  return (R_J_MOL_K * Math.log(k2 / k1)) / (1 / t1K - 1 / t2K) / 1000
}

export interface ArrheniusDataPoint {
  tempC: number
  tempK: number
  k: number
}

export const CH3NC_ARRHENIUS_DATA: ArrheniusDataPoint[] = [
  { tempC: 189.7, tempK: 462.85, k: 2.52e-5 },
  { tempC: 198.9, tempK: 472.05, k: 5.25e-5 },
  { tempC: 230.3, tempK: 503.45, k: 6.3e-4 },
  { tempC: 251.2, tempK: 524.35, k: 3.16e-3 }
]

export function fitArrheniusPlot(data: { tempK: number; k: number }[]) {
  const transformed = data.map((d) => ({
    x: 1 / d.tempK,
    y: Math.log(d.k),
    tempK: d.tempK,
    k: d.k
  }))
  const reg = linearRegression(transformed.map((p) => ({ x: p.x, y: p.y })))
  const eaKj = (-reg.slope * R_J_MOL_K) / 1000
  const lnA = reg.intercept
  const freqA = Math.exp(lnA)
  return {
    eaKj,
    lnA,
    freqA,
    slope: reg.slope,
    r2: reg.r2,
    points: transformed
  }
}

// ─── 8. Reaction Mechanisms & Rate-Determining Step ──────────────────────────

export interface MechanismStep {
  label: string
  equation: string
  molecularity: '單分子（Unimolecular）' | '雙分子（Bimolecular）' | '三分子（Termolecular）'
  speed: 'slow' | 'fast' | 'fast-eq'
  rateExpr: string
}

export interface MechanismPreset {
  id: string
  titleZh: string
  overallEquation: string
  experimentalRateLaw: string
  intermediate: string
  mechanismTypeZh: string
  steps: MechanismStep[]
  derivationSteps: string[]
  noteZh: string
}

export const MECHANISM_PRESETS: MechanismPreset[] = [
  {
    id: 'no2-co',
    titleZh: '慢第一步：NO₂ 與 CO 反應（低溫）',
    overallEquation: 'NO₂(g) + CO(g) → NO(g) + CO₂(g)',
    experimentalRateLaw: 'Rate = k[NO₂]²',
    intermediate: 'NO₃(g)',
    mechanismTypeZh: '第一步為速率決定步驟',
    steps: [
      {
        label: '步驟 1',
        equation: 'NO₂(g) + NO₂(g) → NO₃(g) + NO(g)',
        molecularity: '雙分子（Bimolecular）',
        speed: 'slow',
        rateExpr: 'Rate₁ = k₁[NO₂]²'
      },
      {
        label: '步驟 2',
        equation: 'NO₃(g) + CO(g) → NO₂(g) + CO₂(g)',
        molecularity: '雙分子（Bimolecular）',
        speed: 'fast',
        rateExpr: 'Rate₂ = k₂[NO₃][CO]'
      }
    ],
    derivationSteps: [
      '檢驗加總：2 NO₂ + NO₃ + CO → NO₂ + NO₃ + NO + CO₂，消去兩側的 NO₃ 與 1 個 NO₂，得總反應 NO₂ + CO → NO + CO₂。',
      '識別中間產物：NO₃ 在步驟 1 生成、在步驟 2 被消耗，不出現在總反應式中。',
      '步驟 1 為慢步驟（速率決定步驟），其基本反應速率定律直接決定總反應速率：Rate = k₁[NO₂]²。',
      'CO 參與的是後續快步驟，因此不會出現在速率定律中（對 CO 為零級），與實驗完全吻合！'
    ],
    noteZh: '若把 CO 濃度加倍，對總反應速率完全沒有影響，因為真正的瓶頸在步驟 1 兩個 NO₂ 分子的碰撞。'
  },
  {
    id: 'n2o-decomp',
    titleZh: '慢第一步：笑氣（N₂O）分解',
    overallEquation: '2 N₂O(g) → 2 N₂(g) + O₂(g)',
    experimentalRateLaw: 'Rate = k[N₂O]',
    intermediate: 'O(g)',
    mechanismTypeZh: '第一步為單分子慢步驟',
    steps: [
      {
        label: '步驟 1',
        equation: 'N₂O(g) → N₂(g) + O(g)',
        molecularity: '單分子（Unimolecular）',
        speed: 'slow',
        rateExpr: 'Rate₁ = k₁[N₂O]'
      },
      {
        label: '步驟 2',
        equation: 'N₂O(g) + O(g) → N₂(g) + O₂(g)',
        molecularity: '雙分子（Bimolecular）',
        speed: 'fast',
        rateExpr: 'Rate₂ = k₂[N₂O][O]'
      }
    ],
    derivationSteps: [
      '加總兩步驟並消去中間產物 O(g)，得到總反應 2 N₂O(g) → 2 N₂(g) + O₂(g)。',
      '雖然總方程式係數為 2，但慢步驟 1 僅涉及單一 N₂O 分子裂解（單分子反應）。',
      '因此預測的總速率定律為一級反應：Rate = k₁[N₂O]。'
    ],
    noteZh: '這正解釋了為何「總方程式的係數不能直接當作速率定律的次方」。'
  },
  {
    id: 'no-br2-nobr2',
    titleZh: '快平衡第一步：路徑 A（經由 NOBr₂）',
    overallEquation: '2 NO(g) + Br₂(g) → 2 NOBr(g)',
    experimentalRateLaw: 'Rate = k[NO]²[Br₂]',
    intermediate: 'NOBr₂(g)',
    mechanismTypeZh: '第二步為速率決定步驟（前步快平衡）',
    steps: [
      {
        label: '步驟 1',
        equation: 'NO(g) + Br₂(g) ⇌ NOBr₂(g)',
        molecularity: '雙分子（Bimolecular）',
        speed: 'fast-eq',
        rateExpr: 'k₁[NO][Br₂] = k₋₁[NOBr₂]'
      },
      {
        label: '步驟 2',
        equation: 'NOBr₂(g) + NO(g) → 2 NOBr(g)',
        molecularity: '雙分子（Bimolecular）',
        speed: 'slow',
        rateExpr: 'Rate = k₂[NOBr₂][NO]'
      }
    ],
    derivationSteps: [
      '慢步驟 2 決定總速率：Rate = k₂[NOBr₂][NO]，但式子中含有無法直接測量的不穩定中間產物 [NOBr₂]。',
      '由於步驟 2 很慢，快步驟 1 的正逆反應迅速達成動態平衡：k₁[NO][Br₂] = k₋₁[NOBr₂]。',
      '解出中間產物濃度：[NOBr₂] = (k₁ / k₋₁)[NO][Br₂]。',
      '代回慢步驟速率定律：Rate = k₂(k₁ / k₋₁)[NO][Br₂][NO] = k[NO]²[Br₂]，其中實驗常數 k = k₂k₁/k₋₁！'
    ],
    noteZh: '不需要發生機率極低的三分子同時碰撞（2 NO + Br₂），僅靠兩個雙分子步驟也能產生三級速率定律。'
  },
  {
    id: 'no-br2-n2o2',
    titleZh: '快平衡第一步：路徑 B（經由 N₂O₂ 替代機構）',
    overallEquation: '2 NO(g) + Br₂(g) → 2 NOBr(g)',
    experimentalRateLaw: 'Rate = k[NO]²[Br₂]',
    intermediate: 'N₂O₂(g)',
    mechanismTypeZh: '第二步為速率決定步驟（替代假說）',
    steps: [
      {
        label: '步驟 1',
        equation: 'NO(g) + NO(g) ⇌ N₂O₂(g)',
        molecularity: '雙分子（Bimolecular）',
        speed: 'fast-eq',
        rateExpr: 'k₁[NO]² = k₋₁[N₂O₂]'
      },
      {
        label: '步驟 2',
        equation: 'N₂O₂(g) + Br₂(g) → 2 NOBr(g)',
        molecularity: '雙分子（Bimolecular）',
        speed: 'slow',
        rateExpr: 'Rate = k₂[N₂O₂][Br₂]'
      }
    ],
    derivationSteps: [
      '由慢步驟 2 寫出速率：Rate = k₂[N₂O₂][Br₂]。',
      '利用快平衡步驟 1：k₁[NO]² = k₋₁[N₂O₂] ⇒ [N₂O₂] = (k₁ / k₋₁)[NO]²。',
      '代回慢步驟：Rate = k₂(k₁ / k₋₁)[NO]²[Br₂] = k[NO]²[Br₂]。',
      '結論：路徑 A 與路徑 B 預測出完全相同的速率定律！'
    ],
    noteZh: '科學方法的重要精神：我們無法僅靠速率定律「證明」某個機構絕對正確，只能說它「與實驗一致」；欲區分路徑 A 與 B，必須設計實驗偵測中間產物是 NOBr₂ 還是 N₂O₂。'
  }
]

export function tollPlazaThroughput(rateA: number, rateB: number) {
  const safeA = Math.max(0.1, rateA)
  const safeB = Math.max(0.1, rateB)
  const overallThroughput = Math.min(safeA, safeB)
  const bottleneck: 'A' | 'B' | 'balanced' =
    Math.abs(safeA - safeB) < 0.05 ? 'balanced' : safeA < safeB ? 'A' : 'B'
  const intermediateAccumulation = bottleneck === 'B' ? Math.min(100, Math.round(((safeA - safeB) / safeA) * 100)) : 0
  return {
    overallThroughput,
    bottleneck,
    intermediateAccumulation
  }
}

export function twoStepEnergyProfile(ea1: number, deltaE1: number, ea2: number, deltaE2: number) {
  const reactantY = 0
  const peak1Y = ea1
  const intermediateY = deltaE1
  const peak2Y = intermediateY + ea2
  const productY = intermediateY + deltaE2

  // Overall RDS corresponds to the highest transition state relative to reactants
  // (and compares individual barriers when intermediate energy differs)
  const rdsStep: 1 | 2 = peak1Y >= peak2Y ? 1 : 2

  const anchors = [
    { x: 0.0, y: reactantY },
    { x: 0.25, y: peak1Y },
    { x: 0.5, y: intermediateY },
    { x: 0.75, y: peak2Y },
    { x: 1.0, y: productY }
  ]

  const curve: { x: number; y: number }[] = []
  const segSamples = 24
  for (let s = 0; s < anchors.length - 1; s++) {
    const p0 = anchors[s]!
    const p1 = anchors[s + 1]!
    const startIdx = s === 0 ? 0 : 1
    for (let i = startIdx; i <= segSamples; i++) {
      const u = i / segSamples
      const smooth = 3 * u * u - 2 * u * u * u
      curve.push({
        x: p0.x + (p1.x - p0.x) * u,
        y: p0.y + (p1.y - p0.y) * smooth
      })
    }
  }

  return {
    reactantY,
    peak1Y,
    intermediateY,
    peak2Y,
    productY,
    rdsStep,
    curve
  }
}

// ─── 9. Catalysis & Enzymes ──────────────────────────────────────────────────

export function catalyticRateBoost(eaUncatKj: number, eaCatKj: number, tempK: number): number {
  if (tempK <= 0) return 1
  const deltaEa = eaUncatKj - eaCatKj
  return Math.exp((deltaEa * 1000) / (R_J_MOL_K * tempK))
}

export function requiredDeltaEaForBoost(boostFactor: number, tempK: number): number {
  if (boostFactor <= 0 || tempK <= 0) return 0
  return (R_J_MOL_K * tempK * Math.log(boostFactor)) / 1000
}

export interface HeterogeneousStep {
  step: number
  titleZh: string
  detailZh: string
}

export const HETEROGENEOUS_HYDROGENATION_STEPS: HeterogeneousStep[] = [
  {
    step: 1,
    titleZh: '吸附（Adsorption）',
    detailZh: '氣態乙烯（C₂H₄）與氫氣（H₂）分子結合至金屬（Pt、Pd 或 Ni）表面具備未飽合鍵結力的活性位置。'
  },
  {
    step: 2,
    titleZh: 'H–H 鍵斷裂與表面遷移',
    detailZh: '吸附後的 H–H 共價鍵斷裂，產生兩個能沿著金屬表面自由移動的氫原子。'
  },
  {
    step: 3,
    titleZh: '形成乙基中間體（C₂H₅）',
    detailZh: '第一個氫原子碰撞吸附中的乙烯，破壞 C=C 中的 π 鍵形成 C–H 鍵，留下以弱 σ 鍵暫時連於金屬表面的乙基中間體。'
  },
  {
    step: 4,
    titleZh: '第二個氫原子接近',
    detailZh: '另一側碳原子接觸到遷移過來的第二個氫原子，準備形成第六個 C–H σ 鍵。'
  },
  {
    step: 5,
    titleZh: '脫附（Desorption）',
    detailZh: '生成穩定的乙烷分子（C₂H₆），從金屬表面脫離回到氣相，空出活性位供下一組反應物使用。'
  }
]
