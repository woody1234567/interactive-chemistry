// Pure TypeScript chemistry models, data constants, and calculation helpers for Chapter 22
// Relative imports only so Vitest resolves this module without Nuxt ~/ aliases.

export const STP_MOLAR_VOLUME_L = 22.414
export const GAS_CONSTANT_R = 8.314462618 // J/(mol·K)

// ============================================================================
// 22.1 Periodic Trends & Pi-Bonding
// ============================================================================

export interface BondComparisonItem {
  pair: string
  period: 2 | 3
  singleEnthalpyKj: number
  multipleEnthalpyKj: number
  orderLabel: string
  piContributionKj: number
  note: string
}

export const PERIOD_BOND_COMPARISONS: BondComparisonItem[] = [
  {
    pair: 'C–C vs C=C',
    period: 2,
    singleEnthalpyKj: 348,
    multipleEnthalpyKj: 614,
    orderLabel: 'C=C 雙鍵',
    piContributionKj: 266,
    note: '碳原子半徑小，2p 軌域側向重疊緊密，π 鍵極強（差值約 270 kJ/mol）。'
  },
  {
    pair: 'Si–Si vs Si=Si',
    period: 3,
    singleEnthalpyKj: 226,
    multipleEnthalpyKj: 326,
    orderLabel: 'Si=Si 雙鍵',
    piContributionKj: 100,
    note: '矽原子半徑大、鍵長拉長，3p 軌域重疊鬆散，π 鍵顯著較弱（差值僅約 100 kJ/mol）。'
  },
  {
    pair: 'N–N vs N≡N',
    period: 2,
    singleEnthalpyKj: 163,
    multipleEnthalpyKj: 941,
    orderLabel: 'N≡N 參鍵',
    piContributionKj: 778,
    note: '兩個強 π 鍵加上 σ 鍵使 N₂ 成為室溫極度穩定的雙原子氣體。'
  },
  {
    pair: 'P–P vs P≡P',
    period: 3,
    singleEnthalpyKj: 200,
    multipleEnthalpyKj: 490,
    orderLabel: 'P≡P 參鍵',
    piContributionKj: 290,
    note: '磷較傾向形成 P₄ 單鍵結構，而非穩定的 P₂ 參鍵分子。'
  },
  {
    pair: 'O–O vs O=O',
    period: 2,
    singleEnthalpyKj: 146,
    multipleEnthalpyKj: 495,
    orderLabel: 'O=O 雙鍵',
    piContributionKj: 349,
    note: '氧在室溫以含雙鍵的雙原子 O₂ 氣體存在。'
  }
]

// ============================================================================
// 22.2 Hydrogen, Isotopes, Fuel Economy & Hydrides
// ============================================================================

export interface HydrogenIsotopeInfo {
  symbol: string
  massNumber: number
  nameZh: string
  nameEn: string
  neutrons: number
  naturalAbundancePct: number | null
  radioactive: boolean
  halfLifeLabel: string
  useZh: string
}

export const HYDROGEN_ISOTOPES: HydrogenIsotopeInfo[] = [
  {
    symbol: '¹H',
    massNumber: 1,
    nameZh: '氕（普通氫）',
    nameEn: 'Protium',
    neutrons: 0,
    naturalAbundancePct: 99.9844,
    radioactive: false,
    halfLifeLabel: '穩定',
    useZh: '構成宇宙中絕大多數氫與地球一般水（H₂O）。'
  },
  {
    symbol: '²H (D)',
    massNumber: 2,
    nameZh: '氘（重氫）',
    nameEn: 'Deuterium',
    neutrons: 1,
    naturalAbundancePct: 0.0156,
    radioactive: false,
    halfLifeLabel: '穩定',
    useZh: '重水 D₂O 與有機反應機構標記（動力學同位素效應）。'
  },
  {
    symbol: '³H (T)',
    massNumber: 3,
    nameZh: '氚（超重氫）',
    nameEn: 'Tritium',
    neutrons: 2,
    naturalAbundancePct: null,
    radioactive: true,
    halfLifeLabel: '12.3 年（β⁻ 衰變 → ³He）',
    useZh: '放射性示蹤標記與未來核融合燃料候選。'
  }
]

export function computeHydrogenMassPercentInWater(hAtomicMass: number, oAtomicMass = 15.999): number {
  const total = 2 * hAtomicMass + oAtomicMass
  return (2 * hAtomicMass / total) * 100
}

export interface FuelComparisonResult {
  nameZh: string
  formula: string
  molarMassG: number
  combustionEnthalpyKjMol: number // positive magnitude released, H2O(l) product
  energyPerGramKj: number
  energyPerM3StpMj: number
}

