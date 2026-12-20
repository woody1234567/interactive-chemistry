/**
 * Chapter 15 — Chemical Equilibrium (化學平衡)
 * Pure TypeScript deterministic chemistry models, constants, formatters & SVG helpers.
 * Standard pressure convention: P° = 1 bar = 100 kPa (IUPAC).
 */

export const R_BAR = 0.08314 // L·bar/(mol·K)
export const R_ATM = 0.08206 // L·atm/(mol·K)
export const R_KPA = 8.314 // L·kPa/(mol·K)
export const R_J = 8.314 // J/(mol·K)
export const MOLAR_MASS_C = 12.011 // g/mol

export type EqPressureUnit = 'bar' | 'atm' | 'kPa'

export function getGasConstant(unit: EqPressureUnit): number {
  if (unit === 'atm') return R_ATM
  if (unit === 'kPa') return R_KPA
  return R_BAR
}

/**
 * Format very small or very large numbers cleanly in scientific notation or fixed decimals.
 */
export function formatK(value: number): string {
  if (!Number.isFinite(value)) return '∞'
  if (value === 0) return '0'
  const abs = Math.abs(value)
  if (abs >= 0.01 && abs < 1000) {
    if (abs >= 100) return value.toFixed(1)
    if (abs >= 10) return value.toFixed(2)
    if (abs >= 1) return value.toFixed(2)
    return value.toFixed(3)
  }
  const exp = Math.floor(Math.log10(abs))
  const mantissa = value / Math.pow(10, exp)
  return `${mantissa.toFixed(2)} × 10^${exp}`
}

/**
 * Format scientific notation parts for clean HTML <sup> rendering.
 */
export function formatKParts(value: number): { mantissa: string; exp: number | null } {
  if (!Number.isFinite(value)) return { mantissa: '∞', exp: null }
  if (value === 0) return { mantissa: '0', exp: null }
  const abs = Math.abs(value)
  if (abs >= 0.01 && abs < 1000) {
    if (abs >= 10) return { mantissa: value.toFixed(1), exp: null }
    if (abs >= 1) return { mantissa: value.toFixed(2), exp: null }
    return { mantissa: value.toFixed(3), exp: null }
  }
  const exp = Math.floor(Math.log10(abs))
  const mantissa = value / Math.pow(10, exp)
  return { mantissa: mantissa.toFixed(2), exp }
}

// ── 1. Dynamic Equilibrium Kinetic Simulation: N2O4(g) ⇌ 2 NO2(g) ──

export interface EquilibriumStepPoint {
  t: number
  n2o4: number
  no2: number
  rateF: number
  rateR: number
}

export interface EquilibriumSimulationResult {
  points: EquilibriumStepPoint[]
  kc: number
  eqN2O4: number
  eqNO2: number
  eqRate: number
  tMax: number
  maxConc: number
  maxRate: number
}

/**
 * Deterministic RK4 ODE integration for the elementary reversible reaction:
 *   N2O4(g) ⇌ 2 NO2(g)
 *   d[N2O4]/dt = -kf[N2O4] + kr[NO2]^2
 *   d[NO2]/dt  = +2 kf[N2O4] - 2 kr[NO2]^2
 */
