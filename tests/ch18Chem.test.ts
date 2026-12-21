import { describe, it, expect } from 'vitest'
import {
  getAtmosphereTempK,
  getAtmospherePressureKpa,
  getAtmosphereLayer,
  partialPressureToPpm,
  ppmToPartialPressure,
  ppmToMoleculesPerLiter,
  wavelengthToEnergyKjMol,
  energyKjMolToWavelengthNm,
  getSpectralRegion,
  calcOzoneDepletionRate,
  calcLakeLimingCaOKg,
  getNoxEquilibrium,
  calcCombustionCO2FromLiters,
  calcCombustionCO2FromMassKg,
  calcSeawaterChargeBalance,
  getOceanTempAtDepth,
  calcSolarEvaporationGrams,
  getDissolvedO2SaturationPpm,
  estimateOceanAcidification,
  calcReverseOsmosisPressureAtm,
  calcDistillationCostPerLiter,
  calcAtomEconomy
} from '../utils/ch18Chem'

describe('ch18Chem: Atmosphere & ppm calculations', () => {
  it('computes layer boundaries and temperature extrema accurately', () => {
    expect(getAtmosphereLayer(5).id).toBe('troposphere')
    expect(getAtmosphereLayer(25).id).toBe('stratosphere')
    expect(getAtmosphereLayer(65).id).toBe('mesosphere')
    expect(getAtmosphereLayer(95).id).toBe('thermosphere')

    expect(getAtmosphereTempK(0)).toBeCloseTo(288, 0)
    expect(getAtmosphereTempK(10)).toBeCloseTo(215, 0)
    expect(getAtmosphereTempK(50)).toBeCloseTo(275, 0)
    expect(getAtmosphereTempK(85)).toBeCloseTo(180, 0)
  })

  it('decreases atmospheric pressure rapidly with altitude', () => {
    expect(getAtmospherePressureKpa(0)).toBeCloseTo(101.3, 1)
    expect(getAtmospherePressureKpa(100)).toBeLessThan(1e-3)
    expect(getAtmospherePressureKpa(50)).toBeLessThan(getAtmospherePressureKpa(10))
  })

  it('converts partial pressure to ppm and back (H2O vapor and CO examples)', () => {
    // 0.11 kPa / 98.0 kPa ≈ 1122 ppm (~1100 ppm rounded to 2 sig figs)
    const h2oPpm = partialPressureToPpm(0.11, 98.0)
    expect(h2oPpm).toBeCloseTo(1122.4, 0)

    // 4.3 ppm CO at 92.7 kPa -> 3.99e-4 kPa
    const coPressure = ppmToPartialPressure(4.3, 92.7)
    expect(coPressure).toBeCloseTo(3.986e-4, 6)

    // O3 at 0.085 ppm, 100 kPa, 298.15 K
    const molecules = ppmToMoleculesPerLiter(0.085, 100, 298.15)
    expect(molecules).toBeGreaterThan(2.0e15)
    expect(molecules).toBeLessThan(2.2e15)
  })
})

describe('ch18Chem: Photochemistry & Ozone', () => {
  it('calculates bond dissociation wavelengths for O2, N2, and Br2', () => {
    expect(energyKjMolToWavelengthNm(495)).toBeCloseTo(241.7, 0)
    expect(energyKjMolToWavelengthNm(941)).toBeCloseTo(127.1, 0)
    expect(energyKjMolToWavelengthNm(193)).toBeCloseTo(619.8, 0)
    expect(wavelengthToEnergyKjMol(393)).toBeCloseTo(304.4, 0)
  })

  it('classifies UV and visible spectral regions properly', () => {
    expect(getSpectralRegion(80).category).toBe('euv')
    expect(getSpectralRegion(254).category).toBe('uvc')
    expect(getSpectralRegion(300).category).toBe('uvb')
    expect(getSpectralRegion(350).category).toBe('uva')
    expect(getSpectralRegion(550).category).toBe('vis')
    expect(getSpectralRegion(900).category).toBe('ir')
  })

  it('calculates second-order Cl + O3 depletion rate', () => {
    expect(calcOzoneDepletionRate(1e-10, 1e-9)).toBeCloseTo(7.2e-10, 13)
    expect(calcOzoneDepletionRate(0, 1e-9)).toBe(0)
  })
})

