import { describe, it, expect } from 'vitest'
import {
  LEWIS_MAIN_GROUP_ELEMENTS,
  getLewisDotSides,
  LATTICE_ENERGY_COMPOUNDS,
  calcIonPairElectrostaticEnergy,
  BORN_HABER_PRESETS,
  analyzeBornHaberCycle,
  classifyBondPolarity,
  calcDipoleMomentDebye,
  calcPartialChargeFromDipole,
  DIATOMIC_DIPOLE_PRESETS,
  calcFormalCharge,
  evaluateFormalCharges,
  FORMAL_CHARGE_CASES,
  calcAverageBondOrder,
  RESONANCE_CASES,
  REACTION_ENTHALPY_PRESETS,
  calcReactionEnthalpyFromBonds
} from '../utils/ch08Chem'

describe('ch08Chem — Lewis Symbols & Octet Rule', () => {
  it('contains 16 main-group elements across Periods 2 and 3', () => {
    expect(LEWIS_MAIN_GROUP_ELEMENTS).toHaveLength(16)
    const sulfur = LEWIS_MAIN_GROUP_ELEMENTS.find((e) => e.symbol === 'S')
    expect(sulfur?.valenceElectrons).toBe(6)
    expect(sulfur?.group).toBe(16)
  })

  it('spreads Lewis dots across 4 sides before pairing', () => {
    expect(getLewisDotSides(1)).toEqual([1, 0, 0, 0])
    expect(getLewisDotSides(4)).toEqual([1, 1, 1, 1])
    expect(getLewisDotSides(6)).toEqual([2, 2, 1, 1])
    expect(getLewisDotSides(8)).toEqual([2, 2, 2, 2])
    expect(getLewisDotSides(0)).toEqual([0, 0, 0, 0])
  })
})

describe('ch08Chem — Lattice Energy & Born–Haber Cycle', () => {
  it('orders CsI < NaF < CaO in increasing lattice energy', () => {
    const csi = LATTICE_ENERGY_COMPOUNDS.find((c) => c.formula === 'CsI')!
    const naf = LATTICE_ENERGY_COMPOUNDS.find((c) => c.formula === 'NaF')!
    const cao = LATTICE_ENERGY_COMPOUNDS.find((c) => c.formula === 'CaO')!
    expect(csi.latticeEnergyKJ).toBe(600)
    expect(naf.latticeEnergyKJ).toBe(910)
    expect(cao.latticeEnergyKJ).toBe(3414)
    expect(csi.latticeEnergyKJ).toBeLessThan(naf.latticeEnergyKJ)
    expect(naf.latticeEnergyKJ).toBeLessThan(cao.latticeEnergyKJ)
  })

  it('computes stronger Coulomb attraction for higher charge and shorter distance', () => {
    const nacl = calcIonPairElectrostaticEnergy(1, -1, 282)
    const mgo = calcIonPairElectrostaticEnergy(2, -2, 210)
    expect(nacl.energyKJPerMol).toBeLessThan(0)
    expect(Math.abs(mgo.energyKJPerMol)).toBeGreaterThan(Math.abs(nacl.energyKJPerMol) * 4)
  })

  it('verifies NaCl Born–Haber cycle sums to ΔH°f = -411 kJ/mol with lattice energy 788 kJ/mol', () => {
    const nacl = BORN_HABER_PRESETS.find((p) => p.id === 'nacl')!
    const analysis = analyzeBornHaberCycle(nacl.steps)
    expect(analysis.totalEndothermicKJ).toBe(726)
    expect(analysis.totalExothermicKJ).toBe(-1137)
    expect(analysis.netFormationKJ).toBe(-411)
    expect(analysis.latticeEnergyKJ).toBe(788)
  })

  it('shows hypothetical NaCl2 is strongly endothermic in Born–Haber cycle', () => {
    const nacl2 = BORN_HABER_PRESETS.find((p) => p.id === 'nacl2')!
    const analysis = analyzeBornHaberCycle(nacl2.steps)
    expect(analysis.netFormationKJ).toBeGreaterThan(2000)
  })
})

