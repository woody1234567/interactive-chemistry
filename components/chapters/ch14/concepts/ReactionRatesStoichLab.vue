<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  CHLOROBUTANE_DATA,
  CHLOROBUTANE_C0,
  CHLOROBUTANE_K,
  STOICH_REACTIONS,
  averageRate,
  firstOrderConcentration,
  firstOrderInstantRate,
  stoichiometricRates,
  beersLawAbsorbance,
  formatSci
} from '~/utils/ch14Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeTab = ref<string>('curve')
const tabItems = [
  { label: '濃度曲線與切線', value: 'curve', icon: 'i-lucide-trending-down' },
  { label: '化學計量換算', value: 'stoich', icon: 'i-lucide-scale' },
  { label: '比爾定律光譜', value: 'beer', icon: 'i-lucide-sun' }
]

// ── Tab 1: Concentration-Time Curve & Tangent ──
const tangentTime = ref<number>(0)
const intervalStart = ref<number>(0)
const intervalEnd = ref<number>(400)

const pad = { left: 54, right: 20, top: 20, bottom: 42 }
const vbW = 440
const vbH = 260
const plotW = vbW - pad.left - pad.right
const plotH = vbH - pad.top - pad.bottom

const toX = (t: number) => pad.left + (t / 900) * plotW
const toY = (c: number) => pad.top + (1 - c / 0.105) * plotH

const curvePath = computed(() => {
  const pts: string[] = []
  for (let t = 0; t <= 900; t += 15) {
    pts.push(`${t === 0 ? 'M' : 'L'} ${toX(t).toFixed(1)} ${toY(firstOrderConcentration(CHLOROBUTANE_C0, CHLOROBUTANE_K, t)).toFixed(1)}`)
  }
  return pts.join(' ')
})

const currentC = computed(() => firstOrderConcentration(CHLOROBUTANE_C0, CHLOROBUTANE_K, tangentTime.value))
const currentInstRate = computed(() => firstOrderInstantRate(CHLOROBUTANE_C0, CHLOROBUTANE_K, tangentTime.value))

// Tangent segment endpoints clamped within plot box
const tangentLine = computed(() => {
  const t0 = tangentTime.value
  const c0 = currentC.value
  const slope = -currentInstRate.value
  const dt = 210
  const x1 = Math.max(0, t0 - dt)
  const x2 = Math.min(900, t0 + dt)
  const y1 = Math.min(0.105, Math.max(0, c0 + slope * (x1 - t0)))
  const y2 = Math.min(0.105, Math.max(0, c0 + slope * (x2 - t0)))
  return { x1, y1, x2, y2 }
})

const avgStartC = computed(() => firstOrderConcentration(CHLOROBUTANE_C0, CHLOROBUTANE_K, intervalStart.value))
const avgEndC = computed(() => firstOrderConcentration(CHLOROBUTANE_C0, CHLOROBUTANE_K, intervalEnd.value))
const avgRateValue = computed(() =>
  averageRate(avgStartC.value, avgEndC.value, intervalStart.value, Math.max(intervalStart.value + 50, intervalEnd.value), true)
)

// ── Tab 2: Stoichiometry ──
const selectedReactionId = ref<string>('ozone')
const selectedReaction = computed(
  () => STOICH_REACTIONS.find((r) => r.id === selectedReactionId.value) ?? STOICH_REACTIONS[0]!
)
const refRateScale = ref<number>(6.0) // multiplier × 10^-5 for ozone etc.
const refSpeciesId = ref<string>('O2')

function selectReaction(id: string) {
  selectedReactionId.value = id
  const rxn = STOICH_REACTIONS.find((r) => r.id === id) ?? STOICH_REACTIONS[0]!
  refSpeciesId.value = rxn.defaultRefSpeciesId
  refRateScale.value = 6.0
  emit('complete')
}

const stoichCalc = computed(() => {
  const actualRefRate = refRateScale.value * 1e-5
  return stoichiometricRates(selectedReaction.value, refSpeciesId.value, actualRefRate)
})

const maxStoichBar = computed(() =>
  Math.max(...stoichCalc.value.speciesRates.map((s) => s.rateMagnitude), 1e-6)
)

// ── Tab 3: Beer's Law ──
const beerConcMm = ref<number>(0.08) // mmol/L -> 0.08e-3 M
const beerEpsilon = ref<number>(5600) // M^-1 cm^-1
const beerPathCm = ref<number>(1.0)

