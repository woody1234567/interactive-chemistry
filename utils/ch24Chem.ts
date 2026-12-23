// Pure TypeScript chemistry logic, data tables, and SVG helpers for Chapter 24.
// Relative imports only (safe for Vitest and nuxt.config.ts).

export type CarbonHybridization = 'sp3' | 'sp2' | 'sp'

export interface CarbonGeometrySpec {
  id: CarbonHybridization
  label: string
  geometryZh: string
  geometryEn: string
  angleDeg: number
  singleBonds: number
  doubleBonds: number
  tripleBonds: number
  exampleName: string
  exampleFormula: string
  noteZh: string
}

export const CARBON_GEOMETRIES: CarbonGeometrySpec[] = [
  {
    id: 'sp3',
    label: 'sp³ 混成',
    geometryZh: '正四面體',
    geometryEn: 'Tetrahedral',
    angleDeg: 109.5,
    singleBonds: 4,
    doubleBonds: 0,
    tripleBonds: 0,
    exampleName: '甲烷 (Methane)',
    exampleFormula: 'CH₄',
    noteZh: '4 個單鍵 σ 鍵指向四面體頂點，鍵結角約 109.5°，常見於烷類碳骨架。'
  },
  {
    id: 'sp2',
    label: 'sp² 混成',
    geometryZh: '平面三角形',
    geometryEn: 'Trigonal Planar',
    angleDeg: 120,
    singleBonds: 2,
    doubleBonds: 1,
    tripleBonds: 0,
    exampleName: '甲醛 (Methanal)',
    exampleFormula: 'CH₂O',
    noteZh: '2 個單鍵 + 1 個雙鍵（1 σ + 1 π），三鍵位於同一平面，常見於烯類與羰基碳。'
  },
  {
    id: 'sp',
    label: 'sp 混成',
    geometryZh: '直線形',
    geometryEn: 'Linear',
    angleDeg: 180,
    singleBonds: 1,
    doubleBonds: 0,
    tripleBonds: 1,
    exampleName: '乙腈 (Acetonitrile)',
    exampleFormula: 'CH₃CN',
    noteZh: '1 個單鍵 + 1 個參鍵（1 σ + 2 π），鍵結呈 180° 直線，常見於炔類與腈類。'
  }
]

export interface BondPolarityInfo {
  bond: string
  enDiff: number
  bondEnthalpyKj: number
  isPolar: boolean
  reactivityZh: string
}

export const ORGANIC_BOND_DATA: BondPolarityInfo[] = [
  {
    bond: 'C–C',
    enDiff: 0.0,
    bondEnthalpyKj: 348,
    isPolar: false,
    reactivityZh: '非極性且鍵能高，構成穩定碳骨架，室溫下不易反應。'
  },
  {
    bond: 'C–H',
    enDiff: 0.4,
    bondEnthalpyKj: 413,
    isPolar: false,
    reactivityZh: '電負度差小且鍵強，位於分子表面，通常不具高度反應性。'
  },
  {
    bond: 'C–O',
    enDiff: 1.0,
    bondEnthalpyKj: 358,
    isPolar: true,
    reactivityZh: '明顯極性鍵，碳端帶微正電（δ⁺），常成為化學反應中心。'
  },
  {
    bond: 'O–H',
    enDiff: 1.4,
    bondEnthalpyKj: 463,
    isPolar: true,
    reactivityZh: '強極性鍵且可形成氫鍵，顯著提升沸點與水溶性。'
  },
  {
    bond: 'C=O',
    enDiff: 1.0,
    bondEnthalpyKj: 799,
    isPolar: true,
    reactivityZh: '高電子密度 π 鍵且極性強，是羰基化合物的核心反應位點。'
  }
]

export interface AlkaneEntry {
  carbons: number
  formula: string
  condensed: string
  nameEn: string
  nameZh: string
  bpC: number
  stateAt25C: '氣體' | '液體' | '固體'
}

