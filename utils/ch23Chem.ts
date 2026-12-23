// Pure TypeScript chemistry models, data, and SVG helpers for Chapter 23:
// Transition Metals and Coordination Chemistry

export const PLANCK_H = 6.62607015e-34 // J·s
export const SPEED_OF_LIGHT_C = 2.99792458e8 // m/s
export const AVOGADRO_NA = 6.02214076e23 // mol^-1
export const GAS_CONSTANT_R = 8.314462618 // J/(mol·K)

// ---------------------------------------------------------------------------
// 23-1: Period 4 Transition Metal Trends, Lanthanide Contraction & d-Configs
// ---------------------------------------------------------------------------

export interface TransitionMetalProperty {
  symbol: string
  nameZh: string
  nameEn: string
  atomicNumber: number
  group: number
  dNeutral: number
  sNeutral: number
  firstIE: number // kJ/mol
  metallicRadiusPm: number // pm
  density: number // g/cm^3
  meltingPointC: number // °C
  crystalStructure: 'hcp' | 'bcc' | 'fcc' | 'complex'
  commonOxStates: number[]
  mostCommonOxStates: number[]
}

export const PERIOD4_METALS: TransitionMetalProperty[] = [
  {
    symbol: 'Sc',
    nameZh: '鈧',
    nameEn: 'Scandium',
    atomicNumber: 21,
    group: 3,
    dNeutral: 1,
    sNeutral: 2,
    firstIE: 631,
    metallicRadiusPm: 164,
    density: 3.0,
    meltingPointC: 1541,
    crystalStructure: 'hcp',
    commonOxStates: [3],
    mostCommonOxStates: [3]
  },
  {
    symbol: 'Ti',
    nameZh: '鈦',
    nameEn: 'Titanium',
    atomicNumber: 22,
    group: 4,
    dNeutral: 2,
    sNeutral: 2,
    firstIE: 658,
    metallicRadiusPm: 147,
    density: 4.5,
    meltingPointC: 1660,
    crystalStructure: 'hcp',
    commonOxStates: [2, 3, 4],
    mostCommonOxStates: [4]
  },
  {
    symbol: 'V',
    nameZh: '釩',
    nameEn: 'Vanadium',
    atomicNumber: 23,
    group: 5,
    dNeutral: 3,
    sNeutral: 2,
    firstIE: 650,
    metallicRadiusPm: 135,
    density: 6.1,
    meltingPointC: 1917,
    crystalStructure: 'bcc',
    commonOxStates: [2, 3, 4, 5],
    mostCommonOxStates: [4, 5]
  },
  {
    symbol: 'Cr',
    nameZh: '鉻',
    nameEn: 'Chromium',
    atomicNumber: 24,
    group: 6,
    dNeutral: 5,
    sNeutral: 1,
    firstIE: 653,
    metallicRadiusPm: 129,
    density: 7.9,
    meltingPointC: 1857,
    crystalStructure: 'bcc',
    commonOxStates: [2, 3, 6],
    mostCommonOxStates: [3, 6]
  },
  {
    symbol: 'Mn',
    nameZh: '錳',
    nameEn: 'Manganese',
    atomicNumber: 25,
    group: 7,
    dNeutral: 5,
    sNeutral: 2,
    firstIE: 717,
    metallicRadiusPm: 137,
    density: 7.2,
    meltingPointC: 1244,
    crystalStructure: 'complex',
    commonOxStates: [2, 3, 4, 6, 7],
    mostCommonOxStates: [2, 4, 7]
  },
  {
    symbol: 'Fe',
    nameZh: '鐵',
    nameEn: 'Iron',
    atomicNumber: 26,
    group: 8,
    dNeutral: 6,
    sNeutral: 2,
    firstIE: 759,
    metallicRadiusPm: 126,
    density: 7.9,
    meltingPointC: 1537,
    crystalStructure: 'bcc',
    commonOxStates: [2, 3, 6],
    mostCommonOxStates: [2, 3]
  },
  {
    symbol: 'Co',
    nameZh: '鈷',
    nameEn: 'Cobalt',
    atomicNumber: 27,
    group: 9,
    dNeutral: 7,
    sNeutral: 2,
    firstIE: 758,
    metallicRadiusPm: 125,
    density: 8.7,
    meltingPointC: 1494,
    crystalStructure: 'hcp',
    commonOxStates: [2, 3],
    mostCommonOxStates: [2, 3]
  },
  {
    symbol: 'Ni',
    nameZh: '鎳',
    nameEn: 'Nickel',
    atomicNumber: 28,
    group: 10,
    dNeutral: 8,
    sNeutral: 2,
    firstIE: 737,
    metallicRadiusPm: 125,
    density: 8.9,
    meltingPointC: 1455,
    crystalStructure: 'fcc',
    commonOxStates: [2, 3],
    mostCommonOxStates: [2]
  },
  {
    symbol: 'Cu',
    nameZh: '銅',
    nameEn: 'Copper',
    atomicNumber: 29,
    group: 11,
    dNeutral: 10,
    sNeutral: 1,
    firstIE: 745,
    metallicRadiusPm: 128,
    density: 8.9,
    meltingPointC: 1084,
    crystalStructure: 'fcc',
    commonOxStates: [1, 2],
    mostCommonOxStates: [1, 2]
  },
  {
    symbol: 'Zn',
    nameZh: '鋅',
    nameEn: 'Zinc',
    atomicNumber: 30,
    group: 12,
    dNeutral: 10,
    sNeutral: 2,
    firstIE: 906,
    metallicRadiusPm: 137,
    density: 7.1,
    meltingPointC: 420,
    crystalStructure: 'hcp',
    commonOxStates: [2],
    mostCommonOxStates: [2]
  }
]

// Approximate metallic radii across Periods 4, 5, and 6 illustrating the lanthanide contraction
export interface GroupRadiusRow {
  group: number
  p4Symbol: string
  p4Radius: number
  p5Symbol: string
  p5Radius: number
  p6Symbol: string
  p6Radius: number
}

export const GROUP_RADII_COMPARISON: GroupRadiusRow[] = [
  { group: 3, p4Symbol: 'Sc', p4Radius: 164, p5Symbol: 'Y', p5Radius: 180, p6Symbol: 'Lu', p6Radius: 174 },
  { group: 4, p4Symbol: 'Ti', p4Radius: 147, p5Symbol: 'Zr', p5Radius: 160, p6Symbol: 'Hf', p6Radius: 159 },
  { group: 5, p4Symbol: 'V', p4Radius: 135, p5Symbol: 'Nb', p5Radius: 146, p6Symbol: 'Ta', p6Radius: 146 },
  { group: 6, p4Symbol: 'Cr', p4Radius: 129, p5Symbol: 'Mo', p5Radius: 139, p6Symbol: 'W', p6Radius: 139 },
  { group: 7, p4Symbol: 'Mn', p4Radius: 137, p5Symbol: 'Tc', p5Radius: 136, p6Symbol: 'Re', p6Radius: 137 },
  { group: 8, p4Symbol: 'Fe', p4Radius: 126, p5Symbol: 'Ru', p5Radius: 134, p6Symbol: 'Os', p6Radius: 135 },
  { group: 9, p4Symbol: 'Co', p4Radius: 125, p5Symbol: 'Rh', p5Radius: 134, p6Symbol: 'Ir', p6Radius: 136 },
  { group: 10, p4Symbol: 'Ni', p4Radius: 125, p5Symbol: 'Pd', p5Radius: 137, p6Symbol: 'Pt', p6Radius: 139 },
  { group: 11, p4Symbol: 'Cu', p4Radius: 128, p5Symbol: 'Ag', p5Radius: 144, p6Symbol: 'Au', p6Radius: 144 },
  { group: 12, p4Symbol: 'Zn', p4Radius: 137, p5Symbol: 'Cd', p5Radius: 151, p6Symbol: 'Hg', p6Radius: 151 }
]

