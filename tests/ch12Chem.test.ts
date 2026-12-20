import { describe, expect, it } from 'vitest'
import {
  anionCoordinationNumber,
  atomsInNanosphere,
  bandGapToWavelengthNm,
  braggAngleDeg,
  braggInterplanarSpacingPm,
  cdSeQuantumDotBandGapEv,
  classify2DLattice,
  classifyDopingType,
  classifyElectricalMaterial,
  classifyGoldAlloyColor,
  countUnitCellAtoms,
  cubicAtomsPerCell,
  cubicCrystalDensity,
  cubicEdgeFromRadius,
  cubicPackingEfficiency,
  cubicRadiusFromEdge,
  estimateIonicDensity,
  goldAlloyFromMolPercent,
  goldCaratFromMassPercent,
  goldMassPercentFromCarat,
  interpolatePolyetheneProperties,
  metallicDensityFromRadius,
  predictIonic1to1Structure,
  solidSolutionBandGapEv,
  square2DPackingEfficiency,
  wavelengthNmToBandGapEv,
  wavelengthToSpectrumInfo
} from '../utils/ch12Chem'

describe('ch12Chem utilities', () => {
  it('counts atoms per unit cell accurately for SC, BCC, FCC, and NaCl', () => {
    expect(countUnitCellAtoms({ corners: 8, edges: 0, faces: 0, interior: 0 })).toBe(1)
    expect(countUnitCellAtoms({ corners: 8, edges: 0, faces: 0, interior: 1 })).toBe(2)
    expect(countUnitCellAtoms({ corners: 8, edges: 0, faces: 6, interior: 0 })).toBe(4)
    // Na+ in NaCl: 12 edges + 1 center = 4
    expect(countUnitCellAtoms({ corners: 0, edges: 12, faces: 0, interior: 1 })).toBe(4)
  })

  it('computes cubic edge lengths and packing efficiencies matching textbook values', () => {
    expect(cubicPackingEfficiency('sc') * 100).toBeCloseTo(52.36, 1)
    expect(cubicPackingEfficiency('bcc') * 100).toBeCloseTo(68.02, 1)
    expect(cubicPackingEfficiency('fcc') * 100).toBeCloseTo(74.05, 1)
    expect(square2DPackingEfficiency() * 100).toBeCloseTo(78.54, 1)

    // Aluminum FCC: r = 143 pm -> a = 404.5 pm, density ~ 2.71 g/cm^3
    const al = metallicDensityFromRadius({ lattice: 'fcc', molarMassGPerMol: 26.982, radiusPm: 143 })
    expect(al.edgePm).toBeCloseTo(404.46, 1)
    expect(al.densityGPerCm3).toBeCloseTo(2.71, 2)

    // Inverse edge -> radius check (Rhodium FCC, a = 381 pm -> r = 134.7 pm)
    expect(cubicRadiusFromEdge('fcc', 381)).toBeCloseTo(134.7, 1)
    expect(cubicEdgeFromRadius('bcc', 215)).toBeCloseTo(496.5, 1)
  })

  it('calculates Bragg diffraction spacing and angle accurately', () => {
    // Cu K-alpha 154 pm, theta = 14.22 deg -> d = 313.5 pm (Si)
    const d = braggInterplanarSpacingPm({ wavelengthPm: 154, thetaDeg: 14.22, order: 1 })
    expect(d).toBeCloseTo(313.5, 0)
    const thetaBack = braggAngleDeg({ wavelengthPm: 154, dSpacingPm: d, order: 1 })
    expect(thetaBack).toBeCloseTo(14.22, 2)
  })

  it('classifies the 5 two-dimensional crystal lattices', () => {
    expect(classify2DLattice(100, 100, 90)).toBe('square')
    expect(classify2DLattice(100, 140, 90)).toBe('rectangular')
    expect(classify2DLattice(100, 100, 120)).toBe('hexagonal')
    expect(classify2DLattice(100, 100, 75)).toBe('rhombic')
    expect(classify2DLattice(100, 140, 75)).toBe('oblique')
  })

  it('computes gold alloy carats, mol-to-mass conversion, and colors', () => {
    expect(goldMassPercentFromCarat(18)).toBeCloseTo(75, 1)
    expect(goldMassPercentFromCarat(14)).toBeCloseTo(58.33, 1)
    expect(goldCaratFromMassPercent(75)).toBeCloseTo(18, 1)

    // 25 mol% Au + 75 mol% Ag -> mass% Au ~ 37.8% (~9.1K)
    const auAg = goldAlloyFromMolPercent(25, 'Ag')
    expect(auAg.auMassPct).toBeCloseTo(37.8, 0)
    expect(classifyGoldAlloyColor(58, 5, 37).labelEn).toContain('Rose')
  })

  it('predicts ionic crystal structures, stoichiometry CNs, and densities (RbI & CsCl)', () => {
    expect(predictIonic1to1Structure(181, 167).structure).toBe('cscl')
    expect(predictIonic1to1Structure(116, 167).structure).toBe('nacl')
    expect(predictIonic1to1Structure(60, 170).structure).toBe('zns')

    // MgF2: 1 Mg2+, 2 F-, cation CN = 6 -> anion CN = 3
    expect(anionCoordinationNumber({ cationsPerFormulaUnit: 1, anionsPerFormulaUnit: 2, cationCN: 6 })).toBe(3)
    // ScF3: 1 Sc3+, 3 F-, cation CN = 6 -> anion CN = 2
    expect(anionCoordinationNumber({ cationsPerFormulaUnit: 1, anionsPerFormulaUnit: 3, cationCN: 6 })).toBe(2)

    // RbI (NaCl structure): r+ = 166 pm, r- = 206 pm, M = 85.47 + 126.90 = 212.37 g/mol
    const rbi = estimateIonicDensity({
      structure: 'nacl',
      rCationPm: 166,
      rAnionPm: 206,
      formulaMolarMassGPerMol: 212.37
    })
    expect(rbi.edgePm).toBe(744)
    expect(rbi.densityGPerCm3).toBeCloseTo(3.43, 2)

    // CsCl (primitive cubic, body diagonal contact): r+ = 181 pm, r- = 167 pm, M = 132.91 + 35.45 = 168.36 g/mol
    const cscl = estimateIonicDensity({
      structure: 'cscl',
      rCationPm: 181,
      rAnionPm: 167,
      formulaMolarMassGPerMol: 168.36
    })
    expect(cscl.edgePm).toBeCloseTo(401.8, 1)
    expect(cscl.densityGPerCm3).toBeCloseTo(4.31, 2)
  })

  it('converts semiconductor band gaps to wavelengths and classifies LEDs & doping', () => {
    // GaP 2.26 eV -> 549 nm (green), GaAs 1.43 eV -> 867 nm (IR), GaN 3.4 eV -> 365 nm (UV)
    expect(bandGapToWavelengthNm(2.26)).toBeCloseTo(548.6, 0)
    expect(bandGapToWavelengthNm(1.43)).toBeCloseTo(867.0, 0)
    expect(bandGapToWavelengthNm(3.4)).toBeCloseTo(364.7, 0)
    // Polyacetylene 650 nm -> 1.91 eV
    expect(wavelengthNmToBandGapEv(650)).toBeCloseTo(1.91, 2)

    expect(wavelengthToSpectrumInfo(549).colorLabelZh).toBe('綠光')
    expect(wavelengthToSpectrumInfo(867).regionEn).toContain('Infrared')
    expect(wavelengthToSpectrumInfo(365).regionEn).toContain('Ultraviolet')

    // GaP0.8As0.2 -> 0.8*2.26 + 0.2*1.43 = 2.094 eV -> ~592 nm (orange)
    const egOrange = solidSolutionBandGapEv(0.8, 2.26, 1.43)
    expect(egOrange).toBeCloseTo(2.094, 3)
    expect(bandGapToWavelengthNm(egOrange)).toBeCloseTo(592.1, 0)

    expect(classifyDopingType(4, 5)).toBe('n-type')
    expect(classifyDopingType(4, 3)).toBe('p-type')
    expect(classifyElectricalMaterial(0)).toBe('metal')
    expect(classifyElectricalMaterial(1.11)).toBe('semiconductor')
    expect(classifyElectricalMaterial(5.5)).toBe('insulator')
  })

  it('interpolates polyethene crystallinity properties and models CdSe quantum dots & nanospheres', () => {
    const pe70 = interpolatePolyetheneProperties(70)
    expect(pe70.meltingPointC).toBe(125)
    expect(pe70.densityGPerCm3).toBe(0.94)

    const peMid = interpolatePolyetheneProperties(66)
    expect(peMid.meltingPointC).toBeCloseTo(120.5, 1)

    expect(cdSeQuantumDotBandGapEv(2)).toBeCloseTo(2.7, 2)
    expect(cdSeQuantumDotBandGapEv(7)).toBeCloseTo(2.0, 2)

    // Gold 20 nm nanosphere (FCC, a = 408 pm, 4 atoms/cell) -> ~2.47e5 atoms
    const auAtoms = atomsInNanosphere({ diameterNm: 20, edgePm: 408, atomsPerCell: cubicAtomsPerCell('fcc') })
    expect(auAtoms).toBeGreaterThan(2.4e5)
    expect(auAtoms).toBeLessThan(2.55e5)

    // Silver FCC check (a = 408 pm, M = 107.87 g/mol -> 10.55 g/cm^3)
    expect(cubicCrystalDensity({ atomsOrFormulaUnitsPerCell: 4, molarMassGPerMol: 107.87, edgePm: 408 })).toBeCloseTo(10.55, 1)
  })
})
