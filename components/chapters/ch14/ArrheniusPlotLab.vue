<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  CH3NC_ARRHENIUS_DATA,
  fitArrheniusPlot,
  arrheniusK,
  arrheniusTwoPointK,
  formatSci
} from '~/utils/ch14Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const eaKj = ref<number>(160)
const log10A = ref<number>(13.6) // CH3NC approx A ~ 4e13 s^-1
const targetTempC = ref<number>(215)
const activePreset = ref<'ch3nc' | 'milk' | 'custom'>('ch3nc')

const freqA = computed(() => Math.pow(10, log10A.value))
const ch3ncFit = fitArrheniusPlot(CH3NC_ARRHENIUS_DATA)

function loadCh3nc() {
  activePreset.value = 'ch3nc'
  eaKj.value = 160
  log10A.value = Number(Math.log10(ch3ncFit.freqA).toFixed(2))
  targetTempC.value = 215
  emit('complete')
}

function loadMilk() {
  activePreset.value = 'milk'
  eaKj.value = 79
  log10A.value = 13.0
  targetTempC.value = 25
  emit('complete')
}

function onSlide() {
  activePreset.value = 'custom'
  emit('complete')
}

// Temperature window for plotting
const tMinK = computed(() => (activePreset.value === 'milk' ? 270 : 420))
const tMaxK = computed(() => (activePreset.value === 'milk' ? 330 : 540))
const targetTempK = computed(() => targetTempC.value + 273.15)
const currentK = computed(() => arrheniusK(freqA.value, eaKj.value, targetTempK.value))

// Two-point quick comparison
const t1K = ref<number>(462.9)
const t2K = ref<number>(430.0)
const k1Ref = ref<number>(2.52e-5)
const predictedK2 = computed(() => arrheniusTwoPointK(k1Ref.value, t1K.value, t2K.value, eaKj.value))

// Left SVG: k vs T
const pad = { left: 52, right: 16, top: 18, bottom: 38 }
const vbW = 360
const vbH = 230
const pW = vbW - pad.left - pad.right
const pH = vbH - pad.top - pad.bottom

const kSamples = computed(() => {
  const arr: { tK: number; k: number; invT: number; lnK: number }[] = []
  const n = 40
  for (let i = 0; i <= n; i++) {
    const tK = tMinK.value + ((tMaxK.value - tMinK.value) * i) / n
    const k = arrheniusK(freqA.value, eaKj.value, tK)
    arr.push({ tK, k, invT: 1 / tK, lnK: Math.log(Math.max(k, 1e-40)) })
  }
  return arr
})

const maxK = computed(() => Math.max(...kSamples.value.map((s) => s.k), 1e-12))
const xT = (tK: number) => pad.left + ((tK - tMinK.value) / (tMaxK.value - tMinK.value)) * pW
const yK = (k: number) => pad.top + (1 - k / (maxK.value * 1.08)) * pH

const kCurvePath = computed(() =>
  kSamples.value.map((s, i) => `${i === 0 ? 'M' : 'L'} ${xT(s.tK).toFixed(1)} ${yK(s.k).toFixed(1)}`).join(' ')
)

// Right SVG: ln k vs 1/T
const invMin = computed(() => 1 / tMaxK.value)
const invMax = computed(() => 1 / tMinK.value)
const lnMin = computed(() => Math.min(...kSamples.value.map((s) => s.lnK)))
const lnMax = computed(() => Math.max(...kSamples.value.map((s) => s.lnK)))

const xInv = (invT: number) => pad.left + ((invT - invMin.value) / (invMax.value - invMin.value)) * pW
const yLn = (lnK: number) => {
  const span = Math.max(lnMax.value - lnMin.value, 0.5)
  return pad.top + (1 - (lnK - lnMin.value) / span) * pH
}

const lnLinePath = computed(() => {
  const first = kSamples.value[0]!
  const last = kSamples.value[kSamples.value.length - 1]!
  return `M ${xInv(first.invT).toFixed(1)} ${yLn(first.lnK).toFixed(1)} L ${xInv(last.invT).toFixed(1)} ${yLn(last.lnK).toFixed(1)}`
})

const slopeK = computed(() => -(eaKj.value * 1000) / 8.314)
</script>

