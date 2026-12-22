<script setup lang="ts">
import { computed, ref } from 'vue'
import { calcElectrostaticCurve, calcElectrostaticPotentialEnergy } from '~/utils/ch05Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

interface PairPreset {
  id: string
  label: string
  q1: number
  q2: number
  distanceNm: number
  desc: string
}

const PRESETS: PairPreset[] = [
  {
    id: 'nacl',
    label: 'Na⁺ 與 Cl⁻（異性相吸）',
    q1: 1,
    q2: -1,
    distanceNm: 0.28,
    desc: '食鹽晶體中帶 +1 與 −1 電荷的離子，越靠近靜電位能越負（越穩定）。'
  },
  {
    id: 'cao',
    label: 'Ca²⁺ 與 O²⁻（雙倍電荷）',
    q1: 2,
    q2: -2,
    distanceNm: 0.28,
    desc: '相同距離下，電荷乘積是 NaCl 的 4 倍，靜電位能更低、離子鍵更強。'
  },
  {
    id: 'repel',
    label: '兩個正電荷（同性相斥）',
    q1: 1,
    q2: 1,
    distanceNm: 0.35,
    desc: '同性電荷彼此排斥，拉近時必須對系統做功，靜電位能為正且急速上升。'
  }
]

const selectedPresetId = ref('nacl')
const q1 = ref(1)
const q2 = ref(-1)
const distanceNm = ref(0.28)

function applyPreset(preset: PairPreset) {
  selectedPresetId.value = preset.id
  q1.value = preset.q1
  q2.value = preset.q2
  distanceNm.value = preset.distanceNm
  emit('complete')
}

function resetDefaults() {
  applyPreset(PRESETS[0]!)
}

function onDistanceChange() {
  emit('complete')
}

const current = computed(() => calcElectrostaticPotentialEnergy(q1.value, q2.value, distanceNm.value))

// SVG plotting coordinates: viewBox 0 0 420 250
const plotLeft = 56
const plotRight = 396
const plotTop = 24
const plotBottom = 212
const zeroY = (plotTop + plotBottom) / 2 // 118
const minD = 0.15
const maxD = 1.2
const maxAbsAJ = 5.5

function mapX(dNm: number): number {
  const ratio = (dNm - minD) / (maxD - minD)
  return plotLeft + Math.min(Math.max(ratio, 0), 1) * (plotRight - plotLeft)
}

function mapY(aJ: number): number {
  const clamped = Math.min(Math.max(aJ, -maxAbsAJ), maxAbsAJ)
  const halfHeight = (plotBottom - plotTop) / 2
  return zeroY - (clamped / maxAbsAJ) * halfHeight
}

