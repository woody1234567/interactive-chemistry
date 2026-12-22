<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  barometerColumnHeightM,
  convertPressureAll,
  hydrostaticPressureKpa,
  openManometerPressureTorr,
  type PressureUnit
} from '~/utils/ch10Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeTab = ref('manometer')
const tabItems = [
  { label: 'U 形管壓力計', value: 'manometer' },
  { label: '托里切利氣壓計', value: 'barometer' },
  { label: '潛水壓力與單位換算', value: 'hydrostatic' }
]

// Manometer state
const pAtmTorr = ref(764.7)
const hOpenMm = ref(136.4)
const hGasMm = ref(103.8)

const manometerRes = computed(() =>
  openManometerPressureTorr(pAtmTorr.value, hOpenMm.value, hGasMm.value)
)

// Map mm heights (40..200 mm) to SVG y coords (195 down to 55)
const yOpenSvg = computed(() => 195 - ((hOpenMm.value - 40) / 160) * 135)
const yGasSvg = computed(() => 195 - ((hGasMm.value - 40) / 160) * 135)

// Barometer state
const baroAtmKpa = ref(101.3)
const baroLiquid = ref<'hg' | 'water' | 'ethanol'>('hg')
const liquidOptions = [
  { id: 'hg', label: '水銀（Hg）', density: 13595, color: '#64748b' },
  { id: 'water', label: '純水（H₂O）', density: 1000, color: '#0284c7' },
  { id: 'ethanol', label: '乙醇（C₂H₅OH）', density: 790, color: '#0d9488' }
] as const

const selectedLiquid = computed(
  () => liquidOptions.find((l) => l.id === baroLiquid.value) ?? liquidOptions[0]
)

const baroHeightM = computed(() =>
  barometerColumnHeightM(baroAtmKpa.value, selectedLiquid.value.density)
)

const baroFillRatio = computed(() => {
  // Normalize visual height inside tube (0.25 to 0.92)
  const ratio = baroAtmKpa.value / 120
  return Math.max(0.25, Math.min(0.92, ratio))
})

// Hydrostatic & unit converter state
const diverDepthM = ref(31)
const surfacePAtmKpa = ref(98)
const diverRes = computed(() =>
  hydrostaticPressureKpa(diverDepthM.value, 1000, surfacePAtmKpa.value)
)

const convValue = ref(1)
const convUnit = ref<PressureUnit>('atm')
const convertedAll = computed(() => convertPressureAll(Number(convValue.value) || 0, convUnit.value))

function applyManometerPreset(preset: 'higher' | 'equal' | 'lower') {
  if (preset === 'higher') {
    pAtmTorr.value = 764.7
    hOpenMm.value = 136.4
    hGasMm.value = 103.8
  } else if (preset === 'equal') {
    pAtmTorr.value = 760
    hOpenMm.value = 120
    hGasMm.value = 120
  } else {
    pAtmTorr.value = 748.6
    hOpenMm.value = 104.6
    hGasMm.value = 120
  }
  emit('complete')
}

function resetDefaults() {
  activeTab.value = 'manometer'
  pAtmTorr.value = 764.7
  hOpenMm.value = 136.4
  hGasMm.value = 103.8
  baroAtmKpa.value = 101.3
  baroLiquid.value = 'hg'
  diverDepthM.value = 31
  surfacePAtmKpa.value = 98
  convValue.value = 1
  convUnit.value = 'atm'
}
</script>

