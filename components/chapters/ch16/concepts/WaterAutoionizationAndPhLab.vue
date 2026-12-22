<script setup lang="ts">
import {
  ACID_BASE_INDICATORS,
  COMMON_PH_SUBSTANCES,
  KW_BY_TEMPERATURE,
  calcNeutralWaterState,
  calcPhSystemFromPh,
  formatCh16Sci,
  getIndicatorAppearance
} from '~/utils/ch16Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedTempId = ref('t25')
const currentPh = ref(7.0)
const activeTab = ref('scale')
const hasInteracted = ref(false)

function markInteracted() {
  if (!hasInteracted.value) {
    hasInteracted.value = true
    emit('complete')
  }
}

const tabs = [
  { label: 'pH / pOH 與溫度 Kw 模擬', value: 'scale', icon: 'i-lucide-thermometer' },
  { label: '酸鹼指示劑變色偵探台', value: 'indicators', icon: 'i-lucide-flask-conical' }
]

const tempPreset = computed(() => KW_BY_TEMPERATURE.find(t => t.id === selectedTempId.value) ?? KW_BY_TEMPERATURE[1]!)
const neutralState = computed(() => calcNeutralWaterState(tempPreset.value.kw))
const phState = computed(() => calcPhSystemFromPh(currentPh.value, tempPreset.value.kw))

const indicatorReadings = computed(() =>
  ACID_BASE_INDICATORS.map(ind => ({
    ...ind,
    appearance: getIndicatorAppearance(ind, currentPh.value)
  }))
)

const hBarHeight = computed(() => {
  // log10([H+]) ranges from 0 (pH 0) to -14 (pH 14)
  const logH = Math.log10(Math.max(phState.value.hConc, 1e-14))
  return Math.max(8, Math.min(140, ((logH + 14) / 14) * 140))
})

const ohBarHeight = computed(() => {
  const logOH = Math.log10(Math.max(phState.value.ohConc, 1e-14))
  return Math.max(8, Math.min(140, ((logOH + 14) / 14) * 140))
})

function selectSubstance(pH: number) {
  selectedTempId.value = 't25'
  currentPh.value = pH
  markInteracted()
}

function resetDefaults() {
  selectedTempId.value = 't25'
  currentPh.value = 7.0
  activeTab.value = 'scale'
}
</script>