describe('ch08Chem — Bond Polarity, Electronegativity & Dipole Moments', () => {
  it('classifies F2 (nonpolar), HF (polar), and LiF (ionic) accurately', () => {
    expect(classifyBondPolarity(4.0, 4.0).category).toBe('nonpolar')
    expect(classifyBondPolarity(2.1, 4.0).category).toBe('polar')
    expect(classifyBondPolarity(2.1, 4.0).moreElectronegative).toBe('B')
    expect(classifyBondPolarity(1.0, 4.0).category).toBe('ionic')
  })

  it('calculates unit-charge dipole moment at 100 pm as 4.79 D', () => {
    expect(calcDipoleMomentDebye(1, 100)).toBeCloseTo(4.79, 2)
  })

  it('reproduces HCl dipole moment full-charge (6.08 D) and effective charge (0.178e)', () => {
    const hcl = DIATOMIC_DIPOLE_PRESETS.find((p) => p.id === 'hcl')!
    const result = calcPartialChargeFromDipole(hcl.dipoleDebye, hcl.bondLengthPm)
    expect(result.fullIonicDipoleD).toBeCloseTo(6.08, 2)
    expect(result.chargeInE).toBeCloseTo(0.178, 3)
  })

  it('reproduces ClF effective partial charge (0.113e) and gas-phase LiF (0.857e)', () => {
    const clf = DIATOMIC_DIPOLE_PRESETS.find((p) => p.id === 'clf')!
    const lif = DIATOMIC_DIPOLE_PRESETS.find((p) => p.id === 'lif')!
    expect(calcPartialChargeFromDipole(clf.dipoleDebye, clf.bondLengthPm).chargeInE).toBeCloseTo(0.113, 3)
    expect(calcPartialChargeFromDipole(lif.dipoleDebye, lif.bondLengthPm).chargeInE).toBeCloseTo(0.857, 3)
  })
})

describe('ch08Chem — Formal Charge & Resonance', () => {
  it('calculates CN- formal charges as C = -1, N = 0', () => {
    expect(calcFormalCharge(4, 6, 2)).toBe(-1)
    expect(calcFormalCharge(5, 6, 2)).toBe(0)
  })

  it('verifies formal charges sum to overall charge for all candidate cases', () => {
    for (const c of FORMAL_CHARGE_CASES) {
      for (const cand of c.candidates) {
        const res = evaluateFormalCharges(cand.atoms)
        expect(res.totalCharge).toBe(c.overallCharge)
      }
    }
  })

  it('identifies NCS- dominant structure formal charges as [-1, 0, 0]', () => {
    const ncs = FORMAL_CHARGE_CASES.find((c) => c.id === 'ncs')!
    const dominant = ncs.candidates.find((c) => c.isDominant)!
    expect(evaluateFormalCharges(dominant.atoms).charges).toEqual([-1, 0, 0])
  })

  it('calculates average bond order for resonance hybrids', () => {
    expect(calcAverageBondOrder(3, 2)).toBe(1.5) // O3
    expect(calcAverageBondOrder(4, 3)).toBe(1.33) // NO3- / SO3
    expect(calcAverageBondOrder(9, 6)).toBe(1.5) // Benzene
    for (const r of RESONANCE_CASES) {
      expect(r.measuredBondLengthPm).toBeGreaterThanOrEqual(r.doubleRefPm)
      expect(r.measuredBondLengthPm).toBeLessThanOrEqual(r.singleRefPm)
    }
  })
})

describe('ch08Chem — Bond Enthalpy Reaction ΔH Estimation', () => {
  it('estimates phosgene synthesis CO + Cl2 -> COCl2 as -141 kJ', () => {
    const phosgene = REACTION_ENTHALPY_PRESETS.find((p) => p.id === 'phosgene')!
    const res = calcReactionEnthalpyFromBonds(phosgene.broken, phosgene.formed)
    expect(res.brokenTotalKJ).toBe(1314)
    expect(res.formedTotalKJ).toBe(1455)
    expect(res.deltaHKJ).toBe(-141)
    expect(res.isExothermic).toBe(true)
  })

  it('shows oxygen turns methane-to-ethane conversion from endothermic (+42 kJ) to exothermic (-200.5 kJ)', () => {
    const direct = REACTION_ENTHALPY_PRESETS.find((p) => p.id === 'ch4-direct')!
    const withO2 = REACTION_ENTHALPY_PRESETS.find((p) => p.id === 'ch4-oxygen')!
    expect(calcReactionEnthalpyFromBonds(direct.broken, direct.formed).deltaHKJ).toBe(42)
    expect(calcReactionEnthalpyFromBonds(withO2.broken, withO2.formed).deltaHKJ).toBe(-200.5)
  })
})