export interface IonElectronConfig {
  symbol: string
  charge: number
  dCount: number
  sCount: number
  configLabel: string
  unpairedFreeIon: number
  isValid: boolean
}

export function getTransitionIonConfig(symbol: string, charge: number): IonElectronConfig {
  const metal = PERIOD4_METALS.find((m) => m.symbol === symbol)
  if (!metal) {
    throw new Error(`Unknown Period 4 transition metal: ${symbol}`)
  }

  const totalValence = metal.dNeutral + metal.sNeutral
  const clampedCharge = Math.max(0, Math.min(totalValence, Math.round(charge)))

  // Transition metals lose outer 4s electrons before 3d electrons
  const sRemoved = Math.min(metal.sNeutral, clampedCharge)
  const sCount = metal.sNeutral - sRemoved
  const dRemoved = clampedCharge - sRemoved
  const dCount = Math.max(0, metal.dNeutral - dRemoved)

  const toSup = (n: number) =>
    String(n)
      .split('')
      .map((ch) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(ch)] ?? ch)
      .join('')

  const parts: string[] = ['[Ar]']
  if (dCount > 0) parts.push(`3d${toSup(dCount)}`)
  if (sCount > 0) parts.push(`4s${toSup(sCount)}`)

  const unpairedFreeIon = dCount <= 5 ? dCount : 10 - dCount

  return {
    symbol: metal.symbol,
    charge: clampedCharge,
    dCount,
    sCount,
    configLabel: parts.join(' '),
    unpairedFreeIon,
    isValid: clampedCharge === 0 || metal.commonOxStates.includes(clampedCharge)
  }
}

export function buildTrendPolyline(
  values: number[],
  width = 420,
  height = 200,
  pad = { top: 22, right: 20, bottom: 32, left: 48 }
): {
  points: { x: number; y: number; value: number; index: number }[]
  polyline: string
  minVal: number
  maxVal: number
  yTicks: { value: number; y: number }[]
} {
  const rawMin = Math.min(...values)
  const rawMax = Math.max(...values)
  const span = rawMax - rawMin || 1
  const minVal = rawMin - span * 0.12
  const maxVal = rawMax + span * 0.12

  const innerW = width - pad.left - pad.right
  const innerH = height - pad.top - pad.bottom

  const points = values.map((value, index) => {
    const x = pad.left + (values.length > 1 ? (index / (values.length - 1)) * innerW : innerW / 2)
    const y = pad.top + ((maxVal - value) / (maxVal - minVal)) * innerH
    return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)), value, index }
  })

  const polyline = points.map((p) => `${p.x},${p.y}`).join(' ')
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((frac) => {
    const value = rawMin + span * frac
    const y = pad.top + ((maxVal - value) / (maxVal - minVal)) * innerH
    return { value: Number(value.toFixed(value >= 100 ? 0 : 1)), y: Number(y.toFixed(1)) }
  })

  return { points, polyline, minVal, maxVal, yTicks }
}

// ---------------------------------------------------------------------------
// 23-2: Solid-State Magnetism & Curie / Néel Temperatures
// ---------------------------------------------------------------------------

export type MagnetismType =
  | 'diamagnetic'
  | 'paramagnetic'
  | 'ferromagnetic'
  | 'antiferromagnetic'
  | 'ferrimagnetic'

export interface MagnetismInfo {
  type: MagnetismType
  labelZh: string
  labelEn: string
  examples: string
  criticalTempC: number | null // Curie (Tc) or Néel (Tn) in °C
  criticalLabel: string | null
  fieldResponse: string
  summaryZh: string
}

export const MAGNETISM_TYPES: Record<MagnetismType, MagnetismInfo> = {
  diamagnetic: {
    type: 'diamagnetic',
    labelZh: '反磁性',
    labelEn: 'Diamagnetic',
    examples: 'TiCl₄、Zn²⁺ 鹽類、Cu(I) 化合物',
    criticalTempC: null,
    criticalLabel: null,
    fieldResponse: '被磁場極微弱地排斥',
    summaryZh: '所有電子皆成對，自旋磁矩彼此抵銷；外加磁場時僅產生微弱排斥力。'
  },
  paramagnetic: {
    type: 'paramagnetic',
    labelZh: '順磁性',
    labelEn: 'Paramagnetic',
    examples: 'O₂、CuSO₄、[Mn(H₂O)₆]²⁺',
    criticalTempC: null,
    criticalLabel: null,
    fieldResponse: '被磁場微弱吸引',
    summaryZh: '具有未成對電子但鄰近原子間無耦合；無磁場時方向隨機，外加磁場後傾向順向排列。'
  },
  ferromagnetic: {
    type: 'ferromagnetic',
    labelZh: '鐵磁性',
    labelEn: 'Ferromagnetic',
    examples: 'Fe（770 °C）、Co（1115 °C）、Ni（354 °C）、Nd₂Fe₁₄B',
    criticalTempC: 354, // Ni demo default
    criticalLabel: '居禮溫度 T꜀ = 354 °C（Ni）',
    fieldResponse: '極強烈吸引，移除磁場後仍保留磁性（永久磁鐵）',
    summaryZh: '鄰近未成對電子彼此耦合並平行同向排列；高於居禮溫度後熱運動破壞有序排列而轉為順磁。'
  },
  antiferromagnetic: {
    type: 'antiferromagnetic',
    labelZh: '反鐵磁性',
    labelEn: 'Antiferromagnetic',
    examples: 'Cr、MnO、Fe₂O₃、FeMn 合金',
    criticalTempC: -157, // MnO ~116 K
    criticalLabel: '尼爾溫度 Tₙ = −157 °C（MnO，116 K）',
    fieldResponse: '淨磁矩為零，無法製成永久磁鐵',
    summaryZh: '鄰近原子未成對電子以等量反平行方向排列，彼此完全抵銷；高於尼爾溫度後轉為順磁態。'
  },
  ferrimagnetic: {
    type: 'ferrimagnetic',
    labelZh: '亞鐵磁性',
    labelEn: 'Ferrimagnetic',
    examples: 'Fe₃O₄（磁鐵礦）、NiMnO₃、Y₃Fe₅O₁₂',
    criticalTempC: 585, // Fe3O4 ~585 °C
    criticalLabel: '居禮溫度 T꜀ = 585 °C（Fe₃O₄）',
    fieldResponse: '具淨磁矩，強吸引且可作為永久磁鐵',
    summaryZh: '鄰近電子反向排列但磁矩大小不等（如 Fe₃O₄ 含不等量 Fe²⁺/Fe³⁺），無法完全抵銷。'
  }
}