export function simulateN2O4Equilibrium(
  initN2O4: number,
  initNO2: number,
  kf: number,
  kr: number,
  tMax = 12,
  steps = 240
): EquilibriumSimulationResult {
  const safeInitA = Math.max(0, initN2O4)
  const safeInitB = Math.max(0, initNO2)
  const safeKf = Math.max(0.01, kf)
  const safeKr = Math.max(0.05, kr)
  const kc = safeKf / safeKr

  // Total N2O4-equivalent moles (conserved: C = [N2O4] + 0.5 [NO2])
  const totalEquiv = safeInitA + 0.5 * safeInitB

  // Exact analytical equilibrium concentration:
  // kr * [NO2]^2 + 0.5 * kf * [NO2] - kf * C = 0
  const qa = safeKr
  const qb = 0.5 * safeKf
  const qc = -safeKf * totalEquiv
  const eqNO2 = totalEquiv > 0 ? (-qb + Math.sqrt(Math.max(0, qb * qb - 4 * qa * qc))) / (2 * qa) : 0
  const eqN2O4 = Math.max(0, totalEquiv - 0.5 * eqNO2)
  const eqRate = safeKf * eqN2O4

  const dt = tMax / steps
  const points: EquilibriumStepPoint[] = []
  let a = safeInitA
  let b = safeInitB

  const deriv = (ca: number, cb: number) => {
    const r = safeKf * Math.max(0, ca) - safeKr * Math.max(0, cb) * Math.max(0, cb)
    return { da: -r, db: 2 * r }
  }

  let maxConc = Math.max(safeInitA, safeInitB, eqN2O4, eqNO2, 0.05)
  let maxRate = Math.max(safeKf * safeInitA, safeKr * safeInitB * safeInitB, eqRate, 0.01)

  for (let i = 0; i <= steps; i++) {
    const t = i * dt
    const rateF = safeKf * a
    const rateR = safeKr * b * b
    points.push({ t, n2o4: a, no2: b, rateF, rateR })
    if (a > maxConc) maxConc = a
    if (b > maxConc) maxConc = b
    if (rateF > maxRate) maxRate = rateF
    if (rateR > maxRate) maxRate = rateR

    if (i < steps) {
      // RK4 with small sub-steps for stability at high kr
      const sub = 8
      const h = dt / sub
      for (let s = 0; s < sub; s++) {
        const k1 = deriv(a, b)
        const k2 = deriv(a + 0.5 * h * k1.da, b + 0.5 * h * k1.db)
        const k3 = deriv(a + 0.5 * h * k2.da, b + 0.5 * h * k2.db)
        const k4 = deriv(a + h * k3.da, b + h * k3.db)
        a = Math.max(0, a + (h / 6) * (k1.da + 2 * k2.da + 2 * k3.da + k4.da))
        b = Math.max(0, b + (h / 6) * (k1.db + 2 * k2.db + 2 * k3.db + k4.db))
        // Enforce exact mass conservation
        b = Math.max(0, 2 * (totalEquiv - a))
      }
    }
  }

  return {
    points,
    kc,
    eqN2O4,
    eqNO2,
    eqRate,
    tMax,
    maxConc,
    maxRate
  }
}

// ── 2. Empirical N2O4 ⇌ 2 NO2 Dataset & Kc / Kp Conversion ──

export interface N2O4ExperimentRow {
  id: number
  initN2O4: number
  initNO2: number
  eqN2O4: number
  eqNO2: number
}

export const N2O4_EXPERIMENTS_100C: N2O4ExperimentRow[] = [
  { id: 1, initN2O4: 0.0, initNO2: 0.02, eqN2O4: 0.0014, eqNO2: 0.0172 },
  { id: 2, initN2O4: 0.0, initNO2: 0.03, eqN2O4: 0.0028, eqNO2: 0.0243 },
  { id: 3, initN2O4: 0.0, initNO2: 0.04, eqN2O4: 0.00452, eqNO2: 0.031 },
  { id: 4, initN2O4: 0.02, initNO2: 0.0, eqN2O4: 0.00452, eqNO2: 0.031 }
]

export function calculateKcFromN2O4(eqN2O4: number, eqNO2: number): number {
  return (eqNO2 * eqNO2) / eqN2O4
}

export interface GasReactionPreset {
  id: string
  equation: string
  label: string
  gasReactants: number
  gasProducts: number
  deltaN: number
  defaultKc: number
  defaultTempK: number
  note: string
}

