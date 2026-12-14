export type AtomElement = 'H' | 'C' | 'O' | 'N' | 'Br'

export interface MoleculeAtom {
  id: string
  element: AtomElement
  x: number
  y: number
}

export interface MoleculeBond {
  from: string
  to: string
  order?: 1 | 2
}

export interface MoleculeProfile {
  id: string
  nameZh: string
  nameEn: string
  formula: string
  boilingPointC: number
  stateAtRoom: string
  roleZh: string
  structureNoteZh: string
  atoms: MoleculeAtom[]
  bonds: MoleculeBond[]
}

export const MOLECULE_PROFILES: MoleculeProfile[] = [
  {
    id: 'water',
    nameZh: '水',
    nameEn: 'Water',
    formula: 'H₂O',
    boilingPointC: 100,
    stateAtRoom: '無色液體',
    roleZh: '生命必需的溶劑，覆蓋地球表面約 71%。',
    structureNoteZh: '由 1 個氧原子與 2 個氫原子以彎曲形狀鍵結，形成獨特的極性分子。',
    atoms: [
      { id: 'o1', element: 'O', x: 140, y: 76 },
      { id: 'h1', element: 'H', x: 104, y: 108 },
      { id: 'h2', element: 'H', x: 176, y: 108 }
    ],
    bonds: [
      { from: 'o1', to: 'h1', order: 1 },
      { from: 'o1', to: 'h2', order: 1 }
    ]
  },
  {
    id: 'oxygen',
    nameZh: '氧氣',
    nameEn: 'Oxygen',
    formula: 'O₂',
    boilingPointC: -183,
    stateAtRoom: '無色氣體',
    roleZh: '維持呼吸作用與燃燒反應的雙原子氣體。',
    structureNoteZh: '僅由兩個氧原子以雙鍵相連，屬於純元素分子。',
    atoms: [
      { id: 'o1', element: 'O', x: 118, y: 92 },
      { id: 'o2', element: 'O', x: 162, y: 92 }
    ],
    bonds: [{ from: 'o1', to: 'o2', order: 2 }]
  },
  {
    id: 'co2',
    nameZh: '二氧化碳',
    nameEn: 'Carbon Dioxide',
    formula: 'CO₂',
    boilingPointC: -78.5,
    stateAtRoom: '無色氣體（常壓昇華）',
    roleZh: '呼吸作用產物、光合作用原料與重要溫室氣體。',
    structureNoteZh: '碳原子位於中央，兩側各以雙鍵連接一個氧原子，呈直線形排列。',
    atoms: [
      { id: 'o1', element: 'O', x: 96, y: 92 },
      { id: 'c1', element: 'C', x: 140, y: 92 },
      { id: 'o2', element: 'O', x: 184, y: 92 }
    ],
    bonds: [
      { from: 'o1', to: 'c1', order: 2 },
      { from: 'c1', to: 'o2', order: 2 }
    ]
  },
  {
    id: 'ethanol',
    nameZh: '乙醇（酒精）',
    nameEn: 'Ethanol',
    formula: 'C₂H₅OH',
    boilingPointC: 78.4,
    stateAtRoom: '無色揮發性液體',
    roleZh: '常見於發酵飲品與醫療消毒酒精。',
    structureNoteZh: '含 2 個碳原子與 1 個氧原子（–OH 羥基），低毒性且可被肝臟代謝。',
    atoms: [
      { id: 'c1', element: 'C', x: 92, y: 95 },
      { id: 'c2', element: 'C', x: 138, y: 80 },
      { id: 'o1', element: 'O', x: 182, y: 100 },
      { id: 'h1', element: 'H', x: 64, y: 74 },
      { id: 'h2', element: 'H', x: 66, y: 118 },
      { id: 'h3', element: 'H', x: 96, y: 130 },
      { id: 'h4', element: 'H', x: 136, y: 46 },
      { id: 'h5', element: 'H', x: 162, y: 52 },
      { id: 'h6', element: 'H', x: 210, y: 86 }
    ],
    bonds: [
      { from: 'c1', to: 'c2' },
      { from: 'c2', to: 'o1' },
      { from: 'c1', to: 'h1' },
      { from: 'c1', to: 'h2' },
      { from: 'c1', to: 'h3' },
      { from: 'c2', to: 'h4' },
      { from: 'c2', to: 'h5' },
      { from: 'o1', to: 'h6' }
    ]
  },
  {
    id: 'ethylene-glycol',
    nameZh: '乙二醇（抗凍劑）',
    nameEn: 'Ethylene Glycol',
    formula: 'HOCH₂CH₂OH',
    boilingPointC: 197.3,
    stateAtRoom: '黏稠無色液體',
    roleZh: '汽車水箱抗凍劑主成分；對人體與動物具有劇毒，切勿誤食。',
    structureNoteZh: '與乙醇同樣有 2 個碳原子，但多了一個氧原子（兩個 –OH 羥基），導致沸點大幅升高且具強毒性。',
    atoms: [
      { id: 'o1', element: 'O', x: 68, y: 102 },
      { id: 'c1', element: 'C', x: 112, y: 84 },
      { id: 'c2', element: 'C', x: 162, y: 98 },
      { id: 'o2', element: 'O', x: 206, y: 80 },
      { id: 'h1', element: 'H', x: 42, y: 86 },
      { id: 'h2', element: 'H', x: 108, y: 50 },
      { id: 'h3', element: 'H', x: 134, y: 54 },
      { id: 'h4', element: 'H', x: 158, y: 132 },
      { id: 'h5', element: 'H', x: 184, y: 128 },
      { id: 'h6', element: 'H', x: 232, y: 94 }
    ],
    bonds: [
      { from: 'o1', to: 'c1' },
      { from: 'c1', to: 'c2' },
      { from: 'c2', to: 'o2' },
      { from: 'o1', to: 'h1' },
      { from: 'c1', to: 'h2' },
      { from: 'c1', to: 'h3' },
      { from: 'c2', to: 'h4' },
      { from: 'c2', to: 'h5' },
      { from: 'o2', to: 'h6' }
    ]
  }
]

