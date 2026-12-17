// Pure chemistry & quantum mechanics utilities for Chapter 6: Electronic Structure of Atoms

export const C_LIGHT = 2.998e8 // m/s
export const PLANCK_H = 6.626e-34 // J·s
export const AVOGADRO_NA = 6.022e23 // mol^-1
export const RYDBERG_RH = 1.096776e7 // m^-1
export const BOHR_ENERGY_CONSTANT = 2.18e-18 // J (hc R_H)
export const BOHR_RADIUS_PM = 52.9 // pm
export const ELECTRON_MASS_KG = 9.11e-31 // kg
export const PROTON_MASS_KG = 1.673e-27 // kg
export const NEUTRON_MASS_KG = 1.675e-27 // kg

export interface EmRegionInfo {
  id: 'gamma' | 'xray' | 'uv' | 'visible' | 'ir' | 'microwave' | 'radio'
  nameZh: string
  nameEn: string
  typicalUnit: string
  rangeNote: string
}

export interface EmPreset {
  id: string
  label: string
  wavelengthM: number
  description: string
}

export const EM_PRESETS: EmPreset[] = [
  {
    id: 'xray',
    label: '醫療 X 光 (0.10 nm)',
    wavelengthM: 1.0e-10,
    description: '波長約原子直徑等級，單顆光子能量極高，可穿透軟組織。'
  },
  {
    id: 'uvb',
    label: '防曬紫外線 UV (325 nm)',
    wavelengthM: 3.25e-7,
    description: '光子能量足以打斷皮膚分子中的化學鍵，造成曬傷。'
  },
  {
    id: 'green-laser',
    label: '綠光雷射 (532 nm)',
    wavelengthM: 5.32e-7,
    description: '單色性極高的可見光，常用於天文指星筆與實驗光學。'
  },
  {
    id: 'sodium-lamp',
    label: '鈉氣路燈黃光 (589 nm)',
    wavelengthM: 5.89e-7,
    description: '傳統隧道與街道常見的暖黃光，來自鈉原子的特徵放射光譜。'
  },
  {
    id: 'red-laser',
    label: '紅光雷射筆 (650 nm)',
    wavelengthM: 6.5e-7,
    description: '可見光譜紅端，波長較長、單顆光子能量比藍綠光低。'
  },
  {
    id: 'ir-co2',
    label: 'CO₂ 紅外吸收 (4.0 μm)',
    wavelengthM: 4.0e-6,
    description: '大氣中二氧化碳吸收紅外線產生分子振動，與溫室效應有關。'
  },
  {
    id: 'microwave',
    label: '微波爐 (12.24 cm)',
    wavelengthM: 0.1224,
    description: '頻率 2450 MHz，對應水分子轉動能級，用來均勻加熱食物。'
  },
  {
    id: 'fm-radio',
    label: 'FM 廣播電台 (2.82 m)',
    wavelengthM: 2.815,
    description: '頻率約 106.5 MHz，波長長達數公尺，能量極低且不具游離傷害。'
  }
]

export function frequencyFromWavelength(wavelengthMeters: number): number {
  if (wavelengthMeters <= 0) throw new Error('Wavelength must be positive')
  return C_LIGHT / wavelengthMeters
}

export function wavelengthFromFrequency(frequencyHz: number): number {
  if (frequencyHz <= 0) throw new Error('Frequency must be positive')
  return C_LIGHT / frequencyHz
}

export function classifyEmRegion(wavelengthMeters: number): EmRegionInfo {
  if (wavelengthMeters < 1e-11) {
    return {
      id: 'gamma',
      nameZh: '伽馬射線',
      nameEn: 'Gamma Rays',
      typicalUnit: 'pm',
      rangeNote: '< 0.01 nm'
    }
  }
  if (wavelengthMeters < 1e-8) {
    return {
      id: 'xray',
      nameZh: 'X 射線',
      nameEn: 'X-Rays',
      typicalUnit: 'Å / nm',
      rangeNote: '0.01 nm – 10 nm'
    }
  }
  if (wavelengthMeters < 4.0e-7) {
    return {
      id: 'uv',
      nameZh: '紫外線',
      nameEn: 'Ultraviolet (UV)',
      typicalUnit: 'nm',
      rangeNote: '10 nm – 400 nm'
    }
  }
  if (wavelengthMeters <= 7.5e-7) {
    return {
      id: 'visible',
      nameZh: '可見光',
      nameEn: 'Visible Light',
      typicalUnit: 'nm',
      rangeNote: '400 nm – 750 nm'
    }
  }
  if (wavelengthMeters < 1e-3) {
    return {
      id: 'ir',
      nameZh: '紅外線',
      nameEn: 'Infrared (IR)',
      typicalUnit: 'μm',
      rangeNote: '750 nm – 1 mm'
    }
  }
  if (wavelengthMeters < 0.3) {
    return {
      id: 'microwave',
      nameZh: '微波',
      nameEn: 'Microwaves',
      typicalUnit: 'mm / cm',
      rangeNote: '1 mm – 30 cm'
    }
  }
  return {
    id: 'radio',
    nameZh: '無線電波',
    nameEn: 'Radio Waves',
    typicalUnit: 'm / km',
    rangeNote: '> 30 cm'
  }
}

