import { describe, it, expect } from 'vitest'
import {
  N2O4_EXPERIMENTS_100C,
  calculateKcFromN2O4,
  simulateN2O4Equilibrium,
  convertKcToKp,
  convertKpToKc,
  particleBoxCountsFromLogK,
  classifyMagnitudeOfK,
  manipulateK,
  combineK,
  compareQandK,
  reactionQuotientHaber,
  reactionQuotientHI,
  solveH2I2FromEqHI,
  solveH2I2Quadratic,
  solveWaterGasEquilibrium,
  vantHoffK,
  cobaltComplexState,
  arrheniusRatio,
  generatePerturbationSeries,
  interpolateHaberYield,
  noFormationKp
} from '../utils/ch15Chem'

describe('ch15Chem utilities', () => {
  it('reproduces consistent Kc across all four N2O4/NO2 experiments at 100 °C', () => {
    for (const row of N2O4_EXPERIMENTS_100C) {
      const kc = calculateKcFromN2O4(row.eqN2O4, row.eqNO2)
      expect(kc).toBeCloseTo(0.212, 2)
    }
  })

  it('converges to the same dynamic equilibrium ratio regardless of starting side', () => {
    const fromReactant = simulateN2O4Equilibrium(0.5, 0, 0.4, 0.8, 15, 200)
    const fromProduct = simulateN2O4Equilibrium(0, 1.0, 0.4, 0.8, 15, 200)
    expect(fromReactant.kc).toBeCloseTo(0.5, 5)
    expect(fromReactant.eqN2O4).toBeCloseTo(fromProduct.eqN2O4, 4)
    expect(fromReactant.eqNO2).toBeCloseTo(fromProduct.eqNO2, 4)
    const last = fromReactant.points[fromReactant.points.length - 1]!
    expect(last.rateF).toBeCloseTo(last.rateR, 2)
  })

  it('converts accurately between Kc and Kp in bar, atm, and kPa', () => {
    // Haber: N2 + 3 H2 ⇌ 2 NH3, Kc = 9.60 at 300 °C (573.15 K), Δn = -2
    const kpBar = convertKcToKp(9.6, 573.15, -2, 'bar')
    expect(kpBar).toBeCloseTo(4.23e-3, 4)
    expect(convertKpToKc(kpBar, 573.15, -2, 'bar')).toBeCloseTo(9.6, 5)

    // Δn = 0 => Kp === Kc regardless of unit or temperature
    expect(convertKcToKp(0.022, 763, 0, 'bar')).toBeCloseTo(0.022, 6)
    expect(convertKcToKp(0.022, 763, 0, 'atm')).toBeCloseTo(0.022, 6)
    expect(convertKcToKp(0.022, 763, 0, 'kPa')).toBeCloseTo(0.022, 6)
  })

  it('classifies magnitude of K and computes particle counts', () => {
    expect(classifyMagnitudeOfK(4.56e9).position).toBe('right')
    expect(classifyMagnitudeOfK(1e-5).position).toBe('left')
    expect(classifyMagnitudeOfK(1.5).position).toBe('balanced')

    const mid = particleBoxCountsFromLogK(0, 24)
    expect(mid.reactants).toBe(12)
    expect(mid.products).toBe(12)
  })

  it('manipulates and combines equilibrium constants correctly', () => {
    // Reverse N2O4 ⇌ 2 NO2 (Kc = 0.212) -> 4.72
    expect(manipulateK(0.212, true, 1)).toBeCloseTo(4.717, 2)
    // Scale by 2 -> 0.212^2 = 0.0449
    expect(manipulateK(0.212, false, 2)).toBeCloseTo(0.0449, 4)
    // Combine HF & H2C2O4: (6.8e-4)^2 * (1 / 3.8e-6) ≈ 0.122
    const k1 = manipulateK(6.8e-4, false, 2)
    const k2 = manipulateK(3.8e-6, true, 1)
    expect(combineK([k1, k2])).toBeCloseTo(0.1217, 3)
  })

  it('predicts reaction direction via Q vs K', () => {
    // Haber: Kc = 0.105, [N2]=1, [H2]=2, [NH3]=2 -> Qc = 0.500 > 0.105 (shift left)
    const qHaber = reactionQuotientHaber(1, 2, 2, 1)
    expect(qHaber).toBeCloseTo(0.5, 4)
    expect(compareQandK(qHaber, 0.105).direction).toBe('left')

    // HI: Kc = 50.5, 0.020 mol HI, 0.010 mol H2, 0.030 mol I2 in 2.00 L -> Qc = 1.33 < 50.5 (shift right)
    const qHI1 = reactionQuotientHI(0.01, 0.03, 0.02, 2.0)
    const qHI2 = reactionQuotientHI(0.01, 0.03, 0.02, 10.0)
    expect(qHI1).toBeCloseTo(4 / 3, 4)
    expect(qHI2).toBeCloseTo(qHI1, 6) // volume independent since Δn = 0
    expect(compareQandK(qHI1, 50.5).direction).toBe('right')
  })

  it('solves ICE table from initial + single equilibrium value', () => {
    const res = solveH2I2FromEqHI(1.0e-3, 2.0e-3, 0, 1.87e-3)
    expect(res.valid).toBe(true)
    expect(res.eqH2).toBeCloseTo(0.065e-3, 6)
    expect(res.eqI2).toBeCloseTo(1.065e-3, 6)
    expect(res.kc).toBeCloseTo(50.5, 0)
  })

  it('solves ICE quadratic equation and rejects unphysical root', () => {
    const res = solveH2I2Quadratic(1.0, 2.0, 0, 50.5)
    expect(res.a).toBeCloseTo(46.5, 2)
    expect(res.b).toBeCloseTo(-151.5, 2)
    expect(res.c).toBeCloseTo(101.0, 2)
    expect(res.validRoot).toBeCloseTo(0.935, 3)
    expect(res.rejectedRoot).toBeCloseTo(2.323, 3)
    expect(res.eqH2).toBeCloseTo(0.065, 3)
    expect(res.eqI2).toBeCloseTo(1.065, 3)
    expect(res.eqHI).toBeCloseTo(1.87, 2)
    expect(res.checkK).toBeCloseTo(50.5, 1)
  })

  it('solves heterogeneous water gas equilibrium and minimum solid carbon', () => {
    const res = solveWaterGasEquilibrium(0.1, 1.0, 1073, 14.3)
    expect(res.pH2OInit).toBeCloseTo(8.92, 2)
    expect(res.pCO).toBeCloseTo(6.22, 2)
    expect(res.pH2).toBeCloseTo(6.22, 2)
    expect(res.pH2OEq).toBeCloseTo(2.70, 2)
    expect(res.pTotal).toBeCloseTo(15.14, 2)
    expect(res.minMassC).toBeCloseTo(0.837, 2)
  })

  it('models Le Chatelier perturbations, cobalt complex, and Arrhenius kinetics', () => {
    const cold = cobaltComplexState(5)
    const hot = cobaltComplexState(95)
    expect(hot.blueFraction).toBeGreaterThan(cold.blueFraction)

    const heatPerturb = generatePerturbationSeries('heat')
    expect(heatPerturb.kChanged).toBe(true)
    expect(heatPerturb.shiftLabel).toContain('右')

    const argonPerturb = generatePerturbationSeries('add-argon')
    expect(argonPerturb.kChanged).toBe(false)
    expect(argonPerturb.shiftLabel).toContain('無偏移')

    // Endothermic: Ea(f) > Ea(r) => raising T increases kf more than kr, increasing K
    const fRatio = arrheniusRatio(100, 300, 400)
    const rRatio = arrheniusRatio(40, 300, 400)
    expect(fRatio).toBeGreaterThan(rRatio)
    expect(vantHoffK(1, 300, 60, 400)).toBeCloseTo(fRatio / rRatio, 4)
  })

  it('interpolates Haber process yield and NO formation Kp accurately', () => {
    expect(interpolateHaberYield(400, 50.6)).toBeCloseTo(60.6, 1)
    expect(interpolateHaberYield(550, 20.3)).toBeCloseTo(8.8, 1)
    expect(interpolateHaberYield(450, 30.4)).toBeCloseTo(35.9, 1)

    expect(noFormationKp(300)).toBeLessThan(1e-14)
    expect(noFormationKp(1200)).toBeGreaterThan(1e-4)
    expect(noFormationKp(1200)).toBeLessThan(2e-3)
    expect(noFormationKp(2400)).toBeCloseTo(0.048, 2)
  })
})