export interface ElementSymbolEntry {
  nameZh: string
  nameEn: string
  symbol: string
  originNote?: string
}

export const COMMON_ELEMENTS: ElementSymbolEntry[] = [
  { nameZh: '碳', nameEn: 'Carbon', symbol: 'C' },
  { nameZh: '氫', nameEn: 'Hydrogen', symbol: 'H' },
  { nameZh: '氧', nameEn: 'Oxygen', symbol: 'O' },
  { nameZh: '氮', nameEn: 'Nitrogen', symbol: 'N' },
  { nameZh: '鈉', nameEn: 'Sodium', symbol: 'Na', originNote: '源自拉丁文 natrium' },
  { nameZh: '鉀', nameEn: 'Potassium', symbol: 'K', originNote: '源自拉丁文 kalium' },
  { nameZh: '鐵', nameEn: 'Iron', symbol: 'Fe', originNote: '源自拉丁文 ferrum' },
  { nameZh: '銅', nameEn: 'Copper', symbol: 'Cu', originNote: '源自拉丁文 cuprum' },
  { nameZh: '銀', nameEn: 'Silver', symbol: 'Ag', originNote: '源自拉丁文 argentum' },
  { nameZh: '金', nameEn: 'Gold', symbol: 'Au', originNote: '源自拉丁文 aurum' },
  { nameZh: '汞（水銀）', nameEn: 'Mercury', symbol: 'Hg', originNote: '源自拉丁文 hydrargyrum' },
  { nameZh: '鉛', nameEn: 'Lead', symbol: 'Pb', originNote: '源自拉丁文 plumbum' }
]

export interface ElectrolysisResult {
  waterMoles: number
  h2Moles: number
  o2Moles: number
  hMassPercent: number
  oMassPercent: number
  volumeRatioH2ToO2: number
}