export function computeFuelComparison(fuel: 'H2' | 'CH4'): FuelComparisonResult {
  if (fuel === 'H2') {
    const molarMassG = 2.016
    const combustionEnthalpyKjMol = 285.8
    const energyPerGramKj = combustionEnthalpyKjMol / molarMassG
    // moles in 1 m³ (1000 L) at STP = 1000 / 22.414
    const energyPerM3StpMj = (1000 / STP_MOLAR_VOLUME_L) * combustionEnthalpyKjMol / 1000
    return {
      nameZh: '氫氣',
      formula: 'H₂(g)',
      molarMassG,
      combustionEnthalpyKjMol,
      energyPerGramKj,
      energyPerM3StpMj
    }
  }
  const molarMassG = 16.043
  const combustionEnthalpyKjMol = 890.3
  const energyPerGramKj = combustionEnthalpyKjMol / molarMassG
  const energyPerM3StpMj = (1000 / STP_MOLAR_VOLUME_L) * combustionEnthalpyKjMol / 1000
  return {
    nameZh: '甲烷（天然氣主成分）',
    formula: 'CH₄(g)',
    molarMassG,
    combustionEnthalpyKjMol,
    energyPerGramKj,
    energyPerM3StpMj
  }
}

export function computeFeTiHydrogenStorage(alloyMassKg: number) {
  const molarMassFeTi = 55.845 + 47.867 // 103.712 g/mol
  const molesFeTi = (alloyMassKg * 1000) / molarMassFeTi
  // FeTi + H2 -> FeTiH2 (1:1 mol ratio of H2)
  const molesH2 = molesFeTi
  const gramsH2 = molesH2 * 2.016
  const volumeStpL = molesH2 * STP_MOLAR_VOLUME_L
  const energyReleasedMj = (molesH2 * 285.8) / 1000
  return {
    molesH2,
    gramsH2,
    volumeStpL,
    energyReleasedMj
  }
}

export interface MolecularHydrideDatum {
  group: 14 | 15 | 16 | 17
  period: 2 | 3 | 4 | 5
  formula: string
  state: 'g' | 'l'
  deltaGfKjMol: number
}

export const MOLECULAR_HYDRIDES_DATA: MolecularHydrideDatum[] = [
  { group: 14, period: 2, formula: 'CH₄', state: 'g', deltaGfKjMol: -50.8 },
  { group: 15, period: 2, formula: 'NH₃', state: 'g', deltaGfKjMol: -16.7 },
  { group: 16, period: 2, formula: 'H₂O', state: 'l', deltaGfKjMol: -237 },
  { group: 17, period: 2, formula: 'HF', state: 'g', deltaGfKjMol: -271 },
  { group: 14, period: 3, formula: 'SiH₄', state: 'g', deltaGfKjMol: 56.9 },
  { group: 15, period: 3, formula: 'PH₃', state: 'g', deltaGfKjMol: 18.2 },
  { group: 16, period: 3, formula: 'H₂S', state: 'g', deltaGfKjMol: -33.0 },
  { group: 17, period: 3, formula: 'HCl', state: 'g', deltaGfKjMol: -95.3 },
  { group: 14, period: 4, formula: 'GeH₄', state: 'g', deltaGfKjMol: 117 },
  { group: 15, period: 4, formula: 'AsH₃', state: 'g', deltaGfKjMol: 111 },
  { group: 16, period: 4, formula: 'H₂Se', state: 'g', deltaGfKjMol: 71 },
  { group: 17, period: 4, formula: 'HBr', state: 'g', deltaGfKjMol: -53.2 },
  { group: 15, period: 5, formula: 'SbH₃', state: 'g', deltaGfKjMol: 187 },
  { group: 16, period: 5, formula: 'H₂Te', state: 'g', deltaGfKjMol: 138 },
  { group: 17, period: 5, formula: 'HI', state: 'g', deltaGfKjMol: 1.30 }
]

// ============================================================================
// 22.3 Noble Gases & Xenon Compounds
// ============================================================================

export interface XenonSpeciesInfo {
  formula: string
  nameZh: string
  xeOxidationState: number
  valenceElectrons: number
  bondingDomains: number
  lonePairsOnXe: number
  totalDomains: number
  electronGeometryZh: string
  molecularGeometryZh: string
  molecularGeometryEn: string
  deltaHfKjMol: number | null
  stateOrMpZh: string
  fluorineCount: number
}

