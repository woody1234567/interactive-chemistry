<script setup lang="ts">
import { ref, computed } from 'vue'
import { simulateN2O4Equilibrium } from '~/utils/ch15Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const initN2O4 = ref<number>(0.45)
const initNO2 = ref<number>(0.0)
const kf = ref<number>(0.5)
const kr = ref<number>(1.0)
const selectedQuiz = ref<string | null>(null)

const sim = computed(() => simulateN2O4Equilibrium(initN2O4.value, initNO2.value, kf.value, kr.value, 12, 180))

function setScenario(type: 'reactant' | 'product' | 'mixed') {
  if (type === 'reactant') {
    initN2O4.value = 0.45
    initNO2.value = 0.0
  } else if (type === 'product') {
    initN2O4.value = 0.0
    initNO2.value = 0.9
  } else {
    initN2O4.value = 0.25
    initNO2.value = 0.4
  }
  emit('complete')
}

function resetDefaults() {
  initN2O4.value = 0.45
  initNO2.value = 0.0
  kf.value = 0.5
  kr.value = 1.0
  selectedQuiz.value = null
}

// ── SVG coordinate helpers (two side-by-side or stacked charts) ──
const W = 400
const H = 215
const pad = { left: 46, right: 18, top: 20, bottom: 32 }
const plotW = W - pad.left - pad.right
const plotH = H - pad.top - pad.bottom

const sx = (t: number) => pad.left + (t / sim.value.tMax) * plotW
const syConc = (c: number) => {
  const maxC = sim.value.maxConc * 1.12
  return pad.top + (1 - c / maxC) * plotH
}
const syRate = (r: number) => {
  const maxR = sim.value.maxRate * 1.12
  return pad.top + (1 - r / maxR) * plotH
}

const n2o4Path = computed(() =>
  sim.value.points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${sx(p.t).toFixed(1)} ${syConc(p.n2o4).toFixed(1)}`).join(' ')
)
const no2Path = computed(() =>
  sim.value.points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${sx(p.t).toFixed(1)} ${syConc(p.no2).toFixed(1)}`).join(' ')
)
const rateFPath = computed(() =>
  sim.value.points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${sx(p.t).toFixed(1)} ${syRate(p.rateF).toFixed(1)}`).join(' ')
)
const rateRPath = computed(() =>
  sim.value.points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${sx(p.t).toFixed(1)} ${syRate(p.rateR).toFixed(1)}`).join(' ')
)

// Visual tube color based on equilibrium [NO2]
const tubeColor = (concNO2: number) => {
  const alpha = Math.min(0.88, Math.max(0.06, concNO2 / 0.85))
  return `rgba(180, 83, 9, ${alpha.toFixed(2)})`
}

const conceptOptions = [
  { id: 'k', text: '正、逆反應的速率常數相等（k_f = k_r）' },
  { id: 'rate', text: '正、逆反應的速率相等（Rate_f = Rate_r）' },
  { id: 'conc', text: '反應物與產物的濃度相等（[N₂O₄] = [NO₂]）' }
]

function chooseConcept(id: string) {
  selectedQuiz.value = id
  emit('complete')
}
</script>

