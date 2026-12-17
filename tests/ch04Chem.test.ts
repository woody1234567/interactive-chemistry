import { describe, it, expect } from 'vitest'
import {
  ANTACID_AGENTS,
  OXIDATION_NUMBER_CASES,
  TITRATION_SCENARIOS,
  calculateAntacidNeutralizedMoles,
  calculateDilutedMolarity,
  calculateEquivalenceVolumeML,
  calculateIonConcentrations,
  calculateLiquidSoluteMolarity,
  calculateMassForMolarity,
  calculateMolarityFromMass,
  calculateNeutralAnionCount,
  calculatePrecipitationTitrationMassPercent,
  calculateSolutionLimitingReactant,
  calculateStockVolumeNeeded,
  calculateTitrationSignal,
  calculateTitrationUnknownMolarity,
  checkSolubility,
  predictDisplacementReaction,
  solveOxidationNumber
} from '../utils/ch04Chem'

describe('ch04Chem - Electrolytes & Ion Ratios', () => {
  it('computes anion count for electrical neutrality', () => {
    // 6 cations of Ni2+ with SO4^2- -> 6 anions
    expect(calculateNeutralAnionCount(6, 2, 2)).toBe(6)
    // 6 cations of Ca2+ with NO3^- -> 12 anions
    expect(calculateNeutralAnionCount(6, 2, 1)).toBe(12)
    // 6 cations of Na+ with PO4^3- -> 2 anions
    expect(calculateNeutralAnionCount(6, 1, 3)).toBe(2)
    // 6 cations of Al3+ with SO4^2- -> 9 anions
    expect(calculateNeutralAnionCount(6, 3, 2)).toBe(9)
  })
})

describe('ch04Chem - Solubility Guidelines', () => {
  it('predicts soluble vs insoluble compounds and key exceptions', () => {
    // Na2CO3 soluble (alkali exception), CaCO3 insoluble
    expect(checkSolubility('Na+', 'CO3_2-').soluble).toBe(true)
    expect(checkSolubility('Ca2+', 'CO3_2-').soluble).toBe(false)

    // PbSO4 & BaSO4 insoluble (sulfate exceptions), MgSO4 soluble
    expect(checkSolubility('Pb2+', 'SO4_2-').soluble).toBe(false)
    expect(checkSolubility('Ba2+', 'SO4_2-').soluble).toBe(false)
    expect(checkSolubility('Mg2+', 'SO4_2-').soluble).toBe(true)

    // PbI2 & AgCl insoluble (halide exceptions), KCl soluble
    expect(checkSolubility('Pb2+', 'I-').soluble).toBe(false)
    expect(checkSolubility('Ag+', 'Cl-').soluble).toBe(false)
    expect(checkSolubility('K+', 'Cl-').soluble).toBe(true)

    // Mg(OH)2 insoluble, Ba(OH)2 & NaOH soluble
    expect(checkSolubility('Mg2+', 'OH-').soluble).toBe(false)
    expect(checkSolubility('Ba2+', 'OH-').soluble).toBe(true)
    expect(checkSolubility('Na+', 'OH-').soluble).toBe(true)

    // Nitrates & acetates always soluble
    expect(checkSolubility('Pb2+', 'NO3-').soluble).toBe(true)
    expect(checkSolubility('Pb2+', 'CH3COO-').soluble).toBe(true)
  })
})

describe('ch04Chem - Antacid Neutralization Capacity', () => {
  it('calculates moles of H+ neutralized per gram of antacid', () => {
    const mgoh2 = ANTACID_AGENTS.find((a) => a.id === 'mgoh2')!
    const aloh3 = ANTACID_AGENTS.find((a) => a.id === 'aloh3')!
    // 1.00 g Mg(OH)2 -> (1 / 58.32) * 2 ≈ 0.0343 mol H+
    expect(calculateAntacidNeutralizedMoles(mgoh2, 1.0)).toBeCloseTo(0.03429, 4)
    // 1.00 g Al(OH)3 -> (1 / 78.00) * 3 ≈ 0.03846 mol H+
    expect(calculateAntacidNeutralizedMoles(aloh3, 1.0)).toBeCloseTo(0.03846, 4)
  })
})

describe('ch04Chem - Oxidation Numbers & Activity Series', () => {
  it('solves all preset oxidation number cases accurately', () => {
    for (const c of OXIDATION_NUMBER_CASES) {
      const solved = solveOxidationNumber(c.totalCharge, c.knownContributions, c.targetCount)
      expect(solved).toBe(c.expectedOxNum)
    }
  })

  it('predicts displacement reactions from the activity series', () => {
    // Mg + Fe2+ -> occurs
    const mgFe = predictDisplacementReaction('Mg', 'Fe')
    expect(mgFe.occurs).toBe(true)
    expect(mgFe.netIonicEq).toBe('Mg(s) + Fe²⁺(aq) → Mg²⁺(aq) + Fe(s)')

    // Cu + Ag+ -> occurs & solution turns blue
    const cuAg = predictDisplacementReaction('Cu', 'Ag')
    expect(cuAg.occurs).toBe(true)
    expect(cuAg.solutionTurnsBlue).toBe(true)
    expect(cuAg.netIonicEq).toBe('Cu(s) + 2 Ag⁺(aq) → Cu²⁺(aq) + 2 Ag(s)')

    // Ag + Cu2+ -> NR
    const agCu = predictDisplacementReaction('Ag', 'Cu')
    expect(agCu.occurs).toBe(false)

    // Al + H+ -> occurs & produces H2
    const alH = predictDisplacementReaction('Al', 'H₂')
    expect(alH.occurs).toBe(true)
    expect(alH.producesH2Gas).toBe(true)
    expect(alH.netIonicEq).toBe('2 Al(s) + 6 H⁺(aq) → 2 Al³⁺(aq) + 3 H₂(g)')

    // Cu + H+ -> NR (below H2)
    const cuH = predictDisplacementReaction('Cu', 'H₂')
    expect(cuH.occurs).toBe(false)
  })
})