export const XENON_SPECIES: XenonSpeciesInfo[] = [
  {
    formula: 'XeF₂',
    nameZh: '二氟化氙',
    xeOxidationState: 2,
    valenceElectrons: 22,
    bondingDomains: 2,
    lonePairsOnXe: 3,
    totalDomains: 5,
    electronGeometryZh: '三角雙錐形',
    molecularGeometryZh: '直線形',
    molecularGeometryEn: 'Linear',
    deltaHfKjMol: -109,
    stateOrMpZh: '熔點 129 °C',
    fluorineCount: 2
  },
  {
    formula: 'XeF₄',
    nameZh: '四氟化氙',
    xeOxidationState: 4,
    valenceElectrons: 36,
    bondingDomains: 4,
    lonePairsOnXe: 2,
    totalDomains: 6,
    electronGeometryZh: '八面體形',
    molecularGeometryZh: '平面正方形',
    molecularGeometryEn: 'Square planar',
    deltaHfKjMol: -218,
    stateOrMpZh: '熔點 117 °C',
    fluorineCount: 4
  },
  {
    formula: 'XeF₆',
    nameZh: '六氟化氙',
    xeOxidationState: 6,
    valenceElectrons: 50,
    bondingDomains: 6,
    lonePairsOnXe: 1,
    totalDomains: 7,
    electronGeometryZh: '五角雙錐（扭曲八面體）',
    molecularGeometryZh: '扭曲八面體形',
    molecularGeometryEn: 'Distorted octahedral',
    deltaHfKjMol: -298,
    stateOrMpZh: '熔點 49 °C',
    fluorineCount: 6
  },
  {
    formula: 'XeF₃⁺',
    nameZh: '三氟化氙陽離子',
    xeOxidationState: 4,
    valenceElectrons: 28,
    bondingDomains: 3,
    lonePairsOnXe: 2,
    totalDomains: 5,
    electronGeometryZh: '三角雙錐形',
    molecularGeometryZh: 'T 字形',
    molecularGeometryEn: 'T-shaped',
    deltaHfKjMol: null,
    stateOrMpZh: '離子晶體中存在',
    fluorineCount: 3
  },
  {
    formula: 'XeOF₄',
    nameZh: '四氟氧化氙',
    xeOxidationState: 6,
    valenceElectrons: 42,
    bondingDomains: 5,
    lonePairsOnXe: 1,
    totalDomains: 6,
    electronGeometryZh: '八面體形',
    molecularGeometryZh: '四角錐形',
    molecularGeometryEn: 'Square pyramidal',
    deltaHfKjMol: 146,
    stateOrMpZh: '液體，熔點 −41～−28 °C',
    fluorineCount: 4
  },
  {
    formula: 'XeO₃',
    nameZh: '三氧化氙',
    xeOxidationState: 6,
    valenceElectrons: 26,
    bondingDomains: 3,
    lonePairsOnXe: 1,
    totalDomains: 4,
    electronGeometryZh: '四面體形',
    molecularGeometryZh: '三角錐形',
    molecularGeometryEn: 'Trigonal pyramidal',
    deltaHfKjMol: 402,
    stateOrMpZh: '爆炸性固體（40 °C 分解）',
    fluorineCount: 0
  },
  {
    formula: 'XeO₂F₂',
    nameZh: '二氟二氧化氙',
    xeOxidationState: 6,
    valenceElectrons: 34,
    bondingDomains: 4,
    lonePairsOnXe: 1,
    totalDomains: 5,
    electronGeometryZh: '三角雙錐形',
    molecularGeometryZh: '蹺蹺板形',
    molecularGeometryEn: 'Seesaw',
    deltaHfKjMol: 145,
    stateOrMpZh: '熔點 31 °C',
    fluorineCount: 2
  },
  {
    formula: 'XeO₄',
    nameZh: '四氧化氙',
    xeOxidationState: 8,
    valenceElectrons: 32,
    bondingDomains: 4,
    lonePairsOnXe: 0,
    totalDomains: 4,
    electronGeometryZh: '四面體形',
    molecularGeometryZh: '正四面體形',
    molecularGeometryEn: 'Tetrahedral',
    deltaHfKjMol: null,
    stateOrMpZh: '極不穩定固體（−40 °C 分解）',
    fluorineCount: 0
  }
]

/**
 * Average Xe-F bond enthalpy using ΔH°f(F, g) = 79.0 kJ/mol and XeF_n(g) ΔH°f values.
 * Reaction: XeF_n(g) -> Xe(g) + n F(g)
 */
export function computeAverageXeFBondEnthalpy(formula: 'XeF2' | 'XeF4' | 'XeF6'): number {
  const deltaHfF = 79.0
  const map: Record<'XeF2' | 'XeF4' | 'XeF6', { n: number; deltaHf: number }> = {
    XeF2: { n: 2, deltaHf: -109 },
    XeF4: { n: 4, deltaHf: -218 },
    XeF6: { n: 6, deltaHf: -298 }
  }
  const { n, deltaHf } = map[formula]
  return (n * deltaHfF - deltaHf) / n
}

// ============================================================================
// 22.4 Halogens & Oxyacids
// ============================================================================

export type HalogenSymbol = 'F' | 'Cl' | 'Br' | 'I'