<template>
  <section
    id="sec-arrhenius"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="warning" variant="subtle" size="xs">定量預測 · 溫度與速率常數</UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-1">
          阿瑞尼斯方程式與活化能圖解法
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="loadCh3nc">
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 冰箱為什麼能讓牛奶多保存十倍久？
      </div>
      生乳在室溫 25 °C 下約 6 小時就會變酸，但放進 5 °C 冰箱卻能撐到 60 小時——僅僅降溫 20 °C，反應速率常數 k 就掉了十倍！阿瑞尼斯把這條陡峭的指數曲線取自然對數：<strong>ln k = −(E<sub>a</sub>/R)(1/T) + ln A</strong>。只要把 ln k 對 1/T 作圖，就能從直線斜率直接算出反應的活化能 E<sub>a</sub>。
    </div>

    <!-- Preset buttons & controls -->
    <div class="mt-4 flex flex-wrap gap-2">
      <UButton size="xs" :color="activePreset === 'ch3nc' ? 'warning' : 'neutral'" :variant="activePreset === 'ch3nc' ? 'solid' : 'soft'" @click="loadCh3nc">
        異腈重排（CH₃NC, Eₐ = 160 kJ/mol）
      </UButton>
      <UButton size="xs" :color="activePreset === 'milk' ? 'primary' : 'neutral'" :variant="activePreset === 'milk' ? 'solid' : 'soft'" @click="loadMilk">
        生乳變酸（Eₐ ≈ 79 kJ/mol）
      </UButton>
    </div>

    <div class="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4">
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="font-medium text-amber-700 dark:text-amber-400">活化能 E<sub>a</sub></span>
          <span class="font-mono font-bold">{{ eaKj }} kJ/mol</span>
        </div>
        <USlider v-model="eaKj" :min="40" :max="200" :step="2" color="warning" @update:model-value="onSlide" />
      </div>
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="font-medium text-teal-700 dark:text-teal-400">頻率因子 log<sub>10</sub>(A)</span>
          <span class="font-mono font-bold">{{ log10A.toFixed(1) }}</span>
        </div>
        <USlider v-model="log10A" :min="8" :max="16" :step="0.2" color="primary" @update:model-value="onSlide" />
      </div>
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="font-medium text-rose-700 dark:text-rose-400">觀察溫度 T</span>
          <span class="font-mono font-bold">{{ targetTempC }} °C ({{ targetTempK.toFixed(0) }} K)</span>
        </div>
        <USlider
          v-model="targetTempC"
          :min="Math.round(tMinK - 273)"
          :max="Math.round(tMaxK - 273)"
          :step="1"
          color="error"
          @update:model-value="onSlide"
        />
      </div>
    </div>

    <!-- Dual SVGs -->
    <div class="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3">
        <div class="text-xs font-semibold text-slate-700 dark:text-stone-200 mb-1">非線性圖：k vs. T（指數飆升）</div>
        <svg :viewBox="`0 0 ${vbW} ${vbH}`" class="w-full h-auto max-w-full select-none" role="img" aria-label="速率常數隨溫度指數上升曲線">
          <line :x1="pad.left" :y1="vbH - pad.bottom" :x2="vbW - pad.right" :y2="vbH - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.4" />
          <line :x1="pad.left" :y1="pad.top" :x2="pad.left" :y2="vbH - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.4" />
          <text :x="pad.left + pW / 2" :y="vbH - 8" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)">溫度 T (K)</text>
          <text x="15" :y="pad.top + pH / 2" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)" :transform="`rotate(-90 15 ${pad.top + pH / 2})`">k (s⁻¹)</text>

          <path :d="kCurvePath" fill="none" stroke="#e11d48" stroke-width="2.4" />
          <g v-if="activePreset === 'ch3nc'">
            <circle
              v-for="pt in CH3NC_ARRHENIUS_DATA"
              :key="pt.tempK"
              :cx="xT(pt.tempK)"
              :cy="yK(pt.k)"
              r="3.8"
              fill="#0d9488"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="1.2"
            />
          </g>
          <circle
            v-if="targetTempK >= tMinK && targetTempK <= tMaxK"
            :cx="xT(targetTempK)"
            :cy="yK(currentK)"
            r="5"
            fill="#d97706"
            stroke="var(--chem-svg-point-stroke)"
            stroke-width="1.5"
          />
        </svg>
      </div>

      <div class="min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3">
        <div class="text-xs font-semibold text-slate-700 dark:text-stone-200 mb-1">阿瑞尼斯直線：ln k vs. 1/T</div>
        <svg :viewBox="`0 0 ${vbW} ${vbH}`" class="w-full h-auto max-w-full select-none" role="img" aria-label="ln k對1/T阿瑞尼斯直線圖">
          <line :x1="pad.left" :y1="vbH - pad.bottom" :x2="vbW - pad.right" :y2="vbH - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.4" />
          <line :x1="pad.left" :y1="pad.top" :x2="pad.left" :y2="vbH - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.4" />
          <text :x="pad.left + pW / 2" :y="vbH - 8" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)">1/T (K⁻¹)</text>
          <text x="15" :y="pad.top + pH / 2" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)" :transform="`rotate(-90 15 ${pad.top + pH / 2})`">ln k</text>

          <path :d="lnLinePath" fill="none" stroke="#0d9488" stroke-width="2.4" />
          <g v-if="activePreset === 'ch3nc'">
            <circle
              v-for="pt in ch3ncFit.points"
              :key="`ln-${pt.tempK}`"
              :cx="xInv(pt.x)"
              :cy="yLn(pt.y)"
              r="3.8"
              fill="#d97706"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="1.2"
            />
          </g>
          <text x="200" y="42" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">
            斜率 = −Eₐ/R = {{ slopeK.toFixed(0) }} K
          </text>
        </svg>
      </div>
    </div>

    <!-- Two-point calculator summary -->
    <div class="mt-4 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
      <div class="space-y-2 min-w-0">
        <div class="text-xs font-bold text-slate-800 dark:text-stone-100">兩點式預測：ln(k₁/k₂) = (Eₐ/R)(1/T₂ − 1/T₁)</div>
        <div class="text-xs text-slate-600 dark:text-stone-300 leading-relaxed">
          以基準點 T₁ = {{ t1K }} K、k₁ = {{ formatSci(k1Ref, 3) }} s⁻¹ 與目前 Eₐ = <strong>{{ eaKj }} kJ/mol</strong> 計算，若將溫度切換至 <strong>T₂</strong>：
        </div>
        <USlider v-model="t2K" :min="380" :max="560" :step="2" color="primary" @update:model-value="emit('complete')" />
      </div>
      <div class="rounded-lg bg-teal-50/60 dark:bg-teal-950/35 border border-teal-200 dark:border-teal-800/60 p-3 text-center">
        <div class="text-xs text-slate-600 dark:text-stone-300">在 T₂ = {{ t2K.toFixed(1) }} K 的預測速率常數</div>
        <div class="mt-1 text-lg sm:text-xl font-bold text-teal-800 dark:text-teal-300 font-mono">
          {{ formatSci(predictedK2, 2) }} s⁻¹
        </div>
      </div>
    </div>
  </section>
</template>