export interface SpinCell {
  row: number
  col: number
  angleDeg: number // 0 = up, 180 = down
  magnitude: number // 0.6 to 1.0 (for ferrimagnetic contrast)
  paired: boolean
}

export function getMagneticSpinGrid(
  type: MagnetismType,
  fieldOn: boolean,
  tempC: number
): { cells: SpinCell[]; effectivePhaseZh: string; netMomentPercent: number; isAboveCritical: boolean } {
  const info = MAGNETISM_TYPES[type]
  const isAboveCritical = info.criticalTempC !== null && tempC > info.criticalTempC
  const randomAngles = [38, 128, -52, 165, -110, 22, 85, -145, 112, -28, 148, -74]

  const cells: SpinCell[] = []
  let idx = 0
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4; col++) {
      if (type === 'diamagnetic') {
        cells.push({ row, col, angleDeg: 0, magnitude: 0.7, paired: true })
      } else if (type === 'paramagnetic' || isAboveCritical) {
        cells.push({
          row,
          col,
          angleDeg: fieldOn ? ((idx % 3 === 0) ? -12 : (idx % 3 === 1 ? 10 : 0)) : randomAngles[idx] ?? 45,
          magnitude: 0.9,
          paired: false
        })
      } else if (type === 'ferromagnetic') {
        cells.push({
          row,
          col,
          angleDeg: fieldOn ? 0 : -15,
          magnitude: 1.0,
          paired: false
        })
      } else if (type === 'antiferromagnetic') {
        const up = (row + col) % 2 === 0
        cells.push({
          row,
          col,
          angleDeg: up ? 0 : 180,
          magnitude: 0.95,
          paired: false
        })
      } else {
        // ferrimagnetic: unequal opposing moments
        const up = (row + col) % 2 === 0
        cells.push({
          row,
          col,
          angleDeg: up ? 0 : 180,
          magnitude: up ? 1.05 : 0.55,
          paired: false
        })
      }
      idx++
    }
  }

  let effectivePhaseZh = info.labelZh
  let netMomentPercent = 0

  if (type === 'diamagnetic') {
    netMomentPercent = fieldOn ? -5 : 0
    effectivePhaseZh = fieldOn ? '反磁性（微弱逆向感應）' : '反磁性（電子全數成對）'
  } else if (isAboveCritical) {
    netMomentPercent = fieldOn ? 45 : 0
    effectivePhaseZh = `已超過臨界溫度 → 轉為順磁性`
  } else if (type === 'paramagnetic') {
    netMomentPercent = fieldOn ? 55 : 0
    effectivePhaseZh = fieldOn ? '順磁性（外場誘導對齊）' : '順磁性（隨機熱擾動）'
  } else if (type === 'ferromagnetic') {
    netMomentPercent = 100
    effectivePhaseZh = fieldOn ? '鐵磁性（完全同向飽和磁化）' : '鐵磁性（維持永久磁化）'
  } else if (type === 'antiferromagnetic') {
    netMomentPercent = 0
    effectivePhaseZh = '反鐵磁性（反平行完全抵銷）'
  } else if (type === 'ferrimagnetic') {
    netMomentPercent = 31
    effectivePhaseZh = '亞鐵磁性（反平行但淨磁矩≠0）'
  }

  return { cells, effectivePhaseZh, netMomentPercent, isAboveCritical }
}

// ---------------------------------------------------------------------------
// 23-3: Werner Complexes, Oxidation State & Coordination Number
// ---------------------------------------------------------------------------

export interface WernerComplexRecord {
  id: string
  empiricalFormula: string
  modernFormula: string
  colorZh: string
  colorHex: string
  metal: string
  oxState: number
  coordNumber: number
  ionsPerUnit: number
  freeCounterions: number
  precipitateLabel: string
  geometryZh: string
  conductanceOhmInv?: number
  noteZh: string
}

export const WERNER_COMPLEX_SERIES: WernerComplexRecord[] = [
  {
    id: 'co-6',
    empiricalFormula: 'CoCl₃·6 NH₃',
    modernFormula: '[Co(NH₃)₆]Cl₃',
    colorZh: '橘黃色',
    colorHex: '#f59e0b',
    metal: 'Co',
    oxState: 3,
    coordNumber: 6,
    ionsPerUnit: 4,
    freeCounterions: 3,
    precipitateLabel: '3 mol AgCl',
    geometryZh: '八面體（Octahedral）',
    noteZh: '3 個 Cl⁻ 全都在配位圈外作為平衡離子，溶於水可產生 4 個離子並完全與 Ag⁺ 沉澱。'
  },
  {
    id: 'co-5',
    empiricalFormula: 'CoCl₃·5 NH₃',
    modernFormula: '[Co(NH₃)₅Cl]Cl₂',
    colorZh: '紫色',
    colorHex: '#7e22ce',
    metal: 'Co',
    oxState: 3,
    coordNumber: 6,
    ionsPerUnit: 3,
    freeCounterions: 2,
    precipitateLabel: '2 mol AgCl',
    geometryZh: '八面體（Octahedral）',
    noteZh: '1 個 Cl⁻ 進入配位圈與 Co³⁺ 直接鍵結，不參與沉澱反應；圈外剩 2 個游離 Cl⁻。'
  },
  {
    id: 'co-4-trans',
    empiricalFormula: 'CoCl₃·4 NH₃（反式）',
    modernFormula: 'trans-[Co(NH₃)₄Cl₂]Cl',
    colorZh: '綠色',
    colorHex: '#15803d',
    metal: 'Co',
    oxState: 3,
    coordNumber: 6,
    ionsPerUnit: 2,
    freeCounterions: 1,
    precipitateLabel: '1 mol AgCl',
    geometryZh: '八面體（Octahedral）',
    noteZh: '2 個 Cl⁻ 位於相對頂點（180°），僅 1 個 Cl⁻ 在配位圈外，呈現鮮明綠色。'
  },
  {
    id: 'co-4-cis',
    empiricalFormula: 'CoCl₃·4 NH₃（順式）',
    modernFormula: 'cis-[Co(NH₃)₄Cl₂]Cl',
    colorZh: '藍紫色',
    colorHex: '#5b21b6',
    metal: 'Co',
    oxState: 3,
    coordNumber: 6,
    ionsPerUnit: 2,
    freeCounterions: 1,
    precipitateLabel: '1 mol AgCl',
    geometryZh: '八面體（Octahedral）',
    noteZh: '2 個 Cl⁻ 位於相鄰頂點（90°），離子數與沉澱量同反式，卻因空間排布不同而呈紫羅蘭色。'
  },
  {
    id: 'pd-3',
    empiricalFormula: 'PdCl₂·3 NH₃',
    modernFormula: '[Pd(NH₃)₃Cl]Cl',
    colorZh: '淡黃色',
    colorHex: '#eab308',
    metal: 'Pd',
    oxState: 2,
    coordNumber: 4,
    ionsPerUnit: 2,
    freeCounterions: 1,
    precipitateLabel: '1 mol AgCl',
    geometryZh: '平面四方形（Square planar）',
    noteZh: 'Pd(II) 配位數通常為 4，3 個 NH₃ 加上 1 個 Cl⁻ 佔據配位圈，外層留 1 個游離 Cl⁻。'
  },
  {
    id: 'pt-6',
    empiricalFormula: 'PtCl₄·6 NH₃',
    modernFormula: '[Pt(NH₃)₆]Cl₄',
    colorZh: '白色',
    colorHex: '#cbd5e1',
    metal: 'Pt',
    oxState: 4,
    coordNumber: 6,
    ionsPerUnit: 5,
    freeCounterions: 4,
    precipitateLabel: '4 mol AgCl',
    geometryZh: '八面體（Octahedral）',
    conductanceOhmInv: 523,
    noteZh: '0.050 M 溶液莫耳電導度高達 523 ohm⁻¹，對應 1:4 型強電解質（5 個離子）。'
  },
  {
    id: 'pt-2',
    empiricalFormula: 'PtCl₄·2 NH₃',
    modernFormula: '[Pt(NH₃)₂Cl₄]',
    colorZh: '黃色',
    colorHex: '#facc15',
    metal: 'Pt',
    oxState: 4,
    coordNumber: 6,
    ionsPerUnit: 1,
    freeCounterions: 0,
    precipitateLabel: '0 mol AgCl',
    geometryZh: '八面體（Octahedral）',
    conductanceOhmInv: 0,
    noteZh: '電中性錯分子，莫耳電導度為 0 ohm⁻¹，無任何游離 Cl⁻ 可沉澱。'
  }
]

