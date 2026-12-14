import { describe, expect, it } from 'vitest'
import {
  COMMON_ANIONS,
  COMMON_CATIONS,
  ISOTOPE_PRESETS,
  OIL_DROP_OBSERVATIONS,
  buildIonicFormula,
  calcAtomsAlongLength,
  calcAverageAtomicWeight,
  calcCathodeRayDeflection,
  calcElectronMassFromOilDrop,
  calcEmpiricalFormula,
  calcMultipleProportionRatio,
  calcNuclideComposition,
  calcRutherfordScatterFraction,
  estimateElectronsOnOilDrop,
  getAlkaneAndAlcohol,
  nameBinaryMolecular,
  solveTwoIsotopeAbundance
} from '../utils/ch02Chem'

describe('ch02Chem utilities', () => {
  it('verifies Law of Multiple Proportions for H2O vs H2O2 and nitrogen oxides', () => {
    const waterVsPeroxide = calcMultipleProportionRatio(1.0, 8.0, 1.0, 16.0)
    expect(waterVsPeroxide.ratioBperA1).toBeCloseTo(8.0, 4)
    expect(waterVsPeroxide.ratioBperA2).toBeCloseTo(16.0, 4)
    expect(waterVsPeroxide.nearestInt1).toBe(1)
    expect(waterVsPeroxide.nearestInt2).toBe(2)

    const coVsCo2 = calcMultipleProportionRatio(12.0, 16.0, 12.0, 32.0)
    expect(coVsCo2.nearestInt1).toBe(1)
    expect(coVsCo2.nearestInt2).toBe(2)
  })

  it('calculates electron mass from Millikan charge and Thomson e/m ratio', () => {
    const mass = calcElectronMassFromOilDrop(1.602e-19, 1.76e8)
    expect(mass).toBeCloseTo(9.102e-28, 30)
  })

  it('evaluates cathode ray balance and oil drop electron counts', () => {
    expect(calcCathodeRayDeflection(0.5, 0.5).balanced).toBe(true)
    expect(calcCathodeRayDeflection(0.8, 0.3).direction).toBe('up')
    expect(calcCathodeRayDeflection(0.2, 0.7).direction).toBe('down')

    const counts = OIL_DROP_OBSERVATIONS.map((d) => estimateElectronsOnOilDrop(d.chargeC))
    expect(counts).toEqual([1, 2, 3, 4])
  })

  it('estimates Rutherford gold-foil large-angle scattering fraction', () => {
    const frac = calcRutherfordScatterFraction(270, 1.0e-2, 2)
    expect(frac).toBeCloseTo(2.74e-9, 11)
  })

  it('computes nuclide composition and atomic alignment counts', () => {
    const au = calcNuclideComposition(79, 118, 79)
    expect(au.massNumber).toBe(197)
    expect(au.netCharge).toBe(0)
    expect(au.isNeutral).toBe(true)

    const ti3Plus = calcNuclideComposition(22, 26, 19)
    expect(ti3Plus.massNumber).toBe(48)
    expect(ti3Plus.netCharge).toBe(3)
    expect(ti3Plus.chargeLabel).toBe('3+')
    expect(ti3Plus.isCation).toBe(true)

    const s2Minus = calcNuclideComposition(16, 16, 18)
    expect(s2Minus.massNumber).toBe(32)
    expect(s2Minus.netCharge).toBe(-2)
    expect(s2Minus.chargeLabel).toBe('2−')
    expect(s2Minus.isAnion).toBe(true)

    // Sample Exercise 2.1: 17.9 mm coin, 288 pm Ag atom -> 6.22e7
    const agCount = calcAtomsAlongLength(17.9, 288)
    expect(agCount).toBeCloseTo(6.215e7, -4)
  })

  it('calculates average atomic weights for Cl, C, Si, Br and solves Cu isotope abundances', () => {
    const cl = ISOTOPE_PRESETS.find((p) => p.id === 'Cl')!
    expect(calcAverageAtomicWeight(cl.isotopes).atomicWeight).toBeCloseTo(35.45, 2)

    const c = ISOTOPE_PRESETS.find((p) => p.id === 'C')!
    expect(calcAverageAtomicWeight(c.isotopes).atomicWeight).toBeCloseTo(12.01, 2)

    const si = ISOTOPE_PRESETS.find((p) => p.id === 'Si')!
    expect(calcAverageAtomicWeight(si.isotopes).atomicWeight).toBeCloseTo(28.09, 2)

    const br = ISOTOPE_PRESETS.find((p) => p.id === 'Br')!
    expect(calcAverageAtomicWeight(br.isotopes).atomicWeight).toBeCloseTo(79.90, 2)

    const cuAbundance = solveTwoIsotopeAbundance(62.9296, 64.9278, 63.55)
    expect(cuAbundance.abundance1Percent).toBeCloseTo(68.95, 1)
    expect(cuAbundance.abundance2Percent).toBeCloseTo(31.05, 1)
  })

  it('reduces molecular formulas to empirical formulas', () => {
    const glucose = calcEmpiricalFormula({ C: 6, H: 12, O: 6 })
    expect(glucose.molecularFormula).toBe('C₆H₁₂O₆')
    expect(glucose.empiricalFormula).toBe('CH₂O')
    expect(glucose.divisor).toBe(6)

    const tetracarbonDioxide = calcEmpiricalFormula({ C: 4, O: 2 })
    expect(tetracarbonDioxide.molecularFormula).toBe('C₄O₂')
    expect(tetracarbonDioxide.empiricalFormula).toBe('C₂O')
  })

  it('builds balanced ionic formulas with parentheses and GCD reduction', () => {
    const al3 = COMMON_CATIONS.find((c) => c.id === 'Al3+')!
    const o2 = COMMON_ANIONS.find((a) => a.id === 'O2-')!
    const al2o3 = buildIonicFormula(al3, o2)
    expect(al2o3.formula).toBe('Al₂O₃')

    const mg2 = COMMON_CATIONS.find((c) => c.id === 'Mg2+')!
    const no3 = COMMON_ANIONS.find((a) => a.id === 'NO3-')!
    const mgNo32 = buildIonicFormula(mg2, no3)
    expect(mgNo32.formula).toBe('Mg(NO₃)₂')
    expect(mgNo32.needsAnionParens).toBe(true)

    const ti4 = COMMON_CATIONS.find((c) => c.id === 'Ti4+')!
    const tio2 = buildIonicFormula(ti4, o2)
    expect(tio2.formula).toBe('TiO₂')
    expect(tio2.wasReduced).toBe(true)

    const nh4 = COMMON_CATIONS.find((c) => c.id === 'NH4+')!
    const so4 = COMMON_ANIONS.find((a) => a.id === 'SO4^2-')!
    const nh4so4 = buildIonicFormula(nh4, so4)
    expect(nh4so4.formula).toBe('(NH₄)₂SO₄')
    expect(nh4so4.needsCationParens).toBe(true)
  })

  it('names binary molecular compounds with mono- omission and vowel elision', () => {
    expect(nameBinaryMolecular('C', 1, 'O', 1)).toEqual({
      formula: 'CO',
      englishName: 'carbon monoxide'
    })
    expect(nameBinaryMolecular('N', 2, 'O', 4)).toEqual({
      formula: 'N₂O₄',
      englishName: 'dinitrogen tetroxide'
    })
    expect(nameBinaryMolecular('P', 1, 'Cl', 5)).toEqual({
      formula: 'PCl₅',
      englishName: 'phosphorus pentachloride'
    })
    expect(nameBinaryMolecular('Cl', 2, 'O', 3)).toEqual({
      formula: 'Cl₂O₃',
      englishName: 'dichlorine trioxide'
    })
  })

  it('generates alkane and alcohol formulas and names for n = 1..8', () => {
    const c1 = getAlkaneAndAlcohol(1)
    expect(c1.alkaneNameEn).toBe('methane')
    expect(c1.alkaneFormula).toBe('CH₄')
    expect(c1.alcoholNameEn).toBe('methanol')
    expect(c1.alcoholFormula).toBe('CH₃OH')

    const c3 = getAlkaneAndAlcohol(3)
    expect(c3.alkaneNameEn).toBe('propane')
    expect(c3.alcoholNameEn).toBe('1-propanol')
    expect(c3.hasPositionIsomers).toBe(true)

    const c5 = getAlkaneAndAlcohol(5)
    expect(c5.alkaneFormula).toBe('C₅H₁₂')
    expect(c5.alkaneState).toBe('無色液體')
  })
})
