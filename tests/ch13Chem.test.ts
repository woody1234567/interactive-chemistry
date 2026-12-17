import { describe, it, expect } from 'vitest'
import {
  calculateSolutionEnthalpy,
  calculateDissolutionTempChange,
  evaluateSaturationState,
  interpolateCurve,
  SODIUM_ACETATE_POINTS,
  calculateHenrySolubility,
  calculateDivingGasProfile,
  SOLID_SOLUBILITY_CURVES,
  GAS_TEMP_SOLUBILITY_CURVES,
  calculateAllConcentrations,
  calculateThermalMolarityShift,
  calculateRaoultNonvolatile,
  calculateBinaryIdealSolution,
  SOLVENT_COLLIGATIVE_CONSTANTS,
  calculateBoilingFreezingPoints,
  calculateMeasuredVantHoff,
  calculateOsmoticPressureKPa,
  classifyTonicity,
  calculateMolarMassFromBoilingElevation,
  calculateMolarMassFromFreezingDepression,
  calculateMolarMassFromOsmoticPressure,
  classifyDispersionBySize,
  calculateBrownianMeanFreePathMm
} from '../utils/ch13Chem'

describe('Chapter 13: Properties of Solutions Chemistry Utilities', () => {
  describe('1. Solution Enthalpy & Calorimetry', () => {
    it('calculates exothermic MgSO4 and endothermic NH4NO3 solution enthalpies', () => {
      const mgso4 = calculateSolutionEnthalpy(2880, 120, -3091.2)
      expect(mgso4.deltaHSoln).toBeCloseTo(-91.2, 1)
      expect(mgso4.thermalType).toBe('exothermic')
      expect(mgso4.likelyDissolves).toBe(true)

      const nh4no3 = calculateSolutionEnthalpy(646, 50, -669.6)
      expect(nh4no3.deltaHSoln).toBeCloseTo(26.4, 1)
      expect(nh4no3.thermalType).toBe('endothermic')
      expect(nh4no3.likelyDissolves).toBe(true)

      const immiscible = calculateSolutionEnthalpy(42, 185, -32)
      expect(immiscible.deltaHSoln).toBe(195)
      expect(immiscible.likelyDissolves).toBe(false)
    })

    it('matches CaCl2 calorimetry temperature rise (+0.773 K for 0.00397 mol in 100 g water)', () => {
      const res = calculateDissolutionTempChange(0.00397, -81.3, 100, 4.18)
      expect(res.heatReleasedJ).toBeCloseTo(322.76, 1)
      expect(res.deltaTC).toBeCloseTo(0.772, 2)
    })
  })

  describe('2. Saturation & Supersaturation', () => {
    it('classifies unsaturated, saturated, and supersaturated sodium acetate solutions', () => {
      const sol20 = interpolateCurve(SODIUM_ACETATE_POINTS, 20)
      expect(sol20).toBe(46)

      const unsat = evaluateSaturationState(30, sol20, 100, false)
      expect(unsat.state).toBe('unsaturated')
      expect(unsat.remainingCapacityG).toBe(16)

      const supersat = evaluateSaturationState(170, sol20, 100, false)
      expect(supersat.state).toBe('supersaturated')
      expect(supersat.precipitatedMassG).toBe(0)

      const seeded = evaluateSaturationState(170, sol20, 100, true)
      expect(seeded.state).toBe('saturated')
      expect(seeded.dissolvedAfterSeedG).toBe(46)
      expect(seeded.precipitatedMassG).toBe(124)
    })
  })

  describe('3. Henry Law & Solubility Curves', () => {
    it('calculates CO2 concentration in a bottled soft drink (0.41 MPa -> 0.14 M)', () => {
      const sCO2 = calculateHenrySolubility(3.4e-4, 410)
      expect(sCO2).toBeCloseTo(0.1394, 3)
    })

    it('calculates N2 solubility doubling with pressure', () => {
      const s1 = calculateHenrySolubility(6.01e-6, 79.03)
      const s2 = calculateHenrySolubility(6.01e-6, 79.03 * 2)
      expect(s2).toBeCloseTo(s1 * 2, 6)
    })

    it('computes deep-sea diving pressure and lower dissolved gas for heliox vs air at 30 m', () => {
      const air30 = calculateDivingGasProfile(30, 'air')
      const heliox30 = calculateDivingGasProfile(30, 'heliox')
      expect(air30.totalPressureKpa).toBeCloseTo(405.2, 0)
      expect(heliox30.pO2Kpa).toBeCloseTo(20.3, 1)
      expect(heliox30.dissolvedInertMm).toBeLessThan(air30.dissolvedInertMm)
    })

    it('interpolates solid and gas temperature solubility curves accurately', () => {
      const kno3 = SOLID_SOLUBILITY_CURVES.find((c) => c.id === 'KNO3')!
      const ce2so43 = SOLID_SOLUBILITY_CURVES.find((c) => c.id === 'Ce2SO43')!
      const o2 = GAS_TEMP_SOLUBILITY_CURVES.find((c) => c.id === 'O2')!

      expect(interpolateCurve(kno3.points, 40)).toBeGreaterThan(interpolateCurve(kno3.points, 20))
      expect(interpolateCurve(ce2so43.points, 40)).toBeLessThan(interpolateCurve(ce2so43.points, 0))
      expect(interpolateCurve(o2.points, 40)).toBeLessThan(interpolateCurve(o2.points, 10))
    })
  })

  describe('4. Solution Concentrations & Interconversion', () => {
    it('matches glucose mass percentage (13.5 g in 100 g water -> 11.9%)', () => {
      const res = calculateAllConcentrations({
        soluteMassG: 13.5,
        solventMassG: 100,
        soluteMolarMass: 180.16,
        solventMolarMass: 18.015,
        solutionDensityGPerMl: 1.0
      })
      expect(res.massPercent).toBeCloseTo(11.89, 1)
    })

    it('matches groundwater Zn2+ ppm (5.4 ug in 2.5 g -> 2.16 ppm)', () => {
      const res = calculateAllConcentrations({
        soluteMassG: 5.4e-6,
        solventMassG: 2.5 - 5.4e-6,
        soluteMolarMass: 65.38,
        solventMolarMass: 18.015,
        solutionDensityGPerMl: 1.0
      })
      expect(res.ppm).toBeCloseTo(2.16, 2)
    })

    it('matches glucose molality (4.35 g in 25.0 g water -> 0.964 m)', () => {
      const res = calculateAllConcentrations({
        soluteMassG: 4.35,
        solventMassG: 25.0,
        soluteMolarMass: 180.2,
        solventMolarMass: 18.015,
        solutionDensityGPerMl: 1.0
      })
      expect(res.molality).toBeCloseTo(0.9656, 2)
    })

    it('matches 36% HCl mole fraction (0.22) and molality (15.4 m)', () => {
      const res = calculateAllConcentrations({
        soluteMassG: 36,
        solventMassG: 64,
        soluteMolarMass: 36.5,
        solventMolarMass: 18.0,
        solutionDensityGPerMl: 1.18
      })
      expect(res.moleFractionSolute).toBeCloseTo(0.217, 2)
      expect(res.molality).toBeCloseTo(15.4, 1)
    })

    it('matches toluene in benzene molarity (0.21 M) and molality (0.24 m)', () => {
      const res = calculateAllConcentrations({
        soluteMassG: 5.0,
        solventMassG: 225.0,
        soluteMolarMass: 92.0,
        solventMolarMass: 78.11,
        solutionDensityGPerMl: 0.876
      })
      expect(res.molarity).toBeCloseTo(0.207, 2)
      expect(res.molality).toBeCloseTo(0.242, 2)
    })

    it('shows molarity decreases with temperature while molality stays constant', () => {
      const at55 = calculateThermalMolarityShift(1.0, 1.0, 55)
      expect(at55.molarityAtT).toBeLessThan(1.0)
      expect(at55.molalityAtT).toBe(1.0)
    })
  })

  describe('5. Raoult Law & Binary Ideal Solutions', () => {
    it('matches glycerin in water vapor pressure (3.09 kPa from 3.17 kPa)', () => {
      const molGlycerin = (50.0 * 1.26) / 92.1
      const molWater = (500.0 * 1.0) / 18.0
      const res = calculateRaoultNonvolatile(molWater, molGlycerin, 3.17)
      expect(res.xSolvent).toBeCloseTo(0.976, 3)
      expect(res.pSolnKpa).toBeCloseTo(3.094, 2)
      expect(res.deltaPKpa).toBeCloseTo(0.076, 3)
    })

    it('matches benzene-toluene ideal vapor enrichment (X_ben = 0.333 -> Y_ben = 0.633)', () => {
      const res = calculateBinaryIdealSolution(1 / 3, 10.0, 2.9)
      expect(res.pTotalKpa).toBeCloseTo(5.27, 2)
      expect(res.yA).toBeCloseTo(0.633, 2)
    })
  })

  describe('6. Boiling-Point Elevation, Freezing-Point Depression & van’t Hoff', () => {
    it('matches 25.0% ethylene glycol antifreeze (Tb = 102.7 °C, Tf = -10.0 °C)', () => {
      const water = SOLVENT_COLLIGATIVE_CONSTANTS.find((s) => s.id === 'water')!
      const molality = (250 / 62.1) / 0.75
      const res = calculateBoilingFreezingPoints(water, molality, 1)
      expect(res.tbSolutionC).toBeCloseTo(102.74, 1)
      expect(res.tfSolutionC).toBeCloseTo(-9.98, 1)
    })

    it('computes measured van’t Hoff factor for CaCl2 (259.4 / 99.0 -> 2.62)', () => {
      const piNonelectrolyte = calculateOsmoticPressureKPa(0.0397, 27, 1)
      const iMeasured = calculateMeasuredVantHoff(259.4, piNonelectrolyte)
      expect(iMeasured).toBeCloseTo(2.62, 2)
    })
  })

  describe('7. Osmotic Pressure, Tonicity & Molar Mass Determination', () => {
    it('matches isotonic blood osmotic pressure (~780 kPa at 0.315 M glucose, 25 °C)', () => {
      const pi = calculateOsmoticPressureKPa(0.3146, 25, 1)
      expect(pi).toBeCloseTo(780, 0)
      expect(classifyTonicity(0.31).tonicity).toBe('isotonic')
      expect(classifyTonicity(0.15).tonicity).toBe('hypotonic')
      expect(classifyTonicity(0.50).tonicity).toBe('hypertonic')
    })

    it('matches molar mass from boiling-point elevation in CCl4 (88.0 g/mol)', () => {
      const res = calculateMolarMassFromBoilingElevation(0.25, 0.04, 0.357, 5.02, 1)
      expect(res.molarMassGPerMol).toBeCloseTo(88.0, 0)
    })

    it('matches molar mass from freezing-point depression in ethanol', () => {
      // 80 mg powder in 1.50 mL ethanol (d=0.789 g/mL), dTf = 0.9 °C, Kf = 1.99
      const solventKg = (1.5 * 0.789) / 1000
      const res = calculateMolarMassFromFreezingDepression(0.08, solventKg, 0.9, 1.99, 1)
      expect(res.molarMassGPerMol).toBeCloseTo(149.5, 0) // Norfenefrine ~153 g/mol
    })

    it('matches protein molar mass from osmotic pressure (3.50 mg in 5.00 mL, 205 Pa -> 8450 g/mol)', () => {
      const res = calculateMolarMassFromOsmoticPressure(3.5e-3, 5.0e-3, 0.205, 25, 1)
      expect(res.molarMassGPerMol).toBeCloseTo(8460, -2)
    })
  })

  describe('8. Colloids & Brownian Motion', () => {
    it('classifies true solutions, colloids, and suspensions by particle diameter', () => {
      expect(classifyDispersionBySize(1.2).category).toBe('solution')
      expect(classifyDispersionBySize(50).category).toBe('colloid')
      expect(classifyDispersionBySize(2500).category).toBe('suspension')
    })

    it('matches 1-hour Brownian mean free path table for colloidal spheres', () => {
      expect(calculateBrownianMeanFreePathMm(1)).toBeCloseTo(1.23, 2)
      expect(calculateBrownianMeanFreePathMm(10)).toBeCloseTo(0.389, 2)
      expect(calculateBrownianMeanFreePathMm(100)).toBeCloseTo(0.123, 3)
      expect(calculateBrownianMeanFreePathMm(1000)).toBeCloseTo(0.039, 3)
    })
  })
})
