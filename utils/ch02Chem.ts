// Chapter 2: Atoms, Molecules, and Ions — Pure Chemistry Models & Calculations

export const ELEMENTARY_CHARGE_C = 1.602e-19
export const ELECTRON_CHARGE_TO_MASS_C_PER_G = 1.76e8
export const AMU_TO_GRAMS = 1.66054e-24

export const SUBATOMIC_PARTICLES = [
  {
    id: 'proton',
    nameZh: '質子',
    nameEn: 'Proton',
    symbol: 'p⁺',
    relativeCharge: '1+',
    chargeC: '+1.602 × 10⁻¹⁹ C',
    massU: 1.0073,
    locationZh: '原子核內',
    discovererZh: '拉塞福 (1919)'
  },
  {
    id: 'neutron',
    nameZh: '中子',
    nameEn: 'Neutron',
    symbol: 'n⁰',
    relativeCharge: '0 (電中性)',
    chargeC: '0 C',
    massU: 1.0087,
    locationZh: '原子核內',
    discovererZh: '查兌克 (1932)'
  },
  {
    id: 'electron',
    nameZh: '電子',
    nameEn: 'Electron',
    symbol: 'e⁻',
    relativeCharge: '1−',
    chargeC: '−1.602 × 10⁻¹⁹ C',
    massU: 5.486e-4,
    locationZh: '核外電子雲空間',
    discovererZh: '湯姆森 (1897)'
  }
] as const

export interface MultipleProportionResult {
  ratioBperA1: number
  ratioBperA2: number
  relativeRatio: number
  nearestInt1: number
  nearestInt2: number
}

/**
 * Calculates the mass of B per gram of A for two compounds and their small whole-number ratio.
 */
export function calcMultipleProportionRatio(
  massA1: number,
  massB1: number,
  massA2: number,
  massB2: number
): MultipleProportionResult {
  if (massA1 <= 0 || massA2 <= 0 || massB1 <= 0 || massB2 <= 0) {
    return { ratioBperA1: 0, ratioBperA2: 0, relativeRatio: 0, nearestInt1: 1, nearestInt2: 1 }
  }
  const ratioBperA1 = massB1 / massA1
  const ratioBperA2 = massB2 / massA2
  const relativeRatio = ratioBperA2 / ratioBperA1

  // Find simple small whole-number ratio (denominator 1..4)
  let bestDenom = 1
  let bestNum = Math.round(relativeRatio)
  let minErr = Math.abs(relativeRatio - bestNum)
  for (let d = 1; d <= 4; d++) {
    const n = Math.round(relativeRatio * d)
    const err = Math.abs(relativeRatio - n / d)
    if (err < minErr - 1e-6) {
      minErr = err
      bestDenom = d
      bestNum = n
    }
  }
  const divisor = gcd(Math.max(1, bestNum), bestDenom)
  return {
    ratioBperA1,
    ratioBperA2,
    relativeRatio,
    nearestInt1: bestDenom / divisor,
    nearestInt2: bestNum / divisor
  }
}

export function calcElectronMassFromOilDrop(
  chargeC: number = ELEMENTARY_CHARGE_C,
  chargeToMassCPerG: number = ELECTRON_CHARGE_TO_MASS_C_PER_G
): number {
  if (chargeToMassCPerG <= 0) return 0
  return chargeC / chargeToMassCPerG
}

export function calcCathodeRayDeflection(electricStrength: number, magneticStrength: number) {
  // Positive electricStrength pushes beam upward (+), positive magneticStrength pushes downward (-)
  const net = electricStrength - magneticStrength
  const balanced = Math.abs(net) < 0.05
  return {
    net,
    balanced,
    direction: balanced ? 'straight' : net > 0 ? 'up' : 'down'
  }
}

export const OIL_DROP_OBSERVATIONS = [
  { label: '油滴 A', chargeC: 1.60e-19 },
  { label: '油滴 B', chargeC: 3.15e-19 },
  { label: '油滴 C', chargeC: 4.81e-19 },
  { label: '油滴 D', chargeC: 6.31e-19 }
] as const

export function estimateElectronsOnOilDrop(
  dropChargeC: number,
  unitChargeC: number = ELEMENTARY_CHARGE_C
): number {
  if (unitChargeC <= 0) return 0
  return Math.round(dropChargeC / unitChargeC)
}

/**
 * Estimates fraction of alpha particles scattered at large angles by a thin foil.
 */
export function calcRutherfordScatterFraction(
  atomDiameterPm: number,
  nucleusDiameterPm: number,
  layers: number = 2
): number {
  if (atomDiameterPm <= 0 || nucleusDiameterPm <= 0 || layers <= 0) return 0
  const singleLayerFraction = Math.pow(nucleusDiameterPm / atomDiameterPm, 2)
  return singleLayerFraction * layers
}

export interface NuclideComposition {
  atomicNumber: number
  massNumber: number
  netCharge: number
  chargeLabel: string
  isNeutral: boolean
  isCation: boolean
  isAnion: boolean
}

