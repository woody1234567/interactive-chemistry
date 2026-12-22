import { describe, expect, it } from 'vitest'
import {
  ANNUAL_BACKGROUND_SOURCES,
  computeBindingEnergy,
  computeDecayProduct,
  computeEffectiveDose,
  computeExposedDoseFromActivity,
  computePetCoincidenceTimeDiffPs,
  countDecayChainEmissions,
  curieToBecquerel,
  decayConstantFromHalfLife,
  elapsedTimeFromFraction,
  estimateBeltCenterNeutrons,
  estimateReactorPowerState,
  evaluateFusionReadiness,
  generateDecayCurvePoints,
  getElementSymbol,
  gyToRad,
  halfLifeFromTwoPoints,
  nuclearMassFromAtomicMass,
  predictNuclearStability,
  radiocarbonAge,
  remainingAmount,
  simulateChainReactionGenerations,
  solveTransmutation,
  svToRem,
  U238_DECAY_CHAIN,
  uraniumLeadRockAge,
  wasteStorageYears,
  energyPerMolFromDeltaU
} from '../utils/ch21Chem'

describe('ch21Chem: nuclear equations & decay modes', () => {
  it('resolves element symbols and balances alpha, beta, positron, EC, and gamma decays', () => {
    expect(getElementSymbol(92)).toBe('U')
    expect(getElementSymbol(86)).toBe('Rn')
    expect(getElementSymbol(118)).toBe('Og')

    // Ra-226 alpha decay -> Rn-222
    const ra = computeDecayProduct(88, 226, 'alpha')
    expect(ra.daughterZ).toBe(86)
    expect(ra.daughterA).toBe(222)
    expect(ra.daughterSymbol).toBe('Rn')

    // I-131 beta- decay -> Xe-131
    const i131 = computeDecayProduct(53, 131, 'beta')
    expect(i131.daughterZ).toBe(54)
    expect(i131.daughterA).toBe(131)
    expect(i131.daughterSymbol).toBe('Xe')

    // C-11 positron emission -> B-11
    const c11 = computeDecayProduct(6, 11, 'positron')
    expect(c11.daughterZ).toBe(5)
    expect(c11.daughterA).toBe(11)
    expect(c11.daughterSymbol).toBe('B')

    // Hg-201 electron capture -> Au-201
    const hg201 = computeDecayProduct(80, 201, 'electron-capture')
    expect(hg201.daughterZ).toBe(79)
    expect(hg201.daughterA).toBe(201)
    expect(hg201.daughterSymbol).toBe('Au')
    expect(hg201.particleOnReactantSide).toBe(true)

    // Tc-99m gamma emission
    const tc = computeDecayProduct(43, 99, 'gamma')
    expect(tc.daughterZ).toBe(43)
    expect(tc.daughterA).toBe(99)
  })
})

describe('ch21Chem: belt of stability & decay chains', () => {
  it('predicts decay modes accurately relative to the belt of stability', () => {
    // C-14: Z=6, N=8 -> above belt -> beta-
    const c14 = predictNuclearStability(6, 8)
    expect(c14.region).toBe('above-belt')
    expect(c14.predictedDecayZh).toContain('β⁻')

    // Xe-118: Z=54, N=64 -> below belt -> positron / EC
    const xe118 = predictNuclearStability(54, 64)
    expect(xe118.region).toBe('below-belt')

    // U-238: Z=92 >= 84 -> heavy-unstable -> alpha
    const u238 = predictNuclearStability(92, 146)
    expect(u238.region).toBe('heavy-unstable')
    expect(u238.predictedDecayZh).toContain('α')

    // He-4: doubly magic
    const he4 = predictNuclearStability(2, 2)
    expect(he4.isDoublyMagic).toBe(true)
    expect(he4.region).toBe('on-belt')

    // Belt center rises above 1:1 for heavy nuclei
    expect(estimateBeltCenterNeutrons(16)).toBe(16)
    expect(estimateBeltCenterNeutrons(83)).toBeGreaterThan(120)
  })

  it('verifies U-238 -> Pb-206 decay chain emissions (8 alpha, 6 beta)', () => {
    const counts = countDecayChainEmissions(92, 238, 82, 206)
    expect(counts.alphaCount).toBe(8)
    expect(counts.betaCount).toBe(6)
    expect(U238_DECAY_CHAIN).toHaveLength(15)
    expect(U238_DECAY_CHAIN[0]?.symbol).toBe('U')
    expect(U238_DECAY_CHAIN[14]?.symbol).toBe('Pb')
    expect(U238_DECAY_CHAIN[14]?.a).toBe(206)
  })
})

describe('ch21Chem: nuclear transmutations', () => {
  it('solves condensed notation transmutations accurately', () => {
    // 14N(alpha, p)17O
    const rutherford = solveTransmutation(7, 14, 'alpha', 'p')
    expect(rutherford.productZ).toBe(8)
    expect(rutherford.productA).toBe(17)
    expect(rutherford.productSymbol).toBe('O')
    expect(rutherford.needsAccelerator).toBe(true)

    // 27Al(n, alpha)24Na
    const al = solveTransmutation(13, 27, 'n', 'alpha')
    expect(al.productZ).toBe(11)
    expect(al.productA).toBe(24)
    expect(al.productSymbol).toBe('Na')
    expect(al.needsAccelerator).toBe(false)

    // 238U(n, beta-)239Np
    const np = solveTransmutation(92, 238, 'n', 'beta')
    expect(np.productZ).toBe(93)
    expect(np.productA).toBe(239)
    expect(np.productSymbol).toBe('Np')
  })
})

