<script setup lang="ts">
import {
  SEAWATER_IONS,
  calcSeawaterChargeBalance,
  calcSolarEvaporationGrams,
  getOceanTempAtDepth
} from '~/utils/ch18Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const depthM = ref(200)
const irradiance = ref(168)
const sunHours = ref(12)
const highlightPhase = ref<'all' | 'endo' | 'exo'>('all')

const oceanTempC = computed(() => getOceanTempAtDepth(depthM.value))
const evapGrams = computed(() => calcSolarEvaporationGrams(irradiance.value, sunHours.value))
const chargeBalance = computed(() => calcSeawaterChargeBalance())

function notify() {
  emit('complete')
}

function resetAll() {
  depthM.value = 200
  irradiance.value = 168
  sunHours.value = 12
  highlightPhase.value = 'all'
}

// Ocean depth vs temperature SVG (viewBox 0 0 420 190)
const dToX = (d: number) => 46 + (d / 1800) * 345
const tToY = (t: number) => 160 - (t / 20) * 130
const depthTempPath = computed(() => {
  const pts: string[] = []
  for (let d = 0; d <= 1800; d += 50) {
    pts.push(`${d === 0 ? 'M' : 'L'} ${dToX(d).toFixed(1)} ${tToY(getOceanTempAtDepth(d)).toFixed(1)}`)
  }
  return pts.join(' ')
})
</script>