export function solveMetalOxidationState(
  complexCharge: number,
  ligandCharges: { charge: number; count: number }[]
): number {
  const sumLigands = ligandCharges.reduce((acc, item) => acc + item.charge * item.count, 0)
  return complexCharge - sumLigands
}

// ---------------------------------------------------------------------------
// 23-4: Common Ligands & Chelate Effect Thermodynamics
// ---------------------------------------------------------------------------

export interface LigandCatalogItem {
  id: string
  formula: string
  nameZh: string
  nameEn: string
  denticity: 1 | 2 | 3 | 4 | 6
  typeLabelZh: string
  donorAtoms: string
  charge: number
  roleExampleZh: string
}

export const COMMON_LIGANDS: LigandCatalogItem[] = [
  { id: 'nh3', formula: 'NH₃', nameZh: '氨', nameEn: 'Ammine', denticity: 1, typeLabelZh: '單牙', donorAtoms: '1 N', charge: 0, roleExampleZh: '[Ag(NH₃)₂]⁺、[Co(NH₃)₆]³⁺' },
  { id: 'h2o', formula: 'H₂O', nameZh: '水', nameEn: 'Aqua', denticity: 1, typeLabelZh: '單牙', donorAtoms: '1 O', charge: 0, roleExampleZh: '水合金屬離子 [Fe(H₂O)₆]³⁺' },
  { id: 'cl', formula: 'Cl⁻', nameZh: '氯離子', nameEn: 'Chlorido', denticity: 1, typeLabelZh: '單牙', donorAtoms: '1 Cl', charge: -1, roleExampleZh: '藍色 [CoCl₄]²⁻ 乾燥劑指示劑' },
  { id: 'cn', formula: 'CN⁻', nameZh: '氰離子', nameEn: 'Cyanido', denticity: 1, typeLabelZh: '單牙', donorAtoms: '1 C', charge: -1, roleExampleZh: '強場配體 [Fe(CN)₆]³⁻、採金 [Au(CN)₂]⁻' },
  { id: 'en', formula: 'en', nameZh: '乙二胺', nameEn: 'Ethylenediamine', denticity: 2, typeLabelZh: '雙牙螯合', donorAtoms: '2 N', charge: 0, roleExampleZh: '[Co(en)₃]³⁺、螯合效應經典範例' },
  { id: 'ox', formula: 'C₂O₄²⁻', nameZh: '草酸根', nameEn: 'Oxalato', denticity: 2, typeLabelZh: '雙牙螯合', donorAtoms: '2 O', charge: -2, roleExampleZh: '[Co(C₂O₄)₃]⁴⁻' },
  { id: 'bipy', formula: 'bipy', nameZh: '聯吡啶', nameEn: 'Bipyridine', denticity: 2, typeLabelZh: '雙牙螯合', donorAtoms: '2 N', charge: 0, roleExampleZh: '[Ru(bipy)₃]²⁺ 光敏錯合物' },
  { id: 'ophen', formula: 'o-phen', nameZh: '鄰菲囉啉', nameEn: 'ortho-Phenanthroline', denticity: 2, typeLabelZh: '雙牙螯合', donorAtoms: '2 N', charge: 0, roleExampleZh: '與 Fe²⁺ 形成強穩定紅色錯合物' },
  { id: 'dien', formula: 'dien', nameZh: '二乙烯三胺', nameEn: 'Diethylenetriamine', denticity: 3, typeLabelZh: '三牙螯合', donorAtoms: '3 N', charge: 0, roleExampleZh: '同時佔據 3 個配位位置' },
  { id: 'porphyrin', formula: 'Porphyrin', nameZh: '紫質環', nameEn: 'Porphyrin', denticity: 4, typeLabelZh: '四牙大環', donorAtoms: '4 N', charge: -2, roleExampleZh: '血紅素 Fe(II) 與葉綠素 Mg(II)' },
  { id: 'edta', formula: 'EDTA⁴⁻', nameZh: '乙二胺四乙酸根', nameEn: 'Ethylenediaminetetraacetate', denticity: 6, typeLabelZh: '六牙螯合', donorAtoms: '2 N + 4 O', charge: -4, roleExampleZh: '硬水滴定、鉛中毒解毒、食品穩定劑' }
]

export interface ChelateThermoResult {
  deltaH_kJ: number
  deltaS_JK: number
  deltaG_kJ: number
  tempK: number
  log10K: number
  kfLabel: string
}

export function computeChelateThermo(
  deltaH_kJ: number,
  deltaS_JK: number,
  tempK = 300.15
): ChelateThermoResult {
  const deltaG_kJ = deltaH_kJ - (tempK * deltaS_JK) / 1000
  const lnK = (-deltaG_kJ * 1000) / (GAS_CONSTANT_R * tempK)
  const log10K = lnK / Math.LN10
  const exp = Math.floor(log10K)
  const mantissa = Math.pow(10, log10K - exp)
  return {
    deltaH_kJ,
    deltaS_JK,
    deltaG_kJ: Number(deltaG_kJ.toFixed(2)),
    tempK,
    log10K: Number(log10K.toFixed(2)),
    kfLabel: `${mantissa.toFixed(1)} × 10^${exp}`
  }
}

export interface ChelatePairPreset {
  id: string
  labelZh: string
  metalIon: string
  monoEquation: string
  chelateEquation: string
  monoParticlesLeft: number
  monoParticlesRight: number
  chelateParticlesLeft: number
  chelateParticlesRight: number
  monoDeltaH_kJ: number
  monoDeltaS_JK: number
  chelateDeltaH_kJ: number
  chelateDeltaS_JK: number
  monoLogKfDirect: number
  chelateLogKfDirect: number
  explanationZh: string
}

