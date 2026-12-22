<script setup lang="ts">
import {
  ELECTROLYSIS_PRESETS,
  calculateFaradayElectrolysis
} from '~/utils/ch20Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedPresetId = ref(ELECTROLYSIS_PRESETS[0]!.id)
const currentA = ref(10.0)
const timeMinutes = ref(60)
const efficiencyPct = ref(100)
const interacted = ref(false)

const preset = computed(
  () => ELECTROLYSIS_PRESETS.find((p) => p.id === selectedPresetId.value) ?? ELECTROLYSIS_PRESETS[0]!
)

const result = computed(() =>
  calculateFaradayElectrolysis({
    currentA: currentA.value,
    timeSeconds: timeMinutes.value * 60,
    electronsPerMol: preset.value.electronsPerMol,
    molarMassGPerMol: preset.value.molarMassGPerMol,
    efficiency: efficiencyPct.value / 100,
    appliedVoltageV: preset.value.minVoltageV
  })
)

const plateThicknessPx = computed(() => {
  return Math.min(18, Math.max(2, Math.round(Math.log10(1 + result.value.massGrams) * 9)))
})

function selectPreset(id: string) {
  selectedPresetId.value = id
  const found = ELECTROLYSIS_PRESETS.find((p) => p.id === id)
  if (found) {
    currentA.value = found.defaultCurrentA
    timeMinutes.value = found.defaultTimeMinutes
  }
  markInteracted()
}

function markInteracted() {
  if (!interacted.value) {
    interacted.value = true
    emit('complete')
  }
}

