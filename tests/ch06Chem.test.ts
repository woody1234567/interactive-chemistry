import { describe, expect, it } from 'vitest'
import {
  BALMER_VISIBLE_LINES,
  ELECTRON_MASS_KG,
  NEUTRON_MASS_KG,
  PROTON_MASS_KG,
  bohrEnergyLevelJ,
  bohrOrbitRadiusPm,
  bohrTransition,
  classifyEmRegion,
  deBroglieWavelengthMeters,
  evaluatePhotoelectric,
  frequencyFromWavelength,
  getElementConfig,
  heisenbergMinDeltaX,
  molarPhotonEnergyKj,
  photonEnergyFromWavelength,
  sampleHydrogenSOrbital,
  shellSummary,
  validateQuantumNumbers,
  wavelengthFromFrequency
} from '../utils/ch06Chem'

describe('ch06Chem — Wave Nature of Light & Photons', () => {
  it('calculates frequency of 589 nm sodium vapor yellow light (~5.09e14 s^-1)', () => {
    const freq = frequencyFromWavelength(589e-9)
    expect(freq).toBeCloseTo(5.09e14, -12)
    expect(classifyEmRegion(589e-9).id).toBe('visible')
  })

  it('calculates wavelength of 106.5 MHz FM radio (~2.82 m)', () => {
    const wl = wavelengthFromFrequency(106.5e6)
    expect(wl).toBeCloseTo(2.815, 2)
    expect(classifyEmRegion(wl).id).toBe('radio')
  })

  it('calculates single-photon and molar energy for 589 nm light', () => {
    const ePhoton = photonEnergyFromWavelength(589e-9)
    expect(ePhoton).toBeCloseTo(3.37e-19, 21)
    const eMol = molarPhotonEnergyKj(589e-9)
    expect(eMol).toBeCloseTo(203, 0)
  })

  it('evaluates photoelectric effect threshold for cesium and molybdenum', () => {
    // Cs threshold ~ 651 nm: 700 nm red light should NOT eject, 500 nm green should eject
    const csRed = evaluatePhotoelectric('cs', 700, 80)
    expect(csRed.ejected).toBe(false)
    expect(csRed.kineticEnergyJ).toBe(0)
    expect(csRed.relativeCurrent).toBe(0)

    const csGreen = evaluatePhotoelectric('cs', 500, 80)
    expect(csGreen.ejected).toBe(true)
    expect(csGreen.kineticEnergyJ).toBeGreaterThan(0)
    expect(csGreen.relativeCurrent).toBe(80)

    // Mo work function 7.22e-19 J (~275 nm): 240 nm UV ejects electrons
    const moUv = evaluatePhotoelectric('mo', 240, 50)
    expect(moUv.ejected).toBe(true)
    expect(moUv.maxElectronSpeedMs).toBeGreaterThan(4e5)
  })
})

describe('ch06Chem — Bohr Model & Line Spectra', () => {
  it('computes hydrogen ground state energy and orbit radii', () => {
    expect(bohrEnergyLevelJ(1)).toBeCloseTo(-2.18e-18, 20)
    expect(bohrEnergyLevelJ(2)).toBeCloseTo(-5.45e-19, 21)
    expect(bohrEnergyLevelJ(Infinity)).toBe(0)
    expect(bohrOrbitRadiusPm(1)).toBeCloseTo(52.9, 1)
    expect(bohrOrbitRadiusPm(2)).toBeCloseTo(211.6, 1)
  })

  it('computes n=3 to n=1 Lyman UV emission (~102.5 nm) and Balmer visible lines', () => {
    const t31 = bohrTransition(3, 1)
    expect(t31.type).toBe('emission')
    expect(t31.deltaEJ).toBeCloseTo(-1.938e-18, 20)
    expect(t31.wavelengthNm).toBeCloseTo(102.5, 0)
    expect(t31.emRegion.id).toBe('uv')

    const wavelengths = BALMER_VISIBLE_LINES.map((l) => Math.round(l.wavelengthNm))
    expect(wavelengths).toEqual([656, 486, 434, 410])
  })

  it('distinguishes absorption (deltaE > 0) from emission (deltaE < 0)', () => {
    const abs = bohrTransition(1, 2)
    expect(abs.type).toBe('absorption')
    expect(abs.deltaEJ).toBeGreaterThan(0)
  })
})

