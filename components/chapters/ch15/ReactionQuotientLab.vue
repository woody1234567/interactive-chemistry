<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  reactionQuotientHaber,
  reactionQuotientHI,
  reactionQuotientCOCl2,
  compareQandK,
  formatK
} from '~/utils/ch15Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const rxnId = ref<'haber' | 'hi' | 'cocl2'>('haber')
const volumeL = ref<number>(1.0)

// Moles sliders (reused cleanly per system)
const n1 = ref<number>(1.0) // N2 | H2 | COCl2
const n2 = ref<number>(2.0) // H2 | I2 | CO
const n3 = ref<number>(2.0) // NH3 | HI | Cl2

function selectReaction(id: 'haber' | 'hi' | 'cocl2') {
  rxnId.value = id
  if (id === 'haber') {
    n1.value = 1.0
    n2.value = 2.0
    n3.value = 2.0
    volumeL.value = 1.0
  } else if (id === 'hi') {
    n1.value = 0.01
    n2.value = 0.03
    n3.value = 0.02
    volumeL.value = 2.0
  } else {
    n1.value = 0.5
    n2.value = 0.005
    n3.value = 0.005
    volumeL.value = 1.0
  }
  emit('complete')
}

const config = computed(() => {
  if (rxnId.value === 'haber') {
    return {
      eq: 'N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)',
      temp: '472 °C',
      k: 0.105,
      deltaN: -2,
      labels: ['N₂', 'H₂', 'NH₃'],
      maxMoles: [3.0, 4.0, 4.0],
      step: 0.1
    }
  }
  if (rxnId.value === 'hi') {
    return {
      eq: 'H₂(g) + I₂(g) ⇌ 2 HI(g)',
      temp: '448 °C',
      k: 50.5,
      deltaN: 0,
      labels: ['H₂', 'I₂', 'HI'],
      maxMoles: [0.05, 0.05, 0.2],
      step: 0.005
    }
  }
  return {
    eq: 'COCl₂(g) ⇌ CO(g) + Cl₂(g)',
    temp: '100 °C',
    k: 2.19e-10,
    deltaN: 1,
    labels: ['COCl₂', 'CO', 'Cl₂'],
    maxMoles: [1.0, 0.02, 0.02],
    step: 0.002
  }
})

const qVal = computed(() => {
  if (rxnId.value === 'haber') return reactionQuotientHaber(n1.value, n2.value, n3.value, volumeL.value)
  if (rxnId.value === 'hi') return reactionQuotientHI(n1.value, n2.value, n3.value, volumeL.value)
  return reactionQuotientCOCl2(n1.value, n2.value, n3.value, volumeL.value)
})

const verdict = computed(() => compareQandK(qVal.value, config.value.k))

// Log bar width normalized between log10(K) - 4 and log10(K) + 4
const barPositions = computed(() => {
  const kLog = Math.log10(config.value.k)
  const qLog = Number.isFinite(qVal.value) && qVal.value > 0 ? Math.log10(qVal.value) : kLog - 4
  const spanMin = kLog - 3.5
  const spanMax = kLog + 3.5
  const pct = (v: number) => Math.max(4, Math.min(96, ((v - spanMin) / (spanMax - spanMin)) * 100))
  return {
    kPct: pct(kLog),
    qPct: pct(qLog)
  }
})

function resetDefaults() {
  selectReaction('haber')
}
</script>

