import { describe, expect, it } from 'vitest'
import {
  analyze1sMoSpecies,
  analyzePeriod2ValenceMo,
  BOND_CURVE_PRESETS,
  calculateAX2NetDipole,
  calculateBondOrder,
  count90DegreeInteractions,
  countSigmaPiBonds,
  DELOCALIZED_SYSTEMS,
  morsePotentialKjPerMol,
  PERIOD2_DIATOMIC_PRESETS,
  photonEnergyKjPerMolFromWavelengthNm,
  predictVseprGeometry,
  sampleMorseCurve
} from '../utils/ch09Chem'

describe('ch09Chem — VSEPR geometry & repulsion model', () => {
  it('predicts basic octet electron-domain and molecular geometries', () => {
    expect(predictVseprGeometry(2, 0)?.molecularGeometryEn).toBe('Linear')
    expect(predictVseprGeometry(3, 0)?.molecularGeometryEn).toBe('Trigonal planar')
    expect(predictVseprGeometry(2, 1)?.molecularGeometryEn).toBe('Bent')
    expect(predictVseprGeometry(4, 0)?.molecularGeometryEn).toBe('Tetrahedral')
    expect(predictVseprGeometry(3, 1)?.molecularGeometryEn).toBe('Trigonal pyramidal')
    expect(predictVseprGeometry(2, 2)?.molecularGeometryEn).toBe('Bent')
  })

  it('predicts expanded valence-shell geometries (5 and 6 domains)', () => {
    expect(predictVseprGeometry(5, 0)?.molecularGeometryEn).toBe('Trigonal bipyramidal')
    expect(predictVseprGeometry(4, 1)?.molecularGeometryEn).toBe('Seesaw')
    expect(predictVseprGeometry(3, 2)?.molecularGeometryEn).toBe('T-shaped')
    expect(predictVseprGeometry(2, 3)?.molecularGeometryEn).toBe('Linear')
    expect(predictVseprGeometry(6, 0)?.molecularGeometryEn).toBe('Octahedral')
    expect(predictVseprGeometry(5, 1)?.molecularGeometryEn).toBe('Square pyramidal')
    expect(predictVseprGeometry(4, 2)?.molecularGeometryEn).toBe('Square planar')
    expect(predictVseprGeometry(7, 0)).toBeNull()
  })

  it('shows equatorial position has fewer 90° repulsions than axial in trigonal bipyramid', () => {
    const eq = count90DegreeInteractions('equatorial')
    const ax = count90DegreeInteractions('axial')
    expect(eq.at90Deg).toBe(2)
    expect(ax.at90Deg).toBe(3)
    expect(eq.isPreferredForLonePair).toBe(true)
    expect(ax.isPreferredForLonePair).toBe(false)
  })
})

describe('ch09Chem — Molecular polarity & dipole vector sum', () => {
  it('gives zero net dipole for linear AX2 (180°) regardless of bond polarity', () => {
    const res = calculateAX2NetDipole(2.0, 180)
    expect(res.netDipoleD).toBe(0)
    expect(res.isPolar).toBe(false)
  })

  it('reproduces water net dipole (~1.85 D) from O-H bond dipole (~1.51 D) at 104.5°', () => {
    const res = calculateAX2NetDipole(1.511, 104.5)
    expect(res.netDipoleD).toBeCloseTo(1.85, 2)
    expect(res.isPolar).toBe(true)
  })

  it('increases net dipole as bond angle decreases from 180° to 100°', () => {
    const d180 = calculateAX2NetDipole(1.5, 180).netDipoleD
    const d120 = calculateAX2NetDipole(1.5, 120).netDipoleD
    const d100 = calculateAX2NetDipole(1.5, 100).netDipoleD
    expect(d120).toBeGreaterThan(d180)
    expect(d100).toBeGreaterThan(d120)
  })
})

describe('ch09Chem — Valence-bond Morse potential curve', () => {
  it('reaches minimum energy -De at equilibrium bond length re for H2', () => {
    const h2 = BOND_CURVE_PRESETS.H2
    const atRe = morsePotentialKjPerMol(h2.rePm, h2.deKjPerMol, h2.rePm, h2.aPerPm)
    const atShort = morsePotentialKjPerMol(50, h2.deKjPerMol, h2.rePm, h2.aPerPm)
    const atLong = morsePotentialKjPerMol(500, h2.deKjPerMol, h2.rePm, h2.aPerPm)
    expect(atRe).toBeCloseTo(-436, 4)
    expect(atShort).toBeGreaterThan(atRe)
    expect(atLong).toBeCloseTo(0, 0)
  })

  it('samples curve points cleanly across range', () => {
    const pts = sampleMorseCurve('Cl2', 40)
    expect(pts).toHaveLength(41)
    const minPt = pts.reduce((acc, p) => (p.energyKjPerMol < acc.energyKjPerMol ? p : acc), pts[0]!)
    expect(minPt.rPm).toBeGreaterThan(185)
    expect(minPt.rPm).toBeLessThan(215)
  })
})

