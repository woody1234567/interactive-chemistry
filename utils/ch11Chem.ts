export const R_GAS_J = 8.314462618 // J/(mol·K)
export const STANDARD_PRESSURE_KPA = 101.325 // kPa (1 atm)
export const GRAVITY_M_S2 = 9.80665

// ============================================================
// 1. States of Matter & Kinetic vs. Intermolecular Balance
// ============================================================

export type MatterState = 'solid' | 'liquid' | 'gas' | 'supercritical'

export interface StateSubstance {
  id: 'cl2' | 'br2' | 'i2' | 'c3h8'
  nameZh: string
  formula: string
  molarMass: number
  mpK: number
  bpK: number
  criticalTempK: number
  criticalPressureKpa: number
  deltaHvapKJ: number
  colorHex: string
  description: string
}

export const STATES_SUBSTANCES: StateSubstance[] = [
  {
    id: 'cl2',
    nameZh: '氯氣',
    formula: 'Cl₂',
    molarMass: 70.9,
    mpK: 172,
    bpK: 239,
    criticalTempK: 417,
    criticalPressureKpa: 7991,
    deltaHvapKJ: 20.4,
    colorHex: '#84cc16',
    description: '分子較小、電子雲較不易變形，分子間分散力較弱，室溫常壓下為黃綠色氣體。'
  },
  {
    id: 'br2',
    nameZh: '溴',
    formula: 'Br₂',
    molarMass: 159.8,
    mpK: 266,
    bpK: 332,
    criticalTempK: 588,
    criticalPressureKpa: 10340,
    deltaHvapKJ: 30.0,
    colorHex: '#b91c1c',
    description: '電子數遠多於氯，分散力明顯增強，室溫常壓下足以把分子拉近形成暗紅棕色液體。'
  },
  {
    id: 'i2',
    nameZh: '碘',
    formula: 'I₂',
    molarMass: 253.8,
    mpK: 387,
    bpK: 458,
    criticalTempK: 819,
    criticalPressureKpa: 11650,
    deltaHvapKJ: 41.6,
    colorHex: '#6366f1',
    description: '鹵素中體積與電子數最大、極化率最高，室溫下分子間吸引力勝過動能，形成紫黑色晶體固體。'
  },
  {
    id: 'c3h8',
    nameZh: '丙烷（液化石油氣）',
    formula: 'C₃H₈',
    molarMass: 44.1,
    mpK: 85.5,
    bpK: 231,
    criticalTempK: 370,
    criticalPressureKpa: 4260,
    deltaHvapKJ: 18.8,
    colorHex: '#0ea5e9',
    description: '室溫常壓下為氣體，但臨界溫度（370 K）高於室溫，因此在鋼瓶中加壓至約 950 kPa 以上即可液化儲存。'
  }
]

export interface StateEvaluation {
  state: MatterState
  stateZh: string
  boilingPointAtPK: number
  kineticIndex: number // 0–100 relative visual bar
  attractionIndex: number // 0–100 relative visual bar
  summary: string
}

/**
 * Determine the physical state of a substance at a given temperature (K) and pressure (kPa).
 * Uses Clausius–Clapeyron to shift the boiling point with pressure.
 */
export function evaluateStateAtTP(
  substanceId: StateSubstance['id'],
  tempK: number,
  pressureKpa: number
): StateEvaluation {
  const sub = STATES_SUBSTANCES.find((s) => s.id === substanceId) ?? STATES_SUBSTANCES[0]!
  const safeP = Math.max(1, pressureKpa)

  // Pressure-adjusted boiling point via Clausius–Clapeyron:
  // 1/Tb = 1/Tb0 - (R / dHvap) * ln(P / P0)
  const invTb =
    1 / sub.bpK - (R_GAS_J / (sub.deltaHvapKJ * 1000)) * Math.log(safeP / STANDARD_PRESSURE_KPA)
  const bpAtP = invTb > 0 ? Math.min(sub.criticalTempK, 1 / invTb) : sub.criticalTempK

  let state: MatterState
  let stateZh: string
  let summary: string

  if (tempK >= sub.criticalTempK && safeP >= sub.criticalPressureKpa) {
    state = 'supercritical'
    stateZh = '超臨界流體'
    summary = '溫度與壓力雙雙超越臨界點，氣液界線消失，兼具氣體擴散性與液體高密度。'
  } else if (tempK < sub.mpK) {
    state = 'solid'
    stateZh = '固態（Solid）'
    summary = '分子間吸引力遠大於熱動能，粒子被鎖定在規則晶格位置上，只能原地振動。'
  } else if (tempK < bpAtP && tempK < sub.criticalTempK) {
    state = 'liquid'
    stateZh = '液態（Liquid）'
    summary = '熱動能與分子間吸引力勢均力敵，粒子緊密相鄰但仍能彼此滑動流動。'
  } else {
    state = 'gas'
    stateZh = '氣態（Gas）'
    summary = '平均動能遠超過分子間吸引力，粒子相距遙遠並高速隨機運動，可充滿整個容器。'
  }

  const kineticIndex = Math.min(100, Math.max(8, Math.round((tempK / 600) * 100)))
  // Pressure brings molecules closer, increasing effective intermolecular attraction
  const pressureBoost = Math.log10(safeP / STANDARD_PRESSURE_KPA + 1) * 18
  const baseAttraction = Math.min(92, Math.round((sub.bpK / 480) * 85 + pressureBoost))
  const attractionIndex = Math.min(100, Math.max(12, baseAttraction))

  return {
    state,
    stateZh,
    boilingPointAtPK: Number(bpAtP.toFixed(1)),
    kineticIndex,
    attractionIndex,
    summary
  }
}

export interface StatePropertyRow {
  property: string
  gas: string
  liquid: string
  solid: string
}

export const STATE_PROPERTIES_TABLE: StatePropertyRow[] = [
  {
    property: '形狀與體積',
    gas: '隨容器改變形狀與體積',
    liquid: '固定體積，隨容器底部改變形狀',
    solid: '擁有固定形狀與固定體積'
  },
  {
    property: '膨脹填充性',
    gas: '自動膨脹以充滿整個容器',
    liquid: '不會膨脹充滿容器',
    solid: '不會膨脹充滿容器'
  },
  {
    property: '可壓縮性',
    gas: '極易壓縮（粒子間空隙大）',
    liquid: '幾乎不可壓縮（凝態）',
    solid: '幾乎不可壓縮（凝態）'
  },
  {
    property: '流動性',
    gas: '極易流動',
    liquid: '可自由流動',
    solid: '不具流動性（具剛性）'
  },
  {
    property: '擴散速率',
    gas: '擴散極快',
    liquid: '擴散較慢',
    solid: '擴散極為緩慢'
  }
]