const MOLAR_MASS_H = 1.008
const MOLAR_MASS_O = 15.999

export function computeElectrolysisWater(waterMoles: number): ElectrolysisResult {
  const safeMoles = Math.max(0, waterMoles)
  const hMass = 2 * MOLAR_MASS_H
  const oMass = MOLAR_MASS_O
  const total = hMass + oMass
  return {
    waterMoles: safeMoles,
    h2Moles: safeMoles,
    o2Moles: safeMoles / 2,
    hMassPercent: Number(((hMass / total) * 100).toFixed(1)),
    oMassPercent: Number(((oMass / total) * 100).toFixed(1)),
    volumeRatioH2ToO2: 2
  }
}

export type MatterCategory = 'element' | 'compound' | 'homogeneous' | 'heterogeneous'

export interface MatterSample {
  id: string
  nameZh: string
  nameEn: string
  category: MatterCategory
  isUniform: boolean
  hasVariableComposition: boolean
  hasMultipleAtomTypes: boolean
  reasonZh: string
}

export const MATTER_SAMPLES: MatterSample[] = [
  {
    id: 'diamond',
    nameZh: '鑽石（純碳晶體）',
    nameEn: 'Diamond',
    category: 'element',
    isUniform: true,
    hasVariableComposition: false,
    hasMultipleAtomTypes: false,
    reasonZh: '外觀與性質均勻一致，組成固定，且僅由碳（C）單一元素原子構成，屬於純元素。'
  },
  {
    id: 'aspirin',
    nameZh: '純阿斯匹靈（C₉H₈O₄）',
    nameEn: 'Pure Aspirin',
    category: 'compound',
    isUniform: true,
    hasVariableComposition: false,
    hasMultipleAtomTypes: true,
    reasonZh: '無論來源為何，皆固定由 60.0% 碳、4.5% 氫與 35.5% 氧組成，屬於化合物。'
  },
  {
    id: 'brass',
    nameZh: '黃銅合金（銅＋鋅）',
    nameEn: 'Brass Alloy',
    category: 'homogeneous',
    isUniform: true,
    hasVariableComposition: true,
    hasMultipleAtomTypes: true,
    reasonZh: '在顯微鏡下均勻一致，但銅與鋅的比例可依需求調配，屬於均勻混合物（固態溶液）。'
  },
  {
    id: 'granite',
    nameZh: '花崗岩',
    nameEn: 'Granite',
    category: 'heterogeneous',
    isUniform: false,
    hasVariableComposition: true,
    hasMultipleAtomTypes: true,
    reasonZh: '肉眼可見不同礦物顆粒與色塊，各處組成與性質不一致，屬於非均勻混合物。'
  },
  {
    id: 'soda',
    nameZh: '氣泡水（CO₂ 溶於水）',
    nameEn: 'Carbonated Water',
    category: 'homogeneous',
    isUniform: true,
    hasVariableComposition: true,
    hasMultipleAtomTypes: true,
    reasonZh: '未開封前二氧化碳均勻溶於水中且濃度可調，屬於化合物組成的均勻溶液。'
  }
]

export function computeChromatographyPositions(
  solventProgress: number,
  affinityBlue: number,
  affinityRed: number
): { solventFrontY: number; blueY: number; redY: number; separationGap: number } {
  const topY = 24
  const startY = 176
  const maxTravel = startY - topY
  const clampedProgress = Math.min(1, Math.max(0, solventProgress))
  const solventDist = maxTravel * clampedProgress
  const solventFrontY = startY - solventDist

  // Higher affinity to stationary phase means slower movement (smaller Rf)
  const rfBlue = Math.max(0.15, Math.min(0.9, 1 - affinityBlue * 0.75))
  const rfRed = Math.max(0.15, Math.min(0.9, 1 - affinityRed * 0.75))

  const blueY = startY - solventDist * rfBlue
  const redY = startY - solventDist * rfRed

  return {
    solventFrontY: Number(solventFrontY.toFixed(1)),
    blueY: Number(blueY.toFixed(1)),
    redY: Number(redY.toFixed(1)),
    separationGap: Number(Math.abs(blueY - redY).toFixed(1))
  }
}