export interface HalogenProperty {
  symbol: HalogenSymbol
  nameZh: string
  atomicRadiusPm: number
  ionicRadiusPm: number
  firstIeKjMol: number
  electronAffinityKjMol: number
  electronegativity: number
  bondEnthalpyKjMol: number
  reductionPotentialV: number
  roomTempStateZh: string
  ccl4ColorHex: string
  ccl4ColorNameZh: string
}

export const HALOGEN_PROPERTIES: HalogenProperty[] = [
  {
    symbol: 'F',
    nameZh: '氟',
    atomicRadiusPm: 57,
    ionicRadiusPm: 133,
    firstIeKjMol: 1681,
    electronAffinityKjMol: -328,
    electronegativity: 4.0,
    bondEnthalpyKjMol: 155,
    reductionPotentialV: 2.87,
    roomTempStateZh: '淡黃色氣體',
    ccl4ColorHex: '#fef08a',
    ccl4ColorNameZh: '（遇水立即反應，不做雙層置換）'
  },
  {
    symbol: 'Cl',
    nameZh: '氯',
    atomicRadiusPm: 102,
    ionicRadiusPm: 181,
    firstIeKjMol: 1251,
    electronAffinityKjMol: -349,
    electronegativity: 3.0,
    bondEnthalpyKjMol: 242,
    reductionPotentialV: 1.36,
    roomTempStateZh: '黃綠色氣體',
    ccl4ColorHex: '#d9f99d',
    ccl4ColorNameZh: '無色至極淡黃綠'
  },
  {
    symbol: 'Br',
    nameZh: '溴',
    atomicRadiusPm: 120,
    ionicRadiusPm: 196,
    firstIeKjMol: 1140,
    electronAffinityKjMol: -325,
    electronegativity: 2.8,
    bondEnthalpyKjMol: 193,
    reductionPotentialV: 1.07,
    roomTempStateZh: '紅棕色液體',
    ccl4ColorHex: '#b45309',
    ccl4ColorNameZh: '棕褐色（Br₂）'
  },
  {
    symbol: 'I',
    nameZh: '碘',
    atomicRadiusPm: 139,
    ionicRadiusPm: 220,
    firstIeKjMol: 1008,
    electronAffinityKjMol: -295,
    electronegativity: 2.5,
    bondEnthalpyKjMol: 151,
    reductionPotentialV: 0.54,
    roomTempStateZh: '紫黑色固體',
    ccl4ColorHex: '#7e22ce',
    ccl4ColorNameZh: '紫紅色（I₂）'
  }
]

export interface HalogenDisplacementResult {
  spontaneous: boolean
  sameElement: boolean
  waterConflict: boolean
  eCellV: number
  equation: string
  ccl4ColorHex: string
  explanationZh: string
}

export function evaluateHalogenDisplacement(
  halogen: HalogenSymbol,
  halide: HalogenSymbol
): HalogenDisplacementResult {
  const ox = HALOGEN_PROPERTIES.find((h) => h.symbol === halogen)!
  const red = HALOGEN_PROPERTIES.find((h) => h.symbol === halide)!
  const eCellV = Number((ox.reductionPotentialV - red.reductionPotentialV).toFixed(2))

  if (halogen === halide) {
    return {
      spontaneous: false,
      sameElement: true,
      waterConflict: false,
      eCellV: 0,
      equation: `${halogen}₂(aq) + 2 ${halide}⁻(aq) → 無淨反應`,
      ccl4ColorHex: red.symbol === 'Cl' ? '#f8fafc' : red.ccl4ColorHex,
      explanationZh: '相同鹵素與其鹵離子之間無淨氧化還原驅動力（E°cell = 0.00 V）。'
    }
  }

  if (halogen === 'F') {
    return {
      spontaneous: true,
      sameElement: false,
      waterConflict: true,
      eCellV,
      equation: `F₂(aq) + H₂O(l) → 2 HF(aq) + ½ O₂(g)（水本身會先被氟氣劇烈氧化）`,
      ccl4ColorHex: '#e2e8f0',
      explanationZh: `F₂ 的標準還原電位極高（+2.87 V），在水溶液中無法安全只氧化 ${halide}⁻，會優先與水反應生成 HF 與 O₂！`
    }
  }

  if (ox.reductionPotentialV > red.reductionPotentialV) {
    return {
      spontaneous: true,
      sameElement: false,
      waterConflict: false,
      eCellV,
      equation: `${halogen}₂(aq) + 2 ${halide}⁻(aq) → 2 ${halogen}⁻(aq) + ${halide}₂(CCl₄ 層)`,
      ccl4ColorHex: red.ccl4ColorHex,
      explanationZh: `${halogen}₂（E° = +${ox.reductionPotentialV.toFixed(2)} V）氧化力強於 ${halide}₂（E° = +${red.reductionPotentialV.toFixed(2)} V），能自發奪取 ${halide}⁻ 的電子，使非極性 CCl₄ 層呈現${red.ccl4ColorNameZh}。`
    }
  }

  return {
    spontaneous: false,
    sameElement: false,
    waterConflict: false,
    eCellV,
    equation: `${halogen}₂(aq) + 2 ${halide}⁻(aq) → 無反應`,
    ccl4ColorHex: ox.symbol === 'Cl' ? '#f8fafc' : ox.ccl4ColorHex,
    explanationZh: `${halogen}₂（E° = +${ox.reductionPotentialV.toFixed(2)} V）位於 ${halide}₂（E° = +${red.reductionPotentialV.toFixed(2)} V）下方，氧化力較弱，無法氧化 ${halide}⁻（E°cell = ${eCellV.toFixed(2)} V < 0）。`
  }
}

