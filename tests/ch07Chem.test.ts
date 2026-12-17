import { describe, it, expect } from 'vitest'
import {
  MOSELEY_XRAY_DATA,
  moseleyFrequencyHz,
  fitMoseleyLine,
  predictMoseleyWavelengthPm,
  predictAtomicNumberFromWavelengthPm,
  PERIOD_2_3_ZEFF_DATA,
  calcSimpleZeff,
  calcSlaterZeff,
  generateRadialProbabilityCurves,
  estimateBondLengthPm,
  ISOELECTRONIC_SERIES_10,
  ISOELECTRONIC_SERIES_18,
  sortIsoelectronicDescending,
  SUCCESSIVE_IE_PERIOD3,
  findLargestIonizationJump,
  ELECTRON_AFFINITY_DATA,
  classifyElectronAffinity,
  calcGasPhaseElectronTransferKjMol,
  FIRST_IE_DATA
} from '../utils/ch07Chem'

describe('Chapter 7: Periodic Properties of the Elements Utilities', () => {
  describe('Moseley X-ray Linear Law', () => {
    it('fits sqrt(frequency) vs atomic number with near-perfect linearity', () => {
      const fit = fitMoseleyLine(MOSELEY_XRAY_DATA)
      expect(fit.rSquared).toBeGreaterThan(0.999)
      expect(fit.slope).toBeGreaterThan(0)
    })

    it('predicts Fe (Z=26) X-ray wavelength near 194 pm and identifies Z=36 (Kr) from 98.0 pm', () => {
      const feWavelength = predictMoseleyWavelengthPm(26)
      expect(feWavelength).toBeGreaterThan(188)
      expect(feWavelength).toBeLessThan(200)

      const predictedZ = predictAtomicNumberFromWavelengthPm(98.0)
      expect(Math.round(predictedZ)).toBe(36)
    })

    it('computes X-ray frequency from wavelength in pm', () => {
      const nuNe = moseleyFrequencyHz(1461)
      expect(nuNe).toBeCloseTo(2.052e17, -15)
    })
  })

  describe('Effective Nuclear Charge (Zeff) & Radial Penetration', () => {
    it('computes simple core-electron screening Zeff = Z - S_core', () => {
      expect(calcSimpleZeff(11, 10)).toBe(1) // Na
      expect(calcSimpleZeff(9, 2)).toBe(7) // F
      expect(calcSimpleZeff(17, 10)).toBe(7) // Cl
    })

    it('computes Slater rules Zeff accurately for F, Na, Si, and Cl', () => {
      // Fluorine (1s2 2s2 2p5): S = 0.35*6 + 0.85*2 = 3.80, Zeff = 5.20
      const f = calcSlaterZeff(9, 7, 2, 0)
      expect(f.screening).toBeCloseTo(3.8, 2)
      expect(f.zeff).toBeCloseTo(5.2, 2)

      // Sodium (1s2 2s2 2p6 3s1): S = 0.35*0 + 0.85*8 + 1.00*2 = 8.80, Zeff = 2.20
      const na = calcSlaterZeff(11, 1, 8, 2)
      expect(na.screening).toBeCloseTo(8.8, 2)
      expect(na.zeff).toBeCloseTo(2.2, 2)

      // Silicon (1s2 2s2 2p6 3s2 3p2): S = 0.35*3 + 0.85*8 + 2 = 9.85, Zeff = 4.15
      const si = calcSlaterZeff(14, 4, 8, 2)
      expect(si.zeff).toBeCloseTo(4.15, 2)

      // Chlorine (1s2 2s2 2p6 3s2 3p5): S = 0.35*6 + 0.85*8 + 2 = 10.90, Zeff = 6.10
      const cl = calcSlaterZeff(17, 7, 8, 2)
      expect(cl.zeff).toBeCloseTo(6.1, 2)
    })

    it('shows sharp drop in Zeff from Ne (Z=10) to Na (Z=11)', () => {
      const ne = PERIOD_2_3_ZEFF_DATA.find((e) => e.symbol === 'Ne')!
      const na = PERIOD_2_3_ZEFF_DATA.find((e) => e.symbol === 'Na')!
      expect(ne.advancedZeff).toBeGreaterThan(na.advancedZeff)
      expect(calcSimpleZeff(ne.z, ne.coreElectrons)).toBe(8)
      expect(calcSimpleZeff(na.z, na.coreElectrons)).toBe(1)
    })

    it('shows 2s radial probability is higher than 2p within 50 pm of the nucleus', () => {
      const curves = generateRadialProbabilityCurves(800, 80)
      const nearNucleus = curves.find((p) => Math.abs(p.rPm - 40) < 5)!
      expect(nearNucleus.p2s).toBeGreaterThan(nearNucleus.p2p)
    })
  })

  describe('Atomic Radii & Bond Length Estimation', () => {
    it('estimates bond lengths in methyl mercaptan (CH3SH) and CCl4', () => {
      expect(estimateBondLengthPm('C', 'S')).toBe(181) // exp 182 pm
      expect(estimateBondLengthPm('C', 'H')).toBe(107) // exp 110 pm
      expect(estimateBondLengthPm('S', 'H')).toBe(136) // exp 133 pm
      expect(estimateBondLengthPm('C', 'Cl')).toBe(178) // exp 177 pm
    })

    it('predicts P-Br in PBr3 is longer than As-Cl in AsCl3', () => {
      const pBr = estimateBondLengthPm('P', 'Br')
      const asCl = estimateBondLengthPm('As', 'Cl')
      expect(pBr).toBe(227)
      expect(asCl).toBe(221)
      expect(pBr).toBeGreaterThan(asCl)
    })
  })

  describe('Isoelectronic Series Radius Ordering', () => {
    it('orders 10-electron and 18-electron isoelectronic ions from largest to smallest', () => {
      const s10 = sortIsoelectronicDescending(ISOELECTRONIC_SERIES_10)
      expect(s10.map((i) => i.formula)).toEqual(['O²⁻', 'F⁻', 'Na⁺', 'Mg²⁺', 'Al³⁺'])
      for (let i = 0; i < s10.length - 1; i++) {
        expect(s10[i]!.radiusPm).toBeGreaterThan(s10[i + 1]!.radiusPm)
      }

      const s18 = sortIsoelectronicDescending(ISOELECTRONIC_SERIES_18)
      expect(s18.map((i) => i.formula)).toEqual(['S²⁻', 'Cl⁻', 'K⁺', 'Ca²⁺'])
      for (let i = 0; i < s18.length - 1; i++) {
        expect(s18[i]!.radiusPm).toBeGreaterThan(s18[i + 1]!.radiusPm)
      }
    })
  })

  describe('Ionization Energy & Successive Core Jumps', () => {
    it('identifies the exact core-electron ionization jump for Na through S', () => {
      for (const symbol of ['Na', 'Mg', 'Al', 'Si', 'P', 'S']) {
        const row = SUCCESSIVE_IE_PERIOD3.find((r) => r.symbol === symbol)!
        const jump = findLargestIonizationJump(row.valuesKjMol)
        expect(jump.fromStep).toBe(row.valenceCount)
        expect(jump.toStep).toBe(row.valenceCount + 1)
        expect(jump.ratio).toBeGreaterThan(3)
      }
    })

    it('captures the Be->B and N->O first ionization energy anomalies', () => {
      const getI1 = (sym: string) => FIRST_IE_DATA.find((e) => e.symbol === sym)!.i1KjMol
      expect(getI1('B')).toBeLessThan(getI1('Be'))
      expect(getI1('O')).toBeLessThan(getI1('N'))
      expect(getI1('Al')).toBeLessThan(getI1('Mg'))
      expect(getI1('S')).toBeLessThan(getI1('P'))
    })
  })

  describe('Electron Affinity & Gas-Phase Electron Transfer', () => {
    it('classifies halogens as exothermic-stable and noble gases / N as endothermic-unstable', () => {
      const cl = ELECTRON_AFFINITY_DATA.find((e) => e.symbol === 'Cl')!
      const ar = ELECTRON_AFFINITY_DATA.find((e) => e.symbol === 'Ar')!
      const n = ELECTRON_AFFINITY_DATA.find((e) => e.symbol === 'N')!
      expect(classifyElectronAffinity(cl.eaKjMol)).toBe('exothermic-stable')
      expect(classifyElectronAffinity(ar.eaKjMol)).toBe('endothermic-unstable')
      expect(classifyElectronAffinity(n.eaKjMol)).toBe('endothermic-unstable')
    })

    it('verifies K+ + H- is much more energetically favorable than K- + H+ in gas phase', () => {
      const kPlusHMinus = calcGasPhaseElectronTransferKjMol(419, -73)
      const kMinusHPlus = calcGasPhaseElectronTransferKjMol(1312, -48)
      expect(kPlusHMinus).toBe(346)
      expect(kMinusHPlus).toBe(1264)
      expect(kPlusHMinus).toBeLessThan(kMinusHPlus)
    })
  })
})