export const KC_KP_PRESETS: GasReactionPreset[] = [
  {
    id: 'haber',
    equation: 'N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)',
    label: '哈伯法合成氨',
    gasReactants: 4,
    gasProducts: 2,
    deltaN: -2,
    defaultKc: 9.6,
    defaultTempK: 573,
    note: '氣體莫耳數從 4 減為 2（Δn = −2），在 1 bar 標準下 Kp 遠小於 Kc。'
  },
  {
    id: 'n2o4',
    equation: 'N₂O₄(g) ⇌ 2 NO₂(g)',
    label: 'N₂O₄ 解離',
    gasReactants: 1,
    gasProducts: 2,
    deltaN: 1,
    defaultKc: 0.212,
    defaultTempK: 373,
    note: '氣體莫耳數從 1 增為 2（Δn = +1），Kp = Kc(RT)。'
  },
  {
    id: 'hi',
    equation: '2 HI(g) ⇌ H₂(g) + I₂(g)',
    label: 'HI 分解',
    gasReactants: 2,
    gasProducts: 2,
    deltaN: 0,
    defaultKc: 0.022,
    defaultTempK: 763,
    note: '兩側氣體莫耳數相等（Δn = 0），(RT)⁰ = 1，故任何壓力單位下 Kp = Kc！'
  },
  {
    id: 'caco3',
    equation: 'CaCO₃(s) ⇌ CaO(s) + CO₂(g)',
    label: '碳酸鈣熱分解（異相）',
    gasReactants: 0,
    gasProducts: 1,
    deltaN: 1,
    defaultKc: 0.0108,
    defaultTempK: 1173,
    note: '計算 Δn 時忽略純固體 CaCO₃(s) 與 CaO(s)，只計算氣體 CO₂(g)（Δn = 1 − 0 = +1）。'
  },
  {
    id: 'nico4',
    equation: 'Ni(CO)₄(g) ⇌ Ni(s) + 4 CO(g)',
    label: '四羰基鎳分解',
    gasReactants: 1,
    gasProducts: 4,
    deltaN: 3,
    defaultKc: 0.0025,
    defaultTempK: 300,
    note: '忽略固體 Ni(s)，Δn = 4 − 1 = +3，因此 Kp/Kc 比值隨溫度三次方急遽放大。'
  }
]

/**
 * Converts Kc (mol/L) to Kp (using standard state P° = 1 bar / 1 atm, or raw kPa if specified).
 * Note: For thermodynamic dimensionless Kp referenced to 1 bar, use unit = 'bar' (R = 0.08314).
 */
export function convertKcToKp(kc: number, tempK: number, deltaN: number, unit: EqPressureUnit = 'bar'): number {
  const R = getGasConstant(unit)
  return kc * Math.pow(R * tempK, deltaN)
}

export function convertKpToKc(kp: number, tempK: number, deltaN: number, unit: EqPressureUnit = 'bar'): number {
  const R = getGasConstant(unit)
  return kp / Math.pow(R * tempK, deltaN)
}

// ── 3. Magnitude of K & Particle Box Calculation ──

export function particleBoxCountsFromLogK(logK: number, totalParticles = 24): { reactants: number; products: number; kApprox: number } {
  // Simple reversible A ⇌ B where K = [B]/[A] = products / reactants
  const k = Math.pow(10, logK)
  const rawProd = (totalParticles * k) / (1 + k)
  const products = Math.min(totalParticles, Math.max(0, Math.round(rawProd)))
  const reactants = totalParticles - products
  return { reactants, products, kApprox: k }
}

export interface KDirectionClassification {
  position: 'right' | 'balanced' | 'left'
  label: string
  description: string
}

export function classifyMagnitudeOfK(k: number): KDirectionClassification {
  if (k > 10) {
    return {
      position: 'right',
      label: '平衡向右偏移（產物主導）',
      description: '產物濃度明顯高於反應物，幾乎可視為傾向完成。'
    }
  }
  if (k < 0.1) {
    return {
      position: 'left',
      label: '平衡向左偏移（反應物主導）',
      description: '反應物佔壓倒性多數，僅有極少量轉化為產物。'
    }
  }
  return {
    position: 'balanced',
    label: '相當均衡（反應物與產物共存）',
    description: '反應物與產物處於相近的數量級，兩者都不可忽略。'
  }
}