<template>
  <section
    id="sec-reaction-quotient"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="primary" variant="subtle" size="xs">方向預測 · Q 與 K 比較</UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-1">
          反應商 Q：還沒平衡時，反應會往哪邊衝？
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 幫進行緩慢的反應「拍一張即時快照」
      </div>
      如果一個反應慢到看不出變化，我們怎麼知道它已經「到站平衡」，還是正偷偷往左或往右跑？只要抽出樣本測得<strong>當下</strong>各物種濃度，代入與平衡常數完全相同的分數式，就能得到<strong>反應商（Reaction Quotient, Q）</strong>。把 Q 拿去跟目標終點 K 一比，方向立刻水落石出！
    </div>

    <div class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <!-- Controls -->
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-4">
          <div class="flex flex-wrap gap-2">
            <UButton size="xs" :color="rxnId === 'haber' ? 'primary' : 'neutral'" :variant="rxnId === 'haber' ? 'solid' : 'soft'" @click="selectReaction('haber')">
              合成氨 (Δn = −2)
            </UButton>
            <UButton size="xs" :color="rxnId === 'hi' ? 'primary' : 'neutral'" :variant="rxnId === 'hi' ? 'solid' : 'soft'" @click="selectReaction('hi')">
              H₂ + I₂ (Δn = 0)
            </UButton>
            <UButton size="xs" :color="rxnId === 'cocl2' ? 'primary' : 'neutral'" :variant="rxnId === 'cocl2' ? 'solid' : 'soft'" @click="selectReaction('cocl2')">
              光氣分解 (Δn = +1)
            </UButton>
          </div>

          <div>
            <div class="flex justify-between text-xs mb-1">
              <span class="font-medium text-teal-700 dark:text-teal-400">容器體積 V</span>
              <span class="font-mono font-bold">{{ volumeL.toFixed(1) }} L</span>
            </div>
            <USlider v-model="volumeL" :min="0.5" :max="10.0" :step="0.5" color="primary" @update:model-value="emit('complete')" />
          </div>

          <div>
            <div class="flex justify-between text-xs mb-1">
              <span class="font-medium text-slate-700 dark:text-stone-300">{{ config.labels[0] }} 莫耳數（{{ (n1 / volumeL).toFixed(3) }} M）</span>
              <span class="font-mono font-bold">{{ n1.toFixed(3) }} mol</span>
            </div>
            <USlider v-model="n1" :min="0.002" :max="config.maxMoles[0]" :step="config.step" color="neutral" @update:model-value="emit('complete')" />
          </div>

          <div>
            <div class="flex justify-between text-xs mb-1">
              <span class="font-medium text-slate-700 dark:text-stone-300">{{ config.labels[1] }} 莫耳數（{{ (n2 / volumeL).toFixed(3) }} M）</span>
              <span class="font-mono font-bold">{{ n2.toFixed(3) }} mol</span>
            </div>
            <USlider v-model="n2" :min="0.002" :max="config.maxMoles[1]" :step="config.step" color="neutral" @update:model-value="emit('complete')" />
          </div>

          <div>
            <div class="flex justify-between text-xs mb-1">
              <span class="font-medium text-amber-700 dark:text-amber-400">{{ config.labels[2] }} 莫耳數（{{ (n3 / volumeL).toFixed(3) }} M）</span>
              <span class="font-mono font-bold">{{ n3.toFixed(3) }} mol</span>
            </div>
            <USlider v-model="n3" :min="0" :max="config.maxMoles[2]" :step="config.step" color="warning" @update:model-value="emit('complete')" />
          </div>
        </div>
      </div>

      <!-- Visual Comparison -->
      <div class="lg:col-span-7 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="font-mono text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">{{ config.eq }}</div>
            <UBadge color="neutral" variant="soft" size="xs">{{ config.temp }} · Δn = {{ config.deltaN > 0 ? `+${config.deltaN}` : config.deltaN }}</UBadge>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 text-center">
              <div class="text-xs text-slate-500 dark:text-stone-400">當下反應商 Q<sub>c</sub></div>
              <div class="font-mono text-lg sm:text-xl font-bold text-amber-700 dark:text-amber-300">{{ formatK(qVal) }}</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 text-center">
              <div class="text-xs text-slate-500 dark:text-stone-400">平衡常數 K<sub>c</sub></div>
              <div class="font-mono text-lg sm:text-xl font-bold text-teal-700 dark:text-teal-300">{{ formatK(config.k) }}</div>
            </div>
          </div>

          <!-- SVG Log-Scale Bar Comparison -->
          <svg viewBox="0 0 420 115" class="w-full h-auto max-w-full select-none">
            <!-- Axis bar background -->
            <text x="16" y="34" fill="var(--chem-svg-amber-text)" font-size="12" font-weight="700">Q</text>
            <rect x="38" y="20" width="364" height="20" rx="10" fill="var(--chem-svg-grid-slate)" />
            <rect
              x="38"
              y="20"
              :width="Math.max(8, (barPositions.qPct / 100) * 364)"
              height="20"
              rx="10"
              :fill="verdict.direction === 'right' ? '#10b981' : verdict.direction === 'left' ? '#f43f5e' : '#0d9488'"
              style="transition: width 0.25s ease;"
            />

            <text x="16" y="74" fill="var(--chem-svg-teal-text)" font-size="12" font-weight="700">K</text>
            <rect x="38" y="60" width="364" height="20" rx="10" fill="var(--chem-svg-grid-slate)" />
            <rect
              x="38"
              y="60"
              :width="(barPositions.kPct / 100) * 364"
              height="20"
              rx="10"
              fill="#0f766e"
            />
            <!-- Dashed alignment line for K -->
            <line
              :x1="38 + (barPositions.kPct / 100) * 364"
              y1="14"
              :x2="38 + (barPositions.kPct / 100) * 364"
              y2="88"
              stroke="var(--chem-svg-axis)"
              stroke-dasharray="4 3"
              stroke-width="1.5"
            />
            <text :x="38 + (barPositions.kPct / 100) * 364" y="104" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11">
              目標平衡點 (對數尺度)
            </text>
          </svg>

          <!-- Verdict Card -->
          <div
            class="rounded-xl border p-4 text-xs sm:text-sm space-y-1"
            :class="verdict.direction === 'right'
              ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50/60 dark:bg-emerald-950/35 text-emerald-900 dark:text-emerald-200'
              : verdict.direction === 'left'
                ? 'border-rose-300 dark:border-rose-700 bg-rose-50/60 dark:bg-rose-950/35 text-rose-900 dark:text-rose-200'
                : 'border-teal-300 dark:border-teal-700 bg-teal-50/60 dark:bg-teal-950/35 text-teal-900 dark:text-teal-200'"
          >
            <div class="font-bold text-sm">{{ verdict.label }}</div>
            <div class="leading-relaxed">{{ verdict.summary }}</div>
          </div>

          <UAlert
            color="warning"
            variant="subtle"
            icon="i-lucide-flask-round"
            :description="rxnId === 'hi'
              ? '快來拉動「容器體積 V」滑桿！因為 H₂ + I₂ ⇌ 2 HI 的 Δn = 0，體積項在分子分母完全抵銷，所以 Q_c 與進行方向完全不受容器大小影響！'
              : `目前反應 Δn = ${config.deltaN > 0 ? `+${config.deltaN}` : config.deltaN} ≠ 0，拉動「容器體積 V」滑桿就會改變濃度與 Q_c，甚至翻轉反應進行方向！`"
          />
        </div>
      </div>
    </div>
  </section>
</template>
