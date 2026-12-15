import { describe, expect, it } from 'vitest'
import {
  AVOGADRO_NUMBER,
  analyzeCombustionSample,
  calculateEmpiricalFormula,
  calculateFormulaComposition,
  calculateHydrateWaterCount,
  calculateLimitingReactant,
  calculateMolecularFormula,
  calculatePercentYield,
  calculateStoichiometry,
  convertFromGrams,
  convertFromMoles,
  EQUATION_PRESETS,
  evaluateEquationBalance,
  parseChemicalFormula,
  predictIonicFormula
} from '../utils/ch03Chem'

describe('ch03Chem formula parsing & mass composition', () => {
  it('parses simple and parenthesized chemical formulas accurately', () => {
    expect(parseChemicalFormula('H2SO4')).toEqual({ H: 2, S: 1, O: 4 })
    expect(parseChemicalFormula('Ca(NO3)2')).toEqual({ Ca: 1, N: 2, O: 6 })
    expect(parseChemicalFormula('Al(OH)3')).toEqual({ Al: 1, O: 3, H: 3 })
  })

  it('calculates formula weight and % composition for sulfuric acid, sucrose, and calcium nitrate', () => {
    const h2so4 = calculateFormulaComposition('H2SO4')
    expect(h2so4.formulaWeight).toBeCloseTo(98.1, 1)
    const sulfur = h2so4.elements.find((e) => e.symbol === 'S')
    expect(sulfur?.massPercent).toBeCloseTo(32.7, 1)

    const sucrose = calculateFormulaComposition('C12H22O11')
    expect(sucrose.formulaWeight).toBeCloseTo(342.0, 1)
    expect(sucrose.elements.find((e) => e.symbol === 'C')?.massPercent).toBeCloseTo(42.1, 1)
    expect(sucrose.elements.find((e) => e.symbol === 'H')?.massPercent).toBeCloseTo(6.4, 1)
    expect(sucrose.elements.find((e) => e.symbol === 'O')?.massPercent).toBeCloseTo(51.5, 1)

    const caNo3 = calculateFormulaComposition('Ca(NO3)2')
    expect(caNo3.formulaWeight).toBeCloseTo(164.1, 1)
    expect(caNo3.elements.find((e) => e.symbol === 'N')?.massPercent).toBeCloseTo(17.1, 1)
  })
})

describe('ch03Chem equation balancing & reaction patterns', () => {
  it('verifies balanced vs unbalanced and smallest-whole-number coefficients', () => {
    const methane = EQUATION_PRESETS.find((p) => p.id === 'methane')!
    const balanced = evaluateEquationBalance(methane, [1, 2], [1, 2])
    expect(balanced.isBalanced).toBe(true)
    expect(balanced.isSmallestWholeNumbers).toBe(true)

    const doubled = evaluateEquationBalance(methane, [2, 4], [2, 4])
    expect(doubled.isBalanced).toBe(true)
    expect(doubled.isSmallestWholeNumbers).toBe(false)

    const unbalanced = evaluateEquationBalance(methane, [1, 1], [1, 2])
    expect(unbalanced.isBalanced).toBe(false)
  })

  it('predicts ionic combination formulas from ion charges', () => {
    expect(predictIonicFormula('Mg', 2, 'O', 2)).toBe('MgO')
    expect(predictIonicFormula('Li', 1, 'F', 1)).toBe('LiF')
    expect(predictIonicFormula('Na', 1, 'S', 2)).toBe('Na2S')
    expect(predictIonicFormula('Al', 3, 'O', 2)).toBe('Al2O3')
  })
})

describe('ch03Chem mole bridge', () => {
  it('converts grams to moles, molecules, and oxygen atoms for glucose (5.23 g)', () => {
    const res = convertFromGrams(5.23, 180.0, 6)
    expect(res.moles).toBeCloseTo(0.02906, 4)
    expect(res.particles / 1e22).toBeCloseTo(1.75, 1)
    expect(res.targetAtoms / 1e23).toBeCloseTo(1.05, 1)
  })

  it('converts moles to grams for calcium nitrate (0.433 mol)', () => {
    const res = convertFromMoles(0.433, 164.1, 1)
    expect(res.grams).toBeCloseTo(71.1, 1)
    expect(res.particles).toBeCloseTo(0.433 * AVOGADRO_NUMBER)
  })
})

describe('ch03Chem empirical, molecular, combustion & hydrate formulas', () => {
  it('determines empirical and molecular formula of ascorbic acid (vitamin C)', () => {
    const emp = calculateEmpiricalFormula([
      { symbol: 'C', massOrPercent: 40.92, atomicWeight: 12.01 },
      { symbol: 'H', massOrPercent: 4.58, atomicWeight: 1.008 },
      { symbol: 'O', massOrPercent: 54.5, atomicWeight: 16.0 }
    ])
    expect(emp.multiplier).toBe(3)
    expect(emp.empiricalFormula).toBe('C3H4O3')

    const mol = calculateMolecularFormula(
      emp.elements.map((e) => ({ symbol: e.symbol, subscript: e.subscript })),
      176.1
    )
    expect(mol.factor).toBe(2)
    expect(mol.molecularFormula).toBe('C6H8O6')
  })

  it('determines empirical formula of 2-propanol from combustion analysis', () => {
    const res = analyzeCombustionSample(0.255, 0.561, 0.306)
    expect(res.massC).toBeCloseTo(0.153, 2)
    expect(res.massH).toBeCloseTo(0.0342, 2)
    expect(res.massO).toBeCloseTo(0.068, 2)
    expect(res.empirical.empiricalFormula).toBe('C3H8O')
  })

  it('calculates hydrate water molecules for Epsom salts (MgSO4 · 7 H2O)', () => {
    const res = calculateHydrateWaterCount(5.061, 2.472, 120.37)
    expect(res.xRounded).toBe(7)
  })
})

describe('ch03Chem stoichiometry, limiting reactant & percent yield', () => {
  it('computes CO2 absorbed by 1.00 g LiOH', () => {
    const res = calculateStoichiometry(1.0, 23.95, 2, 44.01, 1)
    expect(res.gramsB).toBeCloseTo(0.919, 3)
  })

  it('computes CO2 formed from 1.00 g butane (C4H10)', () => {
    const res = calculateStoichiometry(1.0, 58.0, 2, 44.0, 8)
    expect(res.gramsB).toBeCloseTo(3.03, 2)
  })

  it('identifies limiting reactant and Before/Change/After table for NH3 synthesis', () => {
    const res = calculateLimitingReactant(3.0, 6.0, 1, 3, 2, 17.0)
    expect(res.limitingReactant).toBe('reactant2')
    expect(res.after.r1).toBeCloseTo(1.0, 2)
    expect(res.after.r2).toBeCloseTo(0, 2)
    expect(res.after.prod).toBeCloseTo(4.0, 2)
  })

  it('computes percent yield for adipic acid synthesis', () => {
    const res = calculateStoichiometry(25.0, 84.0, 2, 146.0, 2)
    expect(res.gramsB).toBeCloseTo(43.5, 1)
    expect(calculatePercentYield(33.5, res.gramsB)).toBeCloseTo(77.1, 0)
  })
})