// ── 4. Manipulating Equilibrium Constants (Reverse, Scale, Combine) ──

export function manipulateK(baseK: number, reversed: boolean, factor: number): number {
  const effectiveK = reversed ? 1 / baseK : baseK
  return Math.pow(effectiveK, factor)
}

export function combineK(kValues: number[]): number {
  return kValues.reduce((acc, k) => acc * k, 1)
}

// ── 5. Reaction Quotient Q & Direction Prediction ──

export type ShiftDirection = 'right' | 'left' | 'equilibrium'

export function compareQandK(q: number, k: number, relTolerance = 0.02): {
  direction: ShiftDirection
  label: string
  summary: string
} {
  if (k <= 0) {
    return { direction: 'equilibrium', label: '無法比較', summary: '平衡常數 K 必須為正值。' }
  }
  const ratio = q / k
  if (Math.abs(ratio - 1) <= relTolerance) {
    return {
      direction: 'equilibrium',
      label: 'Q = K（已達平衡）',
      summary: '正逆反應速率相等，淨反應方向為零，各物種濃度不再改變。'
    }
  }
  if (q < k) {
    return {
      direction: 'right',
      label: 'Q < K（向右進行 →）',
      summary: '產物偏少、反應物偏多；反應會消耗反應物並生成更多產物，直到 Q 增大至等於 K。'
    }
  }
  return {
    direction: 'left',
    label: 'Q > K（向左進行 ←）',
    summary: '產物偏多、反應物偏少；逆反應占優勢，將產物轉回反應物，直到 Q 縮小至等於 K。'
  }
}

export function reactionQuotientHaber(nN2: number, nH2: number, nNH3: number, volumeL: number): number {
  const v = Math.max(0.05, volumeL)
  const cN2 = nN2 / v
  const cH2 = nH2 / v
  const cNH3 = nNH3 / v
  const denom = cN2 * Math.pow(cH2, 3)
  if (denom <= 0) return Number.POSITIVE_INFINITY
  return (cNH3 * cNH3) / denom
}

export function reactionQuotientHI(nH2: number, nI2: number, nHI: number, volumeL: number): number {
  const v = Math.max(0.05, volumeL)
  const cH2 = nH2 / v
  const cI2 = nI2 / v
  const cHI = nHI / v
  const denom = cH2 * cI2
  if (denom <= 0) return Number.POSITIVE_INFINITY
  return (cHI * cHI) / denom
}

export function reactionQuotientCOCl2(nCOCl2: number, nCO: number, nCl2: number, volumeL: number): number {
  const v = Math.max(0.05, volumeL)
  const cCOCl2 = nCOCl2 / v
  const cCO = nCO / v
  const cCl2 = nCl2 / v
  if (cCOCl2 <= 0) return Number.POSITIVE_INFINITY
  return (cCO * cCl2) / cCOCl2
}

// ── 6. ICE Table & Quadratic Equilibrium Solvers ──

export interface QuadraticResult {
  a: number
  b: number
  c: number
  discriminant: number
  root1: number
  root2: number
  validRoot: number
  rejectedRoot: number
}

export function solveQuadratic(a: number, b: number, c: number): { root1: number; root2: number; discriminant: number } {
  const disc = b * b - 4 * a * c
  if (disc < 0) {
    return { root1: Number.NaN, root2: Number.NaN, discriminant: disc }
  }
  const sqrtD = Math.sqrt(disc)
  if (Math.abs(a) < 1e-12) {
    const lin = -c / b
    return { root1: lin, root2: Number.NaN, discriminant: disc }
  }
  const r1 = (-b + sqrtD) / (2 * a)
  const r2 = (-b - sqrtD) / (2 * a)
  return { root1: Math.min(r1, r2), root2: Math.max(r1, r2), discriminant: disc }
}

