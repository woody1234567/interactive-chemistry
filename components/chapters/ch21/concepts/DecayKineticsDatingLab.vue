<script setup lang="ts">
import {
  curieToBecquerel,
  decayConstantFromHalfLife,
  generateDecayCurvePoints,
  radiocarbonAge,
  RADIOISOTOPE_PRESETS,
  remainingAmount,
  uraniumLeadRockAge
} from '~/utils/ch21Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeTab = ref<'decay' | 'dating'>('decay')
const selectedIsoId = ref<string>('sr90')
const initialMassG = ref<number>(10.0)
const elapsedTime = ref<number>(28.8)

// Dating tab states
const c14RatioPct = ref<number>(50)
const pb206PerMgU238 = ref<number>(0.257)
const activityMCi = ref<number>(4.0)

const activeIso = computed(
  () => RADIOISOTOPE_PRESETS.find((i) => i.id === selectedIsoId.value) ?? RADIOISOTOPE_PRESETS[0]!
)

const decayConstant = computed(() => decayConstantFromHalfLife(activeIso.value.halfLife))
const currentMassG = computed(() =>
  remainingAmount(initialMassG.value, activeIso.value.halfLife, elapsedTime.value)
)
const remainingFraction = computed(() =>
  initialMassG.value > 0 ? currentMassG.value / initialMassG.value : 0
)
const halfLivesPassed = computed(() => elapsedTime.value / activeIso.value.halfLife)
const remainingCells = computed(() => Math.round(remainingFraction.value * 100))

// SVG Curve
const svgW = 380
const svgH = 220
const padL = 46
const padR = 16
const padT = 16
const padB = 34

function xOf(t: number) {
  return padL + (t / activeIso.value.maxTime) * (svgW - padL - padR)
}

function yOf(mass: number) {
  return svgH - padB - (mass / initialMassG.value) * (svgH - padT - padB)
}

const curvePath = computed(() => {
  const pts = generateDecayCurvePoints(initialMassG.value, activeIso.value.halfLife, activeIso.value.maxTime, 48)
  return `M ${pts.map((p) => `${xOf(p.t).toFixed(1)},${yOf(p.amount).toFixed(1)}`).join(' L ')}`
})

// Dating calculations
const c14AgeYr = computed(() => radiocarbonAge(c14RatioPct.value, 100, 5700))
const rockResult = computed(() => uraniumLeadRockAge(1.0, pb206PerMgU238.value, 4.5e9))
const activityBq = computed(() => curieToBecquerel(activityMCi.value * 1e-3))

function selectIso(id: string) {
  selectedIsoId.value = id
  elapsedTime.value = activeIso.value.halfLife
  emit('complete')
}

