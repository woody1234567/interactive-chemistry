<script setup lang="ts">
import {
  cubicAtomsPerCell,
  cubicCoordinationNumber,
  cubicPackingEfficiency,
  metallicDensityFromRadius,
  type CubicLatticeType
} from '~/utils/ch12Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedLattice = ref<CubicLatticeType>('fcc')
const packingMode = ref<'hcp' | 'ccp'>('ccp')
const packingLayer = ref<1 | 2 | 3>(3)

interface MetalPreset {
  symbol: string
  nameZh: string
  lattice: CubicLatticeType
  radiusPm: number
  molarMass: number
}

const METAL_PRESETS: MetalPreset[] = [
  { symbol: 'Al', nameZh: '鋁 (FCC)', lattice: 'fcc', radiusPm: 143, molarMass: 26.982 },
  { symbol: 'Cu', nameZh: '銅 (FCC)', lattice: 'fcc', radiusPm: 128, molarMass: 63.546 },
  { symbol: 'Ag', nameZh: '銀 (FCC)', lattice: 'fcc', radiusPm: 144, molarMass: 107.87 },
  { symbol: 'Fe', nameZh: '鐵 (BCC)', lattice: 'bcc', radiusPm: 124, molarMass: 55.845 },
  { symbol: 'Ba', nameZh: '鋇 (BCC)', lattice: 'bcc', radiusPm: 215, molarMass: 137.33 },
  { symbol: 'Po', nameZh: '釙 (SC)', lattice: 'sc', radiusPm: 168, molarMass: 208.98 }
]

const radiusPm = ref(143)
const molarMass = ref(26.982)

const latticeMeta: Record<CubicLatticeType, { zh: string; en: string; edgeFormula: string; touchDesc: string; breakdown: string }> = {
  sc: {
    zh: '簡單立方（Primitive / Simple Cubic）',
    en: 'SC',
    edgeFormula: 'a = 2r',
    touchDesc: '原子沿晶胞「稜邊」相切',
    breakdown: '8 個頂點 × (1/8) = 1 顆原子'
  },
  bcc: {
    zh: '體心立方（Body-Centered Cubic）',
    en: 'BCC',
    edgeFormula: 'a = 4r / √3',
    touchDesc: '原子沿晶胞「體對角線」相切',
    breakdown: '8 個頂點 × (1/8) + 1 個體心 = 2 顆原子'
  },
  fcc: {
    zh: '面心立方（Face-Centered Cubic）',
    en: 'FCC / CCP',
    edgeFormula: 'a = 2√2 r',
    touchDesc: '原子沿晶胞「面對角線」相切',
    breakdown: '8 個頂點 × (1/8) + 6 個面心 × (1/2) = 4 顆原子'
  }
}

const calcResult = computed(() =>
  metallicDensityFromRadius({
    lattice: selectedLattice.value,
    molarMassGPerMol: molarMass.value,
    radiusPm: radiusPm.value
  })
)

function applyPreset(p: MetalPreset) {
  selectedLattice.value = p.lattice
  radiusPm.value = p.radiusPm
  molarMass.value = p.molarMass
  emit('complete')
}

function resetLab() {
  selectedLattice.value = 'fcc'
  radiusPm.value = 143
  molarMass.value = 26.982
  packingMode.value = 'ccp'
  packingLayer.value = 3
}
</script>

