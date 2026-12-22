<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  CONCENTRATION_PRESETS,
  calculateAllConcentrations,
  calculateThermalMolarityShift,
  type ConcentrationPreset
} from '~/utils/ch13Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activePresetId = ref<string>('hcl-36')
const soluteMassG = ref<number>(36.0)
const solventMassG = ref<number>(64.0)
const soluteMolarMass = ref<number>(36.46)
const solventMolarMass = ref<number>(18.015)
const solutionDensityGPerMl = ref<number>(1.18)
const flaskTempC = ref<number>(20)

const activePreset = computed<ConcentrationPreset | undefined>(() =>
  CONCENTRATION_PRESETS.find((p) => p.id === activePresetId.value)
)

function applyPreset(preset: ConcentrationPreset) {
  activePresetId.value = preset.id
  soluteMassG.value = preset.input.soluteMassG
  solventMassG.value = preset.input.solventMassG
  soluteMolarMass.value = preset.input.soluteMolarMass
  solventMolarMass.value = preset.input.solventMolarMass
  solutionDensityGPerMl.value = preset.input.solutionDensityGPerMl
  emit('complete')
}

function resetDefaults() {
  applyPreset(CONCENTRATION_PRESETS[1]!)
  flaskTempC.value = 20
}

const conc = computed(() =>
  calculateAllConcentrations({
    soluteMassG: soluteMassG.value,
    solventMassG: solventMassG.value,
    soluteMolarMass: soluteMolarMass.value,
    solventMolarMass: solventMolarMass.value,
    solutionDensityGPerMl: solutionDensityGPerMl.value
  })
)

const thermalShift = computed(() =>
  calculateThermalMolarityShift(conc.value.molarity, conc.value.molality, flaskTempC.value)
)
</script>