export function computeWork(forceN: number, distanceM: number): number {
  return forceN * distanceM
}

export function computeKineticEnergy(massKg: number, velocityMs: number): number {
  return 0.5 * massKg * velocityMs * velocityMs
}

export function computeGravitationalPotentialEnergy(
  massKg: number,
  heightM: number,
  g = 9.8
): number {
  return massKg * g * heightM
}

export function computeElectrostaticEnergyRelative(
  q1: number,
  q2: number,
  distanceNm: number
): number {
  const safeDist = Math.max(0.1, distanceNm)
  return (q1 * q2) / safeDist
}

export type EnergyUnit = 'J' | 'kJ' | 'cal' | 'Cal'

const ENERGY_TO_JOULES: Record<EnergyUnit, number> = {
  J: 1,
  kJ: 1000,
  cal: 4.184,
  Cal: 4184
}

export function convertEnergy(value: number, from: EnergyUnit, to: EnergyUnit): number {
  const joules = value * ENERGY_TO_JOULES[from]
  return joules / ENERGY_TO_JOULES[to]
}

export function computePropaneEnergyAndWaterLift(
  propaneMassKg: number,
  liftHeightM = 75,
  g = 9.8
): { energyKJ: number; energyJ: number; waterMassKg: number } {
  const energyKJ = propaneMassKg * 1000 * 46
  const energyJ = energyKJ * 1000
  const waterMassKg = energyJ / (g * liftHeightM)
  return { energyKJ, energyJ, waterMassKg }
}

export interface SiPrefixItem {
  prefix: string
  symbol: string
  exponent: number
  meaning: string
  exampleZh: string
}

export const SI_PREFIXES: SiPrefixItem[] = [
  { prefix: 'Tera', symbol: 'T', exponent: 12, meaning: '10¹²', exampleZh: '1 TW = 10¹² W（全球用電功率量級）' },
  { prefix: 'Giga', symbol: 'G', exponent: 9, meaning: '10⁹', exampleZh: '1 GW = 10⁹ W（大型發電廠發電量）' },
  { prefix: 'Mega', symbol: 'M', exponent: 6, meaning: '10⁶', exampleZh: '1 ML = 10⁶ L（奧運泳池水量約 2.5 ML）' },
  { prefix: 'Kilo', symbol: 'k', exponent: 3, meaning: '10³', exampleZh: '1 km = 1000 m（標準跑道 2.5 圈）' },
  { prefix: 'Deci', symbol: 'd', exponent: -1, meaning: '10⁻¹', exampleZh: '1 dm³ = 1 L（1 公升立方盒）' },
  { prefix: 'Centi', symbol: 'c', exponent: -2, meaning: '10⁻²', exampleZh: '1 cm = 0.01 m（指尖寬度約 1 cm）' },
  { prefix: 'Milli', symbol: 'm', exponent: -3, meaning: '10⁻³', exampleZh: '1 mg = 10⁻³ g（藥錠常見劑量單位）' },
  { prefix: 'Micro', symbol: 'μ', exponent: -6, meaning: '10⁻⁶', exampleZh: '57 μm（人類髮絲直徑約 50–100 μm）' },
  { prefix: 'Nano', symbol: 'n', exponent: -9, meaning: '10⁻⁹', exampleZh: '1 nm = 10⁻⁹ m（奈米材料與分子尺度）' },
  { prefix: 'Pico', symbol: 'p', exponent: -12, meaning: '10⁻¹²', exampleZh: '100 pm（化學鍵長約 100–150 pm）' },
  { prefix: 'Femto', symbol: 'f', exponent: -15, meaning: '10⁻¹⁵', exampleZh: '1 fs = 10⁻¹⁵ s（分子振動時間尺度）' }
]

export function celsiusToKelvin(celsius: number): number {
  return celsius + 273.15
}

