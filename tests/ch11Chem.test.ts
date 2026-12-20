import { describe, it, expect } from 'vitest'
import {
  evaluateStateAtTP,
  calculateOctaneViscosity,
  calculateCapillaryRiseMm,
  calculateHeatingCurve,
  getStateAtHeatAdded,
  vaporPressureAtTempC,
  boilingPointAtPressureKpa,
  clausiusClapeyronDeltaHvap,
  clausiusClapeyronP2,
  evaluatePhaseDiagramPoint,
  PHASE_CHANGE_ENTHALPIES
} from '../utils/ch11Chem'

describe('ch11Chem - States of Matter & Halogens', () => {
  it('identifies room-temperature states of halogens Cl2 (gas), Br2 (liquid), I2 (solid)', () => {
    expect(evaluateStateAtTP('cl2', 298, 101.325).state).toBe('gas')
    expect(evaluateStateAtTP('br2', 298, 101.325).state).toBe('liquid')
    expect(evaluateStateAtTP('i2', 298, 101.325).state).toBe('solid')
  })

  it('liquefies propane at room temperature when pressurized', () => {
    expect(evaluateStateAtTP('c3h8', 298, 101.325).state).toBe('gas')
    expect(evaluateStateAtTP('c3h8', 298, 1200).state).toBe('liquid')
  })
})

describe('ch11Chem - Liquid Properties (Viscosity & Capillary Action)', () => {
  it('matches octane viscosity calibration at 0 °C and 40 °C and decreases with temperature', () => {
    const v0 = calculateOctaneViscosity(0)
    const v20 = calculateOctaneViscosity(20)
    const v40 = calculateOctaneViscosity(40)
    expect(v0).toBeCloseTo(7.06e-4, 6)
    expect(v40).toBeCloseTo(4.33e-4, 6)
    expect(v20).toBeLessThan(v0)
    expect(v20).toBeGreaterThan(v40)
  })

  it('computes positive capillary rise for water in glass and depression for mercury or waxed glass', () => {
    const hWaterGlass = calculateCapillaryRiseMm('water-glass', 0.5)
    const hWaterGlassNarrow = calculateCapillaryRiseMm('water-glass', 0.25)
    const hWaterWax = calculateCapillaryRiseMm('water-wax', 0.5)
    const hMercury = calculateCapillaryRiseMm('mercury-glass', 0.5)

    expect(hWaterGlass).toBeGreaterThan(25)
    expect(hWaterGlassNarrow).toBeCloseTo(hWaterGlass * 2, 1)
    expect(hWaterWax).toBeLessThan(0)
    expect(hMercury).toBeLessThan(0)
  })
})

describe('ch11Chem - Phase Changes & Heating Curves', () => {
  it('satisfies Hess law deltaHsub = deltaHfus + deltaHvap for all reference substances', () => {
    for (const item of PHASE_CHANGE_ENTHALPIES) {
      expect(item.deltaHsubKJ).toBe(item.deltaHfusKJ + item.deltaHvapKJ)
    }
  })

  it('matches 1.00 mol H2O heating curve from -25 °C to 125 °C (~56.0 kJ total)', () => {
    const curve = calculateHeatingCurve('water', 1.0, -25, 125)
    expect(curve.segments).toHaveLength(5)
    expect(curve.segments[0]!.deltaHKJ).toBeCloseTo(0.9135, 3) // AB
    expect(curve.segments[1]!.deltaHKJ).toBeCloseTo(6.01, 2)   // BC
    expect(curve.segments[2]!.deltaHKJ).toBeCloseTo(7.524, 3)  // CD
    expect(curve.segments[3]!.deltaHKJ).toBeCloseTo(40.67, 2)  // DE
    expect(curve.segments[4]!.deltaHKJ).toBeCloseTo(0.828, 3)  // EF
    expect(curve.totalHeatKJ).toBeCloseTo(55.95, 1)
  })

  it('reports constant 0 °C during ice melting plateau and 100 °C during vaporization plateau', () => {
    const curve = calculateHeatingCurve('water', 1.0, -25, 125)
    const midMelt = getStateAtHeatAdded(curve, 3.5)
    expect(midMelt.segmentId).toBe('BC')
    expect(midMelt.tempC).toBeCloseTo(0, 5)
    expect(midMelt.isPlateau).toBe(true)

    const midBoil = getStateAtHeatAdded(curve, 30.0)
    expect(midBoil.segmentId).toBe('DE')
    expect(midBoil.tempC).toBeCloseTo(100, 5)
    expect(midBoil.isPlateau).toBe(true)
  })

  it('calculates acetone heating from 273 K (-0.15 °C) to 329 K (55.85 °C) vapor', () => {
    const moles = 23.0 / 58.08
    // Heating liquid to bpC then vaporizing
    const curve = calculateHeatingCurve('acetone', moles, -0.15, 55.86)
    const liquidHeat = curve.segments.find((s) => s.id === 'CD')!.deltaHKJ
    const vapHeat = curve.segments.find((s) => s.id === 'DE')!.deltaHKJ
    expect(liquidHeat + vapHeat).toBeCloseTo(14.3, 1)
  })
})

