import { describe, it, expect } from 'vitest'
import {
  solveWeakAcidWithConjugateSalt,
  solveWeakAcidWithStrongAcid,
  solveWeakBaseWithConjugateSalt,
  calcBufferPH,
  calcRequiredBufferPartnerMoles,
  simulateBufferAddition,
  calcBloodBufferState,
  calcStrongAcidStrongBasePH,
  calcWeakAcidStrongBasePH,
  calcWeakBaseStrongAcidPH,
  calcDiproticAcidTitration,
  INDICATORS,
  isIndicatorSuitable,
  calcMolarSolubilityFromKsp,
  calcKspFromMolarSolubility,
  calcMassSolubilityFromMolar,
  calcCaF2SolubilityWithCommonIon,
  calcHydroxideSolubilityAtPH,
  calcFluorideSaltSolubilityAtPH,
  calcFreeMetalWithComplex,
  calcAgClSolubilityInNH3,
  calcAlOH3AmphotericSolubility,
  predictPrecipitation,
  calcSelectivePrecipitationAgPb,
  runQualitativeAnalysis
} from '../utils/ch17Chem'

describe('ch17Chem - Common-Ion Effect', () => {
  it('verifies 0.30 M CH3COOH + 0.30 M CH3COONa -> pH 4.74 (vs 2.64 pure)', () => {
    const res = solveWeakAcidWithConjugateSalt(1.8e-5, 0.3, 0.3)
    expect(res.purePH).toBeCloseTo(2.64, 1)
    expect(res.commonPHExact).toBeCloseTo(4.74, 2)
    expect(res.commonPHApprox).toBeCloseTo(4.74, 2)
    expect(res.commonPercentIonization).toBeLessThan(res.purePercentIonization)
  })

  it('verifies 0.20 M HF + 0.10 M HCl -> [F-] ≈ 1.36e-3 M and pH ≈ 1.00', () => {
    const res = solveWeakAcidWithStrongAcid(6.8e-4, 0.2, 0.1)
    expect(res.commonAnionConcApprox).toBeCloseTo(1.36e-3, 5)
    expect(res.commonAnionConcExact).toBeCloseTo(1.33e-3, 4)
    expect(res.commonPH).toBeCloseTo(1.0, 1)
  })

  it('verifies NH3 + NH4Cl suppresses OH- and lowers pH', () => {
    const res = solveWeakBaseWithConjugateSalt(1.8e-5, 0.1, 0.1)
    expect(res.commonPHExact).toBeCloseTo(9.26, 1)
    expect(res.commonPHExact).toBeLessThan(res.purePH)
  })
})

describe('ch17Chem - Buffers & Henderson-Hasselbalch', () => {
  it('calculates lactic acid buffer (0.12 M acid, 0.10 M salt, Ka = 1.4e-4) -> pH 3.77', () => {
    const res = calcBufferPH(1.4e-4, 0.12, 0.1)
    expect(res.hhPH).toBeCloseTo(3.77, 2)
    expect(res.exactPH).toBeCloseTo(3.78, 2)
    expect(res.isHHAccurate).toBe(true)
  })

  it('detects Henderson-Hasselbalch breakdown for dilute buffer (1e-3 M CH3COOH, 1e-4 M CH3COONa)', () => {
    const res = calcBufferPH(1.8e-5, 1.0e-3, 1.0e-4)
    expect(res.hhPH).toBeCloseTo(3.74, 2)
    expect(res.exactPH).toBeCloseTo(4.06, 2)
    expect(res.isHHAccurate).toBe(false)
  })

  it('calculates moles of NH4Cl needed for 2.0 L of 0.10 M NH3 at pH 9.00 -> 0.36 mol', () => {
    // pKa(NH4+) = 14 - (-log10(1.8e-5)) = 9.2553
    const pKaNH4 = 14 + Math.log10(1.8e-5)
    const molesNH4 = calcRequiredBufferPartnerMoles(pKaNH4, 9.0, 2.0 * 0.1, 'base')
    expect(molesNH4).toBeCloseTo(0.36, 2)
  })

  it('simulates adding 5.0 mL of 4.0 M NaOH (0.020 mol) to 1.000 L 0.300 M acetate buffer vs pure water', () => {
    const res = simulateBufferAddition({
      ka: 1.8e-5,
      acidMol: 0.3,
      baseMol: 0.3,
      initialVolL: 1.0,
      addedType: 'base',
      addedMol: 0.02,
      addedVolL: 0.005
    })
    expect(res.initialPH).toBeCloseTo(4.74, 2)
    expect(res.finalPH).toBeCloseTo(4.80, 2)
    expect(res.deltaPH).toBeCloseTo(0.06, 2)
    expect(res.overwhelmed).toBe(false)
    expect(res.waterFinalPH).toBeCloseTo(12.30, 2)
  })

  it('evaluates blood buffer state at normal 20:1 ratio -> pH 7.40', () => {
    const normal = calcBloodBufferState(0.024, 0.0012, 6.1)
    expect(normal.pH).toBeCloseTo(7.40, 2)
    expect(normal.status).toBe('normal')

    const acidosis = calcBloodBufferState(0.024, 0.0024, 6.1)
    expect(acidosis.status).toBe('acidosis')
  })
})