export const CHELATE_PRESETS: ChelatePairPreset[] = [
  {
    id: 'cu-en',
    labelZh: 'Cu²⁺：2 NH₃ vs 1 en',
    metalIon: 'Cu²⁺',
    monoEquation: '[Cu(H₂O)₄]²⁺ + 2 NH₃ ⇌ [Cu(H₂O)₂(NH₃)₂]²⁺ + 2 H₂O',
    chelateEquation: '[Cu(H₂O)₄]²⁺ + en ⇌ [Cu(H₂O)₂(en)]²⁺ + 2 H₂O',
    monoParticlesLeft: 3,
    monoParticlesRight: 3,
    chelateParticlesLeft: 2,
    chelateParticlesRight: 3,
    monoDeltaH_kJ: -46,
    monoDeltaS_JK: -8.4,
    chelateDeltaH_kJ: -54,
    chelateDeltaS_JK: 23,
    monoLogKfDirect: 7.5,
    chelateLogKfDirect: 10.6,
    explanationZh: '一個雙牙 en 取代兩個 H₂O 使總粒子數從 2 增至 3（ΔS° = +23 J/K），熵增顯著拉低 ΔG°！'
  },
  {
    id: 'ni-en',
    labelZh: 'Ni²⁺：6 NH₃ vs 3 en',
    metalIon: 'Ni²⁺',
    monoEquation: '[Ni(H₂O)₆]²⁺ + 6 NH₃ ⇌ [Ni(NH₃)₆]²⁺ + 6 H₂O',
    chelateEquation: '[Ni(H₂O)₆]²⁺ + 3 en ⇌ [Ni(en)₃]²⁺ + 6 H₂O',
    monoParticlesLeft: 7,
    monoParticlesRight: 7,
    chelateParticlesLeft: 4,
    chelateParticlesRight: 7,
    monoDeltaH_kJ: -79,
    monoDeltaS_JK: -89,
    chelateDeltaH_kJ: -117,
    chelateDeltaS_JK: 30,
    monoLogKfDirect: Math.log10(1.2e9),
    chelateLogKfDirect: Math.log10(6.8e17),
    explanationZh: '同樣由 6 個 N 原子配位，[Ni(en)₃]²⁺ 的 Kf（6.8×10¹⁷）比 [Ni(NH₃)₆]²⁺（1.2×10⁹）大超過 10⁸ 倍！'
  }
]

// Approximate competitive equilibrium for HbO2 + CO ⇌ HbCO + O2
export function computeCOHbFraction(coPpm: number, bindingRatio = 210): number {
  // Air is ~21% O2 = 210,000 ppm
  const o2Ppm = 210000
  const ratio = (bindingRatio * Math.max(0, coPpm)) / o2Ppm
  return (ratio / (1 + ratio)) * 100
}

// ---------------------------------------------------------------------------
// 23-5: Nomenclature Exercises
// ---------------------------------------------------------------------------

export interface NomenclatureChallenge {
  id: string
  formula: string
  correctName: string
  metalLabel: string
  oxStateRoman: string
  isAnionicComplex: boolean
  cationName: string
  anionName: string
  orderedLigands: string[]
  stepsZh: string[]
  hintZh: string
}

export const NOMENCLATURE_CHALLENGES: NomenclatureChallenge[] = [
  {
    id: 'nom-1',
    formula: '[Co(NH₃)₅Cl]Cl₂',
    correctName: 'pentaamminechloridocobalt(III) chloride',
    metalLabel: 'cobalt(III)',
    oxStateRoman: 'III',
    isAnionicComplex: false,
    cationName: 'pentaamminechloridocobalt(III)',
    anionName: 'chloride',
    orderedLigands: ['pentaammine', 'chlorido'],
    stepsZh: [
      '先寫陽離子錯合物 [Co(NH₃)₅Cl]²⁺，再寫外層陰離子 chloride。',
      '配體按字母順序排列：ammine（a）在 chlorido（c）之前。',
      '氧化態計算：x + 5(0) + (−1) + 2(−1) = 0 → Co 為 +3（III）。'
    ],
    hintZh: '忽略字首 penta-，只比較 ammine 與 chlorido 的英文字母順序。'
  },
  {
    id: 'nom-2',
    formula: 'Na₂[MoOCl₄]',
    correctName: 'sodium tetrachloridooxomolybdate(IV)',
    metalLabel: 'molybdate(IV)',
    oxStateRoman: 'IV',
    isAnionicComplex: true,
    cationName: 'sodium',
    anionName: 'tetrachloridooxomolybdate(IV)',
    orderedLigands: ['tetrachlorido', 'oxo'],
    stepsZh: [
      '先寫陽離子 sodium，後寫帶負電的錯陰離子 [MoOCl₄]²⁻。',
      '配體字母順序：chlorido（c）在 oxo（o）之前（忽略 tetra-）。',
      '錯陰離子字尾改為 -ate：molybdate。',
      '氧化態：2(+1) + x + (−2) + 4(−1) = 0 → Mo 為 +4（IV）。'
    ],
    hintZh: '氧離子 O²⁻ 作為配體稱為 oxo（或 oxido），Mo 位於錯陰離子內須加 -ate。'
  },
  {
    id: 'nom-3',
    formula: '[Co(en)₂(H₂O)(CN)]Cl₂',
    correctName: 'aquacyanidobis(ethylenediamine)cobalt(III) chloride',
    metalLabel: 'cobalt(III)',
    oxStateRoman: 'III',
    isAnionicComplex: false,
    cationName: 'aquacyanidobis(ethylenediamine)cobalt(III)',
    anionName: 'chloride',
    orderedLigands: ['aqua', 'cyanido', 'bis(ethylenediamine)'],
    stepsZh: [
      '多牙配體 ethylenediamine 數量為 2，須使用字首 bis- 並加括號。',
      '配體依字母排序：aqua（a）< cyanido（c）< ethylenediamine（e）。',
      '氧化態：x + 2(0) + 0 + (−1) + 2(−1) = 0 → Co 為 +3（III）。'
    ],
    hintZh: 'ethylenediamine 本身含 di-，因此兩個配體使用 bis(...) 而非 di-。'
  },
  {
    id: 'nom-4',
    formula: '[Cr(OH₂)₄Cl₂]Cl',
    correctName: 'tetraaquadichloridochromium(III) chloride',
    metalLabel: 'chromium(III)',
    oxStateRoman: 'III',
    isAnionicComplex: false,
    cationName: 'tetraaquadichloridochromium(III)',
    anionName: 'chloride',
    orderedLigands: ['tetraaqua', 'dichlorido'],
    stepsZh: [
      '4 個 H₂O 為 tetraaqua，2 個 Cl⁻ 為 dichlorido。',
      '字母順序比較 a（aqua）與 c（chlorido）。',
      '氧化態：x + 4(0) + 2(−1) + (−1) = 0 → Cr 為 +3（III）。'
    ],
    hintZh: '配位水分子的特殊名稱為 aqua。'
  },
  {
    id: 'nom-5',
    formula: 'K₄[Ni(CN)₄]',
    correctName: 'potassium tetracyanidonickelate(0)',
    metalLabel: 'nickelate(0)',
    oxStateRoman: '0',
    isAnionicComplex: true,
    cationName: 'potassium',
    anionName: 'tetracyanidonickelate(0)',
    orderedLigands: ['tetracyanido'],
    stepsZh: [
      '陽離子為 potassium，錯陰離子為 [Ni(CN)₄]⁴⁻。',
      '4 個 CN⁻ 配體稱為 tetracyanido。',
      '氧化態：4(+1) + x + 4(−1) = 0 → Ni 為 0 價！金屬字尾加 -ate 成 nickelate(0)。'
    ],
    hintZh: '不要漏掉 0 價氧化態的標記 (0)。'
  },
  {
    id: 'nom-6',
    formula: 'K₄[Fe(CN)₆]',
    correctName: 'potassium hexacyanidoferrate(II)',
    metalLabel: 'ferrate(II)',
    oxStateRoman: 'II',
    isAnionicComplex: true,
    cationName: 'potassium',
    anionName: 'hexacyanidoferrate(II)',
    orderedLigands: ['hexacyanido'],
    stepsZh: [
      '錯陰離子中的鐵使用拉丁語根 ferr- 加 -ate → ferrate。',
      '6 個 CN⁻ 配體稱為 hexacyanido。',
      '氧化態：4(+1) + x + 6(−1) = 0 → Fe 為 +2（II）。'
    ],
    hintZh: 'Fe 在陰離子錯合物中命名為 ferrate 而非 ironate。'
  }
]

