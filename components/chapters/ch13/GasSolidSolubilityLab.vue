<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  GAS_HENRY_CONSTANTS,
  SOLID_SOLUBILITY_CURVES,
  GAS_TEMP_SOLUBILITY_CURVES,
  calculateHenrySolubility,
  calculateDivingGasProfile,
  interpolateCurve
} from '~/utils/ch13Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeTab = ref<string>('henry')

// Tab 1: Henry's Law & Diving
const selectedGasId = ref<string>('CO2')
const pressureKpa = ref<number>(410) // Default: 0.41 MPa carbonated drink
const divingDepthM = ref<number>(30)
const divingMix = ref<'air' | 'heliox'>('air')

const selectedGas = computed(
  () => GAS_HENRY_CONSTANTS.find((g) => g.id === selectedGasId.value) ?? GAS_HENRY_CONSTANTS[5]!
)

const henrySolubilityM = computed(() =>
  calculateHenrySolubility(selectedGas.value.k25C, pressureKpa.value)
)

const divingProfile = computed(() =>
  calculateDivingGasProfile(divingDepthM.value, divingMix.value)
)

// Tab 2: Solid Solubility vs Temperature
const solidTempC = ref<number>(40)
const selectedSolidId = ref<string>('KNO3')

const selectedSolidCurve = computed(
  () => SOLID_SOLUBILITY_CURVES.find((c) => c.id === selectedSolidId.value) ?? SOLID_SOLUBILITY_CURVES[2]!
)
const selectedSolidSolAtT = computed(() => interpolateCurve(selectedSolidCurve.value.points, solidTempC.value))

// Tab 3: Gas Solubility vs Temperature
const gasTempC = ref<number>(20)

const tabItems = [
  { label: '壓力與亨利定律', value: 'henry', icon: 'i-lucide-gauge' },
  { label: '固體溶解度–溫度曲線', value: 'solid-temp', icon: 'i-lucide-trending-up' },
  { label: '氣體溶解度–溫度曲線', value: 'gas-temp', icon: 'i-lucide-trending-down' }
]

// SVG Chart Helpers for Solid Solubility (x: 0..100 °C -> 48..390, y: 0..100 g -> 212..24)
function solidX(t: number): number {
  return 48 + (t / 100) * 342
}
function solidY(s: number): number {
  return 212 - (s / 100) * 188
}
function solidPath(points: Array<{ tempC: number; solubility: number }>): string {
  return points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${solidX(p.tempC).toFixed(1)} ${solidY(p.solubility).toFixed(1)}`).join(' ')
}

// SVG Chart Helpers for Gas Temp Solubility (x: 0..50 °C -> 48..390, y: 0..2.6 mM -> 212..24)
function gasX(t: number): number {
  return 48 + (t / 50) * 342
}
function gasY(s: number): number {
  return 212 - (s / 2.6) * 188
}
function gasPath(points: Array<{ tempC: number; solubility: number }>): string {
  return points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${gasX(p.tempC).toFixed(1)} ${gasY(p.solubility).toFixed(1)}`).join(' ')
}

function resetDefaults() {
  selectedGasId.value = 'CO2'
  pressureKpa.value = 410
  divingDepthM.value = 30
  divingMix.value = 'air'
  solidTempC.value = 40
  selectedSolidId.value = 'KNO3'
  gasTempC.value = 20
}
</script>

