// Pure TypeScript chemistry models, constants & calculations for Chapter 8:
// Basic Concepts of Chemical Bonding (化學鍵結的基本概念)

// ─── 1. Lewis Symbols & Octet Rule ───────────────────────────────────────────

export interface LewisElementInfo {
  symbol: string
  atomicNumber: number
  nameZh: string
  nameEn: string
  group: number
  period: 2 | 3
  valenceElectrons: number
  config: string
  category: 'metal' | 'metalloid' | 'nonmetal' | 'noble-gas'
  typicalIon: string
  typicalCovalentBonds: number
  octetActionZh: string
}

export const LEWIS_MAIN_GROUP_ELEMENTS: LewisElementInfo[] = [
  // Period 2
  { symbol: 'Li', atomicNumber: 3, nameZh: '鋰', nameEn: 'Lithium', group: 1, period: 2, valenceElectrons: 1, config: '[He]2s¹', category: 'metal', typicalIon: 'Li⁺', typicalCovalentBonds: 0, octetActionZh: '失去 1 個價電子，達成 He 的穩定組態（2 個電子）' },
  { symbol: 'Be', atomicNumber: 4, nameZh: '鈹', nameEn: 'Beryllium', group: 2, period: 2, valenceElectrons: 2, config: '[He]2s²', category: 'metal', typicalIon: 'Be²⁺', typicalCovalentBonds: 2, octetActionZh: '失去 2 個價電子形成 Be²⁺，或在氣相共價化合物中形成 2 鍵（少於八隅體）' },
  { symbol: 'B', atomicNumber: 5, nameZh: '硼', nameEn: 'Boron', group: 13, period: 2, valenceElectrons: 3, config: '[He]2s²2p¹', category: 'metalloid', typicalIon: '—', typicalCovalentBonds: 3, octetActionZh: '傾向共用 3 個價電子形成 3 個共價鍵（常呈 6 電子缺電子狀態）' },
  { symbol: 'C', atomicNumber: 6, nameZh: '碳', nameEn: 'Carbon', group: 14, period: 2, valenceElectrons: 4, config: '[He]2s²2p²', category: 'nonmetal', typicalIon: '—', typicalCovalentBonds: 4, octetActionZh: '共用 4 個電子形成 4 個共價鍵（單／雙／參鍵）達成八隅體' },
  { symbol: 'N', atomicNumber: 7, nameZh: '氮', nameEn: 'Nitrogen', group: 15, period: 2, valenceElectrons: 5, config: '[He]2s²2p³', category: 'nonmetal', typicalIon: 'N³⁻', typicalCovalentBonds: 3, octetActionZh: '獲得或共用 3 個電子達成八隅體，保留 1 對孤對電子' },
  { symbol: 'O', atomicNumber: 8, nameZh: '氧', nameEn: 'Oxygen', group: 16, period: 2, valenceElectrons: 6, config: '[He]2s²2p⁴', category: 'nonmetal', typicalIon: 'O²⁻', typicalCovalentBonds: 2, octetActionZh: '獲得或共用 2 個電子達成八隅體，保留 2 對孤對電子' },
  { symbol: 'F', atomicNumber: 9, nameZh: '氟', nameEn: 'Fluorine', group: 17, period: 2, valenceElectrons: 7, config: '[He]2s²2p⁵', category: 'nonmetal', typicalIon: 'F⁻', typicalCovalentBonds: 1, octetActionZh: '獲得或共用 1 個電子達成八隅體，保留 3 對孤對電子' },
  { symbol: 'Ne', atomicNumber: 10, nameZh: '氖', nameEn: 'Neon', group: 18, period: 2, valenceElectrons: 8, config: '[He]2s²2p⁶', category: 'noble-gas', typicalIon: '不形成離子', typicalCovalentBonds: 0, octetActionZh: '已具備完整八隅體（4 對成對價電子），化學性質極穩定' },
  // Period 3
  { symbol: 'Na', atomicNumber: 11, nameZh: '鈉', nameEn: 'Sodium', group: 1, period: 3, valenceElectrons: 1, config: '[Ne]3s¹', category: 'metal', typicalIon: 'Na⁺', typicalCovalentBonds: 0, octetActionZh: '失去 1 個 3s 價電子，露出內層 Ne 的完整八隅體' },
  { symbol: 'Mg', atomicNumber: 12, nameZh: '鎂', nameEn: 'Magnesium', group: 2, period: 3, valenceElectrons: 2, config: '[Ne]3s²', category: 'metal', typicalIon: 'Mg²⁺', typicalCovalentBonds: 0, octetActionZh: '失去 2 個 3s 價電子形成 Mg²⁺，達成 Ne 組態' },
  { symbol: 'Al', atomicNumber: 13, nameZh: '鋁', nameEn: 'Aluminum', group: 13, period: 3, valenceElectrons: 3, config: '[Ne]3s²3p¹', category: 'metal', typicalIon: 'Al³⁺', typicalCovalentBonds: 3, octetActionZh: '失去 3 個價電子形成 Al³⁺，達成 Ne 組態' },
  { symbol: 'Si', atomicNumber: 14, nameZh: '矽', nameEn: 'Silicon', group: 14, period: 3, valenceElectrons: 4, config: '[Ne]3s²3p²', category: 'metalloid', typicalIon: '—', typicalCovalentBonds: 4, octetActionZh: '共用 4 個電子形成 4 個共價鍵（如 SiO₂、SiH₄）達成八隅體' },
  { symbol: 'P', atomicNumber: 15, nameZh: '磷', nameEn: 'Phosphorus', group: 15, period: 3, valenceElectrons: 5, config: '[Ne]3s²3p³', category: 'nonmetal', typicalIon: 'P³⁻', typicalCovalentBonds: 3, octetActionZh: '通常共用 3 個電子達八隅體，因位於第三週期亦可形成超價分子（如 PF₅）' },
  { symbol: 'S', atomicNumber: 16, nameZh: '硫', nameEn: 'Sulfur', group: 16, period: 3, valenceElectrons: 6, config: '[Ne]3s²3p⁴', category: 'nonmetal', typicalIon: 'S²⁻', typicalCovalentBonds: 2, octetActionZh: '獲得或共用 2 個電子達八隅體，亦可形成超價分子（如 SF₄、SF₆）' },
  { symbol: 'Cl', atomicNumber: 17, nameZh: '氯', nameEn: 'Chlorine', group: 17, period: 3, valenceElectrons: 7, config: '[Ne]3s²3p⁵', category: 'nonmetal', typicalIon: 'Cl⁻', typicalCovalentBonds: 1, octetActionZh: '獲得或共用 1 個電子形成 Cl⁻ 或單鍵，達成 Ar 八隅體' },
  { symbol: 'Ar', atomicNumber: 18, nameZh: '氬', nameEn: 'Argon', group: 18, period: 3, valenceElectrons: 8, config: '[Ne]3s²3p⁶', category: 'noble-gas', typicalIon: '不形成離子', typicalCovalentBonds: 0, octetActionZh: '已具備完整八隅體（3s²3p⁶），化學性質極穩定' }
]