export const STRAIGHT_CHAIN_ALKANES: AlkaneEntry[] = [
  { carbons: 1, formula: 'CH₄', condensed: 'CH₄', nameEn: 'Methane', nameZh: '甲烷', bpC: -161, stateAt25C: '氣體' },
  { carbons: 2, formula: 'C₂H₆', condensed: 'CH₃CH₃', nameEn: 'Ethane', nameZh: '乙烷', bpC: -89, stateAt25C: '氣體' },
  { carbons: 3, formula: 'C₃H₈', condensed: 'CH₃CH₂CH₃', nameEn: 'Propane', nameZh: '丙烷', bpC: -44, stateAt25C: '氣體' },
  { carbons: 4, formula: 'C₄H₁₀', condensed: 'CH₃(CH₂)₂CH₃', nameEn: 'Butane', nameZh: '丁烷', bpC: -0.5, stateAt25C: '氣體' },
  { carbons: 5, formula: 'C₅H₁₂', condensed: 'CH₃(CH₂)₃CH₃', nameEn: 'Pentane', nameZh: '戊烷', bpC: 36, stateAt25C: '液體' },
  { carbons: 6, formula: 'C₆H₁₄', condensed: 'CH₃(CH₂)₄CH₃', nameEn: 'Hexane', nameZh: '己烷', bpC: 68, stateAt25C: '液體' },
  { carbons: 7, formula: 'C₇H₁₆', condensed: 'CH₃(CH₂)₅CH₃', nameEn: 'Heptane', nameZh: '庚烷', bpC: 98, stateAt25C: '液體' },
  { carbons: 8, formula: 'C₈H₁₈', condensed: 'CH₃(CH₂)₆CH₃', nameEn: 'Octane', nameZh: '辛烷', bpC: 125, stateAt25C: '液體' },
  { carbons: 9, formula: 'C₉H₂₀', condensed: 'CH₃(CH₂)₇CH₃', nameEn: 'Nonane', nameZh: '壬烷', bpC: 151, stateAt25C: '液體' },
  { carbons: 10, formula: 'C₁₀H₂₂', condensed: 'CH₃(CH₂)₈CH₃', nameEn: 'Decane', nameZh: '癸烷', bpC: 174, stateAt25C: '液體' }
]

export interface AlkaneIsomer {
  id: string
  formula: 'C₄H₁₀' | 'C₅H₁₂'
  iupac: string
  common: string
  condensed: string
  mpC: number
  bpC: number
  branches: number
}

export const ALKANE_ISOMERS: AlkaneIsomer[] = [
  { id: 'n-butane', formula: 'C₄H₁₀', iupac: 'Butane', common: 'n-butane', condensed: 'CH₃CH₂CH₂CH₃', mpC: -138, bpC: -0.5, branches: 0 },
  { id: 'isobutane', formula: 'C₄H₁₀', iupac: '2-Methylpropane', common: 'isobutane', condensed: 'CH₃CH(CH₃)CH₃', mpC: -159, bpC: -12, branches: 1 },
  { id: 'n-pentane', formula: 'C₅H₁₂', iupac: 'Pentane', common: 'n-pentane', condensed: 'CH₃CH₂CH₂CH₂CH₃', mpC: -130, bpC: 36, branches: 0 },
  { id: 'isopentane', formula: 'C₅H₁₂', iupac: '2-Methylbutane', common: 'isopentane', condensed: 'CH₃CH(CH₃)CH₂CH₃', mpC: -160, bpC: 28, branches: 1 },
  { id: 'neopentane', formula: 'C₅H₁₂', iupac: '2,2-Dimethylpropane', common: 'neopentane', condensed: 'C(CH₃)₄', mpC: -16, bpC: 9, branches: 2 }
]

export function alkaneHydrogenCount(carbons: number, rings = 0): number {
  const n = Math.max(1, Math.floor(carbons))
  const r = Math.max(0, Math.floor(rings))
  return Math.max(0, 2 * n + 2 - 2 * r)
}

