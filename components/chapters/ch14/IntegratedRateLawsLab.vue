<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  INTEGRATED_DATASETS,
  transformPointsForOrder,
  linearRegression,
  concAtTime,
  timeToReachConc,
  formatSci,
  type PlotTransform
} from '~/utils/ch14Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const selectedDatasetId = ref<string>('ch3nc-1st')
const plotTransform = ref<PlotTransform>('first')

const dataset = computed(
  () => INTEGRATED_DATASETS.find((d) => d.id === selectedDatasetId.value) ?? INTEGRATED_DATASETS[0]!
)

function selectDataset(id: string) {
  selectedDatasetId.value = id
  emit('complete')
}

const transformedPts = computed(() =>
  transformPointsForOrder(dataset.value.points, plotTransform.value)
)
const reg = computed(() => linearRegression(transformedPts.value))
const isLinearMatch = computed(() => reg.value.r2 > 0.998)

const yAxisLabel = computed(() => {
  if (plotTransform.value === 'zero') return `[A] (${dataset.value.concUnit})`
  if (plotTransform.value === 'first') return `ln[A]`
  return `1/[A] (1/${dataset.value.concUnit})`
})

// SVG mapping
const pad = { left: 58, right: 20, top: 20, bottom: 42 }
const vbW = 440
const vbH = 260
const plotW = vbW - pad.left - pad.right
const plotH = vbH - pad.top - pad.bottom

const xMax = computed(() => Math.max(...transformedPts.value.map((p) => p.x), 1))
const yRange = computed(() => {
  const ys = transformedPts.value.map((p) => p.y)
  const minRaw = Math.min(...ys)
  const maxRaw = Math.max(...ys)
  const span = Math.max(maxRaw - minRaw, Math.abs(maxRaw) * 0.1, 1e-4)
  return { min: minRaw - span * 0.12, max: maxRaw + span * 0.12 }
})

const toX = (x: number) => pad.left + (x / xMax.value) * plotW
const toY = (y: number) => pad.top + (1 - (y - yRange.value.min) / (yRange.value.max - yRange.value.min)) * plotH

const yTicks = computed(() => {
  const { min, max } = yRange.value
  const out: number[] = []
  for (let i = 0; i <= 4; i++) out.push(min + ((max - min) * i) / 4)
  return out
})

const xTicks = computed(() => {
  const out: number[] = []
  for (let i = 0; i <= 4; i++) out.push((xMax.value * i) / 4)
  return out
})

const fitLinePts = computed(() => {
  const x1 = 0
  const x2 = xMax.value
  return {
    x1: toX(x1),
    y1: toY(reg.value.slope * x1 + reg.value.intercept),
    x2: toX(x2),
    y2: toY(reg.value.slope * x2 + reg.value.intercept)
  }
})

// ── Insecticide / First-Order Predictor ──
const predTimeYr = ref<number>(1.0)
const predTargetPct = ref<number>(60) // 60% of 5.0e-7 = 3.0e-7

const insecticideC0 = 5.0e-7 // g/cm³
const insecticideK = 1.45 // yr⁻¹

const remainingConc = computed(() => concAtTime(1, insecticideC0, insecticideK, predTimeYr.value))
const timeToTarget = computed(() =>
  timeToReachConc(1, insecticideC0, (insecticideC0 * predTargetPct.value) / 100, insecticideK)
)

function resetDefaults() {
  selectedDatasetId.value = 'ch3nc-1st'
  plotTransform.value = 'first'
  predTimeYr.value = 1.0
  predTargetPct.value = 60
  emit('complete')
}
</script>