/**
 * Distributes 1–8 valence electrons onto the 4 sides [top, right, bottom, left]
 * of a Lewis symbol, placing one dot per side before pairing.
 */
export function getLewisDotSides(valenceElectrons: number): [number, number, number, number] {
  const n = Math.max(0, Math.min(8, Math.round(valenceElectrons)))
  const sides: [number, number, number, number] = [0, 0, 0, 0]
  // Order: top (0), right (1), bottom (2), left (3)
  for (let i = 0; i < n; i++) {
    sides[i % 4] += 1
  }
  return sides
}

// ─── 2. Ionic Bonding, Lattice Energy & Ion Electron Configurations ──────────

const CH08_COULOMB_K = 8.98755179e9 // J·m / C²
const CH08_ELEMENTARY_CHARGE_C = 1.60e-19 // C (textbook 3-sig-fig value)
const CH08_AVOGADRO_NUMBER = 6.02214076e23 // mol⁻¹

export interface LatticeCompound {
  formula: string
  cation: string
  anion: string
  q1: number
  q2: number
  /** Experimental lattice energy in kJ/mol (endothermic separation into gaseous ions) */
  latticeEnergyKJ: number
  /** Approximate cation–anion internuclear distance in pm */
  distancePm: number
  series: 'alkali-chloride' | 'sodium-halide' | 'charge-jump' | 'other'
}

export const LATTICE_ENERGY_COMPOUNDS: LatticeCompound[] = [
  { formula: 'LiF', cation: 'Li⁺', anion: 'F⁻', q1: 1, q2: -1, latticeEnergyKJ: 1030, distancePm: 201, series: 'other' },
  { formula: 'LiCl', cation: 'Li⁺', anion: 'Cl⁻', q1: 1, q2: -1, latticeEnergyKJ: 834, distancePm: 257, series: 'alkali-chloride' },
  { formula: 'LiI', cation: 'Li⁺', anion: 'I⁻', q1: 1, q2: -1, latticeEnergyKJ: 730, distancePm: 300, series: 'other' },
  { formula: 'NaF', cation: 'Na⁺', anion: 'F⁻', q1: 1, q2: -1, latticeEnergyKJ: 910, distancePm: 231, series: 'sodium-halide' },
  { formula: 'NaCl', cation: 'Na⁺', anion: 'Cl⁻', q1: 1, q2: -1, latticeEnergyKJ: 788, distancePm: 282, series: 'alkali-chloride' },
  { formula: 'NaBr', cation: 'Na⁺', anion: 'Br⁻', q1: 1, q2: -1, latticeEnergyKJ: 732, distancePm: 299, series: 'sodium-halide' },
  { formula: 'NaI', cation: 'Na⁺', anion: 'I⁻', q1: 1, q2: -1, latticeEnergyKJ: 682, distancePm: 324, series: 'sodium-halide' },
  { formula: 'KF', cation: 'K⁺', anion: 'F⁻', q1: 1, q2: -1, latticeEnergyKJ: 808, distancePm: 267, series: 'other' },
  { formula: 'KCl', cation: 'K⁺', anion: 'Cl⁻', q1: 1, q2: -1, latticeEnergyKJ: 701, distancePm: 315, series: 'alkali-chloride' },
  { formula: 'RbCl', cation: 'Rb⁺', anion: 'Cl⁻', q1: 1, q2: -1, latticeEnergyKJ: 691, distancePm: 329, series: 'alkali-chloride' },
  { formula: 'CsCl', cation: 'Cs⁺', anion: 'Cl⁻', q1: 1, q2: -1, latticeEnergyKJ: 657, distancePm: 356, series: 'alkali-chloride' },
  { formula: 'CsI', cation: 'Cs⁺', anion: 'I⁻', q1: 1, q2: -1, latticeEnergyKJ: 600, distancePm: 395, series: 'other' },
  { formula: 'MgCl₂', cation: 'Mg²⁺', anion: 'Cl⁻', q1: 2, q2: -1, latticeEnergyKJ: 2526, distancePm: 253, series: 'charge-jump' },
  { formula: 'SrCl₂', cation: 'Sr²⁺', anion: 'Cl⁻', q1: 2, q2: -1, latticeEnergyKJ: 2127, distancePm: 302, series: 'other' },
  { formula: 'MgO', cation: 'Mg²⁺', anion: 'O²⁻', q1: 2, q2: -2, latticeEnergyKJ: 3795, distancePm: 210, series: 'charge-jump' },
  { formula: 'CaO', cation: 'Ca²⁺', anion: 'O²⁻', q1: 2, q2: -2, latticeEnergyKJ: 3414, distancePm: 240, series: 'charge-jump' },
  { formula: 'SrO', cation: 'Sr²⁺', anion: 'O²⁻', q1: 2, q2: -2, latticeEnergyKJ: 3217, distancePm: 258, series: 'other' },
  { formula: 'ScN', cation: 'Sc³⁺', anion: 'N³⁻', q1: 3, q2: -3, latticeEnergyKJ: 7547, distancePm: 225, series: 'charge-jump' }
]

/**
 * Electrostatic potential energy E_el = κ Q1 Q2 / d for a single ion pair (in J)
 * and scaled to 1 mol of isolated ion pairs (in kJ/mol).
 */
export function calcIonPairElectrostaticEnergy(
  q1: number,
  q2: number,
  distancePm: number
): { energyJ: number; energyKJPerMol: number; relativeMagnitude: number } {
  const dMeters = Math.max(50, distancePm) * 1e-12
  const Q1 = q1 * CH08_ELEMENTARY_CHARGE_C
  const Q2 = q2 * CH08_ELEMENTARY_CHARGE_C
  const energyJ = (CH08_COULOMB_K * Q1 * Q2) / dMeters
  const energyKJPerMol = (energyJ * CH08_AVOGADRO_NUMBER) / 1000
  const relativeMagnitude = Math.abs(q1 * q2) / (Math.max(50, distancePm) / 282)
  return { energyJ, energyKJPerMol, relativeMagnitude }
}

export interface Ch08IonConfigExample {
  id: string
  atomSymbol: string
  ionFormula: string
  groupLabel: string
  neutralConfig: string
  ionConfig: string
  electronChange: string
  hasNobleGasConfig: boolean
  explanationZh: string
}

