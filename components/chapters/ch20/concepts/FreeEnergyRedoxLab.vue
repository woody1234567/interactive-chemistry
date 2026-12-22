<script setup lang="ts">
import {
  calculateDeltaGkJFromE,
  calculateLog10KFromE0,
  calculateMaxElectricalWork,
  formatScientificFromLog10,
  scaleRedoxThermodynamics
} from '~/utils/ch20Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const e0Input = ref(0.43)
const nElectrons = ref(4)
const equationScale = ref(1)
const interacted = ref(false)

const scaled = computed(() =>
  scaleRedoxThermodynamics(e0Input.value, nElectrons.value, equationScale.value, 298)
)

const baseDeltaG = computed(() => calculateDeltaGkJFromE(nElectrons.value, e0Input.value))
const baseLog10K = computed(() => calculateLog10KFromE0(nElectrons.value, e0Input.value, 298))
const workInfo = computed(() =>
  calculateMaxElectricalWork(1, scaled.value.n, scaled.value.e0V)
)

const isSpontaneous = computed(() => e0Input.value > 0)
const isEquilibrium = computed(() => Math.abs(e0Input.value) < 0.005)

const logKBarPercent = computed(() => {
  // map log10K from -40..+40 to 0..100%
  const clamped = Math.max(-40, Math.min(40, scaled.value.log10K))
  return ((clamped + 40) / 80) * 100
})

function applyPreset(e0: number, n: number) {
  e0Input.value = e0
  nElectrons.value = n
  equationScale.value = 1
  markInteracted()
}

function markInteracted() {
  if (!interacted.value) {
    interacted.value = true
    emit('complete')
  }
}

