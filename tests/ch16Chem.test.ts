import { describe, expect, it } from 'vitest'
import {
  ACID_BASE_INDICATORS,
  KW_25C,
  buildPercentIonizationCurve,
  calcConjugatePairConstants,
  calcKaFromPh,
  calcNeutralWaterState,
  calcPhSystemFromH,
  calcPhSystemFromOH,
  calcPhSystemFromPh,
  calcPolyproticSpeciation,
  calcStrongSolutionPh,
  evaluateSaltSolution,
  formatCh16Sci,
  getIndicatorAppearance,
  predictProtonTransfer,
  solveDiproticSolution,
  solveWeakAcidEquilibrium,
  solveWeakBaseEquilibrium
} from '../utils/ch16Chem'

describe('ch16Chem utilities', () => {
  it('predicts proton-transfer equilibrium direction from conjugate ladder', () => {
    // HSO4- + CO3^2- ⇌ SO4^2- + HCO3- => Kc > 1 (right)
    const pred1 = predictProtonTransfer('hso4', 'hco3')
    expect(pred1.favoredDirection).toBe('right')
    expect(pred1.kcRelation).toBe('Kc > 1')

    // H2CO3 + Cl- ⇌ HCO3- + HCl => Kc < 1 (left)
    const pred2 = predictProtonTransfer('h2co3', 'hcl')
    expect(pred2.favoredDirection).toBe('left')
    expect(pred2.kcRelation).toBe('Kc < 1')
  })

  it('computes water autoionization and pH/pOH across temperatures', () => {
    const water25 = calcNeutralWaterState(KW_25C)
    expect(water25.pH).toBeCloseTo(7.0, 2)
    expect(water25.hConc).toBeCloseTo(1.0e-7, 10)

    // 100 °C Kw = 5.6e-13 => neutral pH ≈ 6.13
    const water100 = calcNeutralWaterState(5.6e-13)
    expect(water100.pH).toBeCloseTo(6.126, 2)
    expect(water100.classification).toBe('neutral')

    // [OH-] = 0.010 M => [H+] = 1.0e-12 M, pH = 12.00
    const s1 = calcPhSystemFromOH(0.01)
    expect(s1.hConc).toBeCloseTo(1.0e-12, 15)
    expect(s1.pH).toBeCloseTo(12.0, 2)
    expect(s1.classification).toBe('basic')

    // [OH-] = 1.8e-9 M => [H+] = 5.56e-6 M, pH = 5.26
    const s2 = calcPhSystemFromOH(1.8e-9)
    expect(s2.pH).toBeCloseTo(5.26, 2)
    expect(s2.classification).toBe('acidic')

    // pOH = 10.24 => pH = 3.76, [H+] = 1.74e-4 M
    const s3 = calcPhSystemFromPh(14.0 - 10.24)
    expect(s3.hConc).toBeCloseTo(1.74e-4, 5)
    expect(calcPhSystemFromH(1.0e-3).pH).toBeCloseTo(3.0, 2)
  })

  it('evaluates acid-base indicator colors accurately', () => {
    const phenolphthalein = ACID_BASE_INDICATORS.find(i => i.id === 'phenolphthalein')!
    expect(getIndicatorAppearance(phenolphthalein, 6.0).state).toBe('acid')
    expect(getIndicatorAppearance(phenolphthalein, 9.0).state).toBe('transition')
    expect(getIndicatorAppearance(phenolphthalein, 11.0).state).toBe('base')
  })

  it('calculates strong acid and strong base pH including extreme dilution water correction', () => {
    // 0.040 M HClO4 => pH = 1.40
    const acid = calcStrongSolutionPh('acid', 0.040, 1)
    expect(acid.exactPh).toBeCloseTo(1.40, 2)
    expect(acid.waterCorrectionNeeded).toBe(false)

    // 0.028 M NaOH => pH = 12.45
    const naoh = calcStrongSolutionPh('base', 0.028, 1)
    expect(naoh.exactPh).toBeCloseTo(12.45, 2)

    // 0.0011 M Ca(OH)2 => [OH-] = 0.0022 M, pH = 11.34
    const caoh2 = calcStrongSolutionPh('base', 0.0011, 2)
    expect(caoh2.exactPh).toBeCloseTo(11.34, 2)

    // 1.2e-8 M KOH => naive pH < 7 (wrong), exact pH ≈ 7.03 (basic!)
    const diluteBase = calcStrongSolutionPh('base', 1.2e-8, 1)
    expect(diluteBase.waterCorrectionNeeded).toBe(true)
    expect(diluteBase.naivePh).toBeLessThan(7.0)
    expect(diluteBase.exactPh).toBeGreaterThan(7.0)
    expect(diluteBase.exactPh).toBeCloseTo(7.026, 2)
  })

  it('solves weak acid ICE tables, 5% rule vs quadratic, Ka from pH, and dilution curve', () => {
    // 0.30 M CH3COOH (Ka = 1.8e-5) => pH = 2.64, pct ≈ 0.77%, approx valid
    const acetic = solveWeakAcidEquilibrium(1.8e-5, 0.30)
    expect(acetic.pHExact).toBeCloseTo(2.64, 2)
    expect(acetic.pctExact).toBeCloseTo(0.77, 1)
    expect(acetic.approxValid).toBe(true)

    // 0.10 M HF (Ka = 6.8e-4) => approx fails (>5%), exact x = 7.9e-3, pH = 2.10, pct = 7.9%
    const hf = solveWeakAcidEquilibrium(6.8e-4, 0.10)
    expect(hf.approxValid).toBe(false)
    expect(hf.xExact).toBeCloseTo(7.9e-3, 4)
    expect(hf.pHExact).toBeCloseTo(2.10, 2)
    expect(hf.pctExact).toBeCloseTo(7.9, 1)

    // 0.10 M HCOOH with pH = 2.38 => Ka ≈ 1.8e-4, pct ≈ 4.2%
    const formic = calcKaFromPh(0.10, 2.38)
    expect(formic.kaExact).toBeCloseTo(1.8e-4, 5)
    expect(formic.percentIonization).toBeCloseTo(4.2, 1)

    // Percent ionization decreases as concentration increases
    const curve = buildPercentIonizationCurve(1.8e-5, 0.20, 20)
    expect(curve[0]!.pct).toBeGreaterThan(curve[curve.length - 1]!.pct)
  })

  it('computes polyprotic speciation fractions and diprotic carbonic acid pH', () => {
    // H3PO4 at pH = pKa2 = 7.2076 => alpha1 === alpha2
    const kaList = [7.5e-3, 6.2e-8, 4.2e-13]
    const pKa2 = -Math.log10(6.2e-8)
    const alphas = calcPolyproticSpeciation(pKa2, kaList)
    expect(alphas.reduce((a, b) => a + b, 0)).toBeCloseTo(1.0, 6)
    expect(alphas[1]).toBeCloseTo(alphas[2]!, 4)

    // 0.0037 M H2CO3 => pH ≈ 4.40, [CO3^2-] ≈ Ka2 = 5.6e-11
    const carbonic = solveDiproticSolution(4.3e-7, 5.6e-11, 0.0037)
    expect(carbonic.pH).toBeCloseTo(4.40, 2)
    expect(carbonic.secondConjugateConc).toBeCloseTo(5.6e-11, 13)
    expect(carbonic.step2Negligible).toBe(true)
  })

  it('solves weak base equilibrium and Ka * Kb = Kw conjugate relationship', () => {
    // 0.15 M NH3 (Kb = 1.8e-5) => [OH-] = 1.6e-3 M, pH = 11.21
    const nh3 = solveWeakBaseEquilibrium(1.8e-5, 0.15)
    expect(nh3.xExact).toBeCloseTo(1.63e-3, 4)
    expect(nh3.pHExact).toBeCloseTo(11.21, 2)

    // HF (pKa = 3.17) => F- (Kb = 1.5e-11)
    const pair = calcConjugatePairConstants(-Math.log10(6.8e-4))
    expect(pair.kb).toBeCloseTo(1.47e-11, 12)
    expect(pair.pKa + pair.pKb).toBeCloseTo(14.0, 6)
  })

  it('evaluates salt hydrolysis across neutral, basic, acidic, amphiprotic, and dual-hydrolysis salts', () => {
    expect(evaluateSaltSolution('na', 'cl').result).toBe('neutral')
    expect(evaluateSaltSolution('ca', 'ch3coo').result).toBe('basic')
    expect(evaluateSaltSolution('nh4', 'cl').result).toBe('acidic')
    expect(evaluateSaltSolution('al3', 'no3').result).toBe('acidic')
    expect(evaluateSaltSolution('na', 'hpo4').result).toBe('basic')
    expect(evaluateSaltSolution('na', 'h2po4').result).toBe('acidic')
    // NH4CH3COO: Ka(NH4+) = 5.6e-10, Kb(CH3COO-) = 5.6e-10 => neutral
    expect(evaluateSaltSolution('nh4', 'ch3coo').result).toBe('neutral')
  })

  it('formats scientific notation cleanly', () => {
    expect(formatCh16Sci(1.8e-5, 1)).toBe('1.8 × 10⁻⁵')
  })
})