<template>
  <section
    id="sec-metallic-packing"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 金屬固體與堆積效率
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          金屬堆積、晶胞計數與密度推算
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        @click="resetLab"
      >
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 記憶金屬支架與水果攤的球體堆積秘密
      </div>
      醫療用的鎳鈦記憶合金（Nitinol）心血管支架在低溫時可壓縮進導管，進入體溫後會隨晶體結構轉變而自動撐開血管；而純金能捶打成透光的金箔（延展性），銅能拉成細長電線（延性）。金屬原子沒有足夠的價電子形成方向性共價鍵，因此傾向像水果攤疊柳丁一樣<strong>緊密堆積</strong>。一個晶胞裡究竟藏了幾顆原子？這又如何決定金屬的密度？
    </div>

    <!-- Cubic Lattice Selector + Density Calculator -->
    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-6 min-w-0 space-y-4">
        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="lat in (['sc', 'bcc', 'fcc'] as CubicLatticeType[])"
            :key="lat"
            size="sm"
            :color="selectedLattice === lat ? 'primary' : 'neutral'"
            :variant="selectedLattice === lat ? 'solid' : 'outline'"
            @click="selectedLattice = lat; emit('complete')"
          >
            {{ latticeMeta[lat].en }}（{{ cubicAtomsPerCell(lat) }} 原子）
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-4 space-y-2.5 text-xs sm:text-sm">
          <div class="font-bold text-slate-900 dark:text-stone-100">{{ latticeMeta[selectedLattice].zh }}</div>
          <div class="text-slate-600 dark:text-stone-300">{{ latticeMeta[selectedLattice].breakdown }}</div>
          <div class="grid grid-cols-2 gap-2 pt-1">
            <div class="rounded-lg bg-white dark:bg-stone-900 p-2.5 border border-stone-200/70 dark:border-stone-700/70">
              <div class="text-xs text-slate-500 dark:text-stone-400">配位數（CN）</div>
              <div class="text-base font-bold font-mono text-teal-700 dark:text-teal-400">{{ cubicCoordinationNumber(selectedLattice) }}</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 p-2.5 border border-stone-200/70 dark:border-stone-700/70">
              <div class="text-xs text-slate-500 dark:text-stone-400">堆積效率</div>
              <div class="text-base font-bold font-mono text-emerald-700 dark:text-emerald-400">{{ (cubicPackingEfficiency(selectedLattice) * 100).toFixed(1) }}%</div>
            </div>
          </div>
          <div class="text-xs text-amber-800 dark:text-amber-300 bg-amber-50/70 dark:bg-amber-950/35 rounded-lg p-2.5 border border-amber-200/70 dark:border-amber-800/60">
            <strong>幾何邊長關係：</strong>{{ latticeMeta[selectedLattice].edgeFormula }}（{{ latticeMeta[selectedLattice].touchDesc }}）
          </div>
        </div>

        <!-- Presets + Sliders -->
        <div class="space-y-3">
          <div class="flex flex-wrap gap-1.5">
            <UButton
              v-for="p in METAL_PRESETS"
              :key="p.symbol"
              size="xs"
              variant="soft"
              color="neutral"
              @click="applyPreset(p)"
            >
              {{ p.nameZh }}
            </UButton>
          </div>

          <div class="text-xs sm:text-sm space-y-2.5">
            <div>
              <div class="flex justify-between mb-1">
                <span>原子半徑 r</span>
                <span class="font-mono text-teal-700 dark:text-teal-400">{{ radiusPm }} pm</span>
              </div>
              <input v-model.number="radiusPm" type="range" min="100" max="240" step="1" class="chem-slider" @input="emit('complete')" />
            </div>
            <div>
              <div class="flex justify-between mb-1">
                <span>莫耳質量 M</span>
                <span class="font-mono text-amber-700 dark:text-amber-400">{{ molarMass.toFixed(2) }} g/mol</span>
              </div>
              <input v-model.number="molarMass" type="range" min="20" max="220" step="0.5" class="chem-slider-amber" @input="emit('complete')" />
            </div>
          </div>
        </div>
      </div>

      <!-- Unit cell SVG + Live calculated outputs -->
      <div class="lg:col-span-6 min-w-0 space-y-3">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 320 210" class="w-full h-auto max-w-full select-none">
            <rect x="8" y="8" width="304" height="194" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" />
            <!-- Cube wireframe (back then front) -->
            <g stroke="var(--chem-svg-axis)" stroke-width="1.6" fill="none">
              <!-- Back face -->
              <rect x="128" y="34" width="102" height="102" stroke-dasharray="4 3" opacity="0.55" />
              <!-- Connecting edges -->
              <line x1="88" y1="68" x2="128" y2="34" stroke-dasharray="4 3" opacity="0.55" />
              <line x1="190" y1="68" x2="230" y2="34" />
              <line x1="88" y1="170" x2="128" y2="136" stroke-dasharray="4 3" opacity="0.55" />
              <line x1="190" y1="170" x2="230" y2="136" />
              <!-- Front face -->
              <rect x="88" y="68" width="102" height="102" />
            </g>

            <!-- Touching diagonal highlight -->
            <line v-if="selectedLattice === 'sc'" x1="88" y1="170" x2="190" y2="170" stroke="#e11d48" stroke-width="3" />
            <line v-if="selectedLattice === 'bcc'" x1="88" y1="170" x2="230" y2="34" stroke="#e11d48" stroke-width="2.8" stroke-dasharray="5 3" />
            <line v-if="selectedLattice === 'fcc'" x1="88" y1="170" x2="190" y2="68" stroke="#e11d48" stroke-width="2.8" stroke-dasharray="5 3" />

            <!-- Back corners -->
            <g fill="#0d9488" opacity="0.7" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5">
              <circle cx="128" cy="34" r="10" />
              <circle cx="230" cy="34" r="10" />
              <circle cx="128" cy="136" r="10" />
              <circle cx="230" cy="136" r="10" />
            </g>

            <!-- BCC center atom -->
            <circle v-if="selectedLattice === 'bcc'" cx="159" cy="102" r="14" fill="#d97706" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />

            <!-- FCC face atoms -->
            <g v-if="selectedLattice === 'fcc'" fill="#d97706" stroke="var(--chem-svg-point-stroke)" stroke-width="1.6">
              <circle cx="179" cy="85" r="10" opacity="0.7" /> <!-- back -->
              <circle cx="159" cy="51" r="10" /> <!-- top -->
              <circle cx="159" cy="153" r="10" opacity="0.8" /> <!-- bottom -->
              <circle cx="108" cy="102" r="10" opacity="0.8" /> <!-- left -->
              <circle cx="210" cy="102" r="10" /> <!-- right -->
              <circle cx="139" cy="119" r="11" /> <!-- front -->
            </g>

            <!-- Front corners -->
            <g fill="#0d9488" stroke="var(--chem-svg-point-stroke)" stroke-width="1.8">
              <circle cx="88" cy="68" r="11" />
              <circle cx="190" cy="68" r="11" />
              <circle cx="88" cy="170" r="11" />
              <circle cx="190" cy="170" r="11" />
            </g>

            <text x="160" y="194" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11">
              紅線標示原子相切方向（{{ latticeMeta[selectedLattice].edgeFormula }}）
            </text>
          </svg>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/35 p-3">
            <div class="text-xs text-teal-800 dark:text-teal-300">晶胞邊長 a</div>
            <div class="mt-0.5 text-lg font-bold font-mono text-teal-700 dark:text-teal-300">{{ calcResult.edgePm.toFixed(1) }} pm</div>
          </div>
          <div class="rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/50 dark:bg-emerald-950/35 p-3">
            <div class="text-xs text-emerald-800 dark:text-emerald-300">理論密度 ρ = ZM / (Nₐa³)</div>
            <div class="mt-0.5 text-lg font-bold font-mono text-emerald-700 dark:text-emerald-300">{{ calcResult.densityGPerCm3.toFixed(2) }} g/cm³</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Close Packing: HCP (ABAB) vs CCP (ABCABC) -->
    <div class="mt-6 pt-5 border-t border-stone-200 dark:border-stone-800">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
            最密堆積（Close Packing）：六方 hcp（ABAB）vs. 立方 ccp（ABCABC）
          </h3>
          <p class="text-xs text-slate-500 dark:text-stone-400">
            兩種最密堆積的配位數皆為 12（同層 6 + 上層 3 + 下層 3），堆積效率同為最高上限 74.0%。
          </p>
        </div>
        <div class="flex flex-wrap gap-1.5">
          <UButton size="xs" :color="packingMode === 'hcp' ? 'primary' : 'neutral'" :variant="packingMode === 'hcp' ? 'solid' : 'outline'" @click="packingMode = 'hcp'; emit('complete')">
            hcp (ABAB)
          </UButton>
          <UButton size="xs" :color="packingMode === 'ccp' ? 'primary' : 'neutral'" :variant="packingMode === 'ccp' ? 'solid' : 'outline'" @click="packingMode = 'ccp'; emit('complete')">
            ccp / FCC (ABCABC)
          </UButton>
          <UButton
            v-for="lv in ([1, 2, 3] as const)"
            :key="lv"
            size="xs"
            :color="packingLayer === lv ? 'secondary' : 'neutral'"
            :variant="packingLayer === lv ? 'solid' : 'soft'"
            @click="packingLayer = lv; emit('complete')"
          >
            疊到第 {{ lv }} 層
          </UButton>
        </div>
      </div>

      <div class="mt-3 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3">
          <svg viewBox="0 0 340 165" class="w-full h-auto max-w-full select-none">
            <rect x="6" y="6" width="328" height="153" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" />
            <!-- Layer A (gray/slate) -->
            <g fill="#94a3b8" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5">
              <circle cx="110" cy="82" r="22" />
              <circle cx="154" cy="82" r="22" />
              <circle cx="198" cy="82" r="22" />
              <circle cx="132" cy="44" r="22" />
              <circle cx="176" cy="44" r="22" />
              <circle cx="132" cy="120" r="22" />
              <circle cx="176" cy="120" r="22" />
            </g>
            <!-- Hollow markers (B sites yellow, C sites rose) -->
            <circle cx="132" cy="69" r="3.5" fill="#eab308" />
            <circle cx="176" cy="69" r="3.5" fill="#eab308" />
            <circle cx="154" cy="107" r="3.5" fill="#eab308" />
            <circle cx="154" cy="57" r="3.5" fill="#e11d48" />
            <circle cx="132" cy="95" r="3.5" fill="#e11d48" />
            <circle cx="176" cy="95" r="3.5" fill="#e11d48" />

            <!-- Layer B (teal) -->
            <g v-if="packingLayer >= 2" fill="#0d9488" fill-opacity="0.82" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5">
              <circle cx="132" cy="69" r="20" />
              <circle cx="176" cy="69" r="20" />
              <circle cx="154" cy="107" r="20" />
            </g>

            <!-- Layer 3: directly over A (hcp) or over C hollows (ccp) -->
            <g v-if="packingLayer === 3 && packingMode === 'hcp'" fill="#94a3b8" fill-opacity="0.9" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="3 2">
              <circle cx="154" cy="82" r="17" />
              <text x="154" y="86" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">A</text>
            </g>
            <g v-if="packingLayer === 3 && packingMode === 'ccp'" fill="#d97706" fill-opacity="0.9" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5">
              <circle cx="154" cy="57" r="18" />
              <circle cx="132" cy="95" r="18" />
              <circle cx="176" cy="95" r="18" />
              <text x="154" y="61" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">C</text>
            </g>

            <!-- Legend -->
            <g font-size="11" fill="var(--chem-svg-text)">
              <text x="242" y="48" font-weight="700">層序：{{ packingMode === 'hcp' ? 'A-B-A-B' : 'A-B-C-A' }}</text>
              <circle cx="248" cy="70" r="6" fill="#94a3b8" />
              <text x="260" y="74">第 1 層 (A)</text>
              <circle cx="248" cy="92" r="6" fill="#0d9488" />
              <text x="260" y="96">第 2 層 (B)</text>
              <circle cx="248" cy="114" r="6" :fill="packingMode === 'hcp' ? '#94a3b8' : '#d97706'" />
              <text x="260" y="118">{{ packingMode === 'hcp' ? '第 3 層 (對齊 A)' : '第 3 層 (錯開 C)' }}</text>
            </g>
          </svg>
        </div>

        <div class="lg:col-span-6 min-w-0 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300 space-y-2">
          <p v-if="packingMode === 'hcp'">
            <strong>六方最密堆積（hcp）</strong>：第三層球體剛好落在第一層球體的正上方，形成 <strong>ABAB</strong> 重複層序，對應六方晶胞（含 2 顆原子），例如 Mg、Zn、Ti。
          </p>
          <p v-else>
            <strong>立方最密堆積（ccp）</strong>：第三層球體落在第一層未被第二層佔用的另一組凹槽（紅點）上方，形成 <strong>ABCABC</strong> 層序。其晶胞與<strong>面心立方（FCC）</strong>完全等價（沿體對角線垂直堆疊），例如 Cu、Ag、Au、Al。
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