// ============================================================
// 2. Intermolecular Forces: Van der Waals, H-Bond, Ion-Dipole
// ============================================================

export interface PeriodBoilingPoint {
  period: number
  nobleGasFormula: string
  nobleGasBpK: number
  nobleGasMass: number
  halogenFormula: string
  halogenBpK: number
  halogenMass: number
}

export const HALOGEN_NOBLE_GAS_BP: PeriodBoilingPoint[] = [
  { period: 2, nobleGasFormula: 'Ne', nobleGasBpK: 27, nobleGasMass: 20.2, halogenFormula: 'F₂', halogenBpK: 85, halogenMass: 38.0 },
  { period: 3, nobleGasFormula: 'Ar', nobleGasBpK: 87, nobleGasMass: 39.9, halogenFormula: 'Cl₂', halogenBpK: 239, halogenMass: 70.9 },
  { period: 4, nobleGasFormula: 'Kr', nobleGasBpK: 121, nobleGasMass: 83.8, halogenFormula: 'Br₂', halogenBpK: 332, halogenMass: 159.8 },
  { period: 5, nobleGasFormula: 'Xe', nobleGasBpK: 166, nobleGasMass: 131.3, halogenFormula: 'I₂', halogenBpK: 458, halogenMass: 253.8 }
]

export interface PolaritySeriesItem {
  id: string
  nameZh: string
  formula: string
  mw: number
  dipoleD: number
  bpK: number
}

export const POLARITY_SERIES: PolaritySeriesItem[] = [
  { id: 'propane', nameZh: '丙烷', formula: 'CH₃CH₂CH₃', mw: 44, dipoleD: 0.1, bpK: 231 },
  { id: 'dme', nameZh: '二甲醚', formula: 'CH₃OCH₃', mw: 46, dipoleD: 1.3, bpK: 248 },
  { id: 'acetaldehyde', nameZh: '乙醛', formula: 'CH₃CHO', mw: 44, dipoleD: 2.7, bpK: 294 },
  { id: 'acetonitrile', nameZh: '乙腈', formula: 'CH₃CN', mw: 41, dipoleD: 3.9, bpK: 355 }
]

export interface HydridePoint {
  formula: string
  mw: number
  bpK: number
  hasHBond?: boolean
}

export interface HydrideGroupSeries {
  group: 14 | 15 | 16 | 17
  label: string
  color: string
  points: HydridePoint[]
}

export const GROUP_HYDRIDES_BP: HydrideGroupSeries[] = [
  {
    group: 14,
    label: '第 14 族（非極性）',
    color: '#d97706',
    points: [
      { formula: 'CH₄', mw: 16, bpK: 112 },
      { formula: 'SiH₄', mw: 32, bpK: 161 },
      { formula: 'GeH₄', mw: 77, bpK: 185 },
      { formula: 'SnH₄', mw: 123, bpK: 221 }
    ]
  },
  {
    group: 15,
    label: '第 15 族',
    color: '#2563eb',
    points: [
      { formula: 'NH₃', mw: 17, bpK: 240, hasHBond: true },
      { formula: 'PH₃', mw: 34, bpK: 185 },
      { formula: 'AsH₃', mw: 78, bpK: 211 },
      { formula: 'SbH₃', mw: 125, bpK: 256 }
    ]
  },
  {
    group: 16,
    label: '第 16 族',
    color: '#e11d48',
    points: [
      { formula: 'H₂O', mw: 18, bpK: 373, hasHBond: true },
      { formula: 'H₂S', mw: 34, bpK: 213 },
      { formula: 'H₂Se', mw: 81, bpK: 232 },
      { formula: 'H₂Te', mw: 130, bpK: 271 }
    ]
  },
  {
    group: 17,
    label: '第 17 族',
    color: '#059669',
    points: [
      { formula: 'HF', mw: 20, bpK: 293, hasHBond: true },
      { formula: 'HCl', mw: 36.5, bpK: 188 },
      { formula: 'HBr', mw: 81, bpK: 206 },
      { formula: 'HI', mw: 128, bpK: 238 }
    ]
  }
]

export interface HBondCandidate {
  id: string
  formula: string
  nameZh: string
  canHBondSelf: boolean
  bondType: string
  explanation: string
}

export const HBOND_CANDIDATES: HBondCandidate[] = [
  {
    id: 'ch4',
    formula: 'CH₄',
    nameZh: '甲烷',
    canHBondSelf: false,
    bondType: '僅有 C–H 非極性共價鍵',
    explanation: '缺乏與 N、O 或 F 直接鍵結的氫原子，也不含孤對電子，因此無法形成氫鍵。'
  },
  {
    id: 'h2nnh2',
    formula: 'H₂NNH₂',
    nameZh: '聯胺（肼）',
    canHBondSelf: true,
    bondType: '含 N–H 鍵與 N 孤對電子',
    explanation: '氫原子直接鍵結在高電負度的氮原子上，且鄰近分子的氮原子具有孤對電子，可形成強烈氫鍵。'
  },
  {
    id: 'ch3f',
    formula: 'CH₃F',
    nameZh: '氟甲烷',
    canHBondSelf: false,
    bondType: '僅有 C–F 與 C–H 鍵（無 H–F 鍵）',
    explanation: '陷阱題！雖然分子同時含有 H 和 F，但結構上 F 是接在 C 上而非直接接在 H 上，因此同類分子間無法形成氫鍵。'
  },
  {
    id: 'h2s',
    formula: 'H₂S',
    nameZh: '硫化氫',
    canHBondSelf: false,
    bondType: '含 S–H 鍵（S 電負度不夠高且體積較大）',
    explanation: '硫的電負度遠低於氧且原子半徑較大，S–H 極性不夠強，無法形成有效氫鍵，因此室溫下為氣體（沸點 −60 °C）。'
  },
  {
    id: 'ch3cooh',
    formula: 'CH₃COOH',
    nameZh: '乙酸（醋酸）',
    canHBondSelf: true,
    bondType: '含 O–H 與 C=O，可形成雙氫鍵二聚體',
    explanation: '一對乙酸分子之間能同時形成兩條氫鍵，使沸點高達 391 K，比同分子量（60 u）僅形成單氫鍵的 1-丙醇（370 K）更高。'
  }
]

