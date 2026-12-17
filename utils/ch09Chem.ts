/**
 * Pure chemistry logic, datasets, and quantitative models for Chapter 9:
 * Molecular Geometry and Bonding Theories.
 */

export interface VseprPrediction {
  totalDomains: number
  bondingDomains: number
  nonbondingDomains: number
  electronDomainGeometryZh: string
  electronDomainGeometryEn: string
  molecularGeometryZh: string
  molecularGeometryEn: string
  idealAngleLabel: string
  idealAnglesDeg: number[]
  hybridizationLabel: string
  isHypervalent: boolean
  exampleFormula: string
  exampleNameZh: string
  distortionNote: string
}

export interface LonePairCompressionCase {
  id: string
  formula: string
  nameZh: string
  bondingDomains: number
  nonbondingDomains: number
  measuredAngleDeg: number
  idealAngleDeg: number
  molecularGeometryZh: string
  explanation: string
}

export interface MultiCenterAtomSpec {
  id: string
  label: string
  atomSymbol: string
  bondingDomains: number
  nonbondingDomains: number
  electronDomainGeometryZh: string
  molecularGeometryZh: string
  hybridization: 'sp' | 'sp2' | 'sp3'
  idealAngleLabel: string
  actualAngleNote: string
  svgX: number
  svgY: number
}

export interface MultiCenterMolecule {
  id: string
  formula: string
  nameZh: string
  nameEn: string
  summary: string
  centers: MultiCenterAtomSpec[]
}

export interface AX2DipoleResult {
  bondDipoleD: number
  bondAngleDeg: number
  netDipoleD: number
  isPolar: boolean
}

export interface PolarityMoleculeExample {
  id: string
  formula: string
  nameZh: string
  geometryZh: string
  geometryEn: string
  centralAtom: string
  outerAtoms: string
  enCentral: number
  enOuter: number
  hasPolarBonds: boolean
  isSymmetricalCancel: boolean
  isPolar: boolean
  dipoleMomentD: number
  reasonZh: string
}

export interface BondCurvePreset {
  id: 'H2' | 'Cl2'
  formula: string
  nameZh: string
  orbitalsLabel: string
  rePm: number
  deKjPerMol: number
  aPerPm: number
  rMinPm: number
  rMaxPm: number
}

export interface HybridizationModel {
  id: 'sp' | 'sp2' | 'sp3'
  label: string
  sCount: number
  pCount: number
  hybridCount: number
  unhybridizedPCount: number
  electronDomainGeometryZh: string
  electronDomainGeometryEn: string
  idealAngleDeg: number
  examples: string[]
  keyFeatureZh: string
  promotionSummaryZh: string
}

export interface MultipleBondExample {
  id: string
  formula: string
  nameZh: string
  nameEn: string
  centralHybridization: string
  singleBonds: number
  doubleBonds: number
  tripleBonds: number
  bondLengthPm: number
  bondLengthLabel: string
  isPlanar: boolean
  canRotateFreely: boolean
  descriptionZh: string
}

export interface DelocalizedSystemExample {
  id: string
  formula: string
  nameZh: string
  valenceElectrons: number
  sigmaBonds: number
  sigmaElectrons: number
  nonbondingInPlaneElectrons: number
  delocalizedPiElectrons: number
  resonanceCount: number
  bondLengthNoteZh: string
  explanationZh: string
}

export interface Mo1sAnalysis {
  totalElectrons: number
  sigma1sElectrons: number
  sigmaStar1sElectrons: number
  bondingElectrons: number
  antibondingElectrons: number
  bondOrder: number
  unpairedElectrons: number
  isStable: boolean
  magneticBehavior: 'paramagnetic' | 'diamagnetic'
  configurationLabel: string
}

export type MoOrbitalOrdering = 'sp-mixing' | 'no-mixing'

export interface MoLevelOccupancy {
  id: string
  label: string
  isAntibonding: boolean
  degeneracy: 1 | 2
  electrons: number
  /** Spin arrows per degenerate orbital box: e.g. [['up', 'down']] or [['up'], ['up']] */
  boxes: Array<Array<'up' | 'down'>>
}

export interface Period2MoAnalysis {
  valenceElectrons: number
  ordering: MoOrbitalOrdering
  levels: MoLevelOccupancy[]
  bondingElectrons: number
  antibondingElectrons: number
  bondOrder: number
  unpairedElectrons: number
  isStable: boolean
  magneticBehavior: 'paramagnetic' | 'diamagnetic'
  homoLabel: string
  lumoLabel: string
}

export interface Period2DiatomicPreset {
  id: string
  formula: string
  nameZh: string
  valenceElectrons: number
  ordering: MoOrbitalOrdering
  isHeteronuclear?: boolean
  bondEnthalpyKjPerMol: number | null
  bondLengthPm: number | null
  noteZh: string
}

export interface HomoLumoDyeExample {
  id: string
  nameZh: string
  nameEn: string
  formula: string
  conjugatedDoubleBonds: number
  absorptionNm: number
  spectrumRegionZh: string
  perceivedColorZh: string
  swatchHex: string
  noteZh: string
}

// Physical constants (exact SI / IUPAC values)
const CH09_PLANCK_J_S = 6.62607015e-34
const CH09_SPEED_OF_LIGHT_M_S = 2.99792458e8
const CH09_AVOGADRO_PER_MOL = 6.02214076e23