function resetLab() {
  activeTab.value = 'decay'
  selectedIsoId.value = 'sr90'
  initialMassG.value = 10.0
  elapsedTime.value = 28.8
  c14RatioPct.value = 50
  pb206PerMgU238.value = 0.257
  activityMCi.value = 4.0
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <!-- Header -->
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="warning" variant="subtle" size="xs">21-4 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">
            First-Order Decay Kinetics &amp; Radiometric Dating
          </span>
        </div>
        <h2 class="mt-1 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
          半衰期指數衰變與放射性定年（¹⁴C / ²³⁸U）計算機
        </h2>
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

    <!-- Self-contained Story -->
    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-amber-950/30 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold tracking-wider text-amber-800 uppercase dark:text-amber-300">
        背景故事 · 原子核裡永不失準的自然時鐘
      </div>
      每一種放射性核種都有專屬於自己的<strong>半衰期（Half-life, t₁/₂）</strong>——無論放到高溫沙漠或深海冰層，每經過一個半衰期，未衰變原子核數量就精準減半。這項不受外界干擾的<strong>一級動力學</strong>特性，讓考古學家能用碳-14（t₁/₂ = 5700 年）測定古木與織品年代，也讓地質學家用鈾-238／鉛-206（t₁/₂ = 45 億年）推算出地球岩石的真實年齡！
    </div>

    <!-- Mode Switch -->
    <div class="flex flex-wrap gap-2">
      <UButton
        size="xs"
        :color="activeTab === 'decay' ? 'primary' : 'neutral'"
        :variant="activeTab === 'decay' ? 'solid' : 'outline'"
        icon="i-lucide-trending-down"
        @click="activeTab = 'decay'; emit('complete')"
      >
        模式一：半衰期曲線與 10×10 殘留格網
      </UButton>
      <UButton
        size="xs"
        :color="activeTab === 'dating' ? 'primary' : 'neutral'"
        :variant="activeTab === 'dating' ? 'solid' : 'outline'"
        icon="i-lucide-hourglass"
        @click="activeTab = 'dating'; emit('complete')"
      >
        模式二：碳-14 / 鈾鉛定年與活度換算（Bq ↔ Ci）
      </UButton>
    </div>

    <!-- TAB 1: Decay Curve -->
    <div v-if="activeTab === 'decay'" class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <div class="min-w-0 space-y-4 lg:col-span-5">
        <div class="flex flex-wrap gap-1.5">
          <UButton
            v-for="iso in RADIOISOTOPE_PRESETS"
            :key="iso.id"
            size="xs"
            :color="selectedIsoId === iso.id ? 'secondary' : 'neutral'"
            :variant="selectedIsoId === iso.id ? 'solid' : 'outline'"
            @click="selectIso(iso.id)"
          >
            {{ iso.symbol }} ({{ iso.halfLife }} {{ iso.unitZh }})
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-3">
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="text-slate-600 dark:text-stone-400">經過時間 t</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">
                {{ elapsedTime.toFixed(1) }} {{ activeIso.unitZh }}（{{ halfLivesPassed.toFixed(2) }} 個半衰期）
              </span>
            </div>
            <input
              v-model.number="elapsedTime"
              type="range"
              min="0"
              :max="activeIso.maxTime"
              :step="activeIso.maxTime / 100"
              class="chem-slider"
              @input="emit('complete')"
            >
          </div>

          <div class="grid grid-cols-2 gap-2 pt-2 border-t border-stone-200 dark:border-stone-700">
            <div class="rounded-lg bg-white p-2.5 dark:bg-stone-900 border border-stone-200 dark:border-stone-700">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">殘留質量 Nₜ</div>
              <div class="font-mono text-base font-extrabold text-amber-700 dark:text-amber-300">
                {{ currentMassG.toFixed(2) }} g
              </div>
              <div class="text-[11px] text-slate-500 dark:text-stone-400">
                （剩餘 {{ (remainingFraction * 100).toFixed(1) }}%）
              </div>
            </div>
            <div class="rounded-lg bg-white p-2.5 dark:bg-stone-900 border border-stone-200 dark:border-stone-700">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">衰變常數 k</div>
              <div class="font-mono text-sm font-extrabold text-teal-700 dark:text-teal-300">
                {{ decayConstant.toExponential(2) }}
              </div>
              <div class="text-[11px] text-slate-500 dark:text-stone-400">
                {{ activeIso.unitZh }}⁻¹
              </div>
            </div>
          </div>
        </div>

        <!-- 10x10 Grid Visualization -->
        <div class="rounded-xl border border-stone-200 bg-stone-50/50 p-3 dark:border-stone-800 dark:bg-stone-800/40 space-y-2">
          <div class="flex items-center justify-between text-xs">
            <span class="font-bold text-slate-700 dark:text-stone-200">10×10 樣品核種剩餘示意</span>
            <span class="font-mono text-teal-700 dark:text-teal-300 font-semibold">
              {{ remainingCells }} / 100 未衰變
            </span>
          </div>
          <div class="grid grid-cols-10 gap-1 max-w-[220px] mx-auto">
            <div
              v-for="idx in 100"
              :key="idx"
              class="aspect-square rounded-xs transition-colors"
              :class="
                idx <= remainingCells
                  ? 'bg-teal-500 dark:bg-teal-400'
                  : 'bg-stone-200 dark:bg-stone-700'
              "
            />
          </div>
          <p class="text-xs text-slate-600 dark:text-stone-400">
            {{ activeIso.useZh }}
          </p>
        </div>
      </div>

      <!-- Right: SVG Decay Curve -->
      <div class="min-w-0 space-y-3 lg:col-span-7">
        <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 dark:border-stone-800 dark:bg-stone-800/40">
          <svg
            :viewBox="`0 0 ${svgW} ${svgH}`"
            class="h-auto w-full max-w-full select-none"
            role="img"
            aria-label="Exponential radioactive decay curve"
          >
            <!-- Grid -->
            <g stroke="var(--chem-svg-grid)" stroke-width="1">
              <line v-for="frac in [0.25, 0.5, 0.75, 1]" :key="`g-${frac}`" :x1="padL" :y1="yOf(initialMassG * frac)" :x2="svgW - padR" :y2="yOf(initialMassG * frac)" />
            </g>

            <!-- Half-life markers -->
            <g v-for="k in [1, 2, 3]" :key="`hl-${k}`">
              <template v-if="k * activeIso.halfLife <= activeIso.maxTime">
                <line
                  :x1="xOf(k * activeIso.halfLife)"
                  :y1="yOf(initialMassG * Math.pow(0.5, k))"
                  :x2="xOf(k * activeIso.halfLife)"
                  :y2="svgH - padB"
                  stroke="#d97706"
                  stroke-width="1"
                  stroke-dasharray="3 3"
                />
                <circle
                  :cx="xOf(k * activeIso.halfLife)"
                  :cy="yOf(initialMassG * Math.pow(0.5, k))"
                  r="3.5"
                  fill="#d97706"
                />
              </template>
            </g>

            <!-- Exponential Curve -->
            <path :d="curvePath" fill="none" stroke="#0d9488" stroke-width="2.6" />

            <!-- Current Time Point -->
            <line
              :x1="xOf(elapsedTime)"
              :y1="yOf(currentMassG)"
              :x2="xOf(elapsedTime)"
              :y2="svgH - padB"
              stroke="#e11d48"
              stroke-width="1.3"
              stroke-dasharray="4 3"
            />
            <circle
              :cx="xOf(elapsedTime)"
              :cy="yOf(currentMassG)"
              r="5.5"
              fill="#e11d48"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="2"
            />

            <!-- Axes -->
            <line :x1="padL" :y1="padT" :x2="padL" :y2="svgH - padB" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line :x1="padL" :y1="svgH - padB" :x2="svgW - padR" :y2="svgH - padB" stroke="var(--chem-svg-axis)" stroke-width="1.5" />

            <!-- Labels -->
            <g class="fill-slate-600 dark:fill-stone-400 text-[10px]" text-anchor="end">
              <text :x="padL - 6" :y="yOf(10) + 4">10.0</text>
              <text :x="padL - 6" :y="yOf(5) + 4">5.0</text>
              <text :x="padL - 6" :y="yOf(2.5) + 4">2.5</text>
              <text :x="padL - 6" :y="yOf(0) + 4">0</text>
            </g>
            <text
              :x="14"
              :y="(padT + svgH - padB) / 2"
              :transform="`rotate(-90, 14, ${(padT + svgH - padB) / 2})`"
              text-anchor="middle"
              class="fill-slate-600 dark:fill-stone-400 text-[11px] font-bold"
            >
              殘留質量 (g)
            </text>
            <text :x="(padL + svgW - padR) / 2" :y="svgH - 6" text-anchor="middle" class="fill-slate-600 dark:fill-stone-400 text-[11px] font-bold">
              時間 t（{{ activeIso.unitZh }}）
            </text>
          </svg>
        </div>

        <div class="rounded-xl border border-stone-200 bg-stone-50/60 p-3.5 text-xs font-mono text-slate-700 dark:border-stone-800 dark:bg-stone-800/40 dark:text-stone-300">
          一級衰變方程式：ln(Nₜ / N₀) = −kt，且 k = 0.693 / t₁/₂
        </div>
      </div>
    </div>

    <!-- TAB 2: Dating & Activity -->
    <div v-else class="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <!-- C-14 Radiocarbon Dating -->
      <div class="min-w-0 rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-3">
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold text-slate-800 dark:text-stone-100">一、碳-14 考古定年（t₁/₂ = 5700 年）</span>
          <UBadge color="warning" variant="subtle" size="xs">≤ 50,000 年</UBadge>
        </div>
        <div class="space-y-1.5">
          <div class="flex items-center justify-between text-xs">
            <span class="text-slate-600 dark:text-stone-400">古物殘留 ¹⁴C 活度（相對現代生物）</span>
            <span class="font-mono font-bold text-amber-700 dark:text-amber-300">{{ c14RatioPct }}%</span>
          </div>
          <input
            v-model.number="c14RatioPct"
            type="range"
            min="2"
            max="98"
            step="1"
            class="chem-slider-amber"
            @input="emit('complete')"
          >
        </div>
        <div class="rounded-lg bg-white p-3 dark:bg-stone-900 border border-stone-200 dark:border-stone-700">
          <div class="text-[11px] text-slate-500 dark:text-stone-400">推算有機古物年代</div>
          <div class="font-mono text-xl font-extrabold text-teal-700 dark:text-teal-300">
            約 {{ Math.round(c14AgeYr).toLocaleString() }} 年前
          </div>
        </div>
      </div>

      <!-- U-238 / Pb-206 Rock Dating + Activity Converter -->
      <div class="min-w-0 space-y-4">
        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-3">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-slate-800 dark:text-stone-100">二、²³⁸U / ²⁰⁶Pb 岩石定年</span>
            <UBadge color="primary" variant="subtle" size="xs">t₁/₂ = 4.5 × 10⁹ 年</UBadge>
          </div>
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="text-slate-600 dark:text-stone-400">每 1.000 mg ²³⁸U 含有的 ²⁰⁶Pb 質量</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ pb206PerMgU238.toFixed(3) }} mg</span>
            </div>
            <input
              v-model.number="pb206PerMgU238"
              type="range"
              min="0.05"
              max="0.80"
              step="0.01"
              class="chem-slider"
              @input="emit('complete')"
            >
          </div>
          <div class="grid grid-cols-2 gap-2">
            <div class="rounded-lg bg-white p-2.5 dark:bg-stone-900 border border-stone-200 dark:border-stone-700">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">換算原始 ²³⁸U</div>
              <div class="font-mono text-sm font-bold text-slate-900 dark:text-stone-100">
                {{ rockResult.originalU238Mg.toFixed(3) }} mg
              </div>
            </div>
            <div class="rounded-lg bg-white p-2.5 dark:bg-stone-900 border border-stone-200 dark:border-stone-700">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">推算岩石年齡</div>
              <div class="font-mono text-sm font-extrabold text-emerald-700 dark:text-emerald-300">
                {{ (rockResult.ageYr / 1e9).toFixed(2) }} × 10⁹ 年
              </div>
            </div>
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-2">
          <div class="flex items-center justify-between text-xs">
            <span class="font-bold text-slate-700 dark:text-stone-200">三、活度單位換算（1 Ci = 3.7 × 10¹⁰ Bq）</span>
            <span class="font-mono font-bold text-amber-700 dark:text-amber-300">{{ activityMCi.toFixed(1) }} mCi</span>
          </div>
          <input
            v-model.number="activityMCi"
            type="range"
            min="0.5"
            max="20"
            step="0.5"
            class="chem-slider-amber"
            @input="emit('complete')"
          >
          <div class="text-xs font-mono text-slate-700 dark:text-stone-300">
            = <strong class="text-teal-700 dark:text-teal-300">{{ activityBq.toExponential(2) }} Bq</strong>（每秒蛻變次數）
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