export interface ImfForceSummary {
  nameZh: string
  nameEn: string
  energyRange: string
  occursIn: string
  examples: string
}

export const IMF_ENERGY_RANGES: ImfForceSummary[] = [
  {
    nameZh: '倫敦分散力',
    nameEn: 'Dispersion Forces',
    energyRange: '0.1–30 kJ/mol',
    occursIn: '所有原子與分子皆存在',
    examples: 'Ne, Ar, CH₄, I₂（分子量越大越強）'
  },
  {
    nameZh: '偶極–偶極力',
    nameEn: 'Dipole–Dipole',
    energyRange: '2–15 kJ/mol',
    occursIn: '具永久偶極的極性分子',
    examples: 'HCl, CH₃CN, CH₃CHO'
  },
  {
    nameZh: '氫鍵',
    nameEn: 'Hydrogen Bonding',
    energyRange: '10–40 kJ/mol',
    occursIn: '含 H–F、H–O 或 H–N 鍵的極性分子',
    examples: 'H₂O, NH₃, HF, CH₃CH₂OH, DNA'
  },
  {
    nameZh: '離子–偶極力',
    nameEn: 'Ion–Dipole',
    energyRange: '> 50 kJ/mol',
    occursIn: '離子化合物溶於極性溶劑',
    examples: 'NaCl 溶於 H₂O（水合離子）'
  }
]

export interface RankingChallenge {
  id: string
  title: string
  prompt: string
  items: { id: string; formula: string; bpNote: string; rank: number }[]
  explanation: string
}

export const IMF_RANKING_CHALLENGES: RankingChallenge[] = [
  {
    id: 'rank-mixed',
    title: '綜合作用力沸點排序',
    prompt: '請依「沸點由低到高」依序點選下列五種物質：',
    items: [
      { id: 'h2', formula: 'H₂', bpNote: '20 K（非極性，MW 2）', rank: 1 },
      { id: 'ne', formula: 'Ne', bpNote: '27 K（非極性，MW 20）', rank: 2 },
      { id: 'co', formula: 'CO', bpNote: '83 K（弱極性，MW 28）', rank: 3 },
      { id: 'hf', formula: 'HF', bpNote: '293 K（強氫鍵，MW 20）', rank: 4 },
      { id: 'bacl2', formula: 'BaCl₂', bpNote: '1813 K（離子鍵）', rank: 5 }
    ],
    explanation: 'BaCl₂ 為離子晶體沸點最高；MW 相近的 Ne、CO、HF 比較極性與氫鍵，得 Ne < CO < HF；H₂ 分子量最小且非極性，沸點最低。'
  },
  {
    id: 'rank-c3',
    title: '相近分子量有機物排序',
    prompt: '三者分子量約 58–60 u，請依「沸點由低到高」依序點選：',
    items: [
      { id: 'butane', formula: 'CH₃CH₂CH₂CH₃', bpNote: '−0.5 °C（僅分散力）', rank: 1 },
      { id: 'eme', formula: 'CH₃CH₂OCH₃', bpNote: '10.8 °C（分散力＋偶極力）', rank: 2 },
      { id: 'propanol', formula: 'CH₃CH₂CH₂OH', bpNote: '97.2 °C（含 O–H 氫鍵）', rank: 3 }
    ],
    explanation: '三者分子量相近（分散力相當），因此由極性與氫鍵主導：正丁烷（非極性）< 乙基甲基醚（極性但無氫鍵）< 1-丙醇（具氫鍵）。'
  }
]

// ============================================================
// 3. Select Properties of Liquids: Viscosity, Surface Tension, Capillary
// ============================================================

export interface HydrocarbonViscosity {
  carbons: number
  nameZh: string
  formula: string
  viscosityPaS: number // kg/(m·s) = Pa·s at 20 °C
}

export const HYDROCARBON_VISCOSITIES: HydrocarbonViscosity[] = [
  { carbons: 6, nameZh: '己烷 (Hexane)', formula: 'C₆H₁₄', viscosityPaS: 3.26e-4 },
  { carbons: 7, nameZh: '庚烷 (Heptane)', formula: 'C₇H₁₆', viscosityPaS: 4.09e-4 },
  { carbons: 8, nameZh: '辛烷 (Octane)', formula: 'C₈H₁₈', viscosityPaS: 5.42e-4 },
  { carbons: 9, nameZh: '壬烷 (Nonane)', formula: 'C₉H₂₀', viscosityPaS: 7.11e-4 },
  { carbons: 10, nameZh: '癸烷 (Decane)', formula: 'C₁₀H₂₂', viscosityPaS: 1.42e-3 }
]

/**
 * Compute octane viscosity (kg/(m·s)) as a function of temperature (°C) using an Arrhenius model
 * calibrated to 7.06e-4 at 0 °C and 4.33e-4 at 40 °C.
 */
export function calculateOctaneViscosity(tempC: number): number {
  const t1 = 273.15
  const t2 = 313.15
  const eta1 = 7.06e-4
  const eta2 = 4.33e-4
  // ln(eta) = A + B/T
  const b = Math.log(eta1 / eta2) / (1 / t1 - 1 / t2)
  const a = Math.log(eta1) - b / t1
  const tK = tempC + 273.15
  return Math.exp(a + b / tK)
}

export interface CapillaryScenario {
  id: 'water-glass' | 'water-wax' | 'mercury-glass'
  label: string
  liquidName: string
  surfaceName: string
  surfaceTensionJm2: number
  densityKgM3: number
  contactAngleDeg: number
  meniscusType: 'concave' | 'convex'
  dominantForce: string
  explanation: string
}