const VSEPR_TABLE: Record<string, Omit<VseprPrediction, 'totalDomains' | 'bondingDomains' | 'nonbondingDomains'>> = {
  '2-0': {
    electronDomainGeometryZh: '直線形',
    electronDomainGeometryEn: 'Linear',
    molecularGeometryZh: '直線形',
    molecularGeometryEn: 'Linear',
    idealAngleLabel: '180°',
    idealAnglesDeg: [180],
    hybridizationLabel: 'sp',
    isHypervalent: false,
    exampleFormula: 'CO₂',
    exampleNameZh: '二氧化碳',
    distortionNote: '兩個電子域彼此相距最遠，夾角精確為 180°。'
  },
  '3-0': {
    electronDomainGeometryZh: '平面三角形',
    electronDomainGeometryEn: 'Trigonal planar',
    molecularGeometryZh: '平面三角形',
    molecularGeometryEn: 'Trigonal planar',
    idealAngleLabel: '120°',
    idealAnglesDeg: [120],
    hybridizationLabel: 'sp²',
    isHypervalent: false,
    exampleFormula: 'BF₃',
    exampleNameZh: '三氟化硼',
    distortionNote: '三個相同鍵結域平均分布於同一平面，夾角 120°。'
  },
  '2-1': {
    electronDomainGeometryZh: '平面三角形',
    electronDomainGeometryEn: 'Trigonal planar',
    molecularGeometryZh: '彎曲形',
    molecularGeometryEn: 'Bent',
    idealAngleLabel: '< 120°',
    idealAnglesDeg: [120],
    hybridizationLabel: 'sp²',
    isHypervalent: false,
    exampleFormula: 'O₃ / NO₂⁻',
    exampleNameZh: '臭氧／亞硝酸根',
    distortionNote: '孤對電子排斥力較大，使鍵角略小於理想值 120°（例如 O₃ 約 117°）。'
  },
  '4-0': {
    electronDomainGeometryZh: '四面體形',
    electronDomainGeometryEn: 'Tetrahedral',
    molecularGeometryZh: '四面體形',
    molecularGeometryEn: 'Tetrahedral',
    idealAngleLabel: '109.5°',
    idealAnglesDeg: [109.5],
    hybridizationLabel: 'sp³',
    isHypervalent: false,
    exampleFormula: 'CH₄ / CCl₄',
    exampleNameZh: '甲烷／四氯化碳',
    distortionNote: '四個相同鍵結域指向正四面體四個頂點，所有夾角皆為 109.5°。'
  },
  '3-1': {
    electronDomainGeometryZh: '四面體形',
    electronDomainGeometryEn: 'Tetrahedral',
    molecularGeometryZh: '三角錐形',
    molecularGeometryEn: 'Trigonal pyramidal',
    idealAngleLabel: '< 109.5°',
    idealAnglesDeg: [109.5],
    hybridizationLabel: 'sp³',
    isHypervalent: false,
    exampleFormula: 'NH₃',
    exampleNameZh: '氨',
    distortionNote: '1 對孤對電子較膨脹，將三個鍵結域往下推擠，NH₃ 實測鍵角約 107°。'
  },
  '2-2': {
    electronDomainGeometryZh: '四面體形',
    electronDomainGeometryEn: 'Tetrahedral',
    molecularGeometryZh: '彎曲形',
    molecularGeometryEn: 'Bent',
    idealAngleLabel: '≪ 109.5°',
    idealAnglesDeg: [109.5],
    hybridizationLabel: 'sp³',
    isHypervalent: false,
    exampleFormula: 'H₂O',
    exampleNameZh: '水',
    distortionNote: '2 對孤對電子共同壓縮鍵結域，H₂O 實測 H–O–H 鍵角壓縮至 104.5°。'
  },
  '5-0': {
    electronDomainGeometryZh: '雙三角錐形',
    electronDomainGeometryEn: 'Trigonal bipyramidal',
    molecularGeometryZh: '雙三角錐形',
    molecularGeometryEn: 'Trigonal bipyramidal',
    idealAngleLabel: '90°、120°',
    idealAnglesDeg: [90, 120],
    hybridizationLabel: '超價分子（不適用 d 混成）',
    isHypervalent: true,
    exampleFormula: 'PCl₅',
    exampleNameZh: '五氯化磷',
    distortionNote: '包含 2 個軸向（Axial）位置與 3 個赤道（Equatorial）位置，軸–赤道夾角 90°、赤道間 120°。'
  },
  '4-1': {
    electronDomainGeometryZh: '雙三角錐形',
    electronDomainGeometryEn: 'Trigonal bipyramidal',
    molecularGeometryZh: '蹺蹺板形',
    molecularGeometryEn: 'Seesaw',
    idealAngleLabel: '< 90°、< 120°',
    idealAnglesDeg: [90, 120],
    hybridizationLabel: '超價分子（不適用 d 混成）',
    isHypervalent: true,
    exampleFormula: 'SF₄',
    exampleNameZh: '四氟化硫',
    distortionNote: '孤對電子必占赤道位（僅 2 個 90° 鄰居），將軸向與赤道鍵略往外推（SF₄ 實測 186° 與 116°）。'
  },
  '3-2': {
    electronDomainGeometryZh: '雙三角錐形',
    electronDomainGeometryEn: 'Trigonal bipyramidal',
    molecularGeometryZh: 'T 字形',
    molecularGeometryEn: 'T-shaped',
    idealAngleLabel: '< 90°',
    idealAnglesDeg: [90],
    hybridizationLabel: '超價分子（不適用 d 混成）',
    isHypervalent: true,
    exampleFormula: 'ClF₃',
    exampleNameZh: '三氟化氯',
    distortionNote: '兩對孤對電子都占赤道位，剩餘三個鍵呈平面 T 字形，鍵角略小於 90°。'
  },
  '2-3': {
    electronDomainGeometryZh: '雙三角錐形',
    electronDomainGeometryEn: 'Trigonal bipyramidal',
    molecularGeometryZh: '直線形',
    molecularGeometryEn: 'Linear',
    idealAngleLabel: '180°',
    idealAnglesDeg: [180],
    hybridizationLabel: '超價分子（不適用 d 混成）',
    isHypervalent: true,
    exampleFormula: 'XeF₂',
    exampleNameZh: '二氟化氙',
    distortionNote: '三對孤對電子占滿三個赤道位，兩根鍵指向正上與正下方，形成對稱的 180° 直線。'
  },
  '6-0': {
    electronDomainGeometryZh: '八面體形',
    electronDomainGeometryEn: 'Octahedral',
    molecularGeometryZh: '八面體形',
    molecularGeometryEn: 'Octahedral',
    idealAngleLabel: '90°',
    idealAnglesDeg: [90],
    hybridizationLabel: '超價分子（不適用 d 混成）',
    isHypervalent: true,
    exampleFormula: 'SF₆',
    exampleNameZh: '六氟化硫',
    distortionNote: '六個頂點完全等價，所有相鄰鍵角均為 90°，對稱性極高。'
  },
  '5-1': {
    electronDomainGeometryZh: '八面體形',
    electronDomainGeometryEn: 'Octahedral',
    molecularGeometryZh: '四角錐形',
    molecularGeometryEn: 'Square pyramidal',
    idealAngleLabel: '< 90°',
    idealAnglesDeg: [90],
    hybridizationLabel: '超價分子（不適用 d 混成）',
    isHypervalent: true,
    exampleFormula: 'BrF₅ / IF₅',
    exampleNameZh: '五氟化溴／五氟化碘',
    distortionNote: '孤對電子可置於任一頂點，底部四個鍵會略微向上翹起（例如 IF₅ 實測鍵角約 82°）。'
  },
  '4-2': {
    electronDomainGeometryZh: '八面體形',
    electronDomainGeometryEn: 'Octahedral',
    molecularGeometryZh: '平面四邊形',
    molecularGeometryEn: 'Square planar',
    idealAngleLabel: '90°',
    idealAnglesDeg: [90],
    hybridizationLabel: '超價分子（不適用 d 混成）',
    isHypervalent: true,
    exampleFormula: 'XeF₄',
    exampleNameZh: '四氟化氙',
    distortionNote: '兩對孤對電子位於相對的兩側（180°）以最小化排斥，其餘四個原子共平面呈 90° 正方形。'
  }
}