export const CH08_ION_CONFIG_EXAMPLES: Ch08IonConfigExample[] = [
  {
    id: 'na-plus',
    atomSymbol: 'Na',
    ionFormula: 'Na⁺',
    groupLabel: '第 1 族（鹼金屬）',
    neutralConfig: '[Ne]3s¹',
    ionConfig: '[Ne]',
    electronChange: '失去 1 個 3s 電子',
    hasNobleGasConfig: true,
    explanationZh: '失去唯一的外層 3s 電子即達 Ne 鈍氣組態；若想再失去第 2 個電子必須破壞內層 2p⁶，所需游離能過高，因此自然界絕無 Na²⁺ 離子化合物。'
  },
  {
    id: 'cl-minus',
    atomSymbol: 'Cl',
    ionFormula: 'Cl⁻',
    groupLabel: '第 17 族（鹵素）',
    neutralConfig: '[Ne]3s²3p⁵',
    ionConfig: '[Ar]',
    electronChange: '獲得 1 個 3p 電子',
    hasNobleGasConfig: true,
    explanationZh: '補進 1 個電子填滿 3p 軌域即達 Ar 八隅體；若要形成 Cl²⁻ 則必須塞入更高能量的 4s 殼層，在能量上極不利。'
  },
  {
    id: 'sr-2plus',
    atomSymbol: 'Sr',
    ionFormula: 'Sr²⁺',
    groupLabel: '第 2 族（鹼土金屬）',
    neutralConfig: '[Kr]5s²',
    ionConfig: '[Kr]',
    electronChange: '失去 2 個 5s 電子',
    hasNobleGasConfig: true,
    explanationZh: '鹼土金屬失去兩個最外層 s 電子，形成 2+ 陽離子並達成前一個鈍氣的組態。'
  },
  {
    id: 'al-3plus',
    atomSymbol: 'Al',
    ionFormula: 'Al³⁺',
    groupLabel: '第 13 族',
    neutralConfig: '[Ne]3s²3p¹',
    ionConfig: '[Ne]',
    electronChange: '失去 2 個 3s 與 1 個 3p 電子',
    hasNobleGasConfig: true,
    explanationZh: '失去 3 個價電子後形成 Al³⁺，帶高正電荷且半徑小，與 O²⁻ 形成晶格能極高的剛玉（Al₂O₃）。'
  },
  {
    id: 'fe-2plus',
    atomSymbol: 'Fe',
    ionFormula: 'Fe²⁺',
    groupLabel: '過渡金屬（第 8 族）',
    neutralConfig: '[Ar]3d⁶4s²',
    ionConfig: '[Ar]3d⁶',
    electronChange: '優先失去 2 個 4s 電子',
    hasNobleGasConfig: false,
    explanationZh: '過渡金屬游離時永遠優先失去主量子數 n 最大的 ns 電子（此處為 4s²），因此不具備鈍氣電子組態。'
  },
  {
    id: 'fe-3plus',
    atomSymbol: 'Fe',
    ionFormula: 'Fe³⁺',
    groupLabel: '過渡金屬（第 8 族）',
    neutralConfig: '[Ar]3d⁶4s²',
    ionConfig: '[Ar]3d⁵',
    electronChange: '失去 2 個 4s 與 1 個 3d 電子',
    hasNobleGasConfig: false,
    explanationZh: '先失去 4s² 後，再從 3d⁶ 移除 1 個電子，留下半填滿的 3d⁵ 穩定組態。'
  },
  {
    id: 'ag-plus',
    atomSymbol: 'Ag',
    ionFormula: 'Ag⁺',
    groupLabel: '過渡金屬（第 11 族）',
    neutralConfig: '[Kr]4d¹⁰5s¹',
    ionConfig: '[Kr]4d¹⁰',
    electronChange: '失去 1 個 5s 電子',
    hasNobleGasConfig: false,
    explanationZh: '失去 5s¹ 後保留完全填滿的 4d¹⁰ 副殼層，說明八隅體規則在過渡金屬離子上有其適用限制。'
  }
]

// ─── 3. Born–Haber Cycle ─────────────────────────────────────────────────────

export interface BornHaberStep {
  id: string
  labelZh: string
  equation: string
  deltaHKJ: number
  type: 'endothermic' | 'exothermic'
}

export interface BornHaberPreset {
  id: string
  formula: string
  nameZh: string
  isHypothetical?: boolean
  summaryZh: string
  steps: BornHaberStep[]
}