function resetDefaults() {
  selectedPresetId.value = ELECTROLYSIS_PRESETS[0]!.id
  currentA.value = 10.0
  timeMinutes.value = 60
  efficiencyPct.value = 100
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <!-- Header -->
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="success" variant="subtle" size="xs">20-9 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">Electrolysis &amp; Faraday's Law</span>
        </div>
        <h2 class="mt-1 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
          電解槽、電鍍與法拉第定量模擬器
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
    <div class="rounded-xl border-l-4 border-emerald-500 bg-emerald-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-emerald-950/30 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
        背景故事 · 曾經比黃金還貴的鋁，如何靠「電解」走入尋常百姓家？
      </div>
      鋁是地殼第三豐富的元素，但在 19 世紀卻因難以還原而比黃金昂貴；直到<strong>霍爾–埃魯法（Hall–Héroult）</strong>將氧化鋁溶入熔融冰晶石通電電解，才讓鋁成為日常金屬。<strong>電解（Electrolysis）</strong>是把電源當成「電子幫浦」，強制驅動非自發氧化還原反應；只要把電子當成「試劑」，就能透過 <strong>Q = I × t</strong> 精準算出電鍍或冶煉析出的金屬克數！
    </div>

    <!-- Preset Buttons -->
    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="item in ELECTROLYSIS_PRESETS"
        :key="item.id"
        size="xs"
        :color="selectedPresetId === item.id ? 'success' : 'neutral'"
        :variant="selectedPresetId === item.id ? 'solid' : 'outline'"
        @click="selectPreset(item.id)"
      >
        {{ item.nameZh }}
      </UButton>
    </div>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <!-- Left: Sliders & Electrolysis Cell SVG -->
      <div class="min-w-0 space-y-4 lg:col-span-6">
        <div class="rounded-xl border border-stone-200 bg-stone-50/60 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-3">
          <div>
            <div class="mb-1 flex items-center justify-between text-xs font-semibold">
              <span class="text-slate-700 dark:text-stone-300">外加電流 I（Amperes）</span>
              <span class="font-mono font-bold text-emerald-700 dark:text-emerald-300">{{ currentA.toFixed(1) }} A</span>
            </div>
            <input
              v-model.number="currentA"
              type="range"
              min="0.5"
              max="50"
              step="0.5"
              class="chem-slider-emerald"
              @input="markInteracted"
            >
          </div>

          <div>
            <div class="mb-1 flex items-center justify-between text-xs font-semibold">
              <span class="text-slate-700 dark:text-stone-300">通電時間 t（Minutes）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">
                {{ timeMinutes }} min（{{ (timeMinutes * 60).toLocaleString() }} s）
              </span>
            </div>
            <input
              v-model.number="timeMinutes"
              type="range"
              min="5"
              max="240"
              step="5"
              class="chem-slider"
              @input="markInteracted"
            >
          </div>

          <div>
            <div class="mb-1 flex items-center justify-between text-xs font-semibold">
              <span class="text-slate-700 dark:text-stone-300">電流效率（Current Efficiency）</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-300">{{ efficiencyPct }}%</span>
            </div>
            <input
              v-model.number="efficiencyPct"
              type="range"
              min="40"
              max="100"
              step="5"
              class="chem-slider-amber"
              @input="markInteracted"
            >
          </div>
        </div>

        <!-- Electrolytic Cell SVG -->
        <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-3 dark:border-stone-800 dark:bg-stone-800/40">
          <svg viewBox="0 0 380 215" class="h-auto w-full max-w-full select-none" role="img" aria-label="電解槽與陰極金屬析出示意圖">
            <!-- External Power Source -->
            <polyline points="102,94 102,34 152,34" fill="none" stroke="#d97706" stroke-width="2.5" />
            <polyline points="228,34 278,34 278,94" fill="none" stroke="#0d9488" stroke-width="2.5" />
            <rect x="152" y="16" width="76" height="36" rx="8" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="2" />
            <text x="190" y="32" text-anchor="middle" font-size="10" font-weight="700" fill="var(--chem-svg-text)">直流電源</text>
            <text x="190" y="45" text-anchor="middle" font-size="10" font-weight="700" fill="var(--chem-svg-amber-text)">+ {{ preset.minVoltageV }} V −</text>

            <!-- Electron arrows -->
            <text x="128" y="26" text-anchor="middle" font-size="10" font-weight="700" fill="var(--chem-svg-amber-text)">e⁻ →</text>
            <text x="252" y="26" text-anchor="middle" font-size="10" font-weight="700" fill="var(--chem-svg-teal-text)">e⁻ →</text>

            <!-- Bath -->
            <rect x="48" y="106" width="284" height="88" rx="10" fill="#10b981" fill-opacity="0.16" stroke="var(--chem-svg-axis)" stroke-width="2" />

            <!-- Anode (+) -->
            <rect x="90" y="88" width="24" height="86" rx="4" fill="#64748b" stroke="#334155" stroke-width="1.5" />
            <text x="102" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">陽極 (+) 氧化</text>

            <!-- Cathode (-) with dynamic plated layer -->
            <rect
              :x="266 - plateThicknessPx / 2"
              y="88"
              :width="24 + plateThicknessPx"
              height="86"
              rx="5"
              fill="#0d9488"
              fill-opacity="0.35"
            />
            <rect x="266" y="88" width="24" height="86" rx="4" fill="#94a3b8" stroke="#475569" stroke-width="1.5" />
            <text x="278" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">陰極 (−) 還原</text>
            <text x="278" y="186" text-anchor="middle" font-size="11" font-weight="800" fill="var(--chem-svg-emerald-text)">
              析出 {{ result.massGrams.toFixed(2) }} g {{ preset.productSymbol }}
            </text>
          </svg>
        </div>
      </div>

      <!-- Right: Faraday Stoichiometry Roadmap -->
      <div class="min-w-0 space-y-3 lg:col-span-6">
        <div class="rounded-xl border border-stone-200 bg-stone-50/60 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-2.5">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-100">
            法拉第定量四步驟計算鏈（F = 96,485 C/mol）
          </div>

          <div class="space-y-2 text-xs">
            <div class="flex items-center justify-between rounded-lg bg-white p-2.5 dark:bg-stone-900">
              <span class="text-slate-600 dark:text-stone-400">1. 總電量 Q = I × t</span>
              <span class="font-mono font-bold text-slate-900 dark:text-stone-100">
                {{ result.chargeC.toExponential(2) }} C
              </span>
            </div>
            <div class="flex items-center justify-between rounded-lg bg-white p-2.5 dark:bg-stone-900">
              <span class="text-slate-600 dark:text-stone-400">2. 有效電子數 n(e⁻) = (Q/F) × 效率</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">
                {{ result.effectiveMolesElectrons.toFixed(3) }} mol e⁻
              </span>
            </div>
            <div class="flex items-center justify-between rounded-lg bg-white p-2.5 dark:bg-stone-900">
              <span class="text-slate-600 dark:text-stone-400">
                3. 產物莫耳數（÷ {{ preset.electronsPerMol }} e⁻）
              </span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-300">
                {{ result.molesProduct.toFixed(3) }} mol {{ preset.productSymbol }}
              </span>
            </div>
            <div class="flex items-center justify-between rounded-lg border border-emerald-300 bg-emerald-50/70 p-3 dark:border-emerald-800 dark:bg-emerald-950/35">
              <span class="font-bold text-emerald-900 dark:text-emerald-200">
                4. 析出 {{ preset.productNameZh }} 質量
              </span>
              <span class="font-mono text-lg font-extrabold text-emerald-700 dark:text-emerald-300">
                {{ result.massGrams.toFixed(2) }} g
              </span>
            </div>
          </div>

          <div class="flex items-center justify-between pt-1 text-xs text-slate-500 dark:text-stone-400">
            <span>估算耗電量（於 {{ preset.minVoltageV }} V 下）</span>
            <span class="font-mono font-semibold text-slate-700 dark:text-stone-200">
              {{ result.energyKwh.toFixed(4) }} kWh
            </span>
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 bg-white p-3.5 text-xs space-y-1.5 dark:border-stone-800 dark:bg-stone-900">
          <div class="font-mono"><strong class="text-teal-700 dark:text-teal-300">陰極（−）：</strong>{{ preset.cathodeEq }}</div>
          <div class="font-mono"><strong class="text-amber-700 dark:text-amber-300">陽極（+）：</strong>{{ preset.anodeEq }}</div>
        </div>

        <UAlert
          color="success"
          variant="soft"
          icon="i-lucide-cpu"
          title="電解重點與工業實務"
          :description="preset.noteZh"
        />
      </div>
    </div>
  </section>
</template>