export function predictVseprGeometry(
  bondingDomains: number,
  nonbondingDomains: number
): VseprPrediction | null {
  const key = `${bondingDomains}-${nonbondingDomains}`
  const entry = VSEPR_TABLE[key]
  if (!entry) return null
  return {
    totalDomains: bondingDomains + nonbondingDomains,
    bondingDomains,
    nonbondingDomains,
    ...entry
  }
}

export function count90DegreeInteractions(position: 'equatorial' | 'axial'): {
  at90Deg: number
  at120Deg: number
  at180Deg: number
  isPreferredForLonePair: boolean
} {
  if (position === 'equatorial') {
    return { at90Deg: 2, at120Deg: 2, at180Deg: 0, isPreferredForLonePair: true }
  }
  return { at90Deg: 3, at120Deg: 0, at180Deg: 1, isPreferredForLonePair: false }
}

export const LONE_PAIR_COMPRESSION_SERIES: LonePairCompressionCase[] = [
  {
    id: 'ch4',
    formula: 'CH₄',
    nameZh: '甲烷',
    bondingDomains: 4,
    nonbondingDomains: 0,
    measuredAngleDeg: 109.5,
    idealAngleDeg: 109.5,
    molecularGeometryZh: '四面體形',
    explanation: '無孤對電子，四個鍵結電子域完全對稱，維持理想四面體鍵角 109.5°。'
  },
  {
    id: 'nh3',
    formula: 'NH₃',
    nameZh: '氨',
    bondingDomains: 3,
    nonbondingDomains: 1,
    measuredAngleDeg: 107.0,
    idealAngleDeg: 109.5,
    molecularGeometryZh: '三角錐形',
    explanation: '1 對孤對電子只受單一氮核吸引、體積較膨脹，將 H–N–H 鍵角壓縮至 107°。'
  },
  {
    id: 'h2o',
    formula: 'H₂O',
    nameZh: '水',
    bondingDomains: 2,
    nonbondingDomains: 2,
    measuredAngleDeg: 104.5,
    idealAngleDeg: 109.5,
    molecularGeometryZh: '彎曲形',
    explanation: '2 對孤對電子產生更強排斥力，進一步將 H–O–H 鍵角壓縮至 104.5°。'
  }
]

export const MULTI_CENTER_MOLECULES: MultiCenterMolecule[] = [
  {
    id: 'acetic-acid',
    formula: 'CH₃COOH',
    nameZh: '醋酸（乙酸）',
    nameEn: 'Acetic acid',
    summary: '醋酸有三個內部中心原子：左側甲基碳為四面體、中間羧基碳為平面三角形、右側羥基氧為彎曲形。',
    centers: [
      {
        id: 'c1',
        label: '甲基碳（–CH₃）',
        atomSymbol: 'C₁',
        bondingDomains: 4,
        nonbondingDomains: 0,
        electronDomainGeometryZh: '四面體形',
        molecularGeometryZh: '四面體形',
        hybridization: 'sp3',
        idealAngleLabel: '109.5°',
        actualAngleNote: '四個單鍵形成對稱四面體，H–C–H 與 H–C–C 鍵角均約 109.5°。',
        svgX: 96,
        svgY: 118
      },
      {
        id: 'c2',
        label: '羧基碳（–C(=O)–）',
        atomSymbol: 'C₂',
        bondingDomains: 3,
        nonbondingDomains: 0,
        electronDomainGeometryZh: '平面三角形',
        molecularGeometryZh: '平面三角形',
        hybridization: 'sp2',
        idealAngleLabel: '120°',
        actualAngleNote: '雙鍵（C=O）電子密度較高，使 O–C–C 略小於 120°，而 O=C–C 與 O=C–O 略大於 120°。',
        svgX: 196,
        svgY: 118
      },
      {
        id: 'o1',
        label: '羥基氧（–OH）',
        atomSymbol: 'O',
        bondingDomains: 2,
        nonbondingDomains: 2,
        electronDomainGeometryZh: '四面體形',
        molecularGeometryZh: '彎曲形',
        hybridization: 'sp3',
        idealAngleLabel: '< 109.5°',
        actualAngleNote: '氧上有 2 對孤對電子，因此 C–O–H 鍵角是整個醋酸分子中最小的（小於 109.5°）。',
        svgX: 288,
        svgY: 118
      }
    ]
  },
  {
    id: 'vinyl-alcohol',
    formula: 'H₂C=CHOH',
    nameZh: '乙烯醇',
    nameEn: 'Vinyl alcohol',
    summary: '人工淚液常用高分子聚乙烯醇的單體結構，可同時練習彎曲形氧原子與雙鍵平面碳的鍵角判斷。',
    centers: [
      {
        id: 'va-o',
        label: '羥基氧（H–O–C）',
        atomSymbol: 'O',
        bondingDomains: 2,
        nonbondingDomains: 2,
        electronDomainGeometryZh: '四面體形',
        molecularGeometryZh: '彎曲形',
        hybridization: 'sp3',
        idealAngleLabel: '< 109.5°',
        actualAngleNote: '氧周圍有 4 個電子域（2 鍵結 + 2 孤對），H–O–C 鍵角略小於 109.5°。',
        svgX: 105,
        svgY: 118
      },
      {
        id: 'va-c1',
        label: '中間雙鍵碳（O–CH=）',
        atomSymbol: 'C₁',
        bondingDomains: 3,
        nonbondingDomains: 0,
        electronDomainGeometryZh: '平面三角形',
        molecularGeometryZh: '平面三角形',
        hybridization: 'sp2',
        idealAngleLabel: '≈ 120°（略大）',
        actualAngleNote: '3 個電子域呈平面三角形；因 C=C 雙鍵體積較大，O–C=C 鍵角略大於 120°。',
        svgX: 205,
        svgY: 118
      },
      {
        id: 'va-c2',
        label: '末端雙鍵碳（=CH₂）',
        atomSymbol: 'C₂',
        bondingDomains: 3,
        nonbondingDomains: 0,
        electronDomainGeometryZh: '平面三角形',
        molecularGeometryZh: '平面三角形',
        hybridization: 'sp2',
        idealAngleLabel: '≈ 120°',
        actualAngleNote: '3 個鍵結域共平面，H–C–H 鍵角略小於 120°、H–C=C 略大於 120°。',
        svgX: 300,
        svgY: 118
      }
    ]
  }
]