export const CAPILLARY_SCENARIOS: CapillaryScenario[] = [
  {
    id: 'water-glass',
    label: '水 ＋ 玻璃管',
    liquidName: '水（H₂O）',
    surfaceName: '極性玻璃（SiO₂）',
    surfaceTensionJm2: 0.0729,
    densityKgM3: 998,
    contactAngleDeg: 0,
    meniscusType: 'concave',
    dominantForce: '附著力 ＞ 內聚力',
    explanation: '水分子與極性玻璃壁（SiO₂）的附著力大於水分子間的內聚力，形成向上彎曲的「凹彎月面（U 型）」，表面張力將液柱向上拉升。'
  },
  {
    id: 'water-wax',
    label: '水 ＋ 塗蠟玻璃管',
    liquidName: '水（H₂O）',
    surfaceName: '非極性蠟層',
    surfaceTensionJm2: 0.0729,
    densityKgM3: 998,
    contactAngleDeg: 110,
    meniscusType: 'convex',
    dominantForce: '內聚力 ＞ 附著力',
    explanation: '管壁塗蠟後表面變為非極性，水分子寧願彼此以氫鍵相吸而不願沾附管壁，彎月面反轉為「凸面」，液面反而略低於外部。'
  },
  {
    id: 'mercury-glass',
    label: '水銀 ＋ 玻璃管',
    liquidName: '水銀（Hg）',
    surfaceName: '極性玻璃（SiO₂）',
    surfaceTensionJm2: 0.46,
    densityKgM3: 13534,
    contactAngleDeg: 140,
    meniscusType: 'convex',
    dominantForce: '內聚力 ≫ 附著力',
    explanation: '汞原子間具有極強的金屬鍵（內聚力遠大於與玻璃的附著力），形成明顯的「凸彎月面（倒 U 型）」，管內液面出現毛細下降。'
  }
]

/**
 * Calculate capillary rise/depression height in mm: h = (2 * gamma * cos(theta)) / (rho * g * r)
 */
export function calculateCapillaryRiseMm(
  scenarioId: CapillaryScenario['id'],
  radiusMm: number
): number {
  const sc = CAPILLARY_SCENARIOS.find((s) => s.id === scenarioId) ?? CAPILLARY_SCENARIOS[0]!
  const rMeters = Math.max(0.05, radiusMm) / 1000
  const thetaRad = (sc.contactAngleDeg * Math.PI) / 180
  const hMeters =
    (2 * sc.surfaceTensionJm2 * Math.cos(thetaRad)) / (sc.densityKgM3 * GRAVITY_M_S2 * rMeters)
  return Number((hMeters * 1000).toFixed(2))
}

export interface IonicLiquidRow {
  cation: string
  anion: string
  mpC: number
  decompC: number
}

export const IONIC_LIQUIDS_BMIM: IonicLiquidRow[] = [
  { cation: 'bmim⁺', anion: 'Cl⁻', mpC: 41, decompC: 254 },
  { cation: 'bmim⁺', anion: 'I⁻', mpC: -72, decompC: 265 },
  { cation: 'bmim⁺', anion: 'PF₆⁻', mpC: 10, decompC: 349 },
  { cation: 'bmim⁺', anion: 'BF₄⁻', mpC: -81, decompC: 403 }
]

// ============================================================
// 4. Phase Changes, Heating Curves & Critical Constants
// ============================================================

export interface PhaseEnthalpyComparison {
  nameZh: string
  formula: string
  deltaHfusKJ: number
  deltaHvapKJ: number
  deltaHsubKJ: number
}

export const PHASE_CHANGE_ENTHALPIES: PhaseEnthalpyComparison[] = [
  { nameZh: '丁烷', formula: 'C₄H₁₀', deltaHfusKJ: 5, deltaHvapKJ: 24, deltaHsubKJ: 29 },
  { nameZh: '乙醚', formula: 'C₂H₅OC₂H₅', deltaHfusKJ: 7, deltaHvapKJ: 29, deltaHsubKJ: 36 },
  { nameZh: '水', formula: 'H₂O', deltaHfusKJ: 6, deltaHvapKJ: 41, deltaHsubKJ: 47 },
  { nameZh: '水銀', formula: 'Hg', deltaHfusKJ: 23, deltaHvapKJ: 58, deltaHsubKJ: 81 }
]

export interface HeatingCurveSubstance {
  id: 'water' | 'acetone'
  nameZh: string
  formula: string
  molarMass: number // g/mol
  mpC: number
  bpC: number
  cSolidJgK: number // J/(g·K)
  cLiquidJgK: number
  cGasJgK: number
  deltaHfusKJmol: number
  deltaHvapKJmol: number
  defaultStartC: number
  defaultEndC: number
  minTempC: number
  maxTempC: number
}

export const HEATING_CURVE_SUBSTANCES: HeatingCurveSubstance[] = [
  {
    id: 'water',
    nameZh: '水',
    formula: 'H₂O',
    molarMass: 18.0,
    mpC: 0,
    bpC: 100,
    cSolidJgK: 2.03,
    cLiquidJgK: 4.18,
    cGasJgK: 1.84,
    deltaHfusKJmol: 6.01,
    deltaHvapKJmol: 40.67,
    defaultStartC: -25,
    defaultEndC: 125,
    minTempC: -40,
    maxTempC: 150
  },
  {
    id: 'acetone',
    nameZh: '丙酮',
    formula: 'CH₃COCH₃',
    molarMass: 58.08,
    mpC: -95.15,
    bpC: 55.85,
    cSolidJgK: 96 / 58.08,
    cLiquidJgK: 125.5 / 58.08,
    cGasJgK: 75.0 / 58.08,
    deltaHfusKJmol: 5.72,
    deltaHvapKJmol: 29.1,
    defaultStartC: -120,
    defaultEndC: 80,
    minTempC: -140,
    maxTempC: 100
  }
]

export interface HeatingSegment {
  id: 'AB' | 'BC' | 'CD' | 'DE' | 'EF'
  label: string
  phaseDesc: string
  isPhaseChange: boolean
  startHeatKJ: number
  endHeatKJ: number
  deltaHKJ: number
  startTempC: number
  endTempC: number
}

export interface HeatingCurveResult {
  substance: HeatingCurveSubstance
  moles: number
  massG: number
  segments: HeatingSegment[]
  totalHeatKJ: number
  points: { heatKJ: number; tempC: number; label?: string }[]
}

/**
 * Calculate the multi-segment heating curve from startTempC to endTempC (startTempC <= endTempC).
 */