function resetDefaults() {
  e0Input.value = 0.43
  nElectrons.value = 4
  equationScale.value = 1
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <!-- Header -->
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="warning" variant="subtle" size="xs">20-5 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">E° ↔ ΔG° ↔ K Triangle</span>
        </div>
        <h2 class="mt-1 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
          自由能、平衡常數與最大電功轉換器
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        class="self-start sm:self-auto"
        @click="resetDefaults"
      >
        重設預設值
      </UButton>
    </div>

    <!-- Background Story -->
    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-amber-950/30 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 電動車效率為何能高達 70%，遠勝內燃機？
      </div>
      燃燒汽油驅動引擎受熱力學卡諾效率限制，僅約 15–20% 的燃料能量用來移動車身；但電池將化學能直接轉成電功，最大有用功等於吉布斯自由能變化 <strong>w<sub>max</sub> = ΔG = −nFE</strong>。只要知道標準電池電位 E°、標準自由能 ΔG° 或平衡常數 K 三者之一，就能即時推算另外兩個核心指標！
    </div>

    <!-- Presets -->
    <div class="flex flex-wrap gap-2">
      <UButton size="xs" color="secondary" variant="soft" @click="applyPreset(0.43, 4)">
        Ag + O₂ + H⁺ (E° = +0.43 V, n = 4)
      </UButton>
      <UButton size="xs" color="secondary" variant="soft" @click="applyPreset(1.10, 2)">
        Zn–Cu 電池 (E° = +1.10 V, n = 2)
      </UButton>
      <UButton size="xs" color="secondary" variant="soft" @click="applyPreset(-0.34, 2)">
        Cu + H⁺ 非自發 (E° = −0.34 V, n = 2)
      </UButton>
    </div>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <!-- Left: Sliders & Triangle SVG -->
      <div class="min-w-0 space-y-4 lg:col-span-6">
        <div class="space-y-3 rounded-xl border border-stone-200 bg-stone-50/50 p-4 dark:border-stone-800 dark:bg-stone-800/40">
          <div>
            <div class="mb-1 flex items-center justify-between text-xs font-semibold">
              <span class="text-slate-700 dark:text-stone-300">標準電池電位 E°（V）</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-300">
                {{ e0Input >= 0 ? '+' : '−' }}{{ Math.abs(e0Input).toFixed(2) }} V
              </span>
            </div>
            <input
              v-model.number="e0Input"
              type="range"
              min="-1.20"
              max="1.50"
              step="0.01"
              class="chem-slider-amber"
              @input="markInteracted"
            >
          </div>

          <div>
            <div class="mb-1 flex items-center justify-between text-xs font-semibold">
              <span class="text-slate-700 dark:text-stone-300">基準轉移電子數 n</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ nElectrons }} mol e⁻</span>
            </div>
            <input
              v-model.number="nElectrons"
              type="range"
              min="1"
              max="6"
              step="1"
              class="chem-slider"
              @input="markInteracted"
            >
          </div>

          <div>
            <div class="mb-1 flex items-center justify-between text-xs font-semibold">
              <span class="text-slate-700 dark:text-stone-300">方程式縮放倍率（觀察內含 vs. 外延性質）</span>
              <span class="font-mono font-bold text-emerald-700 dark:text-emerald-300">× {{ equationScale }}</span>
            </div>
            <div class="flex flex-wrap gap-2">
              <UButton
                v-for="f in [0.5, 1, 2]"
                :key="f"
                size="xs"
                :color="equationScale === f ? 'success' : 'neutral'"
                :variant="equationScale === f ? 'solid' : 'outline'"
                @click="equationScale = f; markInteracted()"
              >
                × {{ f }}
              </UButton>
            </div>
          </div>
        </div>

        <!-- E° - ΔG° - K Triangle SVG -->
        <div class="rounded-xl border border-stone-200 bg-white p-3 dark:border-stone-800 dark:bg-stone-900">
          <svg viewBox="0 0 360 190" class="h-auto w-full max-w-full select-none" role="img" aria-label="E°、ΔG° 與 K 熱力學三角關係圖">
            <!-- Edges -->
            <line x1="180" y1="42" x2="78" y2="146" stroke="#d97706" stroke-width="2.5" />
            <line x1="180" y1="42" x2="282" y2="146" stroke="#0d9488" stroke-width="2.5" />
            <line x1="78" y1="146" x2="282" y2="146" stroke="#10b981" stroke-width="2.5" />

            <!-- Formulas on edges -->
            <text x="108" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">ΔG° = −nFE°</text>
            <text x="256" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">ΔG° = −RT ln K</text>
            <text x="180" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-emerald-text)">E° = (RT/nF) ln K</text>

            <!-- Top node: ΔG° -->
            <circle cx="180" cy="40" r="24" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="2" />
            <text x="180" y="44" text-anchor="middle" font-size="13" font-weight="800" fill="var(--chem-svg-teal-text)">ΔG°</text>

            <!-- Bottom-left node: E° -->
            <circle cx="78" cy="146" r="24" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="2" />
            <text x="78" y="150" text-anchor="middle" font-size="13" font-weight="800" fill="var(--chem-svg-amber-text)">E°</text>

            <!-- Bottom-right node: K -->
            <circle cx="282" cy="146" r="24" fill="var(--chem-svg-area-emerald)" stroke="#10b981" stroke-width="2" />
            <text x="282" y="150" text-anchor="middle" font-size="13" font-weight="800" fill="var(--chem-svg-emerald-text)">K</text>
          </svg>
        </div>
      </div>

      <!-- Right: Live KPIs & Scale Comparison -->
      <div class="min-w-0 space-y-4 lg:col-span-6">
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div class="rounded-xl border border-teal-200 bg-teal-50/50 p-3.5 dark:border-teal-900/60 dark:bg-teal-950/30">
            <div class="text-xs font-semibold text-teal-800 dark:text-teal-300">標準自由能變化 ΔG°</div>
            <div class="mt-1 font-mono text-xl font-extrabold text-slate-900 dark:text-stone-100">
              {{ scaled.deltaGkJ >= 0 ? '+' : '' }}{{ scaled.deltaGkJ.toFixed(1) }} kJ/mol
            </div>
            <div class="mt-0.5 text-[11px] text-slate-500 dark:text-stone-400">
              基準（×1）：{{ baseDeltaG.toFixed(1) }} kJ/mol
            </div>
          </div>

          <div class="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 dark:border-emerald-900/60 dark:bg-emerald-950/30">
            <div class="text-xs font-semibold text-emerald-800 dark:text-emerald-300">平衡常數 K（298 K）</div>
            <div class="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-stone-100">
              {{ formatScientificFromLog10(scaled.log10K) }}
            </div>
            <div class="mt-0.5 text-[11px] font-mono text-slate-500 dark:text-stone-400">
              log₁₀ K = {{ scaled.log10K.toFixed(2) }}（基準 {{ baseLog10K.toFixed(2) }}）
            </div>
          </div>
        </div>

        <!-- log K meter -->
        <div class="rounded-xl border border-stone-200 bg-stone-50/50 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-2">
          <div class="flex items-center justify-between text-xs font-semibold">
            <span class="text-rose-700 dark:text-rose-300">反應物優勢（K &lt; 1）</span>
            <span class="text-slate-500 dark:text-stone-400">K = 1</span>
            <span class="text-emerald-700 dark:text-emerald-300">產物優勢（K &gt; 1）</span>
          </div>
          <div class="relative h-3 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-700">
            <div class="absolute left-1/2 top-0 h-full w-0.5 bg-slate-500" />
            <div
              class="h-full rounded-full transition-all"
              :class="isSpontaneous ? 'bg-emerald-500' : 'bg-rose-500'"
              :style="{ width: `${logKBarPercent}%` }"
            />
          </div>
        </div>

        <!-- Electrical Work Box -->
        <div class="rounded-xl border border-amber-200 bg-amber-50/40 p-3.5 dark:border-amber-900/60 dark:bg-amber-950/25 space-y-1.5 text-xs">
          <div class="font-bold text-amber-800 dark:text-amber-300">
            最大有用電功（w<sub>max</sub> = −nFE°）與度數換算（1 kWh = 3.6 × 10⁶ J）
          </div>
          <p class="text-slate-700 dark:text-stone-300">
            <template v-if="isSpontaneous">
              每進行 1 mol 反應（轉移 {{ scaled.n }} mol e⁻）最多可對外界輸出
              <strong class="font-mono text-emerald-700 dark:text-emerald-300">{{ Math.abs(workInfo.workKj).toFixed(1) }} kJ</strong>
              （約 <strong class="font-mono">{{ workInfo.workKwh.toFixed(4) }} kWh</strong>）的電功。
            </template>
            <template v-else-if="isEquilibrium">
              目前 E° = 0 V，ΔG° = 0，系統處於平衡狀態，無法對外作功。
            </template>
            <template v-else>
              因 E° &lt; 0（非自發），無法作為伏打電池供電；必須由外部電源施加<strong>大於 +{{ Math.abs(e0Input).toFixed(2) }} V</strong> 的電壓才能強迫反應發生！
            </template>
          </p>
        </div>

        <UAlert
          :color="isSpontaneous ? 'success' : isEquilibrium ? 'neutral' : 'error'"
          variant="soft"
          :icon="isSpontaneous ? 'i-lucide-check-circle-2' : 'i-lucide-alert-triangle'"
          :title="isSpontaneous ? '標準條件下正反應自發（E° > 0, ΔG° < 0, K > 1）' : isEquilibrium ? '標準條件下達平衡（E° = 0, ΔG° = 0, K = 1）' : '標準條件下正反應非自發（E° < 0, ΔG° > 0, K < 1）'"
          description="觀察切換 ×0.5 或 ×2 時：E° 完全不變（內含性質），但 ΔG° 隨係數線性縮放，K 則變成原本的對應次方（外延性質）。"
        />
      </div>
    </div>
  </section>
</template>