export function computeNh4ClO4ThermalGasVolume(massGrams: number) {
  // 4 NH4ClO4(s) -> 2 N2(g) + 4 HCl(g) + 6 H2O(g) + 5 O2(g)  => 17/4 = 4.25 mol gas per mol NH4ClO4
  const molarMass = 14.007 + 4 * 1.008 + 35.45 + 4 * 15.999 // 117.485 g/mol
  const moles = massGrams / molarMass
  const totalGasMoles = moles * 4.25
  const totalGasVolumeStpL = totalGasMoles * STP_MOLAR_VOLUME_L
  return {
    moles,
    totalGasMoles,
    totalGasVolumeStpL
  }
}

// ============================================================================
// 22.5 Oxygen & Oxides
// ============================================================================

export type OxideNature = 'basic' | 'amphoteric' | 'acidic' | 'neutral'

export interface OxideClassificationItem {
  formula: string
  element: string
  oxidationState: number
  nature: OxideNature
  natureZh: string
  reactionWithWaterZh: string
  indicatorColorHex: string
}

export const CHROMIUM_OXIDES_SERIES: OxideClassificationItem[] = [
  {
    formula: 'CrO',
    element: 'Cr',
    oxidationState: 2,
    nature: 'basic',
    natureZh: '鹼性氧化物（Basic）',
    reactionWithWaterZh: '低氧化態金屬具離子性，與酸反應溶解生成 Cr²⁺(aq) 與水。',
    indicatorColorHex: '#3b82f6'
  },
  {
    formula: 'Cr₂O₃',
    element: 'Cr',
    oxidationState: 3,
    nature: 'amphoteric',
    natureZh: '兩性氧化物（Amphoteric）',
    reactionWithWaterZh: '居中氧化態，同時可溶於強酸與強鹼中。',
    indicatorColorHex: '#10b981'
  },
  {
    formula: 'CrO₃',
    element: 'Cr',
    oxidationState: 6,
    nature: 'acidic',
    natureZh: '酸性氧化物（Acidic）',
    reactionWithWaterZh: '高氧化態具高度共價性，溶於水形成強酸性鉻酸／重鉻酸溶液。',
    indicatorColorHex: '#f43f5e'
  }
]

export function computeKO2BreathingMetrics(gramsKO2: number) {
  // 4 KO2 + 2 H2O -> 4 K+ + 4 OH- + 3 O2
  // 2 OH- + CO2 -> H2O + CO3^2-
  const molarMassKO2 = 39.098 + 2 * 15.999 // 71.096 g/mol
  const molesKO2 = gramsKO2 / molarMassKO2
  const molesO2Produced = molesKO2 * (3 / 4)
  const volumeO2StpL = molesO2Produced * STP_MOLAR_VOLUME_L
  const molesCO2Absorbed = molesKO2 * 0.5
  const volumeCO2StpL = molesCO2Absorbed * STP_MOLAR_VOLUME_L
  return {
    molesKO2,
    molesO2Produced,
    volumeO2StpL,
    molesCO2Absorbed,
    volumeCO2StpL
  }
}

// ============================================================================
// 22.6 Sulfur & Contact Process
// ============================================================================

export function computeSulfuricAcidHeat(massKgH2SO4: number) {
  // Step 1: S(s) + O2(g) -> SO2(g)         ΔH = -296.8 kJ/mol
  // Step 2: SO2(g) + 1/2 O2(g) -> SO3(g)   ΔH = -99.0 kJ/mol
  // Step 3: SO3 + H2O -> H2SO4 (via oleum) ΔH = -130.0 kJ/mol
  const step1KjMol = -296.8
  const step2KjMol = -99.0
  const step3KjMol = -130.0
  const totalKjPerMol = step1KjMol + step2KjMol + step3KjMol // -525.8 kJ/mol
  const molarMassH2SO4 = 2 * 1.008 + 32.06 + 4 * 15.999 // 98.072 g/mol
  const moles = (massKgH2SO4 * 1000) / molarMassH2SO4
  const totalHeatReleasedMj = (Math.abs(totalKjPerMol) * moles) / 1000
  return {
    totalKjPerMol,
    moles,
    totalHeatReleasedMj
  }
}

