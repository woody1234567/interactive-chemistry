<script setup lang="ts">
import {
  PHASE_CHANGE_PRESETS,
  calcIsothermalGasExpansionEntropy,
  calcPhaseChangeEntropyFromMass,
  calcSurroundingsEntropy,
  calcUniverseEntropy,
  celsiusToKelvin,
  formatSigned
} from '~/utils/ch19Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const hasCompleted = ref(false)
function markDone() {
  if (!hasCompleted.value) {
    hasCompleted.value = true
    emit('complete')
  }
}

// Tab 1: Phase change ΔS calculator
const selectedPresetId = ref(PHASE_CHANGE_PRESETS[0]!.id)
const sampleMassG = ref(PHASE_CHANGE_PRESETS[0]!.defaultMassG)

const activePreset = computed(
  () => PHASE_CHANGE_PRESETS.find((p) => p.id === selectedPresetId.value) ?? PHASE_CHANGE_PRESETS[0]!
)

function selectPreset(id: string) {
  selectedPresetId.value = id
  const found = PHASE_CHANGE_PRESETS.find((p) => p.id === id)
  if (found) {
    sampleMassG.value = found.defaultMassG
  }
  markDone()
}

const phaseResult = computed(() => {
  const tempK = celsiusToKelvin(activePreset.value.tempC)
  const calc = calcPhaseChangeEntropyFromMass(
    sampleMassG.value,
    activePreset.value.molarMass,
    activePreset.value.deltaH_kJPerMol,
    tempK
  )
  return { ...calc, tempK }
})

// Part 2: Second Law Universe Entropy Balance (1 mol Ice melting at 273 K vs Surroundings Temp)
const palmTempC = ref(37)
const iceSysEntropy = 22.01 // J/K for 1 mol ice at 273 K
const palmSurrEntropy = computed(() => {
  const surrK = celsiusToKelvin(palmTempC.value)
  return calcSurroundingsEntropy(6.01, surrK)
})
const palmUniverse = computed(() => calcUniverseEntropy(iceSysEntropy, palmSurrEntropy.value, 0.15))

// Part 3: Isothermal Ideal Gas Expansion ΔS = nR ln(V2 / V1)
const gasMoles = ref(0.0446)
const gasVolumeRatio = ref(2.0) // V2 / V1
const gasExpansionDeltaS = computed(() => calcIsothermalGasExpansionEntropy(gasMoles.value, 1, gasVolumeRatio.value))

// Bar widths for SVG balance
const sysBarW = computed(() => Math.min(110, (Math.abs(iceSysEntropy) / 30) * 110))
const surrBarW = computed(() => Math.min(110, (Math.abs(palmSurrEntropy.value) / 30) * 110))

function resetLab() {
  selectedPresetId.value = PHASE_CHANGE_PRESETS[0]!.id
  sampleMassG.value = PHASE_CHANGE_PRESETS[0]!.defaultMassG
  palmTempC.value = 37
  gasMoles.value = 0.0446
  gasVolumeRatio.value = 2.0
}
</script>