export function calcNuclideComposition(
  protons: number,
  neutrons: number,
  electrons: number
): NuclideComposition {
  const z = Math.max(0, Math.round(protons))
  const n = Math.max(0, Math.round(neutrons))
  const e = Math.max(0, Math.round(electrons))
  const netCharge = z - e
  let chargeLabel = '電中性 (0)'
  if (netCharge > 0) chargeLabel = netCharge === 1 ? '1+' : `${netCharge}+`
  if (netCharge < 0) chargeLabel = netCharge === -1 ? '1−' : `${Math.abs(netCharge)}−`
  return {
    atomicNumber: z,
    massNumber: z + n,
    netCharge,
    chargeLabel,
    isNeutral: netCharge === 0,
    isCation: netCharge > 0,
    isAnion: netCharge < 0
  }
}

/**
 * Calculates how many atoms of a given diameter (pm) fit side by side across a length (mm).
 */
export function calcAtomsAlongLength(lengthMm: number, atomDiameterPm: number): number {
  if (lengthMm <= 0 || atomDiameterPm <= 0) return 0
  const lengthPm = lengthMm * 1e9 // 1 mm = 10^-3 m = 10^9 pm
  return lengthPm / atomDiameterPm
}

export interface IsotopeEntry {
  label: string
  massNumber: number
  massU: number
  abundancePercent: number
}

export function calcAverageAtomicWeight(isotopes: IsotopeEntry[]): {
  atomicWeight: number
  totalAbundance: number
} {
  const totalAbundance = isotopes.reduce((sum, iso) => sum + iso.abundancePercent, 0)
  if (totalAbundance <= 0) return { atomicWeight: 0, totalAbundance: 0 }
  const weightedSum = isotopes.reduce(
    (sum, iso) => sum + iso.massU * (iso.abundancePercent / 100),
    0
  )
  return {
    atomicWeight: weightedSum,
    totalAbundance
  }
}

/**
 * Given two isotope masses and the element's average atomic weight, returns fractional abundances (%).
 */
export function solveTwoIsotopeAbundance(
  mass1U: number,
  mass2U: number,
  avgWeightU: number
): { abundance1Percent: number; abundance2Percent: number } {
  if (Math.abs(mass1U - mass2U) < 1e-9) {
    return { abundance1Percent: 50, abundance2Percent: 50 }
  }
  const f1 = (avgWeightU - mass2U) / (mass1U - mass2U)
  const clampedF1 = Math.min(1, Math.max(0, f1))
  return {
    abundance1Percent: clampedF1 * 100,
    abundance2Percent: (1 - clampedF1) * 100
  }
}

export interface IsotopePreset {
  id: string
  symbol: string
  nameZh: string
  nameEn: string
  isotopes: IsotopeEntry[]
}

export const ISOTOPE_PRESETS: IsotopePreset[] = [
  {
    id: 'Cl',
    symbol: 'Cl',
    nameZh: '氯',
    nameEn: 'Chlorine',
    isotopes: [
      { label: '³⁵Cl', massNumber: 35, massU: 34.969, abundancePercent: 75.78 },
      { label: '³⁷Cl', massNumber: 37, massU: 36.966, abundancePercent: 24.22 }
    ]
  },
  {
    id: 'C',
    symbol: 'C',
    nameZh: '碳',
    nameEn: 'Carbon',
    isotopes: [
      { label: '¹²C', massNumber: 12, massU: 12.0, abundancePercent: 98.93 },
      { label: '¹³C', massNumber: 13, massU: 13.00335, abundancePercent: 1.07 }
    ]
  },
  {
    id: 'Si',
    symbol: 'Si',
    nameZh: '矽',
    nameEn: 'Silicon',
    isotopes: [
      { label: '²⁸Si', massNumber: 28, massU: 27.97693, abundancePercent: 92.23 },
      { label: '²⁹Si', massNumber: 29, massU: 28.97649, abundancePercent: 4.68 },
      { label: '³⁰Si', massNumber: 30, massU: 29.97377, abundancePercent: 3.09 }
    ]
  },
  {
    id: 'Fe',
    symbol: 'Fe',
    nameZh: '鐵',
    nameEn: 'Iron',
    isotopes: [
      { label: '⁵⁴Fe', massNumber: 54, massU: 53.9396, abundancePercent: 5.85 },
      { label: '⁵⁶Fe', massNumber: 56, massU: 55.9349, abundancePercent: 91.75 },
      { label: '⁵⁷Fe', massNumber: 57, massU: 56.9354, abundancePercent: 2.12 }
    ]
  },
  {
    id: 'Br',
    symbol: 'Br',
    nameZh: '溴',
    nameEn: 'Bromine',
    isotopes: [
      { label: '⁷⁹Br', massNumber: 79, massU: 78.9183, abundancePercent: 50.69 },
      { label: '⁸¹Br', massNumber: 81, massU: 80.9163, abundancePercent: 49.31 }
    ]
  },
  {
    id: 'Pb',
    symbol: 'Pb',
    nameZh: '鉛',
    nameEn: 'Lead',
    isotopes: [
      { label: '²⁰⁴Pb', massNumber: 204, massU: 203.973, abundancePercent: 1.4 },
      { label: '²⁰⁶Pb', massNumber: 206, massU: 205.9744, abundancePercent: 24.1 },
      { label: '²⁰⁷Pb', massNumber: 207, massU: 206.9759, abundancePercent: 22.1 },
      { label: '²⁰⁸Pb', massNumber: 208, massU: 207.9766, abundancePercent: 52.4 }
    ]
  }
]