export function computeFlueGasScrubbing(coalMassKg: number, sulfurPercent: number) {
  // CaCO3(s) + SO2(g) -> CaSO3(s) + CO2(g)
  const sulfurMassKg = coalMassKg * (sulfurPercent / 100)
  const molesS = (sulfurMassKg * 1000) / 32.06
  const molarMassCaCO3 = 40.078 + 12.011 + 3 * 15.999 // 100.086 g/mol
  const caCO3MassKg = (molesS * molarMassCaCO3) / 1000
  const co2VolumeStpM3 = (molesS * STP_MOLAR_VOLUME_L) / 1000
  return {
    sulfurMassKg,
    molesS,
    caCO3MassKg,
    co2VolumeStpM3
  }
}

export interface Group16Property {
  symbol: 'O' | 'S' | 'Se' | 'Te'
  atomicRadiusPm: number
  ionicRadiusPm: number
  electronegativity: number
  bondEnthalpyKjMol: number
  reductionPotentialV: number
}

export const GROUP16_PROPERTIES: Group16Property[] = [
  { symbol: 'O', atomicRadiusPm: 66, ionicRadiusPm: 140, electronegativity: 3.5, bondEnthalpyKjMol: 146, reductionPotentialV: 1.23 },
  { symbol: 'S', atomicRadiusPm: 105, ionicRadiusPm: 184, electronegativity: 2.5, bondEnthalpyKjMol: 266, reductionPotentialV: 0.14 },
  { symbol: 'Se', atomicRadiusPm: 121, ionicRadiusPm: 198, electronegativity: 2.4, bondEnthalpyKjMol: 172, reductionPotentialV: -0.40 },
  { symbol: 'Te', atomicRadiusPm: 138, ionicRadiusPm: 221, electronegativity: 2.1, bondEnthalpyKjMol: 126, reductionPotentialV: -0.72 }
]

// ============================================================================
// 22.7 Nitrogen Oxidation States & NO2/N2O4 Equilibrium
// ============================================================================

export interface NitrogenOxStateItem {
  state: number
  label: string
  examples: string
  highlightSpecies: string
  roleZh: string
  stabilityTag: string
}

export const NITROGEN_OXIDATION_STATES: NitrogenOxStateItem[] = [
  { state: -3, label: '−3', examples: 'NH₃, NH₄⁺, NH₂⁻', highlightSpecies: 'NH₃', roleZh: '哈伯法固氮產物，農業氮肥與弱鹼原料。', stabilityTag: '極穩定' },
  { state: -2, label: '−2', examples: 'N₂H₄（聯氨）', highlightSpecies: 'N₂H₄', roleZh: '強力還原劑與火箭燃料；鍋爐除氧劑。', stabilityTag: '強還原' },
  { state: -1, label: '−1', examples: 'NH₂OH, NH₂F', highlightSpecies: 'NH₂OH', roleZh: '羥胺，溫和還原劑。', stabilityTag: '反應性高' },
  { state: 0, label: '0', examples: 'N₂', highlightSpecies: 'N₂', roleZh: '佔大氣 78%，N≡N 鍵能 941 kJ/mol 極難反應。', stabilityTag: '極穩定' },
  { state: 1, label: '+1', examples: 'N₂O（笑氣）', highlightSpecies: 'N₂O', roleZh: '最早的全身麻醉氣體，也用於鮮奶油發泡氣罐。', stabilityTag: '穩定' },
  { state: 2, label: '+2', examples: 'NO（一氧化氮）', highlightSpecies: 'NO', roleZh: '奧士瓦法中間體、空污前驅物，亦是人體血管舒張訊息分子。', stabilityTag: '易氧化' },
  { state: 3, label: '+3', examples: 'HNO₂, NO₂⁻, NF₃', highlightSpecies: 'HNO₂', roleZh: '亞硝酸為弱酸；亞硝酸鹽用於食品護色防腐。', stabilityTag: '中度不穩定' },
  { state: 4, label: '+4', examples: 'NO₂, N₂O₄', highlightSpecies: 'NO₂', roleZh: '紅棕色有毒氣體，與無色 N₂O₄ 形成放熱二聚平衡。', stabilityTag: '平衡共存' },
  { state: 5, label: '+5', examples: 'N₂O₅, HNO₃, NO₃⁻', highlightSpecies: 'HNO₃', roleZh: '硝酸為強酸兼強氧化劑，用以製造肥料與炸藥。', stabilityTag: '極穩定' }
]