describe('ch04Chem - Molarity, Ion Concentrations & Dilution', () => {
  it('calculates molarity of 23.4 g Na2SO4 in 125 mL solution (~1.32 M)', () => {
    const res = calculateMolarityFromMass(23.4, 142.1, 125)
    expect(res.moles).toBeCloseTo(0.1647, 3)
    expect(res.volumeL).toBeCloseTo(0.125, 4)
    expect(res.molarity).toBeCloseTo(1.32, 2)
  })

  it('calculates individual ion concentrations in 0.025 M Ca(NO3)2', () => {
    const ions = calculateIonConcentrations(0.025, 1, 2, true)
    expect(ions.cationMolarity).toBeCloseTo(0.025, 4)
    expect(ions.anionMolarity).toBeCloseTo(0.05, 4)
    expect(ions.totalParticleMolarity).toBeCloseTo(0.075, 4)
  })

  it('calculates mass of Na2SO4 needed for 0.350 L of 0.500 M (~24.9 g)', () => {
    const res = calculateMassForMolarity(0.5, 0.35, 142.1)
    expect(res.moles).toBeCloseTo(0.175, 4)
    expect(res.massG).toBeCloseTo(24.87, 1)
  })

  it('calculates dilution stock volume (3.0 M H2SO4 -> 450 mL of 0.10 M = 15 mL)', () => {
    const res = calculateStockVolumeNeeded(3.0, 0.1, 450)
    expect(res.vConcML).toBeCloseTo(15.0, 2)
    expect(res.molesSolute).toBeCloseTo(0.045, 4)
    expect(res.waterToAddML).toBeCloseTo(435.0, 2)
  })

  it('calculates diluted molarity accurately', () => {
    const res = calculateDilutedMolarity(14.8, 10.0, 500.0)
    expect(res.mDil).toBeCloseTo(0.296, 3)
  })

  it('calculates molarity of ethanol in 5.0% v/v beer (~0.858 M)', () => {
    const res = calculateLiquidSoluteMolarity(50.0, 0.789, 46.0, 1.0)
    expect(res.molarity).toBeCloseTo(0.858, 3)
  })
})

describe('ch04Chem - Titration & Solution Stoichiometry', () => {
  it('calculates unknown NaOH concentration titrated by 45.7 mL of 0.500 M H2SO4 (~2.285 M)', () => {
    const res = calculateTitrationUnknownMolarity(0.5, 45.7, 20.0, 2)
    expect(res.molesStandard).toBeCloseTo(0.02285, 4)
    expect(res.molesAnalyte).toBeCloseTo(0.0457, 4)
    expect(res.analyteMolarity).toBeCloseTo(2.285, 2)
  })

  it('computes equivalence volume and sharp titration signal transition', () => {
    const scenario = TITRATION_SCENARIOS[0]! // 20.0 mL of 0.125 M HCl with 0.100 M NaOH -> 25.0 mL
    const vEq = calculateEquivalenceVolumeML(scenario)
    expect(vEq).toBeCloseTo(25.0, 2)
    expect(calculateTitrationSignal(10.0, vEq).phase).toBe('before')
    expect(calculateTitrationSignal(25.0, vEq).phase).toBe('equivalence')
    expect(calculateTitrationSignal(30.0, vEq).phase).toBe('after')
  })

  it('calculates chloride mass percent from Ag+ precipitation titration (~0.717%)', () => {
    const res = calculatePrecipitationTitrationMassPercent(0.1, 20.2, 35.45, 1, 10.0)
    expect(res.analyteMassG).toBeCloseTo(0.0716, 3)
    expect(res.massPercent).toBeCloseTo(0.716, 2)
  })

  it('finds limiting reactant and theoretical yield for K3PO4 + 3 AgNO3 -> Ag3PO4', () => {
    // 70.5 mg K3PO4 (212.3 g/mol) + 15.0 mL of 0.050 M AgNO3 -> AgNO3 limiting, ~0.105 g Ag3PO4
    const res = calculateSolutionLimitingReactant(70.5, 212.3, 1, 15.0, 0.05, 3, 1, 418.7)
    expect(res.limitingReactant).toBe('solution')
    expect(res.productMassG).toBeCloseTo(0.1047, 3)
  })
})