/**
 * Case 1: H2(g) + I2(g) ⇌ 2 HI(g)
 * Given initial [H2]0, [I2]0, [HI]0 and equilibrium [HI]_eq, compute ICE row & Kc.
 */
export function solveH2I2FromEqHI(initH2: number, initI2: number, initHI: number, eqHI: number) {
  const deltaHI = eqHI - initHI
  const x = deltaHI / 2 // positive when shifting right
  const eqH2 = initH2 - x
  const eqI2 = initI2 - x
  const valid = eqH2 > 0 && eqI2 > 0 && eqHI >= 0
  const kc = valid ? (eqHI * eqHI) / (eqH2 * eqI2) : Number.NaN
  return {
    changeH2: -x,
    changeI2: -x,
    changeHI: deltaHI,
    eqH2,
    eqI2,
    eqHI,
    kc,
    valid
  }
}

/**
 * Case 2: H2(g) + I2(g) ⇌ 2 HI(g)
 * Given Kc and initial [H2]0, [I2]0, [HI]0, solve quadratic for x (shift to right):
 *   (initHI + 2x)^2 / ((initH2 - x)(initI2 - x)) = Kc
 *   (4 - Kc)x^2 + (4*initHI + Kc*(initH2 + initI2))x + (initHI^2 - Kc*initH2*initI2) = 0
 * We multiply by -1 when (4 - Kc) < 0 so leading coefficient a is positive for clean parabola display.
 */
export function solveH2I2Quadratic(initH2: number, initI2: number, initHI: number, kc: number): QuadraticResult & {
  eqH2: number
  eqI2: number
  eqHI: number
  xMin: number
  xMax: number
  qInit: number
  checkK: number
} {
  const rawA = 4 - kc
  const rawB = 4 * initHI + kc * (initH2 + initI2)
  const rawC = initHI * initHI - kc * initH2 * initI2

  const sign = rawA < 0 ? -1 : 1
  const a = sign * rawA
  const b = sign * rawB
  const c = sign * rawC

  const xMin = -initHI / 2
  const xMax = Math.min(initH2, initI2)
  const qInit = initH2 > 0 && initI2 > 0 ? (initHI * initHI) / (initH2 * initI2) : Number.POSITIVE_INFINITY

  if (Math.abs(a) < 1e-12) {
    // Special case Kc = 4 (linear)
    const x = -c / b
    const eqH2 = initH2 - x
    const eqI2 = initI2 - x
    const eqHI = initHI + 2 * x
    return {
      a: 0,
      b,
      c,
      discriminant: b * b,
      root1: x,
      root2: x,
      validRoot: x,
      rejectedRoot: Number.NaN,
      eqH2,
      eqI2,
      eqHI,
      xMin,
      xMax,
      qInit,
      checkK: (eqHI * eqHI) / (eqH2 * eqI2)
    }
  }

  const { root1, root2, discriminant } = solveQuadratic(a, b, c)
  const r1Valid = root1 >= xMin - 1e-9 && root1 <= xMax + 1e-9
  const validRoot = r1Valid ? root1 : root2
  const rejectedRoot = r1Valid ? root2 : root1

  const eqH2 = Math.max(0, initH2 - validRoot)
  const eqI2 = Math.max(0, initI2 - validRoot)
  const eqHI = Math.max(0, initHI + 2 * validRoot)
  const checkK = eqH2 > 0 && eqI2 > 0 ? (eqHI * eqHI) / (eqH2 * eqI2) : Number.NaN

  return {
    a,
    b,
    c,
    discriminant,
    root1,
    root2,
    validRoot,
    rejectedRoot,
    eqH2,
    eqI2,
    eqHI,
    xMin,
    xMax,
    qInit,
    checkK
  }
}