export function calculateOctaneNumber(isooctanePercent: number): number {
  const clamped = Math.max(0, Math.min(100, isooctanePercent))
  return Math.round(clamped * 10) / 10
}

export function combustionHeatPerCH2(molarCombustionKj: number, ch2Count: number): number {
  return molarCombustionKj / ch2Count
}

/**
 * Energy barrier (kJ/mol) when twisting a C=C double bond by angle (degrees).
 * Peaks near 250 kJ/mol at 90 degrees when p-orbital overlap is destroyed.
 */
export function piBondRotationBarrierKj(angleDeg: number): number {
  const rad = (angleDeg * Math.PI) / 180
  const s = Math.sin(rad)
  return 250 * s * s
}

/**
 * Resonance stabilization energy of benzene from hydrogenation enthalpies.
 * Hypothetical cyclohexatriene = 3 * avgPerBond, resonance = |expected - actual|.
 */
export const AROMATIC_HYDROGENATION = {
  cyclohexeneKj: -120,
  cyclohexadieneKj: -232,
  avgDoubleBondKj: -118,
  hypotheticalTrieneKj: -354,
  benzeneActualKj: -208,
  resonanceEnergyKj: 146
}

export function computeResonanceEnergy(hypotheticalKj: number, actualKj: number): number {
  return Math.abs(hypotheticalKj - actualKj)
}

export interface OxidationLadderStep {
  level: number
  nameZh: string
  nameEn: string
  formula: string
  coBonds: number
  carbonOxidationState: number
  familyZh: string
}

export const CARBON_OXIDATION_LADDER: OxidationLadderStep[] = [
  { level: 0, nameZh: '甲烷', nameEn: 'Methane', formula: 'CH₄', coBonds: 0, carbonOxidationState: -4, familyZh: '烷類' },
  { level: 1, nameZh: '甲醇', nameEn: 'Methanol', formula: 'CH₃OH', coBonds: 1, carbonOxidationState: -2, familyZh: '醇類' },
  { level: 2, nameZh: '甲醛', nameEn: 'Methanal (Formaldehyde)', formula: 'HCHO', coBonds: 2, carbonOxidationState: 0, familyZh: '醛類' },
  { level: 3, nameZh: '甲酸（蟻酸）', nameEn: 'Methanoic Acid (Formic Acid)', formula: 'HCOOH', coBonds: 3, carbonOxidationState: 2, familyZh: '羧酸' },
  { level: 4, nameZh: '二氧化碳', nameEn: 'Carbon Dioxide', formula: 'CO₂', coBonds: 4, carbonOxidationState: 4, familyZh: '完全氧化產物' }
]

export interface FunctionalGroupEntry {
  id: string
  category: 'hydrocarbon' | 'oxygen-single' | 'carbonyl' | 'nitrogen' | 'halogen'
  nameZh: string
  nameEn: string
  suffix: string
  pattern: string
  exampleZh: string
  exampleEn: string
  hBondDonor: boolean
  hBondAcceptor: boolean
  boilingNoteZh: string
}