export function visibleWavelengthToHex(wavelengthNm: number): string {
  if (wavelengthNm < 380) return '#7c3aed'
  if (wavelengthNm > 750) return '#991b1b'

  let r = 0
  let g = 0
  let b = 0

  if (wavelengthNm < 440) {
    r = -(wavelengthNm - 440) / (440 - 380)
    b = 1
  } else if (wavelengthNm < 490) {
    g = (wavelengthNm - 440) / (490 - 440)
    b = 1
  } else if (wavelengthNm < 510) {
    g = 1
    b = -(wavelengthNm - 510) / (510 - 490)
  } else if (wavelengthNm < 580) {
    r = (wavelengthNm - 510) / (580 - 510)
    g = 1
  } else if (wavelengthNm < 645) {
    r = 1
    g = -(wavelengthNm - 645) / (645 - 580)
  } else {
    r = 1
  }

  let factor = 1
  if (wavelengthNm < 420) {
    factor = 0.35 + (0.65 * (wavelengthNm - 380)) / (420 - 380)
  } else if (wavelengthNm > 700) {
    factor = 0.35 + (0.65 * (750 - wavelengthNm)) / (750 - 700)
  }

  const toHex = (c: number) => {
    const val = Math.round(255 * Math.pow(Math.max(0, Math.min(1, c * factor)), 0.8))
    return val.toString(16).padStart(2, '0')
  }

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}

export function formatScientific(value: number, sigFigs = 3): string {
  if (value === 0) return '0'
  const abs = Math.abs(value)
  if (abs >= 0.01 && abs < 10000) {
    return Number(value.toPrecision(sigFigs)).toString()
  }
  const expStr = value.toExponential(sigFigs - 1)
  const [mantissa, exp] = expStr.split('e')
  const expNum = Number(exp)
  return `${mantissa} × 10^${expNum}`
}

export function formatWavelengthAuto(wavelengthMeters: number): string {
  if (wavelengthMeters < 1e-9) {
    return `${(wavelengthMeters * 1e12).toPrecision(3)} pm`
  }
  if (wavelengthMeters < 1e-6) {
    return `${(wavelengthMeters * 1e9).toPrecision(3)} nm`
  }
  if (wavelengthMeters < 1e-3) {
    return `${(wavelengthMeters * 1e6).toPrecision(3)} μm`
  }
  if (wavelengthMeters < 0.01) {
    return `${(wavelengthMeters * 1e3).toPrecision(3)} mm`
  }
  if (wavelengthMeters < 1) {
    return `${(wavelengthMeters * 100).toPrecision(3)} cm`
  }
  if (wavelengthMeters < 1000) {
    return `${wavelengthMeters.toPrecision(3)} m`
  }
  return `${(wavelengthMeters / 1000).toPrecision(3)} km`
}

// --- Section 2: Photons & Photoelectric Effect ---

export function photonEnergyFromFrequency(frequencyHz: number): number {
  if (frequencyHz <= 0) throw new Error('Frequency must be positive')
  return PLANCK_H * frequencyHz
}

export function photonEnergyFromWavelength(wavelengthMeters: number): number {
  return photonEnergyFromFrequency(frequencyFromWavelength(wavelengthMeters))
}

export function molarPhotonEnergyKj(wavelengthMeters: number): number {
  return (photonEnergyFromWavelength(wavelengthMeters) * AVOGADRO_NA) / 1000
}

export interface PhotoelectricMetal {
  id: 'cs' | 'na' | 'ti' | 'mo'
  symbol: string
  nameZh: string
  nameEn: string
  workFunctionJ: number
  note: string
}

export const PHOTOELECTRIC_METALS: PhotoelectricMetal[] = [
  {
    id: 'cs',
    symbol: 'Cs',
    nameZh: '銫',
    nameEn: 'Cesium',
    workFunctionJ: 3.05e-19, // threshold freq ~ 4.60e14 s^-1 (~651 nm)
    note: '鹼金屬束縛最鬆，連可見光的橘紅光也能打出電子。'
  },
  {
    id: 'na',
    symbol: 'Na',
    nameZh: '鈉',
    nameEn: 'Sodium',
    workFunctionJ: 3.65e-19, // ~544 nm
    note: '需要綠光或更短波長的光才能克服功函數。'
  },
  {
    id: 'ti',
    symbol: 'Ti',
    nameZh: '鈦',
    nameEn: 'Titanium',
    workFunctionJ: 6.95e-19, // ~286 nm
    note: '過渡金屬電子束縛強，必須照射紫外線（≤ 286 nm）才能發生光電效應。'
  },
  {
    id: 'mo',
    symbol: 'Mo',
    nameZh: '鉬',
    nameEn: 'Molybdenum',
    workFunctionJ: 7.22e-19, // ~275 nm
    note: '需要高能量深紫外線（≤ 275 nm）才能使表面逸出光電子。'
  }
]

export interface PhotoelectricResult {
  metal: PhotoelectricMetal
  wavelengthNm: number
  frequencyHz: number
  photonEnergyJ: number
  molarEnergyKj: number
  thresholdFreqHz: number
  thresholdWavelengthNm: number
  ejected: boolean
  kineticEnergyJ: number
  maxElectronSpeedMs: number
  relativeCurrent: number
}

export function evaluatePhotoelectric(
  metalId: PhotoelectricMetal['id'],
  wavelengthNm: number,
  intensityPercent: number
): PhotoelectricResult {
  const metal = PHOTOELECTRIC_METALS.find((m) => m.id === metalId) ?? PHOTOELECTRIC_METALS[0]!
  const wavelengthM = wavelengthNm * 1e-9
  const frequencyHz = frequencyFromWavelength(wavelengthM)
  const photonEnergyJ = photonEnergyFromFrequency(frequencyHz)
  const molarEnergyKj = (photonEnergyJ * AVOGADRO_NA) / 1000
  const thresholdFreqHz = metal.workFunctionJ / PLANCK_H
  const thresholdWavelengthNm = (C_LIGHT / thresholdFreqHz) * 1e9
  const ejected = photonEnergyJ >= metal.workFunctionJ
  const kineticEnergyJ = ejected ? photonEnergyJ - metal.workFunctionJ : 0
  const maxElectronSpeedMs = ejected ? Math.sqrt((2 * kineticEnergyJ) / ELECTRON_MASS_KG) : 0
  const relativeCurrent = ejected ? Math.max(0, Math.min(100, intensityPercent)) : 0

  return {
    metal,
    wavelengthNm,
    frequencyHz,
    photonEnergyJ,
    molarEnergyKj,
    thresholdFreqHz,
    thresholdWavelengthNm,
    ejected,
    kineticEnergyJ,
    maxElectronSpeedMs,
    relativeCurrent
  }
}