export function calculateHeatingCurve(
  substanceId: HeatingCurveSubstance['id'],
  moles: number,
  startTempC: number,
  endTempC: number
): HeatingCurveResult {
  const sub = HEATING_CURVE_SUBSTANCES.find((s) => s.id === substanceId) ?? HEATING_CURVE_SUBSTANCES[0]!
  const n = Math.max(0.01, moles)
  const massG = n * sub.molarMass
  const tStart = Math.min(startTempC, endTempC)
  const tEnd = Math.max(startTempC, endTempC)

  const segments: HeatingSegment[] = []
  const points: { heatKJ: number; tempC: number; label?: string }[] = []
  let cumHeat = 0
  let curT = tStart
  points.push({ heatKJ: 0, tempC: curT, label: 'A' })

  // 1. Solid heating (AB)
  if (curT < sub.mpC) {
    const nextT = Math.min(tEnd, sub.mpC)
    const dH = (massG * sub.cSolidJgK * (nextT - curT)) / 1000
    segments.push({
      id: 'AB',
      label: 'AB · 固體升溫',
      phaseDesc: '固態（升溫）',
      isPhaseChange: false,
      startHeatKJ: cumHeat,
      endHeatKJ: cumHeat + dH,
      deltaHKJ: dH,
      startTempC: curT,
      endTempC: nextT
    })
    cumHeat += dH
    curT = nextT
    points.push({ heatKJ: cumHeat, tempC: curT, label: 'B' })
  }

  // 2. Melting plateau (BC)
  if (curT === sub.mpC && tEnd > sub.mpC) {
    const dH = n * sub.deltaHfusKJmol
    segments.push({
      id: 'BC',
      label: 'BC · 等溫熔化',
      phaseDesc: '固液共存（熔化）',
      isPhaseChange: true,
      startHeatKJ: cumHeat,
      endHeatKJ: cumHeat + dH,
      deltaHKJ: dH,
      startTempC: sub.mpC,
      endTempC: sub.mpC
    })
    cumHeat += dH
    points.push({ heatKJ: cumHeat, tempC: curT, label: 'C' })
  }

  // 3. Liquid heating (CD)
  if (curT < sub.bpC && tEnd > curT) {
    const nextT = Math.min(tEnd, sub.bpC)
    const dH = (massG * sub.cLiquidJgK * (nextT - curT)) / 1000
    segments.push({
      id: 'CD',
      label: 'CD · 液體升溫',
      phaseDesc: '液態（升溫）',
      isPhaseChange: false,
      startHeatKJ: cumHeat,
      endHeatKJ: cumHeat + dH,
      deltaHKJ: dH,
      startTempC: curT,
      endTempC: nextT
    })
    cumHeat += dH
    curT = nextT
    points.push({ heatKJ: cumHeat, tempC: curT, label: 'D' })
  }

  // 4. Vaporization plateau (DE)
  if (curT === sub.bpC && tEnd >= sub.bpC && tStart < sub.bpC) {
    // Include vaporization when crossing or reaching bpC from liquid if endTempC > bpC
    if (tEnd > sub.bpC) {
      const dH = n * sub.deltaHvapKJmol
      segments.push({
        id: 'DE',
        label: 'DE · 等溫汽化',
        phaseDesc: '液氣共存（沸騰汽化）',
        isPhaseChange: true,
        startHeatKJ: cumHeat,
        endHeatKJ: cumHeat + dH,
        deltaHKJ: dH,
        startTempC: sub.bpC,
        endTempC: sub.bpC
      })
      cumHeat += dH
      points.push({ heatKJ: cumHeat, tempC: curT, label: 'E' })
    }
  }

  // 5. Gas heating (EF)
  if (curT >= sub.bpC && tEnd > curT) {
    const dH = (massG * sub.cGasJgK * (tEnd - curT)) / 1000
    segments.push({
      id: 'EF',
      label: 'EF · 氣體升溫',
      phaseDesc: '氣態（蒸氣升溫）',
      isPhaseChange: false,
      startHeatKJ: cumHeat,
      endHeatKJ: cumHeat + dH,
      deltaHKJ: dH,
      startTempC: curT,
      endTempC: tEnd
    })
    cumHeat += dH
    curT = tEnd
    points.push({ heatKJ: cumHeat, tempC: curT, label: 'F' })
  }

  return {
    substance: sub,
    moles: n,
    massG,
    segments,
    totalHeatKJ: cumHeat,
    points
  }
}

export interface HeatingStateSnapshot {
  heatKJ: number
  tempC: number
  segmentId: HeatingSegment['id'] | 'START'
  phaseDesc: string
  isPlateau: boolean
  progressInSegment: number
}

export function getStateAtHeatAdded(
  curve: HeatingCurveResult,
  heatKJ: number
): HeatingStateSnapshot {
  const clamped = Math.max(0, Math.min(curve.totalHeatKJ, heatKJ))
  for (const seg of curve.segments) {
    if (clamped <= seg.endHeatKJ + 1e-9) {
      const span = Math.max(1e-9, seg.endHeatKJ - seg.startHeatKJ)
      const frac = Math.max(0, Math.min(1, (clamped - seg.startHeatKJ) / span))
      const tempC = seg.startTempC + frac * (seg.endTempC - seg.startTempC)
      return {
        heatKJ: clamped,
        tempC,
        segmentId: seg.id,
        phaseDesc: seg.phaseDesc,
        isPlateau: seg.isPhaseChange,
        progressInSegment: frac
      }
    }
  }
  const last = curve.segments[curve.segments.length - 1]
  return {
    heatKJ: clamped,
    tempC: last ? last.endTempC : curve.points[0]?.tempC ?? 0,
    segmentId: last ? last.id : 'START',
    phaseDesc: last ? last.phaseDesc : '起始狀態',
    isPlateau: last ? last.isPhaseChange : false,
    progressInSegment: 1
  }
}

export interface CriticalConstantRow {
  nameZh: string
  formula: string
  tcK: number
  pcMPa: number
  imfNote: string
}

export const CRITICAL_CONSTANTS: CriticalConstantRow[] = [
  { nameZh: '氮氣', formula: 'N₂', tcK: 126.1, pcMPa: 3.39, imfNote: '微弱分散力' },
  { nameZh: '氧氣', formula: 'O₂', tcK: 154.4, pcMPa: 5.04, imfNote: '微弱分散力（室溫無法加壓液化）' },
  { nameZh: '甲烷', formula: 'CH₄', tcK: 190.0, pcMPa: 4.6, imfNote: '非極性分散力' },
  { nameZh: '二氧化碳', formula: 'CO₂', tcK: 304.3, pcMPa: 7.4, imfNote: '31.1 °C 即達超臨界流體，常用於綠色萃取' },
  { nameZh: '丙烷', formula: 'C₃H₈', tcK: 370.0, pcMPa: 4.26, imfNote: '較強分散力，室溫可加壓液化' },
  { nameZh: '氨', formula: 'NH₃', tcK: 405.6, pcMPa: 11.3, imfNote: '具氫鍵，Tc 明顯升高' },
  { nameZh: '水', formula: 'H₂O', tcK: 647.6, pcMPa: 22.06, imfNote: '強氫鍵網絡，臨界溫度與壓力最高' }
]