export const FUNCTIONAL_GROUPS: FunctionalGroupEntry[] = [
  { id: 'alkene', category: 'hydrocarbon', nameZh: '烯類', nameEn: 'Alkene', suffix: '-ene', pattern: 'C=C', exampleZh: '乙烯', exampleEn: 'Ethene (CH₂=CH₂)', hBondDonor: false, hBondAcceptor: false, boilingNoteZh: '非極性，僅具分散力，沸點低且易發生加成反應。' },
  { id: 'alkyne', category: 'hydrocarbon', nameZh: '炔類', nameEn: 'Alkyne', suffix: '-yne', pattern: 'C≡C', exampleZh: '乙炔', exampleEn: 'Ethyne (HC≡CH)', hBondDonor: false, hBondAcceptor: false, boilingNoteZh: '線性高電子密度參鍵，反應活性極高。' },
  { id: 'alcohol', category: 'oxygen-single', nameZh: '醇類', nameEn: 'Alcohol', suffix: '-ol', pattern: 'R–OH', exampleZh: '甲醇／乙醇', exampleEn: 'Methanol (CH₃OH)', hBondDonor: true, hBondAcceptor: true, boilingNoteZh: '具 O–H 極性鍵，可形成分子間氫鍵，沸點遠高於同碳數烷類。' },
  { id: 'ether', category: 'oxygen-single', nameZh: '醚類', nameEn: 'Ether', suffix: 'ether', pattern: 'R–O–R′', exampleZh: '二甲醚／乙醚', exampleEn: 'Dimethyl ether (CH₃OCH₃)', hBondDonor: false, hBondAcceptor: true, boilingNoteZh: '缺乏 O–H 鍵，本身無法形成氫鍵，沸點低於同分子式醇類。' },
  { id: 'haloalkane', category: 'halogen', nameZh: '鹵烷', nameEn: 'Haloalkane', suffix: '-ide', pattern: 'R–X', exampleZh: '氯甲烷', exampleEn: 'Chloromethane (CH₃Cl)', hBondDonor: false, hBondAcceptor: false, boilingNoteZh: '極性 C–X 鍵，沸點高於對應烷類但仍難溶於水。' },
  { id: 'amine', category: 'nitrogen', nameZh: '胺類', nameEn: 'Amine', suffix: '-amine', pattern: 'R–NH₂ / R₂NH / R₃N', exampleZh: '乙胺', exampleEn: 'Ethylamine (CH₃CH₂NH₂)', hBondDonor: true, hBondAcceptor: true, boilingNoteZh: '最重要的有機弱鹼；一級與二級胺可形成氫鍵。' },
  { id: 'aldehyde', category: 'carbonyl', nameZh: '醛類', nameEn: 'Aldehyde', suffix: '-al', pattern: 'R–CHO', exampleZh: '乙醛', exampleEn: 'Ethanal (CH₃CHO)', hBondDonor: false, hBondAcceptor: true, boilingNoteZh: '羰基位於碳鏈末端，具偶極–偶極力，易氧化成羧酸。' },
  { id: 'ketone', category: 'carbonyl', nameZh: '酮類', nameEn: 'Ketone', suffix: '-one', pattern: 'R–CO–R′', exampleZh: '丙酮', exampleEn: 'Propanone (CH₃COCH₃)', hBondDonor: false, hBondAcceptor: true, boilingNoteZh: '羰基位於碳鏈內部，穩定性高於醛類，常作優良溶劑。' },
  { id: 'carboxylic-acid', category: 'carbonyl', nameZh: '羧酸', nameEn: 'Carboxylic Acid', suffix: '-oic acid', pattern: 'R–COOH', exampleZh: '乙酸（醋酸）', exampleEn: 'Ethanoic acid (CH₃COOH)', hBondDonor: true, hBondAcceptor: true, boilingNoteZh: '最重要的有機弱酸，可形成雙分子氫鍵二聚體，沸點極高。' },
  { id: 'ester', category: 'carbonyl', nameZh: '酯類', nameEn: 'Ester', suffix: '-oate', pattern: 'R–COO–R′', exampleZh: '乙酸甲酯', exampleEn: 'Methyl ethanoate (CH₃COOCH₃)', hBondDonor: false, hBondAcceptor: true, boilingNoteZh: '常見於水果香氣與油脂，遇酸或鹼可水解（皂化）。' },
  { id: 'amide', category: 'carbonyl', nameZh: '醯胺', nameEn: 'Amide', suffix: '-amide', pattern: 'R–CONR′R″', exampleZh: '乙醯胺', exampleEn: 'Ethanamide (CH₃CONH₂)', hBondDonor: true, hBondAcceptor: true, boilingNoteZh: '構成蛋白質骨架的關鍵胜肽鍵，可形成穩定氫鍵網路。' }
]

/**
 * Checks whether a tetrahedral carbon attached to four substituent labels is chiral.
 */