export type ElementCategory = 'metal' | 'metalloid' | 'nonmetal'
export type ElementFamily =
  | 'alkali'
  | 'alkaline-earth'
  | 'transition'
  | 'chalcogen'
  | 'halogen'
  | 'noble-gas'
  | 'other'

export interface PeriodicElement {
  z: number
  symbol: string
  nameZh: string
  nameEn: string
  mass: number
  group: number
  period: number
  category: ElementCategory
  family: ElementFamily
  state: 'gas' | 'liquid' | 'solid'
  typicalIon?: string
  lifeRole?: 'major' | 'ion' | 'trace'
  noteZh: string
}

export const PERIODIC_ELEMENTS: PeriodicElement[] = [
  { z: 1, symbol: 'H', nameZh: '氫', nameEn: 'Hydrogen', mass: 1.008, group: 1, period: 1, category: 'nonmetal', family: 'other', state: 'gas', typicalIon: 'H⁺ / H⁻', lifeRole: 'major', noteZh: '雖位於第 1 族上方，但屬於非金屬；常以雙原子分子 H₂ 存在。' },
  { z: 2, symbol: 'He', nameZh: '氦', nameEn: 'Helium', mass: 4.0026, group: 18, period: 1, category: 'nonmetal', family: 'noble-gas', state: 'gas', noteZh: '極不活潑的鈍氣元素，自然界中以單原子氣體存在。' },
  { z: 3, symbol: 'Li', nameZh: '鋰', nameEn: 'Lithium', mass: 6.94, group: 1, period: 2, category: 'metal', family: 'alkali', state: 'solid', typicalIon: 'Li⁺', noteZh: '最輕的鹼金屬，質地柔軟且化學活性極高。' },
  { z: 4, symbol: 'Be', nameZh: '鈹', nameEn: 'Beryllium', mass: 9.0122, group: 2, period: 2, category: 'metal', family: 'alkaline-earth', state: 'solid', typicalIon: 'Be²⁺', noteZh: '第 2 族鹼土金屬，常形成 2+ 陽離子。' },
  { z: 5, symbol: 'B', nameZh: '硼', nameEn: 'Boron', mass: 10.81, group: 13, period: 2, category: 'metalloid', family: 'other', state: 'solid', lifeRole: 'trace', noteZh: '位於金屬與非金屬階梯線上的類金屬，兼具部分兩者性質。' },
  { z: 6, symbol: 'C', nameZh: '碳', nameEn: 'Carbon', mass: 12.011, group: 14, period: 2, category: 'nonmetal', family: 'other', state: 'solid', lifeRole: 'major', noteZh: '有機化合物的核心骨架元素，也是原子質量單位（¹²C = 12 u）的基準。' },
  { z: 7, symbol: 'N', nameZh: '氮', nameEn: 'Nitrogen', mass: 14.007, group: 15, period: 2, category: 'nonmetal', family: 'other', state: 'gas', typicalIon: 'N³⁻', lifeRole: 'major', noteZh: '大氣主要成分，常以雙原子分子 N₂ 存在，亦為蛋白質與 DNA 關鍵元素。' },
  { z: 8, symbol: 'O', nameZh: '氧', nameEn: 'Oxygen', mass: 15.999, group: 16, period: 2, category: 'nonmetal', family: 'chalcogen', state: 'gas', typicalIon: 'O²⁻', lifeRole: 'major', noteZh: '氧族元素，常見形式為 O₂ 與臭氧 O₃；離子化合物中多形成 O²⁻。' },
  { z: 9, symbol: 'F', nameZh: '氟', nameEn: 'Fluorine', mass: 18.998, group: 17, period: 2, category: 'nonmetal', family: 'halogen', state: 'gas', typicalIon: 'F⁻', lifeRole: 'trace', noteZh: '反應性極強的鹵素非金屬，以雙原子分子 F₂ 存在。' },
  { z: 10, symbol: 'Ne', nameZh: '氖', nameEn: 'Neon', mass: 20.180, group: 18, period: 2, category: 'nonmetal', family: 'noble-gas', state: 'gas', noteZh: '第 2 週期鈍氣，電子排列穩定、幾乎不參與化學反應。' },
  { z: 11, symbol: 'Na', nameZh: '鈉', nameEn: 'Sodium', mass: 22.990, group: 1, period: 3, category: 'metal', family: 'alkali', state: 'solid', typicalIon: 'Na⁺', lifeRole: 'ion', noteZh: '柔軟高活性鹼金屬，遇水劇烈反應；失去 1 個電子後成穩定的 Na⁺。' },
  { z: 12, symbol: 'Mg', nameZh: '鎂', nameEn: 'Magnesium', mass: 24.305, group: 2, period: 3, category: 'metal', family: 'alkaline-earth', state: 'solid', typicalIon: 'Mg²⁺', lifeRole: 'ion', noteZh: '鹼土金屬，常失去 2 個電子形成 Mg²⁺，為生物必需離子之一。' },
  { z: 13, symbol: 'Al', nameZh: '鋁', nameEn: 'Aluminum', mass: 26.982, group: 13, period: 3, category: 'metal', family: 'other', state: 'solid', typicalIon: 'Al³⁺', noteZh: '輕金屬，具良好導電導熱性，主要形成單一電荷 Al³⁺。' },
  { z: 14, symbol: 'Si', nameZh: '矽', nameEn: 'Silicon', mass: 28.085, group: 14, period: 3, category: 'metalloid', family: 'other', state: 'solid', lifeRole: 'trace', noteZh: '典型類金屬半導體材料，地殼含量極高。' },
  { z: 15, symbol: 'P', nameZh: '磷', nameEn: 'Phosphorus', mass: 30.974, group: 15, period: 3, category: 'nonmetal', family: 'other', state: 'solid', typicalIon: 'P³⁻', lifeRole: 'major', noteZh: '生物體六大核心元素之一，存在於 DNA 與能量分子中。' },
  { z: 16, symbol: 'S', nameZh: '硫', nameEn: 'Sulfur', mass: 32.06, group: 16, period: 3, category: 'nonmetal', family: 'chalcogen', state: 'solid', typicalIon: 'S²⁻', lifeRole: 'major', noteZh: '黃色非金屬固體，屬氧族元素，常形成 S²⁻ 與硫酸根 SO₄²⁻。' },
  { z: 17, symbol: 'Cl', nameZh: '氯', nameEn: 'Chlorine', mass: 35.45, group: 17, period: 3, category: 'nonmetal', family: 'halogen', state: 'gas', typicalIon: 'Cl⁻', lifeRole: 'ion', noteZh: '黃綠色有毒雙原子氣體 Cl₂，得到 1 個電子即成為穩定的氯離子 Cl⁻。' },
  { z: 18, symbol: 'Ar', nameZh: '氬', nameEn: 'Argon', mass: 39.948, group: 18, period: 3, category: 'nonmetal', family: 'noble-gas', state: 'gas', noteZh: '空氣中含量第三高的氣體，屬極穩定的鈍氣。' },
  { z: 19, symbol: 'K', nameZh: '鉀', nameEn: 'Potassium', mass: 39.098, group: 1, period: 4, category: 'metal', family: 'alkali', state: 'solid', typicalIon: 'K⁺', lifeRole: 'ion', noteZh: '鹼金屬，神經傳導所需的重要陽離子 K⁺ 來源。' },
  { z: 20, symbol: 'Ca', nameZh: '鈣', nameEn: 'Calcium', mass: 40.078, group: 2, period: 4, category: 'metal', family: 'alkaline-earth', state: 'solid', typicalIon: 'Ca²⁺', lifeRole: 'ion', noteZh: '鹼土金屬，Ca²⁺ 為骨骼生成與神經訊號傳遞的必需離子。' },
  { z: 22, symbol: 'Ti', nameZh: '鈦', nameEn: 'Titanium', mass: 47.867, group: 4, period: 4, category: 'metal', family: 'transition', state: 'solid', typicalIon: 'Ti⁴⁺', noteZh: '高強度輕質過渡金屬，二氧化鈦 TiO₂ 廣泛應用於白色顏料。' },
  { z: 24, symbol: 'Cr', nameZh: '鉻', nameEn: 'Chromium', mass: 51.996, group: 6, period: 4, category: 'metal', family: 'transition', state: 'solid', typicalIon: 'Cr³⁺', lifeRole: 'trace', noteZh: '過渡金屬，可形成 Cr³⁺ 與鉻酸根 CrO₄²⁻ 等多種多彩化合物。' },
  { z: 25, symbol: 'Mn', nameZh: '錳', nameEn: 'Manganese', mass: 54.938, group: 7, period: 4, category: 'metal', family: 'transition', state: 'solid', typicalIon: 'Mn²⁺', lifeRole: 'trace', noteZh: '具多種氧化態的過渡金屬，常見於 Mn²⁺ 與過錳酸根 MnO₄⁻。' },
  { z: 26, symbol: 'Fe', nameZh: '鐵', nameEn: 'Iron', mass: 55.845, group: 8, period: 4, category: 'metal', family: 'transition', state: 'solid', typicalIon: 'Fe²⁺ / Fe³⁺', lifeRole: 'trace', noteZh: '可形成 Fe²⁺ 與 Fe³⁺ 兩種陽離子，對應化合物顏色與性質截然不同。' },
  { z: 27, symbol: 'Co', nameZh: '鈷', nameEn: 'Cobalt', mass: 58.933, group: 9, period: 4, category: 'metal', family: 'transition', state: 'solid', typicalIon: 'Co²⁺', lifeRole: 'trace', noteZh: '過渡金屬，維生素 B₁₂ 的核心微量元素。' },
  { z: 28, symbol: 'Ni', nameZh: '鎳', nameEn: 'Nickel', mass: 58.693, group: 10, period: 4, category: 'metal', family: 'transition', state: 'solid', typicalIon: 'Ni²⁺', lifeRole: 'trace', noteZh: '常用於合金與電池的過渡金屬。' },
  { z: 29, symbol: 'Cu', nameZh: '銅', nameEn: 'Copper', mass: 63.546, group: 11, period: 4, category: 'metal', family: 'transition', state: 'solid', typicalIon: 'Cu⁺ / Cu²⁺', lifeRole: 'trace', noteZh: '「鑄幣金屬」之一，可形成 Cu⁺ 與 Cu²⁺，人體需微量銅協助血紅素合成。' },
  { z: 30, symbol: 'Zn', nameZh: '鋅', nameEn: 'Zinc', mass: 65.38, group: 12, period: 4, category: 'metal', family: 'transition', state: 'solid', typicalIon: 'Zn²⁺', lifeRole: 'trace', noteZh: '雖屬過渡金屬區，但固定形成單一電荷 Zn²⁺，命名時不需加羅馬數字。' },
  { z: 31, symbol: 'Ga', nameZh: '鎵', nameEn: 'Gallium', mass: 69.723, group: 13, period: 4, category: 'metal', family: 'other', state: 'solid', typicalIon: 'Ga³⁺', noteZh: '熔點極低（約 29.8 °C），放在手心即會熔化。' },
  { z: 32, symbol: 'Ge', nameZh: '鍺', nameEn: 'Germanium', mass: 72.630, group: 14, period: 4, category: 'metalloid', family: 'other', state: 'solid', noteZh: '類金屬元素，早期半導體電晶體的重要材料。' },
  { z: 33, symbol: 'As', nameZh: '砷', nameEn: 'Arsenic', mass: 74.922, group: 15, period: 4, category: 'metalloid', family: 'other', state: 'solid', lifeRole: 'trace', noteZh: '類金屬，化學性質與磷相近。' },
  { z: 34, symbol: 'Se', nameZh: '硒', nameEn: 'Selenium', mass: 78.971, group: 16, period: 4, category: 'nonmetal', family: 'chalcogen', state: 'solid', typicalIon: 'Se²⁻', lifeRole: 'trace', noteZh: '氧族非金屬，可形成與硫酸根類似的硒酸根 SeO₄²⁻。' },
  { z: 35, symbol: 'Br', nameZh: '溴', nameEn: 'Bromine', mass: 79.904, group: 17, period: 4, category: 'nonmetal', family: 'halogen', state: 'liquid', typicalIon: 'Br⁻', noteZh: '常溫下唯一呈液態的非金屬元素，為紅棕色揮發性液體 Br₂。' },
  { z: 36, symbol: 'Kr', nameZh: '氪', nameEn: 'Krypton', mass: 83.798, group: 18, period: 4, category: 'nonmetal', family: 'noble-gas', state: 'gas', noteZh: '第 4 週期鈍氣。' },
  { z: 38, symbol: 'Sr', nameZh: '鍶', nameEn: 'Strontium', mass: 87.62, group: 2, period: 5, category: 'metal', family: 'alkaline-earth', state: 'solid', typicalIon: 'Sr²⁺', noteZh: '與鈣同屬鹼土金屬，化學性質相似；放射性 ⁹⁰Sr 易取代鈣沉積於骨骼。' },
  { z: 47, symbol: 'Ag', nameZh: '銀', nameEn: 'Silver', mass: 107.87, group: 11, period: 5, category: 'metal', family: 'transition', state: 'solid', typicalIon: 'Ag⁺', noteZh: '「鑄幣金屬」之一，固定形成單一電荷 Ag⁺，命名不需加羅馬數字。' },
  { z: 50, symbol: 'Sn', nameZh: '錫', nameEn: 'Tin', mass: 118.71, group: 14, period: 5, category: 'metal', family: 'other', state: 'solid', typicalIon: 'Sn²⁺ / Sn⁴⁺', noteZh: '第 14 族金屬，可形成 Sn²⁺（如牙膏添加物 SnF₂）與 Sn⁴⁺。' },
  { z: 53, symbol: 'I', nameZh: '碘', nameEn: 'Iodine', mass: 126.90, group: 17, period: 5, category: 'nonmetal', family: 'halogen', state: 'solid', typicalIon: 'I⁻', lifeRole: 'trace', noteZh: '常溫下為紫黑色固體鹵素（I₂），人體甲狀腺素必需微量元素。' },
  { z: 56, symbol: 'Ba', nameZh: '鋇', nameEn: 'Barium', mass: 137.33, group: 2, period: 6, category: 'metal', family: 'alkaline-earth', state: 'solid', typicalIon: 'Ba²⁺', noteZh: '鹼土金屬，常失去 2 個電子達到與鈍氣氙（Xe）相同的電子數。' },
  { z: 79, symbol: 'Au', nameZh: '金', nameEn: 'Gold', mass: 196.97, group: 11, period: 6, category: 'metal', family: 'transition', state: 'solid', typicalIon: 'Au⁺ / Au³⁺', noteZh: '抗腐蝕的貴金屬，拉塞福曾使用極薄金箔進行 α 粒子散射實驗。' },
  { z: 80, symbol: 'Hg', nameZh: '汞', nameEn: 'Mercury', mass: 200.59, group: 12, period: 6, category: 'metal', family: 'transition', state: 'liquid', typicalIon: 'Hg₂²⁺ / Hg²⁺', noteZh: '常溫下唯一呈液態的金屬；亞汞離子 Hg₂²⁺ 由兩個 Hg⁺ 鍵結而成。' },
  { z: 82, symbol: 'Pb', nameZh: '鉛', nameEn: 'Lead', mass: 207.2, group: 14, period: 6, category: 'metal', family: 'other', state: 'solid', typicalIon: 'Pb²⁺ / Pb⁴⁺', noteZh: '高密度金屬，常用於輻射屏蔽。' }
]

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a))
  let y = Math.abs(Math.round(b))
  while (y !== 0) {
    const t = y
    y = x % y
    x = t
  }
  return x || 1
}