// ---------------------------------------------------------------------------
// 23-6 & 23-7: Isomerism, Chirality & Polarimetry
// ---------------------------------------------------------------------------

export interface OpticalRotationResult {
  dPercent: number
  lPercent: number
  enantiomericExcessPercent: number // positive = dextrorotatory
  rotationDeg: number
  classificationZh: string
}

export function computeOpticalRotation(dPercent: number, specificMaxDeg = 30): OpticalRotationResult {
  const d = Math.max(0, Math.min(100, dPercent))
  const l = 100 - d
  const ee = d - l // -100 to +100
  const rotationDeg = (ee / 100) * specificMaxDeg

  let classificationZh = '外消旋混合物（Racemic mixture，無旋光性）'
  if (Math.abs(ee) === 100) {
    classificationZh = d === 100 ? '純右旋異構物（Pure d-isomer）' : '純左旋異構物（Pure l-isomer）'
  } else if (ee > 0) {
    classificationZh = '右旋為主混合物（Dextrorotatory）'
  } else if (ee < 0) {
    classificationZh = '左旋為主混合物（Levorotatory）'
  }

  return {
    dPercent: d,
    lPercent: l,
    enantiomericExcessPercent: ee,
    rotationDeg: Number(rotationDeg.toFixed(1)),
    classificationZh
  }
}

// ---------------------------------------------------------------------------
// 23-8: Visible Spectrum, Photon Energy, Complementary Color Wheel
// ---------------------------------------------------------------------------

export interface ColorWheelInfo {
  absorbedZh: string
  absorbedHex: string
  observedZh: string
  observedHex: string
  rangeNm: string
}

export function wavelengthToEnergyJ(lambdaNm: number): number {
  const lambdaM = Math.max(100, lambdaNm) * 1e-9
  return (PLANCK_H * SPEED_OF_LIGHT_C) / lambdaM
}

export function energyJToWavelengthNm(energyJ: number): number {
  if (energyJ <= 0) return Infinity
  return (PLANCK_H * SPEED_OF_LIGHT_C) / energyJ * 1e9
}

export function wavelengthToDeltaKJPerMol(lambdaNm: number): number {
  return (wavelengthToEnergyJ(lambdaNm) * AVOGADRO_NA) / 1000
}

export function deltaKJPerMolToWavelengthNm(deltaKJPerMol: number): number {
  if (deltaKJPerMol <= 0) return Infinity
  const energyJPerPhoton = (deltaKJPerMol * 1000) / AVOGADRO_NA
  return energyJToWavelengthNm(energyJPerPhoton)
}

export function getComplementaryColorInfo(lambdaNm: number): ColorWheelInfo {
  if (lambdaNm < 400) {
    return {
      absorbedZh: '紫外光（UV）',
      absorbedHex: '#7c3aed',
      observedZh: '無色／白色',
      observedHex: '#f1f5f9',
      rangeNm: '< 400 nm'
    }
  }
  if (lambdaNm < 435) {
    return {
      absorbedZh: '紫光（Violet）',
      absorbedHex: '#7c3aed',
      observedZh: '黃綠色（Yellow-Green）',
      observedHex: '#a3e635',
      rangeNm: '400–435 nm'
    }
  }
  if (lambdaNm < 480) {
    return {
      absorbedZh: '藍光（Blue）',
      absorbedHex: '#2563eb',
      observedZh: '橘色（Orange）',
      observedHex: '#f97316',
      rangeNm: '435–480 nm'
    }
  }
  if (lambdaNm < 500) {
    return {
      absorbedZh: '藍綠光（Blue-Green）',
      absorbedHex: '#0891b2',
      observedZh: '紅／紫紅色（Red-Violet）',
      observedHex: '#9333ea',
      rangeNm: '480–500 nm'
    }
  }
  if (lambdaNm < 560) {
    return {
      absorbedZh: '綠光（Green）',
      absorbedHex: '#16a34a',
      observedZh: '紫色（Purple / Red-Violet）',
      observedHex: '#a855f7',
      rangeNm: '500–560 nm'
    }
  }
  if (lambdaNm < 585) {
    return {
      absorbedZh: '黃綠／黃光（Yellow）',
      absorbedHex: '#eab308',
      observedZh: '藍紫色（Blue-Violet）',
      observedHex: '#6366f1',
      rangeNm: '560–585 nm'
    }
  }
  if (lambdaNm < 620) {
    return {
      absorbedZh: '橘光（Orange）',
      absorbedHex: '#f97316',
      observedZh: '藍色（Blue）',
      observedHex: '#3b82f6',
      rangeNm: '585–620 nm'
    }
  }
  if (lambdaNm <= 750) {
    return {
      absorbedZh: '紅光（Red）',
      absorbedHex: '#dc2626',
      observedZh: '綠色（Green）',
      observedHex: '#10b981',
      rangeNm: '620–750 nm'
    }
  }
  return {
    absorbedZh: '紅外光（IR）',
    absorbedHex: '#991b1b',
    observedZh: '無色（不吸收可見光）',
    observedHex: '#f1f5f9',
    rangeNm: '> 750 nm'
  }
}

export interface SpectrumPreset {
  id: string
  formula: string
  lambdaMaxNm: number
  observedNoteZh: string
}

