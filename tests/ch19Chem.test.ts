import { describe, expect, it } from 'vitest'
import {
  REACTION_PRESETS,
  SALT_SOLUBILITY_CASES,
  binomialCoeff,
  calcAllInLeftProbability,
  calcBoltzmannEntropy,
  calcBoltzmannEntropyChange,
  calcCoupledDeltaG,
  calcCrossoverTempK,
  calcDeltaG,
  calcDeltaG0FromK,
  calcEquilibriumConstant,
  calcEquilibriumExtent,
  calcFreeEnergyExtent,
  calcHaberQ,
  calcIsothermalGasExpansionEntropy,
  calcIsothermalGasExpansionWork,
  calcIsothermalGasPressureEntropy,
  calcMaxAtpMoles,
  calcNonstandardDeltaG,
  calcPhaseChangeEntropy,
  calcPhaseChangeEntropyFromMass,
  calcReactionStandardThermo,
  calcSurroundingsEntropy,
  calcTwoDiceDistribution,
  calcTwoFlaskDistribution,
  calcUniverseEntropy,
  calcWaterSchematicEntropy,
  celsiusToKelvin,
  classifySpontaneityRegime,
  formatScientific
} from '../utils/ch19Chem'

describe('ch19Chem — Chemical Thermodynamics', () => {
  describe('Phase change & Second Law entropy calculations', () => {
    it('calculates entropy of fusion for 1 mol of ice at 273 K (~22.0 J/K)', () => {
      const dS = calcPhaseChangeEntropy(6.01, 1, 273)
      expect(dS).toBeCloseTo(22.01, 1)
    })

    it('calculates entropy change when 50.0 g Hg(l) freezes at -38.9 °C (-2.44 J/K)', () => {
      const tempK = celsiusToKelvin(-38.9)
      const res = calcPhaseChangeEntropyFromMass(50.0, 200.59, -2.29, tempK)
      expect(res.qJ).toBeCloseTo(-570.8, 0)
      expect(res.deltaS_JPerK).toBeCloseTo(-2.44, 2)
    })

    it('verifies ice melting in palm (310 K) increases universe entropy (+2.6 J/K)', () => {
      const dS_sys = calcPhaseChangeEntropy(6.01, 1, 273)
      const dS_surr = calcSurroundingsEntropy(6.01, 310)
      const univ = calcUniverseEntropy(dS_sys, dS_surr)
      expect(dS_surr).toBeCloseTo(-19.39, 1)
      expect(univ.deltaS_univ).toBeCloseTo(2.63, 1)
      expect(univ.classification).toBe('spontaneous')
    })

    it('calculates isothermal ideal gas expansion entropy (1.00 L -> 2.00 L at 0 °C, 101.3 kPa)', () => {
      const n = (101.3 * 1.0) / (8.314 * 273)
      const dS = calcIsothermalGasExpansionEntropy(n, 1.0, 2.0)
      expect(dS).toBeCloseTo(0.257, 2)
      const w = calcIsothermalGasExpansionWork(n, 273, 1.0, 2.0)
      expect(w).toBeLessThan(0)
    })

    it('calculates isothermal gas compression entropy by pressure (0.600 mol, 76.0 -> 121.6 kPa)', () => {
      const dS = calcIsothermalGasPressureEntropy(0.6, 76.0, 121.6)
      expect(dS).toBeCloseTo(-2.34, 2)
    })
  })

  describe('Microstates & Boltzmann equation', () => {
    it('computes two-flask probabilities for 2 and 3 molecules', () => {
      expect(calcAllInLeftProbability(2)).toBeCloseTo(0.25, 6)
      expect(calcAllInLeftProbability(3)).toBeCloseTo(0.125, 6)
      const dist4 = calcTwoFlaskDistribution(4)
      expect(dist4).toHaveLength(5)
      expect(dist4[2]!.microstates).toBe(6)
      expect(dist4[2]!.probability).toBeCloseTo(6 / 16, 6)
      expect(binomialCoeff(6, 3)).toBe(20)
    })

    it('satisfies Third Law S = k ln(1) = 0 and positive ΔS when W increases', () => {
      expect(calcBoltzmannEntropy(1)).toBe(0)
      expect(calcBoltzmannEntropyChange(1, 4)).toBeGreaterThan(0)
    })

    it('produces exact two-dice microstate distribution with peak at sum = 7', () => {
      const dice = calcTwoDiceDistribution()
      expect(dice).toHaveLength(11)
      const peak = dice.find((d) => d.sum === 7)
      expect(peak?.microstates).toBe(6)
      expect(peak?.probability).toBeCloseTo(1 / 6, 6)
    })
  })

  describe('Standard reaction thermodynamics & S–T curve', () => {
    it('computes Haber process standard ΔH°, ΔS°, ΔS°_surr, ΔS°_univ at 298 K', () => {
      const haber = REACTION_PRESETS.find((r) => r.id === 'haber')!
      const res = calcReactionStandardThermo(haber)
      expect(res.deltaH0_kJ).toBeCloseTo(-92.38, 2)
      expect(res.deltaS0_JPerK).toBeCloseTo(-198.3, 1)
      expect(res.deltaG0_kJ).toBeCloseTo(-33.32, 1)
      expect(res.deltaS0_surr_298_JPerK).toBeCloseTo(310.0, 0)
      expect(res.deltaS0_univ_298_JPerK).toBeCloseTo(111.7, 0)
    })

    it('computes P4(g) + 6 Cl2(g) -> 4 PCl3(g) ΔG° = -1102.8 kJ', () => {
      const pcl3 = REACTION_PRESETS.find((r) => r.id === 'pcl3-synthesis')!
      const res = calcReactionStandardThermo(pcl3)
      expect(res.deltaG0_kJ).toBeCloseTo(-1102.8, 1)
    })

    it('computes propane combustion ΔG° ≈ -2108 kJ (less negative than ΔH° ≈ -2220 kJ)', () => {
      const propane = REACTION_PRESETS.find((r) => r.id === 'propane-combustion')!
      const res = calcReactionStandardThermo(propane)
      expect(res.deltaH0_kJ).toBeCloseTo(-2220, 0)
      expect(res.deltaG0_kJ).toBeCloseTo(-2108, 0)
      expect(res.deltaG0_kJ).toBeGreaterThan(res.deltaH0_kJ)
    })

    it('shows water S–T curve jumps at melting (273 K) and boiling (373 K)', () => {
      const s0 = calcWaterSchematicEntropy(0)
      const sSolid = calcWaterSchematicEntropy(270)
      const sLiquid = calcWaterSchematicEntropy(275)
      const sGas = calcWaterSchematicEntropy(375)
      expect(s0.s_JPerMolK).toBe(0)
      expect(sLiquid.s_JPerMolK - sSolid.s_JPerMolK).toBeGreaterThan(15)
      expect(sGas.s_JPerMolK - sLiquid.s_JPerMolK).toBeGreaterThan(100)
    })
  })

  describe('Gibbs free energy & temperature dependence', () => {
    it('calculates ΔG° for NO formation at 298 K (+173.3 kJ)', () => {
      const res = calcDeltaG(180.7, 24.7, 298)
      expect(res.deltaG_kJ).toBeCloseTo(173.3, 1)
      expect(res.spontaneity).toBe('nonspontaneous')
    })

    it('shows Haber process flips from spontaneous at 25 °C (-33.3 kJ) to nonspontaneous at 500 °C (+61 kJ)', () => {
      const at25 = calcDeltaG(-92.38, -198.3, 298)
      const at500 = calcDeltaG(-92.38, -198.3, 773)
      const crossover = calcCrossoverTempK(-92.38, -198.3)
      expect(at25.deltaG_kJ).toBeCloseTo(-33.3, 1)
      expect(at25.spontaneity).toBe('spontaneous')
      expect(at500.deltaG_kJ).toBeCloseTo(60.9, 0)
      expect(at500.spontaneity).toBe('nonspontaneous')
      expect(crossover).toBeCloseTo(465.9, 0)
      expect(classifySpontaneityRegime(-92.38, -198.3)).toBe('spontaneous-low-T')
    })

    it('estimates normal boiling point of CCl4 (~343 K / 70 °C)', () => {
      const tb = calcCrossoverTempK(32.6, 95.0)
      expect(tb).toBeCloseTo(343.2, 0)
      expect(classifySpontaneityRegime(32.6, 95.0)).toBe('spontaneous-high-T')
    })

    it('classifies always-spontaneous and never-spontaneous regimes with null crossover', () => {
      expect(classifySpontaneityRegime(-100, 50)).toBe('always-spontaneous')
      expect(calcCrossoverTempK(-100, 50)).toBeNull()
      expect(classifySpontaneityRegime(100, -50)).toBe('never-spontaneous')
      expect(calcCrossoverTempK(100, -50)).toBeNull()
    })
  })

  describe('Nonstandard ΔG, K, and Coupled Reactions', () => {
    it('computes nonstandard ΔG for Haber mixture (1.00 atm N2, 3.00 atm H2, 0.500 atm NH3 -> -44.9 kJ/mol)', () => {
      const Q = calcHaberQ(1.0, 3.0, 0.5)
      expect(Q).toBeCloseTo(9.26e-3, 4)
      const dG = calcNonstandardDeltaG(-33.3, 298, Q)
      expect(dG).toBeCloseTo(-44.9, 1)
    })

    it('relates ΔG° and K accurately for Haber process and insoluble salt', () => {
      const K_haber = calcEquilibriumConstant(-33.3, 298)
      expect(K_haber).toBeGreaterThan(6e5)
      expect(K_haber).toBeLessThan(8e5)

      const dG_salt = calcDeltaG0FromK(4.2e-47, 298)
      expect(dG_salt).toBeCloseTo(264.6, 0)
    })

    it('matches NaCl and AgCl solubility Ksp from ΔG°_soln', () => {
      const nacl = SALT_SOLUBILITY_CASES.find((s) => s.id === 'nacl')!
      const agcl = SALT_SOLUBILITY_CASES.find((s) => s.id === 'agcl')!
      expect(nacl.kspAt298).toBeGreaterThan(35)
      expect(nacl.kspAt298).toBeLessThan(45)
      expect(agcl.kspAt298).toBeGreaterThan(1e-10)
      expect(agcl.kspAt298).toBeLessThan(2.5e-10)
    })

    it('minimizes schematic free-energy curve at equilibrium extent', () => {
      const xEq = calcEquilibriumExtent(-5.0, 298)
      const gEq = calcFreeEnergyExtent(xEq, -5.0, 298)
      const gLeft = calcFreeEnergyExtent(Math.max(0.05, xEq - 0.15), -5.0, 298)
      const gRight = calcFreeEnergyExtent(Math.min(0.95, xEq + 0.15), -5.0, 298)
      expect(gEq).toBeLessThan(gLeft)
      expect(gEq).toBeLessThan(gRight)
    })

    it('calculates coupled reactions (Cu2S smelting and glucose -> ATP)', () => {
      const cu = calcCoupledDeltaG(86.2, -300.4)
      expect(cu.netDeltaG_kJ).toBeCloseTo(-214.2, 1)
      expect(cu.isSpontaneous).toBe(true)

      const atp = calcMaxAtpMoles(-2880, -30.5)
      expect(atp.exactRatio).toBeCloseTo(94.43, 1)
      expect(atp.maxWholeAtp).toBe(94)
      expect(formatScientific(1.8e-10, 2)).toBe('1.8 × 10^-10')
    })
  })
})