export function kelvinToCelsius(kelvin: number): number {
  return kelvin - 273.15
}

export function celsiusToFahrenheit(celsius: number): number {
  return (9 / 5) * celsius + 32
}

export function fahrenheitToCelsius(fahrenheit: number): number {
  return (5 / 9) * (fahrenheit - 32)
}

export function computeDensity(massG: number, volumeCm3: number): number {
  if (volumeCm3 <= 0) return 0
  return massG / volumeCm3
}

export interface SubstanceDensity {
  id: string
  nameZh: string
  nameEn: string
  densityGcm3: number
  state: 'solid' | 'liquid' | 'gas'
  colorClass: string
}

export const SUBSTANCE_DENSITIES: SubstanceDensity[] = [
  { id: 'balsa', nameZh: '輕木', nameEn: 'Balsa wood', densityGcm3: 0.16, state: 'solid', colorClass: 'bg-amber-200' },
  { id: 'hexane', nameZh: '正己烷', nameEn: 'Hexane', densityGcm3: 0.659, state: 'liquid', colorClass: 'bg-sky-200' },
  { id: 'ethanol', nameZh: '乙醇', nameEn: 'Ethanol', densityGcm3: 0.79, state: 'liquid', colorClass: 'bg-cyan-200' },
  { id: 'oak', nameZh: '橡木', nameEn: 'Oak wood', densityGcm3: 0.9, state: 'solid', colorClass: 'bg-amber-600' },
  { id: 'water', nameZh: '水', nameEn: 'Water', densityGcm3: 1.0, state: 'liquid', colorClass: 'bg-teal-300' },
  { id: 'ethylene-glycol', nameZh: '乙二醇', nameEn: 'Ethylene glycol', densityGcm3: 1.09, state: 'liquid', colorClass: 'bg-indigo-300' },
  { id: 'salt', nameZh: '食鹽', nameEn: 'Table salt', densityGcm3: 2.16, state: 'solid', colorClass: 'bg-stone-200' },
  { id: 'aluminum', nameZh: '鋁', nameEn: 'Aluminum', densityGcm3: 2.7, state: 'solid', colorClass: 'bg-slate-300' },
  { id: 'iron', nameZh: '鐵', nameEn: 'Iron', densityGcm3: 7.9, state: 'solid', colorClass: 'bg-slate-500' },
  { id: 'gold', nameZh: '金', nameEn: 'Gold', densityGcm3: 19.32, state: 'solid', colorClass: 'bg-amber-400' }
]

/**
 * Given three immiscible liquid layers sorted top-to-bottom by increasing density:
 * Hexane (0.659 g/cm³), Water (1.00 g/cm³), Diiodomethane (3.32 g/cm³),
 * returns normalized vertical position (0 = top surface, 1 = bottom of beaker)
 * and a human-readable buoyancy description.
 */
export function computeBuoyancyInThreeLayers(objectDensityGcm3: number): {
  positionRatio: number
  layerDescriptionZh: string
} {
  if (objectDensityGcm3 < 0.659) {
    return {
      positionRatio: 0.14,
      layerDescriptionZh: '浮在最上層（正己烷 0.659 g/cm³ 表面）'
    }
  }
  if (objectDensityGcm3 < 1.0) {
    return {
      positionRatio: 0.37,
      layerDescriptionZh: '沉入正己烷中，浮在水層（1.00 g/cm³）介面'
    }
  }
  if (objectDensityGcm3 < 3.32) {
    return {
      positionRatio: 0.64,
      layerDescriptionZh: '沉入水層中，浮在二碘甲烷（3.32 g/cm³）介面'
    }
  }
  return {
    positionRatio: 0.9,
    layerDescriptionZh: '密度大於所有液層，沉至燒杯底部'
  }
}

export type DigitRole =
  | 'nonzero'
  | 'captive-zero'
  | 'leading-zero'
  | 'trailing-zero-sig'
  | 'trailing-zero-ambig'
  | 'punctuation'