export const COLOR_SPECTRUM_PRESETS: SpectrumPreset[] = [
  { id: 'ti-h2o', formula: '[Ti(OH₂)₆]³⁺', lambdaMaxNm: 495, observedNoteZh: '吸收藍綠光（~495–500 nm），呈紫色溶液' },
  { id: 'ni-h2o', formula: '[Ni(OH₂)₆]²⁺', lambdaMaxNm: 720, observedNoteZh: '吸收紅光（720 nm），呈翠綠色溶液' },
  { id: 'ni-nh3', formula: '[Ni(NH₃)₆]²⁺', lambdaMaxNm: 570, observedNoteZh: '吸收黃橘光（570 nm），呈藍紫色溶液' },
  { id: 'ni-en', formula: '[Ni(en)₃]²⁺', lambdaMaxNm: 545, observedNoteZh: '吸收綠黃光（545 nm），呈紫色溶液' },
  { id: 'co-trans', formula: 'trans-[Co(NH₃)₄Cl₂]⁺', lambdaMaxNm: 680, observedNoteZh: '吸收紅光（680 nm），呈綠色晶體與溶液' },
  { id: 'co-nh3', formula: '[Co(NH₃)₆]³⁺', lambdaMaxNm: 460, observedNoteZh: '吸收藍光（~460 nm），呈橘黃色' }
]

export function buildAbsorptionCurvePath(
  lambdaMaxNm: number,
  concentration = 1.0,
  width = 420,
  height = 175,
  pad = { top: 18, right: 20, bottom: 32, left: 42 }
): { linePath: string; areaPath: string; peakX: number; peakY: number } {
  const minW = 380
  const maxW = 750
  const sigma = 38
  const innerW = width - pad.left - pad.right
  const innerH = height - pad.top - pad.bottom
  const clampedConc = Math.max(0.15, Math.min(1.0, concentration))

  const xOf = (wl: number) => pad.left + ((wl - minW) / (maxW - minW)) * innerW
  const yOf = (abs: number) => pad.top + (1 - Math.max(0, Math.min(1, abs))) * innerH

  const pts: string[] = []
  for (let wl = minW; wl <= maxW; wl += 5) {
    const abs = clampedConc * 0.92 * Math.exp(-Math.pow(wl - lambdaMaxNm, 2) / (2 * sigma * sigma))
    pts.push(`${wl === minW ? 'M' : 'L'} ${xOf(wl).toFixed(1)} ${yOf(abs).toFixed(1)}`)
  }
  const linePath = pts.join(' ')
  const baseY = yOf(0).toFixed(1)
  const areaPath = `${linePath} L ${xOf(maxW).toFixed(1)} ${baseY} L ${xOf(minW).toFixed(1)} ${baseY} Z`

  const peakAbs = clampedConc * 0.92
  return {
    linePath,
    areaPath,
    peakX: Number(xOf(Math.max(minW, Math.min(maxW, lambdaMaxNm))).toFixed(1)),
    peakY: Number(yOf(peakAbs).toFixed(1))
  }
}

// ---------------------------------------------------------------------------
// 23-9 & 23-10: Crystal-Field Theory (Octahedral, Tetrahedral, Square Planar)
// ---------------------------------------------------------------------------

export interface SpectrochemicalLigand {
  id: string
  symbol: string
  nameZh: string
  relativeStrength: number // arbitrary scale 0.45 .. 1.65 (P = 1.0 threshold for typical 3d)
  fieldLabelZh: '弱場' | '中場' | '強場'
}

export const SPECTROCHEMICAL_SERIES: SpectrochemicalLigand[] = [
  { id: 'cl', symbol: 'Cl⁻', nameZh: '氯離子', relativeStrength: 0.55, fieldLabelZh: '弱場' },
  { id: 'f', symbol: 'F⁻', nameZh: '氟離子', relativeStrength: 0.65, fieldLabelZh: '弱場' },
  { id: 'h2o', symbol: 'H₂O', nameZh: '水', relativeStrength: 0.85, fieldLabelZh: '中場' },
  { id: 'nh3', symbol: 'NH₃', nameZh: '氨', relativeStrength: 1.08, fieldLabelZh: '中場' },
  { id: 'en', symbol: 'en', nameZh: '乙二胺', relativeStrength: 1.22, fieldLabelZh: '強場' },
  { id: 'no2', symbol: 'NO₂⁻', nameZh: '硝基 (N鍵結)', relativeStrength: 1.38, fieldLabelZh: '強場' },
  { id: 'cn', symbol: 'CN⁻', nameZh: '氰離子', relativeStrength: 1.58, fieldLabelZh: '強場' }
]

export interface CFTResult {
  geometry: 'octahedral' | 'tetrahedral' | 'square-planar'
  dCount: number
  isLowSpin: boolean
  spinApplicable: boolean
  unpaired: number
  isParamagnetic: boolean
  orbitalCounts: Record<string, number> // e.g., octahedral: { t2, e }
  orbitalSlots: { id: string; label: string; electrons: ('up' | 'down')[] }[]
  cfseDelta: number | null // in units of Δo or Δt (null for square-planar qualitative)
  summaryZh: string
}

export function solveOctahedralCFT(
  dCount: number,
  deltaOverP: number,
  isHeavyRow = false
): CFTResult {
  const n = Math.max(0, Math.min(10, Math.round(dCount)))
  // Period 5 and 6 (4d/5d) ions have large Δ and are invariably low spin
  const isLowSpin = isHeavyRow || deltaOverP >= 1.0
  const spinApplicable = n >= 4 && n <= 7

  const t2Slots: ('up' | 'down')[][] = [[], [], []]
  const eSlots: ('up' | 'down')[][] = [[], []]

  let remaining = n
  if (isLowSpin) {
    // Fill t2 completely (up first, then down) before e
    for (let i = 0; i < 3 && remaining > 0; i++, remaining--) t2Slots[i]!.push('up')
    for (let i = 0; i < 3 && remaining > 0; i++, remaining--) t2Slots[i]!.push('down')
    for (let i = 0; i < 2 && remaining > 0; i++, remaining--) eSlots[i]!.push('up')
    for (let i = 0; i < 2 && remaining > 0; i++, remaining--) eSlots[i]!.push('down')
  } else {
    // High spin: singly occupy t2, then e, then pair in t2, then pair in e
    for (let i = 0; i < 3 && remaining > 0; i++, remaining--) t2Slots[i]!.push('up')
    for (let i = 0; i < 2 && remaining > 0; i++, remaining--) eSlots[i]!.push('up')
    for (let i = 0; i < 3 && remaining > 0; i++, remaining--) t2Slots[i]!.push('down')
    for (let i = 0; i < 2 && remaining > 0; i++, remaining--) eSlots[i]!.push('down')
  }

  const t2Count = t2Slots.reduce((s, o) => s + o.length, 0)
  const eCount = eSlots.reduce((s, o) => s + o.length, 0)
  const unpaired =
    t2Slots.filter((o) => o.length === 1).length + eSlots.filter((o) => o.length === 1).length
  const cfseDelta = Number((-0.4 * t2Count + 0.6 * eCount).toFixed(2))

  let summaryZh = `t₂${t2Count} e${eCount}`
  if (spinApplicable) {
    summaryZh += isLowSpin ? '（低自旋 Low-spin）' : '（高自旋 High-spin）'
  } else {
    summaryZh += '（高低自旋排布相同）'
  }

  return {
    geometry: 'octahedral',
    dCount: n,
    isLowSpin,
    spinApplicable,
    unpaired,
    isParamagnetic: unpaired > 0,
    orbitalCounts: { t2: t2Count, e: eCount },
    orbitalSlots: [
      { id: 't2-0', label: 'dxy', electrons: t2Slots[0]! },
      { id: 't2-1', label: 'dxz', electrons: t2Slots[1]! },
      { id: 't2-2', label: 'dyz', electrons: t2Slots[2]! },
      { id: 'e-0', label: 'dz²', electrons: eSlots[0]! },
      { id: 'e-1', label: 'dx²−y²', electrons: eSlots[1]! }
    ],
    cfseDelta,
    summaryZh
  }
}