<template>
  <section
    id="sec-pressure-manometer"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 氣體壓力與液柱測量
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          氣體壓力、氣壓計與 U 形管壓力計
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
        背景故事 · 頭頂上其實壓著 10 公噸的空氣！
      </div>
      氣體分子不斷高速撞擊容器壁面，單位面積承受的垂直推力就是<strong>壓力（Pressure, P = F/A）</strong>。地表每 1 m² 上方整條大氣柱的質量高達約 10,000 kg，產生約 101.325 kPa（1 atm）的標準大氣壓。從托里切利發明的水銀氣壓計、實驗室的 U 形管壓力計，到醫院量測的「120/80 mm Hg」血壓，本質上都是在比較氣體與液柱產生的壓力平衡。
    </div>

    <div class="mt-5">
      <UTabs
        v-model="activeTab"
        :items="tabItems"
        @update:model-value="emit('complete')"
      />
    </div>

    <!-- Tab 1: Open-end U-tube Manometer -->
    <div
      v-if="activeTab === 'manometer'"
      class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6"
    >
      <div class="lg:col-span-6 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg
            viewBox="0 0 360 250"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="開口式水銀 U 形管壓力計示意圖"
          >
            <!-- Flask -->
            <circle
              cx="88"
              cy="155"
              r="46"
              fill="var(--chem-svg-area-teal)"
              stroke="var(--chem-svg-axis)"
              stroke-width="2.2"
            />
            <text
              x="88"
              y="152"
              text-anchor="middle"
              font-size="13"
              font-weight="700"
              fill="var(--chem-svg-teal-text)"
            >
              待測氣體
            </text>
            <text
              x="88"
              y="170"
              text-anchor="middle"
              font-size="11"
              fill="var(--chem-svg-teal-text)"
            >
              P_gas = {{ manometerRes.pGasTorr.toFixed(1) }} torr
            </text>

            <!-- Connecting neck to left U-tube arm -->
            <path
              d="M 88 109 L 88 72 L 185 72 L 185 205 A 30 30 0 0 0 245 205 L 245 40"
              fill="none"
              stroke="var(--chem-svg-axis)"
              stroke-width="18"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M 88 109 L 88 72 L 185 72 L 185 205 A 30 30 0 0 0 245 205 L 245 40"
              fill="none"
              stroke="var(--chem-svg-surface)"
              stroke-width="13"
              stroke-linecap="round"
              stroke-linejoin="round"
            />

            <!-- Mercury column inside U-tube -->
            <path
              :d="`M 185 ${yGasSvg} L 185 205 A 30 30 0 0 0 245 205 L 245 ${yOpenSvg}`"
              fill="none"
              stroke="#64748b"
              stroke-width="12"
              stroke-linecap="butt"
              stroke-linejoin="round"
            />

            <!-- Atmospheric pressure arrow -->
            <line
              x1="245"
              y1="10"
              x2="245"
              y2="34"
              stroke="#0284c7"
              stroke-width="2.5"
            />
            <polygon
              points="245,38 239,29 251,29"
              fill="#0284c7"
            />
            <text
              x="262"
              y="26"
              font-size="11"
              font-weight="600"
              fill="var(--chem-svg-sky-text)"
            >
              開口端 P_atm
            </text>
            <text
              x="262"
              y="40"
              font-size="11"
              fill="var(--chem-svg-muted)"
            >
              {{ pAtmTorr.toFixed(1) }} torr
            </text>

            <!-- Height guide lines -->
            <line
              x1="172"
              :y1="yGasSvg"
              x2="295"
              :y2="yGasSvg"
              stroke="var(--chem-svg-muted-slate)"
              stroke-dasharray="3 3"
              stroke-width="1.2"
            />
            <line
              x1="235"
              :y1="yOpenSvg"
              x2="295"
              :y2="yOpenSvg"
              stroke="#0d9488"
              stroke-dasharray="3 3"
              stroke-width="1.2"
            />

            <!-- Delta h bracket -->
            <line
              x1="286"
              :y1="yGasSvg"
              x2="286"
              :y2="yOpenSvg"
              stroke="#d97706"
              stroke-width="2.5"
            />
            <text
              x="294"
              :y="(yGasSvg + yOpenSvg) / 2 + 4"
              font-size="11"
              font-weight="700"
              fill="var(--chem-svg-amber-text)"
            >
              Δh = {{ manometerRes.deltaHMm >= 0 ? '+' : '' }}{{ manometerRes.deltaHMm.toFixed(1) }} mm
            </text>
          </svg>
        </div>
      </div>

      <div class="lg:col-span-6 min-w-0 flex flex-col gap-3">
        <div class="flex flex-wrap gap-2">
          <UButton size="xs" variant="soft" color="primary" @click="applyManometerPreset('higher')">
            氣壓 &gt; 大氣壓（範例）
          </UButton>
          <UButton size="xs" variant="soft" color="neutral" @click="applyManometerPreset('equal')">
            兩側液面等高
          </UButton>
          <UButton size="xs" variant="soft" color="secondary" @click="applyManometerPreset('lower')">
            氣壓 &lt; 大氣壓
          </UButton>
        </div>

        <div class="space-y-3 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4">
          <div>
            <div class="flex flex-wrap justify-between gap-2 text-xs sm:text-sm">
              <span class="text-slate-700 dark:text-stone-300">大氣壓力（P_atm）</span>
              <span class="font-mono font-semibold text-teal-700 dark:text-teal-300">{{ pAtmTorr.toFixed(1) }} torr</span>
            </div>
            <input
              v-model.number="pAtmTorr"
              type="range"
              min="700"
              max="800"
              step="0.5"
              class="chem-slider mt-1.5"
              @input="emit('complete')"
            >
          </div>

          <div>
            <div class="flex flex-wrap justify-between gap-2 text-xs sm:text-sm">
              <span class="text-slate-700 dark:text-stone-300">開口端水銀高度（h_open）</span>
              <span class="font-mono font-semibold text-amber-700 dark:text-amber-300">{{ hOpenMm.toFixed(1) }} mm</span>
            </div>
            <input
              v-model.number="hOpenMm"
              type="range"
              min="50"
              max="190"
              step="0.2"
              class="chem-slider-amber mt-1.5"
              @input="emit('complete')"
            >
          </div>

          <div>
            <div class="flex flex-wrap justify-between gap-2 text-xs sm:text-sm">
              <span class="text-slate-700 dark:text-stone-300">氣體端水銀高度（h_gas）</span>
              <span class="font-mono font-semibold text-emerald-700 dark:text-emerald-300">{{ hGasMm.toFixed(1) }} mm</span>
            </div>
            <input
              v-model.number="hGasMm"
              type="range"
              min="50"
              max="190"
              step="0.2"
              class="chem-slider-emerald mt-1.5"
              @input="emit('complete')"
            >
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/30 p-3">
            <div class="text-xs text-teal-800 dark:text-teal-300">待測氣體壓力 (torr)</div>
            <div class="mt-1 font-mono text-lg font-bold text-teal-900 dark:text-teal-200">
              {{ manometerRes.pGasTorr.toFixed(1) }}
            </div>
          </div>
          <div class="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">換算為 atm</div>
            <div class="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-stone-100">
              {{ manometerRes.pGasAtm.toFixed(3) }}
            </div>
          </div>
          <div class="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">換算為 kPa</div>
            <div class="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-stone-100">
              {{ manometerRes.pGasKpa.toFixed(1) }}
            </div>
          </div>
        </div>

        <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
          判讀口訣：誰把水銀壓得比較低，誰的壓力就比較大！當開口端液面較高（Δh = h<sub>open</sub> − h<sub>gas</sub> &gt; 0）時，代表燒瓶氣體壓力大於大氣壓，P<sub>gas</sub> = P<sub>atm</sub> + |Δh|。
        </p>
      </div>
    </div>

    <!-- Tab 2: Torricelli Barometer -->
    <div
      v-else-if="activeTab === 'barometer'"
      class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6"
    >
      <div class="lg:col-span-5 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg
            viewBox="0 0 280 240"
            class="w-full h-auto max-w-[260px] mx-auto lg:max-w-none select-none"
            role="img"
            aria-label="托里切利氣壓計示意圖"
          >
            <!-- Dish -->
            <rect
              x="55"
              y="178"
              width="170"
              height="44"
              rx="6"
              fill="var(--chem-svg-surface)"
              stroke="var(--chem-svg-axis)"
              stroke-width="2"
            />
            <!-- Liquid in dish -->
            <rect
              x="57"
              y="188"
              width="166"
              height="32"
              rx="4"
              :fill="selectedLiquid.color"
              opacity="0.75"
            />
            <!-- Inverted glass tube -->
            <rect
              x="126"
              y="22"
              width="28"
              height="182"
              rx="10"
              fill="var(--chem-svg-surface)"
              stroke="var(--chem-svg-axis)"
              stroke-width="2"
            />
            <!-- Liquid column inside tube -->
            <rect
              x="128"
              :y="188 - baroFillRatio * 150"
              width="24"
              :height="baroFillRatio * 150 + 14"
              :fill="selectedLiquid.color"
            />
            <!-- Vacuum label -->
            <text x="140" y="16" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
              管頂真空（Vacuum）
            </text>
            <!-- Atmospheric arrows -->
            <line x1="88" y1="150" x2="88" y2="180" stroke="#0284c7" stroke-width="2.2" />
            <polygon points="88,184 83,176 93,176" fill="#0284c7" />
            <text x="64" y="144" font-size="11" fill="var(--chem-svg-sky-text)">P_atm</text>

            <!-- Height annotation -->
            <line
              x1="168"
              :y1="188 - baroFillRatio * 150"
              x2="168"
              y2="188"
              stroke="#d97706"
              stroke-width="2"
            />
            <text
              x="176"
              :y="188 - baroFillRatio * 75"
              font-size="12"
              font-weight="700"
              fill="var(--chem-svg-amber-text)"
            >
              h = {{ baroHeightM < 1.5 ? `${(baroHeightM * 1000).toFixed(0)} mm` : `${baroHeightM.toFixed(2)} m` }}
            </text>
          </svg>
        </div>
      </div>

      <div class="lg:col-span-7 min-w-0 flex flex-col gap-4">
        <div>
          <div class="text-xs font-semibold text-slate-600 dark:text-stone-400 mb-2">
            選擇氣壓計填充液體（P = d · h · g ⇒ h = P / (dg)）
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="liq in liquidOptions"
              :key="liq.id"
              size="sm"
              :color="baroLiquid === liq.id ? 'primary' : 'neutral'"
              :variant="baroLiquid === liq.id ? 'solid' : 'soft'"
              @click="baroLiquid = liq.id; emit('complete')"
            >
              {{ liq.label }}
            </UButton>
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4">
          <div class="flex flex-wrap justify-between gap-2 text-xs sm:text-sm">
            <span class="text-slate-700 dark:text-stone-300">外界大氣壓（P_atm）</span>
            <span class="font-mono font-semibold text-teal-700 dark:text-teal-300">
              {{ baroAtmKpa.toFixed(1) }} kPa（{{ (baroAtmKpa / 101.325).toFixed(3) }} atm）
            </span>
          </div>
          <input
            v-model.number="baroAtmKpa"
            type="range"
            min="60"
            max="115"
            step="0.5"
            class="chem-slider mt-2"
            @input="emit('complete')"
          >
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/50 dark:bg-amber-950/30 p-3.5">
            <div class="text-xs text-amber-800 dark:text-amber-300">所需液柱高度（h）</div>
            <div class="mt-1 font-mono text-xl font-bold text-amber-900 dark:text-amber-200">
              {{ baroHeightM.toFixed(3) }} m
            </div>
            <div class="text-xs text-slate-600 dark:text-stone-400 mt-0.5">
              = {{ (baroHeightM * 1000).toFixed(0) }} mm
            </div>
          </div>
          <div class="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-3.5">
            <div class="text-xs text-slate-500 dark:text-stone-400">液體密度（d）</div>
            <div class="mt-1 font-mono text-xl font-bold text-slate-900 dark:text-stone-100">
              {{ (selectedLiquid.density / 1000).toFixed(2) }} g/cm³
            </div>
            <div class="text-xs text-slate-500 dark:text-stone-400 mt-0.5">
              {{ selectedLiquid.id === 'hg' ? '密度極大，只需 76 cm 玻璃管' : '密度遠小於水銀，玻璃管將超過 3 層樓高！' }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Tab 3: Hydrostatic Pressure & Unit Converter -->
    <div
      v-else
      class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6"
    >
      <div class="lg:col-span-6 min-w-0 space-y-3 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4">
        <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
          潛水員水壓模擬（P<sub>total</sub> = P<sub>atm</sub> + d · h · g）
        </h3>
        <div>
          <div class="flex flex-wrap justify-between gap-2 text-xs sm:text-sm">
            <span class="text-slate-700 dark:text-stone-300">下潛深度（h）</span>
            <span class="font-mono font-semibold text-teal-700 dark:text-teal-300">{{ diverDepthM }} m</span>
          </div>
          <input
            v-model.number="diverDepthM"
            type="range"
            min="0"
            max="50"
            step="1"
            class="chem-slider mt-1.5"
            @input="emit('complete')"
          >
        </div>
        <div>
          <div class="flex flex-wrap justify-between gap-2 text-xs sm:text-sm">
            <span class="text-slate-700 dark:text-stone-300">水面大氣壓（P_atm）</span>
            <span class="font-mono font-semibold text-amber-700 dark:text-amber-300">{{ surfacePAtmKpa }} kPa</span>
          </div>
          <input
            v-model.number="surfacePAtmKpa"
            type="range"
            min="85"
            max="105"
            step="1"
            class="chem-slider-amber mt-1.5"
            @input="emit('complete')"
          >
        </div>
        <div class="grid grid-cols-2 gap-2.5 pt-1">
          <div class="rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">水柱壓力（dhg）</div>
            <div class="mt-1 font-mono text-base font-bold text-slate-900 dark:text-stone-100">
              {{ diverRes.waterPressureKpa.toFixed(1) }} kPa
            </div>
          </div>
          <div class="rounded-lg border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/30 p-3">
            <div class="text-xs text-teal-800 dark:text-teal-300">身體承受總壓</div>
            <div class="mt-1 font-mono text-base font-bold text-teal-900 dark:text-teal-200">
              {{ diverRes.totalPressureKpa.toFixed(1) }} kPa
            </div>
            <div class="text-xs text-slate-500 dark:text-stone-400">
              ≈ {{ diverRes.totalPressureAtm.toFixed(2) }} atm
            </div>
          </div>
        </div>
        <p class="text-xs text-slate-500 dark:text-stone-400">
          每下潛約 10.3 公尺，水柱就額外增加約 1 atm（101 kPa）的壓力！
        </p>
      </div>

      <div class="lg:col-span-6 min-w-0 space-y-3 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4">
        <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
          常用壓力單位即時換算器
        </h3>
        <div class="flex flex-wrap items-center gap-2">
          <UInput
            v-model.number="convValue"
            type="number"
            step="any"
            size="sm"
            class="w-32"
            @update:model-value="emit('complete')"
          />
          <div class="flex flex-wrap gap-1.5">
            <UButton
              v-for="u in (['atm', 'kPa', 'bar', 'torr', 'psi'] as PressureUnit[])"
              :key="u"
              size="xs"
              :color="convUnit === u ? 'primary' : 'neutral'"
              :variant="convUnit === u ? 'solid' : 'soft'"
              @click="convUnit = u; emit('complete')"
            >
              {{ u }}
            </UButton>
          </div>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
          <div
            v-for="item in [
              { label: 'atm', val: convertedAll.atm.toFixed(4) },
              { label: 'kPa', val: convertedAll.kPa.toFixed(2) },
              { label: 'Pa (SI)', val: convertedAll.Pa.toExponential(3) },
              { label: 'bar', val: convertedAll.bar.toFixed(4) },
              { label: 'torr / mm Hg', val: convertedAll.torr.toFixed(1) },
              { label: 'psi', val: convertedAll.psi.toFixed(2) }
            ]"
            :key="item.label"
            class="rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-2.5"
          >
            <div class="text-xs text-slate-500 dark:text-stone-400">{{ item.label }}</div>
            <div class="mt-0.5 font-mono text-sm font-bold text-slate-900 dark:text-stone-100">
              {{ item.val }}
            </div>
          </div>
        </div>
        <div class="text-xs text-slate-600 dark:text-stone-400">
          醫療血壓小知識：正常血壓「120/80」代表收縮壓 120 torr、舒張壓 80 torr（高於大氣壓的表壓）。
        </div>
      </div>
    </div>
  </section>
</template>