/**
 * Case 3: Heterogeneous Water Gas Reaction
 *   C(s) + H2O(g) ⇌ CO(g) + H2(g), Kp = 14.3 at 800 °C (1073 K)
 *   x^2 / (P_H2O_0 - x) = Kp  =>  x^2 + Kp*x - Kp*P_H2O_0 = 0
 */
export function solveWaterGasEquilibrium(nH2O: number, volumeL: number, tempK = 1073, kp = 14.3) {
  const pH2OInit = (nH2O * R_BAR * tempK) / volumeL // bar
  const a = 1
  const b = kp
  const c = -kp * pH2OInit
  const { root1, root2, discriminant } = solveQuadratic(a, b, c)
  const validX = root2 // positive root
  const pCO = validX
  const pH2 = validX
  const pH2OEq = Math.max(0, pH2OInit - validX)
  const pTotal = pH2OEq + pCO + pH2
  const minMolesC = (validX * volumeL) / (R_BAR * tempK)
  const minMassC = minMolesC * MOLAR_MASS_C

  return {
    pH2OInit,
    a,
    b,
    c,
    discriminant,
    validX,
    rejectedX: root1,
    pH2OEq,
    pCO,
    pH2,
    pTotal,
    minMolesC,
    minMassC
  }
}

// ── 7. Le Châtelier's Principle & Kinetic/Arrhenius Connection ──

/**
 * Van 't Hoff relation for K(T) given reference (T1, K1) and ΔH° (kJ/mol).
 * ln(K2 / K1) = -(ΔH° / R) * (1/T2 - 1/T1)
 */
export function vantHoffK(kRef: number, tRefK: number, deltaHKJ: number, targetTK: number): number {
  const exponent = (-(deltaHKJ * 1000) / R_J) * (1 / targetTK - 1 / tRefK)
  return kRef * Math.exp(exponent)
}

/**
 * Cobalt(II) complex endothermic equilibrium fraction (blue CoCl4^2-).
 * Heat + Co(H2O)6^2+ (pink) + 4 Cl^- ⇌ CoCl4^2- (blue) + 6 H2O  (ΔH > 0)
 * Maps 0 °C (mostly pink) -> 50 °C (violet/purple) -> 100 °C (deep blue).
 */
export function cobaltComplexState(tempC: number): {
  blueFraction: number
  pinkFraction: number
  kRel: number
  colorHex: string
  label: string
} {
  const clamped = Math.max(0, Math.min(100, tempC))
  const tempK = clamped + 273.15
  // Effective ΔH ≈ 48 kJ/mol, K = 1 at 50 °C (323.15 K)
  const kRel = vantHoffK(1, 323.15, 48, tempK)
  const blueFraction = kRel / (1 + kRel)
  const pinkFraction = 1 - blueFraction

  // Blend from pale rose-pink (#f472b6) through violet (#8b5cf6) to deep cobalt blue (#1d4ed8)
  const mix = (a: number, b: number, f: number) => Math.round(a + (b - a) * f)
  const f = blueFraction
  const r = mix(244, 29, Math.pow(f, 0.85))
  const g = mix(114, 78, f)
  const b = mix(182, 216, f)
  const colorHex = `rgb(${r}, ${g}, ${b})`

  let label = '紫紅色（粉紅與藍色共存）'
  if (blueFraction < 0.3) label = '粉紅色（Co(H₂O)₆²⁺ 為主）'
  else if (blueFraction > 0.7) label = '深藍色（CoCl₄²⁻ 為主）'

  return { blueFraction, pinkFraction, kRel, colorHex, label }
}

export interface PerturbationStepSeries {
  t: number
  n2o4: number
  no2: number
}

/**
 * Generates a stylized concentration-time trajectory for N2O4(g) ⇌ 2 NO2(g)
 * showing an initial equilibrium plateau, instantaneous disturbance at t = 3,
 * and smooth exponential relaxation to the new equilibrium.
 */
