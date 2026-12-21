<script setup lang="ts">
import {
  ATMOSPHERE_LAYERS,
  DRY_AIR_COMPONENTS,
  MINOR_GAS_SOURCES,
  getAtmosphereLayer,
  getAtmospherePressureKpa,
  getAtmosphereTempK,
  partialPressureToPpm,
  ppmToMoleculesPerLiter,
  ppmToPartialPressure
} from '~/utils/ch18Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const altitudeKm = ref(10)
const calcMode = ref<'pressure-to-ppm' | 'ppm-to-pressure'>('pressure-to-ppm')
const totalPressureKpa = ref(98.0)
const partialPressureKpa = ref(0.11)
const inputPpm = ref(4.3)
const tempC = ref(25)

const currentTempK = computed(() => getAtmosphereTempK(altitudeKm.value))
const currentPressureKpa = computed(() => getAtmospherePressureKpa(altitudeKm.value))
const currentLayer = computed(() => getAtmosphereLayer(altitudeKm.value))

const computedPpm = computed(() => partialPressureToPpm(partialPressureKpa.value, totalPressureKpa.value))
const computedPartialKpa = computed(() => ppmToPartialPressure(inputPpm.value, totalPressureKpa.value))
const activePpmForMolecules = computed(() =>
  calcMode.value === 'pressure-to-ppm' ? computedPpm.value : inputPpm.value
)
const moleculesPerLiter = computed(() =>
  ppmToMoleculesPerLiter(activePpmForMolecules.value, totalPressureKpa.value, tempC.value + 273.15)
)

function notify() {
  emit('complete')
}

function resetAll() {
  altitudeKm.value = 10
  calcMode.value = 'pressure-to-ppm'
  totalPressureKpa.value = 98.0
  partialPressureKpa.value = 0.11
  inputPpm.value = 4.3
  tempC.value = 25
}

function applyPreset(preset: 'h2o' | 'co' | 'o3') {
  if (preset === 'h2o') {
    calcMode.value = 'pressure-to-ppm'
    totalPressureKpa.value = 98.0
    partialPressureKpa.value = 0.11
    tempC.value = 25
  } else if (preset === 'co') {
    calcMode.value = 'ppm-to-pressure'
    totalPressureKpa.value = 92.7
    inputPpm.value = 4.3
    tempC.value = 25
  } else {
    calcMode.value = 'ppm-to-pressure'
    totalPressureKpa.value = 100.0
    inputPpm.value = 0.085
    tempC.value = 25
  }
  notify()
}

// SVG layout for temperature & pressure profile (viewBox 0 0 420 265)
const altToY = (km: number) => 235 - (km / 110) * 210
const tempToX = (k: number) => 48 + ((k - 170) / 130) * 160
const pressToX = (kpa: number) => 240 + (Math.min(105, Math.max(0, kpa)) / 105) * 155

const tempProfilePath = computed(() => {
  const pts: string[] = []
  for (let km = 0; km <= 110; km += 2) {
    const x = tempToX(getAtmosphereTempK(km))
    const y = altToY(km)
    pts.push(`${km === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`)
  }
  return pts.join(' ')
})

const pressProfilePath = computed(() => {
  const pts: string[] = []
  for (let km = 0; km <= 110; km += 2) {
    const x = pressToX(getAtmospherePressureKpa(km))
    const y = altToY(km)
    pts.push(`${km === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`)
  }
  return pts.join(' ')
})

function formatScientific(val: number): string {
  if (val === 0) return '0'
  if (val >= 0.01 && val < 10000) return val.toFixed(2)
  return val.toExponential(2)
}
</script>

