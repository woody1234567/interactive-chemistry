/**
 * Chapter 12: Solids and Modern Materials
 * Pure TypeScript chemistry models, crystallography formulas, band-gap/LED
 * calculations, polymer property interpolation, and quantum-dot models.
 */

export const AVOGADRO = 6.02214076e23 // mol^-1
export const PLANCK_H = 6.62607015e-34 // J·s
export const SPEED_OF_LIGHT = 2.99792458e8 // m/s
export const EV_TO_JOULE = 1.602176634e-19 // J/eV
export const HC_EV_NM = (PLANCK_H * SPEED_OF_LIGHT * 1e9) / EV_TO_JOULE // ~1239.842 eV·nm

export type CubicLatticeType = 'sc' | 'bcc' | 'fcc'
export type IonicStructureType = 'cscl' | 'nacl' | 'zns'
export type Lattice2DType = 'square' | 'rectangular' | 'hexagonal' | 'rhombic' | 'oblique'

export interface UnitCellSites {
  corners: number
  edges: number
  faces: number
  interior: number
}

/**
 * Counts net atoms inside a single unit cell given counts of atoms
 * positioned on corners (1/8), edges (1/4), faces (1/2), and interior (1).
 */
export function countUnitCellAtoms(sites: UnitCellSites): number {
  return sites.corners / 8 + sites.edges / 4 + sites.faces / 2 + sites.interior
}

export function cubicAtomsPerCell(lattice: CubicLatticeType): number {
  if (lattice === 'sc') return 1
  if (lattice === 'bcc') return 2
  return 4
}

export function cubicCoordinationNumber(lattice: CubicLatticeType): number {
  if (lattice === 'sc') return 6
  if (lattice === 'bcc') return 8
  return 12
}

/**
 * Unit cell edge length a (pm) from atomic radius r (pm) for a cubic metal.
 */
export function cubicEdgeFromRadius(lattice: CubicLatticeType, radiusPm: number): number {
  if (radiusPm <= 0) return 0
  if (lattice === 'sc') return 2 * radiusPm
  if (lattice === 'bcc') return (4 * radiusPm) / Math.sqrt(3)
  return 2 * Math.SQRT2 * radiusPm
}

/**
 * Atomic radius r (pm) from unit cell edge length a (pm) for a cubic metal.
 */
export function cubicRadiusFromEdge(lattice: CubicLatticeType, edgePm: number): number {
  if (edgePm <= 0) return 0
  if (lattice === 'sc') return edgePm / 2
  if (lattice === 'bcc') return (edgePm * Math.sqrt(3)) / 4
  return edgePm / (2 * Math.SQRT2)
}

/**
 * Exact geometric packing efficiency (fraction 0..1) of a cubic metallic lattice.
 */
export function cubicPackingEfficiency(lattice: CubicLatticeType): number {
  const z = cubicAtomsPerCell(lattice)
  const r = 1
  const a = cubicEdgeFromRadius(lattice, r)
  const atomsVolume = z * (4 / 3) * Math.PI * r ** 3
  return atomsVolume / a ** 3
}

/**
 * Packing efficiency of a 2D square lattice with circles of radius a/2.
 */
export function square2DPackingEfficiency(): number {
  return Math.PI / 4
}

/**
 * Computes theoretical crystal density (g/cm^3) for a cubic solid.
 */
export function cubicCrystalDensity(params: {
  atomsOrFormulaUnitsPerCell: number
  molarMassGPerMol: number
  edgePm: number
}): number {
  const { atomsOrFormulaUnitsPerCell, molarMassGPerMol, edgePm } = params
  if (atomsOrFormulaUnitsPerCell <= 0 || molarMassGPerMol <= 0 || edgePm <= 0) return 0
  const edgeCm = edgePm * 1e-10
  const cellVolumeCm3 = edgeCm ** 3
  const cellMassG = (atomsOrFormulaUnitsPerCell * molarMassGPerMol) / AVOGADRO
  return cellMassG / cellVolumeCm3
}