/**
 * Vector sum of two identical bond dipoles at angle theta:
 * mu_net = 2 * mu_bond * cos(theta / 2)
 */
export function calculateAX2NetDipole(bondDipoleD: number, bondAngleDeg: number): AX2DipoleResult {
  const clampedAngle = Math.max(0, Math.min(180, bondAngleDeg))
  const clampedBond = Math.max(0, bondDipoleD)
  const halfRad = (clampedAngle * Math.PI) / 360
  const rawNet = 2 * clampedBond * Math.cos(halfRad)
  const netDipoleD = Math.abs(rawNet) < 1e-9 ? 0 : Number(rawNet.toFixed(3))
  return {
    bondDipoleD: clampedBond,
    bondAngleDeg: clampedAngle,
    netDipoleD,
    isPolar: netDipoleD > 0.01
  }
}

export const POLARITY_MOLECULES: PolarityMoleculeExample[] = [
  {
    id: 'co2',
    formula: 'CO₂',
    nameZh: '二氧化碳',
    geometryZh: '直線形',
    geometryEn: 'Linear',
    centralAtom: 'C',
    outerAtoms: 'O',
    enCentral: 2.5,
    enOuter: 3.5,
    hasPolarBonds: true,
    isSymmetricalCancel: true,
    isPolar: false,
    dipoleMomentD: 0,
    reasonZh: '雖有極性 C=O 鍵，但兩支等大反向（180°）的鍵偶極向量完全抵銷，合偶極矩為 0。'
  },
  {
    id: 'h2o',
    formula: 'H₂O',
    nameZh: '水',
    geometryZh: '彎曲形',
    geometryEn: 'Bent',
    centralAtom: 'O',
    outerAtoms: 'H',
    enCentral: 3.5,
    enOuter: 2.1,
    hasPolarBonds: true,
    isSymmetricalCancel: false,
    isPolar: true,
    dipoleMomentD: 1.85,
    reasonZh: '鍵角 104.5° 呈彎曲形，兩支指向氧原子的鍵偶極無法抵銷，疊加出 1.85 D 的明顯極性。'
  },
  {
    id: 'so2',
    formula: 'SO₂',
    nameZh: '二氧化硫',
    geometryZh: '彎曲形',
    geometryEn: 'Bent',
    centralAtom: 'S',
    outerAtoms: 'O',
    enCentral: 2.5,
    enOuter: 3.5,
    hasPolarBonds: true,
    isSymmetricalCancel: false,
    isPolar: true,
    dipoleMomentD: 1.63,
    reasonZh: '硫上有 1 對孤對電子使分子彎曲，兩支指向氧的鍵偶極向量不抵銷，合偶極矩 1.63 D。'
  },
  {
    id: 'bf3',
    formula: 'BF₃',
    nameZh: '三氟化硼',
    geometryZh: '平面三角形',
    geometryEn: 'Trigonal planar',
    centralAtom: 'B',
    outerAtoms: 'F',
    enCentral: 2.0,
    enOuter: 4.0,
    hasPolarBonds: true,
    isSymmetricalCancel: true,
    isPolar: false,
    dipoleMomentD: 0,
    reasonZh: '三支強極性 B–F 鍵在平面上互呈 120° 均勻分布，向量總和精確歸零。'
  },
  {
    id: 'nh3',
    formula: 'NH₃',
    nameZh: '氨',
    geometryZh: '三角錐形',
    geometryEn: 'Trigonal pyramidal',
    centralAtom: 'N',
    outerAtoms: 'H',
    enCentral: 3.0,
    enOuter: 2.1,
    hasPolarBonds: true,
    isSymmetricalCancel: false,
    isPolar: true,
    dipoleMomentD: 1.47,
    reasonZh: '三角錐形使三支指向氮的鍵偶極在垂直方向疊加，加上孤對電子貢獻，分子呈極性。'
  },
  {
    id: 'ccl4',
    formula: 'CCl₄',
    nameZh: '四氯化碳',
    geometryZh: '四面體形',
    geometryEn: 'Tetrahedral',
    centralAtom: 'C',
    outerAtoms: 'Cl',
    enCentral: 2.5,
    enOuter: 3.0,
    hasPolarBonds: true,
    isSymmetricalCancel: true,
    isPolar: false,
    dipoleMomentD: 0,
    reasonZh: '四支完全相同的 C–Cl 鍵偶極指向正四面體四頂點，三維空間對稱抵銷。'
  },
  {
    id: 'ch3cl',
    formula: 'CH₃Cl',
    nameZh: '氯甲烷',
    geometryZh: '四面體形',
    geometryEn: 'Tetrahedral',
    centralAtom: 'C',
    outerAtoms: 'H, Cl',
    enCentral: 2.5,
    enOuter: 3.0,
    hasPolarBonds: true,
    isSymmetricalCancel: false,
    isPolar: true,
    dipoleMomentD: 1.87,
    reasonZh: '雖然幾何也是四面體，但外圍原子不完全相同（Cl 與 H），C–Cl 鍵偶極無法被抵銷。'
  },
  {
    id: 'sf6',
    formula: 'SF₆',
    nameZh: '六氟化硫',
    geometryZh: '八面體形',
    geometryEn: 'Octahedral',
    centralAtom: 'S',
    outerAtoms: 'F',
    enCentral: 2.5,
    enOuter: 4.0,
    hasPolarBonds: true,
    isSymmetricalCancel: true,
    isPolar: false,
    dipoleMomentD: 0,
    reasonZh: '六支 S–F 鍵偶極成對反向分布於八面體三條正交軸上，完美抵銷成非極性分子。'
  }
]

