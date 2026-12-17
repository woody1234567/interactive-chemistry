import { describe, expect, it } from 'vitest'
import {
  STP_MOLAR_VOLUME_L,
  averageKineticEnergyKJPerMol,
  avgSpeedMS,
  barometerColumnHeightM,
  boyleVolume,
  gasCelsiusToKelvin,
  charlesVolume,
  compressibilityCurvePoints,
  convertPressure,
  convertPressureAll,
  daltonMixture,
  diffusionMeetingPosition,
  dumasBulbMolarMass,
  gasDensityGPerL,
  gasVolumeFromReactantMass,
  grahamEffusionRatio,
  hydrostaticPressureKpa,
  maxwellBoltzmannFractionAbove,
  meanFreePathNm,
  molarMassFromDensity,
  mostProbableSpeedMS,
  openManometerPressureTorr,
  reactantMassForGasVolume,
  rmsSpeedMS,
  solveCombinedGas,
  solveIdealGas,
  stopcockMixTwoBulbs,
  unknownMolarMassFromEffusion,
  uraniumEnrichmentFraction,
  vanDerWaalsPressure,
  waterVaporPressureKpa
} from '../utils/ch10Chem'

describe('ch10Chem - Gases calculations', () => {
  it('converts pressure units accurately', () => {
    expect(convertPressure(1, 'atm', 'kPa')).toBeCloseTo(101.325, 3)
    expect(convertPressure(1, 'atm', 'torr')).toBeCloseTo(760, 2)
    expect(convertPressure(882, 'bar', 'kPa')).toBeCloseTo(88200, 1)
    const all = convertPressureAll(797.3, 'torr')
    expect(all.atm).toBeCloseTo(1.049, 3)
    expect(all.kPa).toBeCloseTo(106.3, 1)
  })

  it('computes hydrostatic pressure for a diver and barometer column heights', () => {
    // 31.0 m underwater with 98 kPa surface pressure -> ~402 kPa (textbook rounds 304 -> 300 -> 398)
    const diver = hydrostaticPressureKpa(31.0, 1000, 98)
    expect(diver.waterPressureKpa).toBeCloseTo(304.11, 1)
    expect(diver.totalPressureKpa).toBeCloseTo(402.11, 1)

    // Water barometer at 101 kPa -> ~10.3 m
    expect(barometerColumnHeightM(101, 1000)).toBeCloseTo(10.3, 1)
    // Mercury barometer at 101.325 kPa -> ~0.760 m
    expect(barometerColumnHeightM(101.325, 13595)).toBeCloseTo(0.76, 2)
  })

  it('computes open-end mercury manometer pressure', () => {
    const res = openManometerPressureTorr(764.7, 136.4, 103.8)
    expect(res.deltaHMm).toBeCloseTo(32.6, 1)
    expect(res.pGasTorr).toBeCloseTo(797.3, 1)
    expect(res.pGasAtm).toBeCloseTo(1.049, 3)
    expect(res.pGasKpa).toBeCloseTo(106.3, 1)
  })

  it('verifies Boyle, Charles, Ideal Gas, and Combined Gas laws', () => {
    expect(STP_MOLAR_VOLUME_L).toBeCloseTo(22.414, 2)
    // Boyle: 50.0 L at 1875 kPa -> 101.3 kPa => 925.5 L
    expect(boyleVolume(1875, 50.0, 101.3)).toBeCloseTo(925.5, 0)
    // Charles: 4.00 L at 25 C -> 100 C
    expect(charlesVolume(4.0, gasCelsiusToKelvin(25), gasCelsiusToKelvin(100))).toBeCloseTo(5.006, 2)

    // Ideal gas: 250 mL, 131.72 kPa, 31 C -> 0.0130 mol CO2
    const co2 = solveIdealGas({ pKpa: 131.72, vL: 0.25, tK: gasCelsiusToKelvin(31) })
    expect(co2.solvedFor).toBe('n')
    expect(co2.nMol).toBeCloseTo(0.0130, 3)

    // Aerosol can: 152 kPa at 25 C -> 450 C at constant V
    const aerosol = solveCombinedGas({
      p1Kpa: 152,
      v1L: 1,
      t1K: gasCelsiusToKelvin(25),
      v2L: 1,
      t2K: gasCelsiusToKelvin(450)
    })
    expect(aerosol.p2Kpa).toBeCloseTo(368.6, 0)

    // Ascending balloon: 6.0 L at 101.3 kPa, 22 C -> 45.6 kPa, -21 C => ~11.4 L
    const balloon = solveCombinedGas({
      p1Kpa: 101.3,
      v1L: 6.0,
      t1K: gasCelsiusToKelvin(22),
      p2Kpa: 45.6,
      t2K: gasCelsiusToKelvin(-21)
    })
    expect(balloon.v2L).toBeCloseTo(11.39, 1)
  })

  it('computes gas density, Dumas bulb molar mass, and airbag stoichiometry', () => {
    // CCl4 at 95.19 kPa and 125 C -> 4.42 g/L
    expect(gasDensityGPerL(95.19, 153.8, gasCelsiusToKelvin(125))).toBeCloseTo(4.42, 2)
    // Molar mass from density: 1.97 g/L at STP -> 44.1 g/mol
    expect(molarMassFromDensity(1.97, gasCelsiusToKelvin(0), 101.325)).toBeCloseTo(44.15, 1)

    // Evacuated flask experiment -> 79.7 g/mol
    const dumas = dumasBulbMolarMass({
      emptyFlaskG: 134.567,
      gasFlaskG: 137.456,
      waterFlaskG: 1067.9,
      waterDensityGPerMl: 0.997,
      pKpa: 97.99,
      tC: 31
    })
    expect(dumas.volumeL).toBeCloseTo(0.936, 3)
    expect(dumas.molarMassGPerMol).toBeCloseTo(79.7, 0)

    // Airbag: 36 L N2 at 116.5 kPa, 26 C -> ~73 g NaN3
    const airbag = reactantMassForGasVolume({
      targetVolumeL: 36,
      pKpa: 116.5,
      tK: gasCelsiusToKelvin(26),
      stoichReactantPerGas: 2 / 3,
      reactantMolarMass: 65.01
    })
    expect(airbag.gasMoles).toBeCloseTo(1.69, 1)
    expect(airbag.reactantMassG).toBeCloseTo(73.1, 0)

    // Forward stoichiometry check
    const fwd = gasVolumeFromReactantMass({
      reactantMassG: airbag.reactantMassG,
      reactantMolarMass: 65.01,
      stoichGasPerReactant: 3 / 2,
      pKpa: 116.5,
      tK: gasCelsiusToKelvin(26)
    })
    expect(fwd.gasVolumeL).toBeCloseTo(36, 1)
  })

  it('calculates Dalton partial pressures, stopcock mixing, and water vapor pressure', () => {
    // 6.00 g O2 (0.1875 mol) + 9.00 g CH4 (0.561 mol) in 15.0 L at 0 C
    const mix = daltonMixture({
      components: [
        { id: 'o2', label: 'O₂', moles: 6.0 / 32.0 },
        { id: 'ch4', label: 'CH₄', moles: 9.0 / 16.0 }
      ],
      volumeL: 15.0,
      tempK: gasCelsiusToKelvin(0)
    })
    expect(mix.components[0]!.partialPressureKpa).toBeCloseTo(28.4, 0)
    expect(mix.components[1]!.partialPressureKpa).toBeCloseTo(85.2, 0)
    expect(mix.totalPressureKpa).toBeCloseTo(113.6, 0)

    // Stopcock mixing: 2.0 L at 101.33 kPa + 3.0 L at 202.7 kPa -> 5.0 L, P_total = 162.15 kPa
    const bulbs = stopcockMixTwoBulbs({ p1Kpa: 101.33, v1L: 2.0, p2Kpa: 202.7, v2L: 3.0 })
    expect(bulbs.totalVolumeL).toBeCloseTo(5.0, 2)
    expect(bulbs.p1AfterKpa).toBeCloseTo(40.53, 1)
    expect(bulbs.p2AfterKpa).toBeCloseTo(121.62, 1)
    expect(bulbs.pTotalKpa).toBeCloseTo(162.15, 1)

    // Water vapor pressure interpolation
    expect(waterVaporPressureKpa(25)).toBeCloseTo(3.169, 3)
    expect(waterVaporPressureKpa(20)).toBeCloseTo(2.339, 3)
  })

  it('computes KMT speeds and Maxwell-Boltzmann fractions', () => {
    // N2 at 25 C -> u_rms ~ 515 m/s
    const urms = rmsSpeedMS(gasCelsiusToKelvin(25), 28.014)
    const uav = avgSpeedMS(gasCelsiusToKelvin(25), 28.014)
    const ump = mostProbableSpeedMS(gasCelsiusToKelvin(25), 28.014)
    expect(urms).toBeCloseTo(515.2, 0)
    expect(ump).toBeLessThan(uav)
    expect(uav).toBeLessThan(urms)
    expect(averageKineticEnergyKJPerMol(298.15)).toBeCloseTo(3.718, 2)

    // At 0 C, fewer than half of N2 molecules exceed 500 m/s; at 100 C, more than half exceed 500 m/s
    const frac0C = maxwellBoltzmannFractionAbove(500, gasCelsiusToKelvin(0), 28.014)
    const frac100C = maxwellBoltzmannFractionAbove(500, gasCelsiusToKelvin(100), 28.014)
    expect(frac0C).toBeLessThan(0.5)
    expect(frac100C).toBeGreaterThan(0.5)
  })

  it('computes Graham effusion, HCl/NH3 diffusion meeting point, uranium enrichment, and mean free path', () => {
    // H2 vs O2 speed ratio ~ 4
    expect(grahamEffusionRatio(2.016, 31.998)).toBeCloseTo(3.98, 1)
    // Unknown gas effusing at 0.355 * r_O2 -> 254 g/mol (I2)
    expect(unknownMolarMassFromEffusion(32.0, 0.355)).toBeCloseTo(253.9, 0)
    // HCl (left, 36.46) vs NH3 (right, 17.03) in 100 cm tube -> meets closer to HCl (~40.6 cm)
    const meet = diffusionMeetingPosition(100, 36.46, 17.03)
    expect(meet.distanceFromLeftCm).toBeCloseTo(40.6, 0)
    expect(meet.distanceFromLeftCm).toBeLessThan(50)

    // Uranium enrichment: starts at 0.72%, after 1000 stages rises significantly
    expect(uraniumEnrichmentFraction(0.0072, 1000)).toBeGreaterThan(0.3)

    // Mean free path of air at 1 atm, 298 K -> ~60-70 nm
    const mfp = meanFreePathNm(298, 101.325, 0.37)
    expect(mfp).toBeGreaterThan(50)
    expect(mfp).toBeLessThan(80)
  })

  it('computes van der Waals pressure and compressibility curve', () => {
    // 10.00 mol Cl2 in 22.41 L at 0.0 C (273.15 K), a = 658, b = 0.0562
    const vdw = vanDerWaalsPressure({
      nMol: 10.0,
      vL: 22.41,
      tK: 273.15,
      a: 658,
      b: 0.0562
    })
    expect(vdw.pIdealKpa).toBeCloseTo(1013.4, 0)
    expect(vdw.pVolumeCorrectedKpa).toBeCloseTo(1039.5, 0)
    expect(vdw.pAttractionDropKpa).toBeCloseTo(131.0, 0)
    expect(vdw.pRealKpa).toBeCloseTo(908.5, 0)
    expect(vdw.dominantFactor).toBe('attraction')

    const curve = compressibilityCurvePoints({ a: 141, b: 0.0391, tK: 300, pMaxMpa: 100 })
    expect(curve.length).toBeGreaterThan(20)
    expect(curve[0]!.z).toBe(1)
  })
})