describe('ch06Chem — Matter Waves & Uncertainty Principle', () => {
  it('computes de Broglie wavelength for fast electron (~0.122 nm) and golf ball', () => {
    const eWl = deBroglieWavelengthMeters(ELECTRON_MASS_KG, 5.97e6)
    expect(eWl * 1e9).toBeCloseTo(0.122, 2)

    const golfWl = deBroglieWavelengthMeters(0.0459, 50.0)
    expect(golfWl).toBeLessThan(1e-33)
  })

  it('computes Heisenberg position uncertainty for electron in H atom (~1.16e-9 m)', () => {
    const deltaX = heisenbergMinDeltaX(ELECTRON_MASS_KG, 5e4)
    expect(deltaX).toBeGreaterThan(1e-9)
    expect(deltaX).toBeLessThan(1.3e-9)

    // Proton/neutron have much smaller position uncertainty for same deltaV
    const protonDx = heisenbergMinDeltaX(PROTON_MASS_KG, 1e2)
    const neutronDx = heisenbergMinDeltaX(NEUTRON_MASS_KG, 1e2)
    expect(protonDx).toBeLessThan(1e-9)
    expect(neutronDx).toBeLessThan(1e-9)
  })
})

describe('ch06Chem — Quantum Numbers & Radial Probabilities', () => {
  it('validates allowed and disallowed quantum number sets', () => {
    expect(validateQuantumNumbers(3, 2, 1, 0.5).valid).toBe(true)
    expect(validateQuantumNumbers(3, 2, 1).subshellLabel).toBe('3d')
    expect(validateQuantumNumbers(2, 2, 0).valid).toBe(false)
    expect(validateQuantumNumbers(1, 1, 0).valid).toBe(false) // 1p invalid
    expect(validateQuantumNumbers(2, 0, 1).valid).toBe(false) // ml > l
    expect(validateQuantumNumbers(5, 0, 0, 0).valid).toBe(false) // ms = 0 invalid
  })

  it('computes shell orbital and electron capacities (n^2 and 2n^2)', () => {
    const s4 = shellSummary(4)
    expect(s4.subshellCount).toBe(4)
    expect(s4.totalOrbitals).toBe(16)
    expect(s4.maxElectrons).toBe(32)
    expect(s4.subshells.map((s) => s.label)).toEqual(['4s', '4p', '4d', '4f'])
  })

  it('samples 1s, 2s, 3s hydrogen radial probability functions with exact node counts', () => {
    const o1s = sampleHydrogenSOrbital(1)
    expect(o1s.nodeCount).toBe(0)
    expect(o1s.mostProbablePm).toBeGreaterThanOrEqual(50)
    expect(o1s.mostProbablePm).toBeLessThanOrEqual(56)

    const o2s = sampleHydrogenSOrbital(2)
    expect(o2s.nodeCount).toBe(1)
    expect(o2s.nodesPm[0]).toBeCloseTo(105.8, 0)
    expect(o2s.mostProbablePm).toBeGreaterThan(250)

    const o3s = sampleHydrogenSOrbital(3)
    expect(o3s.nodeCount).toBe(2)
    expect(o3s.mostProbablePm).toBeGreaterThan(650)
  })
})

describe('ch06Chem — Electron Configurations & Anomalies', () => {
  it('builds ground-state configurations and unpaired counts for O, Mn, Se, Bi', () => {
    const o = getElementConfig(8)
    expect(o.fullConfig).toBe('1s²2s²2p⁴')
    expect(o.unpairedElectrons).toBe(2)
    expect(o.valenceElectrons).toBe(6)

    const mn = getElementConfig(25)
    expect(mn.condensedConfig).toBe('[Ar]4s²3d⁵')
    expect(mn.unpairedElectrons).toBe(5)

    const se = getElementConfig(34)
    expect(se.condensedConfig).toBe('[Ar]4s²3d¹⁰4p⁴')
    expect(se.unpairedElectrons).toBe(2)
    expect(se.valenceElectrons).toBe(6) // filled 3d10 excluded for representative Se

    const bi = getElementConfig(83)
    expect(bi.condensedConfig).toBe('[Xe]6s²4f¹⁴5d¹⁰6p³')
    expect(bi.unpairedElectrons).toBe(3)
    expect(bi.valenceElectrons).toBe(5)
  })

  it('handles anomalous configurations Cr (24) and Cu (29)', () => {
    const cr = getElementConfig(24)
    expect(cr.isAnomalous).toBe(true)
    expect(cr.condensedConfig).toBe('[Ar]4s¹3d⁵')
    expect(cr.unpairedElectrons).toBe(6)

    const cu = getElementConfig(29)
    expect(cu.isAnomalous).toBe(true)
    expect(cu.condensedConfig).toBe('[Ar]4s¹3d¹⁰')
    expect(cu.unpairedElectrons).toBe(1)
  })
})