/**
 * Morse potential energy model V(r) in kJ/mol.
 * At r = re, V(re) = -De. As r -> infinity, V(r) -> 0.
 */
export function morsePotentialKjPerMol(
  rPm: number,
  deKjPerMol: number,
  rePm: number,
  aPerPm: number
): number {
  const x = 1 - Math.exp(-aPerPm * (rPm - rePm))
  return deKjPerMol * (x * x - 1)
}

export const BOND_CURVE_PRESETS: Record<'H2' | 'Cl2', BondCurvePreset> = {
  H2: {
    id: 'H2',
    formula: 'H₂',
    nameZh: '氫氣分子',
    orbitalsLabel: '1s + 1s 重疊',
    rePm: 74,
    deKjPerMol: 436,
    aPerPm: 0.0194,
    rMinPm: 38,
    rMaxPm: 260
  },
  Cl2: {
    id: 'Cl2',
    formula: 'Cl₂',
    nameZh: '氯氣分子',
    orbitalsLabel: '3p + 3p 端對端重疊',
    rePm: 199,
    deKjPerMol: 242,
    aPerPm: 0.02,
    rMinPm: 150,
    rMaxPm: 440
  }
}

export function sampleMorseCurve(
  presetId: 'H2' | 'Cl2',
  steps = 70
): Array<{ rPm: number; energyKjPerMol: number }> {
  const p = BOND_CURVE_PRESETS[presetId]
  const points: Array<{ rPm: number; energyKjPerMol: number }> = []
  for (let i = 0; i <= steps; i++) {
    const rPm = p.rMinPm + ((p.rMaxPm - p.rMinPm) * i) / steps
    const energyKjPerMol = morsePotentialKjPerMol(rPm, p.deKjPerMol, p.rePm, p.aPerPm)
    points.push({ rPm, energyKjPerMol })
  }
  return points
}

export const HYBRIDIZATION_MODELS: HybridizationModel[] = [
  {
    id: 'sp',
    label: 'sp',
    sCount: 1,
    pCount: 1,
    hybridCount: 2,
    unhybridizedPCount: 2,
    electronDomainGeometryZh: '直線形',
    electronDomainGeometryEn: 'Linear',
    idealAngleDeg: 180,
    examples: ['BeF₂', 'CO₂', 'C₂H₂', 'HCN'],
    keyFeatureZh: '1 個 s 與 1 個 p 混成 2 個等價 sp 軌域（夾角 180°），保留 2 個互相垂直的未混成 p 軌域，可形成 2 根 π 鍵。',
    promotionSummaryZh: '例如 Be（1s²2s²）先將 1 顆 2s 電子激發至 2p，再將 2s 與一個 2p 混成 2 個半滿 sp 軌域與兩個 F 形成等長鍵。'
  },
  {
    id: 'sp2',
    label: 'sp²',
    sCount: 1,
    pCount: 2,
    hybridCount: 3,
    unhybridizedPCount: 1,
    electronDomainGeometryZh: '平面三角形',
    electronDomainGeometryEn: 'Trigonal planar',
    idealAngleDeg: 120,
    examples: ['BF₃', 'SO₃', 'C₂H₄', 'H₂CO', 'NO₃⁻'],
    keyFeatureZh: '1 個 s 與 2 個 p 混成 3 個共平面 sp² 軌域（夾角 120°），保留 1 個垂直於分子平面的未混成 p 軌域，用於形成 π 鍵。',
    promotionSummaryZh: '例如 B 或雙鍵碳原子混合 1 個 2s 與 2 個 2p 軌域，形成 3 根共平面 σ 骨架，剩下的 2p 軌域上下垂直延伸。'
  },
  {
    id: 'sp3',
    label: 'sp³',
    sCount: 1,
    pCount: 3,
    hybridCount: 4,
    unhybridizedPCount: 0,
    electronDomainGeometryZh: '四面體形',
    electronDomainGeometryEn: 'Tetrahedral',
    idealAngleDeg: 109.5,
    examples: ['CH₄', 'NH₃', 'H₂O', 'NH₄⁺', 'NH₂⁻'],
    keyFeatureZh: '1 個 s 與全部 3 個 p 混成 4 個指向正四面體頂點的 sp³ 軌域（夾角 109.5°），無未混成 p 軌域；也可容納孤對電子。',
    promotionSummaryZh: '例如 CH₄ 的碳形成 4 根等長 C–H 鍵；H₂O 的氧同樣採 sp³ 混成，其中 2 個混成軌域容納孤對電子、2 個與 H 成鍵。'
  }
]

export function countSigmaPiBonds(
  singleBonds: number,
  doubleBonds: number,
  tripleBonds: number
): {
  sigmaBonds: number
  piBonds: number
  sigmaElectrons: number
  piElectrons: number
} {
  const sigmaBonds = singleBonds + doubleBonds + tripleBonds
  const piBonds = doubleBonds + 2 * tripleBonds
  return {
    sigmaBonds,
    piBonds,
    sigmaElectrons: sigmaBonds * 2,
    piElectrons: piBonds * 2
  }
}

