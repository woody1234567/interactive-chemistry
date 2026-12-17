import { describe, expect, it } from 'vitest'
import {
  AVERAGE_BOND_ENTHALPIES,
  BOND_REACTION_PRESETS,
  HESS_PUZZLES,
  calcBatteryDischargePaths,
  calcBombCalibration,
  calcBombCalorimetry,
  calcCoffeeCupCalorimetry,
  calcElectrostaticCurve,
  calcElectrostaticPotentialEnergy,
  calcEnthalpyAndInternalEnergy,
  calcEnthalpyFromBondEnthalpies,
  calcFoodFuelValue,
  calcHeatFromSpecificHeat,
  calcInternalEnergyChange,
  calcMolarHeatCapacity,
  calcPVWork,
  calcReactionEnthalpyFromFormation,
  calcReactionHeatFromMass,
  calcTempChangeFromHeat,
  evaluateHessSteps,
  scaleThermochemicalDeltaH,
  solveUnknownReactantFormationEnthalpy
} from '../utils/ch05Chem'

describe('Chapter 5 Thermochemistry utilities', () => {
  describe('1. Electrostatic potential energy', () => {
    it('computes negative potential energy for Na+ and Cl- at 0.50 nm', () => {
      const res = calcElectrostaticPotentialEnergy(1, -1, 0.5)
      expect(res.interaction).toBe('attractive')
      expect(res.joulesPerPair).toBeCloseTo(-4.60288e-19, 22)
      expect(res.attoJoulesPerPair).toBeCloseTo(-0.4603, 3)
    })

    it('shows CaO (+2/-2) has 4x lower potential energy than NaCl (+1/-1) at equal separation', () => {
      const nacl = calcElectrostaticPotentialEnergy(1, -1, 0.28)
      const cao = calcElectrostaticPotentialEnergy(2, -2, 0.28)
      expect(cao.joulesPerPair / nacl.joulesPerPair).toBeCloseTo(4, 6)
    })

    it('computes positive potential energy for like charges and generates curve', () => {
      const rep = calcElectrostaticPotentialEnergy(1, 1, 0.46)
      expect(rep.interaction).toBe('repulsive')
      expect(rep.joulesPerPair).toBeGreaterThan(0)

      const curve = calcElectrostaticCurve(1, -1, 0.2, 1.0, 8)
      expect(curve).toHaveLength(9)
      expect(curve[0]!.aJ).toBeLessThan(curve[8]!.aJ)
    })
  })

  describe('2. First Law of Thermodynamics & State Functions', () => {
    it('matches Sample Exercise 5.1 (q = -1150 J, w = +480 J -> ΔE = -670 J)', () => {
      const res = calcInternalEnergyChange(-1150, 480)
      expect(res.deltaEJ).toBe(-670)
      expect(res.deltaEkJ).toBeCloseTo(-0.67, 4)
      expect(res.heatDirection).toBe('exothermic')
      expect(res.workDirection).toBe('on-system')
      expect(res.netDirection).toBe('loss')
    })

    it('keeps ΔE identical across battery discharge paths while q and w vary', () => {
      const paths = calcBatteryDischargePaths(-1000, 0.7)
      expect(paths.shortCircuit.qJ).toBe(-1000)
      expect(paths.shortCircuit.wJ).toBe(0)
      expect(paths.shortCircuit.deltaEJ).toBe(-1000)

      expect(paths.motor.wJ).toBeCloseTo(-700, 4)
      expect(paths.motor.qJ).toBeCloseTo(-300, 4)
      expect(paths.motor.deltaEJ).toBe(-1000)
    })
  })

  describe('3. Enthalpy and P-V Work', () => {
    it('matches Sample Exercise 5.2 (0.250 L -> 0.980 L at 136.8 kPa -> -99.86 J)', () => {
      const res = calcPVWork(136.8, 0.25, 0.98)
      expect(res.deltaVL).toBeCloseTo(0.73, 4)
      expect(res.workJ).toBeCloseTo(-99.864, 2)
      expect(res.direction).toBe('expansion')
    })

    it('computes positive work when gas contracts (1.55 L -> 0.85 L at 99.8 kPa)', () => {
      const res = calcPVWork(99.8, 1.55, 0.85)
      expect(res.workJ).toBeCloseTo(69.86, 2)
      expect(res.direction).toBe('compression')
    })

    it('distinguishes constant-pressure (ΔH = q_P) and constant-volume (ΔE = q_V)', () => {
      const cp = calcEnthalpyAndInternalEnergy(490, 100, 1.0, 3.14, 'constant-pressure')
      expect(cp.deltaHJ).toBe(490)
      expect(cp.wJ).toBeCloseTo(-214, 1)
      expect(cp.deltaEJ).toBeCloseTo(276, 1)

      const cv = calcEnthalpyAndInternalEnergy(490, 100, 1.0, 3.14, 'constant-volume')
      expect(cv.wJ).toBe(0)
      expect(cv.deltaEJ).toBe(490)
    })
  })

  describe('4. Enthalpies of Reaction & Stoichiometry', () => {
    it('scales and reverses ΔH according to thermochemical rules', () => {
      expect(scaleThermochemicalDeltaH(-890, 2, false)).toBe(-1780)
      expect(scaleThermochemicalDeltaH(-890, 1, true)).toBe(890)
      expect(scaleThermochemicalDeltaH(-484, 0.5, true)).toBe(242)
    })

    it('matches Sample Exercise 5.4 (4.50 g CH4 -> -250 kJ)', () => {
      const res = calcReactionHeatFromMass(4.5, 16.0, 1, -890)
      expect(res.moles).toBeCloseTo(0.28125, 4)
      expect(res.heatkJ).toBeCloseTo(-250.31, 1)
      expect(res.isExothermic).toBe(true)
    })
  })

  describe('5. Calorimetry & Specific Heat', () => {
    it('matches Sample Exercise 5.5 (250 g water, 22 -> 98 °C; molar heat capacity)', () => {
      const heat = calcHeatFromSpecificHeat(4.18, 250, 76)
      expect(heat.qJ).toBeCloseTo(79420, 0)
      expect(calcMolarHeatCapacity(4.18, 18.0)).toBeCloseTo(75.24, 2)
      expect(calcTempChangeFromHeat(450000, 0.82, 50000)).toBeCloseTo(10.98, 2)
    })

    it('matches Sample Exercise 5.6 (Coffee-cup HCl + NaOH -> -54.3 kJ/mol)', () => {
      const res = calcCoffeeCupCalorimetry({
        solutionMassG: 100,
        initialTempC: 21.0,
        finalTempC: 27.5,
        reactantMoles: 0.05
      })
      expect(res.deltaTC).toBeCloseTo(6.5, 2)
      expect(res.qRxnkJ).toBeCloseTo(-2.717, 3)
      expect(res.deltaHkJPerMol).toBeCloseTo(-54.34, 1)
      expect(res.isExothermic).toBe(true)
    })

    it('matches Bomb calibration & Sample Exercise 5.7 (methylhydrazine)', () => {
      const cCal = calcBombCalibration(1.0, 4.857)
      expect(cCal).toBeCloseTo(5.431, 3)

      const res = calcBombCalorimetry({
        cCalKJPerC: 7.794,
        initialTempC: 25.0,
        finalTempC: 39.5,
        sampleMassG: 4.0,
        molarMassGPerMol: 46.1
      })
      expect(res.qRxnkJ).toBeCloseTo(-113.013, 2)
      expect(res.kJPerMol).toBeCloseTo(-1302.5, 0)
    })
  })

  describe('6. Hess Law', () => {
    it('verifies all built-in Hess Law puzzles reach their target ΔH', () => {
      for (const puzzle of HESS_PUZZLES) {
        const res = evaluateHessSteps(
          puzzle.steps.map((s) => ({
            deltaHkJ: s.baseDeltaHkJ,
            multiplier: s.targetMultiplier,
            reversed: s.targetReversed
          }))
        )
        expect(res.totalDeltaHkJ).toBeCloseTo(puzzle.targetDeltaHkJ, 1)
      }
    })
  })

  describe('7. Standard Enthalpies of Formation', () => {
    it('calculates propane combustion (-2220 kJ) and benzene combustion (-3267 kJ)', () => {
      const propane = calcReactionEnthalpyFromFormation(
        [
          { coeff: 3, deltaHf: -393.5 },
          { coeff: 4, deltaHf: -285.8 }
        ],
        [
          { coeff: 1, deltaHf: -103.85 },
          { coeff: 5, deltaHf: 0 }
        ]
      )
      expect(propane.deltaHRxn).toBeCloseTo(-2219.85, 1)

      const benzene = calcReactionEnthalpyFromFormation(
        [
          { coeff: 6, deltaHf: -393.5 },
          { coeff: 3, deltaHf: -285.8 }
        ],
        [
          { coeff: 1, deltaHf: 49.0 },
          { coeff: 7.5, deltaHf: 0 }
        ]
      )
      expect(benzene.deltaHRxn).toBeCloseTo(-3267.4, 1)
    })

    it('matches Sample Exercise 5.12 (solving for ΔHf° of CaCO3 = -1207.1 kJ/mol)', () => {
      const caCo3 = solveUnknownReactantFormationEnthalpy(
        178.1,
        [
          { coeff: 1, deltaHf: -635.5 },
          { coeff: 1, deltaHf: -393.5 }
        ],
        [],
        1
      )
      expect(caCo3).toBeCloseTo(-1207.1, 1)
    })
  })

  describe('8. Bond Enthalpies', () => {
    it('matches CH4 + Cl2 (-104 kJ) and Sample Exercise 5.13 ethane combustion (-2831 kJ)', () => {
      const ch4Cl2 = BOND_REACTION_PRESETS.find((p) => p.id === 'ch4-cl2')!
      const r1 = calcEnthalpyFromBondEnthalpies(ch4Cl2.bondsBroken, ch4Cl2.bondsFormed)
      expect(r1.estimatedDeltaH).toBe(-104)

      const ethane = BOND_REACTION_PRESETS.find((p) => p.id === 'c2h6-combustion')!
      const r2 = calcEnthalpyFromBondEnthalpies(ethane.bondsBroken, ethane.bondsFormed)
      expect(r2.totalBroken).toBe(9117)
      expect(r2.totalFormed).toBe(11948)
      expect(r2.estimatedDeltaH).toBe(-2831)
      expect(AVERAGE_BOND_ENTHALPIES['O=O']).toBe(495)
    })
  })

  describe('9. Foods and Fuels', () => {
    it('matches Sample Exercise 5.14 (breakfast cereal 654 kJ ≈ 650 kJ, ~2 servings for 3 km)', () => {
      const res = calcFoodFuelValue(26, 8, 2)
      expect(res.totalkJ).toBe(654)
      expect(res.totalDietaryCal).toBeCloseTo(156.3, 1)
      expect(Math.round((3 * 420) / res.totalkJ)).toBe(2)
    })
  })
})