<template>
  <section
    id="sec-gas-solid-solubility"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          定量規律 · 壓力與溫度效應
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          壓力（亨利定律）與溫度對溶解度的影響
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

    <div class="mt-3 rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 汽水開瓶噴氣、白霧冰塊與深海潛水夫病
      </div>
      打開高壓封裝的冰汽水，瓶內 CO<sub>2</sub> 分壓驟降，溶解度立刻下跌而狂冒氣泡；把冷水放室溫回溫，杯壁也會冒出細小空氣泡。而在水深 30 公尺的海底，水壓高達 4 倍大氣壓，壓縮空氣中的氮氣會大量溶入潛水員血液中——若急促上浮，血液就像剛開瓶的汽水一樣冒出氮氣泡，引發致命的<strong>減壓病（潛水夫病）</strong>！
    </div>

    <div class="mt-4">
      <UTabs
        v-model="activeTab"
        :items="tabItems"
        color="primary"
        @update:model-value="emit('complete')"
      />
    </div>

    <!-- Tab 1: Henry's Law + Diving -->
    <div v-if="activeTab === 'henry'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-6 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
            亨利定律計算器：S<sub>g</sub> = k · P<sub>g</sub>（25 °C 水溶液）
          </div>
          <div class="flex flex-wrap gap-1.5">
            <UButton
              v-for="g in GAS_HENRY_CONSTANTS"
              :key="g.id"
              size="xs"
              :variant="selectedGasId === g.id ? 'solid' : 'soft'"
              :color="selectedGasId === g.id ? 'primary' : 'neutral'"
              @click="selectedGasId = g.id; emit('complete')"
            >
              {{ g.formula }}（{{ g.nameZh }}）
            </UButton>
          </div>
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-700 dark:text-stone-300 mb-1">
              <span>液面上方氣體分壓 P<sub>g</sub></span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-400">
                {{ pressureKpa }} kPa（{{ (pressureKpa / 101.3).toFixed(2) }} atm）
              </span>
            </div>
            <input
              v-model.number="pressureKpa"
              type="range"
              min="20"
              max="600"
              step="10"
              class="chem-slider"
              @input="emit('complete')"
            >
          </div>
          <div class="grid grid-cols-2 gap-3 pt-1">
            <div class="rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-2.5">
              <div class="text-xs text-slate-500 dark:text-stone-400">亨利常數 k（25 °C）</div>
              <div class="font-mono font-bold text-sm text-slate-900 dark:text-stone-100 mt-0.5">
                {{ selectedGas.k25C.toExponential(2) }} M/kPa
              </div>
            </div>
            <div class="rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-2.5">
              <div class="text-xs text-slate-500 dark:text-stone-400">氣體溶解度 S<sub>g</sub></div>
              <div class="font-mono font-bold text-sm text-teal-700 dark:text-teal-400 mt-0.5">
                {{ henrySolubilityM >= 0.01 ? `${henrySolubilityM.toFixed(3)} M` : `${(henrySolubilityM * 1000).toFixed(2)} mM` }}
              </div>
            </div>
          </div>
          <p class="text-xs text-slate-500 dark:text-stone-400">
            莫耳質量：<strong>{{ selectedGas.molarMass }} g/mol</strong>。對非極性氣體（He &lt; N<sub>2</sub> &lt; O<sub>2</sub> &lt; Ar &lt; Kr），莫耳質量越大、色散力越強，水中溶解度越高；而 CO<sub>2</sub> 因可與水反應生成微量碳酸，溶解度特別高。
          </p>
        </div>
      </div>

      <!-- Deep-Sea Diving Heliox vs Air -->
      <div class="lg:col-span-6 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
              深海潛水血液溶氣與氦氧混合氣（Heliox）對照
            </div>
            <div class="flex gap-1.5">
              <UButton
                size="xs"
                :variant="divingMix === 'air' ? 'solid' : 'soft'"
                :color="divingMix === 'air' ? 'warning' : 'neutral'"
                @click="divingMix = 'air'; emit('complete')"
              >
                一般壓縮空氣（78% N₂）
              </UButton>
              <UButton
                size="xs"
                :variant="divingMix === 'heliox' ? 'solid' : 'soft'"
                :color="divingMix === 'heliox' ? 'primary' : 'neutral'"
                @click="divingMix = 'heliox'; emit('complete')"
              >
                深海氦氧（95% He / 5% O₂）
              </UButton>
            </div>
          </div>

          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-700 dark:text-stone-300 mb-1">
              <span>潛水深度</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-400">
                {{ divingDepthM }} m（總壓 {{ divingProfile.totalPressureKpa }} kPa）
              </span>
            </div>
            <input
              v-model.number="divingDepthM"
              type="range"
              min="0"
              max="45"
              step="5"
              class="chem-slider-amber"
              @input="emit('complete')"
            >
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-2.5">
              <div class="text-xs text-slate-500 dark:text-stone-400">氧氣分壓 P(O<sub>2</sub>)</div>
              <div
                class="font-mono font-bold text-sm mt-0.5"
                :class="divingProfile.pO2Kpa > 50 ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-700 dark:text-emerald-400'"
              >
                {{ divingProfile.pO2Kpa }} kPa
              </div>
              <div class="text-xs text-slate-500 dark:text-stone-400">海平面正常值 ≈ 21 kPa</div>
            </div>
            <div class="rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-2.5">
              <div class="text-xs text-slate-500 dark:text-stone-400">
                {{ divingProfile.inertGasLabel }} 血液溶解度
              </div>
              <div class="font-mono font-bold text-sm text-teal-700 dark:text-teal-400 mt-0.5">
                {{ divingProfile.dissolvedInertMm }} mM
              </div>
              <div class="text-xs text-slate-500 dark:text-stone-400">
                較海平面多溶 +{{ divingProfile.excessInertMm }} mM
              </div>
            </div>
          </div>

          <UAlert
            :color="divingMix === 'heliox' ? 'success' : 'warning'"
            variant="soft"
            icon="i-lucide-waves"
            :title="divingMix === 'heliox' ? '為何深海改用氦氣取代氮氣？' : '深潛使用壓縮空氣的雙重風險'"
            :description="
              divingMix === 'heliox'
                ? '氦氣（He）莫耳質量小、色散力極弱，在體液中的溶解度遠低於氮氣；且 5% O₂ 在 30 m（405 kPa）下剛好提供約 20.3 kPa 的正常氧分壓，避免氧中毒與 CO₂ 滯留。'
                : '深度越深、分壓越高，大量氮氣溶入血液；若快速上浮會形成血管氣泡（減壓病）。同時過高氧分壓會抑制呼吸衝動，導致二氧化碳累積中毒。'
            "
          />
        </div>
      </div>
    </div>

    <!-- Tab 2: Solid Solubility vs Temperature -->
    <div v-else-if="activeTab === 'solid-temp'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-700 dark:text-stone-300 mb-1">
              <span>檢視溫度 T</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-400">{{ solidTempC }} °C</span>
            </div>
            <input
              v-model.number="solidTempC"
              type="range"
              min="0"
              max="100"
              step="5"
              class="chem-slider"
              @input="emit('complete')"
            >
          </div>
          <div>
            <div class="text-xs font-semibold text-slate-600 dark:text-stone-400 mb-1.5">
              點選要高亮比較的離子固體：
            </div>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                v-for="curve in SOLID_SOLUBILITY_CURVES"
                :key="curve.id"
                size="xs"
                :variant="selectedSolidId === curve.id ? 'solid' : 'soft'"
                :color="selectedSolidId === curve.id ? 'primary' : 'neutral'"
                @click="selectedSolidId = curve.id; emit('complete')"
              >
                {{ curve.formula }}
              </UButton>
            </div>
          </div>
          <div class="rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">
              {{ selectedSolidCurve.nameZh }}（{{ selectedSolidCurve.formula }}）於 {{ solidTempC }} °C 溶解度
            </div>
            <div class="font-mono text-lg font-bold text-teal-700 dark:text-teal-400 mt-0.5">
              {{ selectedSolidSolAtT }} g / 100 g H<sub>2</sub>O
            </div>
            <div class="text-xs text-slate-600 dark:text-stone-400 mt-1">
              {{
                selectedSolidCurve.trend === 'decrease'
                  ? '少數例外！硫酸鈰(III) 隨溫度升高溶解度反而下降。'
                  : selectedSolidCurve.trend === 'flat'
                    ? '食鹽 NaCl 溶解度幾乎不受溫度影響（0 °C 為 35.7 g，100 °C 為 39.8 g）。'
                    : '多數離子固體隨溫度升高溶解度明顯上升，加熱能幫助拆開晶格。'
              }}
            </div>
          </div>
        </div>
      </div>

      <div class="lg:col-span-7 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 420 250" class="w-full h-auto max-w-full select-none" role="img" aria-label="離子固體水中溶解度對溫度曲線圖">
            <!-- Grid lines -->
            <g v-for="v in [0, 20, 40, 60, 80, 100]" :key="'sy-' + v">
              <line x1="48" :y1="solidY(v)" x2="390" :y2="solidY(v)" stroke="var(--chem-svg-grid)" stroke-width="1" />
              <text x="42" :y="solidY(v) + 4" text-anchor="end" font-size="10" fill="var(--chem-svg-muted)">{{ v }}</text>
            </g>
            <g v-for="t in [0, 20, 40, 60, 80, 100]" :key="'sx-' + t">
              <line :x1="solidX(t)" y1="24" :x2="solidX(t)" y2="212" stroke="var(--chem-svg-grid)" stroke-width="1" />
              <text :x="solidX(t)" y="226" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">{{ t }}</text>
            </g>

            <!-- Axes -->
            <line x1="48" y1="212" x2="390" y2="212" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line x1="48" y1="24" x2="48" y2="212" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <text x="219" y="244" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">
              溫度 Temperature (°C)
            </text>
            <text x="14" y="118" transform="rotate(-90 14 118)" text-anchor="middle" font-size="10" font-weight="600" fill="var(--chem-svg-text)">
              溶解度 (g / 100 g H₂O)
            </text>

            <!-- Vertical temperature guide -->
            <line
              :x1="solidX(solidTempC)"
              y1="24"
              :x2="solidX(solidTempC)"
              y2="212"
              stroke="var(--chem-svg-axis)"
              stroke-width="1.2"
              stroke-dasharray="4 3"
            />

            <!-- Curves -->
            <path
              v-for="curve in SOLID_SOLUBILITY_CURVES"
              :key="curve.id"
              :d="solidPath(curve.points)"
              fill="none"
              :stroke="curve.color"
              :stroke-width="curve.id === selectedSolidId ? 3.2 : 1.6"
              :opacity="curve.id === selectedSolidId ? 1 : 0.45"
            />

            <!-- Highlight point -->
            <circle
              :cx="solidX(Math.min(solidTempC, selectedSolidCurve.points[selectedSolidCurve.points.length - 1]!.tempC))"
              :cy="solidY(selectedSolidSolAtT)"
              r="5.5"
              :fill="selectedSolidCurve.color"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="2"
            />
            <text
              :x="Math.min(340, solidX(Math.min(solidTempC, selectedSolidCurve.points[selectedSolidCurve.points.length - 1]!.tempC)) + 8)"
              :y="Math.max(36, solidY(selectedSolidSolAtT) - 8)"
              font-size="11"
              font-weight="700"
              :fill="selectedSolidCurve.color"
            >
              {{ selectedSolidCurve.formula }} ({{ selectedSolidSolAtT }} g)
            </text>
          </svg>
        </div>
      </div>
    </div>

    <!-- Tab 3: Gas Solubility vs Temperature -->
    <div v-else class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-700 dark:text-stone-300 mb-1">
              <span>水溫 T（總壓 101.3 kPa）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-400">{{ gasTempC }} °C</span>
            </div>
            <input
              v-model.number="gasTempC"
              type="range"
              min="0"
              max="50"
              step="5"
              class="chem-slider"
              @input="emit('complete')"
            >
          </div>
          <div class="space-y-1.5">
            <div
              v-for="curve in GAS_TEMP_SOLUBILITY_CURVES"
              :key="curve.id"
              class="flex items-center justify-between rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 px-3 py-1.5 text-xs"
            >
              <span class="flex items-center gap-2 font-medium text-slate-800 dark:text-stone-200">
                <span class="h-2.5 w-2.5 rounded-full" :style="{ backgroundColor: curve.color }" />
                {{ curve.formula }}（{{ curve.nameZh }}）
              </span>
              <span class="font-mono font-bold text-slate-900 dark:text-stone-100">
                {{ interpolateCurve(curve.points, gasTempC).toFixed(2) }} mM
              </span>
            </div>
          </div>
          <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
            <strong>為何氣體受熱溶解度必下降？</strong>升高溫度會賦予水中氣體分子更多動能，使其更容易掙脫水分子的微弱吸引力逸散到氣相。這也是發電廠溫排水導致河川溶氧（O<sub>2</sub>）下降、威脅魚類生存的原因。
          </p>
        </div>
      </div>

      <div class="lg:col-span-7 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 420 250" class="w-full h-auto max-w-full select-none" role="img" aria-label="氣體水中溶解度對溫度曲線圖">
            <g v-for="v in [0, 0.5, 1.0, 1.5, 2.0, 2.5]" :key="'gy-' + v">
              <line x1="48" :y1="gasY(v)" x2="390" :y2="gasY(v)" stroke="var(--chem-svg-grid)" stroke-width="1" />
              <text x="42" :y="gasY(v) + 4" text-anchor="end" font-size="10" fill="var(--chem-svg-muted)">{{ v.toFixed(1) }}</text>
            </g>
            <g v-for="t in [0, 10, 20, 30, 40, 50]" :key="'gx-' + t">
              <line :x1="gasX(t)" y1="24" :x2="gasX(t)" y2="212" stroke="var(--chem-svg-grid)" stroke-width="1" />
              <text :x="gasX(t)" y="226" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">{{ t }}</text>
            </g>

            <line x1="48" y1="212" x2="390" y2="212" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line x1="48" y1="24" x2="48" y2="212" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <text x="219" y="244" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">
              溫度 Temperature (°C)
            </text>
            <text x="14" y="118" transform="rotate(-90 14 118)" text-anchor="middle" font-size="10" font-weight="600" fill="var(--chem-svg-text)">
              溶解度 (mM, 101.3 kPa)
            </text>

            <line :x1="gasX(gasTempC)" y1="24" :x2="gasX(gasTempC)" y2="212" stroke="var(--chem-svg-axis)" stroke-width="1.2" stroke-dasharray="4 3" />

            <g v-for="curve in GAS_TEMP_SOLUBILITY_CURVES" :key="curve.id">
              <path :d="gasPath(curve.points)" fill="none" :stroke="curve.color" stroke-width="2.4" />
              <circle
                :cx="gasX(gasTempC)"
                :cy="gasY(interpolateCurve(curve.points, gasTempC))"
                r="4.2"
                :fill="curve.color"
                stroke="var(--chem-svg-point-stroke)"
                stroke-width="1.5"
              />
              <text
                x="394"
                :y="gasY(curve.points[curve.points.length - 1]!.solubility) + 4"
                font-size="10"
                font-weight="700"
                :fill="curve.color"
              >
                {{ curve.formula }}
              </text>
            </g>
          </svg>
        </div>
      </div>
    </div>
  </section>
</template>