export const MULTIPLE_BOND_EXAMPLES: MultipleBondExample[] = [
  {
    id: 'ethane',
    formula: 'C₂H₆',
    nameZh: '乙烷',
    nameEn: 'Ethane',
    centralHybridization: 'sp³',
    singleBonds: 7,
    doubleBonds: 0,
    tripleBonds: 0,
    bondLengthPm: 154,
    bondLengthLabel: 'C–C 單鍵 154 pm',
    isPlanar: false,
    canRotateFreely: true,
    descriptionZh: '全為端對端重疊的 σ 鍵，旋轉不會破壞軌域重疊，因此兩端甲基可自由旋轉。'
  },
  {
    id: 'ethene',
    formula: 'C₂H₄',
    nameZh: '乙烯',
    nameEn: 'Ethene',
    centralHybridization: 'sp²',
    singleBonds: 4,
    doubleBonds: 1,
    tripleBonds: 0,
    bondLengthPm: 134,
    bondLengthLabel: 'C=C 雙鍵 134 pm',
    isPlanar: true,
    canRotateFreely: false,
    descriptionZh: 'C=C 雙鍵由 1 根 σ 鍵與 1 根側向重疊的 π 鍵組成；要維持 p 軌域平行重疊，六個原子必須鎖定在同一平面。'
  },
  {
    id: 'ethyne',
    formula: 'C₂H₂',
    nameZh: '乙炔',
    nameEn: 'Ethyne',
    centralHybridization: 'sp',
    singleBonds: 2,
    doubleBonds: 0,
    tripleBonds: 1,
    bondLengthPm: 120,
    bondLengthLabel: 'C≡C 三鍵 120 pm',
    isPlanar: true,
    canRotateFreely: false,
    descriptionZh: '每個 sp 碳保留 2 個互相垂直的 2p 軌域，側向形成 2 根 π 鍵與 1 根 σ 鍵，鍵長最短、鍵能最強。'
  },
  {
    id: 'methanal',
    formula: 'H₂CO',
    nameZh: '甲醛',
    nameEn: 'Methanal',
    centralHybridization: 'sp²',
    singleBonds: 2,
    doubleBonds: 1,
    tripleBonds: 0,
    bondLengthPm: 121,
    bondLengthLabel: 'C=O 雙鍵 121 pm',
    isPlanar: true,
    canRotateFreely: false,
    descriptionZh: '碳與氧皆採 sp² 混成：3 根 σ 鍵共平面，碳氧各剩 1 個垂直 2p 軌域形成 C=O 的 π 鍵，氧上另 2 個 sp² 容納孤對電子。'
  }
]

export const DELOCALIZED_SYSTEMS: DelocalizedSystemExample[] = [
  {
    id: 'benzene',
    formula: 'C₆H₆',
    nameZh: '苯',
    valenceElectrons: 30,
    sigmaBonds: 12,
    sigmaElectrons: 24,
    nonbondingInPlaneElectrons: 0,
    delocalizedPiElectrons: 6,
    resonanceCount: 2,
    bondLengthNoteZh: '全部 6 根 C–C 鍵長皆為 140 pm（介於單鍵 154 pm 與雙鍵 134 pm 之間）。',
    explanationZh: '六個 sp² 碳各貢獻 1 個垂直 2p 軌域與 1 顆電子，6 顆 π 電子均勻離域於整個六角環上下方，賦予苯環特殊穩定性。'
  },
  {
    id: 'nitrate',
    formula: 'NO₃⁻',
    nameZh: '硝酸根離子',
    valenceElectrons: 24,
    sigmaBonds: 3,
    sigmaElectrons: 6,
    nonbondingInPlaneElectrons: 12,
    delocalizedPiElectrons: 6,
    resonanceCount: 3,
    bondLengthNoteZh: '三個 N–O 鍵長完全相同，鍵級平均為 4/3 ≈ 1.33。',
    explanationZh: '24 顆價電子中，6 顆用於 3 根 N–O σ 鍵、12 顆為氧平面內孤對電子，其餘 6 顆電子離域分布於四個原子的垂直 p 軌域中。'
  },
  {
    id: 'ozone',
    formula: 'O₃',
    nameZh: '臭氧',
    valenceElectrons: 18,
    sigmaBonds: 2,
    sigmaElectrons: 4,
    nonbondingInPlaneElectrons: 10,
    delocalizedPiElectrons: 4,
    resonanceCount: 2,
    bondLengthNoteZh: '兩根 O–O 鍵等長（約 128 pm），介於單鍵與雙鍵之間。',
    explanationZh: '三個氧原子共平面，14 顆價電子用於 2 根 σ 鍵與平面內孤對電子，剩下 4 顆 π 電子離域於三個氧的垂直 p 軌域。'
  },
  {
    id: 'carbonate',
    formula: 'CO₃²⁻',
    nameZh: '碳酸根離子',
    valenceElectrons: 24,
    sigmaBonds: 3,
    sigmaElectrons: 6,
    nonbondingInPlaneElectrons: 12,
    delocalizedPiElectrons: 6,
    resonanceCount: 3,
    bondLengthNoteZh: '三個 C–O 鍵完全等長，呈對稱平面三角形（120°）。',
    explanationZh: '與硝酸根為等電子體（24 價電子），6 顆 π 電子均勻離域在碳與三個氧原子之上。'
  }
]

/**
 * Bond Order = 1/2 * (bonding electrons - antibonding electrons)
 */
export function calculateBondOrder(bondingElectrons: number, antibondingElectrons: number): number {
  return (bondingElectrons - antibondingElectrons) / 2
}

/**
 * Analyze 1s-derived diatomic MO systems (1 to 4 electrons):
 * H2+, H2, H2-, He2(2+), He2+, He2
 */
export function analyze1sMoSpecies(totalElectrons: number): Mo1sAnalysis {
  const clamped = Math.max(0, Math.min(4, Math.round(totalElectrons)))
  const sigma1sElectrons = Math.min(2, clamped)
  const sigmaStar1sElectrons = Math.max(0, clamped - 2)
  const bondOrder = calculateBondOrder(sigma1sElectrons, sigmaStar1sElectrons)
  const unpairedElectrons = (sigma1sElectrons === 1 ? 1 : 0) + (sigmaStar1sElectrons === 1 ? 1 : 0)
  const parts: string[] = []
  if (sigma1sElectrons > 0) parts.push(`(σ₁ₛ)${toSuperscript(sigma1sElectrons)}`)
  if (sigmaStar1sElectrons > 0) parts.push(`(σ*₁ₛ)${toSuperscript(sigmaStar1sElectrons)}`)
  return {
    totalElectrons: clamped,
    sigma1sElectrons,
    sigmaStar1sElectrons,
    bondingElectrons: sigma1sElectrons,
    antibondingElectrons: sigmaStar1sElectrons,
    bondOrder,
    unpairedElectrons,
    isStable: bondOrder > 0,
    magneticBehavior: unpairedElectrons > 0 ? 'paramagnetic' : 'diamagnetic',
    configurationLabel: parts.length > 0 ? parts.join(' ') : '空軌域'
  }
}

function toSuperscript(n: number): string {
  const map: Record<string, string> = {
    '0': '⁰',
    '1': '¹',
    '2': '²',
    '3': '³',
    '4': '⁴'
  }
  return String(n)
    .split('')
    .map((ch) => map[ch] ?? ch)
    .join('')
}