// ============================================================
// 5. Vapor Pressure & Clausius–Clapeyron Equation
// ============================================================

export interface VaporPressureLiquid {
  id: 'ether' | 'ethanol' | 'water' | 'glycol'
  nameZh: string
  formula: string
  normalBpC: number
  deltaHvapKJmol: number
  colorHex: string
  imfSummary: string
}

export const VAPOR_PRESSURE_LIQUIDS: VaporPressureLiquid[] = [
  {
    id: 'ether',
    nameZh: '乙醚',
    formula: 'C₂H₅OC₂H₅',
    normalBpC: 34.6,
    deltaHvapKJmol: 27.2,
    colorHex: '#e11d48',
    imfSummary: '僅分散力與微弱偶極力，極易揮發'
  },
  {
    id: 'ethanol',
    nameZh: '乙醇（酒精）',
    formula: 'CH₃CH₂OH',
    normalBpC: 78.3,
    deltaHvapKJmol: 38.56,
    colorHex: '#d97706',
    imfSummary: '具單一 –OH 氫鍵與分散力'
  },
  {
    id: 'water',
    nameZh: '水',
    formula: 'H₂O',
    normalBpC: 100.0,
    deltaHvapKJmol: 40.67,
    colorHex: '#0d9488',
    imfSummary: '強立體氫鍵網絡，低揮發性'
  },
  {
    id: 'glycol',
    nameZh: '乙二醇',
    formula: 'HOCH₂CH₂OH',
    normalBpC: 197.3,
    deltaHvapKJmol: 56.9,
    colorHex: '#6366f1',
    imfSummary: '雙 –OH 形成多重氫鍵，揮發性極低'
  }
]

/**
 * Compute vapor pressure (kPa) at temperature tempC using Clausius–Clapeyron anchored at normal boiling point (101.325 kPa).
 */
export function vaporPressureAtTempC(
  liquidId: VaporPressureLiquid['id'],
  tempC: number
): number {
  const liq = VAPOR_PRESSURE_LIQUIDS.find((l) => l.id === liquidId) ?? VAPOR_PRESSURE_LIQUIDS[2]!
  const t1K = liq.normalBpC + 273.15
  const t2K = tempC + 273.15
  const exponent = -(liq.deltaHvapKJmol * 1000 / R_GAS_J) * (1 / t2K - 1 / t1K)
  return STANDARD_PRESSURE_KPA * Math.exp(exponent)
}

/**
 * Compute boiling point (°C) at a given external pressure (kPa).
 */
export function boilingPointAtPressureKpa(
  liquidId: VaporPressureLiquid['id'],
  externalPressureKpa: number
): number {
  const liq = VAPOR_PRESSURE_LIQUIDS.find((l) => l.id === liquidId) ?? VAPOR_PRESSURE_LIQUIDS[2]!
  const safeP = Math.max(0.5, externalPressureKpa)
  const t1K = liq.normalBpC + 273.15
  const invT2 = 1 / t1K - (R_GAS_J / (liq.deltaHvapKJmol * 1000)) * Math.log(safeP / STANDARD_PRESSURE_KPA)
  return 1 / invT2 - 273.15
}

/**
 * Two-point Clausius–Clapeyron: calculate ΔHvap (kJ/mol) from (P1, T1) and (P2, T2).
 */
export function clausiusClapeyronDeltaHvap(
  p1Kpa: number,
  t1C: number,
  p2Kpa: number,
  t2C: number
): number {
  const t1K = t1C + 273.15
  const t2K = t2C + 273.15
  const lnRatio = Math.log(p1Kpa / p2Kpa)
  const invDiff = 1 / t1K - 1 / t2K
  const deltaH_J = (-R_GAS_J * lnRatio) / invDiff
  return deltaH_J / 1000
}

/**
 * Two-point Clausius–Clapeyron: predict P2 (kPa) at T2 (°C) given P1, T1, and ΔHvap (kJ/mol).
 */
export function clausiusClapeyronP2(
  p1Kpa: number,
  t1C: number,
  t2C: number,
  deltaHvapKJmol: number
): number {
  const t1K = t1C + 273.15
  const t2K = t2C + 273.15
  const exponent = -(deltaHvapKJmol * 1000 / R_GAS_J) * (1 / t2K - 1 / t1K)
  return p1Kpa * Math.exp(exponent)
}

/**
 * Normalized Maxwell–Boltzmann-like kinetic energy distribution for surface molecules.
 */
export function kineticEnergyDensity(ke: number, tempK: number): number {
  const scale = Math.max(0.4, tempK / 300)
  const x = Math.max(0, ke) / scale
  // Gamma(k=2) style curve: x * exp(-x) normalized by scale
  return (x * Math.exp(-x)) / scale
}

// ============================================================
// 6. Phase Diagrams (H2O, CO2, CH4)
// ============================================================

export interface PhaseDiagramSubstance {
  id: 'h2o' | 'co2' | 'ch4'
  nameZh: string
  formula: string
  tripleTempC: number
  triplePressureKpa: number
  criticalTempC: number
  criticalPressureKpa: number
  normalTransitionLabel: string
  normalMpOrSubC: number
  normalBpC: number | null // null for CO2 (sublimes at 1 atm)
  meltingSlopeNegative: boolean
  tMinC: number
  tMaxC: number
  logPMin: number // log10(kPa)
  logPMax: number // log10(kPa)
  deltaHsubKJ: number
  deltaHvapKJ: number
  presets: { id: string; label: string; tempC: number; pressureKpa: number; story: string }[]
}

