import { describe, expect, it } from 'vitest'
import {
  CHROMIUM_OXIDES_SERIES,
  computeAverageXeFBondEnthalpy,
  computeBoronOxidationStateInHydride,
  computeFeTiHydrogenStorage,
  computeFlueGasScrubbing,
  computeFuelComparison,
  computeHydrogenMassPercentInWater,
  computeKO2BreathingMetrics,
  computeNh4ClO4ThermalGasVolume,
  computeNO2Equilibrium,
  computePhosphoricCondensation,
  computeSilicateCharge,
  computeSilicateOPerSi,
  computeSulfuricAcidHeat,
  evaluateHalogenDisplacement
} from '../utils/ch22Chem'

describe('ch22Chem utilities', () => {
  it('computes hydrogen mass percent in H2O (~11%) and D2O (~20%)', () => {
    const h2o = computeHydrogenMassPercentInWater(1.008)
    const d2o = computeHydrogenMassPercentInWater(2.014)
    expect(h2o).toBeCloseTo(11.19, 1)
    expect(d2o).toBeCloseTo(20.11, 1)
  })

  it('compares H2 and CH4 energy density by mass and by STP volume', () => {
    const h2 = computeFuelComparison('H2')
    const ch4 = computeFuelComparison('CH4')
    expect(h2.energyPerGramKj).toBeGreaterThan(ch4.energyPerGramKj)
    expect(h2.energyPerGramKj).toBeCloseTo(141.8, 0)
    expect(ch4.energyPerGramKj).toBeCloseTo(55.5, 0)
    expect(ch4.energyPerM3StpMj).toBeGreaterThan(h2.energyPerM3StpMj)
    expect(h2.energyPerM3StpMj).toBeCloseTo(12.75, 1)
    expect(ch4.energyPerM3StpMj).toBeCloseTo(39.72, 1)
  })

  it('computes hydrogen storage in 100.0 kg FeTi alloy', () => {
    const res = computeFeTiHydrogenStorage(100)
    expect(res.gramsH2).toBeCloseTo(1944, 0)
    expect(res.volumeStpL).toBeCloseTo(21612, -2)
    expect(res.energyReleasedMj).toBeCloseTo(275.6, 0)
  })

  it('computes average Xe-F bond enthalpies for XeF2, XeF4, and XeF6', () => {
    expect(computeAverageXeFBondEnthalpy('XeF2')).toBeCloseTo(133.5, 1)
    expect(computeAverageXeFBondEnthalpy('XeF4')).toBeCloseTo(133.5, 1)
    expect(computeAverageXeFBondEnthalpy('XeF6')).toBeCloseTo(128.7, 1)
  })

  it('predicts halogen displacement reactions accurately', () => {
    const brI = evaluateHalogenDisplacement('Br', 'I')
    expect(brI.spontaneous).toBe(true)
    expect(brI.eCellV).toBeCloseTo(0.53, 2)

    const iCl = evaluateHalogenDisplacement('I', 'Cl')
    expect(iCl.spontaneous).toBe(false)
    expect(iCl.eCellV).toBeCloseTo(-0.82, 2)

    const fCl = evaluateHalogenDisplacement('F', 'Cl')
    expect(fCl.waterConflict).toBe(true)

    const clCl = evaluateHalogenDisplacement('Cl', 'Cl')
    expect(clCl.sameElement).toBe(true)
    expect(clCl.eCellV).toBe(0)
  })

  it('computes NH4ClO4 thermal decomposition gas volume at STP (1 lb = 453.6 g)', () => {
    const res = computeNh4ClO4ThermalGasVolume(453.6)
    expect(res.totalGasMoles).toBeCloseTo(16.41, 1)
    expect(res.totalGasVolumeStpL).toBeCloseTo(367.8, 0)
  })

  it('classifies chromium oxides across oxidation states and KO2 breathing metrics', () => {
    expect(CHROMIUM_OXIDES_SERIES.map((c) => c.nature)).toEqual(['basic', 'amphoteric', 'acidic'])
    const ko2 = computeKO2BreathingMetrics(71.096 * 4)
    expect(ko2.molesO2Produced).toBeCloseTo(3, 2)
    expect(ko2.molesCO2Absorbed).toBeCloseTo(2, 2)
  })

  it('computes H2SO4 synthesis heat and flue-gas CaCO3 scrubbing', () => {
    const heat = computeSulfuricAcidHeat(2000)
    expect(heat.totalKjPerMol).toBeCloseTo(-525.8, 1)
    expect(heat.totalHeatReleasedMj).toBeCloseTo(10723, -1)

    const scrub = computeFlueGasScrubbing(1000, 8.0)
    expect(scrub.sulfurMassKg).toBeCloseTo(80, 2)
    expect(scrub.caCO3MassKg).toBeCloseTo(249.7, 0)
    expect(scrub.co2VolumeStpM3).toBeCloseTo(55.9, 0)
  })

  it('shifts 2 NO2 <-> N2O4 equilibrium toward NO2 at higher temperature', () => {
    const cold = computeNO2Equilibrium(273.15)
    const warm = computeNO2Equilibrium(373.15)
    expect(warm.kp).toBeLessThan(cold.kp)
    expect(warm.moleFracNO2).toBeGreaterThan(cold.moleFracNO2)
  })

  it('computes phosphoric acid condensation formulas accurately', () => {
    expect(computePhosphoricCondensation(1).productFormula).toBe('H₃PO₄')
    expect(computePhosphoricCondensation(2).productFormula).toBe('H₄P₂O₇')
    expect(computePhosphoricCondensation(2).waterMoles).toBe(1)
    expect(computePhosphoricCondensation(3).productFormula).toBe('H₅P₃O₁₀')
    expect(computePhosphoricCondensation(4).productFormula).toBe('H₆P₄O₁₃')
    expect(computePhosphoricCondensation(4).waterMoles).toBe(3)
  })

  it('computes silicate O/Si ratios and charges', () => {
    expect(computeSilicateOPerSi(0)).toBe(4)
    expect(computeSilicateOPerSi(1)).toBe(3.5)
    expect(computeSilicateOPerSi(2)).toBe(3)
    expect(computeSilicateOPerSi(3)).toBe(2.5)
    expect(computeSilicateOPerSi(4)).toBe(2)

    expect(computeSilicateCharge(2, 7)).toBe(-6)
    expect(computeSilicateCharge(4, 11)).toBe(-6)
    expect(computeSilicateCharge(1, 2)).toBe(0)
  })

  it('verifies boron hydride oxidation states and valence electrons', () => {
    const b2h6 = computeBoronOxidationStateInHydride('B2H6')
    expect(b2h6.bOx).toBe(3)
    expect(b2h6.hOx).toBe(-1)
    expect(b2h6.totalValenceElectrons).toBe(12)
  })
})
