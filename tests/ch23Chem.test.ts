import { describe, expect, it } from 'vitest'
import {
  GROUP_RADII_COMPARISON,
  PERIOD4_METALS,
  buildAbsorptionCurvePath,
  buildTrendPolyline,
  computeCOHbFraction,
  computeChelateThermo,
  computeOpticalRotation,
  deltaKJPerMolToWavelengthNm,
  getComplementaryColorInfo,
  getMagneticSpinGrid,
  getTransitionIonConfig,
  solveMetalOxidationState,
  solveOctahedralCFT,
  solveSquarePlanarCFT,
  solveTetrahedralCFT,
  wavelengthToDeltaKJPerMol,
  wavelengthToEnergyJ
} from '../utils/ch23Chem'

describe('ch23Chem Period 4 & electron configuration utilities', () => {
  it('contains all 10 Period 4 transition metals and lanthanide contraction pairs', () => {
    expect(PERIOD4_METALS).toHaveLength(10)
    expect(PERIOD4_METALS[0]!.symbol).toBe('Sc')
    expect(PERIOD4_METALS[9]!.symbol).toBe('Zn')

    const group4 = GROUP_RADII_COMPARISON.find((g) => g.group === 4)!
    expect(Math.abs(group4.p5Radius - group4.p6Radius)).toBeLessThanOrEqual(2)
    const group5 = GROUP_RADII_COMPARISON.find((g) => g.group === 5)!
    expect(group5.p5Radius).toBe(group5.p6Radius)
  })

  it('removes 4s electrons before 3d electrons', () => {
    expect(getTransitionIonConfig('Fe', 0)).toMatchObject({ dCount: 6, sCount: 2, configLabel: '[Ar] 3d⁶ 4s²' })
    expect(getTransitionIonConfig('Fe', 2)).toMatchObject({ dCount: 6, sCount: 0, configLabel: '[Ar] 3d⁶', unpairedFreeIon: 4 })
    expect(getTransitionIonConfig('Fe', 3)).toMatchObject({ dCount: 5, sCount: 0, configLabel: '[Ar] 3d⁵', unpairedFreeIon: 5 })
    expect(getTransitionIonConfig('Cr', 0)).toMatchObject({ dCount: 5, sCount: 1, configLabel: '[Ar] 3d⁵ 4s¹' })
    expect(getTransitionIonConfig('Cu', 1)).toMatchObject({ dCount: 10, sCount: 0, unpairedFreeIon: 0 })
    expect(getTransitionIonConfig('Co', 3)).toMatchObject({ dCount: 6, sCount: 0, unpairedFreeIon: 4 })
  })

  it('builds valid SVG trend polyline coordinates', () => {
    const radii = PERIOD4_METALS.map((m) => m.metallicRadiusPm)
    const res = buildTrendPolyline(radii)
    expect(res.points).toHaveLength(10)
    expect(res.polyline.length).toBeGreaterThan(20)
    expect(res.yTicks).toHaveLength(5)
  })
})

describe('ch23Chem magnetism & Curie temperature model', () => {
  it('switches ferromagnetic Ni from ordered to paramagnetic above 354 °C', () => {
    const below = getMagneticSpinGrid('ferromagnetic', false, 25)
    expect(below.isAboveCritical).toBe(false)
    expect(below.netMomentPercent).toBe(100)

    const above = getMagneticSpinGrid('ferromagnetic', false, 400)
    expect(above.isAboveCritical).toBe(true)
    expect(above.netMomentPercent).toBe(0)
  })

  it('keeps antiferromagnetic net moment at zero and ferrimagnetic nonzero', () => {
    expect(getMagneticSpinGrid('antiferromagnetic', false, -200).netMomentPercent).toBe(0)
    expect(getMagneticSpinGrid('ferrimagnetic', false, 25).netMomentPercent).toBeGreaterThan(0)
    expect(getMagneticSpinGrid('diamagnetic', true, 25).netMomentPercent).toBeLessThan(0)
  })
})