/**
 * Fill Period 2 valence MOs (from 2s and 2p, 0 to 16 valence electrons)
 * according to Aufbau, Pauli, and Hund's rule.
 */
export function analyzePeriod2ValenceMo(
  valenceElectrons: number,
  ordering: MoOrbitalOrdering
): Period2MoAnalysis {
  const clamped = Math.max(0, Math.min(16, Math.round(valenceElectrons)))

  const template: Array<{ id: string; label: string; isAntibonding: boolean; degeneracy: 1 | 2 }> =
    ordering === 'sp-mixing'
      ? [
          { id: 'sigma2s', label: 'σ₂ₛ', isAntibonding: false, degeneracy: 1 },
          { id: 'sigma2s*', label: 'σ*₂ₛ', isAntibonding: true, degeneracy: 1 },
          { id: 'pi2p', label: 'π₂ₚ', isAntibonding: false, degeneracy: 2 },
          { id: 'sigma2p', label: 'σ₂ₚ', isAntibonding: false, degeneracy: 1 },
          { id: 'pi2p*', label: 'π*₂ₚ', isAntibonding: true, degeneracy: 2 },
          { id: 'sigma2p*', label: 'σ*₂ₚ', isAntibonding: true, degeneracy: 1 }
        ]
      : [
          { id: 'sigma2s', label: 'σ₂ₛ', isAntibonding: false, degeneracy: 1 },
          { id: 'sigma2s*', label: 'σ*₂ₛ', isAntibonding: true, degeneracy: 1 },
          { id: 'sigma2p', label: 'σ₂ₚ', isAntibonding: false, degeneracy: 1 },
          { id: 'pi2p', label: 'π₂ₚ', isAntibonding: false, degeneracy: 2 },
          { id: 'pi2p*', label: 'π*₂ₚ', isAntibonding: true, degeneracy: 2 },
          { id: 'sigma2p*', label: 'σ*₂ₚ', isAntibonding: true, degeneracy: 1 }
        ]

  let remaining = clamped
  let bondingElectrons = 0
  let antibondingElectrons = 0
  let unpairedElectrons = 0

  const levels: MoLevelOccupancy[] = template.map((spec) => {
    const capacity = spec.degeneracy * 2
    const electrons = Math.min(capacity, remaining)
    remaining -= electrons

    if (spec.isAntibonding) {
      antibondingElectrons += electrons
    } else {
      bondingElectrons += electrons
    }

    // Fill boxes with Hund's rule: first 'up' into each box, then 'down'
    const boxes: Array<Array<'up' | 'down'>> = Array.from({ length: spec.degeneracy }, () => [])
    for (let i = 0; i < Math.min(electrons, spec.degeneracy); i++) {
      boxes[i]!.push('up')
    }
    for (let i = 0; i < Math.max(0, electrons - spec.degeneracy); i++) {
      boxes[i]!.push('down')
    }

    for (const box of boxes) {
      if (box.length === 1) unpairedElectrons += 1
    }

    return {
      ...spec,
      electrons,
      boxes
    }
  })

  const bondOrder = calculateBondOrder(bondingElectrons, antibondingElectrons)

  // HOMO = highest level with electrons > 0; LUMO = lowest level with empty slot (or fully empty)
  let homoLabel = '無'
  let lumoLabel = '無（價層全滿）'
  for (const lvl of levels) {
    if (lvl.electrons > 0) {
      homoLabel = lvl.label
    }
  }
  const firstEmpty = levels.find((lvl) => lvl.electrons === 0)
  if (firstEmpty) {
    lumoLabel = firstEmpty.label
  } else {
    const firstPartial = levels.find((lvl) => lvl.electrons < lvl.degeneracy * 2)
    if (firstPartial) lumoLabel = `${firstPartial.label}（半滿）`
  }

  return {
    valenceElectrons: clamped,
    ordering,
    levels,
    bondingElectrons,
    antibondingElectrons,
    bondOrder,
    unpairedElectrons,
    isStable: bondOrder > 0,
    magneticBehavior: unpairedElectrons > 0 ? 'paramagnetic' : 'diamagnetic',
    homoLabel,
    lumoLabel
  }
}

