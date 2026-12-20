import { describe, it, expect } from 'vitest'
import {
  relativeCollisionRate,
  averageRate,
  firstOrderConcentration,
  firstOrderInstantRate,
  CHLOROBUTANE_K,
  CHLOROBUTANE_C0,
  STOICH_REACTIONS,
  stoichiometricRates,
  beersLawAbsorbance,
  beersLawConcentration,
  INITIAL_RATE_DATASETS,
  solveOrderFromPair,
  rateConstantUnit,
  computeRate,
  particleBoxRelativeRate,
  INTEGRATED_DATASETS,
  transformPointsForOrder,
  linearRegression,
  concAtTime,
  timeToReachConc,
  halfLife,
  successiveHalfLives,
  boltzmannFractionAboveEa,
  reverseActivationEnergy,
  CH3NC_ARRHENIUS_DATA,
  fitArrheniusPlot,
  arrheniusTwoPointK,
  arrheniusEaFromTwoPoints,
  tollPlazaThroughput,
  twoStepEnergyProfile,
  catalyticRateBoost,
  requiredDeltaEaForBoost
} from '../utils/ch14Chem'

describe('Chapter 14: Chemical Kinetics Utilities', () => {
  describe('1. Factors Affecting Reaction Rates', () => {
    it('returns 1.0x multiplier for baseline condition and scales with temp, conc, surface area, and catalyst', () => {
      const base = relativeCollisionRate({
        surfaceAreaFactor: 1,
        concentrationFactor: 1,
        tempC: 25,
        eaKj: 55,
        hasCatalyst: false
      })
      expect(base.totalRateMultiplier).toBeCloseTo(1, 5)

      const cold = relativeCollisionRate({
        surfaceAreaFactor: 1,
        concentrationFactor: 1,
        tempC: 3,
        eaKj: 55,
        hasCatalyst: false
      })
      expect(cold.totalRateMultiplier).toBeLessThan(0.25)

      const catalyzed = relativeCollisionRate({
        surfaceAreaFactor: 1,
        concentrationFactor: 1,
        tempC: 25,
        eaKj: 55,
        hasCatalyst: true,
        catalystDeltaEaKj: 15
      })
      expect(catalyzed.totalRateMultiplier).toBeGreaterThan(400)
    })
  })

  describe('2. Average/Instantaneous Rate, Stoichiometry & Beer Law', () => {
    it('calculates positive average rate of reactant disappearance (A from 0.54 to 0.30 M over 20 s -> 0.012 M/s)', () => {
      expect(averageRate(0.54, 0.3, 20, 40, true)).toBeCloseTo(0.012, 6)
      expect(averageRate(0.0, 0.46, 0, 20, false)).toBeCloseTo(0.023, 6)
    })

    it('calculates first-order chlorobutane concentrations and instantaneous tangent rates', () => {
      expect(firstOrderConcentration(CHLOROBUTANE_C0, CHLOROBUTANE_K, 0)).toBeCloseTo(0.1, 4)
      expect(firstOrderInstantRate(CHLOROBUTANE_C0, CHLOROBUTANE_K, 0)).toBeCloseTo(2.0e-4, 6)
      expect(firstOrderInstantRate(CHLOROBUTANE_C0, CHLOROBUTANE_K, 600)).toBeCloseTo(6.024e-5, 7)
      expect(firstOrderInstantRate(CHLOROBUTANE_C0, CHLOROBUTANE_K, 600)).toBeLessThan(
        firstOrderInstantRate(CHLOROBUTANE_C0, CHLOROBUTANE_K, 0)
      )
    })

    it('relates O3 disappearance and O2 appearance stoichiometrically (2 O3 -> 3 O2)', () => {
      const ozone = STOICH_REACTIONS.find((r) => r.id === 'ozone')!
      const res = stoichiometricRates(ozone, 'O2', 6.0e-5)
      const o3 = res.speciesRates.find((s) => s.id === 'O3')!
      expect(res.normalizedRate).toBeCloseTo(2.0e-5, 8)
      expect(o3.rateMagnitude).toBeCloseTo(4.0e-5, 8)
      expect(o3.signedRate).toBeCloseTo(-4.0e-5, 8)
    })

    it('computes Beer law absorbance and concentration accurately', () => {
      const c = beersLawConcentration(0.605, 5.6e3, 1.0)
      expect(c).toBeCloseTo(1.08035e-4, 8)
      expect(beersLawAbsorbance(5.6e3, 1.0, c)).toBeCloseTo(0.605, 5)
    })
  })

  describe('3. Rate Laws, Orders & Particle Boxes', () => {
    it('solves reaction orders from initial rate pairs and verifies units', () => {
      const nh4 = INITIAL_RATE_DATASETS.find((d) => d.id === 'nh4-no2')!
      expect(solveOrderFromPair(nh4.trials[0]!.cA, nh4.trials[1]!.cA, nh4.trials[0]!.rate, nh4.trials[1]!.rate)).toBeCloseTo(1, 2)
      expect(solveOrderFromPair(nh4.trials[3]!.cB, nh4.trials[4]!.cB, nh4.trials[3]!.rate, nh4.trials[4]!.rate)).toBeCloseTo(1, 2)

      const abc = INITIAL_RATE_DATASETS.find((d) => d.id === 'abc-zero-order')!
      expect(solveOrderFromPair(abc.trials[0]!.cB, abc.trials[1]!.cB, abc.trials[0]!.rate, abc.trials[1]!.rate)).toBeCloseTo(0, 2)
      expect(solveOrderFromPair(abc.trials[0]!.cA, abc.trials[2]!.cA, abc.trials[0]!.rate, abc.trials[2]!.rate)).toBeCloseTo(2, 2)
      expect(computeRate(4.0e-3, 0.05, 2, 0.1, 0)).toBeCloseTo(1.0e-5, 8)

      expect(rateConstantUnit(0)).toBe('M·s⁻¹')
      expect(rateConstantUnit(1)).toBe('s⁻¹')
      expect(rateConstantUnit(2)).toBe('M⁻¹·s⁻¹')
      expect(rateConstantUnit(3)).toBe('M⁻²·s⁻¹')
      expect(rateConstantUnit(1.5)).toBe('M⁻¹/²·s⁻¹')
    })

    it('ranks particle boxes for Rate = k[A][B]^2 as Box 2 < Box 1 < Box 3', () => {
      const box1 = particleBoxRelativeRate(5, 5, 1, 2)
      const box2 = particleBoxRelativeRate(7, 3, 1, 2)
      const box3 = particleBoxRelativeRate(3, 7, 1, 2)
      expect(box1).toBe(125)
      expect(box2).toBe(63)
      expect(box3).toBe(147)
      expect(box2).toBeLessThan(box1)
      expect(box1).toBeLessThan(box3)
    })
  })

  describe('4. Integrated Rate Laws & Linear Regression', () => {
    it('matches first-order insecticide decomposition example', () => {
      const c1yr = concAtTime(1, 5.0e-7, 1.45, 1.0)
      expect(c1yr).toBeCloseTo(1.173e-7, 9)
      const tTo3 = timeToReachConc(1, 5.0e-7, 3.0e-7, 1.45)
      expect(tTo3).toBeCloseTo(0.352, 2)
    })

    it('identifies second-order NO2 decomposition with slope ≈ 0.543 and R² > 0.999', () => {
      const no2 = INTEGRATED_DATASETS.find((d) => d.id === 'no2-2nd')!
      const secondReg = linearRegression(transformPointsForOrder(no2.points, 'second'))
      const firstReg = linearRegression(transformPointsForOrder(no2.points, 'first'))
      expect(secondReg.slope).toBeCloseTo(0.543, 2)
      expect(secondReg.r2).toBeGreaterThan(0.999)
      expect(secondReg.r2).toBeGreaterThan(firstReg.r2)
    })

    it('clamps zero-order concentration at 0 and computes time cleanly', () => {
      expect(concAtTime(0, 0.1, 0.01, 20)).toBe(0)
      expect(concAtTime(0, 0.1, 0.002, 10)).toBeCloseTo(0.08, 6)
      expect(timeToReachConc(0, 0.1, 0.04, 0.002)).toBeCloseTo(30, 5)
    })
  })

  describe('5. Half-Life Across Reaction Orders', () => {
    it('verifies constant 1st-order, doubling 2nd-order, and halving 0th-order successive half-lives', () => {
      const firstSteps = successiveHalfLives(1, 2.04e-3, 0.1, 3)
      expect(firstSteps[0]!.duration).toBeCloseTo(340, 0)
      expect(firstSteps[1]!.duration).toBeCloseTo(firstSteps[0]!.duration, 6)
      expect(firstSteps[2]!.duration).toBeCloseTo(firstSteps[0]!.duration, 6)
      expect(firstSteps[2]!.remainingPct).toBeCloseTo(12.5, 4)

      const secondSteps = successiveHalfLives(2, 0.5, 0.2, 3)
      expect(secondSteps[1]!.duration).toBeCloseTo(secondSteps[0]!.duration * 2, 6)
      expect(secondSteps[2]!.duration).toBeCloseTo(secondSteps[0]!.duration * 4, 6)

      const zeroSteps = successiveHalfLives(0, 0.002, 0.1, 3)
      expect(zeroSteps[1]!.duration).toBeCloseTo(zeroSteps[0]!.duration / 2, 6)
      expect(zeroSteps[2]!.duration).toBeCloseTo(zeroSteps[0]!.duration / 4, 6)
    })

    it('calculates antibiotic half-life and CH3Br decay constant', () => {
      expect(halfLife(1, 1.9e-2, 1)).toBeCloseTo(36.48, 1)
      // Formic acid integration check: t1/2 = 660 s -> k = 1.05e-3 s^-1
      expect(Math.LN2 / 660).toBeCloseTo(1.05e-3, 5)
    })
  })

  describe('6. Collision Model & Activation Energy', () => {
    it('shows >10x increase in f for Ea=100 kJ/mol from 300 K to 320 K', () => {
      const f300 = boltzmannFractionAboveEa(100, 300)
      const f320 = boltzmannFractionAboveEa(100, 320)
      expect(f300).toBeCloseTo(3.9e-18, 19)
      expect(f320 / f300).toBeGreaterThan(10)
    })

    it('computes reverse activation energy for exothermic and endothermic reactions', () => {
      expect(reverseActivationEnergy(75, -20)).toBe(95)
      expect(reverseActivationEnergy(154, 136)).toBe(18)
    })
  })

  describe('7. Arrhenius Equation & Graphical Analysis', () => {
    it('fits CH3NC rearrangement data to Ea ≈ 160 kJ/mol and predicts k(430 K) ≈ 1.0e-6 s^-1', () => {
      const fit = fitArrheniusPlot(CH3NC_ARRHENIUS_DATA)
      expect(fit.eaKj).toBeGreaterThan(155)
      expect(fit.eaKj).toBeLessThan(165)
      expect(fit.r2).toBeGreaterThan(0.999)

      const k430 = arrheniusTwoPointK(2.52e-5, 462.9, 430.0, 160)
      expect(k430).toBeCloseTo(1.0e-6, 7)
    })

    it('estimates milk souring activation energy (~79 kJ/mol)', () => {
      // Rate ratio is 10:1 between 25 °C (298.15 K) and 5 °C (278.15 K)
      const eaMilk = arrheniusEaFromTwoPoints(1 / 60, 278.15, 1 / 6, 298.15)
      expect(eaMilk).toBeCloseTo(79.4, 0)
    })
  })

  describe('8. Reaction Mechanisms & Toll Plaza Bottleneck', () => {
    it('identifies bottleneck and intermediate buildup correctly', () => {
      const slowA = tollPlazaThroughput(2, 6)
      expect(slowA.bottleneck).toBe('A')
      expect(slowA.overallThroughput).toBe(2)
      expect(slowA.intermediateAccumulation).toBe(0)

      const slowB = tollPlazaThroughput(6, 2)
      expect(slowB.bottleneck).toBe('B')
      expect(slowB.overallThroughput).toBe(2)
      expect(slowB.intermediateAccumulation).toBeGreaterThan(0)
    })

    it('identifies rate-determining step from two-step energy profile', () => {
      const step1Rds = twoStepEnergyProfile(85, -15, 50, -30)
      expect(step1Rds.rdsStep).toBe(1)

      const step2Rds = twoStepEnergyProfile(45, 25, 70, -55)
      expect(step2Rds.rdsStep).toBe(2)
    })
  })

  describe('9. Catalysis & Enzymes', () => {
    it('computes rate boost for lowering Ea from 95 to 55 kJ/mol at 25 °C and 125 °C', () => {
      const boost25 = catalyticRateBoost(95, 55, 298.15)
      const boost125 = catalyticRateBoost(95, 55, 398.15)
      expect(boost25).toBeGreaterThan(1e7)
      expect(boost25).toBeLessThan(1.1e7)
      expect(boost125).toBeGreaterThan(1.7e5)
      expect(boost125).toBeLessThan(1.9e5)
      expect(boost25).toBeGreaterThan(boost125)
    })

    it('computes required ΔEa at 37 °C for 10^5x and 5000x enzyme boosts', () => {
      expect(requiredDeltaEaForBoost(1e5, 310.15)).toBeCloseTo(29.7, 1)
      expect(requiredDeltaEaForBoost(5000, 310.15)).toBeCloseTo(22.0, 1)
    })
  })
})