export const PHASE_DIAGRAM_SUBSTANCES: PhaseDiagramSubstance[] = [
  {
    id: 'h2o',
    nameZh: '水',
    formula: 'H₂O',
    tripleTempC: 0.01,
    triplePressureKpa: 0.611,
    criticalTempC: 374.4,
    criticalPressureKpa: 22058,
    normalTransitionLabel: '正常熔點 0.0 °C · 正常沸點 100.0 °C',
    normalMpOrSubC: 0,
    normalBpC: 100,
    meltingSlopeNegative: true,
    tMinC: -100,
    tMaxC: 450,
    logPMin: -2,
    logPMax: 5,
    deltaHsubKJ: 51.0,
    deltaHvapKJ: 40.67,
    presets: [
      { id: 'room', label: '室溫常壓液態水', tempC: 25, pressureKpa: 101.3, story: '日常生活中的液態水（25 °C, 101.3 kPa）。' },
      { id: 'triple', label: '三相點共存', tempC: 0.01, pressureKpa: 0.611, story: '冰、液態水與水蒸氣在 0.01 °C、0.611 kPa 下三態同時達動態平衡。' },
      { id: 'freeze-dry', label: '冷凍乾燥昇華', tempC: -10, pressureKpa: 0.1, story: '壓力低於三相點（0.611 kPa）時液態不穩定，冰直接昇華為水蒸氣，保留食物結構與風味。' },
      { id: 'ice-skate', label: '高壓冰面熔化', tempC: -1, pressureKpa: 15000, story: '水的熔化曲線向左傾斜（負斜率），施加極高壓力能降低冰的熔點使其暫時融化成水膜。' },
      { id: 'supercritical', label: '超臨界水', tempC: 400, pressureKpa: 30000, story: '超過 374.4 °C 與 22.06 MPa 後進入超臨界流體區，氣液界線消失。' }
    ]
  },
  {
    id: 'co2',
    nameZh: '二氧化碳',
    formula: 'CO₂',
    tripleTempC: -56.4,
    triplePressureKpa: 517.8,
    criticalTempC: 31.1,
    criticalPressureKpa: 7396.7,
    normalTransitionLabel: '常壓無液態 · 正常昇華點 −78.5 °C',
    normalMpOrSubC: -78.5,
    normalBpC: null,
    meltingSlopeNegative: false,
    tMinC: -120,
    tMaxC: 100,
    logPMin: 0,
    logPMax: 5,
    deltaHsubKJ: 25.2,
    deltaHvapKJ: 16.5,
    presets: [
      { id: 'dry-ice', label: '乾冰常壓昇華', tempC: -78.5, pressureKpa: 101.3, story: 'CO₂ 三相點高達 517.8 kPa（約 5.1 atm），因此在 101.3 kPa 大氣壓下乾冰直接昇華，不會產生液體。' },
      { id: 'liquid-co2', label: '滅火器液態 CO₂', tempC: 10, pressureKpa: 5000, story: '高於三相點壓力且低於臨界溫度（31.1 °C）時，CO₂ 可穩定以液態儲存於鋼瓶內。' },
      { id: 'sc-co2', label: '超臨界 CO₂ 萃取', tempC: 45, pressureKpa: 12000, story: '僅需溫和的 31.1 °C 與 7.40 MPa 即成超臨界流體，廣泛用於無咖啡因咖啡豆與天然精油萃取。' },
      { id: 'room-gas', label: '室溫氣態 CO₂', tempC: 25, pressureKpa: 101.3, story: '室溫常壓下為氣態二氧化碳。' }
    ]
  },
  {
    id: 'ch4',
    nameZh: '甲烷',
    formula: 'CH₄',
    tripleTempC: -182.5,
    triplePressureKpa: 11.7,
    criticalTempC: -82.6,
    criticalPressureKpa: 4599,
    normalTransitionLabel: '正常熔點 −182.5 °C · 正常沸點 −161.5 °C',
    normalMpOrSubC: -182.5,
    normalBpC: -161.5,
    meltingSlopeNegative: false,
    tMinC: -210,
    tMaxC: 20,
    logPMin: -2,
    logPMax: 5,
    deltaHsubKJ: 9.7,
    deltaHvapKJ: 8.2,
    presets: [
      { id: 'titan', label: '土衛六泰坦表面', tempC: -178, pressureKpa: 162, story: '泰坦表面溫度約 −178 °C、氣壓 162 kPa，恰好落在甲烷的液態區且鄰近三相點，形成甲烷湖泊與降雨！' },
      { id: 'earth-gas', label: '地球室溫常壓', tempC: 0, pressureKpa: 101.3, story: '0 °C 與 101.3 kPa 遠高於臨界溫度（−82.6 °C），因此天然氣主成分甲烷在地球室溫為氣體。' },
      { id: 'compress-sc', label: '0 °C 加壓變超臨界', tempC: 0, pressureKpa: 6000, story: '在 0 °C（高於 Tc）不斷加壓，甲烷不會液化，而是直接由氣體過渡為超臨界流體。' }
    ]
  }
]

/**
 * Compute phase boundary pressure (kPa) along sublimation or vaporization curves for a phase diagram substance.
 */
export function phaseBoundaryPressureKpa(
  sub: PhaseDiagramSubstance,
  tempC: number,
  branch: 'sublimation' | 'vaporization'
): number {
  const tTripleK = sub.tripleTempC + 273.15
  const tK = tempC + 273.15
  if (branch === 'sublimation') {
    const expTerm = -(sub.deltaHsubKJ * 1000 / R_GAS_J) * (1 / tK - 1 / tTripleK)
    return sub.triplePressureKpa * Math.exp(expTerm)
  }
  // Vaporization: calibrate effective slope between triple point and critical point so it hits both exactly
  const tCritK = sub.criticalTempC + 273.15
  const effSlope =
    Math.log(sub.criticalPressureKpa / sub.triplePressureKpa) / (1 / tTripleK - 1 / tCritK)
  return sub.triplePressureKpa * Math.exp(effSlope * (1 / tTripleK - 1 / tK))
}

/**
 * Compute melting temperature (°C) at a given pressure (kPa) above triple point.
 */
export function meltingTempAtPressureC(sub: PhaseDiagramSubstance, pressureKpa: number): number {
  const logRatio = Math.max(0, Math.log10(Math.max(sub.triplePressureKpa, pressureKpa) / sub.triplePressureKpa))
  if (sub.meltingSlopeNegative) {
    // Water: melting point decreases slightly as pressure increases
    return sub.tripleTempC - logRatio * 1.2
  }
  // Typical substances (CO2, CH4): melting point increases slightly with pressure (nearly vertical)
  return sub.tripleTempC + logRatio * 1.8
}