export function solveTetrahedralCFT(dCount: number): CFTResult {
  const n = Math.max(0, Math.min(10, Math.round(dCount)))
  // Δt ≈ (4/9) Δo -> almost always high spin!
  const eSlots: ('up' | 'down')[][] = [[], []]
  const t2Slots: ('up' | 'down')[][] = [[], [], []]

  let remaining = n
  for (let i = 0; i < 2 && remaining > 0; i++, remaining--) eSlots[i]!.push('up')
  for (let i = 0; i < 3 && remaining > 0; i++, remaining--) t2Slots[i]!.push('up')
  for (let i = 0; i < 2 && remaining > 0; i++, remaining--) eSlots[i]!.push('down')
  for (let i = 0; i < 3 && remaining > 0; i++, remaining--) t2Slots[i]!.push('down')

  const eCount = eSlots.reduce((s, o) => s + o.length, 0)
  const t2Count = t2Slots.reduce((s, o) => s + o.length, 0)
  const unpaired =
    eSlots.filter((o) => o.length === 1).length + t2Slots.filter((o) => o.length === 1).length
  const cfseDelta = Number((-0.6 * eCount + 0.4 * t2Count).toFixed(2))

  return {
    geometry: 'tetrahedral',
    dCount: n,
    isLowSpin: false,
    spinApplicable: false,
    unpaired,
    isParamagnetic: unpaired > 0,
    orbitalCounts: { e: eCount, t2: t2Count },
    orbitalSlots: [
      { id: 'e-0', label: 'dz²', electrons: eSlots[0]! },
      { id: 'e-1', label: 'dx²−y²', electrons: eSlots[1]! },
      { id: 't2-0', label: 'dxy', electrons: t2Slots[0]! },
      { id: 't2-1', label: 'dxz', electrons: t2Slots[1]! },
      { id: 't2-2', label: 'dyz', electrons: t2Slots[2]! }
    ],
    cfseDelta,
    summaryZh: `e${eCount} t₂${t2Count}（Δt ≈ 4/9 Δo，幾乎皆為高自旋）`
  }
}

export function solveSquarePlanarCFT(dCount: number): CFTResult {
  const n = Math.max(0, Math.min(10, Math.round(dCount)))
  // Ordering from lowest to highest: (dxz, dyz) < dz² < dxy < dx²−y²
  // Square-planar complexes (esp. d8) are nearly always low spin
  const slots: ('up' | 'down')[][] = [[], [], [], [], []]
  let remaining = n
  // dxz, dyz degenerate pair
  for (let i = 0; i < 2 && remaining > 0; i++, remaining--) slots[i]!.push('up')
  for (let i = 0; i < 2 && remaining > 0; i++, remaining--) slots[i]!.push('down')
  // dz²
  if (remaining > 0) { slots[2]!.push('up'); remaining-- }
  if (remaining > 0) { slots[2]!.push('down'); remaining-- }
  // dxy
  if (remaining > 0) { slots[3]!.push('up'); remaining-- }
  if (remaining > 0) { slots[3]!.push('down'); remaining-- }
  // dx²−y² (highest energy)
  if (remaining > 0) { slots[4]!.push('up'); remaining-- }
  if (remaining > 0) { slots[4]!.push('down'); remaining-- }

  const unpaired = slots.filter((o) => o.length === 1).length
  return {
    geometry: 'square-planar',
    dCount: n,
    isLowSpin: true,
    spinApplicable: false,
    unpaired,
    isParamagnetic: unpaired > 0,
    orbitalCounts: {
      dxzdyz: slots[0]!.length + slots[1]!.length,
      dz2: slots[2]!.length,
      dxy: slots[3]!.length,
      dx2y2: slots[4]!.length
    },
    orbitalSlots: [
      { id: 'sp-0', label: 'dxz', electrons: slots[0]! },
      { id: 'sp-1', label: 'dyz', electrons: slots[1]! },
      { id: 'sp-2', label: 'dz²', electrons: slots[2]! },
      { id: 'sp-3', label: 'dxy', electrons: slots[3]! },
      { id: 'sp-4', label: 'dx²−y²', electrons: slots[4]! }
    ],
    cfseDelta: null,
    summaryZh: n === 8 ? '低自旋抗磁 d⁸ 平面四方形（dx²−y² 軌域全空）' : `低自旋平面四方形（未成對電子 ${unpaired} 個）`
  }
}

export interface ChargeTransferExample {
  id: string
  formula: string
  metalOx: string
  dConfig: string
  transitionType: 'LMCT' | 'MLCT' | 'UV-only'
  colorZh: string
  colorHex: string
  lambdaNm: string
  explanationZh: string
}

export const CHARGE_TRANSFER_EXAMPLES: ChargeTransferExample[] = [
  {
    id: 'mno4',
    formula: 'MnO₄⁻',
    metalOx: 'Mn(+7)',
    dConfig: '[Ar] 3d⁰',
    transitionType: 'LMCT',
    colorZh: '深紫紅色',
    colorHex: '#9333ea',
    lambdaNm: '565 nm（黃綠光區）',
    explanationZh: '沒有 d 電子可進行 d–d 躍遷；氧配體非鍵軌域電子被激發至 Mn 空 3d 軌域，形成強烈的配體到金屬電荷轉移（LMCT）。'
  },
  {
    id: 'cro4',
    formula: 'CrO₄²⁻',
    metalOx: 'Cr(+6)',
    dConfig: '[Ar] 3d⁰',
    transitionType: 'LMCT',
    colorZh: '鮮黃色',
    colorHex: '#facc15',
    lambdaNm: '約 373–450 nm（藍紫光區）',
    explanationZh: 'Cr(VI) 氧化數略低於 Mn(VII)，空 d 軌域能階相對較高，LMCT 吸收較短波長的藍紫光，因此呈現鮮黃色。'
  },
  {
    id: 'vo4',
    formula: 'VO₄³⁻',
    metalOx: 'V(+5)',
    dConfig: '[Ar] 3d⁰',
    transitionType: 'UV-only',
    colorZh: '無色／白色',
    colorHex: '#e2e8f0',
    lambdaNm: '< 400 nm（紫外光區）',
    explanationZh: 'V(V) 氧化數最低，氧至金屬 LMCT 所需能隙更大，吸收落入紫外光區，因此外觀無色透明。'
  },
  {
    id: 'clo4',
    formula: 'ClO₄⁻',
    metalOx: 'Cl(+7)',
    dConfig: '無低能階 d 軌域',
    transitionType: 'UV-only',
    colorZh: '白色',
    colorHex: '#f8fafc',
    lambdaNm: 'UV 區（遠高於可見光能）',
    explanationZh: '雖與 MnO₄⁻ 同為正四面體且 +7 價，但主族氯原子缺少低能階空 d 軌域，電子躍遷僅發生於紫外光區，呈白色。'
  }
]