<template>
  <section
    id="sec-entropy-second-law"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <span class="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
          核心定律 · 熵與宇宙的總方向
        </span>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          熵（Entropy）與熱力學第二定律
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

    <div class="rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 冰箱如何「製造寒冷」？冰塊在手心融化時什麼增加了？
      </div>
      現代冰箱利用壓縮機耗電，把低溫冷藏室的熱量搬運到較熱的廚房空氣中——這個逆向熱流是非自發的，必須靠電力驅動。相反地，把 1 莫耳冰塊放在 37°C 的手心上，冰塊會自發融化。熱力學第一定律說總能量守恆，但為什麼方向不能反過來？關鍵在於<strong>熵（Entropy, S）</strong>——衡量能量分散程度與微觀混亂度的狀態函數。<strong>熱力學第二定律</strong>指出：任何自發（不可逆）過程都會使<strong>宇宙的總熵增加</strong>（ΔS<sub>univ</sub> = ΔS<sub>sys</sub> + ΔS<sub>surr</sub> &gt; 0）。
    </div>

    <!-- Part 1: Second Law Universe Entropy Interactive Balance -->
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
            互動實驗 · 1 mol 冰塊融化的宇宙總熵天平（ΔS<sub>univ</sub> = ΔS<sub>sys</sub> + ΔS<sub>surr</sub>）
          </h3>
          <p class="text-xs text-slate-600 dark:text-stone-400 mt-0.5">
            冰塊於 0°C（273 K）熔化吸熱 +6.01 kJ，系統熵變固定為 +22.0 J/K；調整環境（手心）溫度，觀察宇宙總熵變！
          </p>
        </div>
        <UBadge
          :color="palmUniverse.classification === 'spontaneous' ? 'success' : palmUniverse.classification === 'equilibrium' ? 'primary' : 'error'"
          variant="soft"
          size="sm"
        >
          {{ palmUniverse.classification === 'spontaneous' ? 'ΔS_univ > 0（自發熔化）' : palmUniverse.classification === 'equilibrium' ? 'ΔS_univ ≈ 0（可逆平衡）' : 'ΔS_univ < 0（不可自發熔化）' }}
        </UBadge>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div class="lg:col-span-5 min-w-0 space-y-3">
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="text-slate-600 dark:text-stone-400">環境（接觸熱源）溫度</span>
              <span class="font-mono font-bold text-slate-900 dark:text-stone-100">{{ palmTempC }} °C ({{ celsiusToKelvin(palmTempC).toFixed(1) }} K)</span>
            </div>
            <input
              v-model.number="palmTempC"
              type="range"
              min="-20"
              max="60"
              step="1"
              class="chem-slider-amber"
              @input="markDone"
            >
            <div class="flex flex-wrap gap-1.5 pt-1">
              <UButton size="xs" variant="outline" color="neutral" @click="palmTempC = -10; markDone()">冷凍庫 (−10°C)</UButton>
              <UButton size="xs" variant="outline" color="neutral" @click="palmTempC = 0; markDone()">可逆臨界 (0°C)</UButton>
              <UButton size="xs" variant="outline" color="primary" @click="palmTempC = 37; markDone()">手心體溫 (37°C)</UButton>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">ΔS<sub>sys</sub></div>
              <div class="font-mono text-xs sm:text-sm font-bold text-teal-600 dark:text-teal-400">+22.0</div>
              <div class="text-[10px] text-slate-400">J/K</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">ΔS<sub>surr</sub></div>
              <div class="font-mono text-xs sm:text-sm font-bold text-rose-600 dark:text-rose-400">{{ formatSigned(palmSurrEntropy, 1) }}</div>
              <div class="text-[10px] text-slate-400">J/K</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">ΔS<sub>univ</sub></div>
              <div
                class="font-mono text-xs sm:text-sm font-bold"
                :class="palmUniverse.deltaS_univ > 0.15 ? 'text-emerald-600 dark:text-emerald-400' : palmUniverse.deltaS_univ < -0.15 ? 'text-rose-600 dark:text-rose-400' : 'text-amber-600 dark:text-amber-400'"
              >
                {{ formatSigned(palmUniverse.deltaS_univ, 1) }}
              </div>
              <div class="text-[10px] text-slate-400">J/K</div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3">
          <svg viewBox="0 0 360 155" class="w-full h-auto max-w-full select-none" role="img" aria-label="系統熵變與環境熵變的宇宙總熵比較圖">
            <!-- Center zero axis -->
            <line x1="180" y1="18" x2="180" y2="132" stroke="var(--chem-svg-axis)" stroke-width="1.5" stroke-dasharray="4 3" />
            <text x="180" y="13" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">0 J/K</text>

            <!-- ΔS_sys bar (positive, right) -->
            <text x="14" y="46" font-size="11" fill="var(--chem-svg-text)" font-weight="600">系統 ΔS_sys</text>
            <rect x="180" y="32" :width="sysBarW" height="22" rx="4" fill="#0d9488" />
            <text :x="186 + sysBarW" y="47" font-size="11" fill="var(--chem-svg-teal-text)" font-weight="700">+22.0</text>

            <!-- ΔS_surr bar (negative, left) -->
            <text x="14" y="84" font-size="11" fill="var(--chem-svg-text)" font-weight="600">環境 ΔS_surr</text>
            <rect :x="180 - surrBarW" y="70" :width="surrBarW" height="22" rx="4" fill="#e11d48" opacity="0.85" />
            <text :x="174 - surrBarW" y="85" text-anchor="end" font-size="11" fill="var(--chem-svg-rose-text)" font-weight="700">
              {{ formatSigned(palmSurrEntropy, 1) }}
            </text>

            <!-- Net ΔS_univ bar -->
            <text x="14" y="122" font-size="11" fill="var(--chem-svg-text)" font-weight="700">宇宙 ΔS_univ</text>
            <rect
              v-if="palmUniverse.deltaS_univ >= 0"
              x="180"
              y="108"
              :width="Math.max(4, Math.min(110, (Math.abs(palmUniverse.deltaS_univ) / 10) * 110))"
              height="22"
              rx="4"
              fill="#059669"
            />
            <rect
              v-else
              :x="180 - Math.max(4, Math.min(110, (Math.abs(palmUniverse.deltaS_univ) / 10) * 110))"
              y="108"
              :width="Math.max(4, Math.min(110, (Math.abs(palmUniverse.deltaS_univ) / 10) * 110))"
              height="22"
              rx="4"
              fill="#e11d48"
            />
            <text
              :x="palmUniverse.deltaS_univ >= 0 ? 186 + Math.max(4, Math.min(110, (Math.abs(palmUniverse.deltaS_univ) / 10) * 110)) : 174 - Math.max(4, Math.min(110, (Math.abs(palmUniverse.deltaS_univ) / 10) * 110))"
              y="123"
              :text-anchor="palmUniverse.deltaS_univ >= 0 ? 'start' : 'end'"
              font-size="11"
              :fill="palmUniverse.deltaS_univ >= 0 ? 'var(--chem-svg-emerald-text)' : 'var(--chem-svg-rose-text)'"
              font-weight="700"
            >
              {{ formatSigned(palmUniverse.deltaS_univ, 1) }} J/K
            </text>

            <text x="180" y="148" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
              相同熱量流入較冷處（273 K）帶來的熵增，大於從較熱處（310 K）失去的熵減
            </text>
          </svg>
        </div>
      </div>
    </div>

    <!-- Part 2: Phase Change ΔS & Isothermal Expansion -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <!-- Phase Change Calculator -->
      <div class="min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/30 p-4 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
            相變熵計算器（ΔS = q<sub>rev</sub> / T）
          </h3>
          <UBadge color="primary" variant="subtle" size="xs">等溫相變</UBadge>
        </div>
        <div class="flex flex-wrap gap-1.5">
          <UButton
            v-for="preset in PHASE_CHANGE_PRESETS"
            :key="preset.id"
            size="xs"
            :variant="selectedPresetId === preset.id ? 'solid' : 'outline'"
            color="primary"
            @click="selectPreset(preset.id)"
          >
            {{ preset.label }}
          </UButton>
        </div>
        <div class="space-y-1.5">
          <div class="flex items-center justify-between text-xs">
            <span class="text-slate-600 dark:text-stone-400">樣品質量（g）</span>
            <span class="font-mono font-semibold text-slate-900 dark:text-stone-100">{{ sampleMassG.toFixed(1) }} g ({{ phaseResult.moles.toFixed(3) }} mol)</span>
          </div>
          <input
            v-model.number="sampleMassG"
            type="range"
            min="5"
            max="450"
            step="1"
            class="chem-slider"
            @input="markDone"
          >
        </div>
        <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 text-xs space-y-1">
          <div class="font-mono font-semibold text-slate-800 dark:text-stone-200">
            {{ activePreset.equation }}（T = {{ activePreset.tempC }} °C = {{ phaseResult.tempK.toFixed(1) }} K）
          </div>
          <div class="text-slate-600 dark:text-stone-400">
            莫耳相變焓 ΔH = {{ formatSigned(activePreset.deltaH_kJPerMol, 2) }} kJ/mol → q<sub>rev</sub> = {{ formatSigned(phaseResult.qJ, 0) }} J
          </div>
          <div class="text-sm font-mono font-bold pt-1" :class="phaseResult.deltaS_JPerK >= 0 ? 'text-teal-600 dark:text-teal-400' : 'text-rose-600 dark:text-rose-400'">
            ΔS<sub>sys</sub> = {{ formatSigned(phaseResult.deltaS_JPerK, 2) }} J/K
          </div>
        </div>
      </div>

      <!-- Isothermal Gas Expansion -->
      <div class="min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/30 p-4 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
            理想氣體等溫膨脹／壓縮（ΔS = nR ln(V<sub>2</sub>/V<sub>1</sub>)）
          </h3>
          <UBadge color="secondary" variant="subtle" size="xs">ΔE = 0</UBadge>
        </div>
        <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
          理想氣體在定溫下體積改變時內能不變（q<sub>rev</sub> = −w<sub>rev</sub> = nRT ln(V<sub>2</sub>/V<sub>1</sub>)），因此熵變只取決於莫耳數與體積比（與溫度無關）。
        </p>
        <div class="space-y-2.5">
          <div class="space-y-1">
            <div class="flex justify-between text-xs">
              <span class="text-slate-600 dark:text-stone-400">氣體莫耳數 n</span>
              <span class="font-mono font-semibold text-slate-900 dark:text-stone-100">{{ gasMoles.toFixed(4) }} mol</span>
            </div>
            <input v-model.number="gasMoles" type="range" min="0.01" max="1.0" step="0.005" class="chem-slider" @input="markDone">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs">
              <span class="text-slate-600 dark:text-stone-400">體積比 V<sub>2</sub> / V<sub>1</sub></span>
              <span class="font-mono font-semibold text-slate-900 dark:text-stone-100">{{ gasVolumeRatio.toFixed(2) }}×</span>
            </div>
            <input v-model.number="gasVolumeRatio" type="range" min="0.25" max="5.0" step="0.05" class="chem-slider-amber" @input="markDone">
          </div>
        </div>
        <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs text-slate-600 dark:text-stone-400">
            {{ gasVolumeRatio > 1 ? '膨脹（分子空間變大）' : gasVolumeRatio < 1 ? '壓縮（分子空間受限）' : '體積不變' }}
          </span>
          <span class="font-mono text-sm font-bold" :class="gasExpansionDeltaS >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'">
            ΔS<sub>sys</sub> = {{ formatSigned(gasExpansionDeltaS, 2) }} J/K
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
