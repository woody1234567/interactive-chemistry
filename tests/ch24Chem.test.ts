import { describe, expect, it } from 'vitest'
import {
  AMINO_ACIDS_20,
  AROMATIC_HYDROGENATION,
  CARBON_OXIDATION_LADDER,
  FUNCTIONAL_GROUPS,
  STRAIGHT_CHAIN_ALKANES,
  acidToBaseRatio,
  alkaneHydrogenCount,
  analyzeDnaDuplex,
  calculateOctaneNumber,
  combustionHeatPerCH2,
  computeResonanceEnergy,
  diproticAminoAcidSpeciation,
  isChiralCenter,
  maltoseCondensationDeltaG,
  mapLinear,
  piBondRotationBarrierKj,
  triproticAcidicAminoAcidSpeciation
} from '../utils/ch24Chem'

describe('ch24Chem hydrocarbon & aromatic logic', () => {
  it('stores 10 straight-chain alkanes with monotonically increasing boiling points', () => {
    expect(STRAIGHT_CHAIN_ALKANES).toHaveLength(10)
    expect(STRAIGHT_CHAIN_ALKANES[0]!.bpC).toBe(-161)
    expect(STRAIGHT_CHAIN_ALKANES[9]!.bpC).toBe(174)
    for (let i = 1; i < STRAIGHT_CHAIN_ALKANES.length; i++) {
      expect(STRAIGHT_CHAIN_ALKANES[i]!.bpC).toBeGreaterThan(STRAIGHT_CHAIN_ALKANES[i - 1]!.bpC)
    }
  })

  it('computes hydrogen counts for alkanes and cycloalkanes', () => {
    expect(alkaneHydrogenCount(4, 0)).toBe(10)
    expect(alkaneHydrogenCount(6, 1)).toBe(12)
    expect(alkaneHydrogenCount(3, 1)).toBe(6)
    expect(alkaneHydrogenCount(5, 0)).toBe(12)
  })

  it('calculates octane number and cycloalkane ring strain per CH2', () => {
    expect(calculateOctaneNumber(91)).toBe(91)
    expect(calculateOctaneNumber(65)).toBe(65)
    expect(calculateOctaneNumber(120)).toBe(100)
    expect(combustionHeatPerCH2(-2089, 3)).toBeCloseTo(-696.33, 1)
    expect(combustionHeatPerCH2(-3317, 5)).toBeCloseTo(-663.4, 1)
  })

  it('models pi-bond rotation barrier peaking at 250 kJ/mol at 90°', () => {
    expect(piBondRotationBarrierKj(0)).toBeCloseTo(0, 5)
    expect(piBondRotationBarrierKj(90)).toBeCloseTo(250, 5)
    expect(piBondRotationBarrierKj(180)).toBeCloseTo(0, 5)
  })

  it('computes benzene resonance stabilization energy accurately', () => {
    expect(
      computeResonanceEnergy(
        AROMATIC_HYDROGENATION.hypotheticalTrieneKj,
        AROMATIC_HYDROGENATION.benzeneActualKj
      )
    ).toBe(146)
  })
})

describe('ch24Chem functional groups, chirality, and biomolecules', () => {
  it('covers 5-step carbon oxidation ladder from -4 to +4 and 11 functional groups', () => {
    expect(CARBON_OXIDATION_LADDER).toHaveLength(5)
    expect(CARBON_OXIDATION_LADDER[0]!.carbonOxidationState).toBe(-4)
    expect(CARBON_OXIDATION_LADDER[4]!.carbonOxidationState).toBe(4)
    expect(FUNCTIONAL_GROUPS).toHaveLength(11)
  })

  it('detects chirality accurately for 4-group tetrahedral carbons', () => {
    // 2-bromopentane: H, Br, CH3, C3H7 -> chiral
    expect(isChiralCenter(['H', 'Br', 'CH₃', 'CH₂CH₂CH₃'])).toBe(true)
    // Replacing Br with CH3 -> achiral
    expect(isChiralCenter(['H', 'CH₃', 'CH₃', 'CH₂CH₂CH₃'])).toBe(false)
    // Butan-2-ol -> chiral
    expect(isChiralCenter(['H', 'OH', 'CH₃', 'CH₂CH₃'])).toBe(true)
  })

  it('classifies 20 human amino acids with 9 essential amino acids', () => {
    expect(AMINO_ACIDS_20).toHaveLength(20)
    expect(AMINO_ACIDS_20.filter((a) => a.essential)).toHaveLength(9)
    expect(AMINO_ACIDS_20.filter((a) => a.chargeAtPh7 === 1)).toHaveLength(3)
    expect(AMINO_ACIDS_20.filter((a) => a.chargeAtPh7 === -1)).toHaveLength(2)
  })

  it('calculates amino acid zwitterion speciation and glycine blood ratio', () => {
    // Serine at pH 5.7 (between 2.19 and 9.21) is overwhelmingly zwitterionic
    const ser = diproticAminoAcidSpeciation(5.7, 2.19, 9.21)
    expect(ser.fZwitter).toBeGreaterThan(0.999)
    expect(ser.fPos + ser.fZwitter + ser.fNeg).toBeCloseTo(1, 6)

    // At pH = pKa1, positive and zwitterion fractions are roughly equal
    const atPka1 = diproticAminoAcidSpeciation(2.19, 2.19, 9.21)
    expect(atPka1.fPos).toBeCloseTo(atPka1.fZwitter, 4)

    // Glutamic acid at pH 7.4 has net charge ~ -1
    const glu = triproticAcidicAminoAcidSpeciation(7.4, 2.10, 4.07, 9.47)
    expect(glu.avgCharge).toBeCloseTo(-1.0, 1)

    // Glycine pKa = 9.8 at blood pH 7.4 -> [neutral]/[anionic] = 10^(9.8 - 7.4) ≈ 251.19
    expect(acidToBaseRatio(9.8, 7.4)).toBeCloseTo(251.19, 1)
  })

  it('computes maltose condensation standard free energy', () => {
    // 2 Glucose(s) -> Maltose(s) + H2O(l)
    // (-1334.42 + -237.13) - 2*(-910.56) = +249.57 kJ/mol
    expect(maltoseCondensationDeltaG()).toBeCloseTo(249.57, 2)
  })

  it('analyzes DNA duplex complement, Chargaff ratios, H-bonds, and Na+ counterions', () => {
    const res = analyzeDnaDuplex('5\'-AGTTACTGG-3\'')
    expect(res.strand5to3).toBe('AGTTACTGG')
    expect(res.complement3to5).toBe('TCAATGACC')
    expect(res.length).toBe(9)
    // A(2)+T(3)+G(3)+C(1) -> 5 A-T pairs (10 H-bonds) + 4 G-C pairs (12 H-bonds) = 22 H-bonds
    expect(res.hBonds).toBe(22)
    expect(res.atRatioDuplex).toBe(1)
    expect(res.cgRatioDuplex).toBe(1)
    expect(res.gcPercent).toBeCloseTo((4 / 9) * 100, 2)

    const dodecamer = analyzeDnaDuplex('ATGCATGCATGC')
    expect(dodecamer.length).toBe(12)
    expect(dodecamer.naCounterions).toBe(24)
  })

  it('maps SVG linear coordinates safely', () => {
    expect(mapLinear(50, 0, 100, 10, 210)).toBe(110)
    expect(mapLinear(5, 10, 10, 0, 100)).toBe(50)
  })
})