<template>
  <section
    id="sec-integrated-rates"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="primary" variant="subtle" size="xs">時間演化 · 積分與線性判別</UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-1">
          零級、一級與二級積分速率定律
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
        背景故事 · 農藥流入湖泊後，何時才會自然降解至安全濃度？
      </div>
      古印度德里的鐵柱歷經一千六百年風吹雨打依然少有鏽蝕，關鍵在於表面形成保護膜大幅減緩了反應隨時間推進的速率。當我們把「濃度–時間」數據做數學變換並分別對時間作圖——<strong>零級看 [A]、一級看 ln[A]、二級看 1/[A]</strong>——只有正確級數的那一張圖會拉成一條筆直的斜線！
    </div>

    <!-- Dataset selector -->
    <div class="mt-4 flex flex-wrap gap-2">
      <UButton
        v-for="ds in INTEGRATED_DATASETS"
        :key="ds.id"
        size="xs"
        :color="selectedDatasetId === ds.id ? 'primary' : 'neutral'"
        :variant="selectedDatasetId === ds.id ? 'solid' : 'soft'"
        @click="selectDataset(ds.id)"
      >
        {{ ds.titleZh }}
      </UButton>
    </div>

    <div class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <!-- Plot selector + SVG -->
      <div class="lg:col-span-7 min-w-0 space-y-3">
        <div class="flex flex-wrap items-center gap-2">
          <UButton
            size="xs"
            :color="plotTransform === 'zero' ? 'primary' : 'neutral'"
            :variant="plotTransform === 'zero' ? 'solid' : 'outline'"
            @click="plotTransform = 'zero'; emit('complete')"
          >
            [A] vs. t（零級）
          </UButton>
          <UButton
            size="xs"
            :color="plotTransform === 'first' ? 'primary' : 'neutral'"
            :variant="plotTransform === 'first' ? 'solid' : 'outline'"
            @click="plotTransform = 'first'; emit('complete')"
          >
            ln[A] vs. t（一級）
          </UButton>
          <UButton
            size="xs"
            :color="plotTransform === 'second' ? 'primary' : 'neutral'"
            :variant="plotTransform === 'second' ? 'solid' : 'outline'"
            @click="plotTransform = 'second'; emit('complete')"
          >
            1/[A] vs. t（二級）
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg
            :viewBox="`0 0 ${vbW} ${vbH}`"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="積分速率定律線性檢驗圖"
          >
            <g v-for="(yt, idx) in yTicks" :key="`yt-${idx}`">
              <line :x1="pad.left" :y1="toY(yt)" :x2="vbW - pad.right" :y2="toY(yt)" stroke="var(--chem-svg-grid)" stroke-width="1" />
              <text :x="pad.left - 6" :y="toY(yt) + 4" text-anchor="end" font-size="11" fill="var(--chem-svg-muted)">
                {{ Math.abs(yt) >= 10 || Math.abs(yt) === 0 ? yt.toFixed(0) : yt.toFixed(2) }}
              </text>
            </g>
            <g v-for="(xt, idx) in xTicks" :key="`xt-${idx}`">
              <line :x1="toX(xt)" :y1="pad.top" :x2="toX(xt)" :y2="vbH - pad.bottom" stroke="var(--chem-svg-grid)" stroke-width="1" />
              <text :x="toX(xt)" :y="vbH - pad.bottom + 16" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
                {{ xt >= 1000 ? `${(xt / 1000).toFixed(0)}k` : xt.toFixed(0) }}
              </text>
            </g>

            <line :x1="pad.left" :y1="vbH - pad.bottom" :x2="vbW - pad.right" :y2="vbH - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line :x1="pad.left" :y1="pad.top" :x2="pad.left" :y2="vbH - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />

            <text :x="pad.left + plotW / 2" :y="vbH - 8" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">
              時間 t ({{ dataset.timeUnit }})
            </text>
            <text
              x="16"
              :y="pad.top + plotH / 2"
              text-anchor="middle"
              font-size="11"
              font-weight="600"
              fill="var(--chem-svg-text)"
              :transform="`rotate(-90 16 ${pad.top + plotH / 2})`"
            >
              {{ yAxisLabel }}
            </text>

            <!-- Best fit dashed line -->
            <line
              :x1="fitLinePts.x1"
              :y1="fitLinePts.y1"
              :x2="fitLinePts.x2"
              :y2="fitLinePts.y2"
              :stroke="isLinearMatch ? '#10b981' : '#f43f5e'"
              stroke-width="2"
              stroke-dasharray="6 4"
            />

            <!-- Data points -->
            <circle
              v-for="(pt, idx) in transformedPts"
              :key="`pt-${idx}`"
              :cx="toX(pt.x)"
              :cy="toY(pt.y)"
              r="4.5"
              :fill="isLinearMatch ? '#059669' : '#0d9488'"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="1.4"
            />
          </svg>
        </div>
      </div>

      <!-- Right: Fit Readout & Reference Table -->
      <div class="lg:col-span-5 min-w-0 space-y-3">
        <div
          class="rounded-xl border p-4 space-y-2"
          :class="isLinearMatch
            ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/35'
            : 'border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40'"
        >
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-bold text-slate-700 dark:text-stone-200">{{ dataset.equation }}</span>
            <UBadge :color="isLinearMatch ? 'success' : 'neutral'" variant="solid" size="xs">
              {{ isLinearMatch ? '線性吻合！' : '非最佳線性' }}
            </UBadge>
          </div>
          <div class="grid grid-cols-2 gap-2 pt-1">
            <div>
              <div class="text-xs text-slate-500 dark:text-stone-400">決定係數 R²</div>
              <div class="text-lg font-bold font-mono" :class="isLinearMatch ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-700 dark:text-stone-200'">
                {{ reg.r2.toFixed(5) }}
              </div>
            </div>
            <div>
              <div class="text-xs text-slate-500 dark:text-stone-400">迴歸斜率</div>
              <div class="text-sm sm:text-base font-bold font-mono text-slate-800 dark:text-stone-100">
                {{ formatSci(reg.slope, 3) }}
              </div>
            </div>
          </div>
          <p v-if="isLinearMatch" class="text-xs text-slate-700 dark:text-stone-300 pt-1 leading-relaxed">
            {{ dataset.insightZh }}
          </p>
          <p v-else class="text-xs text-slate-500 dark:text-stone-400 pt-1">
            數據點明顯偏離虛線！試著切換另外兩種座標變換，找出 R² 最接近 1.000 的那一張圖。
          </p>
        </div>

        <!-- Integrated Rate Summary Table -->
        <div class="w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
          <table class="w-full text-xs text-left border-collapse">
            <thead class="bg-stone-100 dark:bg-stone-800 text-slate-700 dark:text-stone-200">
              <tr>
                <th class="px-2.5 py-2 font-semibold">級數</th>
                <th class="px-2.5 py-2 font-semibold whitespace-nowrap">積分方程式</th>
                <th class="px-2.5 py-2 font-semibold">直線斜率</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-200 dark:divide-stone-800 bg-white dark:bg-stone-900">
              <tr>
                <td class="px-2.5 py-1.5 font-medium">零級</td>
                <td class="px-2.5 py-1.5 font-mono whitespace-nowrap">[A]<sub>t</sub> = −kt + [A]<sub>0</sub></td>
                <td class="px-2.5 py-1.5 font-mono">−k</td>
              </tr>
              <tr>
                <td class="px-2.5 py-1.5 font-medium">一級</td>
                <td class="px-2.5 py-1.5 font-mono whitespace-nowrap">ln[A]<sub>t</sub> = −kt + ln[A]<sub>0</sub></td>
                <td class="px-2.5 py-1.5 font-mono">−k</td>
              </tr>
              <tr>
                <td class="px-2.5 py-1.5 font-medium">二級</td>
                <td class="px-2.5 py-1.5 font-mono whitespace-nowrap">1/[A]<sub>t</sub> = kt + 1/[A]<sub>0</sub></td>
                <td class="px-2.5 py-1.5 font-mono">+k</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- First-order lake pesticide predictor -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3.5 space-y-2.5">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-100">
            一級湖泊殺蟲劑降解預測（k = 1.45 yr⁻¹，初始 5.0 × 10⁻⁷ g/cm³）
          </div>
          <div>
            <div class="flex justify-between text-xs mb-1">
              <span class="text-slate-600 dark:text-stone-400">經過時間 t</span>
              <span class="font-mono font-semibold text-teal-700 dark:text-teal-400">{{ predTimeYr.toFixed(2) }} yr</span>
            </div>
            <USlider v-model="predTimeYr" :min="0.1" :max="3.0" :step="0.05" color="primary" @update:model-value="emit('complete')" />
            <div class="mt-1 text-xs text-slate-600 dark:text-stone-300">
              殘留濃度：<strong class="font-mono">{{ formatSci(remainingConc, 2) }} g/cm³</strong>
            </div>
          </div>
          <div class="pt-2 border-t border-stone-200 dark:border-stone-700">
            <div class="flex justify-between text-xs mb-1">
              <span class="text-slate-600 dark:text-stone-400">欲降至初始濃度的</span>
              <span class="font-mono font-semibold text-amber-700 dark:text-amber-400">{{ predTargetPct }}%</span>
            </div>
            <USlider v-model="predTargetPct" :min="10" :max="90" :step="5" color="warning" @update:model-value="emit('complete')" />
            <div class="mt-1 text-xs text-slate-600 dark:text-stone-300">
              所需時間：<strong class="font-mono">{{ timeToTarget.toFixed(2) }} yr</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