export const BORN_HABER_PRESETS: BornHaberPreset[] = [
  {
    id: 'nacl',
    formula: 'NaCl(s)',
    nameZh: '氯化鈉（食鹽）',
    summaryZh: '雖然從氣態鈉拔電子（+496）與氯接電子（−349）淨吸熱 +147 kJ/mol，但氣態離子聚集成晶格時一口氣釋放 −788 kJ/mol，使整體生成反應強烈放熱（−411 kJ/mol）。',
    steps: [
      { id: 'sub', labelZh: '金屬昇華 ΔH°f[Na(g)]', equation: 'Na(s) → Na(g)', deltaHKJ: 108, type: 'endothermic' },
      { id: 'diss', labelZh: '鍵解離 ΔH°f[Cl(g)]', equation: '½ Cl₂(g) → Cl(g)', deltaHKJ: 122, type: 'endothermic' },
      { id: 'ie', labelZh: '第一游離能 I₁(Na)', equation: 'Na(g) → Na⁺(g) + e⁻', deltaHKJ: 496, type: 'endothermic' },
      { id: 'ea', labelZh: '電子親和力 EA(Cl)', equation: 'Cl(g) + e⁻ → Cl⁻(g)', deltaHKJ: -349, type: 'exothermic' },
      { id: 'lat', labelZh: '晶格形成（−ΔH_lattice）', equation: 'Na⁺(g) + Cl⁻(g) → NaCl(s)', deltaHKJ: -788, type: 'exothermic' }
    ]
  },
  {
    id: 'lif',
    formula: 'LiF(s)',
    nameZh: '氟化鋰（小離子高晶格能）',
    summaryZh: 'Li⁺ 與 F⁻ 兩者半徑都非常小，使晶格形成釋放高達 −1030 kJ/mol 的能量，整體生成焓達 −600 kJ/mol，晶體極為穩定。',
    steps: [
      { id: 'sub', labelZh: '金屬昇華 ΔH°f[Li(g)]', equation: 'Li(s) → Li(g)', deltaHKJ: 159, type: 'endothermic' },
      { id: 'diss', labelZh: '鍵解離 ΔH°f[F(g)]', equation: '½ F₂(g) → F(g)', deltaHKJ: 79, type: 'endothermic' },
      { id: 'ie', labelZh: '第一游離能 I₁(Li)', equation: 'Li(g) → Li⁺(g) + e⁻', deltaHKJ: 520, type: 'endothermic' },
      { id: 'ea', labelZh: '電子親和力 EA(F)', equation: 'F(g) + e⁻ → F⁻(g)', deltaHKJ: -328, type: 'exothermic' },
      { id: 'lat', labelZh: '晶格形成（−ΔH_lattice）', equation: 'Li⁺(g) + F⁻(g) → LiF(s)', deltaHKJ: -1030, type: 'exothermic' }
    ]
  },
  {
    id: 'kcl',
    formula: 'KCl(s)',
    nameZh: '氯化鉀（較大陽離子）',
    summaryZh: 'K⁺ 半徑大於 Na⁺，晶格能下降至 701 kJ/mol，但同時 K 的游離能（+419）與昇華熱（+89）也較低，整體依然強烈放熱（−420 kJ/mol）。',
    steps: [
      { id: 'sub', labelZh: '金屬昇華 ΔH°f[K(g)]', equation: 'K(s) → K(g)', deltaHKJ: 89, type: 'endothermic' },
      { id: 'diss', labelZh: '鍵解離 ΔH°f[Cl(g)]', equation: '½ Cl₂(g) → Cl(g)', deltaHKJ: 122, type: 'endothermic' },
      { id: 'ie', labelZh: '第一游離能 I₁(K)', equation: 'K(g) → K⁺(g) + e⁻', deltaHKJ: 419, type: 'endothermic' },
      { id: 'ea', labelZh: '電子親和力 EA(Cl)', equation: 'Cl(g) + e⁻ → Cl⁻(g)', deltaHKJ: -349, type: 'exothermic' },
      { id: 'lat', labelZh: '晶格形成（−ΔH_lattice）', equation: 'K⁺(g) + Cl⁻(g) → KCl(s)', deltaHKJ: -701, type: 'exothermic' }
    ]
  },
  {
    id: 'nacl2',
    formula: 'NaCl₂(s)（假想）',
    nameZh: '假想二氯化鈉（為何不存在？）',
    isHypothetical: true,
    summaryZh: '即使假設 NaCl₂ 擁有與 MgCl₂ 相近的超高晶格能（−2526 kJ/mol），但從 Na⁺ 內層奪走第二個電子需耗費高達 +4562 kJ/mol 的第二游離能，導致整體 ΔH°f 高達 +2186 kJ/mol（極度吸熱），故自然界絕不會形成 NaCl₂！',
    steps: [
      { id: 'sub', labelZh: '金屬昇華 ΔH°f[Na(g)]', equation: 'Na(s) → Na(g)', deltaHKJ: 108, type: 'endothermic' },
      { id: 'diss', labelZh: '鍵解離 2×ΔH°f[Cl(g)]', equation: 'Cl₂(g) → 2 Cl(g)', deltaHKJ: 244, type: 'endothermic' },
      { id: 'ie', labelZh: '第一＋第二游離能 I₁ + I₂(Na)', equation: 'Na(g) → Na²⁺(g) + 2e⁻', deltaHKJ: 5058, type: 'endothermic' },
      { id: 'ea', labelZh: '2×電子親和力 2×EA(Cl)', equation: '2 Cl(g) + 2e⁻ → 2 Cl⁻(g)', deltaHKJ: -698, type: 'exothermic' },
      { id: 'lat', labelZh: '估算晶格形成（比照 MgCl₂）', equation: 'Na²⁺(g) + 2 Cl⁻(g) → NaCl₂(s)', deltaHKJ: -2526, type: 'exothermic' }
    ]
  }
]

export interface BornHaberAnalysis {
  totalEndothermicKJ: number
  totalExothermicKJ: number
  netFormationKJ: number
  latticeEnergyKJ: number
  cumulativeLevels: number[]
}

export function analyzeBornHaberCycle(steps: BornHaberStep[]): BornHaberAnalysis {
  let totalEndothermicKJ = 0
  let totalExothermicKJ = 0
  let current = 0
  const cumulativeLevels: number[] = [0]
  let latticeEnergyKJ = 0

  for (const s of steps) {
    if (s.deltaHKJ >= 0) totalEndothermicKJ += s.deltaHKJ
    else totalExothermicKJ += s.deltaHKJ
    if (s.id === 'lat') latticeEnergyKJ = Math.abs(s.deltaHKJ)
    current += s.deltaHKJ
    cumulativeLevels.push(current)
  }

  return {
    totalEndothermicKJ,
    totalExothermicKJ,
    netFormationKJ: current,
    latticeEnergyKJ,
    cumulativeLevels
  }
}

// ─── 4. Electronegativity, Bond Polarity & Dipole Moments ────────────────────

export interface ElectronegativityElement {
  symbol: string
  nameZh: string
  group: number
  period: number
  en: number
}

export const ELECTRONEGATIVITY_ELEMENTS: ElectronegativityElement[] = [
  { symbol: 'H', nameZh: '氫', group: 1, period: 1, en: 2.1 },
  // Period 2
  { symbol: 'Li', nameZh: '鋰', group: 1, period: 2, en: 1.0 },
  { symbol: 'Be', nameZh: '鈹', group: 2, period: 2, en: 1.5 },
  { symbol: 'B', nameZh: '硼', group: 13, period: 2, en: 2.0 },
  { symbol: 'C', nameZh: '碳', group: 14, period: 2, en: 2.5 },
  { symbol: 'N', nameZh: '氮', group: 15, period: 2, en: 3.0 },
  { symbol: 'O', nameZh: '氧', group: 16, period: 2, en: 3.5 },
  { symbol: 'F', nameZh: '氟', group: 17, period: 2, en: 4.0 },
  // Period 3
  { symbol: 'Na', nameZh: '鈉', group: 1, period: 3, en: 0.9 },
  { symbol: 'Mg', nameZh: '鎂', group: 2, period: 3, en: 1.2 },
  { symbol: 'Al', nameZh: '鋁', group: 13, period: 3, en: 1.5 },
  { symbol: 'Si', nameZh: '矽', group: 14, period: 3, en: 1.8 },
  { symbol: 'P', nameZh: '磷', group: 15, period: 3, en: 2.1 },
  { symbol: 'S', nameZh: '硫', group: 16, period: 3, en: 2.5 },
  { symbol: 'Cl', nameZh: '氯', group: 17, period: 3, en: 3.0 },
  // Period 4 (selected main group)
  { symbol: 'K', nameZh: '鉀', group: 1, period: 4, en: 0.8 },
  { symbol: 'Ca', nameZh: '鈣', group: 2, period: 4, en: 1.0 },
  { symbol: 'Ga', nameZh: '鎵', group: 13, period: 4, en: 1.6 },
  { symbol: 'Ge', nameZh: '鍺', group: 14, period: 4, en: 1.8 },
  { symbol: 'As', nameZh: '砷', group: 15, period: 4, en: 2.0 },
  { symbol: 'Se', nameZh: '硒', group: 16, period: 4, en: 2.4 },
  { symbol: 'Br', nameZh: '溴', group: 17, period: 4, en: 2.8 },
  // Period 5 & 6 (key extremes)
  { symbol: 'Rb', nameZh: '銣', group: 1, period: 5, en: 0.8 },
  { symbol: 'Sr', nameZh: '鍶', group: 2, period: 5, en: 1.0 },
  { symbol: 'Sn', nameZh: '錫', group: 14, period: 5, en: 1.8 },
  { symbol: 'I', nameZh: '碘', group: 17, period: 5, en: 2.5 },
  { symbol: 'Cs', nameZh: '銫', group: 1, period: 6, en: 0.7 },
  { symbol: 'Ba', nameZh: '鋇', group: 2, period: 6, en: 0.9 }
]