export interface SigFigAnalysis {
  valid: boolean
  count: number
  decimalPlaces: number
  mantissa: string
  exponentPart: string
  digitRoles: { char: string; role: DigitRole }[]
  explanationZh: string
}

export function analyzeSignificantFigures(rawInput: string): SigFigAnalysis {
  const cleaned = rawInput.trim().replace(/,/g, '')
  const match = cleaned.match(/^([+-]?)(\d+(?:\.\d*)?|\.\d+)(?:[eE]([+-]?\d+))?$/)

  if (!match) {
    return {
      valid: false,
      count: 0,
      decimalPlaces: 0,
      mantissa: cleaned,
      exponentPart: '',
      digitRoles: [],
      explanationZh: '請輸入有效數字格式，例如 0.01080、1005、5000 或 6.023e23。'
    }
  }

  const sign = match[1] ?? ''
  const mantissa = match[2] ?? ''
  const exp = match[3] ? ` × 10^${match[3]}` : ''
  const hasDecimal = mantissa.includes('.')

  const decimalPlaces = hasDecimal ? (mantissa.split('.')[1]?.length ?? 0) : 0

  // Find first and last nonzero digit indices in mantissa
  let firstNonZero = -1
  let lastNonZero = -1
  for (let i = 0; i < mantissa.length; i++) {
    const ch = mantissa[i]
    if (ch >= '1' && ch <= '9') {
      if (firstNonZero === -1) firstNonZero = i
      lastNonZero = i
    }
  }

  const digitRoles: { char: string; role: DigitRole }[] = []
  if (sign) {
    digitRoles.push({ char: sign, role: 'punctuation' })
  }

  let count = 0
  if (firstNonZero === -1) {
    // All zeros (e.g. 0.00)
    for (const ch of mantissa) {
      digitRoles.push({
        char: ch,
        role: ch === '.' ? 'punctuation' : 'leading-zero'
      })
    }
    return {
      valid: true,
      count: 0,
      decimalPlaces,
      mantissa,
      exponentPart: exp,
      digitRoles,
      explanationZh: '僅含零的數值沒有非零有效數字。'
    }
  }

  for (let i = 0; i < mantissa.length; i++) {
    const ch = mantissa[i]!
    if (ch === '.') {
      digitRoles.push({ char: ch, role: 'punctuation' })
      continue
    }
    if (i < firstNonZero) {
      digitRoles.push({ char: ch, role: 'leading-zero' })
    } else if (i > lastNonZero) {
      if (hasDecimal) {
        digitRoles.push({ char: ch, role: 'trailing-zero-sig' })
        count++
      } else {
        digitRoles.push({ char: ch, role: 'trailing-zero-ambig' })
      }
    } else if (ch === '0') {
      digitRoles.push({ char: ch, role: 'captive-zero' })
      count++
    } else {
      digitRoles.push({ char: ch, role: 'nonzero' })
      count++
    }
  }

  let explanationZh = `共有 ${count} 位有效數字。`
  if (!hasDecimal && lastNonZero < mantissa.length - 1) {
    explanationZh += ' 由於沒有小數點，末尾的零預設不計為有效數字（建議改用科學記號明確標示）。'
  } else if (hasDecimal && lastNonZero < mantissa.length - 1) {
    explanationZh += ' 含有小數點，因此末尾的零皆為有效數字。'
  }
  if (exp) {
    explanationZh += ' 指數部分（10 的次方）不增加有效數字位數。'
  }

  return {
    valid: true,
    count,
    decimalPlaces,
    mantissa,
    exponentPart: exp,
    digitRoles,
    explanationZh
  }
}

export function roundToSigFigs(value: number, sigFigs: number): {
  rounded: number
  formatted: string
  scientific: string
} {
  if (value === 0 || !Number.isFinite(value)) {
    return { rounded: 0, formatted: '0', scientific: '0' }
  }
  const n = Math.max(1, Math.floor(sigFigs))
  const magnitude = Math.floor(Math.log10(Math.abs(value)))
  const factor = Math.pow(10, n - 1 - magnitude)
  const rounded = Math.round(value * factor) / factor
  const formatted = Number(rounded.toPrecision(n)).toString()
  const scientific = rounded.toExponential(n - 1)
  return { rounded, formatted, scientific }
}