describe('ch17Chem - Acid-Base Titrations & Polyprotic Acids', () => {
  it('verifies strong acid + strong base titration (50 mL 0.100 M HCl + 0.100 M NaOH)', () => {
    expect(calcStrongAcidStrongBasePH(50, 0.1, 0, 0.1)).toBeCloseTo(1.0, 2)
    expect(calcStrongAcidStrongBasePH(50, 0.1, 49, 0.1)).toBeCloseTo(3.0, 2)
    expect(calcStrongAcidStrongBasePH(50, 0.1, 50, 0.1)).toBeCloseTo(7.0, 2)
    expect(calcStrongAcidStrongBasePH(50, 0.1, 51, 0.1)).toBeCloseTo(11.0, 2)
  })

  it('verifies weak acid + strong base titration (50 mL 0.100 M CH3COOH + 0.100 M NaOH)', () => {
    expect(calcWeakAcidStrongBasePH(50, 0.1, 1.8e-5, 0, 0.1)).toBeCloseTo(2.87, 1)
    expect(calcWeakAcidStrongBasePH(50, 0.1, 1.8e-5, 25, 0.1)).toBeCloseTo(4.745, 2)
    expect(calcWeakAcidStrongBasePH(50, 0.1, 1.8e-5, 45, 0.1)).toBeCloseTo(5.70, 2)
    expect(calcWeakAcidStrongBasePH(50, 0.1, 1.8e-5, 50, 0.1)).toBeCloseTo(8.72, 2)
    expect(calcWeakAcidStrongBasePH(50, 0.1, 1.8e-5, 51, 0.1)).toBeCloseTo(11.0, 2)
  })

  it('verifies weak base + strong acid equivalence point (50 mL 0.100 M NH3 + 50 mL 0.100 M HCl -> pH 5.28)', () => {
    expect(calcWeakBaseStrongAcidPH(50, 0.1, 1.8e-5, 50, 0.1)).toBeCloseTo(5.28, 2)
  })

  it('verifies diprotic acid H3PO3 (pKa1 = 1.3, pKa2 = 6.7) titration & species fractions', () => {
    const half2 = calcDiproticAcidTitration(50, 0.1, Math.pow(10, -1.3), Math.pow(10, -6.7), 75, 0.1)
    expect(half2.pH).toBeCloseTo(6.7, 1)
    expect(half2.alpha1).toBeCloseTo(0.5, 1)
    expect(half2.alpha2).toBeCloseTo(0.5, 1)
  })

  it('evaluates indicator suitability for weak acid + strong base', () => {
    const phenolphthalein = INDICATORS.find((i) => i.id === 'phenolphthalein')!
    const methylRed = INDICATORS.find((i) => i.id === 'methyl-red')!
    expect(isIndicatorSuitable(phenolphthalein, 7.0, 10.5)).toBe(true)
    expect(isIndicatorSuitable(methylRed, 7.0, 10.5)).toBe(false)
  })
})