<template>
  <section
    id="sec-dynamic-eq"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="primary" variant="subtle" size="xs">核心概念 · 動態平衡</UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-1">
          動態平衡的本質：巨觀靜止，微觀奔忙
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 密封玻璃管裡停住的琥珀色
      </div>
      把凍結在冰塊裡的無色四氧化二氮（N<sub>2</sub>O<sub>4</sub>）放進密封玻璃管並慢慢回溫，氣體會逐漸變成紅棕色的二氧化氮（NO<sub>2</sub>）。奇妙的是，顏色深到某個程度就「停住不動」了，即便裡面還有不少無色 N<sub>2</sub>O<sub>4</sub>。反應真的結束了嗎？其實沒有！就像允許隨時換人的足球賽，場上人數永遠固定，卻不斷有球員進出場——這就是<strong>動態平衡（Dynamic Equilibrium）</strong>：正反應與逆反應仍不停發生，只是速率恰好相等。
    </div>

    <div class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <!-- Controls -->
      <div class="lg:col-span-4 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-4">
          <div class="text-xs font-bold text-slate-700 dark:text-stone-200">
            選擇起始狀態（觀察同一組 k<sub>f</sub> / k<sub>r</sub> 的終點）
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton size="xs" variant="soft" color="primary" @click="setScenario('reactant')">
              純 N₂O₄ 出發
            </UButton>
            <UButton size="xs" variant="soft" color="warning" @click="setScenario('product')">
              純 NO₂ 出發
            </UButton>
            <UButton size="xs" variant="soft" color="neutral" @click="setScenario('mixed')">
              混合出發
            </UButton>
          </div>

          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs mb-1">
              <span class="font-medium text-teal-700 dark:text-teal-400">初始 [N₂O₄]₀</span>
              <span class="font-mono font-bold">{{ initN2O4.toFixed(2) }} M</span>
            </div>
            <USlider v-model="initN2O4" :min="0" :max="0.6" :step="0.05" color="primary" @update:model-value="emit('complete')" />
          </div>

          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs mb-1">
              <span class="font-medium text-amber-700 dark:text-amber-400">初始 [NO₂]₀</span>
              <span class="font-mono font-bold">{{ initNO2.toFixed(2) }} M</span>
            </div>
            <USlider v-model="initNO2" :min="0" :max="1.0" :step="0.05" color="warning" @update:model-value="emit('complete')" />
          </div>

          <div class="border-t border-stone-200 dark:border-stone-700 pt-3 space-y-3">
            <div>
              <div class="flex flex-wrap items-center justify-between gap-2 text-xs mb-1">
                <span class="font-medium text-slate-700 dark:text-stone-300">正反應速率常數 k<sub>f</sub></span>
                <span class="font-mono font-bold">{{ kf.toFixed(2) }} s⁻¹</span>
              </div>
              <USlider v-model="kf" :min="0.1" :max="1.5" :step="0.05" color="primary" @update:model-value="emit('complete')" />
            </div>

            <div>
              <div class="flex flex-wrap items-center justify-between gap-2 text-xs mb-1">
                <span class="font-medium text-slate-700 dark:text-stone-300">逆反應速率常數 k<sub>r</sub></span>
                <span class="font-mono font-bold">{{ kr.toFixed(2) }} M⁻¹s⁻¹</span>
              </div>
              <USlider v-model="kr" :min="0.2" :max="2.5" :step="0.1" color="warning" @update:model-value="emit('complete')" />
            </div>
          </div>

          <!-- KPI summary -->
          <div class="grid grid-cols-2 gap-2 pt-2 border-t border-stone-200 dark:border-stone-700">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5 text-center">
              <div class="text-xs text-slate-500 dark:text-stone-400">K<sub>c</sub> = k<sub>f</sub> / k<sub>r</sub></div>
              <div class="font-mono text-sm font-bold text-teal-700 dark:text-teal-300">{{ sim.kc.toFixed(2) }}</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5 text-center">
              <div class="text-xs text-slate-500 dark:text-stone-400">平衡速率</div>
              <div class="font-mono text-sm font-bold text-emerald-700 dark:text-emerald-300">{{ sim.eqRate.toFixed(3) }}</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5 text-center">
              <div class="text-xs text-slate-500 dark:text-stone-400">平衡 [N₂O₄]</div>
              <div class="font-mono text-sm font-bold text-slate-800 dark:text-stone-100">{{ sim.eqN2O4.toFixed(3) }} M</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5 text-center">
              <div class="text-xs text-slate-500 dark:text-stone-400">平衡 [NO₂]</div>
              <div class="font-mono text-sm font-bold text-amber-700 dark:text-amber-300">{{ sim.eqNO2.toFixed(3) }} M</div>
            </div>
          </div>

          <!-- Sealed Tube Color Preview -->
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3">
            <div class="text-xs font-medium text-slate-600 dark:text-stone-400 mb-2 text-center">
              密封管顏色演變：N₂O₄(無色) ⇌ 2 NO₂(紅棕)
            </div>
            <div class="flex items-center justify-around gap-2">
              <div class="text-center">
                <div
                  class="w-10 h-16 rounded-full border-2 border-slate-400 dark:border-stone-500 mx-auto transition-colors duration-300"
                  :style="{ backgroundColor: tubeColor(initNO2) }"
                />
                <div class="text-xs mt-1 text-slate-600 dark:text-stone-400">起始</div>
              </div>
              <UIcon name="i-lucide-arrow-right" class="w-4 h-4 text-slate-400" />
              <div class="text-center">
                <div
                  class="w-10 h-16 rounded-full border-2 border-slate-400 dark:border-stone-500 mx-auto transition-colors duration-300"
                  :style="{ backgroundColor: tubeColor((initNO2 + sim.eqNO2) / 2) }"
                />
                <div class="text-xs mt-1 text-slate-600 dark:text-stone-400">進行中</div>
              </div>
              <UIcon name="i-lucide-arrow-right" class="w-4 h-4 text-slate-400" />
              <div class="text-center">
                <div
                  class="w-10 h-16 rounded-full border-2 border-emerald-500 dark:border-emerald-400 mx-auto transition-colors duration-300"
                  :style="{ backgroundColor: tubeColor(sim.eqNO2) }"
                />
                <div class="text-xs mt-1 font-semibold text-emerald-700 dark:text-emerald-400">達平衡</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Dual SVG Charts -->
      <div class="lg:col-span-8 space-y-4 min-w-0">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- Concentration vs Time -->
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4 min-w-0">
            <div class="text-xs font-bold text-slate-800 dark:text-stone-100 mb-2">
              圖 A · 濃度隨時間變化（達平衡後成為水平線）
            </div>
            <svg :viewBox="`0 0 ${W} ${H}`" class="w-full h-auto max-w-full select-none">
              <line :x1="pad.left" :y1="pad.top" :x2="pad.left" :y2="H - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
              <line :x1="pad.left" :y1="H - pad.bottom" :x2="W - pad.right" :y2="H - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
              <!-- Gridlines -->
              <line
                v-for="f in [0.25, 0.5, 0.75]"
                :key="f"
                :x1="pad.left"
                :y1="pad.top + f * plotH"
                :x2="W - pad.right"
                :y2="pad.top + f * plotH"
                stroke="var(--chem-svg-grid-slate)"
                stroke-dasharray="3 3"
              />
              <path :d="n2o4Path" fill="none" stroke="#0d9488" stroke-width="2.5" stroke-linecap="round" />
              <path :d="no2Path" fill="none" stroke="#d97706" stroke-width="2.5" stroke-linecap="round" />
              <!-- Equilibrium ratio labels -->
              <text :x="W - pad.right - 4" :y="Math.max(pad.top + 12, syConc(sim.eqN2O4) - 6)" text-anchor="end" fill="var(--chem-svg-teal-text)" font-size="11" font-weight="600">
                [N₂O₄]
              </text>
              <text :x="W - pad.right - 4" :y="Math.max(pad.top + 12, syConc(sim.eqNO2) - 6)" text-anchor="end" fill="var(--chem-svg-amber-text)" font-size="11" font-weight="600">
                [NO₂]
              </text>
              <text :x="pad.left + plotW / 2" :y="H - 8" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11">
                時間 (s)
              </text>
              <text x="14" :y="pad.top + plotH / 2" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11" :transform="`rotate(-90 14 ${pad.top + plotH / 2})`">
                濃度 (M)
              </text>
            </svg>
            <p class="mt-2 text-xs text-slate-600 dark:text-stone-400">
              平衡後兩者濃度維持常數，但<strong>不一定要彼此相等</strong>！
            </p>
          </div>

          <!-- Rate vs Time -->
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4 min-w-0">
            <div class="text-xs font-bold text-slate-800 dark:text-stone-100 mb-2">
              圖 B · 正／逆反應速率隨時間變化（匯聚於同一條線）
            </div>
            <svg :viewBox="`0 0 ${W} ${H}`" class="w-full h-auto max-w-full select-none">
              <line :x1="pad.left" :y1="pad.top" :x2="pad.left" :y2="H - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
              <line :x1="pad.left" :y1="H - pad.bottom" :x2="W - pad.right" :y2="H - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
              <line
                v-for="f in [0.25, 0.5, 0.75]"
                :key="f"
                :x1="pad.left"
                :y1="pad.top + f * plotH"
                :x2="W - pad.right"
                :y2="pad.top + f * plotH"
                stroke="var(--chem-svg-grid-slate)"
                stroke-dasharray="3 3"
              />
              <!-- Equilibrium horizontal guide -->
              <line
                :x1="pad.left"
                :y1="syRate(sim.eqRate)"
                :x2="W - pad.right"
                :y2="syRate(sim.eqRate)"
                stroke="#10b981"
                stroke-dasharray="4 3"
                stroke-width="1.2"
              />
              <path :d="rateFPath" fill="none" stroke="#0d9488" stroke-width="2.5" stroke-linecap="round" />
              <path :d="rateRPath" fill="none" stroke="#e11d48" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="6 3" />
              <text :x="W - pad.right - 4" :y="Math.max(pad.top + 12, syRate(sim.eqRate) - 8)" text-anchor="end" fill="var(--chem-svg-emerald-text)" font-size="11" font-weight="600">
                Rate_f = Rate_r
              </text>
              <text :x="pad.left + plotW / 2" :y="H - 8" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11">
                時間 (s)
              </text>
              <text x="14" :y="pad.top + plotH / 2" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11" :transform="`rotate(-90 14 ${pad.top + plotH / 2})`">
                速率 (M/s)
              </text>
            </svg>
            <p class="mt-2 text-xs text-slate-600 dark:text-stone-400">
              實線（k<sub>f</sub>[N₂O₄]）與虛線（k<sub>r</sub>[NO₂]²）最終重疊，代表每秒生成與消耗等速。
            </p>
          </div>
        </div>

        <!-- Three lessons & Misconception check -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-teal-50/40 dark:bg-teal-950/25 p-4 space-y-3">
          <div class="text-xs font-bold text-teal-800 dark:text-teal-300">
            小挑戰 · 當 N₂O₄(g) ⇌ 2 NO₂(g) 達到平衡時，下列哪一個物理量<strong>必定相等</strong>？
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="opt in conceptOptions"
              :key="opt.id"
              size="xs"
              :color="selectedQuiz === opt.id ? (opt.id === 'rate' ? 'success' : 'error') : 'neutral'"
              :variant="selectedQuiz === opt.id ? 'solid' : 'outline'"
              @click="chooseConcept(opt.id)"
            >
              {{ opt.text }}
            </UButton>
          </div>
          <div v-if="selectedQuiz" class="text-xs leading-relaxed pt-1">
            <span v-if="selectedQuiz === 'rate'" class="text-emerald-700 dark:text-emerald-300 font-semibold">
              正確！達平衡的唯一黃金準則是「正反應速率 = 逆反應速率」，由此推導出 [NO₂]² / [N₂O₄] = k<sub>f</sub> / k<sub>r</sub> = 常數。
            </span>
            <span v-else class="text-rose-700 dark:text-rose-300 font-semibold">
              再想一下喔！k<sub>f</sub> 與 k<sub>r</sub> 由反應本質與溫度決定，通常不相等；[N₂O₄] 與 [NO₂] 只需「不再隨時間改變」，並不要求彼此數值相同。
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