export type BondPolarityCategory = 'nonpolar' | 'polar' | 'ionic'

export interface BondPolarityResult {
  deltaEN: number
  category: BondPolarityCategory
  labelZh: string
  labelEn: string
  moreElectronegative: 'A' | 'B' | 'equal'
  /** Pauling approximate ionic character percentage: 100 * (1 - exp(-0.25 * ΔEN²)) */
  ionicCharacterPct: number
}

export function classifyBondPolarity(enA: number, enB: number): BondPolarityResult {
  const deltaEN = Number(Math.abs(enA - enB).toFixed(2))
  let category: BondPolarityCategory = 'polar'
  let labelZh = '極性共價鍵'
  let labelEn = 'Polar Covalent'

  if (deltaEN <= 0.4) {
    category = 'nonpolar'
    labelZh = '非極性共價鍵'
    labelEn = 'Nonpolar Covalent'
  } else if (deltaEN > 2.0) {
    category = 'ionic'
    labelZh = '離子鍵主導'
    labelEn = 'Predominantly Ionic'
  }

  const moreElectronegative: 'A' | 'B' | 'equal' =
    Math.abs(enA - enB) < 1e-9 ? 'equal' : enA > enB ? 'A' : 'B'

  const ionicCharacterPct = Number((100 * (1 - Math.exp(-0.25 * deltaEN * deltaEN))).toFixed(1))

  return {
    deltaEN,
    category,
    labelZh,
    labelEn,
    moreElectronegative,
    ionicCharacterPct
  }
}

export const DEBYE_TO_COULOMB_METER = 3.34e-30 // C·m per Debye

/**
 * Calculates dipole moment μ = Q·r in Debyes (D) given charge in units of e
 * and internuclear separation r in pm.
 */
export function calcDipoleMomentDebye(chargeInE: number, bondLengthPm: number): number {
  const qC = Math.abs(chargeInE) * CH08_ELEMENTARY_CHARGE_C
  const rM = Math.max(1, bondLengthPm) * 1e-12
  return (qC * rM) / DEBYE_TO_COULOMB_METER
}

/**
 * Calculates the effective partial charge (in units of e) and full-ionic reference
 * dipole moment from an experimental dipole moment μ (D) and bond length r (pm).
 */
export function calcPartialChargeFromDipole(
  dipoleDebye: number,
  bondLengthPm: number
): { chargeC: number; chargeInE: number; fullIonicDipoleD: number; percentIonic: number } {
  const rM = Math.max(1, bondLengthPm) * 1e-12
  const muCM = Math.max(0, dipoleDebye) * DEBYE_TO_COULOMB_METER
  const chargeC = muCM / rM
  const chargeInE = chargeC / CH08_ELEMENTARY_CHARGE_C
  const fullIonicDipoleD = calcDipoleMomentDebye(1, bondLengthPm)
  const percentIonic = Math.min(100, (chargeInE) * 100)
  return { chargeC, chargeInE, fullIonicDipoleD, percentIonic }
}

export interface DiatomicDipolePreset {
  id: string
  formula: string
  atomA: string
  atomB: string
  bondLengthPm: number
  deltaEN: number
  dipoleDebye: number
  noteZh: string
}

export const DIATOMIC_DIPOLE_PRESETS: DiatomicDipolePreset[] = [
  { id: 'hf', formula: 'HF', atomA: 'H', atomB: 'F', bondLengthPm: 92, deltaEN: 1.9, dipoleDebye: 1.82, noteZh: '氟電負度最高（4.0），即使鍵長最短，仍產生高達 0.41e 的強烈電荷分離。' },
  { id: 'hcl', formula: 'HCl', atomA: 'H', atomB: 'Cl', bondLengthPm: 127, deltaEN: 0.9, dipoleDebye: 1.08, noteZh: '若完全電子轉移偶極矩應為 6.08 D；實測 1.08 D 對應部分電荷 ±0.178e，屬典型極性共價鍵。' },
  { id: 'hbr', formula: 'HBr', atomA: 'H', atomB: 'Br', bondLengthPm: 141, deltaEN: 0.7, dipoleDebye: 0.82, noteZh: '鍵長雖比 HCl 長，但 ΔEN 下降幅度主導結果，使偶極矩與部分電荷均減小。' },
  { id: 'hi', formula: 'HI', atomA: 'H', atomB: 'I', bondLengthPm: 161, deltaEN: 0.4, dipoleDebye: 0.44, noteZh: 'ΔEN 僅 0.4，部分電荷僅 ±0.057e，電子分布幾乎對稱。' },
  { id: 'clf', formula: 'ClF', atomA: 'Cl', atomB: 'F', bondLengthPm: 163, deltaEN: 1.0, dipoleDebye: 0.88, noteZh: 'F 電負度大於 Cl，故 F 帶部分負電荷（−0.113e），Cl 帶部分正電荷（+0.113e）。' },
  { id: 'lif', formula: 'LiF(g)', atomA: 'Li', atomB: 'F', bondLengthPm: 153, deltaEN: 3.0, dipoleDebye: 6.28, noteZh: '高溫氣化的 LiF 分子偶極矩高達 6.28 D（部分電荷 ±0.857e），顯示即使極端離子鍵仍含些微共價成分。' }
]

// ─── 5. Formal Charge & Dominant Lewis Structures ────────────────────────────

/**
 * Formal charge = valence electrons - 1/2 (bonding electrons) - nonbonding electrons
 */
export function calcFormalCharge(
  valenceElectrons: number,
  bondingElectrons: number,
  nonbondingElectrons: number
): number {
  return valenceElectrons - 0.5 * bondingElectrons - nonbondingElectrons
}

export interface AtomFormalChargeSpec {
  symbol: string
  valenceElectrons: number
  bondingElectrons: number
  nonbondingElectrons: number
  en: number
}

export interface CandidateLewisStructure {
  id: string
  notation: string
  descriptionZh: string
  isDominant: boolean
  atoms: AtomFormalChargeSpec[]
}

export interface FormalChargeCase {
  id: string
  formula: string
  nameZh: string
  overallCharge: number
  totalValenceElectrons: number
  reasonZh: string
  candidates: CandidateLewisStructure[]
}