describe('ch21Chem: decay kinetics, activity & radiometric dating', () => {
  it('matches textbook half-life and activity examples', () => {
    // Co-60: t1/2 = 5.27 yr, 1.000 mg after 15.81 yr (3 half-lives) -> 0.125 mg
    expect(remainingAmount(1.0, 5.27, 15.81)).toBeCloseTo(0.125, 4)

    // 4.0 mCi -> 1.48e8 Bq (~1.5e8 Bq)
    expect(curieToBecquerel(4.0e-3)).toBeCloseTo(1.48e8, -5)

    // Sr-90: 1.000 g -> 0.953 g in 2.00 yr -> t1/2 ~ 28.8 yr, 5.00 yr -> 0.887 g
    const tHalfSr = halfLifeFromTwoPoints(1.0, 0.953, 2.0)
    expect(tHalfSr).toBeCloseTo(28.8, 0)
    expect(remainingAmount(1.0, tHalfSr, 5.0)).toBeCloseTo(0.887, 3)

    // Peat moss C-14: 0.350 vs 0.446 mCi, t1/2 = 5700 yr -> ~2000 yr
    const ageC14 = radiocarbonAge(0.35, 0.446, 5700)
    expect(ageC14).toBeGreaterThan(1950)
    expect(ageC14).toBeLessThan(2050)

    // Rock U-238 / Pb-206: 1.000 mg U-238 and 0.257 mg Pb-206 -> ~1.7e9 yr
    const rock = uraniumLeadRockAge(1.0, 0.257, 4.5e9)
    expect(rock.originalU238Mg).toBeCloseTo(1.297, 3)
    expect(rock.ageYr / 1e9).toBeCloseTo(1.69, 1)

    // Cs-137 decay to 35.2% with t1/2 = 30.2 yr -> ~45.5 yr
    expect(elapsedTimeFromFraction(0.352, 30.2)).toBeCloseTo(45.5, 1)

    // Curve points and decay constant
    expect(decayConstantFromHalfLife(28.8)).toBeCloseTo(0.02407, 4)
    const pts = generateDecayCurvePoints(10, 28.8, 120, 20)
    expect(pts).toHaveLength(21)
    expect(pts[0]?.amount).toBe(10)
  })
})

describe('ch21Chem: PET detection, mass defect & binding energy', () => {
  it('computes PET coincidence timing, reaction energy, and nuclear binding energies', () => {
    // 15 cm offset -> 2 * 0.15 m / 2.9979e8 m/s ≈ 1000.7 ps
    expect(computePetCoincidenceTimeDiffPs(15)).toBeCloseTo(1000.7, 0)

    // U-238 alpha decay: delta m = -0.0046 u -> -4.13e11 J/mol
    const dEU238 = energyPerMolFromDeltaU(-0.0046)
    expect(dEU238 / 1e11).toBeCloseTo(-4.13, 1)

    // Co-60 nuclear mass from atomic mass (59.933819 u, Z=27) -> 59.919007 u
    expect(nuclearMassFromAtomicMass(59.933819, 27)).toBeCloseTo(59.919007, 5)

    // He-4 binding energy: mass defect 0.03038 u, BE = 4.53e-12 J, BE/nucleon = 1.13e-12 J
    const he4 = computeBindingEnergy(2, 4, 4.00150)
    expect(he4.massDefectU).toBeCloseTo(0.03038, 5)
    expect(he4.bindingEnergyJ / 1e-12).toBeCloseTo(4.53, 1)
    expect(he4.bindingEnergyPerNucleonJ / 1e-12).toBeCloseTo(1.13, 1)

    // Fe-56 binding energy per nucleon ~ 1.41e-12 J (peak)
    const fe56 = computeBindingEnergy(26, 56, 55.92068)
    expect(fe56.bindingEnergyPerNucleonJ / 1e-12).toBeCloseTo(1.41, 1)
  })
})

describe('ch21Chem: fission, fusion & radiation doses', () => {
  it('models criticality, reactor control, fusion readiness, and dose conversions', () => {
    const sub = simulateChainReactionGenerations(0.7, 4)
    expect(sub.state).toBe('subcritical')
    const crit = simulateChainReactionGenerations(1.0, 4)
    expect(crit.state).toBe('critical')
    const sup = simulateChainReactionGenerations(2.0, 4)
    expect(sup.state).toBe('supercritical')
    expect(sup.generations[4]).toBe(16)

    const pwr = estimateReactorPowerState(50, 'h2o')
    expect(pwr.criticality).toBe('critical')
    expect(wasteStorageYears(28.8, 10)).toBeCloseTo(288, 1)

    expect(evaluateFusionReadiness(10).canOvercomeCoulomb).toBe(false)
    expect(evaluateFusionReadiness(50).canOvercomeCoulomb).toBe(true)

    // Dose conversions: 0.010 Gy alpha (RBE=10) -> 0.10 Sv = 10 rem
    expect(gyToRad(1)).toBe(100)
    expect(svToRem(1)).toBe(100)
    const dose = computeEffectiveDose(0.01, 'alpha')
    expect(dose.effectiveRem).toBeCloseTo(10, 4)
    expect(dose.effectiveSv).toBeCloseTo(0.1, 4)

    // Exposure calculation (Exercise 21.37: 65 kg, 240 s, 15 mCi beta, 8.75e-14 J, 7.5% absorbed, RBE=1)
    const exp = computeExposedDoseFromActivity(15e-3, 240, 8.75e-14, 0.075, 65, 1.0)
    expect(exp.activityBq).toBeCloseTo(5.55e8, -5)
    expect(exp.absorbedGy).toBeCloseTo(1.345e-5, 7)

    // Background radiation total ~ 3.59 mSv (~3.6 mSv)
    const totalBg = ANNUAL_BACKGROUND_SOURCES.reduce((acc, s) => acc + s.mSvPerYear, 0)
    expect(totalBg).toBeCloseTo(3.59, 2)
  })
})