const beerAbs = computed(() => beersLawAbsorbance(beerEpsilon.value, beerPathCm.value, beerConcMm.value * 1e-3))
const transmittance = computed(() => Math.pow(10, -beerAbs.value))
const cuvetteOpacity = computed(() => Math.min(0.92, Math.max(0.06, beerAbs.value * 0.65)))

function resetDefaults() {
  tangentTime.value = 0
  intervalStart.value = 0
  intervalEnd.value = 400
  selectReaction('ozone')
  beerConcMm.value = 0.08
  beerEpsilon.value = 5600
  beerPathCm.value = 1.0
  emit('complete')
}
</script>

<template>
  <section
    id="sec-reaction-rates"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="flex flex-wrap items-center gap-2">
          <UBadge color="primary" variant="subtle" size="xs">量化量測 · 定義與工具</UBadge>
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-1">
          平均速率、瞬時切線、化學計量與光譜監測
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
        背景故事 · 就像汽車儀表板上的平均車速與瞬時時速
      </div>
      諾貝爾將極不穩定的液態硝化甘油吸附在矽藻土中，馴服了高速爆炸反應；而在實驗室裡，我們常在反應進行時測量「單位時間內濃度改變多少（M/s）」。就像開車 160 公里花 2 小時，<strong>平均速率</strong>是 80 km/h，但每個當下碼表顯示的斜率才是<strong>瞬時速率</strong>！若反應物或產物有顏色，我們甚至不必取樣，直接用分光光度計照射光線，就能透過<strong>比爾定律（A = εlc）</strong>讀出即時濃度。
    </div>

    <div class="mt-4">
      <UTabs v-model="activeTab" :items="tabItems" color="primary" @update:model-value="emit('complete')" />
    </div>

    <!-- Tab 1: Concentration-Time Curve & Tangent -->
    <div v-if="activeTab === 'curve'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-4">
          <div class="text-xs sm:text-sm font-semibold text-slate-800 dark:text-stone-100">
            C<sub>4</sub>H<sub>9</sub>Cl(aq) + H<sub>2</sub>O(l) → C<sub>4</sub>H<sub>9</sub>OH(aq) + HCl(aq)
          </div>

          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm mb-1.5">
              <span class="font-medium text-rose-700 dark:text-rose-400">瞬時切線觀察時間 t</span>
              <UBadge color="error" variant="subtle" size="xs">{{ tangentTime }} s</UBadge>
            </div>
            <USlider
              v-model="tangentTime"
              :min="0"
              :max="800"
              :step="20"
              color="error"
              @update:model-value="emit('complete')"
            />
            <div class="mt-2 flex flex-wrap gap-2">
              <UButton size="xs" variant="soft" color="error" @click="tangentTime = 0; emit('complete')">
                初速率（t = 0 s）
              </UButton>
              <UButton size="xs" variant="soft" color="error" @click="tangentTime = 300; emit('complete')">
                t = 300 s
              </UButton>
              <UButton size="xs" variant="soft" color="error" @click="tangentTime = 600; emit('complete')">
                t = 600 s
              </UButton>
            </div>
          </div>

          <div class="pt-3 border-t border-stone-200 dark:border-stone-700 space-y-2">
            <div class="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              平均速率割線區間（t<sub>1</sub> → t<sub>2</sub>）
            </div>
            <div class="flex flex-wrap gap-2">
              <UButton
                size="xs"
                :variant="intervalStart === 0 && intervalEnd === 200 ? 'solid' : 'soft'"
                color="success"
                @click="intervalStart = 0; intervalEnd = 200; emit('complete')"
              >
                0–200 s
              </UButton>
              <UButton
                size="xs"
                :variant="intervalStart === 0 && intervalEnd === 400 ? 'solid' : 'soft'"
                color="success"
                @click="intervalStart = 0; intervalEnd = 400; emit('complete')"
              >
                0–400 s
              </UButton>
              <UButton
                size="xs"
                :variant="intervalStart === 400 && intervalEnd === 800 ? 'solid' : 'soft'"
                color="success"
                @click="intervalStart = 400; intervalEnd = 800; emit('complete')"
              >
                400–800 s
              </UButton>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">瞬時速率 −Δ[C<sub>4</sub>H<sub>9</sub>Cl]/Δt</div>
            <div class="mt-0.5 text-sm sm:text-base font-bold text-rose-700 dark:text-rose-400 tabular-nums">
              {{ formatSci(currentInstRate, 2) }} M/s
            </div>
            <div class="text-xs text-slate-500 dark:text-stone-400 mt-0.5">
              當下濃度：{{ currentC.toFixed(4) }} M
            </div>
          </div>
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">區間平均速率</div>
            <div class="mt-0.5 text-sm sm:text-base font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
              {{ formatSci(avgRateValue, 2) }} M/s
            </div>
            <div class="text-xs text-slate-500 dark:text-stone-400 mt-0.5">
              {{ intervalStart }}–{{ intervalEnd }} s
            </div>
          </div>
        </div>
      </div>

      <div class="lg:col-span-7 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg
            :viewBox="`0 0 ${vbW} ${vbH}`"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="氯丁烷水解濃度隨時間變化曲線與瞬時切線圖"
          >
            <!-- Grid lines -->
            <g v-for="cTick in [0, 0.02, 0.04, 0.06, 0.08, 0.1]" :key="`gy-${cTick}`">
              <line
                :x1="pad.left"
                :y1="toY(cTick)"
                :x2="vbW - pad.right"
                :y2="toY(cTick)"
                stroke="var(--chem-svg-grid)"
                stroke-width="1"
              />
              <text
                :x="pad.left - 6"
                :y="toY(cTick) + 4"
                text-anchor="end"
                font-size="11"
                fill="var(--chem-svg-muted)"
              >
                {{ cTick.toFixed(2) }}
              </text>
            </g>
            <g v-for="tTick in [0, 200, 400, 600, 800]" :key="`gx-${tTick}`">
              <line
                :x1="toX(tTick)"
                :y1="pad.top"
                :x2="toX(tTick)"
                :y2="vbH - pad.bottom"
                stroke="var(--chem-svg-grid)"
                stroke-width="1"
              />
              <text
                :x="toX(tTick)"
                :y="vbH - pad.bottom + 16"
                text-anchor="middle"
                font-size="11"
                fill="var(--chem-svg-muted)"
              >
                {{ tTick }}
              </text>
            </g>

            <!-- Axes -->
            <line :x1="pad.left" :y1="vbH - pad.bottom" :x2="vbW - pad.right" :y2="vbH - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line :x1="pad.left" :y1="pad.top" :x2="pad.left" :y2="vbH - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />

            <!-- Axis titles -->
            <text :x="pad.left + plotW / 2" :y="vbH - 8" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">
              時間 t (s)
            </text>
            <text
              x="15"
              :y="pad.top + plotH / 2"
              text-anchor="middle"
              font-size="11"
              font-weight="600"
              fill="var(--chem-svg-text)"
              :transform="`rotate(-90 15 ${pad.top + plotH / 2})`"
            >
              [C₄H₉Cl] (M)
            </text>

            <!-- Average secant line (emerald dashed) -->
            <line
              :x1="toX(intervalStart)"
              :y1="toY(avgStartC)"
              :x2="toX(intervalEnd)"
              :y2="toY(avgEndC)"
              stroke="#10b981"
              stroke-width="2"
              stroke-dasharray="5 4"
            />
            <circle :cx="toX(intervalStart)" :cy="toY(avgStartC)" r="4" fill="#10b981" stroke="var(--chem-svg-point-stroke)" stroke-width="1.2" />
            <circle :cx="toX(intervalEnd)" :cy="toY(avgEndC)" r="4" fill="#10b981" stroke="var(--chem-svg-point-stroke)" stroke-width="1.2" />

            <!-- Main curve -->
            <path :d="curvePath" fill="none" stroke="#0d9488" stroke-width="2.5" />

            <!-- Experimental dots -->
            <circle
              v-for="pt in CHLOROBUTANE_DATA"
              :key="`exp-${pt.t}`"
              :cx="toX(pt.t)"
              :cy="toY(pt.c)"
              r="3.2"
              fill="var(--chem-svg-text)"
              opacity="0.7"
            />

            <!-- Instantaneous tangent line (rose) -->
            <line
              :x1="toX(tangentLine.x1)"
              :y1="toY(tangentLine.y1)"
              :x2="toX(tangentLine.x2)"
              :y2="toY(tangentLine.y2)"
              stroke="#e11d48"
              stroke-width="2.4"
            />
            <circle
              :cx="toX(tangentTime)"
              :cy="toY(currentC)"
              r="5.5"
              fill="#e11d48"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="1.6"
            />
          </svg>
        </div>
        <p class="mt-2 text-xs text-slate-500 dark:text-stone-400">
          紅線斜率代表「瞬時速率」（越陡越快），綠虛線斜率代表「區間平均速率」。觀察到隨反應進行，反應物濃度下降，曲線與切線都越來越平緩。
        </p>
      </div>
    </div>

    <!-- Tab 2: Stoichiometric Rate Converter -->
    <div v-else-if="activeTab === 'stoich'" class="mt-4 space-y-4">
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="rxn in STOICH_REACTIONS"
          :key="rxn.id"
          size="xs"
          :color="selectedReactionId === rxn.id ? 'primary' : 'neutral'"
          :variant="selectedReactionId === rxn.id ? 'solid' : 'soft'"
          @click="selectReaction(rxn.id)"
        >
          {{ rxn.titleZh }}
        </UButton>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <div class="lg:col-span-5 space-y-4 min-w-0">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-4">
            <div class="text-sm font-bold text-slate-900 dark:text-stone-100">
              {{ selectedReaction.equation }}
            </div>
            <div>
              <div class="text-xs font-medium text-slate-600 dark:text-stone-300 mb-1.5">選擇已知速率的物種</div>
              <div class="flex flex-wrap gap-2">
                <UButton
                  v-for="sp in selectedReaction.species"
                  :key="sp.id"
                  size="xs"
                  :color="refSpeciesId === sp.id ? (sp.role === 'reactant' ? 'error' : 'success') : 'neutral'"
                  :variant="refSpeciesId === sp.id ? 'solid' : 'soft'"
                  @click="refSpeciesId = sp.id; emit('complete')"
                >
                  {{ sp.label }}（係數 {{ sp.coeff }}）
                </UButton>
              </div>
            </div>
            <div>
              <div class="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm mb-1.5">
                <span class="font-medium text-slate-700 dark:text-stone-200">設定該物種速率量值</span>
                <UBadge color="primary" variant="subtle" size="xs">{{ refRateScale.toFixed(1) }} × 10⁻⁵ M/s</UBadge>
              </div>
              <USlider
                v-model="refRateScale"
                :min="1"
                :max="20"
                :step="0.5"
                color="primary"
                @update:model-value="emit('complete')"
              />
            </div>
          </div>

          <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/35 p-3">
            <div class="text-xs font-semibold text-teal-800 dark:text-teal-300">統一反應速率（Normalized Rate）</div>
            <div class="mt-0.5 text-lg font-bold text-teal-900 dark:text-teal-200 tabular-nums">
              {{ formatSci(stoichCalc.normalizedRate, 2) }} M/s
            </div>
            <div class="mt-1 text-xs text-slate-600 dark:text-stone-300">
              公式：Rate = −(1/a)(Δ[A]/Δt) = +(1/c)(Δ[C]/Δt)，不論觀察哪個物種都會得到相同的正值。
            </div>
          </div>
        </div>

        <div class="lg:col-span-7 min-w-0 space-y-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4 space-y-3">
            <div
              v-for="item in stoichCalc.speciesRates"
              :key="item.id"
              class="space-y-1"
            >
              <div class="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                <div class="flex items-center gap-2">
                  <UBadge :color="item.role === 'reactant' ? 'error' : 'success'" variant="subtle" size="xs">
                    {{ item.role === 'reactant' ? '消耗' : '生成' }}
                  </UBadge>
                  <span class="font-semibold text-slate-800 dark:text-stone-100">{{ item.label }}</span>
                  <span class="text-xs text-slate-500 dark:text-stone-400">係數 {{ item.coeff }}</span>
                </div>
                <span class="font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-stone-100">
                  {{ formatSci(item.rateMagnitude, 2) }} M/s
                </span>
              </div>
              <div class="h-3.5 w-full rounded-full bg-stone-200 dark:bg-stone-700 overflow-hidden">
                <div
                  class="h-full rounded-full transition-all duration-200"
                  :class="item.role === 'reactant' ? 'bg-rose-500 dark:bg-rose-400' : 'bg-emerald-500 dark:bg-emerald-400'"
                  :style="{ width: `${Math.max(8, (item.rateMagnitude / maxStoichBar) * 100)}%` }"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Tab 3: Beer's Law Spectrometer -->
    <div v-else class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-4">
          <div class="text-sm font-bold text-slate-900 dark:text-stone-100">比爾定律：A = ε · l · c</div>
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm mb-1.5">
              <span class="font-medium text-slate-700 dark:text-stone-200">有色物種濃度 c</span>
              <UBadge color="primary" variant="subtle" size="xs">{{ beerConcMm.toFixed(2) }} mM</UBadge>
            </div>
            <USlider v-model="beerConcMm" :min="0.01" :max="0.25" :step="0.01" color="primary" @update:model-value="emit('complete')" />
          </div>
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm mb-1.5">
              <span class="font-medium text-slate-700 dark:text-stone-200">莫耳吸光係數 ε</span>
              <UBadge color="warning" variant="subtle" size="xs">{{ beerEpsilon }} M⁻¹cm⁻¹</UBadge>
            </div>
            <USlider v-model="beerEpsilon" :min="1000" :max="10000" :step="200" color="warning" @update:model-value="emit('complete')" />
          </div>
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm mb-1.5">
              <span class="font-medium text-slate-700 dark:text-stone-200">比色槽光徑 l</span>
              <UBadge color="neutral" variant="subtle" size="xs">{{ beerPathCm.toFixed(1) }} cm</UBadge>
            </div>
            <USlider v-model="beerPathCm" :min="0.5" :max="2.5" :step="0.1" color="neutral" @update:model-value="emit('complete')" />
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">吸收度（Absorbance, A）</div>
            <div class="mt-0.5 text-lg sm:text-xl font-bold text-indigo-700 dark:text-indigo-400 tabular-nums">
              {{ beerAbs.toFixed(3) }}
            </div>
          </div>
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">透光率（Transmittance）</div>
            <div class="mt-0.5 text-lg sm:text-xl font-bold text-teal-700 dark:text-teal-400 tabular-nums">
              {{ (transmittance * 100).toFixed(1) }}%
            </div>
          </div>
        </div>
      </div>

      <div class="lg:col-span-7 min-w-0 space-y-3">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 440 200" class="w-full h-auto max-w-full select-none" role="img" aria-label="分光光度計比爾定律示意圖">
            <!-- Light Source -->
            <rect x="16" y="72" width="52" height="52" rx="8" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="1.5" />
            <text x="42" y="102" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-amber-text)">光源</text>

            <!-- Incident beam -->
            <rect x="68" y="88" width="58" height="20" fill="#fbbf24" opacity="0.6" />

            <!-- Monochromator -->
            <rect x="126" y="64" width="54" height="68" rx="8" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <text x="153" y="96" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">單色</text>
            <text x="153" y="112" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">光閘</text>

            <!-- Selected green/yellow beam entering sample -->
            <rect x="180" y="88" width="46" height="20" fill="#22c55e" opacity="0.7" />

            <!-- Sample Cuvette -->
            <rect x="226" y="42" :width="22 + beerPathCm * 20" height="110" rx="6" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="2" />
            <rect x="228" y="58" :width="18 + beerPathCm * 20" height="92" rx="4" fill="#9333ea" :opacity="cuvetteOpacity" />
            <text :x="226 + (22 + beerPathCm * 20) / 2" y="172" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
              l = {{ beerPathCm.toFixed(1) }} cm
            </text>

            <!-- Transmitted beam -->
            <rect
              :x="226 + 22 + beerPathCm * 20"
              :y="98 - Math.max(2, transmittance * 10)"
              :width="Math.max(20, 356 - (226 + 22 + beerPathCm * 20))"
              :height="Math.max(4, transmittance * 20)"
              fill="#22c55e"
              :opacity="Math.max(0.18, transmittance * 0.85)"
            />

            <!-- Detector -->
            <rect x="356" y="68" width="68" height="60" rx="8" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="1.5" />
            <text x="390" y="94" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-teal-text)">偵測器</text>
            <text x="390" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">A = {{ beerAbs.toFixed(2) }}</text>
          </svg>
        </div>

        <UAlert
          color="secondary"
          variant="subtle"
          icon="i-lucide-info"
          title="為什麼光譜法特別適合動力學實驗？"
          description="吸收度 A 與濃度 c 成正比，因此隨著紫紅色碘（I₂）等有色物質生成或褪色，儀器可以連續自動記錄濃度曲線，不需反覆中斷反應或抽樣滴定。"
        />
      </div>
    </div>
  </section>
</template>