<template>
  <section
    id="sec-water-ph"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="flex flex-wrap items-center gap-2 mb-1">
          <UBadge color="primary" variant="subtle" size="sm">定量實驗 · 對數尺度</UBadge>
          <UBadge color="secondary" variant="soft" size="sm">Kw = [H⁺][OH⁻]</UBadge>
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          水的自解離、pH／pOH 尺度與酸鹼指示劑
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 100 °C 的沸騰純水 pH 只有 6.13，難道水變酸了嗎？
      </div>
      純水分子之間會極微量地彼此交換質子（2 H₂O ⇌ H₃O⁺ + OH⁻），這個「自解離（Autoionization）」過程是吸熱反應。當溫度升高，水的離子積常數 <strong>Kw</strong> 變大，使得純水中 [H⁺] 與 [OH⁻] 同步上升——100 °C 純水的 pH 降至 6.13，但因為 [H⁺] 依然等於 [OH⁻]，它<strong>依然是絕對中性</strong>！此外，由於水溶液中的 [H⁺] 跨越 14 個數量級，化學家改用負對數 <strong>pH = −log[H⁺]</strong> 壓縮尺度：pH 每降 1 單位，[H⁺] 就暴增 10 倍，這也是為何人體動脈血必須嚴格維持在 pH 7.35–7.45。
    </div>

    <div class="mt-4">
      <UTabs v-model="activeTab" :items="tabs" @update:model-value="markInteracted">
        <template #content="{ item }">
          <!-- Tab 1: Kw(T) & pH Scale -->
          <div v-if="item.value === 'scale'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
            <div class="lg:col-span-6 space-y-4 min-w-0">
              <!-- Temperature selector -->
              <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-2.5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="text-xs font-semibold text-slate-700 dark:text-stone-300">選擇水溫（觀察 Kw 與中性 pH 變化）</span>
                  <UBadge color="secondary" variant="subtle" size="sm">
                    Kw = {{ formatCh16Sci(tempPreset.kw, 2) }}
                  </UBadge>
                </div>
                <div class="flex flex-wrap gap-1.5">
                  <UButton
                    v-for="t in KW_BY_TEMPERATURE"
                    :key="t.id"
                    size="xs"
                    :color="selectedTempId === t.id ? 'secondary' : 'neutral'"
                    :variant="selectedTempId === t.id ? 'solid' : 'outline'"
                    @click="selectedTempId = t.id; currentPh = Number(calcNeutralWaterState(t.kw).neutralPh.toFixed(2)); markInteracted()"
                  >
                    {{ t.tempC }} °C
                  </UButton>
                </div>
                <p class="text-xs text-slate-600 dark:text-stone-400">
                  {{ tempPreset.noteZh }}（pKw = {{ neutralState.pKw.toFixed(2) }}，中性點 pH = {{ neutralState.neutralPh.toFixed(2) }}）
                </p>
              </div>

              <!-- pH slider -->
              <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <label class="text-xs sm:text-sm font-semibold text-slate-700 dark:text-stone-300">
                    調整溶液 pH 值
                  </label>
                  <div class="flex items-center gap-2">
                    <span class="font-mono text-base font-bold text-teal-700 dark:text-teal-300">
                      pH = {{ currentPh.toFixed(2) }}
                    </span>
                    <UBadge
                      :color="phState.classification === 'acidic' ? 'error' : phState.classification === 'basic' ? 'primary' : 'success'"
                      variant="solid"
                      size="sm"
                    >
                      {{ phState.classification === 'acidic' ? '酸性 ([H⁺] > [OH⁻])' : phState.classification === 'basic' ? '鹼性 ([OH⁻] > [H⁺])' : '中性 ([H⁺] = [OH⁻])' }}
                    </UBadge>
                  </div>
                </div>
                <input
                  v-model.number="currentPh"
                  type="range"
                  min="0"
                  max="14"
                  step="0.05"
                  class="chem-slider"
                  @input="markInteracted"
                />

                <!-- Daily substances presets -->
                <div class="pt-1">
                  <div class="text-xs text-slate-500 dark:text-stone-400 mb-1.5">快速點選日常物質（25 °C）：</div>
                  <div class="flex flex-wrap gap-1.5">
                    <UButton
                      v-for="sub in COMMON_PH_SUBSTANCES"
                      :key="sub.id"
                      size="xs"
                      variant="soft"
                      color="neutral"
                      @click="selectSubstance(sub.pH)"
                    >
                      {{ sub.nameZh }} ({{ sub.pH }})
                    </UButton>
                  </div>
                </div>
              </div>

              <!-- KPI Pair -->
              <div class="grid grid-cols-2 gap-3">
                <div class="rounded-xl border border-rose-200 dark:border-rose-800/70 bg-rose-50/40 dark:bg-rose-950/30 p-3">
                  <div class="text-xs text-rose-700 dark:text-rose-300 font-semibold">[H⁺] 莫耳濃度</div>
                  <div class="font-mono text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100 mt-0.5">
                    {{ formatCh16Sci(phState.hConc, 2) }} M
                  </div>
                  <div class="text-xs text-slate-500 dark:text-stone-400 mt-0.5">pH = {{ phState.pH.toFixed(2) }}</div>
                </div>
                <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/40 dark:bg-teal-950/30 p-3">
                  <div class="text-xs text-teal-700 dark:text-teal-300 font-semibold">[OH⁻] 莫耳濃度</div>
                  <div class="font-mono text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100 mt-0.5">
                    {{ formatCh16Sci(phState.ohConc, 2) }} M
                  </div>
                  <div class="text-xs text-slate-500 dark:text-stone-400 mt-0.5">pOH = {{ phState.pOH.toFixed(2) }}</div>
                </div>
              </div>
            </div>

            <!-- SVG Log Concentration Seesaw -->
            <div class="lg:col-span-6 min-w-0">
              <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
                <div class="text-xs font-semibold text-slate-600 dark:text-stone-400 mb-2">
                  對數濃度互補圖（pH + pOH = {{ phState.pKw.toFixed(2) }}）
                </div>
                <svg viewBox="0 0 380 245" class="w-full h-auto max-w-full select-none" role="img" aria-label="H+ 與 OH- 對數濃度對照柱狀圖">
                  <!-- Grid lines -->
                  <line x1="55" y1="30" x2="350" y2="30" stroke="var(--chem-svg-grid)" stroke-dasharray="3 3" />
                  <line x1="55" y1="100" x2="350" y2="100" stroke="var(--chem-svg-emerald-text)" stroke-dasharray="4 3" stroke-width="1.5" />
                  <line x1="55" y1="170" x2="350" y2="170" stroke="var(--chem-svg-axis)" stroke-width="1.5" />

                  <!-- Y-axis labels -->
                  <text x="48" y="34" font-size="11" fill="var(--chem-svg-muted)" text-anchor="end">10⁰ M</text>
                  <text x="48" y="104" font-size="11" fill="var(--chem-svg-emerald-text)" font-weight="700" text-anchor="end">10⁻⁷ M</text>
                  <text x="48" y="174" font-size="11" fill="var(--chem-svg-muted)" text-anchor="end">10⁻¹⁴ M</text>

                  <!-- [H+] Bar -->
                  <rect
                    x="105"
                    :y="170 - hBarHeight"
                    width="68"
                    :height="hBarHeight"
                    rx="6"
                    fill="#f43f5e"
                    opacity="0.88"
                  />
                  <text x="139" y="192" font-size="12" font-weight="700" fill="var(--chem-svg-rose-text)" text-anchor="middle">[H⁺]</text>
                  <text x="139" :y="Math.max(22, 162 - hBarHeight)" font-size="11" font-weight="700" fill="var(--chem-svg-text)" text-anchor="middle">
                    pH {{ phState.pH.toFixed(1) }}
                  </text>

                  <!-- [OH-] Bar -->
                  <rect
                    x="225"
                    :y="170 - ohBarHeight"
                    width="68"
                    :height="ohBarHeight"
                    rx="6"
                    fill="#0d9488"
                    opacity="0.88"
                  />
                  <text x="259" y="192" font-size="12" font-weight="700" fill="var(--chem-svg-teal-text)" text-anchor="middle">[OH⁻]</text>
                  <text x="259" :y="Math.max(22, 162 - ohBarHeight)" font-size="11" font-weight="700" fill="var(--chem-svg-text)" text-anchor="middle">
                    pOH {{ phState.pOH.toFixed(1) }}
                  </text>

                  <!-- pH rainbow bar at bottom -->
                  <defs>
                    <linearGradient id="ch16PhSpectrum" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stop-color="#dc2626" />
                      <stop offset="25%" stop-color="#f59e0b" />
                      <stop offset="50%" stop-color="#10b981" />
                      <stop offset="75%" stop-color="#0284c7" />
                      <stop offset="100%" stop-color="#4f46e5" />
                    </linearGradient>
                  </defs>
                  <rect x="55" y="210" width="295" height="12" rx="6" fill="url(#ch16PhSpectrum)" />
                  <!-- Neutral marker -->
                  <line
                    :x1="55 + (neutralState.neutralPh / 14) * 295"
                    y1="204"
                    :x2="55 + (neutralState.neutralPh / 14) * 295"
                    y2="228"
                    stroke="var(--chem-svg-axis)"
                    stroke-width="2"
                  />
                  <!-- Current pH pointer -->
                  <circle
                    :cx="55 + (currentPh / 14) * 295"
                    cy="216"
                    r="7"
                    fill="var(--chem-svg-surface)"
                    stroke="var(--chem-svg-axis)"
                    stroke-width="2.5"
                  />
                  <text x="55" y="240" font-size="11" fill="var(--chem-svg-muted)">0 (強酸)</text>
                  <text x="202" y="240" font-size="11" fill="var(--chem-svg-muted)" text-anchor="middle">中性 {{ neutralState.neutralPh.toFixed(2) }}</text>
                  <text x="350" y="240" font-size="11" fill="var(--chem-svg-muted)" text-anchor="end">14 (強鹼)</text>
                </svg>
                <p class="mt-2 text-xs text-slate-600 dark:text-stone-400">
                  <strong>有效數字提醒</strong>：對數值只有「小數點後的位數」算有效數字，例如 [H⁺] = 1.0 × 10⁻⁷ M（2 位有效數字）對應 pH = 7.00（小數點後 2 位）。
                </p>
              </div>
            </div>
          </div>

          <!-- Tab 2: Indicator Detective -->
          <div v-else class="mt-4 space-y-4">
            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-2">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-xs sm:text-sm font-semibold text-slate-700 dark:text-stone-300">
                  拖曳待測液 pH 值，同時觀察 6 種常見酸鹼指示劑的試管顏色：
                </span>
                <UBadge color="primary" variant="solid" size="sm">pH = {{ currentPh.toFixed(1) }}</UBadge>
              </div>
              <input
                v-model.number="currentPh"
                type="range"
                min="0"
                max="14"
                step="0.1"
                class="chem-slider"
                @input="markInteracted"
              />
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <div
                v-for="ind in indicatorReadings"
                :key="ind.id"
                class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 flex items-center gap-3"
              >
                <svg viewBox="0 0 44 76" class="w-11 h-19 shrink-0 select-none" role="img" :aria-label="`${ind.nameZh} 顏色`">
                  <rect x="10" y="8" width="24" height="58" rx="12" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="2" />
                  <path
                    d="M 12 34 L 32 34 L 32 54 A 10 10 0 0 1 12 54 Z"
                    :fill="ind.appearance.colorHex"
                  />
                  <line x1="7" y1="8" x2="37" y2="8" stroke="var(--chem-svg-axis)" stroke-width="2.5" stroke-linecap="round" />
                </svg>
                <div class="min-w-0">
                  <div class="text-sm font-bold text-slate-900 dark:text-stone-100">
                    {{ ind.nameZh }}
                  </div>
                  <div class="text-xs text-slate-500 dark:text-stone-400">
                    變色範圍：pH {{ ind.lowPh }}–{{ ind.highPh }}
                  </div>
                  <div class="mt-1 text-xs font-semibold text-teal-700 dark:text-teal-300">
                    呈現：{{ ind.appearance.colorZh }}
                  </div>
                </div>
              </div>
            </div>

            <UAlert
              color="info"
              variant="soft"
              icon="i-lucide-lightbulb"
              title="實驗室小技巧：為何常需要搭配多種指示劑？"
              description="單一指示劑的靈敏變色區間約只有 2 個 pH 單位。例如若某未知液滴入酚酞呈無色（pH ≤ 8.2）且滴入溴瑞香草酚藍呈黃色（pH ≤ 6.0），即可鎖定溶液偏酸，再補滴甲基紅或甲基橙就能把 pH 範圍越縮越精準！"
            />
          </div>
        </template>
      </UTabs>
    </div>
  </section>
</template>