// --- Section 3: Line Spectra & Bohr Model ---

export function bohrEnergyLevelJ(n: number): number {
  if (n === Infinity) return 0
  if (!Number.isInteger(n) || n < 1) throw new Error('Principal quantum number n must be a positive integer')
  return -BOHR_ENERGY_CONSTANT / (n * n)
}

export function bohrOrbitRadiusPm(n: number): number {
  if (!Number.isInteger(n) || n < 1) throw new Error('Principal quantum number n must be a positive integer')
  return BOHR_RADIUS_PM * n * n
}

export interface BohrTransitionResult {
  ni: number
  nf: number
  deltaEJ: number
  photonEnergyJ: number
  frequencyHz: number
  wavelengthNm: number
  type: 'emission' | 'absorption' | 'none'
  seriesNameZh: string
  seriesNameEn: string
  emRegion: EmRegionInfo
  colorHex: string
}

export function bohrTransition(ni: number, nf: number): BohrTransitionResult {
  if (ni === nf) {
    return {
      ni,
      nf,
      deltaEJ: 0,
      photonEnergyJ: 0,
      frequencyHz: 0,
      wavelengthNm: Infinity,
      type: 'none',
      seriesNameZh: '無躍遷',
      seriesNameEn: 'No Transition',
      emRegion: classifyEmRegion(1),
      colorHex: '#94a3b8'
    }
  }

  const ei = bohrEnergyLevelJ(ni)
  const ef = bohrEnergyLevelJ(nf)
  const deltaEJ = ef - ei
  const photonEnergyJ = Math.abs(deltaEJ)
  const frequencyHz = photonEnergyJ / PLANCK_H
  const wavelengthM = C_LIGHT / frequencyHz
  const wavelengthNm = wavelengthM * 1e9
  const type = deltaEJ < 0 ? 'emission' : 'absorption'

  const lowerN = Math.min(ni, nf)
  let seriesNameZh = '高能階紅外系列'
  let seriesNameEn = 'Higher IR Series'
  if (lowerN === 1) {
    seriesNameZh = '萊曼系列（紫外線）'
    seriesNameEn = 'Lyman Series (UV)'
  } else if (lowerN === 2) {
    seriesNameZh = '巴耳末系列（可見光）'
    seriesNameEn = 'Balmer Series (Visible)'
  } else if (lowerN === 3) {
    seriesNameZh = '帕申系列（紅外線）'
    seriesNameEn = 'Paschen Series (IR)'
  } else if (lowerN === 4) {
    seriesNameZh = '布拉克特系列（紅外線）'
    seriesNameEn = 'Brackett Series (IR)'
  }

  const emRegion = classifyEmRegion(wavelengthM)
  const colorHex =
    emRegion.id === 'visible'
      ? visibleWavelengthToHex(wavelengthNm)
      : emRegion.id === 'uv'
        ? '#7c3aed'
        : '#dc2626'

  return {
    ni,
    nf,
    deltaEJ,
    photonEnergyJ,
    frequencyHz,
    wavelengthNm,
    type,
    seriesNameZh,
    seriesNameEn,
    emRegion,
    colorHex
  }
}

export const BALMER_VISIBLE_LINES = [3, 4, 5, 6].map((ni) => bohrTransition(ni, 2))

// --- Section 4: Matter Waves & Heisenberg Uncertainty ---

export function deBroglieWavelengthMeters(massKg: number, velocityMs: number): number {
  if (massKg <= 0 || velocityMs <= 0) throw new Error('Mass and velocity must be positive')
  return PLANCK_H / (massKg * velocityMs)
}

export function heisenbergMinDeltaX(massKg: number, deltaVMs: number): number {
  if (massKg <= 0 || deltaVMs <= 0) throw new Error('Mass and deltaV must be positive')
  return PLANCK_H / (4 * Math.PI * massKg * deltaVMs)
}

export function heisenbergMinDeltaP(deltaXMeters: number): number {
  if (deltaXMeters <= 0) throw new Error('deltaX must be positive')
  return PLANCK_H / (4 * Math.PI * deltaXMeters)
}

export interface MatterWavePreset {
  id: string
  nameZh: string
  nameEn: string
  massKg: number
  velocityMs: number
  category: 'quantum' | 'macro'
  note: string
}

export const MATTER_WAVE_PRESETS: MatterWavePreset[] = [
  {
    id: 'electron-fast',
    nameZh: '原子中的電子',
    nameEn: 'Electron in Atom',
    massKg: ELECTRON_MASS_KG,
    velocityMs: 5.97e6,
    category: 'quantum',
    note: '物質波波長約 0.122 nm，與 X 光及原子尺寸相當，波動性極為顯著！'
  },
  {
    id: 'electron-tem',
    nameZh: '電子顯微鏡電子束',
    nameEn: 'TEM Electron Beam',
    massKg: ELECTRON_MASS_KG,
    velocityMs: 9.47e6,
    category: 'quantum',
    note: '波長僅約 0.077 nm，遠短於可見光，因此可解析單顆碳原子影像。'
  },
  {
    id: 'neutron-thermal',
    nameZh: '慢速中子束',
    nameEn: 'Thermal Neutron',
    massKg: NEUTRON_MASS_KG,
    velocityMs: 2.3e2,
    category: 'quantum',
    note: '中子繞射波長約 1.7 nm，常用於測定晶體與分子結構。'
  },
  {
    id: 'mosquito',
    nameZh: '飛行的蚊子 (1.5 mg)',
    nameEn: 'Flying Mosquito',
    massKg: 1.5e-6,
    velocityMs: 1.4,
    category: 'macro',
    note: '即使微小如蚊子，波長仍小到 10⁻²⁸ m 等級，完全無法觀測波動性。'
  },
  {
    id: 'golf-ball',
    nameZh: '高爾夫球 (45.9 g)',
    nameEn: 'Golf Ball',
    massKg: 0.0459,
    velocityMs: 50.0,
    category: 'macro',
    note: '巨觀物體動量極大，德布羅意波長僅 ~2.9 × 10⁻³⁴ m，純粹表現粒子性。'
  }
]