const curvePath = computed(() => {
  const pts = calcElectrostaticCurve(q1.value, q2.value, minD, maxD, 50)
  return pts
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(p.dNm).toFixed(1)} ${mapY(p.aJ).toFixed(1)}`)
    .join(' ')
})

const currentX = computed(() => mapX(distanceNm.value))
const currentY = computed(() => mapY(current.value.attoJoulesPerPair))

const particleLeftX = computed(() => {
  const halfGap = 18 + ((distanceNm.value - minD) / (maxD - minD)) * 75
  return 160 - halfGap
})
const particleRightX = computed(() => {
  const halfGap = 18 + ((distanceNm.value - minD) / (maxD - minD)) * 75
  return 160 + halfGap
})
</script>

<template>
  <section
    id="sec-chemical-energy"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <span class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          核心概念 · 化學能的微觀來源
        </span>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          化學能的本質與靜電位能（Electrostatic Potential Energy）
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
        背景故事 · 烤肉爐的火與香檳的軟木塞
      </div>
      冬天圍在炭火旁取暖，是化學反應釋放「熱（Heat）」；開香檳時酵母發酵產生的 CO₂ 氣體把軟木塞砰地一聲推飛，則是化學反應對外界做「功（Work）」。這些能量究竟藏在哪裡？答案就在原子與離子間的正負電荷吸引力中——這正是<strong>靜電位能（Electrostatic Potential Energy, E<sub>el</sub>）</strong>。
    </div>

    <div class="mt-4 flex flex-wrap gap-2">
      <UButton
        v-for="preset in PRESETS"
        :key="preset.id"
        size="sm"
        :variant="selectedPresetId === preset.id ? 'solid' : 'soft'"
        :color="selectedPresetId === preset.id ? 'primary' : 'neutral'"
        @click="applyPreset(preset)"
      >
        {{ preset.label }}
      </UButton>
    </div>

    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <!-- Controls + Particle Preview -->
      <div class="lg:col-span-5 min-w-0 space-y-4">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-4">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-stone-200 mb-1.5">
              <span>粒子間距 d（Separation Distance）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ distanceNm.toFixed(2) }} nm</span>
            </div>
            <input
              v-model.number="distanceNm"
              type="range"
              min="0.18"
              max="1.15"
              step="0.01"
              class="chem-slider"
              @input="onDistanceChange"
            >
            <div class="mt-1 flex justify-between text-xs text-slate-500 dark:text-stone-400">
              <span>拉近（形成鍵結）</span>
              <span>拉遠（拆斷鍵結）</span>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3">
              <div class="text-xs text-slate-500 dark:text-stone-400">電荷 Q₁ / Q₂</div>
              <div class="mt-1 font-mono text-sm font-bold text-slate-900 dark:text-stone-100">
                {{ q1 > 0 ? `+${q1}` : q1 }}e / {{ q2 > 0 ? `+${q2}` : q2 }}e
              </div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3">
              <div class="text-xs text-slate-500 dark:text-stone-400">作用力性質</div>
              <div
                class="mt-1 text-sm font-bold"
                :class="current.interaction === 'attractive' ? 'text-teal-700 dark:text-teal-300' : 'text-rose-700 dark:text-rose-400'"
              >
                {{ current.interaction === 'attractive' ? '異性相吸（E < 0）' : '同性相斥（E > 0）' }}
              </div>
            </div>
          </div>

          <!-- Mini particle separation visual -->
          <div class="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-3">
            <svg viewBox="0 0 320 76" class="w-full h-auto max-w-full select-none">
              <line
                :x1="particleLeftX"
                y1="38"
                :x2="particleRightX"
                y2="38"
                :stroke="current.interaction === 'attractive' ? '#0d9488' : '#e11d48'"
                stroke-width="2.5"
                stroke-dasharray="5 4"
              />
              <circle
                :cx="particleLeftX"
                cy="38"
                r="18"
                :fill="q1 > 0 ? '#0d9488' : '#d97706'"
              />
              <text
                :x="particleLeftX"
                y="43"
                text-anchor="middle"
                fill="#ffffff"
                font-size="12"
                font-weight="700"
              >
                {{ q1 > 0 ? `+${q1}` : q1 }}
              </text>
              <circle
                :cx="particleRightX"
                cy="38"
                r="18"
                :fill="q2 > 0 ? '#0d9488' : '#e11d48'"
              />
              <text
                :x="particleRightX"
                y="43"
                text-anchor="middle"
                fill="#ffffff"
                font-size="12"
                font-weight="700"
              >
                {{ q2 > 0 ? `+${q2}` : q2 }}
              </text>
              <text
                x="160"
                y="70"
                text-anchor="middle"
                fill="var(--chem-svg-muted)"
                font-size="11"
              >
                d = {{ distanceNm.toFixed(2) }} nm
              </text>
            </svg>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">單對離子位能 E<sub>el</sub></div>
            <div class="mt-1 font-mono text-base font-bold text-slate-900 dark:text-stone-100">
              {{ current.attoJoulesPerPair.toFixed(2) }} aJ
            </div>
            <div class="text-xs text-slate-500 dark:text-stone-400">1 aJ = 10⁻¹⁸ J</div>
          </div>
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">莫耳靜電位能</div>
            <div class="mt-1 font-mono text-base font-bold text-amber-700 dark:text-amber-300">
              {{ current.kJPerMol.toFixed(0) }} kJ/mol
            </div>
            <div class="text-xs text-slate-500 dark:text-stone-400">E<sub>el</sub> = κQ₁Q₂ / d</div>
          </div>
        </div>
      </div>

      <!-- SVG Potential Energy Curve -->
      <div class="lg:col-span-7 min-w-0 space-y-3">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 420 250" class="w-full h-auto max-w-full select-none">
            <!-- Axes -->
            <line
              :x1="plotLeft"
              :y1="plotTop"
              :x2="plotLeft"
              :y2="plotBottom"
              stroke="var(--chem-svg-axis)"
              stroke-width="1.5"
            />
            <!-- Zero energy line -->
            <line
              :x1="plotLeft"
              :y1="zeroY"
              :x2="plotRight"
              :y2="zeroY"
              stroke="var(--chem-svg-axis)"
              stroke-width="1.2"
              stroke-dasharray="4 4"
            />
            <text
              :x="plotRight - 4"
              :y="zeroY - 6"
              text-anchor="end"
              fill="var(--chem-svg-muted)"
              font-size="11"
            >
              E_el = 0（距離 → ∞）
            </text>

            <!-- Y axis labels -->
            <text
              :x="plotLeft - 8"
              :y="plotTop + 12"
              text-anchor="end"
              fill="var(--chem-svg-rose-text)"
              font-size="11"
              font-weight="600"
            >
              E &gt; 0
            </text>
            <text
              :x="plotLeft - 8"
              :y="plotBottom - 4"
              text-anchor="end"
              fill="var(--chem-svg-teal-text)"
              font-size="11"
              font-weight="600"
            >
              E &lt; 0
            </text>

            <!-- Curve -->
            <path
              :d="curvePath"
              fill="none"
              :stroke="current.interaction === 'attractive' ? '#0d9488' : '#e11d48'"
              stroke-width="3"
              stroke-linecap="round"
            />

            <!-- Guide lines to current point -->
            <line
              :x1="currentX"
              :y1="zeroY"
              :x2="currentX"
              :y2="currentY"
              stroke="var(--chem-svg-muted-slate)"
              stroke-width="1.2"
              stroke-dasharray="3 3"
            />
            <circle
              :cx="currentX"
              :cy="currentY"
              r="6"
              :fill="current.interaction === 'attractive' ? '#0d9488' : '#e11d48'"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="2"
            />

            <!-- X axis label -->
            <text
              x="226"
              y="238"
              text-anchor="middle"
              fill="var(--chem-svg-text)"
              font-size="12"
              font-weight="600"
            >
              粒子間距 d (nm) →
            </text>
          </svg>
        </div>

        <UAlert
          color="primary"
          variant="soft"
          icon="i-lucide-sparkles"
          title="熱化學黃金法則：斷鍵吸能、成鍵放能"
          description="不論是離子鍵（如 NaCl、CaO）還是共價鍵（如 H₂O、CH₄），把互相吸引的粒子拉開（斷鍵）都必須輸入能量使位能上升；反之，讓粒子靠近形成化學鍵時，位能降低並對外釋放能量。"
        />
      </div>
    </div>
  </section>
</template>