export const FORMAL_CHARGE_CASES: FormalChargeCase[] = [
  {
    id: 'co2',
    formula: 'CO₂',
    nameZh: '二氧化碳',
    overallCharge: 0,
    totalValenceElectrons: 16,
    reasonZh: '對稱雙鍵結構（O=C=O）中三個原子的形式電荷皆為 0，最符合「形式電荷最接近 0」原則，為唯一主導結構。',
    candidates: [
      {
        id: 'co2-double',
        notation: '::O=C=O::',
        descriptionZh: '兩個雙鍵（對稱結構）',
        isDominant: true,
        atoms: [
          { symbol: 'O', valenceElectrons: 6, bondingElectrons: 4, nonbondingElectrons: 4, en: 3.5 },
          { symbol: 'C', valenceElectrons: 4, bondingElectrons: 8, nonbondingElectrons: 0, en: 2.5 },
          { symbol: 'O', valenceElectrons: 6, bondingElectrons: 4, nonbondingElectrons: 4, en: 3.5 }
        ]
      },
      {
        id: 'co2-single-triple',
        notation: ':::O–C≡O:',
        descriptionZh: '一單鍵＋一參鍵（不對稱）',
        isDominant: false,
        atoms: [
          { symbol: 'O', valenceElectrons: 6, bondingElectrons: 2, nonbondingElectrons: 6, en: 3.5 },
          { symbol: 'C', valenceElectrons: 4, bondingElectrons: 8, nonbondingElectrons: 0, en: 2.5 },
          { symbol: 'O', valenceElectrons: 6, bondingElectrons: 6, nonbondingElectrons: 2, en: 3.5 }
        ]
      }
    ]
  },
  {
    id: 'ncs',
    formula: 'NCS⁻',
    nameZh: '硫氰酸根離子',
    overallCharge: -1,
    totalValenceElectrons: 16,
    reasonZh: '第一種結構有 −2 與 +1 過大形式電荷首先淘汰；第二與第三種皆為一個 −1 與兩個 0，因 N（3.0）比 S（2.5）電負度更高，負形式電荷落在 N 上的雙鍵結構最為主導。',
    candidates: [
      {
        id: 'ncs-1',
        notation: '[:::N–C≡S:]⁻',
        descriptionZh: 'N–C 單鍵、C≡S 參鍵',
        isDominant: false,
        atoms: [
          { symbol: 'N', valenceElectrons: 5, bondingElectrons: 2, nonbondingElectrons: 6, en: 3.0 },
          { symbol: 'C', valenceElectrons: 4, bondingElectrons: 8, nonbondingElectrons: 0, en: 2.5 },
          { symbol: 'S', valenceElectrons: 6, bondingElectrons: 6, nonbondingElectrons: 2, en: 2.5 }
        ]
      },
      {
        id: 'ncs-2',
        notation: '[::N=C=S::]⁻',
        descriptionZh: 'N=C 雙鍵、C=S 雙鍵',
        isDominant: true,
        atoms: [
          { symbol: 'N', valenceElectrons: 5, bondingElectrons: 4, nonbondingElectrons: 4, en: 3.0 },
          { symbol: 'C', valenceElectrons: 4, bondingElectrons: 8, nonbondingElectrons: 0, en: 2.5 },
          { symbol: 'S', valenceElectrons: 6, bondingElectrons: 4, nonbondingElectrons: 4, en: 2.5 }
        ]
      },
      {
        id: 'ncs-3',
        notation: '[:N≡C–S:::]⁻',
        descriptionZh: 'N≡C 參鍵、C–S 單鍵',
        isDominant: false,
        atoms: [
          { symbol: 'N', valenceElectrons: 5, bondingElectrons: 6, nonbondingElectrons: 2, en: 3.0 },
          { symbol: 'C', valenceElectrons: 4, bondingElectrons: 8, nonbondingElectrons: 0, en: 2.5 },
          { symbol: 'S', valenceElectrons: 6, bondingElectrons: 2, nonbondingElectrons: 6, en: 2.5 }
        ]
      }
    ]
  },
  {
    id: 'n2o',
    formula: 'N₂O',
    nameZh: '一氧化二氮（笑氣）',
    overallCharge: 0,
    totalValenceElectrons: 16,
    reasonZh: '第三種結構出現 −2 形式電荷被排除；前兩種皆只有 ±1，由於 O（3.5）比 N（3.0）更電負，負電荷位於 O 上的 N≡N–O 為主導結構（實驗測得 N–N 鍵長 112 pm 亦證實接近參鍵）。',
    candidates: [
      {
        id: 'n2o-1',
        notation: '::N=N=O::',
        descriptionZh: '兩根雙鍵',
        isDominant: false,
        atoms: [
          { symbol: 'N(端)', valenceElectrons: 5, bondingElectrons: 4, nonbondingElectrons: 4, en: 3.0 },
          { symbol: 'N(中)', valenceElectrons: 5, bondingElectrons: 8, nonbondingElectrons: 0, en: 3.0 },
          { symbol: 'O', valenceElectrons: 6, bondingElectrons: 4, nonbondingElectrons: 4, en: 3.5 }
        ]
      },
      {
        id: 'n2o-2',
        notation: ':N≡N–O:::',
        descriptionZh: 'N≡N 參鍵、N–O 單鍵',
        isDominant: true,
        atoms: [
          { symbol: 'N(端)', valenceElectrons: 5, bondingElectrons: 6, nonbondingElectrons: 2, en: 3.0 },
          { symbol: 'N(中)', valenceElectrons: 5, bondingElectrons: 8, nonbondingElectrons: 0, en: 3.0 },
          { symbol: 'O', valenceElectrons: 6, bondingElectrons: 2, nonbondingElectrons: 6, en: 3.5 }
        ]
      },
      {
        id: 'n2o-3',
        notation: ':::N–N≡O:',
        descriptionZh: 'N–N 單鍵、N≡O 參鍵',
        isDominant: false,
        atoms: [
          { symbol: 'N(端)', valenceElectrons: 5, bondingElectrons: 2, nonbondingElectrons: 6, en: 3.0 },
          { symbol: 'N(中)', valenceElectrons: 5, bondingElectrons: 8, nonbondingElectrons: 0, en: 3.0 },
          { symbol: 'O', valenceElectrons: 6, bondingElectrons: 6, nonbondingElectrons: 2, en: 3.5 }
        ]
      }
    ]
  },
  {
    id: 'cocl2',
    formula: 'COCl₂',
    nameZh: '光氣（碳醯氯）',
    overallCharge: 0,
    totalValenceElectrons: 24,
    reasonZh: 'C=O 雙鍵結構讓所有 4 顆原子的形式電荷皆為 0；若將雙鍵畫在 Cl 上則會使高電負度的 Cl 帶 +1 形式電荷、O 帶 −1，極不利。',
    candidates: [
      {
        id: 'cocl2-1',
        notation: 'Cl₂C=O',
        descriptionZh: 'C=O 雙鍵、兩根 C–Cl 單鍵',
        isDominant: true,
        atoms: [
          { symbol: 'O', valenceElectrons: 6, bondingElectrons: 4, nonbondingElectrons: 4, en: 3.5 },
          { symbol: 'C', valenceElectrons: 4, bondingElectrons: 8, nonbondingElectrons: 0, en: 2.5 },
          { symbol: 'Cl', valenceElectrons: 7, bondingElectrons: 2, nonbondingElectrons: 6, en: 3.0 },
          { symbol: 'Cl', valenceElectrons: 7, bondingElectrons: 2, nonbondingElectrons: 6, en: 3.0 }
        ]
      },
      {
        id: 'cocl2-2',
        notation: 'Cl(Cl=)C–O',
        descriptionZh: 'C=Cl 雙鍵、C–O 單鍵',
        isDominant: false,
        atoms: [
          { symbol: 'O', valenceElectrons: 6, bondingElectrons: 2, nonbondingElectrons: 6, en: 3.5 },
          { symbol: 'C', valenceElectrons: 4, bondingElectrons: 8, nonbondingElectrons: 0, en: 2.5 },
          { symbol: 'Cl(=)', valenceElectrons: 7, bondingElectrons: 4, nonbondingElectrons: 4, en: 3.0 },
          { symbol: 'Cl(–)', valenceElectrons: 7, bondingElectrons: 2, nonbondingElectrons: 6, en: 3.0 }
        ]
      }
    ]
  }
]