export function gcdMany(nums: number[]): number {
  if (nums.length === 0) return 1
  return nums.reduce((acc, val) => gcd(acc, val), nums[0] ?? 1)
}

export function formatFormulaText(counts: Record<string, number>): string {
  const subs = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉']
  const toSub = (n: number) =>
    String(n)
      .split('')
      .map((d) => subs[Number(d)] ?? d)
      .join('')
  return Object.entries(counts)
    .filter(([, v]) => v > 0)
    .map(([el, count]) => `${el}${count === 1 ? '' : toSub(count)}`)
    .join('')
}

export function calcEmpiricalFormula(counts: Record<string, number>): {
  molecularFormula: string
  empiricalFormula: string
  divisor: number
  reducedCounts: Record<string, number>
} {
  const entries = Object.entries(counts).filter(([, v]) => v > 0)
  const divisor = gcdMany(entries.map(([, v]) => v))
  const reducedCounts: Record<string, number> = {}
  for (const [el, v] of entries) {
    reducedCounts[el] = v / divisor
  }
  return {
    molecularFormula: formatFormulaText(counts),
    empiricalFormula: formatFormulaText(reducedCounts),
    divisor,
    reducedCounts
  }
}

export const DIATOMIC_ELEMENTS = [
  { symbol: 'H₂', nameZh: '氫氣', nameEn: 'Hydrogen', state: '氣體' },
  { symbol: 'N₂', nameZh: '氮氣', nameEn: 'Nitrogen', state: '氣體' },
  { symbol: 'O₂', nameZh: '氧氣', nameEn: 'Oxygen', state: '氣體' },
  { symbol: 'F₂', nameZh: '氟氣', nameEn: 'Fluorine', state: '氣體' },
  { symbol: 'Cl₂', nameZh: '氯氣', nameEn: 'Chlorine', state: '氣體' },
  { symbol: 'Br₂', nameZh: '液溴', nameEn: 'Bromine', state: '液體' },
  { symbol: 'I₂', nameZh: '固態碘', nameEn: 'Iodine', state: '固體' }
] as const