export function isChiralCenter(groups: [string, string, string, string]): boolean {
  const normalized = groups.map((g) => g.trim())
  return new Set(normalized).size === 4
}

export interface AminoAcidEntry {
  nameEn: string
  nameZh: string
  code3: string
  code1: string
  category: 'nonpolar' | 'polar' | 'aromatic' | 'basic' | 'acidic'
  essential: boolean
  chargeAtPh7: -1 | 0 | 1
}

export const AMINO_ACIDS_20: AminoAcidEntry[] = [
  { nameEn: 'Glycine', nameZh: '甘胺酸', code3: 'Gly', code1: 'G', category: 'nonpolar', essential: false, chargeAtPh7: 0 },
  { nameEn: 'Alanine', nameZh: '丙胺酸', code3: 'Ala', code1: 'A', category: 'nonpolar', essential: false, chargeAtPh7: 0 },
  { nameEn: 'Valine', nameZh: '纈胺酸', code3: 'Val', code1: 'V', category: 'nonpolar', essential: true, chargeAtPh7: 0 },
  { nameEn: 'Leucine', nameZh: '白胺酸', code3: 'Leu', code1: 'L', category: 'nonpolar', essential: true, chargeAtPh7: 0 },
  { nameEn: 'Isoleucine', nameZh: '異白胺酸', code3: 'Ile', code1: 'I', category: 'nonpolar', essential: true, chargeAtPh7: 0 },
  { nameEn: 'Methionine', nameZh: '甲硫胺酸', code3: 'Met', code1: 'M', category: 'nonpolar', essential: true, chargeAtPh7: 0 },
  { nameEn: 'Proline', nameZh: '脯胺酸', code3: 'Pro', code1: 'P', category: 'nonpolar', essential: false, chargeAtPh7: 0 },
  { nameEn: 'Serine', nameZh: '絲胺酸', code3: 'Ser', code1: 'S', category: 'polar', essential: false, chargeAtPh7: 0 },
  { nameEn: 'Threonine', nameZh: '蘇胺酸', code3: 'Thr', code1: 'T', category: 'polar', essential: true, chargeAtPh7: 0 },
  { nameEn: 'Cysteine', nameZh: '半胱胺酸', code3: 'Cys', code1: 'C', category: 'polar', essential: false, chargeAtPh7: 0 },
  { nameEn: 'Tyrosine', nameZh: '酪胺酸', code3: 'Tyr', code1: 'Y', category: 'polar', essential: false, chargeAtPh7: 0 },
  { nameEn: 'Asparagine', nameZh: '天門冬醯胺', code3: 'Asn', code1: 'N', category: 'polar', essential: false, chargeAtPh7: 0 },
  { nameEn: 'Glutamine', nameZh: '麩醯胺酸', code3: 'Gln', code1: 'Q', category: 'polar', essential: false, chargeAtPh7: 0 },
  { nameEn: 'Phenylalanine', nameZh: '苯丙胺酸', code3: 'Phe', code1: 'F', category: 'aromatic', essential: true, chargeAtPh7: 0 },
  { nameEn: 'Tryptophan', nameZh: '色胺酸', code3: 'Trp', code1: 'W', category: 'aromatic', essential: true, chargeAtPh7: 0 },
  { nameEn: 'Histidine', nameZh: '組胺酸', code3: 'His', code1: 'H', category: 'basic', essential: true, chargeAtPh7: 1 },
  { nameEn: 'Lysine', nameZh: '離胺酸', code3: 'Lys', code1: 'K', category: 'basic', essential: true, chargeAtPh7: 1 },
  { nameEn: 'Arginine', nameZh: '精胺酸', code3: 'Arg', code1: 'R', category: 'basic', essential: false, chargeAtPh7: 1 },
  { nameEn: 'Aspartic acid', nameZh: '天門冬胺酸', code3: 'Asp', code1: 'D', category: 'acidic', essential: false, chargeAtPh7: -1 },
  { nameEn: 'Glutamic acid', nameZh: '麩胺酸', code3: 'Glu', code1: 'E', category: 'acidic', essential: false, chargeAtPh7: -1 }
]