// --- Section 5: Quantum Numbers ---

const SUBSHELL_LETTERS = ['s', 'p', 'd', 'f', 'g', 'h'] as const

export function subshellLetter(l: number): string {
  return SUBSHELL_LETTERS[l] ?? `l=${l}`
}

export interface QuantumNumberValidation {
  valid: boolean
  subshellLabel: string
  reasons: string[]
}

export function validateQuantumNumbers(
  n: number,
  l: number,
  ml: number,
  ms?: number
): QuantumNumberValidation {
  const reasons: string[] = []
  if (!Number.isInteger(n) || n < 1) {
    reasons.push('主量子數 n 必須為正整數（1, 2, 3, ...）。')
  }
  if (!Number.isInteger(l) || l < 0 || l >= n) {
    reasons.push(`角動量量子數 l 必須介於 0 到 n − 1（當 n = ${n} 時，允許範圍為 0 到 ${Math.max(0, n - 1)}）。`)
  }
  if (!Number.isInteger(ml) || Math.abs(ml) > Math.max(0, l)) {
    reasons.push(`磁量子數 mₗ 必須介於 −l 到 +l（當 l = ${l} 時，允許範圍為 ${-Math.abs(l)} 到 +${Math.abs(l)}）。`)
  }
  if (ms !== undefined && ms !== 0.5 && ms !== -0.5) {
    reasons.push('自旋磁量子數 mₛ 只能是 +½ 或 −½。')
  }

  const valid = reasons.length === 0
  const subshellLabel = valid ? `${n}${subshellLetter(l)}` : '不合法組合'
  return { valid, subshellLabel, reasons }
}

export interface ShellSummary {
  n: number
  subshellCount: number
  totalOrbitals: number
  maxElectrons: number
  subshells: {
    l: number
    letter: string
    label: string
    orbitalCount: number
    maxElectrons: number
    mlValues: number[]
  }[]
}

export function shellSummary(n: number): ShellSummary {
  if (!Number.isInteger(n) || n < 1) throw new Error('n must be a positive integer')
  const subshells = []
  for (let l = 0; l < n; l++) {
    const mlValues: number[] = []
    for (let m = -l; m <= l; m++) mlValues.push(m)
    const letter = subshellLetter(l)
    subshells.push({
      l,
      letter,
      label: `${n}${letter}`,
      orbitalCount: 2 * l + 1,
      maxElectrons: 2 * (2 * l + 1),
      mlValues
    })
  }
  return {
    n,
    subshellCount: n,
    totalOrbitals: n * n,
    maxElectrons: 2 * n * n,
    subshells
  }
}

// --- Section 6: Orbital Radial Probability & Shapes ---

export interface RadialPoint {
  rPm: number
  psiSquaredNorm: number
  radialProbNorm: number
}

export interface HydrogenSOrbitalSample {
  n: 1 | 2 | 3
  label: string
  peakCount: number
  nodeCount: number
  nodesPm: number[]
  mostProbablePm: number
  points: RadialPoint[]
}

export function sampleHydrogenSOrbital(
  n: 1 | 2 | 3,
  maxPm = 1000,
  steps = 200
): HydrogenSOrbitalSample {
  const a0 = BOHR_RADIUS_PM
  const raw: { rPm: number; psi2: number; rad: number }[] = []

  for (let i = 0; i <= steps; i++) {
    const rPm = (maxPm * i) / steps
    const rho = rPm / a0
    let psi = 0
    if (n === 1) {
      psi = Math.exp(-rho)
    } else if (n === 2) {
      psi = (2 - rho) * Math.exp(-rho / 2)
    } else {
      psi = (27 - 18 * rho + 2 * rho * rho) * Math.exp(-rho / 3)
    }
    const psi2 = psi * psi
    const rad = rho * rho * psi2
    raw.push({ rPm, psi2, rad })
  }

  const maxPsi2 = Math.max(...raw.map((p) => p.psi2)) || 1
  const maxRad = Math.max(...raw.map((p) => p.rad)) || 1

  let mostProbablePm = 0
  let bestRad = -1
  const points: RadialPoint[] = raw.map((p) => {
    if (p.rad > bestRad) {
      bestRad = p.rad
      mostProbablePm = p.rPm
    }
    return {
      rPm: p.rPm,
      psiSquaredNorm: p.psi2 / maxPsi2,
      radialProbNorm: p.rad / maxRad
    }
  })

  const nodesPm =
    n === 1
      ? []
      : n === 2
        ? [Number((2 * a0).toFixed(1))]
        : [
            Number((((9 - 3 * Math.sqrt(3)) / 2) * a0).toFixed(1)),
            Number((((9 + 3 * Math.sqrt(3)) / 2) * a0).toFixed(1))
          ]

  return {
    n,
    label: `${n}s`,
    peakCount: n,
    nodeCount: n - 1,
    nodesPm,
    mostProbablePm: Math.round(mostProbablePm),
    points
  }
}