export function evaluateFormalCharges(atoms: AtomFormalChargeSpec[]): {
  charges: number[]
  totalCharge: number
  sumAbsCharge: number
  maxAbsCharge: number
} {
  const charges = atoms.map((a) =>
    calcFormalCharge(a.valenceElectrons, a.bondingElectrons, a.nonbondingElectrons)
  )
  const totalCharge = charges.reduce((acc, c) => acc + c, 0)
  const sumAbsCharge = charges.reduce((acc, c) => acc + Math.abs(c), 0)
  const maxAbsCharge = charges.reduce((acc, c) => Math.max(acc, Math.abs(c)), 0)
  return { charges, totalCharge, sumAbsCharge, maxAbsCharge }
}

// ─── 6. Resonance Structures ─────────────────────────────────────────────────

export interface ResonanceCase {
  id: string
  formula: string
  nameZh: string
  contributingCount: number
  totalBondsInGroup: number
  totalBondOrderSum: number
  averageBondOrder: number
  measuredBondLengthPm: number
  singleRefPm: number
  doubleRefPm: number
  bondLabel: string
  summaryZh: string
}

export function calcAverageBondOrder(totalBondOrderSum: number, equivalentBondCount: number): number {
  if (equivalentBondCount <= 0) return 0
  return Number((totalBondOrderSum / equivalentBondCount).toFixed(2))
}

export const RESONANCE_CASES: ResonanceCase[] = [
  {
    id: 'o3',
    formula: 'O₃',
    nameZh: '臭氧',
    contributingCount: 2,
    totalBondsInGroup: 2,
    totalBondOrderSum: 3,
    averageBondOrder: 1.5,
    measuredBondLengthPm: 127.8,
    singleRefPm: 148,
    doubleRefPm: 121,
    bondLabel: 'O—O',
    summaryZh: '兩組等價共振式各含 1 單鍵與 1 雙鍵，真實分子為兩者均勻混合，兩根 O—O 鍵完全等長（127.8 pm，鍵級 1.5），介於單鍵（148 pm）與雙鍵（121 pm）之間。'
  },
  {
    id: 'no3',
    formula: 'NO₃⁻',
    nameZh: '硝酸根離子',
    contributingCount: 3,
    totalBondsInGroup: 3,
    totalBondOrderSum: 4,
    averageBondOrder: 1.33,
    measuredBondLengthPm: 124,
    singleRefPm: 136,
    doubleRefPm: 122,
    bondLabel: 'N—O',
    summaryZh: '三組等價共振式將 1 根雙鍵的電子均分到 3 根 N—O 鍵上，三根鍵完全等長（鍵級 4/3 ≈ 1.33）。'
  },
  {
    id: 'so3',
    formula: 'SO₃ vs SO₃²⁻',
    nameZh: '三氧化硫（對比亞硫酸根）',
    contributingCount: 3,
    totalBondsInGroup: 3,
    totalBondOrderSum: 4,
    averageBondOrder: 1.33,
    measuredBondLengthPm: 142,
    singleRefPm: 151,
    doubleRefPm: 140,
    bondLabel: 'S—O',
    summaryZh: 'SO₃（24 價電子）具 3 個共振式，每根 S—O 鍵具 1/3 雙鍵成分（142 pm）；相較之下 SO₃²⁻（26 價電子）全為 S—O 單鍵，鍵長明顯較長（151 pm）。'
  },
  {
    id: 'benzene',
    formula: 'C₆H₆',
    nameZh: '苯（芳香環）',
    contributingCount: 2,
    totalBondsInGroup: 6,
    totalBondOrderSum: 9,
    averageBondOrder: 1.5,
    measuredBondLengthPm: 140,
    singleRefPm: 154,
    doubleRefPm: 134,
    bondLabel: 'C—C',
    summaryZh: '兩個等價六角環共振式混成後，6 根碳–碳鍵完全等長（140 pm，鍵級 1.5），電子離域化賦予苯環特殊的芳香穩定性（共振穩定能約 152 kJ/mol）。'
  }
]

// ─── 7. Bond Strengths, Lengths & Reaction Enthalpy Estimation ───────────────

export interface BondSeriesPoint {
  label: string
  bondOrder: number
  lengthPm: number
  enthalpyKJ: number
}

export interface BondSeriesFamily {
  id: string
  nameZh: string
  points: BondSeriesPoint[]
}