export interface IonSpec {
  id: string
  symbol: string
  baseSymbol: string
  charge: number
  isPolyatomic: boolean
  nameZh: string
  nameEn: string
}

export const COMMON_CATIONS: IonSpec[] = [
  { id: 'Na+', symbol: 'Na⁺', baseSymbol: 'Na', charge: 1, isPolyatomic: false, nameZh: '鈉離子', nameEn: 'sodium' },
  { id: 'K+', symbol: 'K⁺', baseSymbol: 'K', charge: 1, isPolyatomic: false, nameZh: '鉀離子', nameEn: 'potassium' },
  { id: 'Ag+', symbol: 'Ag⁺', baseSymbol: 'Ag', charge: 1, isPolyatomic: false, nameZh: '銀離子', nameEn: 'silver' },
  { id: 'NH4+', symbol: 'NH₄⁺', baseSymbol: 'NH₄', charge: 1, isPolyatomic: true, nameZh: '銨根離子', nameEn: 'ammonium' },
  { id: 'Mg2+', symbol: 'Mg²⁺', baseSymbol: 'Mg', charge: 2, isPolyatomic: false, nameZh: '鎂離子', nameEn: 'magnesium' },
  { id: 'Ca2+', symbol: 'Ca²⁺', baseSymbol: 'Ca', charge: 2, isPolyatomic: false, nameZh: '鈣離子', nameEn: 'calcium' },
  { id: 'Ba2+', symbol: 'Ba²⁺', baseSymbol: 'Ba', charge: 2, isPolyatomic: false, nameZh: '鋇離子', nameEn: 'barium' },
  { id: 'Zn2+', symbol: 'Zn²⁺', baseSymbol: 'Zn', charge: 2, isPolyatomic: false, nameZh: '鋅離子', nameEn: 'zinc' },
  { id: 'Cu+', symbol: 'Cu⁺', baseSymbol: 'Cu', charge: 1, isPolyatomic: false, nameZh: '亞銅／銅(I)離子', nameEn: 'copper(I)' },
  { id: 'Cu2+', symbol: 'Cu²⁺', baseSymbol: 'Cu', charge: 2, isPolyatomic: false, nameZh: '銅(II)離子', nameEn: 'copper(II)' },
  { id: 'Fe2+', symbol: 'Fe²⁺', baseSymbol: 'Fe', charge: 2, isPolyatomic: false, nameZh: '亞鐵／鐵(II)離子', nameEn: 'iron(II)' },
  { id: 'Fe3+', symbol: 'Fe³⁺', baseSymbol: 'Fe', charge: 3, isPolyatomic: false, nameZh: '鐵(III)離子', nameEn: 'iron(III)' },
  { id: 'Al3+', symbol: 'Al³⁺', baseSymbol: 'Al', charge: 3, isPolyatomic: false, nameZh: '鋁離子', nameEn: 'aluminum' },
  { id: 'Ti4+', symbol: 'Ti⁴⁺', baseSymbol: 'Ti', charge: 4, isPolyatomic: false, nameZh: '鈦(IV)離子', nameEn: 'titanium(IV)' }
]