export function generatePerturbationSeries(
  event: 'add-n2o4' | 'remove-no2' | 'compress' | 'expand' | 'add-argon' | 'heat' | 'cool' | 'catalyst'
): {
  points: PerturbationStepSeries[]
  shiftLabel: string
  kChanged: boolean
  kEffectLabel: string
  explanation: string
} {
  const initA = 0.4
  const initB = 0.4
  const baseK = (initB * initB) / initA // 0.4

  let spikeA = initA
  let spikeB = initB
  let targetK = baseK
  let shiftLabel = '無偏移'
  let kChanged = false
  let kEffectLabel = 'K 值不變'
  let explanation = ''

  if (event === 'add-n2o4') {
    spikeA = initA + 0.35
    shiftLabel = '向右偏移 →'
    explanation = '突然注入 N₂O₄ 使 Q < K，系統消耗部分新增的 N₂O₄ 生成更多 NO₂ 以建立新平衡；K 維持不變。'
  } else if (event === 'remove-no2') {
    spikeB = Math.max(0.05, initB - 0.25)
    shiftLabel = '向右偏移 →'
    explanation = '抽離 NO₂ 使產物減少（Q < K），系統會分解更多 N₂O₄ 補回部分 NO₂；K 維持不變。'
  } else if (event === 'compress') {
    spikeA = initA * 1.8
    spikeB = initB * 1.8
    shiftLabel = '向左偏移 ←'
    explanation = '縮小體積使各氣體濃度瞬間升高、壓力上升；系統往氣體莫耳數較少的左側（1 mol N₂O₄）偏移。'
  } else if (event === 'expand') {
    spikeA = initA * 0.55
    spikeB = initB * 0.55
    shiftLabel = '向右偏移 →'
    explanation = '放大體積使壓力驟降；系統往氣體莫耳數較多的右側（2 mol NO₂）偏移以部分抵銷減壓。'
  } else if (event === 'add-argon') {
    shiftLabel = '無偏移（—）'
    explanation = '定容下加入惰性氣體 Ar 只提高總壓，未改變 N₂O₄ 與 NO₂ 的分壓或濃度，因此 Q 仍等於 K。'
  } else if (event === 'heat') {
    targetK = baseK * 2.8
    kChanged = true
    kEffectLabel = 'K 值增大（吸熱反應升溫）'
    shiftLabel = '向右偏移 →'
    explanation = 'N₂O₄ 解離為吸熱反應（ΔH° = +58.0 kJ）。升溫如同加入「熱量反應物」，使平衡向右移並真正提高 K！'
  } else if (event === 'cool') {
    targetK = baseK * 0.28
    kChanged = true
    kEffectLabel = 'K 值減小（吸熱反應降溫）'
    shiftLabel = '向左偏移 ←'
    explanation = '降溫對吸熱反應而言會促使系統朝放熱的逆方向移動，生成更多無色 N₂O₄，且 K 值確實變小。'
  } else if (event === 'catalyst') {
    shiftLabel = '無偏移（加速達平衡）'
    explanation = '催化劑等量降低正、逆反應的活化能，讓雙方同時加速，但 K = k_f / k_r 與最終平衡濃度完全不變。'
  }

  // Solve equilibrium from spiked concentrations and targetK
  const totalEq = spikeA + 0.5 * spikeB
  const bEq = (-0.5 * targetK + Math.sqrt(0.25 * targetK * targetK + 4 * targetK * totalEq)) / 2
  const aEq = Math.max(0, totalEq - 0.5 * bEq)

  const points: PerturbationStepSeries[] = []
  const tDisturb = 3.0
  const tau = event === 'catalyst' ? 0.5 : 1.4

  for (let i = 0; i <= 100; i++) {
    const t = i * 0.1
    if (t < tDisturb) {
      points.push({ t, n2o4: initA, no2: initB })
    } else {
      const decay = Math.exp(-(t - tDisturb) / tau)
      points.push({
        t,
        n2o4: aEq + (spikeA - aEq) * decay,
        no2: bEq + (spikeB - bEq) * decay
      })
    }
  }

  return { points, shiftLabel, kChanged, kEffectLabel, explanation }
}

