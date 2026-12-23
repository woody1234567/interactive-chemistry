<script setup lang="ts">
import {
  GROUP_RADII_COMPARISON,
  PERIOD4_METALS,
  buildTrendPolyline,
  getTransitionIonConfig
} from '~/utils/ch23Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

type MetricKey = 'metallicRadiusPm' | 'firstIE' | 'density' | 'meltingPointC'
type ViewMode = 'period4' | 'lanthanide'

const viewMode = ref<ViewMode>('period4')
const selectedMetric = ref<MetricKey>('metallicRadiusPm')
const selectedSymbol = ref<string>('Fe')
const selectedCharge = ref<number>(2)

const metrics: { key: MetricKey; label: string; unit: string; color: string; insight: string }[] = [
  {
    key: 'metallicRadiusPm',
    label: '金屬半徑',
    unit: 'pm',
    color: '#0d9488',
    insight: '從 Sc 到 Cr，有效核電荷與金屬鍵同時增強，半徑急遽縮小；過了中間族別後反鍵軌域開始填入，半徑趨於平緩甚至略增。'
  },
  {
    key: 'firstIE',
    label: '第一游離能',
    unit: 'kJ/mol',
    color: '#d97706',
    insight: '由左至右大致微幅升高，直到 Zn 具有全滿 3d¹⁰ 4s² 結構時顯著跳升至 906 kJ/mol。'
  },
  {
    key: 'density',
    label: '密度',
    unit: 'g/cm³',
    color: '#0284c7',
    insight: '隨著原子量上升與原子半徑維持緊密堆積，密度於 Co–Cu 達到高峰（約 8.7–8.9 g/cm³）。'
  },
  {
    key: 'meltingPointC',
    label: '熔點',
    unit: '°C',
    color: '#e11d48',
    insight: 'V 與 Cr 擁有最多可參與金屬鍵結的未成對 d 電子而熔點最高；Zn 因 3d 軌域全滿鍵結最弱，熔點僅 420 °C。'
  }
]

const activeMetricInfo = computed(() => metrics.find((m) => m.key === selectedMetric.value)!)

const trendData = computed(() =>
  buildTrendPolyline(PERIOD4_METALS.map((m) => m[selectedMetric.value]))
)

// Shared scale for Period 4 / 5 / 6 lanthanide comparison
const multiPeriodChart = computed(() => {
  const allVals = GROUP_RADII_COMPARISON.flatMap((r) => [r.p4Radius, r.p5Radius, r.p6Radius])
  const minVal = Math.min(...allVals) - 6
  const maxVal = Math.max(...allVals) + 6
  const pad = { top: 20, right: 20, bottom: 32, left: 48 }
  const w = 420
  const h = 210
  const innerW = w - pad.left - pad.right
  const innerH = h - pad.top - pad.bottom
  const xOf = (idx: number) => pad.left + (idx / (GROUP_RADII_COMPARISON.length - 1)) * innerW
  const yOf = (val: number) => pad.top + ((maxVal - val) / (maxVal - minVal)) * innerH

  const p4Pts = GROUP_RADII_COMPARISON.map((r, i) => ({ x: xOf(i), y: yOf(r.p4Radius), r }))
  const p5Pts = GROUP_RADII_COMPARISON.map((r, i) => ({ x: xOf(i), y: yOf(r.p5Radius), r }))
  const p6Pts = GROUP_RADII_COMPARISON.map((r, i) => ({ x: xOf(i), y: yOf(r.p6Radius), r }))

  return {
    p4Pts,
    p5Pts,
    p6Pts,
    p4Path: p4Pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '),
    p5Path: p5Pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '),
    p6Path: p6Pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '),
    yTicks: [120, 140, 160, 180].map((v) => ({ v, y: yOf(v) })),
    xLabels: GROUP_RADII_COMPARISON.map((r, i) => ({ g: r.group, x: xOf(i) }))
  }
})

const selectedMetal = computed(() => PERIOD4_METALS.find((m) => m.symbol === selectedSymbol.value)!)
const ionConfig = computed(() => getTransitionIonConfig(selectedSymbol.value, selectedCharge.value))

const dBoxes = computed(() => {
  const n = ionConfig.value.dCount
  return Array.from({ length: 5 }, (_, i) => ({
    index: i,
    up: i < n,
    down: i + 5 < n
  }))
})