export const BOND_SERIES_FAMILIES: BondSeriesFamily[] = [
  {
    id: 'cc',
    nameZh: '碳–碳鍵（C–C / C=C / C≡C）',
    points: [
      { label: 'C–C', bondOrder: 1, lengthPm: 154, enthalpyKJ: 348 },
      { label: 'C=C', bondOrder: 2, lengthPm: 134, enthalpyKJ: 614 },
      { label: 'C≡C', bondOrder: 3, lengthPm: 120, enthalpyKJ: 839 }
    ]
  },
  {
    id: 'nn',
    nameZh: '氮–氮鍵（N–N / N=N / N≡N）',
    points: [
      { label: 'N–N', bondOrder: 1, lengthPm: 147, enthalpyKJ: 163 },
      { label: 'N=N', bondOrder: 2, lengthPm: 124, enthalpyKJ: 418 },
      { label: 'N≡N', bondOrder: 3, lengthPm: 110, enthalpyKJ: 941 }
    ]
  },
  {
    id: 'cn',
    nameZh: '碳–氮鍵（C–N / C=N / C≡N）',
    points: [
      { label: 'C–N', bondOrder: 1, lengthPm: 143, enthalpyKJ: 293 },
      { label: 'C=N', bondOrder: 2, lengthPm: 138, enthalpyKJ: 615 },
      { label: 'C≡N', bondOrder: 3, lengthPm: 116, enthalpyKJ: 891 }
    ]
  },
  {
    id: 'co',
    nameZh: '碳–氧鍵（C–O / C=O / C≡O）',
    points: [
      { label: 'C–O', bondOrder: 1, lengthPm: 143, enthalpyKJ: 358 },
      { label: 'C=O', bondOrder: 2, lengthPm: 123, enthalpyKJ: 799 },
      { label: 'C≡O', bondOrder: 3, lengthPm: 113, enthalpyKJ: 1072 }
    ]
  },
  {
    id: 'oo',
    nameZh: '氧–氧鍵（O–O / O₃ 共振 / O=O）',
    points: [
      { label: 'O–O', bondOrder: 1, lengthPm: 148, enthalpyKJ: 146 },
      { label: 'O₃（鍵級 1.5）', bondOrder: 1.5, lengthPm: 127.8, enthalpyKJ: 364 },
      { label: 'O=O', bondOrder: 2, lengthPm: 121, enthalpyKJ: 495 }
    ]
  }
]

/** Average bond enthalpies in kJ/mol */
export const CH08_AVERAGE_BOND_ENTHALPIES: Record<string, number> = {
  'C–H': 413,
  'C–C': 348,
  'C=C': 614,
  'C≡C': 839,
  'C–N': 293,
  'C=N': 615,
  'C≡N': 891,
  'C–O': 358,
  'C=O': 799,
  'C≡O': 1072,
  'C–F': 485,
  'C–Cl': 328,
  'C–Br': 276,
  'N–H': 391,
  'N–N': 163,
  'N=N': 418,
  'N≡N': 941,
  'N–Cl': 200,
  'O–H': 463,
  'O–O': 146,
  'O=O': 495,
  'H–H': 436,
  'H–F': 567,
  'H–Cl': 431,
  'Cl–Cl': 242,
  'F–F': 155,
  'Br–Br': 193,
  'I–I': 151
}

export interface BondTerm {
  bond: string
  count: number
  enthalpyKJ: number
}

export interface ReactionEnthalpyPreset {
  id: string
  titleZh: string
  equation: string
  contextZh: string
  broken: BondTerm[]
  formed: BondTerm[]
}

export const REACTION_ENTHALPY_PRESETS: ReactionEnthalpyPreset[] = [
  {
    id: 'phosgene',
    titleZh: '光氣合成（CO + Cl₂ → COCl₂）',
    equation: 'CO(g) + Cl₂(g) → COCl₂(g)',
    contextZh: '一氧化碳與氯氣在日光引發下反應：斷裂 1 根極強的 C≡O 參鍵與 1 根 Cl–Cl 單鍵，生成 1 根 C=O 雙鍵與 2 根 C–Cl 單鍵。',
    broken: [
      { bond: 'C≡O', count: 1, enthalpyKJ: 1072 },
      { bond: 'Cl–Cl', count: 1, enthalpyKJ: 242 }
    ],
    formed: [
      { bond: 'C=O', count: 1, enthalpyKJ: 799 },
      { bond: 'C–Cl', count: 2, enthalpyKJ: 328 }
    ]
  },
  {
    id: 'ch4-direct',
    titleZh: '天然氣轉乙烷（無氧直接偶聯）',
    equation: '2 CH₄(g) → C₂H₆(g) + H₂(g)',
    contextZh: '將兩分子甲烷直接結合成乙烷並放出氫氣：淨斷裂 2 根 C–H 鍵，淨生成 1 根 C–C 與 1 根 H–H 鍵，結果吸熱（+42 kJ），熱力學不利。',
    broken: [{ bond: 'C–H', count: 2, enthalpyKJ: 413 }],
    formed: [
      { bond: 'C–C', count: 1, enthalpyKJ: 348 },
      { bond: 'H–H', count: 1, enthalpyKJ: 436 }
    ]
  },
  {
    id: 'ch4-oxygen',
    titleZh: '天然氣轉乙烷（通入氧氣輔助）',
    equation: '2 CH₄(g) + ½ O₂(g) → C₂H₆(g) + H₂O(g)',
    contextZh: '改在氧氣存在下將副產氫轉為極穩定的 H₂O（兩根強 O–H 鍵，2×463 kJ），反應瞬間由吸熱逆轉為大幅放熱（−200.5 kJ）！',
    broken: [
      { bond: 'C–H', count: 2, enthalpyKJ: 413 },
      { bond: 'O=O', count: 0.5, enthalpyKJ: 495 }
    ],
    formed: [
      { bond: 'C–C', count: 1, enthalpyKJ: 348 },
      { bond: 'O–H', count: 2, enthalpyKJ: 463 }
    ]
  },
  {
    id: 'ncl3-decomp',
    titleZh: '三氯化氮分解（2 NCl₃ → N₂ + 3 Cl₂）',
    equation: '2 NCl₃(g) → N₂(g) + 3 Cl₂(g)',
    contextZh: 'N–Cl 鍵偏弱（200 kJ/mol），而產物 N₂ 擁有極強參鍵（941 kJ/mol），使分解過程猛烈放熱（−467 kJ），這也是含氮炸藥釋能的關鍵機制。',
    broken: [{ bond: 'N–Cl', count: 6, enthalpyKJ: 200 }],
    formed: [
      { bond: 'N≡N', count: 1, enthalpyKJ: 941 },
      { bond: 'Cl–Cl', count: 3, enthalpyKJ: 242 }
    ]
  }
]

export function calcReactionEnthalpyFromBonds(
  broken: BondTerm[],
  formed: BondTerm[]
): {
  brokenTotalKJ: number
  formedTotalKJ: number
  deltaHKJ: number
  isExothermic: boolean
} {
  const brokenTotalKJ = broken.reduce((sum, item) => sum + item.count * item.enthalpyKJ, 0)
  const formedTotalKJ = formed.reduce((sum, item) => sum + item.count * item.enthalpyKJ, 0)
  const deltaHKJ = Number((brokenTotalKJ - formedTotalKJ).toFixed(1))
  return {
    brokenTotalKJ: Number(brokenTotalKJ.toFixed(1)),
    formedTotalKJ: Number(formedTotalKJ.toFixed(1)),
    deltaHKJ,
    isExothermic: deltaHKJ < 0
  }
}