describe('ch11Chem - Vapor Pressure & Clausius–Clapeyron', () => {
  it('returns 101.325 kPa at normal boiling points and lowers bp under reduced pressure', () => {
    expect(vaporPressureAtTempC('water', 100)).toBeCloseTo(101.325, 2)
    expect(vaporPressureAtTempC('ethanol', 78.3)).toBeCloseTo(101.325, 2)
    expect(vaporPressureAtTempC('ether', 34.6)).toBeCloseTo(101.325, 2)

    // Diethyl ether boils near ~27-28 °C at 80 kPa
    const bpEther80 = boilingPointAtPressureKpa('ether', 80)
    expect(bpEther80).toBeGreaterThan(26)
    expect(bpEther80).toBeLessThan(29)

    // Water at high-altitude city (84.3 kPa) boils around ~95 °C
    const bpWaterMountain = boilingPointAtPressureKpa('water', 84.3)
    expect(bpWaterMountain).toBeGreaterThan(94)
    expect(bpWaterMountain).toBeLessThan(96)
  })

  it('computes ΔHvap and vapor pressure accurately with two-point Clausius–Clapeyron (octane)', () => {
    // Octane: 1.86 kPa at 25 °C, 19.3 kPa at 75 °C
    const deltaH = clausiusClapeyronDeltaHvap(1.86, 25, 19.3, 75)
    expect(deltaH).toBeCloseTo(40.35, 1)

    // Round-trip P2 at 75 °C
    const p2Check = clausiusClapeyronP2(1.86, 25, 75, deltaH)
    expect(p2Check).toBeCloseTo(19.3, 1)
  })
})

describe('ch11Chem - Phase Diagrams (H2O, CO2, CH4)', () => {
  it('correctly classifies water phase diagram points including negative melting slope & supercritical', () => {
    expect(evaluatePhaseDiagramPoint('h2o', 25, 101.3).state).toBe('liquid')
    expect(evaluatePhaseDiagramPoint('h2o', -10, 101.3).state).toBe('solid')
    expect(evaluatePhaseDiagramPoint('h2o', -10, 0.05).state).toBe('gas')
    // Negative melting slope: at -1 °C and very high pressure, water melts
    expect(evaluatePhaseDiagramPoint('h2o', -1, 15000).state).toBe('liquid')
    expect(evaluatePhaseDiagramPoint('h2o', 400, 30000).state).toBe('supercritical')
  })

  it('correctly classifies CO2 phase diagram (no liquid at 101.3 kPa, supercritical above 31.1 °C & 7397 kPa)', () => {
    expect(evaluatePhaseDiagramPoint('co2', -90, 101.3).state).toBe('solid')
    expect(evaluatePhaseDiagramPoint('co2', -60, 101.3).state).toBe('gas')
    expect(evaluatePhaseDiagramPoint('co2', 0, 5000).state).toBe('liquid')
    expect(evaluatePhaseDiagramPoint('co2', 45, 12000).state).toBe('supercritical')
  })

  it('correctly classifies CH4 on Titan (-178 °C, 162 kPa) as liquid and Earth (0 °C, 101.3 kPa) as gas', () => {
    expect(evaluatePhaseDiagramPoint('ch4', -178, 162).state).toBe('liquid')
    expect(evaluatePhaseDiagramPoint('ch4', 0, 101.3).state).toBe('gas')
    expect(evaluatePhaseDiagramPoint('ch4', 0, 6000).state).toBe('supercritical')
  })
})