export const COMMON_ANIONS: IonSpec[] = [
  { id: 'Cl-', symbol: 'Cl⁻', baseSymbol: 'Cl', charge: -1, isPolyatomic: false, nameZh: '氯離子', nameEn: 'chloride' },
  { id: 'Br-', symbol: 'Br⁻', baseSymbol: 'Br', charge: -1, isPolyatomic: false, nameZh: '溴離子', nameEn: 'bromide' },
  { id: 'O2-', symbol: 'O²⁻', baseSymbol: 'O', charge: -2, isPolyatomic: false, nameZh: '氧離子', nameEn: 'oxide' },
  { id: 'S2-', symbol: 'S²⁻', baseSymbol: 'S', charge: -2, isPolyatomic: false, nameZh: '硫離子', nameEn: 'sulfide' },
  { id: 'N3-', symbol: 'N³⁻', baseSymbol: 'N', charge: -3, isPolyatomic: false, nameZh: '氮離子', nameEn: 'nitride' },
  { id: 'OH-', symbol: 'OH⁻', baseSymbol: 'OH', charge: -1, isPolyatomic: true, nameZh: '氫氧根離子', nameEn: 'hydroxide' },
  { id: 'NO3-', symbol: 'NO₃⁻', baseSymbol: 'NO₃', charge: -1, isPolyatomic: true, nameZh: '硝酸根離子', nameEn: 'nitrate' },
  { id: 'ClO4-', symbol: 'ClO₄⁻', baseSymbol: 'ClO₄', charge: -1, isPolyatomic: true, nameZh: '過氯酸根離子', nameEn: 'perchlorate' },
  { id: 'CH3COO-', symbol: 'CH₃COO⁻', baseSymbol: 'CH₃COO', charge: -1, isPolyatomic: true, nameZh: '乙酸根離子', nameEn: 'acetate' },
  { id: 'CO3^2-', symbol: 'CO₃²⁻', baseSymbol: 'CO₃', charge: -2, isPolyatomic: true, nameZh: '碳酸根離子', nameEn: 'carbonate' },
  { id: 'SO4^2-', symbol: 'SO₄²⁻', baseSymbol: 'SO₄', charge: -2, isPolyatomic: true, nameZh: '硫酸根離子', nameEn: 'sulfate' },
  { id: 'Cr2O7^2-', symbol: 'Cr₂O₇²⁻', baseSymbol: 'Cr₂O₇', charge: -2, isPolyatomic: true, nameZh: '二鉻酸根離子', nameEn: 'dichromate' },
  { id: 'PO4^3-', symbol: 'PO₄³⁻', baseSymbol: 'PO₄', charge: -3, isPolyatomic: true, nameZh: '磷酸根離子', nameEn: 'phosphate' }
]