/**
 * Computes equilibrium mole fraction of NO2 vs N2O4 for:
 *   2 NO2(g) ⇌ N2O4(g), ΔH° = -58.0 kJ/mol, Kp(298 K) = 6.8 (at P_tot = 1.0 atm)
 */
export function computeNO2Equilibrium(tempK: number, totalPressureAtm = 1.0) {
  const deltaH = -58000 // J/mol
  const kp298 = 6.8
  const tRef = 298.15
  // ln(Kp / Kp298) = -(ΔH/R) * (1/T - 1/Tref)
  const lnKp = Math.log(kp298) - (deltaH / GAS_CONSTANT_R) * (1 / tempK - 1 / tRef)
  const kp = Math.exp(lnKp)

  // Suppose 1 mol initial total equivalent as NO2 -> 2x reacts to x N2O4
  // At eq: n(NO2) = 1 - 2x, n(N2O4) = x, n_tot = 1 - x
  // Kp = [x/(1-x)] / [((1-2x)/(1-x))^2 * P] = x(1-x) / (P (1-2x)^2)
  // => (4 Kp P + 1) x^2 - (4 Kp P + 1) x + Kp P = 0
  const a = 4 * kp * totalPressureAtm + 1
  const b = -a
  const c = kp * totalPressureAtm
  const disc = Math.max(0, b * b - 4 * a * c)
  const x = (-b - Math.sqrt(disc)) / (2 * a)
  const nNO2 = Math.max(0, 1 - 2 * x)
  const nN2O4 = Math.max(0, x)
  const nTot = nNO2 + nN2O4
  const moleFracNO2 = nTot > 0 ? nNO2 / nTot : 0
  const moleFracN2O4 = nTot > 0 ? nN2O4 / nTot : 0

  return {
    kp,
    moleFracNO2,
    moleFracN2O4
  }
}

// ============================================================================
// 22.8 Phosphorus Condensation
// ============================================================================

export interface CondensationReactionResult {
  n: number
  productFormula: string
  waterMoles: number
  nameZh: string
  equation: string
}

export function computePhosphoricCondensation(n: number): CondensationReactionResult {
  const clamped = Math.max(1, Math.min(4, Math.round(n)))
  const hCount = clamped + 2
  const oCount = 3 * clamped + 1
  const waterMoles = clamped - 1

  const nameMap: Record<number, string> = {
    1: '正磷酸（未縮合）',
    2: '焦磷酸（二聚磷酸）',
    3: '三聚磷酸（軟水劑核心）',
    4: '四聚磷酸'
  }
  const sub = (k: number) =>
    String(k).replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[Number(d)] ?? d)

  const productFormula =
    clamped === 1 ? 'H₃PO₄' : `H${sub(hCount)}P${sub(clamped)}O${sub(oCount)}`
  const equation =
    clamped === 1
      ? 'H₃PO₄（單體，無脫水）'
      : `${clamped} H₃PO₄ → ${productFormula} + ${waterMoles === 1 ? '' : `${waterMoles} `}H₂O`

  return {
    n: clamped,
    productFormula,
    waterMoles,
    nameZh: nameMap[clamped] ?? '',
    equation
  }
}

// ============================================================================
// 22.10 Silicon & Silicates
// ============================================================================

export interface SilicateGeometryInfo {
  sharedVertices: 0 | 1 | 2 | 3 | 4
  structureZh: string
  structureEn: string
  formulaUnit: string
  oPerSi: number
  unsharedO: number
  sharedO: number
  chargePerUnit: number
  siCountInUnit: number
  mineralExampleZh: string
  propertyNoteZh: string
}