describe('ch23Chem coordination charge, chelate thermodynamics & optical activity', () => {
  it('calculates metal oxidation states accurately', () => {
    // [Rh(NH3)5Cl](NO3)2 -> complex charge +2, 5 NH3 (0), 1 Cl (-1) => Rh +3
    expect(solveMetalOxidationState(2, [{ charge: 0, count: 5 }, { charge: -1, count: 1 }])).toBe(3)
    // [Ni(CN)4]4- -> Ni(0)
    expect(solveMetalOxidationState(-4, [{ charge: -1, count: 4 }])).toBe(0)
    // [MoOCl4]2- -> Mo(+4)
    expect(solveMetalOxidationState(-2, [{ charge: -2, count: 1 }, { charge: -1, count: 4 }])).toBe(4)
  })

  it('reproduces Cu(II) NH3 vs en chelate effect thermodynamics at 27 °C', () => {
    const mono = computeChelateThermo(-46, -8.4, 300.15)
    const chel = computeChelateThermo(-54, 23, 300.15)
    expect(mono.deltaG_kJ).toBeCloseTo(-43.48, 1)
    expect(chel.deltaG_kJ).toBeCloseTo(-60.9, 1)
    expect(chel.log10K).toBeGreaterThan(mono.log10K + 2.5)
  })

  it('computes COHb binding fraction for 0.1% CO (1000 ppm)', () => {
    const pct = computeCOHbFraction(1000, 210)
    expect(pct).toBeCloseTo(50, 0)
  })

  it('computes optical rotation and racemic cancellation', () => {
    expect(computeOpticalRotation(50, 30).rotationDeg).toBe(0)
    expect(computeOpticalRotation(100, 30).rotationDeg).toBe(30)
    expect(computeOpticalRotation(0, 30).rotationDeg).toBe(-30)
  })
})

describe('ch23Chem color, photon energy & crystal-field theory solvers', () => {
  it('converts wavelength, photon energy, and molar Δ values accurately', () => {
    // Exercise 23.27: 500 nm -> ~239.3 kJ/mol
    expect(wavelengthToDeltaKJPerMol(500)).toBeCloseTo(239.25, 1)
    // Exercise 23.63: 610 nm -> ~3.26e-19 J, ~196.1 kJ/mol
    expect(wavelengthToEnergyJ(610)).toBeCloseTo(3.2565e-19, 22)
    expect(wavelengthToDeltaKJPerMol(610)).toBeCloseTo(196.1, 1)
    // Exercise 23.66: 545 nm -> ~219.5 kJ/mol
    expect(wavelengthToDeltaKJPerMol(545)).toBeCloseTo(219.5, 1)
    // Exercise 23.106: [MoI6]3- Δ = 198.58 kJ/mol -> ~602.4 nm
    expect(deltaKJPerMolToWavelengthNm(198.58)).toBeCloseTo(602.4, 1)
  })

  it('maps absorbed wavelengths to complementary observed colors', () => {
    expect(getComplementaryColorInfo(680).observedZh).toContain('綠')
    expect(getComplementaryColorInfo(460).observedZh).toContain('橘')
    expect(getComplementaryColorInfo(350).absorbedZh).toContain('紫外光')
    const curve = buildAbsorptionCurvePath(500, 0.8)
    expect(curve.linePath.startsWith('M ')).toBe(true)
    expect(curve.areaPath.endsWith('Z')).toBe(true)
  })

  it('solves octahedral high-spin vs low-spin configurations accurately', () => {
    // [CoF6]3- : d6 high-spin -> 4 unpaired, paramagnetic
    const coF6 = solveOctahedralCFT(6, 0.65, false)
    expect(coF6.isLowSpin).toBe(false)
    expect(coF6.unpaired).toBe(4)
    expect(coF6.isParamagnetic).toBe(true)
    expect(coF6.cfseDelta).toBeCloseTo(-0.4, 2)

    // [Co(CN)6]3- : d6 low-spin -> 0 unpaired, diamagnetic
    const coCN6 = solveOctahedralCFT(6, 1.58, false)
    expect(coCN6.isLowSpin).toBe(true)
    expect(coCN6.unpaired).toBe(0)
    expect(coCN6.isParamagnetic).toBe(false)
    expect(coCN6.cfseDelta).toBeCloseTo(-2.4, 2)

    // Period 5/6 heavy row is invariably low spin even with weak-field ligand
    const rhCl6 = solveOctahedralCFT(6, 0.55, true)
    expect(rhCl6.isLowSpin).toBe(true)
    expect(rhCl6.unpaired).toBe(0)

    // [Fe(CN)6]3- d5 low spin -> 1 unpaired; [FeF6]3- d5 high spin -> 5 unpaired
    expect(solveOctahedralCFT(5, 1.58, false).unpaired).toBe(1)
    expect(solveOctahedralCFT(5, 0.65, false).unpaired).toBe(5)
  })

  it('solves tetrahedral and square-planar Ni2+ (d8) & Mn2+ (d5) complexes', () => {
    // Sample Exercise 23.8: [NiCl4]2- tetrahedral (2 unpaired), [Ni(CN)4]2- square-planar (0 unpaired)
    const niTet = solveTetrahedralCFT(8)
    expect(niTet.unpaired).toBe(2)
    expect(niTet.isParamagnetic).toBe(true)

    const niSP = solveSquarePlanarCFT(8)
    expect(niSP.unpaired).toBe(0)
    expect(niSP.isParamagnetic).toBe(false)

    // Tetrahedral [MnCl4]2- d5 -> 5 unpaired
    expect(solveTetrahedralCFT(5).unpaired).toBe(5)
  })
})