/**
 * Computes ratio of Arrhenius rate constant change when T changes from T1 to T2:
 *   k(T2) / k(T1) = exp( -(Ea / R) * (1/T2 - 1/T1) )
 */
export function arrheniusRatio(eaKJ: number, t1K: number, t2K: number): number {
  return Math.exp((-(eaKJ * 1000) / R_J) * (1 / t2K - 1 / t1K))
}

// ── 8. Industrial Equilibrium: Haber–Bosch & Automotive NO Emissions ──

export const HABER_PRESSURES_MPA = [20.3, 30.4, 40.5, 50.6] as const
export const HABER_TEMPS_C = [400, 450, 500, 550] as const

/**
 * Equilibrium % NH3 produced from a 3:1 H2:N2 mixture across T (°C) and P (MPa).
 * Rows correspond to HABER_TEMPS_C (400, 450, 500, 550).
 * Cols correspond to HABER_PRESSURES_MPA (20.3, 30.4, 40.5, 50.6).
 */
export const HABER_YIELD_MATRIX: number[][] = [
  [38.7, 47.8, 54.9, 60.6],
  [27.4, 35.9, 42.9, 48.8],
  [18.9, 26.0, 32.2, 37.8],
  [8.8, 12.9, 16.9, 20.8]
]

/**
 * Thermodynamic Kp (dimensionless, P° = 1 bar) for N2 + 3 H2 ⇌ 2 NH3.
 */
export const HABER_KP_TABLE: { tempC: number; kpBar: number }[] = [
  { tempC: 300, kpBar: 4.23e-3 },
  { tempC: 400, kpBar: 1.60e-4 },
  { tempC: 450, kpBar: 4.39e-5 },
  { tempC: 500, kpBar: 1.41e-5 },
  { tempC: 550, kpBar: 5.24e-6 },
  { tempC: 600, kpBar: 2.19e-6 }
]

/**
 * Bilinear interpolation for Haber % NH3 yield at any T in [400, 550] °C and P in [20.3, 50.6] MPa.
 */
export function interpolateHaberYield(tempC: number, pressureMPa: number): number {
  const t = Math.max(400, Math.min(550, tempC))
  const p = Math.max(20.3, Math.min(50.6, pressureMPa))

  const tIdx = Math.min(2, Math.floor((t - 400) / 50))
  const t0 = HABER_TEMPS_C[tIdx]!
  const t1 = HABER_TEMPS_C[tIdx + 1]!
  const ft = (t - t0) / (t1 - t0)

  const pIdx = Math.min(2, Math.floor((p - 20.3) / 10.1))
  const p0 = HABER_PRESSURES_MPA[pIdx]!
  const p1 = HABER_PRESSURES_MPA[pIdx + 1]!
  const fp = (p - p0) / (p1 - p0)

  const q00 = HABER_YIELD_MATRIX[tIdx]![pIdx]!
  const q01 = HABER_YIELD_MATRIX[tIdx]![pIdx + 1]!
  const q10 = HABER_YIELD_MATRIX[tIdx + 1]![pIdx]!
  const q11 = HABER_YIELD_MATRIX[tIdx + 1]![pIdx + 1]!

  const top = q00 * (1 - fp) + q01 * fp
  const bot = q10 * (1 - fp) + q11 * fp
  return top * (1 - ft) + bot * ft
}

/**
 * NO formation equilibrium constant Kp(T) for:
 *   1/2 N2(g) + 1/2 O2(g) ⇌ NO(g),  ΔH° = +90.4 kJ/mol, ΔS° ≈ +12.37 J/(mol·K)
 */
export function noFormationKp(tempK: number): number {
  const t = Math.max(250, tempK)
  const deltaG = 90400 - t * 12.37 // J/mol
  return Math.exp(-deltaG / (R_J * t))
}