export interface OrbitalShapeInfo {
  id: 's' | 'px' | 'py' | 'pz' | 'dxy' | 'dxz' | 'dyz' | 'dx2-y2' | 'dz2'
  label: string
  subshell: 's' | 'p' | 'd'
  l: number
  minN: number
  nodalPlanesCount: number
  nodalPlanesDesc: string
  geometryDesc: string
}

export const ORBITAL_SHAPES: OrbitalShapeInfo[] = [
  {
    id: 's',
    label: 's 軌域',
    subshell: 's',
    l: 0,
    minN: 1,
    nodalPlanesCount: 0,
    nodalPlanesDesc: '無角節面（球對稱，僅隨 n 增加出現 n − 1 個球形徑向節面）',
    geometryDesc: '球形對稱分布，在距離原子核相同半徑的所有方向上機率密度相等。'
  },
  {
    id: 'px',
    label: 'pₓ 軌域',
    subshell: 'p',
    l: 1,
    minN: 2,
    nodalPlanesCount: 1,
    nodalPlanesDesc: 'yz 平面（x = 0）',
    geometryDesc: '啞鈴形雙葉沿 x 軸分布，兩葉在原子核處被 yz 節面隔開。'
  },
  {
    id: 'py',
    label: 'pᵧ 軌域',
    subshell: 'p',
    l: 1,
    minN: 2,
    nodalPlanesCount: 1,
    nodalPlanesDesc: 'xz 平面（y = 0）',
    geometryDesc: '啞鈴形雙葉沿 y 軸分布，與 pₓ、p_z 彼此互相垂直。'
  },
  {
    id: 'pz',
    label: 'p_z 軌域',
    subshell: 'p',
    l: 1,
    minN: 2,
    nodalPlanesCount: 1,
    nodalPlanesDesc: 'xy 平面（z = 0）',
    geometryDesc: '啞鈴形雙葉沿 z 軸分布，xy 平面上找到電子的機率為零。'
  },
  {
    id: 'dxy',
    label: 'dₓᵧ 軌域',
    subshell: 'd',
    l: 2,
    minN: 3,
    nodalPlanesCount: 2,
    nodalPlanesDesc: 'xz 與 yz 兩個節面',
    geometryDesc: '四葉草形位於 xy 平面內，四個波瓣指向 x、y 軸的夾角之間。'
  },
  {
    id: 'dxz',
    label: 'dₓ_z 軌域',
    subshell: 'd',
    l: 2,
    minN: 3,
    nodalPlanesCount: 2,
    nodalPlanesDesc: 'xy 與 yz 兩個節面',
    geometryDesc: '四葉草形位於 xz 平面內，波瓣指向 x 與 z 軸之間。'
  },
  {
    id: 'dyz',
    label: 'dᵧ_z 軌域',
    subshell: 'd',
    l: 2,
    minN: 3,
    nodalPlanesCount: 2,
    nodalPlanesDesc: 'xy 與 xz 兩個節面',
    geometryDesc: '四葉草形位於 yz 平面內，波瓣指向 y 與 z 軸之間。'
  },
  {
    id: 'dx2-y2',
    label: 'dₓ²₋ᵧ² 軌域',
    subshell: 'd',
    l: 2,
    minN: 3,
    nodalPlanesCount: 2,
    nodalPlanesDesc: '兩個通過 z 軸且與 x, y 軸夾 45° 的垂直節面',
    geometryDesc: '四葉草形位於 xy 平面內，四個波瓣直接沿著 x 軸與 y 軸延伸。'
  },
  {
    id: 'dz2',
    label: 'd_z² 軌域',
    subshell: 'd',
    l: 2,
    minN: 3,
    nodalPlanesCount: 2,
    nodalPlanesDesc: '兩個以原子核為頂點的圓錐形節面',
    geometryDesc: '沿 z 軸的雙葉加上 xy 平面上的甜甜圈環狀區域，與其他四個 d 軌域能量完全簡併。'
  }
]

// --- Sections 7–9: Electron Configurations, Orbital Diagrams & Periodic Blocks ---

export interface SubshellDef {
  label: string
  n: number
  l: number
  letter: 's' | 'p' | 'd' | 'f'
  orbitalCount: number
  maxElectrons: number
}

export const AUFBAU_SUBSHELLS: SubshellDef[] = [
  { label: '1s', n: 1, l: 0, letter: 's', orbitalCount: 1, maxElectrons: 2 },
  { label: '2s', n: 2, l: 0, letter: 's', orbitalCount: 1, maxElectrons: 2 },
  { label: '2p', n: 2, l: 1, letter: 'p', orbitalCount: 3, maxElectrons: 6 },
  { label: '3s', n: 3, l: 0, letter: 's', orbitalCount: 1, maxElectrons: 2 },
  { label: '3p', n: 3, l: 1, letter: 'p', orbitalCount: 3, maxElectrons: 6 },
  { label: '4s', n: 4, l: 0, letter: 's', orbitalCount: 1, maxElectrons: 2 },
  { label: '3d', n: 3, l: 2, letter: 'd', orbitalCount: 5, maxElectrons: 10 },
  { label: '4p', n: 4, l: 1, letter: 'p', orbitalCount: 3, maxElectrons: 6 },
  { label: '5s', n: 5, l: 0, letter: 's', orbitalCount: 1, maxElectrons: 2 },
  { label: '4d', n: 4, l: 2, letter: 'd', orbitalCount: 5, maxElectrons: 10 },
  { label: '5p', n: 5, l: 1, letter: 'p', orbitalCount: 3, maxElectrons: 6 },
  { label: '6s', n: 6, l: 0, letter: 's', orbitalCount: 1, maxElectrons: 2 },
  { label: '4f', n: 4, l: 3, letter: 'f', orbitalCount: 7, maxElectrons: 14 },
  { label: '5d', n: 5, l: 2, letter: 'd', orbitalCount: 5, maxElectrons: 10 },
  { label: '6p', n: 6, l: 1, letter: 'p', orbitalCount: 3, maxElectrons: 6 },
  { label: '7s', n: 7, l: 0, letter: 's', orbitalCount: 1, maxElectrons: 2 },
  { label: '5f', n: 5, l: 3, letter: 'f', orbitalCount: 7, maxElectrons: 14 },
  { label: '6d', n: 6, l: 2, letter: 'd', orbitalCount: 5, maxElectrons: 10 },
  { label: '7p', n: 7, l: 1, letter: 'p', orbitalCount: 3, maxElectrons: 6 }
]

