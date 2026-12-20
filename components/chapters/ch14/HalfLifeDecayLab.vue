<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  HALF_LIFE_REAL_WORLD_PRESETS,
  concAtTime,
  halfLife,
  successiveHalfLives,
  type ReactionOrder
} from '~/utils/ch14Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const order = ref<ReactionOrder>(1)
const c0 = ref<number>(1.0) // normalized initial concentration
const selectedRealId = ref<string>('ch3br')

// Choose k so that baseline first half-life at c0=1.0 is always 1.0 time unit for crystal-clear comparison
const kForComparison = computed(() => {
  if (order.value === 0) return 0.5 // t1/2 = c0 / (2k) = 1.0 when c0 = 1.0
  if (order.value === 1) return Math.LN2 // t1/2 = 0.693/k = 1.0
  return 1.0 // t1/2 = 1/(k*c0) = 1.0 when c0 = 1.0
})

const currentFirstHalfLife = computed(() => halfLife(order.value, kForComparison.value, c0.value))
const steps = computed(() => successiveHalfLives(order.value, kForComparison.value, c0.value, 3))

const tMax = computed(() => Math.max(4.5, steps.value[2]!.cumulativeTime * 1.08))
const yMax = computed(() => Math.max(1.1, c0.value * 1.08))

const pad = { left: 52, right: 18, top: 20, bottom: 42 }
const vbW = 440
const vbH = 260
const plotW = vbW - pad.left - pad.right
const plotH = vbH - pad.top - pad.bottom

const toX = (t: number) => pad.left + (Math.min(t, tMax.value) / tMax.value) * plotW
const toY = (c: number) => pad.top + (1 - c / yMax.value) * plotH

const decayPath = computed(() => {
  const pts: string[] = []
  const n = 90
  for (let i = 0; i <= n; i++) {
    const t = (tMax.value * i) / n
    const c = concAtTime(order.value, c0.value, kForComparison.value, t)
    pts.push(`${i === 0 ? 'M' : 'L'} ${toX(t).toFixed(1)} ${toY(c).toFixed(1)}`)
  }
  return pts.join(' ')
})

const activeReal = computed(
  () => HALF_LIFE_REAL_WORLD_PRESETS.find((p) => p.id === selectedRealId.value) ?? HALF_LIFE_REAL_WORLD_PRESETS[0]!
)

const orderFormula = computed(() => {
  if (order.value === 0) return 't₁/₂ = [A]₀ / (2k)'
  if (order.value === 1) return 't₁/₂ = ln(2) / k ≈ 0.693 / k'
  return 't₁/₂ = 1 / (k[A]₀)'
})

const orderBehavior = computed(() => {
  if (order.value === 0) return '初始濃度越低，半衰期越短（每輪減半：t₁ → ½t₁ → ¼t₁）'
  if (order.value === 1) return '與初始濃度完全無關！每一輪半衰期永遠固定相等。'
  return '初始濃度越低，半衰期越長（每輪加倍：t₁ → 2t₁ → 4t₁）'
})

function resetDefaults() {
  order.value = 1
  c0.value = 1.0
  selectedRealId.value = 'ch3br'
  emit('complete')
}
</script>