export function metallicDensityFromRadius(params: {
  lattice: CubicLatticeType
  molarMassGPerMol: number
  radiusPm: number
}): { edgePm: number; densityGPerCm3: number; packingPct: number } {
  const edgePm = cubicEdgeFromRadius(params.lattice, params.radiusPm)
  const densityGPerCm3 = cubicCrystalDensity({
    atomsOrFormulaUnitsPerCell: cubicAtomsPerCell(params.lattice),
    molarMassGPerMol: params.molarMassGPerMol,
    edgePm
  })
  return {
    edgePm,
    densityGPerCm3,
    packingPct: cubicPackingEfficiency(params.lattice) * 100
  }
}

/**
 * Bragg's Law: n * lambda = 2 * d * sin(theta) -> solves for d (pm).
 */
export function braggInterplanarSpacingPm(params: {
  wavelengthPm: number
  thetaDeg: number
  order?: number
}): number {
  const n = params.order ?? 1
  const sinTheta = Math.sin((params.thetaDeg * Math.PI) / 180)
  if (params.wavelengthPm <= 0 || sinTheta <= 0 || n <= 0) return 0
  return (n * params.wavelengthPm) / (2 * sinTheta)
}

/**
 * Bragg's Law: solves for diffraction angle theta (degrees). Returns null if no diffraction possible.
 */
export function braggAngleDeg(params: {
  wavelengthPm: number
  dSpacingPm: number
  order?: number
}): number | null {
  const n = params.order ?? 1
  if (params.wavelengthPm <= 0 || params.dSpacingPm <= 0 || n <= 0) return null
  const ratio = (n * params.wavelengthPm) / (2 * params.dSpacingPm)
  if (ratio > 1) return null
  return (Math.asin(ratio) * 180) / Math.PI
}

/**
 * Classifies a 2D crystal lattice given vector lengths a, b and angle gamma (degrees).
 */
export function classify2DLattice(a: number, b: number, gammaDeg: number): Lattice2DType {
  const eqLengths = Math.abs(a - b) / Math.max(a, b, 1e-6) < 0.03
  const is90 = Math.abs(gammaDeg - 90) < 1.5
  const is120 = Math.abs(gammaDeg - 120) < 1.5 || Math.abs(gammaDeg - 60) < 1.5

  if (eqLengths && is90) return 'square'
  if (!eqLengths && is90) return 'rectangular'
  if (eqLengths && is120) return 'hexagonal'
  if (eqLengths) return 'rhombic'
  return 'oblique'
}

/* ===========================
 * Alloys & Gold Karat Models
 * =========================== */

export function goldCaratFromMassPercent(massPctAu: number): number {
  return (Math.max(0, Math.min(100, massPctAu)) * 24) / 100
}

export function goldMassPercentFromCarat(carat: number): number {
  return (Math.max(0, Math.min(24, carat)) / 24) * 100
}

export function goldAlloyFromMolPercent(auMolPct: number, otherMetal: 'Ag' | 'Cu'): {
  auMassPct: number
  carat: number
} {
  const M_AU = 196.97
  const mOther = otherMetal === 'Ag' ? 107.87 : 63.546
  const nAu = Math.max(0, Math.min(100, auMolPct))
  const nOther = 100 - nAu
  const massAu = nAu * M_AU
  const massTotal = massAu + nOther * mOther
  const auMassPct = massTotal > 0 ? (massAu / massTotal) * 100 : 0
  return {
    auMassPct,
    carat: goldCaratFromMassPercent(auMassPct)
  }
}