export const PERIOD2_DIATOMIC_PRESETS: Period2DiatomicPreset[] = [
  {
    id: 'Li2',
    formula: 'Li₂',
    nameZh: '雙鋰分子（氣態）',
    valenceElectrons: 2,
    ordering: 'sp-mixing',
    bondEnthalpyKjPerMol: 105,
    bondLengthPm: 267,
    noteZh: '核心 1s 電子成鍵與反鍵抵銷，僅價層 σ₂ₛ² 貢獻鍵級 1，逆磁性。'
  },
  {
    id: 'Be2',
    formula: 'Be₂',
    nameZh: '雙鈹（不存在）',
    valenceElectrons: 4,
    ordering: 'sp-mixing',
    bondEnthalpyKjPerMol: null,
    bondLengthPm: null,
    noteZh: 'σ₂ₛ² 與 σ*₂ₛ² 數量相等，鍵級為 0，無法形成穩定分子。'
  },
  {
    id: 'B2',
    formula: 'B₂',
    nameZh: '雙硼分子',
    valenceElectrons: 6,
    ordering: 'sp-mixing',
    bondEnthalpyKjPerMol: 290,
    bondLengthPm: 159,
    noteZh: '因 2s–2p 交互作用使 π₂ₚ 低於 σ₂ₚ，最後兩顆電子依洪德定則分占兩個 π₂ₚ 軌域 → 實驗證實為順磁性！'
  },
  {
    id: 'C2',
    formula: 'C₂',
    nameZh: '雙碳分子',
    valenceElectrons: 8,
    ordering: 'sp-mixing',
    bondEnthalpyKjPerMol: 620,
    bondLengthPm: 131,
    noteZh: '四顆電子填滿兩個 π₂ₚ 軌域，鍵級 2（兩根 π 鍵）且為逆磁性。'
  },
  {
    id: 'N2',
    formula: 'N₂',
    nameZh: '氮氣',
    valenceElectrons: 10,
    ordering: 'sp-mixing',
    bondEnthalpyKjPerMol: 941,
    bondLengthPm: 110,
    noteZh: '鍵級高達 3，鍵長極短（110 pm）、鍵能高達 941 kJ/mol，所有電子成對呈逆磁性，因此化學性質極穩定。'
  },
  {
    id: 'O2',
    formula: 'O₂',
    nameZh: '氧氣',
    valenceElectrons: 12,
    ordering: 'no-mixing',
    bondEnthalpyKjPerMol: 495,
    bondLengthPm: 121,
    noteZh: 'MO 理論的經典勝利！最高能階兩顆電子依洪德定則分占兩個 π*₂ₚ 反鍵軌域，具 2 顆未成對電子 → 順磁性，能被磁鐵吸引。'
  },
  {
    id: 'O2+',
    formula: 'O₂⁺',
    nameZh: '雙氧陽離子',
    valenceElectrons: 11,
    ordering: 'no-mixing',
    bondEnthalpyKjPerMol: 625,
    bondLengthPm: 112.3,
    noteZh: '從 O₂ 的 π*₂ₚ 反鍵軌域移走 1 顆電子，鍵級由 2 升至 2.5，鍵變更短更強，剩 1 顆未成對電子（順磁性）。'
  },
  {
    id: 'O2-',
    formula: 'O₂⁻',
    nameZh: '超氧離子',
    valenceElectrons: 13,
    ordering: 'no-mixing',
    bondEnthalpyKjPerMol: 395,
    bondLengthPm: 128,
    noteZh: '多加 1 顆電子進入 π*₂ₚ 反鍵軌域，鍵級降至 1.5、鍵長拉長，仍有 1 顆未成對電子（順磁性）。'
  },
  {
    id: 'NO',
    formula: 'NO',
    nameZh: '一氧化氮（異核）',
    valenceElectrons: 11,
    ordering: 'no-mixing',
    isHeteronuclear: true,
    bondEnthalpyKjPerMol: 631,
    bondLengthPm: 115,
    noteZh: '氧電負度較高故原子軌域能階略低於氮；11 價電子給出鍵級 2.5（比路易斯雙鍵更符合 115 pm 實測鍵長）與 1 顆未成對電子。'
  },
  {
    id: 'F2',
    formula: 'F₂',
    nameZh: '氟氣',
    valenceElectrons: 14,
    ordering: 'no-mixing',
    bondEnthalpyKjPerMol: 155,
    bondLengthPm: 143,
    noteZh: '四顆反鍵電子填滿 π*₂ₚ，鍵級為 1（單鍵），所有電子成對呈逆磁性。'
  },
  {
    id: 'Ne2',
    formula: 'Ne₂',
    nameZh: '雙氖（不存在）',
    valenceElectrons: 16,
    ordering: 'no-mixing',
    bondEnthalpyKjPerMol: null,
    bondLengthPm: null,
    noteZh: '成鍵與反鍵軌域全滿（8 vs 8），鍵級為 0，無法形成共價分子。'
  }
]

/**
 * Convert photon wavelength (nm) to molar transition energy (kJ/mol).
 * E = N_A * h * c / lambda
 */
export function photonEnergyKjPerMolFromWavelengthNm(wavelengthNm: number): number {
  if (wavelengthNm <= 0) {
    throw new Error('Wavelength must be positive')
  }
  const wavelengthM = wavelengthNm * 1e-9
  const energyJPerPhoton = (CH09_PLANCK_J_S * CH09_SPEED_OF_LIGHT_M_S) / wavelengthM
  return (energyJPerPhoton * CH09_AVOGADRO_PER_MOL) / 1000
}

export const HOMO_LUMO_DYE_SERIES: HomoLumoDyeExample[] = [
  {
    id: 'n2',
    nameZh: '氮氣',
    nameEn: 'Nitrogen (N₂)',
    formula: 'N₂',
    conjugatedDoubleBonds: 0,
    absorptionNm: 170,
    spectrumRegionZh: '遠紫外光（UV）',
    perceivedColorZh: '無色透明',
    swatchHex: '#cbd5e1',
    noteZh: 'HOMO（σ₂ₚ）到 LUMO（π*₂ₚ）能隙極大（~704 kJ/mol），可見光能量不足以激發電子，因此完全無色。'
  },
  {
    id: 'butadiene',
    nameZh: '1,3-丁二烯',
    nameEn: '1,3-Butadiene',
    formula: 'C₄H₆',
    conjugatedDoubleBonds: 2,
    absorptionNm: 217,
    spectrumRegionZh: '紫外光（UV）',
    perceivedColorZh: '無色',
    swatchHex: '#e2e8f0',
    noteZh: '只有 2 組共軛雙鍵，離域 π 系統較短，吸收波長仍在紫外區（217 nm），肉眼看不見顏色。'
  },
  {
    id: 'hexatriene',
    nameZh: '1,3,5-己三烯',
    nameEn: '1,3,5-Hexatriene',
    formula: 'C₆H₈',
    conjugatedDoubleBonds: 3,
    absorptionNm: 258,
    spectrumRegionZh: '近紫外光（UV）',
    perceivedColorZh: '無色',
    swatchHex: '#f1f5f9',
    noteZh: '共軛鏈增為 3 組雙鍵，HOMO–LUMO 能隙縮小，吸收峰往長波長紅移至 258 nm，但尚未進入可見光。'
  },
  {
    id: 'beta-carotene',
    nameZh: 'β-胡蘿蔔素',
    nameEn: 'β-Carotene',
    formula: 'C₄₀H₅₆',
    conjugatedDoubleBonds: 11,
    absorptionNm: 450,
    spectrumRegionZh: '可見光（藍紫區）',
    perceivedColorZh: '鮮豔橘紅色',
    swatchHex: '#f97316',
    noteZh: '長達 11 組共軛雙鍵大幅壓低 HOMO–LUMO 能隙，吸收約 450 nm 的藍紫光，使胡蘿蔔呈現互補的橘色！'
  },
  {
    id: 'lycopene',
    nameZh: '茄紅素',
    nameEn: 'Lycopene',
    formula: 'C₄₀H₅₆',
    conjugatedDoubleBonds: 11,
    absorptionNm: 472,
    spectrumRegionZh: '可見光（青藍區）',
    perceivedColorZh: '深番茄紅',
    swatchHex: '#dc2626',
    noteZh: '相較 β-胡蘿蔔素全鏈呈平面延伸共軛，能隙更小、吸收波長移至 472 nm（藍綠光），呈現鮮紅色。'
  }
]