function toSubscript(n: number): string {
  const subs = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉']
  return String(n)
    .split('')
    .map((d) => subs[Number(d)] ?? d)
    .join('')
}

export interface IonicFormulaResult {
  formula: string
  cationCount: number
  anionCount: number
  needsCationParens: boolean
  needsAnionParens: boolean
  totalPositiveCharge: number
  totalNegativeCharge: number
  englishName: string
  zhName: string
  wasReduced: boolean
}

export function buildIonicFormula(cation: IonSpec, anion: IonSpec): IonicFormulaResult {
  const pos = Math.abs(cation.charge)
  const neg = Math.abs(anion.charge)
  const common = gcd(pos, neg)
  const cationCount = neg / common
  const anionCount = pos / common
  const needsCationParens = cation.isPolyatomic && cationCount > 1
  const needsAnionParens = anion.isPolyatomic && anionCount > 1

  const catPart =
    cationCount === 1
      ? cation.baseSymbol
      : needsCationParens
        ? `(${cation.baseSymbol})${toSubscript(cationCount)}`
        : `${cation.baseSymbol}${toSubscript(cationCount)}`

  const anPart =
    anionCount === 1
      ? anion.baseSymbol
      : needsAnionParens
        ? `(${anion.baseSymbol})${toSubscript(anionCount)}`
        : `${anion.baseSymbol}${toSubscript(anionCount)}`

  const zhAnionClean = anion.nameZh.replace(/根?離子$/, '')
  const zhCationClean = cation.nameZh.replace(/離子$/, '')

  return {
    formula: `${catPart}${anPart}`,
    cationCount,
    anionCount,
    needsCationParens,
    needsAnionParens,
    totalPositiveCharge: cationCount * pos,
    totalNegativeCharge: -anionCount * neg,
    englishName: `${cation.nameEn} ${anion.nameEn}`,
    zhName: `${zhAnionClean}化${zhCationClean}`.replace(/酸化/, '酸'),
    wasReduced: common > 1
  }
}

