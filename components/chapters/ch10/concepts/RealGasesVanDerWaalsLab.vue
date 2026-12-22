<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  gasCelsiusToKelvin,
  compressibilityCurvePoints,
  VAN_DER_WAALS_GASES,
  vanDerWaalsPressure
} from '~/utils/ch10Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const selectedGasId = ref('cl2')
const nMol = ref(10.0)
const vL = ref(22.41)
const tempC = ref(0)
const zPlotTempK = ref(300)

const selectedGas = computed(
  () => VAN_DER_WAALS_GASES.find((g) => g.id === selectedGasId.value) ?? VAN_DER_WAALS_GASES[0]!
)

const minSafeVolume = computed(() => Math.max(1, Math.ceil(nMol.value * selectedGas.value.b * 2.2 * 10) / 10))
const safeVL = computed(() => Math.max(minSafeVolume.value, vL.value))

const vdwResult = computed(() =>
  vanDerWaalsPressure({
    nMol: nMol.value,
    vL: safeVL.value,
    tK: gasCelsiusToKelvin(tempC.value),
    a: selectedGas.value.a,
    b: selectedGas.value.b
  })
)

// Z vs P curves for H2, N2, CH4, CO2 at zPlotTempK
const plotGasIds = ['h2', 'n2', 'ch4', 'co2']
const zCurves = computed(() => {
  return plotGasIds.map((id) => {
    const gas = VAN_DER_WAALS_GASES.find((g) => g.id === id)!
    const pts = compressibilityCurvePoints({
      a: gas.a,
      b: gas.b,
      tK: zPlotTempK.value,
      pMaxMpa: 100
    })
    const path = pts
      .map((pt, idx) => {
        const x = 44 + (pt.pMpa / 100) * 316
        const y = 196 - (pt.z / 2.2) * 166
        return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`
      })
      .join(' ')
    return { ...gas, path }
  })
})

function applyPreset(kind: 'cl2_text' | 'high_p_n2' | 'low_p_ideal') {
  if (kind === 'cl2_text') {
    selectedGasId.value = 'cl2'
    nMol.value = 10.0
    vL.value = 22.41
    tempC.value = 0
  } else if (kind === 'high_p_n2') {
    selectedGasId.value = 'n2'
    nMol.value = 15.0
    vL.value = 2.0
    tempC.value = 280
  } else {
    selectedGasId.value = 'he'
    nMol.value = 1.0
    vL.value = 22.41
    tempC.value = 25
  }
  emit('complete')
}

function resetDefaults() {
  applyPreset('cl2_text')
  zPlotTempK.value = 300
}
</script>

<template>
  <section
    id="sec-real-gases"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 非理想偏差與修正模型
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          真實氣體與凡得瓦方程式
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        @click="resetDefaults"
      >
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-rose-400 bg-rose-50/50 dark:bg-rose-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300 mb-1">
        背景故事 · 跨國高壓天然氣管線為什麼不能用 PV = nRT？
      </div>
      跨國地下天然氣幹線為了提高輸送效率，會將甲烷壓縮至 3.5–10 MPa（約 35–100 倍大氣壓）。在高壓或低溫下，理想氣體的兩大簡化假設同時失效：真實分子其實<strong>佔有自身體積（b）</strong>，且彼此間存在<strong>分子間吸引力（a）</strong>。荷蘭物理學家凡得瓦（Johannes van der Waals）提出修正方程式：(P + n²a/V²)(V − nb) = nRT，精準描述真實氣體的行為。
    </div>

    <!-- Part 1: Compressibility Factor Z vs P SVG -->
    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-7 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span class="text-xs font-bold text-slate-800 dark:text-stone-200">
              壓縮因子 Z = PV/(nRT) 隨壓力變化曲線（溫度 T = {{ zPlotTempK }} K）
            </span>
          </div>
          <svg viewBox="0 0 380 230" class="w-full h-auto max-w-full select-none" role="img" aria-label="真實氣體壓縮因子Z對壓力P曲線圖">
            <!-- Axes -->
            <line x1="44" y1="22" x2="44" y2="196" stroke="var(--chem-svg-axis)" stroke-width="1.8" />
            <line x1="44" y1="196" x2="365" y2="196" stroke="var(--chem-svg-axis)" stroke-width="1.8" />

            <!-- Ideal gas Z = 1 reference line -->
            <line
              x1="44"
              :y1="196 - (1 / 2.2) * 166"
              x2="365"
              :y2="196 - (1 / 2.2) * 166"
              stroke="var(--chem-svg-muted-slate)"
              stroke-width="1.6"
              stroke-dasharray="5 4"
            />
            <text x="360" :y="196 - (1 / 2.2) * 166 - 5" text-anchor="end" font-size="10.5" font-weight="600" fill="var(--chem-svg-muted)">
              理想氣體 (Z = 1)
            </text>

            <!-- Y ticks -->
            <g v-for="zVal in [0, 0.5, 1.0, 1.5, 2.0]" :key="zVal">
              <line x1="39" :y1="196 - (zVal / 2.2) * 166" x2="44" :y2="196 - (zVal / 2.2) * 166" stroke="var(--chem-svg-axis)" />
              <text x="35" :y="196 - (zVal / 2.2) * 166 + 4" text-anchor="end" font-size="10.5" fill="var(--chem-svg-muted)">
                {{ zVal.toFixed(1) }}
              </text>
            </g>

            <!-- X ticks -->
            <g v-for="pVal in [0, 20, 40, 60, 80, 100]" :key="pVal">
              <line :x1="44 + (pVal / 100) * 316" y1="196" :x2="44 + (pVal / 100) * 316" y2="201" stroke="var(--chem-svg-axis)" />
              <text :x="44 + (pVal / 100) * 316" y="213" text-anchor="middle" font-size="10.5" fill="var(--chem-svg-muted)">
                {{ pVal }}
              </text>
            </g>

            <!-- Real gas curves -->
            <path
              v-for="curve in zCurves"
              :key="curve.id"
              :d="curve.path"
              fill="none"
              :stroke="curve.color"
              stroke-width="2.4"
            />

            <text x="204" y="226" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)">
              壓力 P (MPa)
            </text>
            <text x="14" y="110" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)" transform="rotate(-90 14 110)">
              Z = PV / nRT
            </text>
          </svg>

          <!-- Legend + Temperature slider -->
          <div class="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div class="flex flex-wrap gap-3">
              <span v-for="c in zCurves" :key="c.id" class="inline-flex items-center gap-1.5 font-mono font-semibold" :style="{ color: c.color }">
                <span class="inline-block w-3 h-1 rounded-full" :style="{ backgroundColor: c.color }" />
                {{ c.formula }}
              </span>
            </div>
          </div>
          <div class="mt-3 pt-2 border-t border-stone-200 dark:border-stone-700">
            <div class="flex justify-between text-xs">
              <span class="text-slate-600 dark:text-stone-400">觀察溫度對偏離程度的影響（高溫更接近理想氣體）</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-300">{{ zPlotTempK }} K</span>
            </div>
            <input v-model.number="zPlotTempK" type="range" min="250" max="1000" step="25" class="chem-slider-amber mt-1" @input="emit('complete')">
          </div>
        </div>
      </div>

      <!-- Part 2: Van der Waals Calculator & Breakdown -->
      <div class="lg:col-span-5 min-w-0 flex flex-col gap-3">
        <div class="flex flex-wrap gap-1.5">
          <UButton size="xs" variant="soft" color="primary" @click="applyPreset('cl2_text')">
            Cl₂ (吸引力主導)
          </UButton>
          <UButton size="xs" variant="soft" color="secondary" @click="applyPreset('high_p_n2')">
            高壓 N₂ (體積主導)
          </UButton>
          <UButton size="xs" variant="soft" color="neutral" @click="applyPreset('low_p_ideal')">
            低壓 He (近乎理想)
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-3.5 space-y-3">
          <div>
            <div class="text-xs text-slate-600 dark:text-stone-400 mb-1.5">選擇真實氣體（含凡得瓦常數 a, b）：</div>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                v-for="g in VAN_DER_WAALS_GASES"
                :key="g.id"
                size="xs"
                :color="selectedGasId === g.id ? 'primary' : 'neutral'"
                :variant="selectedGasId === g.id ? 'solid' : 'soft'"
                @click="selectedGasId = g.id; emit('complete')"
              >
                {{ g.formula }}
              </UButton>
            </div>
            <div class="mt-2 text-xs font-mono text-slate-600 dark:text-stone-400">
              {{ selectedGas.nameZh }}：a = {{ selectedGas.a }} L²·kPa/mol² · b = {{ selectedGas.b }} L/mol
            </div>
          </div>

          <div class="space-y-2 text-xs">
            <div>
              <div class="flex justify-between">
                <span>莫耳數 n</span>
                <span class="font-mono font-bold">{{ nMol.toFixed(1) }} mol</span>
              </div>
              <input v-model.number="nMol" type="range" min="1" max="20" step="0.5" class="chem-slider mt-1" @input="emit('complete')">
            </div>
            <div>
              <div class="flex justify-between">
                <span>容器體積 V</span>
                <span class="font-mono font-bold">{{ safeVL.toFixed(2) }} L</span>
              </div>
              <input v-model.number="vL" type="range" :min="minSafeVolume" max="40" step="0.2" class="chem-slider-emerald mt-1" @input="emit('complete')">
            </div>
            <div>
              <div class="flex justify-between">
                <span>溫度 T</span>
                <span class="font-mono font-bold">{{ tempC }} °C ({{ gasCelsiusToKelvin(tempC).toFixed(1) }} K)</span>
              </div>
              <input v-model.number="tempC" type="range" min="-50" max="400" step="10" class="chem-slider-amber mt-1" @input="emit('complete')">
            </div>
          </div>
        </div>

        <!-- Pressure comparison & correction breakdown -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3.5 space-y-2">
          <div class="grid grid-cols-2 gap-2.5">
            <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 p-2.5">
              <div class="text-xs text-slate-500 dark:text-stone-400">理想氣體預測 P<sub>ideal</sub></div>
              <div class="mt-0.5 font-mono text-base font-bold text-slate-900 dark:text-stone-100">
                {{ vdwResult.pIdealKpa.toFixed(1) }} kPa
              </div>
            </div>
            <div class="rounded-lg bg-teal-50/60 dark:bg-teal-950/35 border border-teal-200 dark:border-teal-800/70 p-2.5">
              <div class="text-xs text-teal-800 dark:text-teal-300">凡得瓦修正 P<sub>real</sub></div>
              <div class="mt-0.5 font-mono text-base font-bold text-teal-900 dark:text-teal-200">
                {{ vdwResult.pRealKpa.toFixed(1) }} kPa
              </div>
            </div>
          </div>

          <div class="text-xs space-y-1 pt-1 text-slate-600 dark:text-stone-300 font-mono">
            <div>體積排除增壓項 nRT/(V − nb) = <span class="font-bold text-amber-700 dark:text-amber-300">+{{ vdwResult.pVolumeCorrectedKpa.toFixed(1) }} kPa</span></div>
            <div>分子引力減壓項 −n²a/V² = <span class="font-bold text-rose-700 dark:text-rose-300">-{{ vdwResult.pAttractionDropKpa.toFixed(1) }} kPa</span></div>
            <div class="pt-1 border-t border-stone-200 dark:border-stone-800 font-sans">
              偏差：<strong>{{ vdwResult.deviationPercent >= 0 ? '+' : '' }}{{ vdwResult.deviationPercent.toFixed(1) }}%</strong>（
              <span v-if="vdwResult.dominantFactor === 'attraction'" class="text-rose-700 dark:text-rose-300 font-semibold">分子間吸引力主導，壓力低於理想值</span>
              <span v-else-if="vdwResult.dominantFactor === 'volume'" class="text-amber-700 dark:text-amber-300 font-semibold">分子自身體積主導，壓力高於理想值</span>
              <span v-else class="text-emerald-700 dark:text-emerald-300 font-semibold">非常接近理想氣體行為</span>
              ）
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