<template>
  <section
    id="sec-half-life"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="success" variant="subtle" size="xs">衰變直覺 · 環境與醫藥</UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-1">
          半衰期比較與一級降解應用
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

    <div class="mt-3 rounded-xl border-l-4 border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
        背景故事 · 為什麼只有一級反應的半衰期永遠不變？
      </div>
      曾被廣泛當作農業燻蒸劑的溴甲烷（CH<sub>3</sub>Br）進入低層大氣後，每 <strong>0.8 年</strong>就會自然降解掉一半；臨床使用的抗生素與癌症放射治療同位素也靠「<strong>半衰期（t<sub>1/2</sub>）</strong>」估算留存時間。但這個「每過一樣久就減半」的規則其實只適用於<strong>一級反應</strong>——零級反應會越衰越快、二級反應卻會越拖越久！
    </div>

    <div class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-4">
          <div>
            <div class="text-xs font-medium text-slate-600 dark:text-stone-300 mb-2">切換反應級數觀察半衰期變化</div>
            <div class="flex flex-wrap gap-2">
              <UButton
                size="xs"
                :color="order === 0 ? 'warning' : 'neutral'"
                :variant="order === 0 ? 'solid' : 'soft'"
                @click="order = 0; emit('complete')"
              >
                零級反應
              </UButton>
              <UButton
                size="xs"
                :color="order === 1 ? 'success' : 'neutral'"
                :variant="order === 1 ? 'solid' : 'soft'"
                @click="order = 1; emit('complete')"
              >
                一級反應
              </UButton>
              <UButton
                size="xs"
                :color="order === 2 ? 'primary' : 'neutral'"
                :variant="order === 2 ? 'solid' : 'soft'"
                @click="order = 2; emit('complete')"
              >
                二級反應
              </UButton>
            </div>
          </div>

          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm mb-1.5">
              <span class="font-medium text-slate-700 dark:text-stone-200">改變初始濃度 [A]<sub>0</sub></span>
              <UBadge color="primary" variant="subtle" size="xs">{{ c0.toFixed(1) }} M</UBadge>
            </div>
            <USlider v-model="c0" :min="0.4" :max="1.6" :step="0.2" color="primary" @update:model-value="emit('complete')" />
            <div class="mt-1 text-xs text-slate-500 dark:text-stone-400">
              第一輪 t<sub>1/2</sub>：<strong class="font-mono text-slate-800 dark:text-stone-100">{{ currentFirstHalfLife.toFixed(2) }}</strong>（相對時間單位）
            </div>
          </div>

          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-3 space-y-1">
            <div class="font-mono text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-400">{{ orderFormula }}</div>
            <div class="text-xs text-slate-600 dark:text-stone-300">{{ orderBehavior }}</div>
          </div>
        </div>

        <!-- Successive steps table -->
        <div class="w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
          <table class="w-full text-xs text-left border-collapse">
            <thead class="bg-stone-100 dark:bg-stone-800 text-slate-700 dark:text-stone-200">
              <tr>
                <th class="px-2.5 py-2 font-semibold">輪次</th>
                <th class="px-2.5 py-2 font-semibold">剩餘比例</th>
                <th class="px-2.5 py-2 font-semibold">單輪耗時</th>
                <th class="px-2.5 py-2 font-semibold">累計時間</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-200 dark:divide-stone-800 bg-white dark:bg-stone-900">
              <tr v-for="s in steps" :key="s.step">
                <td class="px-2.5 py-1.5 font-medium">第 {{ s.step }} 次</td>
                <td class="px-2.5 py-1.5 font-mono">{{ s.remainingPct }}%</td>
                <td class="px-2.5 py-1.5 font-mono font-semibold text-teal-700 dark:text-teal-400">{{ s.duration.toFixed(2) }}</td>
                <td class="px-2.5 py-1.5 font-mono">{{ s.cumulativeTime.toFixed(2) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="lg:col-span-7 min-w-0 space-y-3">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg :viewBox="`0 0 ${vbW} ${vbH}`" class="w-full h-auto max-w-full select-none" role="img" aria-label="不同級數反應之連續半衰期衰減圖">
            <!-- Axes -->
            <line :x1="pad.left" :y1="vbH - pad.bottom" :x2="vbW - pad.right" :y2="vbH - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line :x1="pad.left" :y1="pad.top" :x2="pad.left" :y2="vbH - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <text :x="pad.left + plotW / 2" :y="vbH - 8" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">
              相對時間 t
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
              [A] (M)
            </text>

            <!-- Step drop guides -->
            <g v-for="s in steps" :key="`hl-${s.step}`">
              <line
                :x1="toX(s.cumulativeTime)"
                :y1="toY(s.cEnd)"
                :x2="toX(s.cumulativeTime)"
                :y2="vbH - pad.bottom"
                stroke="var(--chem-svg-muted)"
                stroke-width="1"
                stroke-dasharray="4 3"
              />
              <line
                :x1="pad.left"
                :y1="toY(s.cEnd)"
                :x2="toX(s.cumulativeTime)"
                :y2="toY(s.cEnd)"
                stroke="var(--chem-svg-grid-slate)"
                stroke-width="1"
                stroke-dasharray="3 3"
              />
              <text
                :x="pad.left - 6"
                :y="toY(s.cEnd) + 4"
                text-anchor="end"
                font-size="11"
                fill="var(--chem-svg-muted)"
              >
                {{ s.remainingPct }}%
              </text>
              <text
                :x="toX(s.cumulativeTime)"
                :y="vbH - pad.bottom + 15"
                text-anchor="middle"
                font-size="11"
                fill="var(--chem-svg-muted)"
              >
                {{ s.cumulativeTime.toFixed(1) }}
              </text>
            </g>

            <!-- Decay curve -->
            <path
              :d="decayPath"
              fill="none"
              :stroke="order === 1 ? '#10b981' : order === 0 ? '#d97706' : '#0d9488'"
              stroke-width="2.5"
            />

            <!-- Half-life markers -->
            <circle
              v-for="s in steps"
              :key="`dot-${s.step}`"
              :cx="toX(s.cumulativeTime)"
              :cy="toY(s.cEnd)"
              r="4.5"
              :fill="order === 1 ? '#10b981' : order === 0 ? '#d97706' : '#0d9488'"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="1.4"
            />
          </svg>
        </div>

        <!-- Real-world first-order cases -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 space-y-2.5">
          <div class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-stone-400">
            真實世界的一級半衰期案例
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="item in HALF_LIFE_REAL_WORLD_PRESETS"
              :key="item.id"
              size="xs"
              :color="selectedRealId === item.id ? 'success' : 'neutral'"
              :variant="selectedRealId === item.id ? 'solid' : 'soft'"
              @click="selectedRealId = item.id; emit('complete')"
            >
              {{ item.nameZh }}
            </UButton>
          </div>
          <div class="rounded-lg bg-emerald-50/50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 p-3 text-xs sm:text-sm text-slate-700 dark:text-stone-300 space-y-1">
            <div class="font-semibold text-emerald-900 dark:text-emerald-200">
              {{ activeReal.nameZh }}（{{ activeReal.formula }}）｜ t<sub>1/2</sub> = {{ activeReal.halfLifeValue }} {{ activeReal.timeUnit }}｜ k = {{ activeReal.k }} {{ activeReal.timeUnit }}⁻¹
            </div>
            <p class="text-xs leading-relaxed">{{ activeReal.contextZh }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