describe('ch18Chem: Acid Rain & Smog', () => {
  it('estimates CaO mass needed for lake liming (pH 5.0 -> 6.5, 4e9 L)', () => {
    const res = calcLakeLimingCaOKg(4e9, 5.0, 6.5)
    // ≈ 1.09e6 g = 1.09e3 kg (~1 tonne)
    expect(res.massCaOKg).toBeGreaterThan(1000)
    expect(res.massCaOKg).toBeLessThan(1200)
  })

  it('shows opposite temperature trends for NO and NO2 equilibrium constants', () => {
    const cold = getNoxEquilibrium(300)
    const hot = getNoxEquilibrium(2400)
    expect(hot.kNO).toBeGreaterThan(cold.kNO)
    expect(hot.kNO2).toBeLessThan(cold.kNO2)
  })
})

describe('ch18Chem: Greenhouse CO2 & Combustion', () => {
  it('computes CO2 emitted from 5.0 L gasoline (~10.8 kg) and 5.0 kg propane (~15.0 kg)', () => {
    expect(calcCombustionCO2FromLiters('gasoline', 5.0)).toBeCloseTo(10.8, 1)
    expect(calcCombustionCO2FromMassKg('propane', 5.0)).toBeCloseTo(15.0, 1)
  })
})

describe('ch18Chem: Water Cycle, Seawater & Quality', () => {
  it('balances seawater cation and anion charges closely', () => {
    const { cationCoulombs, anionCoulombs } = calcSeawaterChargeBalance()
    expect(Math.abs(cationCoulombs - anionCoulombs) / cationCoulombs).toBeLessThan(0.02)
  })

  it('models ocean temperature drop with depth', () => {
    expect(getOceanTempAtDepth(0)).toBeCloseTo(18, 1)
    expect(getOceanTempAtDepth(1200)).toBeLessThan(5)
  })

  it('calculates solar evaporation energy balance over 12 hours at 168 W/m2', () => {
    // E = 168 * 12 * 3600 = 7.2576e6 J -> ~178.4 mol -> ~3215 g H2O
    expect(calcSolarEvaporationGrams(168, 12)).toBeCloseTo(3215, -1)
  })

  it('models decreasing dissolved O2 saturation with rising temperature', () => {
    expect(getDissolvedO2SaturationPpm(20)).toBeCloseTo(9.2, 0)
    expect(getDissolvedO2SaturationPpm(30)).toBeLessThan(getDissolvedO2SaturationPpm(20))
  })

  it('models lower ocean pH and carbonate availability as CO2 rises', () => {
    const pre = estimateOceanAcidification(280)
    const now = estimateOceanAcidification(400)
    const high = estimateOceanAcidification(750)
    expect(pre.pH).toBeGreaterThan(now.pH)
    expect(now.pH).toBeGreaterThan(high.pH)
    expect(high.relativeCarbonatePct).toBeLessThan(pre.relativeCarbonatePct)
  })
})

describe('ch18Chem: Desalination & Green Chemistry', () => {
  it('computes minimum reverse osmosis pressure for brackish water at 15°C', () => {
    // ΔM = 0.265 - 0.015 = 0.25 M at 288.15 K -> ~5.91 atm
    expect(calcReverseOsmosisPressureAtm(0.265, 0.015, 15)).toBeCloseTo(5.91, 1)
    // Seawater (~1.12 M total ions -> 0.02 M) at 24°C -> ~26.8 atm
    expect(calcReverseOsmosisPressureAtm(1.12, 0.02, 24)).toBeCloseTo(26.8, 0)
  })

  it('computes distillation energy cost per liter from 25°C', () => {
    const res = calcDistillationCostPerLiter(25, 0.085)
    expect(res.totalKj).toBeCloseTo(2571, -1)
    expect(res.costUsd).toBeCloseTo(0.0607, 2)
  })

  it('computes atom economy accurately', () => {
    // Click reaction: 100% atom economy
    expect(calcAtomEconomy(250, 250)).toBe(100)
    // Styrene from toluene + methanol: C8H8 (104.15) / (92.14 + 32.04) = 83.9%
    expect(calcAtomEconomy(104.15, 124.18)).toBeCloseTo(83.9, 1)
  })
})
