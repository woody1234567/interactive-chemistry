import { describe, expect, it } from 'vitest'
import {
  analyzeSignificantFigures,
  celsiusToFahrenheit,
  celsiusToKelvin,
  computeBuoyancyInThreeLayers,
  computeChromatographyPositions,
  computeDensity,
  computeElectrolysisWater,
  computeGravitationalPotentialEnergy,
  computeKineticEnergy,
  computePropaneEnergyAndWaterLift,
  computeUnitConversionChain,
  computeWork,
  convertEnergy,
  DIMENSIONAL_CHALLENGES,
  evaluateDartStats,
  evaluateSigFigOperation,
  fahrenheitToCelsius,
  kelvinToCelsius,
  roundToSigFigs
} from '../utils/ch01Chem'

describe('ch01Chem - Matter & Electrolysis', () => {
  it('computes 2:1 H2 to O2 molar ratio and 11.2% H / 88.8% O mass composition for water', () => {
    const res = computeElectrolysisWater(4)
    expect(res.h2Moles).toBe(4)
    expect(res.o2Moles).toBe(2)
    expect(res.volumeRatioH2ToO2).toBe(2)
    expect(res.hMassPercent).toBeCloseTo(11.2, 1)
    expect(res.oMassPercent).toBeCloseTo(88.8, 1)
  })

  it('computes chromatography separation positions based on stationary phase affinity', () => {
    const res = computeChromatographyPositions(1, 0.8, 0.2)
    expect(res.solventFrontY).toBe(24)
    expect(res.blueY).toBeGreaterThan(res.redY) // Higher affinity travels less from bottom
    expect(res.separationGap).toBeGreaterThan(0)
  })
})

describe('ch01Chem - Energy & Units', () => {
  it('computes work, kinetic energy, and gravitational potential energy', () => {
    expect(computeWork(50, 3)).toBe(150)
    // 2 kg at 1 m/s = 1 J
    expect(computeKineticEnergy(2, 1)).toBe(1)
    expect(computeGravitationalPotentialEnergy(10, 5, 9.8)).toBeCloseTo(490, 5)
  })

  it('converts between J, kJ, cal, and nutritional Cal', () => {
    expect(convertEnergy(1, 'cal', 'J')).toBeCloseTo(4.184, 3)
    expect(convertEnergy(1, 'Cal', 'cal')).toBeCloseTo(1000, 5)
    expect(convertEnergy(21, 'kJ', 'Cal')).toBeCloseTo(5.019, 2)
  })

  it('matches propane grill energy and pumped water mass example', () => {
    const res = computePropaneEnergyAndWaterLift(9.0, 75, 9.8)
    expect(res.energyKJ).toBe(414000)
    expect(res.energyJ).toBe(4.14e8)
    expect(res.waterMassKg).toBeCloseTo(5.63e5, -3)
  })

  it('converts temperatures accurately between K, C, and F', () => {
    expect(celsiusToKelvin(0)).toBeCloseTo(273.15, 2)
    expect(celsiusToKelvin(31)).toBeCloseTo(304.15, 2)
    expect(kelvinToCelsius(273.15)).toBeCloseTo(0, 2)
    expect(celsiusToFahrenheit(100)).toBeCloseTo(212, 2)
    expect(fahrenheitToCelsius(32)).toBeCloseTo(0, 2)
  })

  it('computes density and three-layer buoyancy positions', () => {
    // Mercury: 100 g / 7.36 cm^3 = 13.59 g/cm^3
    expect(computeDensity(100, 7.36)).toBeCloseTo(13.587, 2)
    expect(computeBuoyancyInThreeLayers(0.16).positionRatio).toBeLessThan(0.25)
    expect(computeBuoyancyInThreeLayers(0.9).positionRatio).toBeCloseTo(0.37, 2)
    expect(computeBuoyancyInThreeLayers(2.16).positionRatio).toBeCloseTo(0.64, 2)
    expect(computeBuoyancyInThreeLayers(19.32).positionRatio).toBeGreaterThan(0.8)
  })
})

describe('ch01Chem - Significant Figures & Uncertainty', () => {
  it('counts significant figures across leading, captive, trailing, and scientific notation', () => {
    expect(analyzeSignificantFigures('4.003').count).toBe(4)
    expect(analyzeSignificantFigures('6.023e23').count).toBe(4)
    expect(analyzeSignificantFigures('5000').count).toBe(1)
    expect(analyzeSignificantFigures('5000.').count).toBe(4)
    expect(analyzeSignificantFigures('0.01080').count).toBe(4)
    expect(analyzeSignificantFigures('0.0026').count).toBe(2)
    expect(analyzeSignificantFigures('1005').count).toBe(4)
  })

  it('rounds to significant figures and evaluates addition/multiplication rules', () => {
    expect(roundToSigFigs(2285.01, 2).formatted).toBe('2300')
    expect(roundToSigFigs(7.248, 2).formatted).toBe('7.2')

    const addRes = evaluateSigFigOperation('20.42', '83.1', '+')
    expect(addRes.formatted).toBe('103.5')

    const subRes = evaluateSigFigOperation('837.63', '836.25', '-')
    expect(subRes.formatted).toBe('1.38')

    const mulRes = evaluateSigFigOperation('6.221', '5.2', '*')
    expect(mulRes.formatted).toBe('32')

    const divRes = evaluateSigFigOperation('1.38', '1.05e3', '/')
    expect(Number(divRes.formatted)).toBeCloseTo(0.00131, 5)
  })

  it('evaluates dartboard accuracy and precision', () => {
    const tightCenter = evaluateDartStats([
      { x: 2, y: -1 },
      { x: -2, y: 1 },
      { x: 1, y: 2 }
    ])
    expect(tightCenter.accuracyLabel).toContain('高準確度')
    expect(tightCenter.precisionLabel).toContain('高精密度')

    const tightOffCenter = evaluateDartStats([
      { x: 40, y: 30 },
      { x: 42, y: 29 },
      { x: 39, y: 31 }
    ])
    expect(tightOffCenter.accuracyLabel).toContain('低準確度')
    expect(tightOffCenter.precisionLabel).toContain('高精密度')
  })
})

describe('ch01Chem - Dimensional Analysis', () => {
  it('computes all dimensional analysis challenge chains accurately', () => {
    const lbChallenge = DIMENSIONAL_CHALLENGES.find((c) => c.id === 'lb-to-g')!
    const lbVal = computeUnitConversionChain(lbChallenge.initialValue, lbChallenge.steps)
    expect(roundToSigFigs(lbVal, lbChallenge.sigFigs).formatted).toBe('52200')

    const speedChallenge = DIMENSIONAL_CHALLENGES.find((c) => c.id === 'ms-to-mph')!
    const speedVal = computeUnitConversionChain(speedChallenge.initialValue, speedChallenge.steps)
    expect(Number(roundToSigFigs(speedVal, speedChallenge.sigFigs).formatted)).toBeCloseTo(1150, -1)

    const goldChallenge = DIMENSIONAL_CHALLENGES.find((c) => c.id === 'vol-gold')!
    const goldVal = computeUnitConversionChain(goldChallenge.initialValue, goldChallenge.steps)
    expect(roundToSigFigs(goldVal, goldChallenge.sigFigs).formatted).toBe('633')
  })
})
