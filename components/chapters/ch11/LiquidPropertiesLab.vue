<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  CAPILLARY_SCENARIOS,
  HYDROCARBON_VISCOSITIES,
  IONIC_LIQUIDS_BMIM,
  calculateCapillaryRiseMm,
  calculateOctaneViscosity,
  type CapillaryScenario
} from '~/utils/ch11Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('viscosity')
const tabItems = [
  { label: '黏度與碳鏈／溫度', value: 'viscosity' },
  { label: '表面張力微觀受力', value: 'surface' },
  { label: '毛細現象與彎月面', value: 'capillary' }
]

// Viscosity state
const selectedCarbons = ref(8)
const octaneTempC = ref(20)
const selectedHydrocarbon = computed(
  () => HYDROCARBON_VISCOSITIES.find((h) => h.carbons === selectedCarbons.value) ?? HYDROCARBON_VISCOSITIES[2]!
)
const octaneEta = computed(() => calculateOctaneViscosity(octaneTempC.value))

// Surface tension focus
const surfaceFocus = ref<'interior' | 'surface'>('surface')

// Capillary state
const capillaryScenarioId = ref<CapillaryScenario['id']>('water-glass')
const tubeRadiusMm = ref(0.5)
const currentCapillary = computed(
  () => CAPILLARY_SCENARIOS.find((c) => c.id === capillaryScenarioId.value) ?? CAPILLARY_SCENARIOS[0]!
)
const capillaryHeightMm = computed(() =>
  calculateCapillaryRiseMm(capillaryScenarioId.value, tubeRadiusMm.value)
)

// Map capillary height (-25..+60 mm) to SVG Y position (base water level y=130)
const liquidTopY = computed(() => {
  const clampedH = Math.max(-25, Math.min(60, capillaryHeightMm.value))
  return 130 - clampedH * 1.45
})

const tubeHalfWidthPx = computed(() => 10 + tubeRadiusMm.value * 20)

function resetDefaults() {
  activeTab.value = 'viscosity'
  selectedCarbons.value = 8
  octaneTempC.value = 20
  surfaceFocus.value = 'surface'
  capillaryScenarioId.value = 'water-glass'
  tubeRadiusMm.value = 0.5
}
</script>