export function evaluatePhaseDiagramPoint(
  substanceId: PhaseDiagramSubstance['id'],
  tempC: number,
  pressureKpa: number
): { state: MatterState; stateZh: string; detail: string } {
  const sub = PHASE_DIAGRAM_SUBSTANCES.find((s) => s.id === substanceId) ?? PHASE_DIAGRAM_SUBSTANCES[0]!
  const safeP = Math.max(0.01, pressureKpa)

  if (tempC >= sub.criticalTempC && safeP >= sub.criticalPressureKpa) {
    return {
      state: 'supercritical',
      stateZh: '超臨界流體（Supercritical Fluid）',
      detail: `溫度（${tempC.toFixed(1)} °C ≥ ${sub.criticalTempC} °C）與壓力（${safeP.toFixed(1)} kPa ≥ ${sub.criticalPressureKpa} kPa）均超越臨界點。`
    }
  }

  if (safeP < sub.triplePressureKpa) {
    const pSub = phaseBoundaryPressureKpa(sub, tempC, 'sublimation')
    if (safeP >= pSub) {
      return {
        state: 'solid',
        stateZh: '固態（Solid）',
        detail: `低於三相點壓力（${sub.triplePressureKpa} kPa），若等壓升溫將直接昇華為氣體。`
      }
    }
    return {
      state: 'gas',
      stateZh: '氣態（Gas）',
      detail: `位於昇華曲線右側的低壓氣態區。`
    }
  }

  // Above triple point pressure
  const tMelt = meltingTempAtPressureC(sub, safeP)
  if (tempC < tMelt) {
    return {
      state: 'solid',
      stateZh: '固態（Solid）',
      detail: sub.meltingSlopeNegative
        ? '位於熔化曲線左側固態區；因水的熔化線呈負斜率，大幅加壓可促使冰融化。'
        : '位於熔化曲線左側固態區；加壓會提高熔點，使固態更穩定。'
    }
  }

  if (tempC < sub.criticalTempC) {
    const pVap = phaseBoundaryPressureKpa(sub, tempC, 'vaporization')
    if (safeP >= pVap) {
      return {
        state: 'liquid',
        stateZh: '液態（Liquid）',
        detail: '位於熔化曲線與蒸氣壓曲線之間的穩定液態區。'
      }
    }
  }

  return {
    state: 'gas',
    stateZh: '氣態（Gas）',
    detail: '位於蒸氣壓曲線下方／右側，為氣態（若高於臨界溫度，單靠加壓將直接進入超臨界流體而不會液化）。'
  }
}

// ============================================================
// 7. Liquid Crystals
// ============================================================

export type LiquidCrystalPhaseId = 'isotropic' | 'nematic' | 'smecticA' | 'smecticC' | 'cholesteric'

export interface LiquidCrystalPhaseInfo {
  id: LiquidCrystalPhaseId
  nameZh: string
  nameEn: string
  orderLevel: number // 1 (lowest) to 4 (highest)
  tempRank: string
  description: string
  application: string
}

export const LIQUID_CRYSTAL_PHASES: LiquidCrystalPhaseInfo[] = [
  {
    id: 'isotropic',
    nameZh: '一般液態（等向性液體）',
    nameEn: 'Isotropic Liquid',
    orderLevel: 1,
    tempRank: '最高溫（> 澄清點）',
    description: '分子完全隨機取向、沒有任何長程方向性或層狀排列，外觀清澈透明。',
    application: '超過液晶上限溫度後失去光學調控能力（例如高溫下螢幕變黑）。'
  },
  {
    id: 'nematic',
    nameZh: '向列型液晶',
    nameEn: 'Nematic Phase',
    orderLevel: 2,
    tempRank: '較高溫液晶相',
    description: '棒狀分子的長軸大致朝同一方向排列，但分子末端未對齊，也沒有形成分層。',
    application: '扭轉向列型液晶顯示器（TN-LCD），廣泛用於手錶、計算機與電腦螢幕。'
  },
  {
    id: 'smecticA',
    nameZh: '近晶 A 型液晶',
    nameEn: 'Smectic A Phase',
    orderLevel: 3,
    tempRank: '較低溫液晶相',
    description: '分子除了長軸互相平行外，末端也對齊成一層一層的平面，且分子長軸「垂直」於層平面。',
    application: '高度有序且黏度較高，常見於剛熔化後的低溫液晶區間。'
  },
  {
    id: 'smecticC',
    nameZh: '近晶 C 型液晶',
    nameEn: 'Smectic C Phase',
    orderLevel: 3,
    tempRank: '較低溫液晶相',
    description: '與近晶 A 型同樣排成清楚的層狀結構，但分子長軸相對於層平面呈現固定「傾斜」角度。',
    application: '具鐵電特性時可用於超高速光學開關與微型顯示器。'
  },
  {
    id: 'cholesteric',
    nameZh: '膽固醇型液晶（手性向列型）',
    nameEn: 'Cholesteric Phase',
    orderLevel: 4,
    tempRank: '螺旋有序液晶相',
    description: '每一層內部分子如向列型平行排列，但相鄰層的指向會依固定角度旋轉，堆疊出螺旋週期結構。',
    application: '對溫度與壓力極敏感會改變反射光顏色，用於額溫貼、電路熱點偵測與低耗電電子紙。'
  }
]

export interface LiquidCrystalCandidate {
  id: string
  nameZh: string
  formulaLabel: string
  isLiquidCrystal: boolean
  features: string[]
  explanation: string
}

export const LIQUID_CRYSTAL_CANDIDATES: LiquidCrystalCandidate[] = [
  {
    id: 'branched-alkane',
    nameZh: '支鏈烷烴（3,3-二甲基戊烷）',
    formulaLabel: 'CH₃CH₂–C(CH₃)₂–CH₂CH₃',
    isLiquidCrystal: false,
    features: ['全單鍵（柔性、易旋轉）', '高度支鏈化', '非極性'],
    explanation: '缺乏雙鍵或苯環提供剛性，且碳鏈具支鏈又無極性基團幫助對齊，無法形成液晶相。'
  },
  {
    id: 'azo-ester',
    nameZh: '剛性偶氮苯酯類',
    formulaLabel: 'CH₃CH₂–Ph–N=N–Ph–COOCH₃',
    isLiquidCrystal: true,
    features: ['細長棒狀骨架', '雙鍵與苯環提供剛性與平面堆疊', '極性酯基產生偶極對齊'],
    explanation: '完全符合液晶分子三大要件：細長棒狀外型、剛性芳香環與 N=N 雙鍵、加上極性 –COOCH₃ 基團協助偶極–偶極排列！'
  },
  {
    id: 'ionic-salt',
    nameZh: '苯乙酸鈉（離子鹽）',
    formulaLabel: 'Ph–CH₂–COO⁻ Na⁺',
    isLiquidCrystal: false,
    features: ['離子鍵主導', '高熔點晶體', '缺乏細長剛性棒狀結構'],
    explanation: '離子化合物以極強靜電力緊密鎖定在三維晶格中，熔點過高且不具細長棒狀液晶特徵。'
  }
]