/**
 * Diprotic amino acid speciation fractions (alpha_+1, alpha_0, alpha_-1) and net charge at given pH.
 */
export function diproticAminoAcidSpeciation(pH: number, pKa1: number, pKa2: number) {
  const h = Math.pow(10, -pH)
  const k1 = Math.pow(10, -pKa1)
  const k2 = Math.pow(10, -pKa2)
  const denom = h * h + h * k1 + k1 * k2
  const fPos = (h * h) / denom
  const fZwitter = (h * k1) / denom
  const fNeg = (k1 * k2) / denom
  return {
    fPos,
    fZwitter,
    fNeg,
    avgCharge: fPos - fNeg
  }
}

/**
 * Triprotic acidic amino acid (e.g., Glutamic acid: pKa1=2.10, pKa2=4.07, pKa3=9.47).
 */
export function triproticAcidicAminoAcidSpeciation(pH: number, pKa1: number, pKa2: number, pKa3: number) {
  const h = Math.pow(10, -pH)
  const k1 = Math.pow(10, -pKa1)
  const k2 = Math.pow(10, -pKa2)
  const k3 = Math.pow(10, -pKa3)
  const t0 = h * h * h
  const t1 = h * h * k1
  const t2 = h * k1 * k2
  const t3 = k1 * k2 * k3
  const denom = t0 + t1 + t2 + t3
  const fPlus1 = t0 / denom
  const fZero = t1 / denom
  const fMinus1 = t2 / denom
  const fMinus2 = t3 / denom
  return {
    fPlus1,
    fZero,
    fMinus1,
    fMinus2,
    avgCharge: fPlus1 - fMinus1 - 2 * fMinus2
  }
}

/**
 * Henderson-Hasselbalch ratio [HA]/[A-] = 10^(pKa - pH).
 */
export function acidToBaseRatio(pKa: number, pH: number): number {
  return Math.pow(10, pKa - pH)
}

/**
 * Standard free energy change for condensation: 2 Glucose(s) -> Maltose(s) + H2O(l)
 */
export function maltoseCondensationDeltaG(
  dGfMaltose = -1334.42,
  dGfWaterLiquid = -237.13,
  dGfGlucose = -910.56
): number {
  return dGfMaltose + dGfWaterLiquid - 2 * dGfGlucose
}

export type DnaBase = 'A' | 'T' | 'G' | 'C'

const DNA_COMPLEMENT: Record<DnaBase, DnaBase> = {
  A: 'T',
  T: 'A',
  G: 'C',
  C: 'G'
}

export function sanitizeDnaSequence(raw: string): DnaBase[] {
  return raw
    .toUpperCase()
    .replace(/[^ATGC]/g, '')
    .split('') as DnaBase[]
}

export interface DnaAnalysis {
  strand5to3: string
  complement3to5: string
  length: number
  counts: Record<DnaBase, number>
  totalCountsDuplex: Record<DnaBase, number>
  hBonds: number
  gcPercent: number
  naCounterions: number
  atRatioDuplex: number | null
  cgRatioDuplex: number | null
}

/**
 * Analyzes a DNA duplex formed from a given 5'->3' strand.
 * Assuming each 5'-end phosphate bears a -1 charge, total Na+ counterions = 2 * basePairs.
 */
export function analyzeDnaDuplex(rawSequence: string): DnaAnalysis {
  const bases = sanitizeDnaSequence(rawSequence)
  const counts: Record<DnaBase, number> = { A: 0, T: 0, G: 0, C: 0 }
  let hBonds = 0
  const comp: DnaBase[] = []

  for (const b of bases) {
    counts[b] += 1
    comp.push(DNA_COMPLEMENT[b])
    hBonds += b === 'G' || b === 'C' ? 3 : 2
  }

  const totalA = counts.A + counts.T
  const totalT = counts.A + counts.T
  const totalG = counts.G + counts.C
  const totalC = counts.G + counts.C
  const len = bases.length
  const gcPercent = len === 0 ? 0 : ((counts.G + counts.C) / len) * 100

  return {
    strand5to3: bases.join(''),
    complement3to5: comp.join(''),
    length: len,
    counts,
    totalCountsDuplex: { A: totalA, T: totalT, G: totalG, C: totalC },
    hBonds,
    gcPercent,
    naCounterions: 2 * len,
    atRatioDuplex: totalT > 0 ? totalA / totalT : null,
    cgRatioDuplex: totalG > 0 ? totalC / totalG : null
  }
}