export const SILICATE_GEOMETRIES: SilicateGeometryInfo[] = [
  {
    sharedVertices: 0,
    structureZh: '孤立四面體（原矽酸根）',
    structureEn: 'Orthosilicate',
    formulaUnit: 'SiO₄⁴⁻',
    oPerSi: 4,
    unsharedO: 4,
    sharedO: 0,
    chargePerUnit: -4,
    siCountInUnit: 1,
    mineralExampleZh: '橄欖石（Mg₂SiO₄）',
    propertyNoteZh: '四面體彼此不共角，全靠金屬陽離子以離子鍵連結。'
  },
  {
    sharedVertices: 1,
    structureZh: '雙四面體（焦矽酸根）',
    structureEn: 'Disilicate',
    formulaUnit: 'Si₂O₇⁶⁻',
    oPerSi: 3.5,
    unsharedO: 3,
    sharedO: 1,
    chargePerUnit: -6,
    siCountInUnit: 2,
    mineralExampleZh: '鈣鋅矽石（Ca₂ZnSi₂O₇）',
    propertyNoteZh: '兩顆四面體共用 1 個橋接氧原子，Si–O–Si 鍵結成對出現。'
  },
  {
    sharedVertices: 2,
    structureZh: '單鏈結構（偏矽酸根）',
    structureEn: 'Single chain',
    formulaUnit: 'SiO₃²⁻',
    oPerSi: 3,
    unsharedO: 2,
    sharedO: 2,
    chargePerUnit: -2,
    siCountInUnit: 1,
    mineralExampleZh: '頑火輝石（MgSiO₃）',
    propertyNoteZh: '每個四面體共用 2 個氧形成無限長鏈，易呈纖維或柱狀。'
  },
  {
    sharedVertices: 3,
    structureZh: '無限層狀結構（片狀矽酸根）',
    structureEn: 'Sheet silicate',
    formulaUnit: 'Si₂O₅²⁻',
    oPerSi: 2.5,
    unsharedO: 1,
    sharedO: 3,
    chargePerUnit: -2,
    siCountInUnit: 2,
    mineralExampleZh: '滑石（Mg₃(Si₂O₅)₂(OH)₂）',
    propertyNoteZh: '層內共價強、層間易滑動，因此爽身粉摸起來柔滑。'
  },
  {
    sharedVertices: 4,
    structureZh: '三維網狀結構（石英）',
    structureEn: '3D framework',
    formulaUnit: 'SiO₂',
    oPerSi: 2,
    unsharedO: 0,
    sharedO: 4,
    chargePerUnit: 0,
    siCountInUnit: 1,
    mineralExampleZh: '石英（SiO₂）',
    propertyNoteZh: '四個頂點全數橋接，形成如鑽石般堅硬的三維共價網狀固體。'
  }
]

export function computeSilicateCharge(siCount: number, oCount: number): number {
  return 4 * siCount - 2 * oCount
}

export function computeSilicateOPerSi(sharedVertices: 0 | 1 | 2 | 3 | 4): number {
  const unshared = 4 - sharedVertices
  return unshared + sharedVertices * 0.5
}

// ============================================================================
// 22.11 Boron & Boranes + Five-Halide Experiment Design
// ============================================================================

export function computeBoronOxidationStateInHydride(
  formula: 'BH3' | 'B2H6' | 'NaBH4'
): { bOx: number; hOx: number; totalValenceElectrons: number; noteZh: string } {
  if (formula === 'BH3') {
    return {
      bOx: 3,
      hOx: -1,
      totalValenceElectrons: 6,
      noteZh: '硼僅有 6 個價電子，未達八隅體，極不穩定並傾向二聚為 B₂H₆。'
    }
  }
  if (formula === 'B2H6') {
    return {
      bOx: 3,
      hOx: -1,
      totalValenceElectrons: 12,
      noteZh: '總共 12 個價電子（比乙烷少 2 個），形成 2 組「三中心二電子」B–H–B 橋鍵。'
    }
  }
  return {
    bOx: 3,
    hOx: -1,
    totalValenceElectrons: 8,
    noteZh: 'BH₄⁻ 離子滿足八隅體；因 H 為氫負離子（−1），NaBH₄ 為常用有機溫和還原劑。'
  }
}

export interface FiveHalideSample {
  formula: 'NF3' | 'PF3' | 'PCl3' | 'PF5' | 'PCl5'
  roomTempStateZh: string
  geometryZh: string
  reactsWithWaterZh: string
  canExpandOctet: boolean
}

export const FIVE_HALIDE_SAMPLES: FiveHalideSample[] = [
  { formula: 'NF3', roomTempStateZh: '無色氣體', geometryZh: '三角錐形', reactsWithWaterZh: '幾乎不水解（N 無法擴張八隅體且極性弱）', canExpandOctet: false },
  { formula: 'PF3', roomTempStateZh: '無色氣體', geometryZh: '三角錐形', reactsWithWaterZh: '緩慢水解生成 H₃PO₃ + 3 HF', canExpandOctet: true },
  { formula: 'PF5', roomTempStateZh: '無色氣體', geometryZh: '三角雙錐形', reactsWithWaterZh: '劇烈水解生成 H₃PO₄ + 5 HF（路易斯酸可接 F⁻ 成 PF₆⁻）', canExpandOctet: true },
  { formula: 'PCl3', roomTempStateZh: '無色液體', geometryZh: '三角錐形', reactsWithWaterZh: '迅速水解並冒煙，生成 H₃PO₃ + 3 HCl', canExpandOctet: true },
  { formula: 'PCl5', roomTempStateZh: '白色固體', geometryZh: '氣相三角雙錐（固相離子對 [PCl₄]⁺[PCl₆]⁻）', reactsWithWaterZh: '劇烈水解，生成 H₃PO₄ + 5 HCl', canExpandOctet: true }
]