<template>
  <section
    id="sec-liquid-properties"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 液體的巨觀物理性質
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          黏度、表面張力與毛細現象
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

    <div class="mt-3 rounded-xl border-l-4 border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
        背景故事 · 蜂蜜、水黽與會吸汗的機能衣
      </div>
      冬天倒機油或蜂蜜總是流得特別慢、水黽能踩在水面「輕功水上漂」而不下沉，而純棉毛巾與排汗衣不需幫浦就能把水份吸走——這些日常現象都是分子間作用力在巨觀尺度下的直接表現：<strong>黏度（Viscosity）</strong>、<strong>表面張力（Surface Tension）</strong>與<strong>毛細現象（Capillary Action）</strong>。
    </div>

    <div class="mt-5">
      <UTabs
        v-model="activeTab"
        :items="tabItems"
        @update:model-value="emit('complete')"
      />

      <!-- Tab 1: Viscosity -->
      <div v-if="activeTab === 'viscosity'" class="mt-4 space-y-4">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4 space-y-3">
            <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
              1. 分子鏈長度與纏結效應（20 °C 直鏈烷烴）
            </div>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                v-for="hc in HYDROCARBON_VISCOSITIES"
                :key="hc.carbons"
                size="xs"
                :color="selectedCarbons === hc.carbons ? 'primary' : 'neutral'"
                :variant="selectedCarbons === hc.carbons ? 'solid' : 'outline'"
                @click="selectedCarbons = hc.carbons; emit('complete')"
              >
                {{ hc.formula }}
              </UButton>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-3">
              <div class="flex items-center justify-between text-xs">
                <span class="font-semibold text-slate-800 dark:text-stone-200">{{ selectedHydrocarbon.nameZh }}</span>
                <span class="font-mono font-bold text-teal-700 dark:text-teal-300">
                  {{ (selectedHydrocarbon.viscosityPaS * 1000).toFixed(3) }} × 10⁻³ kg/(m·s)
                </span>
              </div>
              <div class="mt-2 h-2.5 w-full rounded-full bg-stone-200 dark:bg-stone-700 overflow-hidden">
                <div
                  class="h-full bg-teal-600 dark:bg-teal-400 transition-all duration-300"
                  :style="{ width: `${Math.min(100, (selectedHydrocarbon.viscosityPaS / 1.5e-3) * 100)}%` }"
                />
              </div>
              <p class="mt-2 text-xs text-slate-600 dark:text-stone-400">
                碳鏈越長，分散力越強且長鏈分子越容易像義大利麵般互相纏結，導致流動阻力（黏度）急劇上升。
              </p>
            </div>
          </div>

          <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4 space-y-3">
            <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
              2. 溫度對黏度的影響（辛烷 C₈H₁₈）
            </div>
            <div>
              <div class="flex flex-wrap items-center justify-between gap-2 text-xs mb-1">
                <span class="text-slate-700 dark:text-stone-300">液體溫度</span>
                <span class="font-mono font-bold text-amber-700 dark:text-amber-300">
                  {{ octaneTempC }} °C → η = {{ (octaneEta * 1e4).toFixed(2) }} × 10⁻⁴ kg/(m·s)
                </span>
              </div>
              <input
                v-model.number="octaneTempC"
                type="range"
                min="0"
                max="60"
                step="2"
                class="chem-slider-amber"
                @input="emit('complete')"
              >
            </div>
            <p class="text-xs leading-relaxed text-slate-600 dark:text-stone-400">
              升溫會提高分子平均動能，使其更容易克服分子間吸引力而彼此滑動，因此<strong>液體黏度隨溫度升高而下降</strong>（例如加熱後的糖漿變得更稀、更容易傾倒）。
            </p>
          </div>
        </div>

        <!-- Ionic Liquids Application Box -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4">
          <div class="text-xs font-bold text-teal-800 dark:text-teal-300 mb-1">
            化學實務 · 綠色溶劑「離子液體（Ionic Liquids）」
          </div>
          <p class="text-xs leading-relaxed text-slate-600 dark:text-stone-400 mb-3">
            一般離子鹽（如 NaCl）因強靜電力而在室溫呈固態；但若採用體積大且形狀不對稱的有機陽離子（如 1-丁基-3-甲基咪唑陽離子 <strong>bmim⁺</strong>）搭配多原子陰離子，離子難以緊密堆積成晶體，熔點可降至室溫以下！它們幾乎不揮發、不易燃，常作為取代揮發性有機溶劑的環保替代品。
          </p>
          <div class="w-full overflow-x-auto rounded-lg border border-stone-200 dark:border-stone-700">
            <table class="w-full text-left text-xs border-collapse bg-white dark:bg-stone-900">
              <thead class="bg-stone-100/80 dark:bg-stone-800/80 text-slate-700 dark:text-stone-200">
                <tr>
                  <th class="px-3 py-2 font-semibold">陽離子</th>
                  <th class="px-3 py-2 font-semibold">陰離子</th>
                  <th class="px-3 py-2 font-semibold">熔點 (°C)</th>
                  <th class="px-3 py-2 font-semibold">分解溫度 (°C)</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-stone-200 dark:divide-stone-800 text-slate-700 dark:text-stone-300">
                <tr v-for="row in IONIC_LIQUIDS_BMIM" :key="row.anion">
                  <td class="px-3 py-1.5 font-mono">{{ row.cation }}</td>
                  <td class="px-3 py-1.5 font-mono">{{ row.anion }}</td>
                  <td class="px-3 py-1.5 font-mono font-semibold text-teal-700 dark:text-teal-300">{{ row.mpC }} °C</td>
                  <td class="px-3 py-1.5 font-mono">{{ row.decompC }} °C</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Tab 2: Surface Tension -->
      <div v-else-if="activeTab === 'surface'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="flex flex-wrap gap-2 mb-3">
            <UButton
              size="xs"
              :color="surfaceFocus === 'surface' ? 'primary' : 'neutral'"
              :variant="surfaceFocus === 'surface' ? 'solid' : 'outline'"
              @click="surfaceFocus = 'surface'; emit('complete')"
            >
              觀察表面分子（淨向內拉）
            </UButton>
            <UButton
              size="xs"
              :color="surfaceFocus === 'interior' ? 'primary' : 'neutral'"
              :variant="surfaceFocus === 'interior' ? 'solid' : 'outline'"
              @click="surfaceFocus = 'interior'; emit('complete')"
            >
              觀察內部分子（合力為零）
            </UButton>
          </div>

          <svg
            viewBox="0 0 320 170"
            class="w-full h-auto max-w-full select-none rounded-lg border border-stone-200 dark:border-stone-700"
            role="img"
            aria-label="表面張力微觀受力示意圖"
          >
            <rect x="0" y="0" width="320" height="170" fill="var(--chem-svg-surface)" />
            <rect x="0" y="42" width="320" height="128" fill="var(--chem-svg-area-teal)" opacity="0.35" />
            <line x1="0" y1="42" x2="320" y2="42" stroke="#0d9488" stroke-width="2" />
            <text x="12" y="28" font-size="11" fill="var(--chem-svg-muted)">空氣（氣相）</text>

            <!-- Surface molecule -->
            <g transform="translate(110, 42)" :opacity="surfaceFocus === 'surface' ? 1 : 0.35">
              <line x1="0" y1="0" x2="-30" y2="0" stroke="var(--chem-svg-rose-text)" stroke-width="2" />
              <line x1="0" y1="0" x2="30" y2="0" stroke="var(--chem-svg-rose-text)" stroke-width="2" />
              <line x1="0" y1="0" x2="-22" y2="24" stroke="var(--chem-svg-rose-text)" stroke-width="2" />
              <line x1="0" y1="0" x2="22" y2="24" stroke="var(--chem-svg-rose-text)" stroke-width="2" />
              <line x1="0" y1="0" x2="0" y2="38" stroke="var(--chem-svg-rose-text)" stroke-width="3" />
              <circle cx="0" cy="0" r="10" fill="#e11d48" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
              <text x="0" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-rose-text)">
                淨向下拉力
              </text>
            </g>

            <!-- Interior molecule -->
            <g transform="translate(225, 108)" :opacity="surfaceFocus === 'interior' ? 1 : 0.35">
              <line x1="0" y1="0" x2="0" y2="-28" stroke="#0d9488" stroke-width="2" />
              <line x1="0" y1="0" x2="0" y2="28" stroke="#0d9488" stroke-width="2" />
              <line x1="0" y1="0" x2="-28" y2="0" stroke="#0d9488" stroke-width="2" />
              <line x1="0" y1="0" x2="28" y2="0" stroke="#0d9488" stroke-width="2" />
              <line x1="0" y1="0" x2="-20" y2="-20" stroke="#0d9488" stroke-width="1.5" />
              <line x1="0" y1="0" x2="20" y2="20" stroke="#0d9488" stroke-width="1.5" />
              <circle cx="0" cy="0" r="10" fill="#0d9488" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
              <text x="0" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">
                四面受力抵銷
              </text>
            </g>
          </svg>
        </div>

        <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 space-y-3">
          <div class="text-sm font-bold text-slate-900 dark:text-stone-100">
            表面張力（Surface Tension）：擴大單位表面積所需能量
          </div>
          <p class="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-stone-400">
            液體內部的分子受四面八方均勻吸引，淨力為零；但<strong>表面分子上方沒有液體分子</strong>，因此感受到一股強烈的「淨向內拉力」，迫使液體盡量縮小表面積——在相同體積下球體表面積最小，這就是水滴總會聚成圓珠的原因。
          </p>
          <div class="grid grid-cols-2 gap-2">
            <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 p-2.5">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">水（20 °C · 氫鍵）</div>
              <div class="text-sm font-bold font-mono text-teal-700 dark:text-teal-300">7.29 × 10⁻² J/m²</div>
            </div>
            <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 p-2.5">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">水銀（20 °C · 金屬鍵）</div>
              <div class="text-sm font-bold font-mono text-amber-700 dark:text-amber-300">4.6 × 10⁻¹ J/m²</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Tab 3: Capillary Action & Meniscus -->
      <div v-else class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div class="lg:col-span-5 min-w-0 space-y-3">
          <div class="text-xs font-semibold text-slate-600 dark:text-stone-400">
            切換液體與管壁組合
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="sc in CAPILLARY_SCENARIOS"
              :key="sc.id"
              size="xs"
              :color="capillaryScenarioId === sc.id ? 'primary' : 'neutral'"
              :variant="capillaryScenarioId === sc.id ? 'solid' : 'outline'"
              @click="capillaryScenarioId = sc.id; emit('complete')"
            >
              {{ sc.label }}
            </UButton>
          </div>

          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-3.5">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs mb-1">
              <span class="font-medium text-slate-700 dark:text-stone-300">毛細管半徑（r）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ tubeRadiusMm.toFixed(2) }} mm</span>
            </div>
            <input
              v-model.number="tubeRadiusMm"
              type="range"
              min="0.25"
              max="1.5"
              step="0.05"
              class="chem-slider"
              @input="emit('complete')"
            >
            <div class="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span class="text-slate-600 dark:text-stone-400">主導作用力：<strong>{{ currentCapillary.dominantForce }}</strong></span>
              <UBadge :color="capillaryHeightMm >= 0 ? 'primary' : 'warning'" variant="subtle">
                液面高度 {{ capillaryHeightMm >= 0 ? '+' : '' }}{{ capillaryHeightMm }} mm
              </UBadge>
            </div>
          </div>

          <p class="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-stone-400">
            {{ currentCapillary.explanation }}
          </p>
        </div>

        <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg
            viewBox="0 0 320 200"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="毛細管液面與彎月面示意圖"
          >
            <rect x="0" y="0" width="320" height="200" rx="6" fill="var(--chem-svg-surface)" />

            <!-- Outer reservoir liquid -->
            <rect
              x="24"
              y="130"
              width="272"
              height="56"
              :fill="capillaryScenarioId === 'mercury-glass' ? '#94a3b8' : 'var(--chem-svg-area-teal)'"
              opacity="0.7"
            />
            <line x1="24" y1="130" x2="296" y2="130" stroke="var(--chem-svg-axis)" stroke-width="1.5" stroke-dasharray="4 3" />

            <!-- Capillary tube interior liquid column -->
            <rect
              :x="160 - tubeHalfWidthPx"
              :y="liquidTopY"
              :width="tubeHalfWidthPx * 2"
              :height="186 - liquidTopY"
              :fill="capillaryScenarioId === 'mercury-glass' ? '#64748b' : '#0d9488'"
              opacity="0.75"
            />

            <!-- Meniscus curve at liquidTopY -->
            <path
              v-if="currentCapillary.meniscusType === 'concave'"
              :d="`M ${160 - tubeHalfWidthPx} ${liquidTopY - 8} Q 160 ${liquidTopY + 10} ${160 + tubeHalfWidthPx} ${liquidTopY - 8} L ${160 + tubeHalfWidthPx} ${liquidTopY + 6} L ${160 - tubeHalfWidthPx} ${liquidTopY + 6} Z`"
              :fill="capillaryScenarioId === 'mercury-glass' ? '#64748b' : '#0d9488'"
            />
            <path
              v-else
              :d="`M ${160 - tubeHalfWidthPx} ${liquidTopY + 4} Q 160 ${liquidTopY - 12} ${160 + tubeHalfWidthPx} ${liquidTopY + 4} Z`"
              :fill="capillaryScenarioId === 'mercury-glass' ? '#64748b' : '#0d9488'"
            />

            <!-- Capillary glass walls -->
            <line :x1="160 - tubeHalfWidthPx" y1="20" :x2="160 - tubeHalfWidthPx" y2="176" stroke="var(--chem-svg-axis)" stroke-width="3" />
            <line :x1="160 + tubeHalfWidthPx" y1="20" :x2="160 + tubeHalfWidthPx" y2="176" stroke="var(--chem-svg-axis)" stroke-width="3" />

            <!-- Labels -->
            <text x="32" y="122" font-size="11" fill="var(--chem-svg-muted)">外部基準液面</text>
            <text x="20" y="34" font-size="11" font-weight="600" fill="var(--chem-svg-text)">
              {{ currentCapillary.meniscusType === 'concave' ? '凹彎月面（U 型）' : '凸彎月面（倒 U 型）' }}
            </text>
            <text x="298" y="34" text-anchor="end" font-size="11" font-weight="600" fill="var(--chem-svg-teal-text)">
              h = {{ capillaryHeightMm >= 0 ? '+' : '' }}{{ capillaryHeightMm }} mm
            </text>
          </svg>
        </div>
      </div>
    </div>
  </section>
</template>