<template>
  <section
    id="sec-water-cycle-salinity"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 6 · 地球水資源與海水化學
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          全球水循環、海水鹽度與深度分層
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
        背景故事 · 藍色星球有 72% 被水覆蓋，為什麼淡水仍然如此珍貴？
      </div>
      地球所有水量中，高達 <strong>97.2%</strong> 是鹹海水，另外 <strong>2.1%</strong> 鎖在冰蓋與冰河中，真正位於湖泊、河川與地下水的淡水僅佔約 <strong>0.6%</strong>（其中約 20% 是含水層裡的地下水）。太陽透過<strong>蒸發與昇華（吸熱）</strong>把水送上天空，再藉由<strong>凝結與凝華（放熱）</strong>將熱能搬運到大氣並降下雨水，驅動整個地球的氣候與水資源循環。
    </div>

    <!-- Water distribution bar -->
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-2.5">
      <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-800 dark:text-stone-200">
        <span>全球水資源分布（總海洋體積約 1.35 × 10⁹ km³）</span>
        <span class="text-teal-700 dark:text-teal-400">淡水定義：溶解鹽 &lt; 500 ppm</span>
      </div>
      <div class="w-full h-5 rounded-full overflow-hidden flex border border-stone-300 dark:border-stone-700">
        <div class="bg-sky-600 h-full" style="width: 97.2%" title="海洋 97.2%" />
        <div class="bg-cyan-300 h-full" style="width: 2.1%" title="冰蓋與冰河 2.1%" />
        <div class="bg-emerald-500 h-full" style="width: 0.7%" title="淡水 ~0.6%" />
      </div>
      <div class="flex flex-wrap gap-4 text-xs text-slate-600 dark:text-stone-400">
        <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-sm bg-sky-600" />海洋鹹水 97.2%（平均鹽度 ~35）</span>
        <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-sm bg-cyan-300" />冰蓋／冰河 2.1%</span>
        <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-sm bg-emerald-500" />湖河／地下水（淡水）0.6%</span>
      </div>
    </div>

    <!-- Water cycle phase transitions -->
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-3 bg-white dark:bg-stone-900">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">全球水循環的相變能量流</h3>
        <div class="flex flex-wrap gap-2">
          <UButton size="xs" :variant="highlightPhase === 'all' ? 'solid' : 'soft'" color="neutral" label="全部顯示" @click="highlightPhase = 'all'; notify()" />
          <UButton size="xs" :variant="highlightPhase === 'endo' ? 'solid' : 'soft'" color="secondary" label="吸熱（地表→大氣）" @click="highlightPhase = 'endo'; notify()" />
          <UButton size="xs" :variant="highlightPhase === 'exo' ? 'solid' : 'soft'" color="primary" label="放熱（大氣凝結）" @click="highlightPhase = 'exo'; notify()" />
        </div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        <div
          class="rounded-xl border p-3 transition-opacity"
          :class="highlightPhase === 'exo' ? 'opacity-40' : 'border-amber-300 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/30'"
        >
          <div class="font-bold text-amber-800 dark:text-amber-300">蒸發（Evaporation）</div>
          <div class="font-mono mt-0.5 text-slate-700 dark:text-stone-300">H₂O(l) → H₂O(g)</div>
          <div class="text-slate-600 dark:text-stone-400 mt-1">吸熱（ΔH &gt; 0），海洋與陸地吸收太陽能</div>
        </div>
        <div
          class="rounded-xl border p-3 transition-opacity"
          :class="highlightPhase === 'exo' ? 'opacity-40' : 'border-amber-300 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/30'"
        >
          <div class="font-bold text-amber-800 dark:text-amber-300">昇華（Sublimation）</div>
          <div class="font-mono mt-0.5 text-slate-700 dark:text-stone-300">H₂O(s) → H₂O(g)</div>
          <div class="text-slate-600 dark:text-stone-400 mt-1">吸熱（ΔH &gt; 0），冰雪直接轉為水氣</div>
        </div>
        <div
          class="rounded-xl border p-3 transition-opacity"
          :class="highlightPhase === 'endo' ? 'opacity-40' : 'border-teal-300 dark:border-teal-800 bg-teal-50/60 dark:bg-teal-950/30'"
        >
          <div class="font-bold text-teal-800 dark:text-teal-300">凝結（Condensation）</div>
          <div class="font-mono mt-0.5 text-slate-700 dark:text-stone-300">H₂O(g) → H₂O(l)</div>
          <div class="text-slate-600 dark:text-stone-400 mt-1">放熱（ΔH &lt; 0），形成雲霧並釋放潛熱</div>
        </div>
        <div
          class="rounded-xl border p-3 transition-opacity"
          :class="highlightPhase === 'endo' ? 'opacity-40' : 'border-teal-300 dark:border-teal-800 bg-teal-50/60 dark:bg-teal-950/30'"
        >
          <div class="font-bold text-teal-800 dark:text-teal-300">凝華／結晶（Deposition）</div>
          <div class="font-mono mt-0.5 text-slate-700 dark:text-stone-300">H₂O(g) → H₂O(s)</div>
          <div class="text-slate-600 dark:text-stone-400 mt-1">放熱（ΔH &lt; 0），高空水氣形成冰晶降雪</div>
        </div>
      </div>
    </div>

    <!-- Ocean Depth-Temperature + Solar Evaporation -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4 space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span class="font-semibold text-slate-800 dark:text-stone-200">中緯度海洋平均水溫隨深度變化</span>
          <UBadge color="primary" variant="subtle" size="sm">
            {{ depthM }} m → {{ oceanTempC.toFixed(1) }} °C
          </UBadge>
        </div>
        <svg viewBox="0 0 420 190" class="w-full h-auto max-w-full select-none" aria-label="海洋深度與水溫關係圖">
          <rect :x="dToX(0)" y="30" :width="dToX(200) - dToX(0)" height="130" fill="var(--chem-svg-area-amber)" opacity="0.4" />
          <rect :x="dToX(200)" y="30" :width="dToX(1000) - dToX(200)" height="130" fill="var(--chem-svg-area-teal)" opacity="0.25" />
          <rect :x="dToX(1000)" y="30" :width="dToX(1800) - dToX(1000)" height="130" fill="var(--chem-svg-area-indigo)" opacity="0.25" />

          <text :x="dToX(100)" y="44" text-anchor="middle" font-size="10" fill="var(--chem-svg-amber-text)" font-weight="600">陽光層</text>
          <text :x="dToX(600)" y="44" text-anchor="middle" font-size="10" fill="var(--chem-svg-teal-text)" font-weight="600">微光層 (200–1000 m)</text>
          <text :x="dToX(1400)" y="44" text-anchor="middle" font-size="10" fill="var(--chem-svg-indigo-text)" font-weight="600">深海黑暗層 (~4°C)</text>

          <line x1="46" y1="30" x2="46" y2="160" stroke="var(--chem-svg-axis)" stroke-width="1.4" />
          <line x1="46" y1="160" x2="391" y2="160" stroke="var(--chem-svg-axis)" stroke-width="1.4" />
          <g v-for="t in [0, 5, 10, 15, 20]" :key="t">
            <text x="40" :y="tToY(t) + 3" text-anchor="end" font-size="10" fill="var(--chem-svg-muted)">{{ t }}</text>
          </g>
          <g v-for="d in [0, 500, 1000, 1500]" :key="d">
            <text :x="dToX(d)" y="174" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">{{ d }}</text>
          </g>
          <text x="218" y="187" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">深度 (m)</text>
          <path :d="depthTempPath" fill="none" stroke="#0284c7" stroke-width="2.5" />
          <circle :cx="dToX(depthM)" :cy="tToY(oceanTempC)" r="5" fill="#e11d48" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
        </svg>
        <div class="pt-1">
          <USlider v-model="depthM" :min="0" :max="1800" :step="50" color="primary" @update:model-value="notify" />
        </div>
      </div>

      <div class="lg:col-span-5 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
        <div class="text-sm font-bold text-slate-900 dark:text-stone-100">日照蒸發海水量計算機</div>
        <div class="text-xs text-slate-600 dark:text-stone-400">
          每 1 m² 海面利用太陽能使液態水汽化（ΔH<sub>vap</sub> = 40.67 kJ/mol）
        </div>
        <div class="space-y-1">
          <div class="flex justify-between text-xs"><span>日照強度 (W/m²)</span><span class="font-mono">{{ irradiance }}</span></div>
          <USlider v-model="irradiance" :min="50" :max="400" :step="10" color="secondary" @update:model-value="notify" />
        </div>
        <div class="space-y-1">
          <div class="flex justify-between text-xs"><span>日照時數 (小時)</span><span class="font-mono">{{ sunHours }} h</span></div>
          <USlider v-model="sunHours" :min="1" :max="24" :step="1" color="secondary" @update:model-value="notify" />
        </div>
        <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-3 flex items-center justify-between">
          <span class="text-xs text-slate-600 dark:text-stone-400">理論最多蒸發水量</span>
          <span class="text-base font-bold font-mono text-teal-700 dark:text-teal-400">{{ (evapGrams / 1000).toFixed(2) }} kg ({{ evapGrams.toFixed(0) }} g)</span>
        </div>

        <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-3 text-xs space-y-1">
          <div class="font-bold text-slate-800 dark:text-stone-200">海水六大離子電荷中性檢驗（1.0 L）</div>
          <div class="flex justify-between"><span>陽離子總電量（Na⁺, Mg²⁺, Ca²⁺, K⁺）</span><span class="font-mono text-teal-700 dark:text-teal-400">+{{ (chargeBalance.cationCoulombs / 1000).toFixed(2) }} kC</span></div>
          <div class="flex justify-between"><span>陰離子總電量（Cl⁻, SO₄²⁻）</span><span class="font-mono text-rose-700 dark:text-rose-400">−{{ (chargeBalance.anionCoulombs / 1000).toFixed(2) }} kC</span></div>
        </div>
      </div>
    </div>

    <!-- Seawater ions table -->
    <div class="space-y-2">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">海水中含量最高的 11 種離子／物種（平均鹽度 ≈ 35 g/kg = 3.5%）</h3>
      </div>
      <div class="w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
        <table class="w-full text-xs text-left">
          <thead class="bg-stone-100 dark:bg-stone-800 text-slate-700 dark:text-stone-300">
            <tr>
              <th class="px-3 py-2 font-semibold">離子 / 物種</th>
              <th class="px-3 py-2 font-semibold">鹽度貢獻 (g/kg)</th>
              <th class="px-3 py-2 font-semibold">莫耳濃度 (M)</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-stone-200 dark:divide-stone-800">
            <tr v-for="ion in SEAWATER_IONS" :key="ion.formula" class="hover:bg-stone-50 dark:hover:bg-stone-800/50">
              <td class="px-3 py-1.5 font-medium text-slate-800 dark:text-stone-200 whitespace-nowrap">{{ ion.nameZh }} ({{ ion.formula }})</td>
              <td class="px-3 py-1.5 font-mono text-slate-600 dark:text-stone-400">{{ ion.salinityGPerKg }}</td>
              <td class="px-3 py-1.5 font-mono text-slate-600 dark:text-stone-400">{{ ion.molarity >= 0.001 ? ion.molarity : ion.molarity.toExponential(1) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="text-xs text-slate-500 dark:text-stone-400">*註：CO₂ 在海水中主要以 HCO₃⁻ 與 CO₃²⁻ 形式存在，構成緩衝系統將海洋 pH 維持在 8.0–8.3 之間。</p>
    </div>
  </section>
</template>
