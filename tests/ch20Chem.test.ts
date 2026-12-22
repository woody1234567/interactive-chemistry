import { describe, expect, it } from 'vitest'
import {
  BATTERY_SYSTEMS,
  CORROSION_PROTECTION_CASES,
  ELECTROLYSIS_PRESETS,
  FARADAY_C_PER_MOL,
  HALF_REACTION_PRESETS,
  REDOX_REACTION_EXAMPLES,
  STANDARD_REDUCTION_POTENTIALS,
  VOLTAIC_CELL_PRESETS,
  buildSpontaneousCell,
  calculateConcentrationCellE,
  calculateDeltaGkJFromE,
  calculateE0FromK,
  calculateFaradayElectrolysis,
  calculateKFromE0,
  calculateLog10KFromE0,
  calculateMaxElectricalWork,
  calculateMembranePotentialMv,
  calculateNernstE,
  calculatePhFromZnH2Cell,
  calculateSeriesPackVoltage,
  calculateStandardCellPotential,
  calculateTimeForMassSeconds,
  classifyOxidationChange,
  energyDensityToSvgPoint,
  evaluateIronCorrosion,
  formatOxidationNumber,
  generateNernstCurvePoints,
  potentialToSvgY,
  scaleRedoxThermodynamics
} from '../utils/ch20Chem'

describe('ch20Chem: 20-1 & 20-2 redox & half-reactions', () => {
  it('formats oxidation numbers and classifies oxidation/reduction changes', () => {
    expect(formatOxidationNumber(2)).toBe('+2')
    expect(formatOxidationNumber(-2)).toBe('−2')
    expect(formatOxidationNumber(0)).toBe('0')

    expect(classifyOxidationChange(0, 2).process).toBe('oxidation')
    expect(classifyOxidationChange(4, 2).process).toBe('reduction')
    expect(classifyOxidationChange(-2, -2).process).toBe('none')
    expect(REDOX_REACTION_EXAMPLES.length).toBeGreaterThanOrEqual(4)
  })

  it('provides balanced acidic and basic half-reaction presets', () => {
    expect(HALF_REACTION_PRESETS).toHaveLength(3)
    expect(HALF_REACTION_PRESETS.some((p) => p.medium === 'acidic')).toBe(true)
    expect(HALF_REACTION_PRESETS.some((p) => p.medium === 'basic')).toBe(true)
    for (const preset of HALF_REACTION_PRESETS) {
      expect(preset.steps).toHaveLength(5)
    }
  })
})

describe('ch20Chem: 20-3 & 20-4 voltaic cells & standard reduction potentials', () => {
  it('computes standard cell potentials accurately (Zn–Cu, Cr2O7–I, Cd–Sn)', () => {
    expect(VOLTAIC_CELL_PRESETS).toHaveLength(4)
    expect(calculateStandardCellPotential(0.34, -0.76)).toBeCloseTo(1.10, 2)
    expect(calculateStandardCellPotential(1.33, 0.54)).toBeCloseTo(0.79, 2)
    expect(calculateStandardCellPotential(-0.14, -0.40)).toBeCloseTo(0.26, 2)
  })

  it('builds a spontaneous voltaic cell regardless of half-cell argument order', () => {
    const zn = STANDARD_REDUCTION_POTENTIALS.find((h) => h.id === 'zn')!
    const cu = STANDARD_REDUCTION_POTENTIALS.find((h) => h.id === 'cu')!
    const cell = buildSpontaneousCell(zn, cu)
    expect(cell.cathode.id).toBe('cu')
    expect(cell.anode.id).toBe('zn')
    expect(cell.e0Cell).toBeCloseTo(1.10, 2)
    expect(cell.electronsTransferred).toBe(2)

    const al = STANDARD_REDUCTION_POTENTIALS.find((h) => h.id === 'al')!
    const ag = STANDARD_REDUCTION_POTENTIALS.find((h) => h.id === 'ag')!
    const cell2 = buildSpontaneousCell(al, ag)
    expect(cell2.electronsTransferred).toBe(3)
    expect(cell2.e0Cell).toBeCloseTo(2.46, 2)
  })

  it('maps potentials to SVG Y coordinates monotonically', () => {
    const yHigh = potentialToSvgY(2.87)
    const yZero = potentialToSvgY(0)
    const yLow = potentialToSvgY(-3.05)
    expect(yHigh).toBeLessThan(yZero)
    expect(yZero).toBeLessThan(yLow)
  })
})

describe('ch20Chem: 20-5 free energy, equilibrium constant & electrical work', () => {
  it('verifies Sample Exercise 20.10 (4 Ag + O2 + 4 H+ -> 4 Ag+ + 2 H2O, n=4 vs n=2)', () => {
    // E° = 1.23 - 0.80 = 0.43 V
    const dg4 = calculateDeltaGkJFromE(4, 0.43)
    expect(dg4).toBeCloseTo(-165.95, 1) // textbook rounds to -170 kJ/mol with 2 sig figs
    const logK4 = calculateLog10KFromE0(4, 0.43, 298)
    expect(logK4).toBeCloseTo(29.1, 0)

    const scaled = scaleRedoxThermodynamics(0.43, 4, 0.5, 298)
    expect(scaled.e0V).toBe(0.43) // intensive
    expect(scaled.n).toBe(2)
    expect(scaled.deltaGkJ).toBeCloseTo(dg4 / 2, 2)
    expect(scaled.log10K).toBeCloseTo(logK4 / 2, 2)
  })

  it('round-trips E° <-> K and calculates maximum electrical work', () => {
    const k = calculateKFromE0(2, 0.16, 298)
    const e0Back = calculateE0FromK(2, k, 298)
    expect(e0Back).toBeCloseTo(0.16, 4)

    // 1 mol Zn-Cu at 1.10 V => -2 * 96485 * 1.10 = -212.267 kJ
    const work = calculateMaxElectricalWork(1, 2, 1.10)
    expect(work.workKj).toBeCloseTo(-212.27, 1)
    expect(work.workKwh).toBeCloseTo(212267 / 3.6e6, 5)
  })
})