export interface FattyAcidProfile {
  id: string
  nameZh: string
  nameEn: string
  notation: string
  doubleBonds: number
  config: 'saturated' | 'cis' | 'trans' | 'poly-cis'
  omegaLabel: string
  typicalMpC: number
  stateAt25C: '固體' | '液體'
  noteZh: string
}

export const FATTY_ACID_PROFILES: FattyAcidProfile[] = [
  {
    id: 'stearic',
    nameZh: '硬脂酸（飽和）',
    nameEn: 'Stearic acid',
    notation: '18:0',
    doubleBonds: 0,
    config: 'saturated',
    omegaLabel: '無雙鍵',
    typicalMpC: 69,
    stateAt25C: '固體',
    noteZh: '碳鏈直線排列，分子可緊密堆疊，分散力強、熔點高（如奶油、豬油）。'
  },
  {
    id: 'oleic',
    nameZh: '油酸（順式單元不飽和）',
    nameEn: 'Oleic acid (cis)',
    notation: '18:1 (cis Δ9)',
    doubleBonds: 1,
    config: 'cis',
    omegaLabel: 'ω-9',
    typicalMpC: 13,
    stateAt25C: '液體',
    noteZh: '順式雙鍵使碳鏈明顯彎折，阻礙緊密堆疊，分散力較弱，室溫呈液態（橄欖油占 60–80%）。'
  },
  {
    id: 'elaidic',
    nameZh: '反油酸（反式單元不飽和）',
    nameEn: 'Elaidic acid (trans)',
    notation: '18:1 (trans Δ9)',
    doubleBonds: 1,
    config: 'trans',
    omegaLabel: 'ω-9 (trans)',
    typicalMpC: 45,
    stateAt25C: '固體',
    noteZh: '部分氫化副產物，反式雙鍵仍接近直線，堆積緊密、熔點升高，對心血管健康不利。'
  },
  {
    id: 'linoleic',
    nameZh: '亞麻油酸（ω-6 多元不飽和）',
    nameEn: 'Linoleic acid',
    notation: '18:2 (all-cis)',
    doubleBonds: 2,
    config: 'poly-cis',
    omegaLabel: 'ω-6（必需脂肪酸）',
    typicalMpC: -5,
    stateAt25C: '液體',
    noteZh: '距甲基（ω）端第 6 個碳起出現順式雙鍵，多處彎折使熔點極低，人體無法自行合成。'
  },
  {
    id: 'linolenic',
    nameZh: 'α-次亞麻油酸（ω-3 多元不飽和）',
    nameEn: 'α-Linolenic acid',
    notation: '18:3 (all-cis)',
    doubleBonds: 3,
    config: 'poly-cis',
    omegaLabel: 'ω-3（必需脂肪酸）',
    typicalMpC: -11,
    stateAt25C: '液體',
    noteZh: '距甲基（ω）端第 3 個碳起出現三個順式雙鍵，彎折度最高、熔點最低，屬必需脂肪酸。'
  }
]

/**
 * Simple linear coordinate mapper for responsive SVG charts.
 */
export function mapLinear(
  value: number,
  domainMin: number,
  domainMax: number,
  rangeMin: number,
  rangeMax: number
): number {
  if (domainMax === domainMin) return (rangeMin + rangeMax) / 2
  const t = (value - domainMin) / (domainMax - domainMin)
  return rangeMin + t * (rangeMax - rangeMin)
}