export function evaluateSigFigOperation(
  aStr: string,
  bStr: string,
  op: '+' | '-' | '*' | '/'
): {
  valid: boolean
  raw: number
  formatted: string
  scientific: string
  ruleSummaryZh: string
} {
  const aInfo = analyzeSignificantFigures(aStr)
  const bInfo = analyzeSignificantFigures(bStr)
  const aNum = Number(aStr.trim())
  const bNum = Number(bStr.trim())

  if (!aInfo.valid || !bInfo.valid || !Number.isFinite(aNum) || !Number.isFinite(bNum)) {
    return {
      valid: false,
      raw: NaN,
      formatted: '—',
      scientific: '—',
      ruleSummaryZh: '請輸入有效的數值。'
    }
  }

  if (op === '/' && bNum === 0) {
    return {
      valid: false,
      raw: NaN,
      formatted: '—',
      scientific: '—',
      ruleSummaryZh: '除數不可為 0。'
    }
  }

  if (op === '+' || op === '-') {
    const raw = op === '+' ? aNum + bNum : aNum - bNum
    const minDecimals = Math.min(aInfo.decimalPlaces, bInfo.decimalPlaces)
    const factor = Math.pow(10, minDecimals)
    const rounded = Math.round(raw * factor) / factor
    const formatted = rounded.toFixed(minDecimals)
    return {
      valid: true,
      raw,
      formatted,
      scientific: rounded.toExponential(),
      ruleSummaryZh: `加減運算看「最少小數位數」：兩數小數位數分別為 ${aInfo.decimalPlaces} 與 ${bInfo.decimalPlaces}，結果取 ${minDecimals} 位小數。`
    }
  }

  const raw = op === '*' ? aNum * bNum : aNum / bNum
  const minSig = Math.max(1, Math.min(aInfo.count, bInfo.count))
  const { formatted, scientific } = roundToSigFigs(raw, minSig)
  return {
    valid: true,
    raw,
    formatted,
    scientific,
    ruleSummaryZh: `乘除運算看「最少有效數字位數」：兩數有效數字分別為 ${aInfo.count} 位與 ${bInfo.count} 位，結果取 ${minSig} 位有效數字。`
  }
}

export interface DartPoint {
  x: number
  y: number
}

export function evaluateDartStats(points: DartPoint[]): {
  meanRadius: number
  spreadStdDev: number
  accuracyLabel: string
  precisionLabel: string
} {
  if (points.length === 0) {
    return {
      meanRadius: 0,
      spreadStdDev: 0,
      accuracyLabel: '尚無數據',
      precisionLabel: '尚無數據'
    }
  }

  const meanX = points.reduce((sum, p) => sum + p.x, 0) / points.length
  const meanY = points.reduce((sum, p) => sum + p.y, 0) / points.length
  const meanRadius = Math.hypot(meanX, meanY)

  const sqDists = points.map((p) => (p.x - meanX) ** 2 + (p.y - meanY) ** 2)
  const spreadStdDev = Math.sqrt(sqDists.reduce((s, d) => s + d, 0) / points.length)

  return {
    meanRadius: Number(meanRadius.toFixed(1)),
    spreadStdDev: Number(spreadStdDev.toFixed(1)),
    accuracyLabel: meanRadius <= 18 ? '高準確度（接近真實值）' : '低準確度（偏離靶心）',
    precisionLabel: spreadStdDev <= 14 ? '高精密度（數據高度集中）' : '低精密度（數據分散）'
  }
}

export interface ConversionFactorStep {
  id: string
  numeratorLabel: string
  denominatorLabel: string
  numeratorValue: number
  denominatorValue: number
  cancelsUnit: string
  producesUnit: string
}