describe('ch17Chem - Solubility Equilibria, Factors, Complex Ions & Precipitation', () => {
  it('calculates Ksp of Ag2CrO4 from [Ag+] = 1.3e-4 M -> 1.1e-12', () => {
    const s = 1.3e-4 / 2
    const ksp = calcKspFromMolarSolubility(s, 2, 1)
    expect(ksp).toBeCloseTo(1.0985e-12, 14)
  })

  it('calculates molar and mass solubility of CaF2 (Ksp = 3.9e-11) -> 2.1e-4 M, 0.0167 g/L', () => {
    const s = calcMolarSolubilityFromKsp(3.9e-11, 1, 2)
    expect(s).toBeCloseTo(2.136e-4, 6)
    const massS = calcMassSolubilityFromMolar(s, 78.1)
    expect(massS).toBeCloseTo(0.0167, 3)
  })

  it('verifies CaF2 common-ion suppression in 0.010 M Ca(NO3)2 vs 0.010 M NaF', () => {
    const inCa = calcCaF2SolubilityWithCommonIon('Ca2+', 0.01)
    expect(inCa.approxS).toBeCloseTo(3.12e-5, 6)
    expect(inCa.exactS).toBeCloseTo(3.12e-5, 6)

    const inF = calcCaF2SolubilityWithCommonIon('F-', 0.01)
    expect(inF.approxS).toBeCloseTo(3.9e-7, 8)
    expect(inF.exactS).toBeCloseTo(3.9e-7, 8)
  })

  it('verifies Mg(OH)2 solubility at pH 9.0 -> 0.18 M and PbF2 increases in acid', () => {
    expect(calcHydroxideSolubilityAtPH(1.8e-11, 9.0)).toBeCloseTo(0.18, 2)
    const pbf2Neutral = calcFluorideSaltSolubilityAtPH(3.3e-8, 7.0)
    const pbf2Acid = calcFluorideSaltSolubilityAtPH(3.3e-8, 2.0)
    expect(pbf2Acid).toBeGreaterThan(pbf2Neutral * 2)
  })

  it('verifies complex ion equilibrium (0.010 M Ag+ + 0.20 M NH3 -> [Ag+] = 1.5e-8 M)', () => {
    const res = calcFreeMetalWithComplex(0.01, 0.2, 1.7e7, 2)
    expect(res.freeMetalM).toBeCloseTo(1.47e-8, 9)
    expect(res.fractionComplexed).toBeGreaterThan(0.9999)
  })

  it('verifies AgCl dissolves much more in 1.0 M NH3 and Al(OH)3 shows U-shaped amphoterism', () => {
    const agcl = calcAgClSolubilityInNH3(1.0)
    expect(agcl.enhancementFactor).toBeGreaterThan(3000)

    const alLow = calcAlOH3AmphotericSolubility(2.0)
    const alMid = calcAlOH3AmphotericSolubility(7.0)
    const alHigh = calcAlOH3AmphotericSolubility(13.0)
    expect(alLow.totalSolubility).toBeGreaterThan(alMid.totalSolubility * 1000)
    expect(alHigh.totalSolubility).toBeGreaterThan(alMid.totalSolubility * 1000)
  })

  it('verifies PbSO4 precipitation prediction (Q = 6.4e-6 > Ksp = 6.3e-7)', () => {
    const res = predictPrecipitation({
      vol1L: 0.1,
      conc1M: 8.0e-3,
      vol2L: 0.4,
      conc2M: 5.0e-3,
      a: 1,
      b: 1,
      ksp: 6.3e-7
    })
    expect(res.qValue).toBeCloseTo(6.4e-6, 8)
    expect(res.status).toBe('precipitates')
  })

  it('verifies selective precipitation of Ag+ and Pb2+ with Cl-', () => {
    const res = calcSelectivePrecipitationAgPb(1.0e-2, 2.0e-2)
    expect(res.firstSalt).toBe('AgCl')
    expect(res.clThresholdAgCl).toBeCloseTo(1.8e-8, 10)
    expect(res.clThresholdPbCl2).toBeCloseTo(2.92e-2, 3)
    expect(res.percentAgRemoved).toBeGreaterThan(99.9)
  })

  it('runs 5-group cation qualitative analysis accurately', () => {
    const steps = runQualitativeAnalysis(['Ag+', 'Cu2+', 'Zn2+', 'Ca2+', 'K+'])
    expect(steps[0].precipitated.map((c) => c.id)).toEqual(['Ag+'])
    expect(steps[1].precipitated.map((c) => c.id)).toEqual(['Cu2+'])
    expect(steps[2].precipitated.map((c) => c.id)).toEqual(['Zn2+'])
    expect(steps[3].precipitated.map((c) => c.id)).toEqual(['Ca2+'])
    expect(steps[4].precipitated.map((c) => c.id)).toEqual(['K+'])
  })
})