function selectMetal(symbol: string) {
  selectedSymbol.value = symbol
  const metal = PERIOD4_METALS.find((m) => m.symbol === symbol)!
  if (![0, ...metal.commonOxStates].includes(selectedCharge.value)) {
    selectedCharge.value = metal.mostCommonOxStates[0] ?? 0
  }
  emit('complete')
}

function selectCharge(ch: number) {
  selectedCharge.value = ch
  emit('complete')
}

function resetLab() {
  viewMode.value = 'period4'
  selectedMetric.value = 'metallicRadiusPm'
  selectedSymbol.value = 'Fe'
  selectedCharge.value = 2
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="primary" variant="subtle" size="xs">23-1</UBadge>
          <h2 class="text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
            過渡金屬週期性質與鑭系收縮
          </h2>
        </div>
        <p class="mt-1 text-xs text-slate-500 sm:text-sm dark:text-stone-400">
          Physical Trends, Oxidation States &amp; Lanthanide Contraction
        </p>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        class="self-start sm:self-auto"
        @click="resetLab"
      >
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-amber-950/30 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 藍血生物與形影不離的金屬雙胞胎
      </div>
      人類血液因含鐵的血紅素而鮮紅，但章魚與鱟卻仰賴含銅的血藍蛋白運送氧氣而流著藍色血液。此外，在開採核能材料鋯（Zr）時，總會伴隨難以分離的鉿（Hf），原因正是它們半徑幾乎一模一樣！透過下方圖表與電子組態模擬，一起解讀過渡金屬 d 軌域背後的規律。
    </div>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <!-- Left: Trend SVG -->
      <div class="min-w-0 space-y-3 lg:col-span-7">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap gap-2">
            <UButton
              size="xs"
              :color="viewMode === 'period4' ? 'primary' : 'neutral'"
              :variant="viewMode === 'period4' ? 'solid' : 'outline'"
              @click="viewMode = 'period4'; emit('complete')"
            >
              第 4 週期趨勢
            </UButton>
            <UButton
              size="xs"
              :color="viewMode === 'lanthanide' ? 'primary' : 'neutral'"
              :variant="viewMode === 'lanthanide' ? 'solid' : 'outline'"
              @click="viewMode = 'lanthanide'; emit('complete')"
            >
              鑭系收縮比較（第 4–6 週期）
            </UButton>
          </div>
        </div>

        <div v-if="viewMode === 'period4'" class="space-y-3">
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="m in metrics"
              :key="m.key"
              size="xs"
              :color="selectedMetric === m.key ? 'secondary' : 'neutral'"
              :variant="selectedMetric === m.key ? 'soft' : 'ghost'"
              @click="selectedMetric = m.key; emit('complete')"
            >
              {{ m.label }}（{{ m.unit }}）
            </UButton>
          </div>

          <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 dark:border-stone-800 dark:bg-stone-800/40">
            <svg viewBox="0 0 420 205" class="h-auto w-full max-w-full select-none" role="img" aria-label="第 4 週期過渡金屬性質趨勢圖">
              <g v-for="tick in trendData.yTicks" :key="tick.value">
                <line x1="48" x2="400" :y1="tick.y" :y2="tick.y" stroke="var(--chem-svg-grid)" stroke-dasharray="3 3" />
                <text x="42" :y="tick.y + 4" text-anchor="end" font-size="11" fill="var(--chem-svg-muted)">{{ tick.value }}</text>
              </g>
              <line x1="48" y1="18" x2="48" y2="170" stroke="var(--chem-svg-axis)" stroke-width="1.2" />
              <line x1="48" y1="170" x2="400" y2="170" stroke="var(--chem-svg-axis)" stroke-width="1.2" />
              <polyline :points="trendData.polyline" fill="none" :stroke="activeMetricInfo.color" stroke-width="2.5" stroke-linejoin="round" />
              <g
                v-for="(pt, idx) in trendData.points"
                :key="PERIOD4_METALS[idx]!.symbol"
                class="cursor-pointer"
                @click="selectMetal(PERIOD4_METALS[idx]!.symbol)"
              >
                <circle
                  :cx="pt.x"
                  :cy="pt.y"
                  :r="PERIOD4_METALS[idx]!.symbol === selectedSymbol ? 7 : 4.5"
                  :fill="PERIOD4_METALS[idx]!.symbol === selectedSymbol ? activeMetricInfo.color : 'var(--chem-svg-surface)'"
                  :stroke="activeMetricInfo.color"
                  stroke-width="2"
                />
                <text
                  :x="pt.x"
                  y="188"
                  text-anchor="middle"
                  font-size="11"
                  :font-weight="PERIOD4_METALS[idx]!.symbol === selectedSymbol ? 'bold' : 'normal'"
                  fill="var(--chem-svg-text)"
                >
                  {{ PERIOD4_METALS[idx]!.symbol }}
                </text>
              </g>
              <text x="12" y="14" font-size="11" fill="var(--chem-svg-muted)">{{ activeMetricInfo.unit }}</text>
            </svg>
            <p class="mt-2 text-xs leading-relaxed text-slate-600 dark:text-stone-400">
              {{ activeMetricInfo.insight }} 點擊圖上任一元素圓點可切換右側電子組態模擬器。
            </p>
          </div>
        </div>

        <div v-else class="rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-2">
          <svg viewBox="0 0 420 215" class="h-auto w-full max-w-full select-none" role="img" aria-label="第 4 5 6 週期過渡金屬原子半徑比較">
            <g v-for="t in multiPeriodChart.yTicks" :key="t.v">
              <line x1="48" x2="400" :y1="t.y" :y2="t.y" stroke="var(--chem-svg-grid)" stroke-dasharray="3 3" />
              <text x="42" :y="t.y + 4" text-anchor="end" font-size="11" fill="var(--chem-svg-muted)">{{ t.v }}</text>
            </g>
            <line x1="48" y1="16" x2="48" y2="178" stroke="var(--chem-svg-axis)" stroke-width="1.2" />
            <line x1="48" y1="178" x2="400" y2="178" stroke="var(--chem-svg-axis)" stroke-width="1.2" />
            <polyline :points="multiPeriodChart.p4Path" fill="none" stroke="#0d9488" stroke-width="2.2" />
            <polyline :points="multiPeriodChart.p5Path" fill="none" stroke="#d97706" stroke-width="2.2" />
            <polyline :points="multiPeriodChart.p6Path" fill="none" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="5 3" />
            <circle v-for="p in multiPeriodChart.p4Pts" :key="'p4-' + p.r.group" :cx="p.x" :cy="p.y" r="3.5" fill="#0d9488" />
            <circle v-for="p in multiPeriodChart.p5Pts" :key="'p5-' + p.r.group" :cx="p.x" :cy="p.y" r="3.5" fill="#d97706" />
            <circle v-for="p in multiPeriodChart.p6Pts" :key="'p6-' + p.r.group" :cx="p.x" :cy="p.y" r="3.5" fill="#e11d48" />
            <text v-for="lbl in multiPeriodChart.xLabels" :key="lbl.g" :x="lbl.x" y="196" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)">
              {{ lbl.g }}
            </text>
            <text x="12" y="14" font-size="11" fill="var(--chem-svg-muted)">pm</text>
            <text x="224" y="211" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">族別（Group 3–12）</text>
          </svg>
          <div class="flex flex-wrap gap-3 text-xs text-slate-600 dark:text-stone-400">
            <span class="flex items-center gap-1.5"><span class="inline-block h-2 w-4 rounded bg-teal-600" />第 4 週期（Sc–Zn）</span>
            <span class="flex items-center gap-1.5"><span class="inline-block h-2 w-4 rounded bg-amber-600" />第 5 週期（Y–Cd）</span>
            <span class="flex items-center gap-1.5"><span class="inline-block h-2 w-4 rounded bg-rose-600" />第 6 週期（Lu–Hg）</span>
          </div>
          <p class="text-xs leading-relaxed text-slate-600 dark:text-stone-400">
            過了第 3 族後，第 5 與第 6 週期曲線幾乎完全重疊！這是因為 14 個 4f 電子屏蔽效應弱造成「<strong>鑭系收縮</strong>」，例如 Zr（160 pm）≈ Hf（159 pm）、Nb（146 pm）＝ Ta（146 pm）。
          </p>
        </div>
      </div>

      <!-- Right: Electron Config & Oxidation State Explorer -->
      <div class="min-w-0 space-y-4 rounded-xl border border-stone-200 bg-stone-50/60 p-4 lg:col-span-5 dark:border-stone-800 dark:bg-stone-800/40">
        <div>
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
            氧化態與電子組態探索器
          </h3>
          <p class="mt-0.5 text-xs text-slate-500 dark:text-stone-400">
            規則：游離時先失去 4s 電子，再失去 3d 電子。
          </p>
        </div>

        <div class="flex flex-wrap gap-1.5">
          <UButton
            v-for="m in PERIOD4_METALS"
            :key="m.symbol"
            size="xs"
            :color="selectedSymbol === m.symbol ? 'primary' : 'neutral'"
            :variant="selectedSymbol === m.symbol ? 'solid' : 'outline'"
            @click="selectMetal(m.symbol)"
          >
            {{ m.symbol }}
          </UButton>
        </div>

        <div class="space-y-2">
          <div class="text-xs font-medium text-slate-700 dark:text-stone-300">
            選擇氧化態（{{ selectedMetal.nameZh }} {{ selectedMetal.symbol }}，原子序 {{ selectedMetal.atomicNumber }}）
          </div>
          <div class="flex flex-wrap gap-1.5">
            <UButton
              v-for="ch in [0, ...selectedMetal.commonOxStates]"
              :key="ch"
              size="xs"
              :color="selectedCharge === ch ? 'secondary' : 'neutral'"
              :variant="selectedCharge === ch ? 'solid' : 'outline'"
              @click="selectCharge(ch)"
            >
              {{ ch === 0 ? '中性原子 (0)' : `+${ch}` }}
            </UButton>
          </div>
        </div>

        <div class="rounded-xl border border-teal-200 bg-teal-50/70 p-3 dark:border-teal-800/60 dark:bg-teal-950/35">
          <div class="flex flex-wrap items-baseline justify-between gap-2">
            <span class="text-base font-extrabold text-teal-900 dark:text-teal-200">
              {{ selectedMetal.symbol }}{{ selectedCharge > 0 ? `${selectedCharge === 1 ? '' : selectedCharge}⁺` : '' }}
            </span>
            <span class="font-mono text-sm font-bold text-slate-900 dark:text-stone-100">
              {{ ionConfig.configLabel }}
            </span>
          </div>
          <div class="mt-3 flex flex-wrap items-center gap-3">
            <div>
              <div class="mb-1 text-[11px] font-semibold text-slate-600 dark:text-stone-400">3d 軌域</div>
              <div class="flex gap-1">
                <div
                  v-for="box in dBoxes"
                  :key="box.index"
                  class="flex h-8 w-8 items-center justify-center rounded border border-teal-400 bg-white font-mono text-xs font-bold text-teal-700 dark:border-teal-600 dark:bg-stone-900 dark:text-teal-300"
                >
                  {{ box.up ? '↑' : '' }}{{ box.down ? '↓' : '' }}
                </div>
              </div>
            </div>
            <div>
              <div class="mb-1 text-[11px] font-semibold text-slate-600 dark:text-stone-400">4s 軌域</div>
              <div class="flex h-8 w-8 items-center justify-center rounded border border-amber-400 bg-white font-mono text-xs font-bold text-amber-700 dark:border-amber-600 dark:bg-stone-900 dark:text-amber-300">
                {{ ionConfig.sCount >= 1 ? '↑' : '' }}{{ ionConfig.sCount >= 2 ? '↓' : '' }}
              </div>
            </div>
          </div>
          <div class="mt-3 grid grid-cols-2 gap-2 text-xs">
            <div class="rounded-lg bg-white/80 p-2 dark:bg-stone-900/70">
              <div class="text-slate-500 dark:text-stone-400">3d 電子數</div>
              <div class="font-bold text-slate-900 dark:text-stone-100">d{{ ionConfig.dCount }}</div>
            </div>
            <div class="rounded-lg bg-white/80 p-2 dark:bg-stone-900/70">
              <div class="text-slate-500 dark:text-stone-400">自由離子未成對數</div>
              <div class="font-bold text-slate-900 dark:text-stone-100">{{ ionConfig.unpairedFreeIon }} 個</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