export interface DimensionalChallenge {
  id: string
  titleZh: string
  promptZh: string
  initialValue: number
  initialUnit: string
  targetUnit: string
  sigFigs: number
  ballparkZh: string
  steps: ConversionFactorStep[]
}

export const DIMENSIONAL_CHALLENGES: DimensionalChallenge[] = [
  {
    id: 'lb-to-g',
    titleZh: '體重換算：磅轉公克',
    promptZh: '一位運動員體重為 115 lb，若 1 lb = 453.6 g，換算成公克（g）是多少？',
    initialValue: 115,
    initialUnit: 'lb',
    targetUnit: 'g',
    sigFigs: 3,
    ballparkZh: '約 115 × 450 ≈ 5.2 × 10⁴ g',
    steps: [
      {
        id: 'step-lb-g',
        numeratorLabel: '453.6 g',
        denominatorLabel: '1 lb',
        numeratorValue: 453.6,
        denominatorValue: 1,
        cancelsUnit: 'lb',
        producesUnit: 'g'
      }
    ]
  },
  {
    id: 'ms-to-mph',
    titleZh: '分子速率：m/s 轉 mi/hr',
    promptZh: '25 °C 空氣中氮氣分子的平均速率為 515 m/s，換算成英里/小時（mi/hr）是多少？（1 mi = 1.6093 km）',
    initialValue: 515,
    initialUnit: 'm/s',
    targetUnit: 'mi/hr',
    sigFigs: 3,
    ballparkZh: '500 m/s = 0.5 km/s ≈ 0.3 mi/s × 3600 ≈ 1100–1200 mi/hr',
    steps: [
      {
        id: 'step-m-km',
        numeratorLabel: '1 km',
        denominatorLabel: '1000 m',
        numeratorValue: 1,
        denominatorValue: 1000,
        cancelsUnit: 'm',
        producesUnit: 'km/s'
      },
      {
        id: 'step-km-mi',
        numeratorLabel: '1 mi',
        denominatorLabel: '1.6093 km',
        numeratorValue: 1,
        denominatorValue: 1.6093,
        cancelsUnit: 'km',
        producesUnit: 'mi/s'
      },
      {
        id: 'step-s-min',
        numeratorLabel: '60 s',
        denominatorLabel: '1 min',
        numeratorValue: 60,
        denominatorValue: 1,
        cancelsUnit: 's',
        producesUnit: 'mi/min'
      },
      {
        id: 'step-min-hr',
        numeratorLabel: '60 min',
        denominatorLabel: '1 hr',
        numeratorValue: 60,
        denominatorValue: 1,
        cancelsUnit: 'min',
        producesUnit: 'mi/hr'
      }
    ]
  },
  {
    id: 'vol-gold',
    titleZh: '立體體積與密度：in³ 轉 g',
    promptZh: '一塊體積為 2.00 in.³ 的純金塊（密度 19.3 g/cm³），其質量是多少公克？（1 in. = 2.54 cm）',
    initialValue: 2.0,
    initialUnit: 'in.³',
    targetUnit: 'g',
    sigFigs: 3,
    ballparkZh: '1 in.³ ≈ 16 cm³ → 2 × 16 × 19 ≈ 600 g',
    steps: [
      {
        id: 'step-in3-cm3',
        numeratorLabel: '(2.54 cm)³',
        denominatorLabel: '(1 in.)³',
        numeratorValue: 2.54 ** 3,
        denominatorValue: 1,
        cancelsUnit: 'in.³',
        producesUnit: 'cm³'
      },
      {
        id: 'step-cm3-g',
        numeratorLabel: '19.3 g',
        denominatorLabel: '1 cm³',
        numeratorValue: 19.3,
        denominatorValue: 1,
        cancelsUnit: 'cm³',
        producesUnit: 'g'
      }
    ]
  }
]

export function computeUnitConversionChain(
  initialValue: number,
  steps: { numeratorValue: number; denominatorValue: number }[]
): number {
  return steps.reduce((acc, s) => (acc * s.numeratorValue) / s.denominatorValue, initialValue)
}