export const GREEK_PREFIXES: Record<number, string> = {
  1: 'mono',
  2: 'di',
  3: 'tri',
  4: 'tetra',
  5: 'penta',
  6: 'hexa',
  7: 'hepta',
  8: 'octa',
  9: 'nona',
  10: 'deca'
}

const NONMETAL_ROOT_IDE: Record<string, { name: string; ide: string; zh: string }> = {
  H: { name: 'hydrogen', ide: 'hydride', zh: '氫' },
  B: { name: 'boron', ide: 'boride', zh: '硼' },
  C: { name: 'carbon', ide: 'carbide', zh: '碳' },
  Si: { name: 'silicon', ide: 'silicide', zh: '矽' },
  N: { name: 'nitrogen', ide: 'nitride', zh: '氮' },
  P: { name: 'phosphorus', ide: 'phosphide', zh: '磷' },
  O: { name: 'oxygen', ide: 'oxide', zh: '氧' },
  S: { name: 'sulfur', ide: 'sulfide', zh: '硫' },
  Se: { name: 'selenium', ide: 'selenide', zh: '硒' },
  F: { name: 'fluorine', ide: 'fluoride', zh: '氟' },
  Cl: { name: 'chlorine', ide: 'chloride', zh: '氯' },
  Br: { name: 'bromine', ide: 'bromide', zh: '溴' },
  I: { name: 'iodine', ide: 'iodide', zh: '碘' }
}

/**
 * Names a binary molecular compound following IUPAC Greek prefix rules:
 * - Omit 'mono-' on the first element.
 * - Drop trailing 'a' or 'o' of the prefix before 'oxide'.
 */
export function nameBinaryMolecular(
  firstSymbol: string,
  count1: number,
  secondSymbol: string,
  count2: number
): { formula: string; englishName: string } {
  const el1 = NONMETAL_ROOT_IDE[firstSymbol]
  const el2 = NONMETAL_ROOT_IDE[secondSymbol]
  const p1 = count1 === 1 ? '' : GREEK_PREFIXES[count1] ?? ''
  let p2 = GREEK_PREFIXES[count2] ?? ''
  const ide2 = el2?.ide ?? secondSymbol.toLowerCase()

  if ((p2.endsWith('a') || p2.endsWith('o')) && /^[aeiou]/.test(ide2)) {
    p2 = p2.slice(0, -1)
  }

  const formula =
    `${firstSymbol}${count1 === 1 ? '' : toSubscript(count1)}` +
    `${secondSymbol}${count2 === 1 ? '' : toSubscript(count2)}`

  return {
    formula,
    englishName: `${p1}${el1?.name ?? firstSymbol} ${p2}${ide2}`
  }
}

export interface OrganicAlkaneAlcoholInfo {
  n: number
  alkaneNameEn: string
  alkaneNameZh: string
  alkaneFormula: string
  alcoholNameEn: string
  alcoholNameZh: string
  alcoholFormula: string
  alkaneState: string
  alcoholState: string
  hasPositionIsomers: boolean
}

const ORGANIC_STEMS = [
  { n: 1, stemEn: 'meth', stemZh: '甲', alkaneState: '無色氣體', alcoholState: '無色液體' },
  { n: 2, stemEn: 'eth', stemZh: '乙', alkaneState: '無色氣體', alcoholState: '無色液體' },
  { n: 3, stemEn: 'prop', stemZh: '丙', alkaneState: '無色氣體', alcoholState: '無色液體' },
  { n: 4, stemEn: 'but', stemZh: '丁', alkaneState: '無色氣體', alcoholState: '無色液體' },
  { n: 5, stemEn: 'pent', stemZh: '戊', alkaneState: '無色液體', alcoholState: '無色液體' },
  { n: 6, stemEn: 'hex', stemZh: '己', alkaneState: '無色液體', alcoholState: '無色液體' },
  { n: 7, stemEn: 'hept', stemZh: '庚', alkaneState: '無色液體', alcoholState: '無色液體' },
  { n: 8, stemEn: 'oct', stemZh: '辛', alkaneState: '無色液體', alcoholState: '無色液體' }
] as const

export function getAlkaneAndAlcohol(n: number): OrganicAlkaneAlcoholInfo {
  const clamped = Math.min(8, Math.max(1, Math.round(n)))
  const entry = ORGANIC_STEMS[clamped - 1] ?? ORGANIC_STEMS[0]
  const cSub = clamped === 1 ? '' : toSubscript(clamped)
  const alkaneH = 2 * clamped + 2
  const alcoholH = 2 * clamped + 1
  const prefixPos = clamped >= 3 ? '1-' : ''

  return {
    n: clamped,
    alkaneNameEn: `${entry.stemEn}ane`,
    alkaneNameZh: `${entry.stemZh}烷`,
    alkaneFormula: `C${cSub}H${toSubscript(alkaneH)}`,
    alcoholNameEn: `${prefixPos}${entry.stemEn}anol`,
    alcoholNameZh: `${prefixPos}${entry.stemZh}醇`,
    alcoholFormula: `C${cSub}H${toSubscript(alcoholH)}OH`,
    alkaneState: entry.alkaneState,
    alcoholState: entry.alcoholState,
    hasPositionIsomers: clamped >= 3
  }
}