<template>
  <section
    id="sec-atmosphere-layers"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 1 · 大氣分層與氣體組成
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          地球大氣層剖面與百萬分點（ppm）換算
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        label="重設預設值"
        @click="resetAll"
      />
    </div>

    <div class="rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 為什麼越往高空越冷，飛到平流層卻又變暖？
      </div>
      搭乘長程飛機時，螢幕常顯示窗外氣溫降至零下 50 °C 以下，這正好位在高度約 10 km 的「對流層頂（Tropopause）」。奇怪的是，如果氣球繼續往上飄進入平流層，氣溫反而開始回升！而我們呼吸的乾燥空氣幾乎由氮氣（N₂）和氧氣（O₂）組成，像二氧化碳（CO₂）或一氧化碳（CO）只佔極微量，卻足以影響全球氣候與人體健康。下方就來親手探測不同高度的溫度與氣壓變化，並練習用 <strong>ppm</strong>（百萬分點）量化微量氣體！
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <!-- Interactive SVG Profile -->
      <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs font-medium text-slate-600 dark:text-stone-400">
          <span>左側：溫度（K）｜右側：氣壓（kPa）</span>
          <UBadge color="primary" variant="subtle" size="sm">
            {{ altitudeKm }} km · {{ currentLayer.nameZh }}（{{ currentLayer.nameEn }}）
          </UBadge>
        </div>
        <svg viewBox="0 0 420 265" class="w-full h-auto max-w-full select-none" aria-label="大氣層溫度與氣壓隨高度變化圖">
          <!-- Shaded atmospheric bands -->
          <rect x="48" :y="altToY(10)" width="160" :height="altToY(0) - altToY(10)" fill="var(--chem-svg-area-teal)" opacity="0.55" />
          <rect x="48" :y="altToY(50)" width="160" :height="altToY(10) - altToY(50)" fill="var(--chem-svg-area-amber)" opacity="0.45" />
          <rect x="48" :y="altToY(85)" width="160" :height="altToY(50) - altToY(85)" fill="var(--chem-svg-area-indigo)" opacity="0.35" />
          <rect x="48" :y="altToY(110)" width="160" :height="altToY(85) - altToY(110)" fill="var(--chem-svg-area-rose)" opacity="0.3" />

          <!-- Horizontal boundary lines -->
          <g v-for="b in [10, 50, 85]" :key="b">
            <line x1="48" :y1="altToY(b)" x2="395" :y2="altToY(b)" stroke="var(--chem-svg-grid-slate)" stroke-dasharray="4 3" stroke-width="1" />
          </g>

          <!-- Axes -->
          <line x1="48" y1="25" x2="48" y2="235" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
          <line x1="48" y1="235" x2="208" y2="235" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
          <line x1="240" y1="25" x2="240" y2="235" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
          <line x1="240" y1="235" x2="395" y2="235" stroke="var(--chem-svg-axis)" stroke-width="1.5" />

          <!-- Y ticks -->
          <g v-for="km in [0, 20, 40, 60, 80, 100]" :key="km">
            <text x="42" :y="altToY(km) + 3" text-anchor="end" font-size="10" fill="var(--chem-svg-muted)">{{ km }}</text>
            <line x1="44" :y1="altToY(km)" x2="48" :y2="altToY(km)" stroke="var(--chem-svg-axis)" stroke-width="1" />
          </g>
          <text x="14" y="130" text-anchor="middle" font-size="10.5" fill="var(--chem-svg-muted)" transform="rotate(-90 14 130)">高度 (km)</text>

          <!-- X ticks Temp -->
          <g v-for="k in [180, 220, 260, 300]" :key="k">
            <text :x="tempToX(k)" y="249" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">{{ k }}</text>
          </g>
          <text x="128" y="262" text-anchor="middle" font-size="10.5" fill="var(--chem-svg-teal-text)" font-weight="600">溫度 (K)</text>

          <!-- X ticks Pressure -->
          <g v-for="p in [0, 25, 50, 75, 100]" :key="p">
            <text :x="pressToX(p)" y="249" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">{{ p }}</text>
          </g>
          <text x="318" y="262" text-anchor="middle" font-size="10.5" fill="var(--chem-svg-amber-text)" font-weight="600">氣壓 (kPa)</text>

          <!-- Layer labels -->
          <text x="128" :y="altToY(4) + 3" text-anchor="middle" font-size="10" font-weight="600" fill="var(--chem-svg-teal-text)">對流層</text>
          <text x="108" :y="altToY(32) + 3" text-anchor="middle" font-size="10" font-weight="600" fill="var(--chem-svg-amber-text)">平流層</text>
          <text x="108" :y="altToY(68) + 3" text-anchor="middle" font-size="10" font-weight="600" fill="var(--chem-svg-indigo-text)">中氣層</text>
          <text x="108" :y="altToY(98) + 3" text-anchor="middle" font-size="10" font-weight="600" fill="var(--chem-svg-rose-text)">熱氣層</text>

          <!-- Curves -->
          <path :d="tempProfilePath" fill="none" stroke="#0d9488" stroke-width="2.5" stroke-linejoin="round" />
          <path :d="pressProfilePath" fill="none" stroke="#d97706" stroke-width="2.5" stroke-linejoin="round" />

          <!-- Active altitude probe -->
          <line x1="48" :y1="altToY(altitudeKm)" x2="395" :y2="altToY(altitudeKm)" stroke="#e11d48" stroke-width="1.4" stroke-dasharray="3 2" />
          <circle :cx="tempToX(currentTempK)" :cy="altToY(altitudeKm)" r="5" fill="#0d9488" stroke="var(--chem-svg-point-stroke)" stroke-width="1.8" />
          <circle :cx="pressToX(currentPressureKpa)" :cy="altToY(altitudeKm)" r="5" fill="#d97706" stroke="var(--chem-svg-point-stroke)" stroke-width="1.8" />
        </svg>
      </div>

      <!-- Altitude controls & readout -->
      <div class="lg:col-span-5 min-w-0 space-y-4">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/60 p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-semibold text-slate-800 dark:text-stone-200">
            <span>探測氣球高度</span>
            <span class="font-mono text-teal-700 dark:text-teal-400">{{ altitudeKm }} km</span>
          </div>
          <USlider v-model="altitudeKm" :min="0" :max="110" :step="1" color="primary" @update:model-value="notify" />
          <div class="flex flex-wrap gap-2">
            <UButton size="xs" variant="soft" color="neutral" label="海平面 (0 km)" @click="altitudeKm = 0; notify()" />
            <UButton size="xs" variant="soft" color="neutral" label="客機 (10 km)" @click="altitudeKm = 10; notify()" />
            <UButton size="xs" variant="soft" color="neutral" label="臭氧峰值 (25 km)" @click="altitudeKm = 25; notify()" />
            <UButton size="xs" variant="soft" color="neutral" label="平流層頂 (50 km)" @click="altitudeKm = 50; notify()" />
            <UButton size="xs" variant="soft" color="neutral" label="極光層 (95 km)" @click="altitudeKm = 95; notify()" />
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-3 bg-white dark:bg-stone-900">
            <div class="text-xs text-slate-500 dark:text-stone-400">當地溫度</div>
            <div class="text-lg font-bold font-mono text-teal-700 dark:text-teal-400 mt-0.5">
              {{ currentTempK.toFixed(0) }} K
            </div>
            <div class="text-xs text-slate-500 dark:text-stone-400">{{ (currentTempK - 273.15).toFixed(0) }} °C</div>
          </div>
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-3 bg-white dark:bg-stone-900">
            <div class="text-xs text-slate-500 dark:text-stone-400">當地氣壓</div>
            <div class="text-lg font-bold font-mono text-amber-700 dark:text-amber-400 mt-0.5">
              {{ formatScientific(currentPressureKpa) }} kPa
            </div>
            <div class="text-xs text-slate-500 dark:text-stone-400">{{ currentLayer.massNote }}</div>
          </div>
        </div>

        <UAlert
          color="primary"
          variant="subtle"
          icon="i-lucide-wind"
          :title="`${currentLayer.nameZh}（${currentLayer.minKm}–${currentLayer.maxKm} km）`"
          :description="`${currentLayer.tempTrend}。${currentLayer.summary}`"
        />
      </div>
    </div>

    <!-- ppm Calculator -->
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
            微量氣體 ppm ↔ 分壓計算機（對氣體而言，1 ppm = 莫耳分率 × 10⁶）
          </h3>
          <p class="text-xs text-slate-600 dark:text-stone-400 mt-0.5">
            依理想氣體定律 <code>PV = nRT</code>，氣體體積比等於莫耳比，也等於分壓比 <code>Pᵢ / Pₜ</code>。
          </p>
        </div>
        <div class="flex flex-wrap gap-2">
          <UButton size="xs" variant="soft" color="primary" label="範例：水氣 0.11 kPa" @click="applyPreset('h2o')" />
          <UButton size="xs" variant="soft" color="secondary" label="範例：CO 4.3 ppm" @click="applyPreset('co')" />
          <UButton size="xs" variant="soft" color="error" label="標準：O₃ 0.085 ppm" @click="applyPreset('o3')" />
        </div>
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton
          size="xs"
          :variant="calcMode === 'pressure-to-ppm' ? 'solid' : 'outline'"
          color="primary"
          label="已知分壓 → 求 ppm"
          @click="calcMode = 'pressure-to-ppm'; notify()"
        />
        <UButton
          size="xs"
          :variant="calcMode === 'ppm-to-pressure' ? 'solid' : 'outline'"
          color="primary"
          label="已知 ppm → 求分壓"
          @click="calcMode = 'ppm-to-pressure'; notify()"
        />
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div class="space-y-1.5 min-w-0">
          <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-stone-300">
            <span>總氣壓 Pₜ (kPa)</span>
            <span class="font-mono">{{ totalPressureKpa.toFixed(1) }}</span>
          </div>
          <USlider v-model="totalPressureKpa" :min="20" :max="110" :step="0.5" color="neutral" @update:model-value="notify" />
        </div>
        <div v-if="calcMode === 'pressure-to-ppm'" class="space-y-1.5 min-w-0">
          <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-stone-300">
            <span>氣體分壓 Pᵢ (kPa)</span>
            <span class="font-mono">{{ partialPressureKpa.toFixed(2) }}</span>
          </div>
          <USlider v-model="partialPressureKpa" :min="0.01" :max="2.0" :step="0.01" color="primary" @update:model-value="notify" />
        </div>
        <div v-else class="space-y-1.5 min-w-0">
          <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-stone-300">
            <span>濃度 (ppm)</span>
            <span class="font-mono">{{ inputPpm.toFixed(3) }}</span>
          </div>
          <USlider v-model="inputPpm" :min="0.01" :max="50" :step="0.01" color="primary" @update:model-value="notify" />
        </div>
        <div class="space-y-1.5 min-w-0">
          <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-stone-300">
            <span>氣溫 (°C)</span>
            <span class="font-mono">{{ tempC }}</span>
          </div>
          <USlider v-model="tempC" :min="-20" :max="45" :step="1" color="secondary" @update:model-value="notify" />
        </div>
        <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-3 text-xs">
          <div class="text-slate-500 dark:text-stone-400">換算結果</div>
          <div v-if="calcMode === 'pressure-to-ppm'" class="font-bold font-mono text-sm text-teal-700 dark:text-teal-400 mt-0.5">
            {{ computedPpm.toFixed(0) }} ppm
          </div>
          <div v-else class="font-bold font-mono text-sm text-teal-700 dark:text-teal-400 mt-0.5">
            {{ formatScientific(computedPartialKpa) }} kPa
          </div>
          <div class="text-slate-500 dark:text-stone-400 mt-1">
            每公升分子數：<code>{{ moleculesPerLiter.toExponential(2) }}</code>
          </div>
        </div>
      </div>
    </div>

    <!-- Air composition tables -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div class="min-w-0 space-y-2">
        <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">海平面乾燥空氣主要組成</h3>
        <div class="w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
          <table class="w-full text-xs text-left">
            <thead class="bg-stone-100 dark:bg-stone-800 text-slate-700 dark:text-stone-300">
              <tr>
                <th class="px-3 py-2 font-semibold">氣體</th>
                <th class="px-3 py-2 font-semibold">莫耳分率</th>
                <th class="px-3 py-2 font-semibold">莫耳質量</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-200 dark:divide-stone-800">
              <tr v-for="g in DRY_AIR_COMPONENTS.slice(0, 7)" :key="g.id" class="hover:bg-stone-50 dark:hover:bg-stone-800/50">
                <td class="px-3 py-2 font-medium text-slate-800 dark:text-stone-200 whitespace-nowrap">{{ g.nameZh }} ({{ g.formula }})</td>
                <td class="px-3 py-2 font-mono text-slate-600 dark:text-stone-400">{{ g.moleFraction }}</td>
                <td class="px-3 py-2 font-mono text-slate-600 dark:text-stone-400">{{ g.molarMass }} g/mol</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="min-w-0 space-y-2">
        <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">重要微量氣體與污染來源</h3>
        <div class="w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
          <table class="w-full text-xs text-left">
            <thead class="bg-stone-100 dark:bg-stone-800 text-slate-700 dark:text-stone-300">
              <tr>
                <th class="px-3 py-2 font-semibold">氣體</th>
                <th class="px-3 py-2 font-semibold">乾淨空氣</th>
                <th class="px-3 py-2 font-semibold">污染區</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-200 dark:divide-stone-800">
              <tr v-for="m in MINOR_GAS_SOURCES" :key="m.formula" class="hover:bg-stone-50 dark:hover:bg-stone-800/50">
                <td class="px-3 py-2 font-medium text-slate-800 dark:text-stone-200 whitespace-nowrap">{{ m.formula }} ({{ m.nameZh }})</td>
                <td class="px-3 py-2 text-slate-600 dark:text-stone-400 whitespace-nowrap">{{ m.cleanPpm }}</td>
                <td class="px-3 py-2 text-slate-600 dark:text-stone-400 whitespace-nowrap">{{ m.pollutedPpm }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs">
      <div v-for="layer in ATMOSPHERE_LAYERS" :key="layer.id" class="rounded-lg border border-stone-200 dark:border-stone-800 p-2.5 bg-stone-50/50 dark:bg-stone-800/40">
        <div class="font-bold text-slate-800 dark:text-stone-200">{{ layer.nameZh }} ({{ layer.minKm }}–{{ layer.maxKm }} km)</div>
        <div class="text-slate-600 dark:text-stone-400 mt-0.5">{{ layer.massNote }}</div>
      </div>
    </div>
  </section>
</template>