const SUPERSCRIPTS: Record<string, string> = {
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

export function toSuperscript(num: number): string {
  return String(num)
    .split('')
    .map((ch) => SUPERSCRIPTS[ch] ?? ch)
    .join('')
}

// Well-known ground-state exceptions (subshell overrides beyond standard Aufbau)
const ANOMALOUS_OVERRIDES: Record<number, { overrides: Record<string, number>; note: string }> = {
  24: {
    overrides: { '4s': 1, '3d': 5 },
    note: '半滿的 3d⁵ 與 4s¹ 能量更低、交換穩定化更佳，因此為 [Ar]4s¹3d⁵ 而非 [Ar]4s²3d⁴。'
  },
  29: {
    overrides: { '4s': 1, '3d': 10 },
    note: '全滿的 3d¹⁰ 副殼層具額外穩定性，因此為 [Ar]4s¹3d¹⁰ 而非 [Ar]4s²3d⁹。'
  },
  42: {
    overrides: { '5s': 1, '4d': 5 },
    note: '與鉻同族，形成半滿的 4d⁵ 穩定組態：[Kr]5s¹4d⁵。'
  },
  46: {
    overrides: { '5s': 0, '4d': 10 },
    note: '兩顆 5s 電子皆轉入 4d 形成全滿 4d¹⁰：[Kr]4d¹⁰。'
  },
  47: {
    overrides: { '5s': 1, '4d': 10 },
    note: '與銅同族，形成全滿的 4d¹⁰ 穩定組態：[Kr]5s¹4d¹⁰。'
  },
  57: {
    overrides: { '4f': 0, '5d': 1 },
    note: '4f 與 5d 能量極為接近，鑭的第一顆電子先進入 5d：[Xe]6s²5d¹。'
  },
  58: {
    overrides: { '4f': 1, '5d': 1 },
    note: '鈰同時保留一顆 5d 電子與一顆 4f 電子：[Xe]6s²4f¹5d¹。'
  },
  64: {
    overrides: { '4f': 7, '5d': 1 },
    note: '釓為了維持半滿 4f⁷ 的額外穩定性，多出的一顆電子進入 5d：[Xe]6s²4f⁷5d¹。'
  },
  79: {
    overrides: { '6s': 1, '5d': 10 },
    note: '與銅、銀同族，形成全滿 5d¹⁰：[Xe]6s¹4f¹⁴5d¹⁰。'
  },
  92: {
    overrides: { '5f': 3, '6d': 1 },
    note: '鈾因 5f 與 6d 能階極近，組態為 [Rn]7s²5f³6d¹。'
  }
}

export interface ElementMeta {
  z: number
  symbol: string
  nameZh: string
  nameEn: string
  period: number
  group: number
  block: 's' | 'p' | 'd' | 'f'
}

export const KEY_ELEMENTS: ElementMeta[] = [
  { z: 1, symbol: 'H', nameZh: '氫', nameEn: 'Hydrogen', period: 1, group: 1, block: 's' },
  { z: 2, symbol: 'He', nameZh: '氦', nameEn: 'Helium', period: 1, group: 18, block: 's' },
  { z: 3, symbol: 'Li', nameZh: '鋰', nameEn: 'Lithium', period: 2, group: 1, block: 's' },
  { z: 4, symbol: 'Be', nameZh: '鈹', nameEn: 'Beryllium', period: 2, group: 2, block: 's' },
  { z: 5, symbol: 'B', nameZh: '硼', nameEn: 'Boron', period: 2, group: 13, block: 'p' },
  { z: 6, symbol: 'C', nameZh: '碳', nameEn: 'Carbon', period: 2, group: 14, block: 'p' },
  { z: 7, symbol: 'N', nameZh: '氮', nameEn: 'Nitrogen', period: 2, group: 15, block: 'p' },
  { z: 8, symbol: 'O', nameZh: '氧', nameEn: 'Oxygen', period: 2, group: 16, block: 'p' },
  { z: 9, symbol: 'F', nameZh: '氟', nameEn: 'Fluorine', period: 2, group: 17, block: 'p' },
  { z: 10, symbol: 'Ne', nameZh: '氖', nameEn: 'Neon', period: 2, group: 18, block: 'p' },
  { z: 11, symbol: 'Na', nameZh: '鈉', nameEn: 'Sodium', period: 3, group: 1, block: 's' },
  { z: 12, symbol: 'Mg', nameZh: '鎂', nameEn: 'Magnesium', period: 3, group: 2, block: 's' },
  { z: 13, symbol: 'Al', nameZh: '鋁', nameEn: 'Aluminum', period: 3, group: 13, block: 'p' },
  { z: 14, symbol: 'Si', nameZh: '矽', nameEn: 'Silicon', period: 3, group: 14, block: 'p' },
  { z: 15, symbol: 'P', nameZh: '磷', nameEn: 'Phosphorus', period: 3, group: 15, block: 'p' },
  { z: 16, symbol: 'S', nameZh: '硫', nameEn: 'Sulfur', period: 3, group: 16, block: 'p' },
  { z: 17, symbol: 'Cl', nameZh: '氯', nameEn: 'Chlorine', period: 3, group: 17, block: 'p' },
  { z: 18, symbol: 'Ar', nameZh: '氬', nameEn: 'Argon', period: 3, group: 18, block: 'p' },
  { z: 19, symbol: 'K', nameZh: '鉀', nameEn: 'Potassium', period: 4, group: 1, block: 's' },
  { z: 20, symbol: 'Ca', nameZh: '鈣', nameEn: 'Calcium', period: 4, group: 2, block: 's' },
  { z: 21, symbol: 'Sc', nameZh: '鈧', nameEn: 'Scandium', period: 4, group: 3, block: 'd' },
  { z: 22, symbol: 'Ti', nameZh: '鈦', nameEn: 'Titanium', period: 4, group: 4, block: 'd' },
  { z: 23, symbol: 'V', nameZh: '釩', nameEn: 'Vanadium', period: 4, group: 5, block: 'd' },
  { z: 24, symbol: 'Cr', nameZh: '鉻', nameEn: 'Chromium', period: 4, group: 6, block: 'd' },
  { z: 25, symbol: 'Mn', nameZh: '錳', nameEn: 'Manganese', period: 4, group: 7, block: 'd' },
  { z: 26, symbol: 'Fe', nameZh: '鐵', nameEn: 'Iron', period: 4, group: 8, block: 'd' },
  { z: 27, symbol: 'Co', nameZh: '鈷', nameEn: 'Cobalt', period: 4, group: 9, block: 'd' },
  { z: 28, symbol: 'Ni', nameZh: '鎳', nameEn: 'Nickel', period: 4, group: 10, block: 'd' },
  { z: 29, symbol: 'Cu', nameZh: '銅', nameEn: 'Copper', period: 4, group: 11, block: 'd' },
  { z: 30, symbol: 'Zn', nameZh: '鋅', nameEn: 'Zinc', period: 4, group: 12, block: 'd' },
  { z: 31, symbol: 'Ga', nameZh: '鎵', nameEn: 'Gallium', period: 4, group: 13, block: 'p' },
  { z: 32, symbol: 'Ge', nameZh: '鍺', nameEn: 'Germanium', period: 4, group: 14, block: 'p' },
  { z: 33, symbol: 'As', nameZh: '砷', nameEn: 'Arsenic', period: 4, group: 15, block: 'p' },
  { z: 34, symbol: 'Se', nameZh: '硒', nameEn: 'Selenium', period: 4, group: 16, block: 'p' },
  { z: 35, symbol: 'Br', nameZh: '溴', nameEn: 'Bromine', period: 4, group: 17, block: 'p' },
  { z: 36, symbol: 'Kr', nameZh: '氪', nameEn: 'Krypton', period: 4, group: 18, block: 'p' },
  { z: 42, symbol: 'Mo', nameZh: '鉬', nameEn: 'Molybdenum', period: 5, group: 6, block: 'd' },
  { z: 47, symbol: 'Ag', nameZh: '銀', nameEn: 'Silver', period: 5, group: 11, block: 'd' },
  { z: 54, symbol: 'Xe', nameZh: '氙', nameEn: 'Xenon', period: 5, group: 18, block: 'p' },
  { z: 57, symbol: 'La', nameZh: '鑭', nameEn: 'Lanthanum', period: 6, group: 3, block: 'f' },
  { z: 64, symbol: 'Gd', nameZh: '釓', nameEn: 'Gadolinium', period: 6, group: 3, block: 'f' },
  { z: 79, symbol: 'Au', nameZh: '金', nameEn: 'Gold', period: 6, group: 11, block: 'd' },
  { z: 83, symbol: 'Bi', nameZh: '鉍', nameEn: 'Bismuth', period: 6, group: 15, block: 'p' },
  { z: 92, symbol: 'U', nameZh: '鈾', nameEn: 'Uranium', period: 7, group: 3, block: 'f' }
]

const NOBLE_GASES = [
  { z: 86, symbol: 'Rn', subshellsCount: 15 },
  { z: 54, symbol: 'Xe', subshellsCount: 11 },
  { z: 36, symbol: 'Kr', subshellsCount: 8 },
  { z: 18, symbol: 'Ar', subshellsCount: 5 },
  { z: 10, symbol: 'Ne', subshellsCount: 3 },
  { z: 2, symbol: 'He', subshellsCount: 1 }
]

export interface SubshellOccupancy {
  label: string
  n: number
  letter: 's' | 'p' | 'd' | 'f'
  orbitalCount: number
  electrons: number
  boxes: { up: boolean; down: boolean }[]
}

export interface ElementConfigResult {
  z: number
  meta?: ElementMeta
  nobleGasCore: string | null
  coreElectrons: number
  valenceElectrons: number
  unpairedElectrons: number
  fullConfig: string
  condensedConfig: string
  subshells: SubshellOccupancy[]
  outerSubshells: SubshellOccupancy[]
  isAnomalous: boolean
  anomalyNote?: string
}

export function buildHundBoxes(orbitalCount: number, electrons: number): { up: boolean; down: boolean }[] {
  const boxes = Array.from({ length: orbitalCount }, () => ({ up: false, down: false }))
  let remaining = Math.max(0, Math.min(orbitalCount * 2, electrons))
  for (let i = 0; i < orbitalCount && remaining > 0; i++) {
    boxes[i]!.up = true
    remaining--
  }
  for (let i = 0; i < orbitalCount && remaining > 0; i++) {
    boxes[i]!.down = true
    remaining--
  }
  return boxes
}

export function getElementConfig(z: number): ElementConfigResult {
  if (!Number.isInteger(z) || z < 1 || z > 118) {
    throw new Error('Atomic number z must be between 1 and 118')
  }

  let remaining = z
  const counts: Record<string, number> = {}
  for (const sub of AUFBAU_SUBSHELLS) {
    if (remaining <= 0) break
    const put = Math.min(remaining, sub.maxElectrons)
    counts[sub.label] = put
    remaining -= put
  }

  const anomaly = ANOMALOUS_OVERRIDES[z]
  if (anomaly) {
    for (const [label, count] of Object.entries(anomaly.overrides)) {
      counts[label] = count
    }
  }

  const subshells: SubshellOccupancy[] = AUFBAU_SUBSHELLS.filter((s) => (counts[s.label] ?? 0) > 0).map(
    (s) => {
      const electrons = counts[s.label]!
      return {
        label: s.label,
        n: s.n,
        letter: s.letter,
        orbitalCount: s.orbitalCount,
        electrons,
        boxes: buildHundBoxes(s.orbitalCount, electrons)
      }
    }
  )

  const fullConfig = subshells.map((s) => `${s.label}${toSuperscript(s.electrons)}`).join('')

  const core = NOBLE_GASES.find((ng) => ng.z < z) ?? null
  const coreSubshellLabels = new Set(
    core ? AUFBAU_SUBSHELLS.slice(0, core.subshellsCount).map((s) => s.label) : []
  )
  const outerSubshells = subshells.filter((s) => !coreSubshellLabels.has(s.label))
  const outerStr = outerSubshells.map((s) => `${s.label}${toSuperscript(s.electrons)}`).join('')
  const condensedConfig = core ? `[${core.symbol}]${outerStr}` : fullConfig

  const unpairedElectrons = subshells.reduce(
    (sum, s) => sum + s.boxes.filter((b) => b.up !== b.down).length,
    0
  )

  // Valence electrons: exclude completely filled d/f subshells for representative (s/p block) elements
  const meta = KEY_ELEMENTS.find((e) => e.z === z)
  const isRepresentative = meta ? meta.block === 's' || meta.block === 'p' : false
  let valenceElectrons = 0
  if (z <= 2) {
    valenceElectrons = z
  } else {
    for (const s of outerSubshells) {
      const isFilledD = s.letter === 'd' && s.electrons === 10
      const isFilledF = s.letter === 'f' && s.electrons === 14
      if (isRepresentative && (isFilledD || isFilledF)) continue
      if (!isRepresentative && isFilledF) continue
      valenceElectrons += s.electrons
    }
  }
  const coreElectrons = z - valenceElectrons

  return {
    z,
    meta,
    nobleGasCore: core ? `[${core.symbol}]` : null,
    coreElectrons,
    valenceElectrons,
    unpairedElectrons,
    fullConfig,
    condensedConfig,
    subshells,
    outerSubshells,
    isAnomalous: Boolean(anomaly),
    anomalyNote: anomaly?.note
  }
}

export interface DiagnosticCase {
  id: string
  elementLabel: string
  configText: string
  subshells: { label: string; boxes: ('up' | 'down' | 'pair' | 'up-up' | 'empty')[] }[]
  status: 'valid-ground' | 'violates-pauli' | 'violates-hund' | 'excited-state'
  verdictZh: string
  explanation: string
}

export const CONFIG_DIAGNOSTIC_CASES: DiagnosticCase[] = [
  {
    id: 'n-ground',
    elementLabel: '氮原子 N (Z = 7) — 構型 A',
    configText: '1s² 2s² 2p³（三個 2p 各佔 1 顆平行自旋）',
    subshells: [
      { label: '1s', boxes: ['pair'] },
      { label: '2s', boxes: ['pair'] },
      { label: '2p', boxes: ['up', 'up', 'up'] }
    ],
    status: 'valid-ground',
    verdictZh: '正確基態組態',
    explanation: '完全符合構築原理、包立不相容原理與洪德定則，三個 2p 簡併軌域各有 1 顆平行自旋電子，斥力最小。'
  },
  {
    id: 'n-hund',
    elementLabel: '氮原子 N (Z = 7) — 構型 B',
    configText: '1s² 2s² 2p³（兩個電子先在第一個 2p 成對，第三個空著）',
    subshells: [
      { label: '1s', boxes: ['pair'] },
      { label: '2s', boxes: ['pair'] },
      { label: '2p', boxes: ['pair', 'up', 'empty'] }
    ],
    status: 'violates-hund',
    verdictZh: '違反洪德定則',
    explanation: '2p 的三個軌域能量相同（簡併），電子應先以平行自旋分別填入三個空軌域，而非提早擠在同一軌域內配對。'
  },
  {
    id: 'n-pauli',
    elementLabel: '氮原子 N (Z = 7) — 構型 C',
    configText: '1s² 2s² 2p³（第一個 2p 軌域出現兩顆同向自旋 ↑↑）',
    subshells: [
      { label: '1s', boxes: ['pair'] },
      { label: '2s', boxes: ['pair'] },
      { label: '2p', boxes: ['up-up', 'up', 'empty'] }
    ],
    status: 'violates-pauli',
    verdictZh: '違反包立不相容原理（不可能存在）',
    explanation: '同一軌域內的兩顆電子 n, l, mₗ 完全相同，若 mₛ 也都是 +½，四個量子數就會完全重複，在自然界絕對禁止。'
  },
  {
    id: 'li-excited',
    elementLabel: '鋰原子 Li (Z = 3) — 構型 D',
    configText: '1s² 3s¹（跳過 2s 直接填入 3s）',
    subshells: [
      { label: '1s', boxes: ['pair'] },
      { label: '2s', boxes: ['empty'] },
      { label: '3s', boxes: ['up'] }
    ],
    status: 'excited-state',
    verdictZh: '激發態（非最低能量基態）',
    explanation: '雖然不違反包立不相容原理，但未依能量由低到高填入（2s 仍空著），屬於吸能後的激發態而非基態。'
  }
]