<template>
  <section
    id="sec-concentration-converter"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          定量工具 · 五大濃度單位換算
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          溶液濃度表示法、密度互換與溫度效應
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

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 為什麼化學家需要五種濃度單位？
      </div>
      飲用水質報告寫著「砷上限 <strong>10 ppb</strong>（0.010 ppm）」；化學藥品瓶標示「<strong>36% HCl</strong>」；滴定實驗用體積莫耳濃度（<strong>M</strong> = mol/L 溶液）；但當實驗涉及升溫或降溫（如沸點上升、凝固點下降），液體會熱脹冷縮使 <em>M</em> 改變，因此必須改用與溫度無關的重量莫耳濃度（<strong>m</strong> = mol/kg 溶劑）。只要掌握<strong>溶液密度 d</strong>，這五種單位就能自由互換！
    </div>

    <div class="mt-4 space-y-4">
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="p in CONCENTRATION_PRESETS"
          :key="p.id"
          size="xs"
          :variant="activePresetId === p.id ? 'solid' : 'soft'"
          :color="activePresetId === p.id ? 'primary' : 'neutral'"
          @click="applyPreset(p)"
        >
          {{ p.labelZh }}
        </UButton>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <!-- Sliders -->
        <div class="lg:col-span-5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3 min-w-0">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-700 dark:text-stone-300 mb-1">
              <span>溶質質量（{{ activePreset?.soluteName ?? '溶質' }}）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-400">{{ soluteMassG.toFixed(1) }} g</span>
            </div>
            <input
              v-model.number="soluteMassG"
              type="range"
              min="1"
              max="100"
              step="0.5"
              class="chem-slider"
              @input="emit('complete')"
            >
          </div>

          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-700 dark:text-stone-300 mb-1">
              <span>溶劑質量（{{ activePreset?.solventName ?? '溶劑' }}）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-400">{{ solventMassG.toFixed(1) }} g</span>
            </div>
            <input
              v-model.number="solventMassG"
              type="range"
              min="20"
              max="300"
              step="1"
              class="chem-slider"
              @input="emit('complete')"
            >
          </div>

          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-700 dark:text-stone-300 mb-1">
              <span>溶液密度 d（換算 M 與 m 的關鍵橋樑）</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-400">{{ solutionDensityGPerMl.toFixed(3) }} g/mL</span>
            </div>
            <input
              v-model.number="solutionDensityGPerMl"
              type="range"
              min="0.70"
              max="1.50"
              step="0.01"
              class="chem-slider-amber"
              @input="emit('complete')"
            >
          </div>

          <div class="grid grid-cols-2 gap-2 pt-1 text-xs text-slate-600 dark:text-stone-400">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2">
              溶液總重：<strong class="font-mono text-slate-900 dark:text-stone-100">{{ conc.totalMassG.toFixed(1) }} g</strong>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2">
              溶液體積：<strong class="font-mono text-slate-900 dark:text-stone-100">{{ (conc.solutionVolumeL * 1000).toFixed(1) }} mL</strong>
            </div>
          </div>

          <p v-if="activePreset" class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
            {{ activePreset.noteZh }}
          </p>
        </div>

        <!-- Five Concentration Outputs + Thermal Comparison -->
        <div class="lg:col-span-7 space-y-4 min-w-0">
          <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-800/60 p-3">
              <div class="text-xs text-slate-500 dark:text-stone-400">重量百分率 Mass %</div>
              <div class="font-mono text-lg font-bold text-slate-900 dark:text-stone-100 mt-0.5">
                {{ conc.massPercent.toFixed(2) }}%
              </div>
              <div class="text-xs text-slate-500 dark:text-stone-400 mt-0.5">(溶質 g / 溶液總 g) × 100</div>
            </div>

            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-800/60 p-3">
              <div class="text-xs text-slate-500 dark:text-stone-400">百萬分率 ppm</div>
              <div class="font-mono text-lg font-bold text-slate-900 dark:text-stone-100 mt-0.5">
                {{ conc.ppm >= 10000 ? conc.ppm.toExponential(2) : conc.ppm.toFixed(1) }}
              </div>
              <div class="text-xs text-slate-500 dark:text-stone-400 mt-0.5">稀水溶液 ≈ mg / L</div>
            </div>

            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-800/60 p-3">
              <div class="text-xs text-slate-500 dark:text-stone-400">溶質莫耳分率 X<sub>solute</sub></div>
              <div class="font-mono text-lg font-bold text-teal-700 dark:text-teal-400 mt-0.5">
                {{ conc.moleFractionSolute.toFixed(3) }}
              </div>
              <div class="text-xs text-slate-500 dark:text-stone-400 mt-0.5">X<sub>solvent</sub> = {{ conc.moleFractionSolvent.toFixed(3) }}</div>
            </div>

            <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/40 dark:bg-teal-950/30 p-3">
              <div class="text-xs text-teal-800 dark:text-teal-300 font-semibold">體積莫耳濃度 M</div>
              <div class="font-mono text-lg font-bold text-teal-700 dark:text-teal-300 mt-0.5">
                {{ conc.molarity.toFixed(2) }} M
              </div>
              <div class="text-xs text-slate-500 dark:text-stone-400 mt-0.5">mol 溶質 / L 溶液</div>
            </div>

            <div class="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/40 dark:bg-amber-950/30 p-3 sm:col-span-2">
              <div class="text-xs text-amber-800 dark:text-amber-300 font-semibold">重量莫耳濃度 m（Molality）</div>
              <div class="font-mono text-lg font-bold text-amber-700 dark:text-amber-300 mt-0.5">
                {{ conc.molality.toFixed(2) }} m
              </div>
              <div class="text-xs text-slate-500 dark:text-stone-400 mt-0.5">
                mol 溶質 / kg 溶劑（{{ conc.soluteMoles.toFixed(3) }} mol ÷ {{ (solventMassG / 1000).toFixed(3) }} kg）
              </div>
            </div>
          </div>

          <!-- Thermal expansion: M changes vs m stays constant -->
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4 space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-700 dark:text-stone-300">
              <span>加熱實驗：溫度變化如何影響 M 與 m？</span>
              <span class="font-mono text-rose-600 dark:text-rose-400">目前溫度：{{ flaskTempC }} °C</span>
            </div>
            <input
              v-model.number="flaskTempC"
              type="range"
              min="5"
              max="85"
              step="5"
              class="chem-slider-amber"
              @input="emit('complete')"
            >
            <div class="grid grid-cols-2 gap-3 text-xs">
              <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
                <div class="text-slate-500 dark:text-stone-400">體積莫耳濃度 M({{ flaskTempC }} °C)</div>
                <div class="font-mono font-bold text-sm text-rose-600 dark:text-rose-400 mt-0.5">
                  {{ thermalShift.molarityAtT.toFixed(3) }} M
                </div>
                <div class="text-slate-500 dark:text-stone-400">體積倍率 ×{{ thermalShift.volumeFactor.toFixed(4) }}（隨熱膨脹改變）</div>
              </div>
              <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
                <div class="text-slate-500 dark:text-stone-400">重量莫耳濃度 m({{ flaskTempC }} °C)</div>
                <div class="font-mono font-bold text-sm text-emerald-700 dark:text-emerald-400 mt-0.5">
                  {{ thermalShift.molalityAtT.toFixed(3) }} m
                </div>
                <div class="text-slate-500 dark:text-stone-400">質量不隨溫度改變，數值完全不變！</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