describe('ch20Chem: 20-6 Nernst equation & concentration cells', () => {
  it('verifies textbook Zn–Cu nonstandard example and Sample Exercise 20.11', () => {
    // Zn–Cu with [Zn2+] = 0.050 M, [Cu2+] = 5.0 M => Q = 0.01 => E = 1.16 V
    const eZnCu = calculateNernstE(1.10, 2, 0.05 / 5.0, 298)
    expect(eZnCu).toBeCloseTo(1.159, 2)

    // Sample Exercise 20.11: E° = 0.79 V, n = 6, Q = 5.0e-11 => E = 0.89 V
    const eCr = calculateNernstE(0.79, 6, 5.0e-11, 298)
    expect(eCr).toBeCloseTo(0.89, 2)
  })

  it('verifies Ni2+ concentration cell (0.001 M vs 1.00 M -> +0.089 V) and cardiac K+ potential (-94 mV)', () => {
    const conc = calculateConcentrationCellE(2, 1.0e-3, 1.0, 298)
    expect(conc.anodeSide).toBe('left')
    expect(conc.cathodeSide).toBe('right')
    expect(conc.eCellV).toBeCloseTo(0.089, 2)

    const eq = calculateConcentrationCellE(2, 0.5, 0.5, 298)
    expect(eq.eCellV).toBe(0)
    expect(eq.anodeSide).toBe('equilibrium')

    const cardiacMv = calculateMembranePotentialMv(135, 4, 37, 1)
    expect(cardiacMv).toBeCloseTo(-94, 0)
  })

  it('verifies Sample Exercise 20.12 (Zn–H2 pH calculation) and Nernst curve generation', () => {
    const res = calculatePhFromZnH2Cell(0.45, 1.0, 1.0, 298)
    expect(res.pH).toBeCloseTo(5.24, 1) // exact 0.76 - 0.05915*pH = 0.45 => pH = 0.31/0.05915 = 5.24
    const pts = generateNernstCurvePoints(1.10, 2)
    expect(pts).toHaveLength(25)
    expect(pts[0]!.eCell).toBeGreaterThan(pts[pts.length - 1]!.eCell)
  })
})

describe('ch20Chem: 20-7, 20-8, 20-9 batteries, corrosion & electrolysis', () => {
  it('computes series battery voltages and SVG coordinates', () => {
    expect(BATTERY_SYSTEMS).toHaveLength(6)
    expect(calculateSeriesPackVoltage(2.05, 6)).toBeCloseTo(12.3, 1)
    const pt = energyDensityToSvgPoint(185, 310)
    expect(pt.x).toBeGreaterThan(52)
    expect(pt.y).toBeLessThan(200)
  })

  it('evaluates cathodic protection and pH > 9 corrosion suppression', () => {
    expect(CORROSION_PROTECTION_CASES).toHaveLength(5)
    const znProtected = evaluateIronCorrosion(4.0, 'high', 'galvanized-zn')
    expect(znProtected.ironProtected).toBe(true)
    expect(znProtected.corrosionIndex).toBe(0)

    const alkaline = evaluateIronCorrosion(10.0, 'medium', 'bare-fe')
    expect(alkaline.ironProtected).toBe(true)

    const tinScratched = evaluateIronCorrosion(4.0, 'high', 'tin-plated')
    expect(tinScratched.ironProtected).toBe(false)
    expect(tinScratched.corrosionIndex).toBeGreaterThan(70)
  })

  it('verifies Sample Exercise 20.14 (Al electrolysis: 10.0 A, 1.00 h -> 3.36 g Al) and Cr plating time', () => {
    expect(ELECTROLYSIS_PRESETS).toHaveLength(4)
    const alRes = calculateFaradayElectrolysis({
      currentA: 10.0,
      timeSeconds: 3600,
      electronsPerMol: 3,
      molarMassGPerMol: 27.0
    })
    expect(alRes.chargeC).toBe(36000)
    expect(alRes.molesElectrons).toBeCloseTo(36000 / FARADAY_C_PER_MOL, 4)
    expect(alRes.massGrams).toBeCloseTo(3.36, 2)

    // Practice Exercise 20.14: 1.0 g Cr from CrCl3 at 1.5 A => ~62 min
    const crTimeSec = calculateTimeForMassSeconds({
      targetMassG: 1.0,
      currentA: 1.5,
      electronsPerMol: 3,
      molarMassGPerMol: 52.0
    })
    expect(crTimeSec / 60).toBeCloseTo(61.85, 1)
  })
})