describe('ch09Chem — Multiple bonds & delocalized π systems', () => {
  it('counts sigma and pi bonds accurately for ethane, ethene, ethyne, methanal', () => {
    expect(countSigmaPiBonds(7, 0, 0)).toEqual({ sigmaBonds: 7, piBonds: 0, sigmaElectrons: 14, piElectrons: 0 })
    expect(countSigmaPiBonds(4, 1, 0)).toEqual({ sigmaBonds: 5, piBonds: 1, sigmaElectrons: 10, piElectrons: 2 })
    expect(countSigmaPiBonds(2, 0, 1)).toEqual({ sigmaBonds: 3, piBonds: 2, sigmaElectrons: 6, piElectrons: 4 })
    expect(countSigmaPiBonds(2, 1, 0)).toEqual({ sigmaBonds: 3, piBonds: 1, sigmaElectrons: 6, piElectrons: 2 })
  })

  it('matches electron accounting in benzene, NO3-, and O3 delocalized systems', () => {
    for (const sys of DELOCALIZED_SYSTEMS) {
      expect(sys.sigmaElectrons + sys.nonbondingInPlaneElectrons + sys.delocalizedPiElectrons).toBe(
        sys.valenceElectrons
      )
    }
  })
})

describe('ch09Chem — Molecular orbital (MO) theory', () => {
  it('computes bond order correctly', () => {
    expect(calculateBondOrder(2, 0)).toBe(1)
    expect(calculateBondOrder(2, 1)).toBe(0.5)
    expect(calculateBondOrder(2, 2)).toBe(0)
    expect(calculateBondOrder(8, 3)).toBe(2.5)
  })

  it('analyzes 1s MO species (H2+, H2, He2+, He2)', () => {
    const h2Plus = analyze1sMoSpecies(1)
    expect(h2Plus.bondOrder).toBe(0.5)
    expect(h2Plus.isStable).toBe(true)
    expect(h2Plus.magneticBehavior).toBe('paramagnetic')

    const h2 = analyze1sMoSpecies(2)
    expect(h2.bondOrder).toBe(1)
    expect(h2.magneticBehavior).toBe('diamagnetic')

    const he2Plus = analyze1sMoSpecies(3)
    expect(he2Plus.bondOrder).toBe(0.5)
    expect(he2Plus.isStable).toBe(true)
    expect(he2Plus.unpairedElectrons).toBe(1)

    const he2 = analyze1sMoSpecies(4)
    expect(he2.bondOrder).toBe(0)
    expect(he2.isStable).toBe(false)
  })

  it('predicts Period 2 homonuclear & heteronuclear MOs, bond orders, and magnetism', () => {
    // B2: sp-mixing => pi2p below sigma2p => 2 unpaired electrons (paramagnetic), BO = 1
    const b2 = analyzePeriod2ValenceMo(6, 'sp-mixing')
    expect(b2.bondOrder).toBe(1)
    expect(b2.unpairedElectrons).toBe(2)
    expect(b2.magneticBehavior).toBe('paramagnetic')

    // C2: BO = 2, diamagnetic
    const c2 = analyzePeriod2ValenceMo(8, 'sp-mixing')
    expect(c2.bondOrder).toBe(2)
    expect(c2.magneticBehavior).toBe('diamagnetic')

    // N2: BO = 3, diamagnetic, HOMO = sigma2p, LUMO = pi*2p
    const n2 = analyzePeriod2ValenceMo(10, 'sp-mixing')
    expect(n2.bondOrder).toBe(3)
    expect(n2.magneticBehavior).toBe('diamagnetic')
    expect(n2.homoLabel).toBe('σ₂ₚ')
    expect(n2.lumoLabel).toBe('π*₂ₚ')

    // O2: BO = 2, 2 unpaired electrons (paramagnetic)
    const o2 = analyzePeriod2ValenceMo(12, 'no-mixing')
    expect(o2.bondOrder).toBe(2)
    expect(o2.unpairedElectrons).toBe(2)
    expect(o2.magneticBehavior).toBe('paramagnetic')

    // O2+ and NO (11 valence e-): BO = 2.5, 1 unpaired electron (paramagnetic)
    const o2Plus = analyzePeriod2ValenceMo(11, 'no-mixing')
    expect(o2Plus.bondOrder).toBe(2.5)
    expect(o2Plus.unpairedElectrons).toBe(1)
    expect(o2Plus.magneticBehavior).toBe('paramagnetic')

    // F2: BO = 1, diamagnetic; Ne2: BO = 0, unstable
    expect(analyzePeriod2ValenceMo(14, 'no-mixing').bondOrder).toBe(1)
    expect(analyzePeriod2ValenceMo(16, 'no-mixing').isStable).toBe(false)
    expect(PERIOD2_DIATOMIC_PRESETS.length).toBeGreaterThanOrEqual(10)
  })

  it('converts HOMO-LUMO absorption wavelength (170 nm for N2) to kJ/mol', () => {
    const eN2 = photonEnergyKjPerMolFromWavelengthNm(170)
    expect(eN2).toBeCloseTo(703.7, 0)
    expect(() => photonEnergyKjPerMolFromWavelengthNm(0)).toThrow()
  })
})