export function classifyGoldAlloyColor(auPct: number, agPct: number, cuPct: number): {
  labelZh: string
  labelEn: string
  hex: string
} {
  const total = auPct + agPct + cuPct
  if (total <= 0) {
    return { labelZh: '純金黃色', labelEn: 'Pure Gold', hex: '#eab308' }
  }
  const fAu = auPct / total
  const fAg = agPct / total
  const fCu = cuPct / total

  // Smooth RGB blend approximating Au (#f2c94c), Ag (#e5e7eb), Cu (#c25934)
  const r = Math.round(fAu * 242 + fAg * 228 + fCu * 194)
  const g = Math.round(fAu * 201 + fAg * 231 + fCu * 89)
  const b = Math.round(fAu * 76 + fAg * 235 + fCu * 52)
  const hex = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`

  if (fAg >= 0.65) {
    return { labelZh: '銀白色（白 K 金）', labelEn: 'White Gold', hex }
  }
  if (fCu >= 0.45) {
    return { labelZh: '紅銅色／玫瑰金', labelEn: 'Copper Red / Rose Gold', hex }
  }
  if (fCu >= 0.2 && fCu > fAg * 1.4) {
    return { labelZh: '玫瑰金色', labelEn: 'Rose Gold', hex }
  }
  if (fAg >= 0.2 && fAg > fCu * 1.5) {
    return { labelZh: '淡綠黃色（青金）', labelEn: 'Greenish Yellow Gold', hex }
  }
  return { labelZh: '經典金黃色', labelEn: 'Classic Yellow Gold', hex }
}

/* ===========================
 * Ionic Crystal Models
 * =========================== */

export function ionicRadiusRatio(rCationPm: number, rAnionPm: number): number {
  if (rCationPm <= 0 || rAnionPm <= 0) return 0
  return rCationPm / rAnionPm
}

/**
 * Predicts 1:1 ionic crystal structure from geometric radius ratio r+/r-.
 * Note: Ideal geometric cutoffs are 0.732 (CsCl, CN 8), 0.414 (NaCl, CN 6), 0.225 (ZnS, CN 4).
 */
export function predictIonic1to1Structure(rCationPm: number, rAnionPm: number): {
  ratio: number
  structure: IonicStructureType
  cn: number
  geometryZh: string
} {
  const ratio = ionicRadiusRatio(rCationPm, rAnionPm)
  if (ratio >= 0.732) {
    return { ratio, structure: 'cscl', cn: 8, geometryZh: '立方體配位（CN = 8）' }
  }
  if (ratio >= 0.414) {
    return { ratio, structure: 'nacl', cn: 6, geometryZh: '八面體配位（CN = 6）' }
  }
  return { ratio, structure: 'zns', cn: 4, geometryZh: '正四面體配位（CN = 4）' }
}

/**
 * Equation [12.1]: (cations per formula unit) / (anions per formula unit) = (anion CN) / (cation CN)
 */
export function anionCoordinationNumber(params: {
  cationsPerFormulaUnit: number
  anionsPerFormulaUnit: number
  cationCN: number
}): number {
  if (params.anionsPerFormulaUnit <= 0) return 0
  return (params.cationsPerFormulaUnit * params.cationCN) / params.anionsPerFormulaUnit
}

/**
 * Estimates cubic unit cell edge length a (pm) from ionic radii for 1:1 ionic structures.
 */
export function ionicCubicEdgePm(params: {
  structure: IonicStructureType
  rCationPm: number
  rAnionPm: number
}): number {
  const sum = params.rCationPm + params.rAnionPm
  if (sum <= 0) return 0
  if (params.structure === 'nacl') return 2 * sum
  if (params.structure === 'cscl') return (2 * sum) / Math.sqrt(3)
  return (4 * sum) / Math.sqrt(3)
}

export function ionicFormulaUnitsPerCell(structure: IonicStructureType): number {
  if (structure === 'cscl') return 1
  return 4
}

export function estimateIonicDensity(params: {
  structure: IonicStructureType
  rCationPm: number
  rAnionPm: number
  formulaMolarMassGPerMol: number
}): { edgePm: number; volumeCm3: number; densityGPerCm3: number; z: number } {
  const edgePm = ionicCubicEdgePm({
    structure: params.structure,
    rCationPm: params.rCationPm,
    rAnionPm: params.rAnionPm
  })
  const z = ionicFormulaUnitsPerCell(params.structure)
  const volumeCm3 = (edgePm * 1e-10) ** 3
  const densityGPerCm3 = cubicCrystalDensity({
    atomsOrFormulaUnitsPerCell: z,
    molarMassGPerMol: params.formulaMolarMassGPerMol,
    edgePm
  })
  return { edgePm, volumeCm3, densityGPerCm3, z }
}

/* ===========================
 * Semiconductors, Doping & LEDs
 * =========================== */

export function bandGapToWavelengthNm(bandGapEv: number): number {
  if (bandGapEv <= 0) return Infinity
  return HC_EV_NM / bandGapEv
}

export function wavelengthNmToBandGapEv(wavelengthNm: number): number {
  if (wavelengthNm <= 0) return 0
  return HC_EV_NM / wavelengthNm
}

export function classifyElectricalMaterial(bandGapEv: number): 'metal' | 'semiconductor' | 'insulator' {
  if (bandGapEv <= 0.01) return 'metal'
  if (bandGapEv <= 3.5) return 'semiconductor'
  return 'insulator'
}

export function classifyDopingType(hostValence: number, dopantValence: number): 'n-type' | 'p-type' | 'intrinsic' {
  if (dopantValence > hostValence) return 'n-type'
  if (dopantValence < hostValence) return 'p-type'
  return 'intrinsic'
}

/**
 * Linear interpolation of solid-solution semiconductor band gap:
 * A_x B_(1-x) -> x * egA + (1 - x) * egB
 */
export function solidSolutionBandGapEv(x: number, egA: number, egB: number): number {
  const clamped = Math.max(0, Math.min(1, x))
  return clamped * egA + (1 - clamped) * egB
}

export function wavelengthToSpectrumInfo(wavelengthNm: number): {
  regionZh: string
  regionEn: string
  colorHex: string
  colorLabelZh: string
} {
  if (wavelengthNm < 380) {
    return { regionZh: '紫外光區', regionEn: 'Ultraviolet (UV)', colorHex: '#8b5cf6', colorLabelZh: '紫外光（不可見）' }
  }
  if (wavelengthNm < 450) {
    return { regionZh: '可見光區', regionEn: 'Visible', colorHex: '#6366f1', colorLabelZh: '紫藍光' }
  }
  if (wavelengthNm < 495) {
    return { regionZh: '可見光區', regionEn: 'Visible', colorHex: '#2563eb', colorLabelZh: '藍光' }
  }
  if (wavelengthNm < 520) {
    return { regionZh: '可見光區', regionEn: 'Visible', colorHex: '#06b6d4', colorLabelZh: '青綠光' }
  }
  if (wavelengthNm < 565) {
    return { regionZh: '可見光區', regionEn: 'Visible', colorHex: '#22c55e', colorLabelZh: '綠光' }
  }
  if (wavelengthNm < 590) {
    return { regionZh: '可見光區', regionEn: 'Visible', colorHex: '#eab308', colorLabelZh: '黃光' }
  }
  if (wavelengthNm < 625) {
    return { regionZh: '可見光區', regionEn: 'Visible', colorHex: '#f97316', colorLabelZh: '橙光' }
  }
  if (wavelengthNm <= 750) {
    return { regionZh: '可見光區', regionEn: 'Visible', colorHex: '#ef4444', colorLabelZh: '紅光' }
  }
  return { regionZh: '紅外光區', regionEn: 'Infrared (IR)', colorHex: '#9f1239', colorLabelZh: '紅外光（不可見）' }
}

/* ===========================
 * Polymers & Nanomaterials
 * =========================== */

export interface PolyetheneCrystallinityPoint {
  crystallinityPct: number
  meltingPointC: number
  densityGPerCm3: number
  stiffnessPa: number
  yieldStressMpa: number
}

export const POLYETHENE_CRYSTALLINITY_DATA: PolyetheneCrystallinityPoint[] = [
  { crystallinityPct: 55, meltingPointC: 109, densityGPerCm3: 0.92, stiffnessPa: 170, yieldStressMpa: 11.72 },
  { crystallinityPct: 62, meltingPointC: 116, densityGPerCm3: 0.93, stiffnessPa: 325, yieldStressMpa: 17.24 },
  { crystallinityPct: 70, meltingPointC: 125, densityGPerCm3: 0.94, stiffnessPa: 520, yieldStressMpa: 22.75 },
  { crystallinityPct: 77, meltingPointC: 130, densityGPerCm3: 0.95, stiffnessPa: 820, yieldStressMpa: 28.96 },
  { crystallinityPct: 85, meltingPointC: 133, densityGPerCm3: 0.96, stiffnessPa: 1140, yieldStressMpa: 35.16 }
]

export function interpolatePolyetheneProperties(crystallinityPct: number): PolyetheneCrystallinityPoint {
  const data = POLYETHENE_CRYSTALLINITY_DATA
  const clamped = Math.max(data[0].crystallinityPct, Math.min(data[data.length - 1].crystallinityPct, crystallinityPct))
  for (let i = 0; i < data.length - 1; i++) {
    const p0 = data[i]
    const p1 = data[i + 1]
    if (clamped >= p0.crystallinityPct && clamped <= p1.crystallinityPct) {
      const t = (clamped - p0.crystallinityPct) / (p1.crystallinityPct - p0.crystallinityPct)
      return {
        crystallinityPct: clamped,
        meltingPointC: p0.meltingPointC + t * (p1.meltingPointC - p0.meltingPointC),
        densityGPerCm3: p0.densityGPerCm3 + t * (p1.densityGPerCm3 - p0.densityGPerCm3),
        stiffnessPa: p0.stiffnessPa + t * (p1.stiffnessPa - p0.stiffnessPa),
        yieldStressMpa: p0.yieldStressMpa + t * (p1.yieldStressMpa - p0.yieldStressMpa)
      }
    }
  }
  return data[data.length - 1]
}

/**
 * Quantum-confinement model for CdSe quantum dots (2 nm -> 2.70 eV, 7 nm -> 2.00 eV, bulk -> ~1.72 eV).
 */
export function cdSeQuantumDotBandGapEv(diameterNm: number): number {
  const d = Math.max(1.5, Math.min(12, diameterNm))
  return 1.72 + 1.96 / d
}

/**
 * Estimates number of atoms in a spherical nanoparticle of given diameter (nm),
 * unit cell edge length (pm), and atoms per unit cell.
 */
export function atomsInNanosphere(params: {
  diameterNm: number
  edgePm: number
  atomsPerCell: number
}): number {
  if (params.diameterNm <= 0 || params.edgePm <= 0 || params.atomsPerCell <= 0) return 0
  const radiusPm = (params.diameterNm * 1000) / 2
  const sphereVolumePm3 = (4 / 3) * Math.PI * radiusPm ** 3
  const cellVolumePm3 = params.edgePm ** 3
  return (sphereVolumePm3 / cellVolumePm3) * params.atomsPerCell
}

/**
 * Transition metal melting points (K) across Groups 3 to 12 for Periods 4, 5, 6.
 */
export interface MetalMeltingPoint {
  group: number
  p4Symbol: string
  p4K: number
  p5Symbol: string
  p5K: number
  p6Symbol: string
  p6K: number
}

export const TRANSITION_METAL_MELTING_POINTS: MetalMeltingPoint[] = [
  { group: 1, p4Symbol: 'K', p4K: 337, p5Symbol: 'Rb', p5K: 312, p6Symbol: 'Cs', p6K: 302 },
  { group: 2, p4Symbol: 'Ca', p4K: 1115, p5Symbol: 'Sr', p5K: 1050, p6Symbol: 'Ba', p6K: 1000 },
  { group: 3, p4Symbol: 'Sc', p4K: 1814, p5Symbol: 'Y', p5K: 1799, p6Symbol: 'La', p6K: 1193 },
  { group: 4, p4Symbol: 'Ti', p4K: 1941, p5Symbol: 'Zr', p5K: 2128, p6Symbol: 'Hf', p6K: 2506 },
  { group: 5, p4Symbol: 'V', p4K: 2183, p5Symbol: 'Nb', p5K: 2750, p6Symbol: 'Ta', p6K: 3290 },
  { group: 6, p4Symbol: 'Cr', p4K: 2180, p5Symbol: 'Mo', p5K: 2896, p6Symbol: 'W', p6K: 3695 },
  { group: 7, p4Symbol: 'Mn', p4K: 1519, p5Symbol: 'Tc', p5K: 2430, p6Symbol: 'Re', p6K: 3459 },
  { group: 8, p4Symbol: 'Fe', p4K: 1811, p5Symbol: 'Ru', p5K: 2607, p6Symbol: 'Os', p6K: 3306 },
  { group: 9, p4Symbol: 'Co', p4K: 1768, p5Symbol: 'Rh', p5K: 2237, p6Symbol: 'Ir', p6K: 2719 },
  { group: 10, p4Symbol: 'Ni', p4K: 1728, p5Symbol: 'Pd', p5K: 1828, p6Symbol: 'Pt', p6K: 2041 },
  { group: 11, p4Symbol: 'Cu', p4K: 1358, p5Symbol: 'Ag', p5K: 1235, p6Symbol: 'Au', p6K: 1337 },
  { group: 12, p4Symbol: 'Zn', p4K: 693, p5Symbol: 'Cd', p5K: 594, p6Symbol: 'Hg', p6K: 234 }
]
