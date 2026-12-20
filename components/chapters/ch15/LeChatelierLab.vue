<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  cobaltComplexState,
  generatePerturbationSeries,
  arrheniusRatio
} from '~/utils/ch15Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeTab = ref<string>('perturb')
const tabItems = [
  { label: '擾動階梯圖模擬', value: 'perturb', icon: 'i-lucide-activity' },
  { label: '氯化亞鈷溫控變色', value: 'cobalt', icon: 'i-lucide-thermometer' },
  { label: '動力學解密：Ea 與催化劑', value: 'kinetics', icon: 'i-lucide-zap' }
]

// ── Tab 1: N2O4 ⇌ 2 NO2 Perturbation Simulator ──
type PerturbEvent = 'add-n2o4' | 'remove-no2' | 'compress' | 'expand' | 'add-argon' | 'heat' | 'cool' | 'catalyst'
const selectedEvent = ref<PerturbEvent>('add-n2o4')

const eventButtons: { id: PerturbEvent; label: string; color: 'primary' | 'warning' | 'error' | 'success' | 'neutral' }[] = [
  { id: 'add-n2o4', label: '加入 N₂O₄', color: 'primary' },
  { id: 'remove-no2', label: '抽離 NO₂', color: 'primary' },
  { id: 'compress', label: '縮小體積（增壓）', color: 'warning' },
  { id: 'expand', label: '放大體積（減壓）', color: 'warning' },
  { id: 'add-argon', label: '定容加入 Ar', color: 'neutral' },
  { id: 'heat', label: '升高溫度（吸熱）', color: 'error' },
  { id: 'cool', label: '降低溫度', color: 'neutral' },
  { id: 'catalyst', label: '加入催化劑', color: 'success' }
]

const pRes = computed(() => generatePerturbationSeries(selectedEvent.value))

const W = 420
const H = 220
const pad = { left: 44, right: 18, top: 22, bottom: 32 }
const pW = W - pad.left - pad.right
const pH = H - pad.top - pad.bottom

const maxP = computed(() => {
  let m = 0.85
  for (const pt of pRes.value.points) {
    if (pt.n2o4 > m) m = pt.n2o4
    if (pt.no2 > m) m = pt.no2
  }
  return m * 1.12
})
const psx = (t: number) => pad.left + (t / 10) * pW
const psy = (c: number) => pad.top + (1 - c / maxP.value) * pH

const pathN2O4 = computed(() =>
  pRes.value.points.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${psx(pt.t).toFixed(1)} ${psy(pt.n2o4).toFixed(1)}`).join(' ')
)
const pathNO2 = computed(() =>
  pRes.value.points.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${psx(pt.t).toFixed(1)} ${psy(pt.no2).toFixed(1)}`).join(' ')
)

function chooseEvent(id: PerturbEvent) {
  selectedEvent.value = id
  emit('complete')
}

// ── Tab 2: Cobalt Complex Color Demo ──
const cobaltTempC = ref<number>(50)
const cobalt = computed(() => cobaltComplexState(cobaltTempC.value))

// ── Tab 3: Arrhenius & Catalyst Energy Profile ──
const catalyzed = ref<boolean>(false)
const endoMode = ref<boolean>(true)

const fRateDrop = computed(() => arrheniusRatio(endoMode.value ? 95 : 45, 400, 300))
const rRateDrop = computed(() => arrheniusRatio(endoMode.value ? 45 : 95, 400, 300))

function resetDefaults() {
  selectedEvent.value = 'add-n2o4'
  cobaltTempC.value = 50
  catalyzed.value = false
  endoMode.value = true
}
</script>

<template>
  <section
    id="sec-le-chatelier"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="secondary" variant="subtle" size="xs">平衡偏移 · 勒沙特列原理</UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-1">
          勒沙特列原理：濃度、壓力、溫度與催化劑模擬器
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-rose-400 bg-rose-50/50 dark:bg-rose-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300 mb-1">
        背景故事 · 系統會想盡辦法「反擊」你的干擾
      </div>
      法國化學家勒沙特列（Le Châtelier）發現：<strong>當一個處於平衡的系統受到濃度、壓力或溫度的干擾時，它會朝「抵銷該干擾」的方向移動，直到建立新平衡</strong>。更關鍵的秘訣是——改變濃度或壓力只會移動平衡位置，<strong>唯有改變溫度才會真正改變平衡常數 K 的數值</strong>；而催化劑則是「加速抵達終點但不改變終點位置」的神奇捷徑！
    </div>

    <div class="mt-4">
      <UTabs v-model="activeTab" :items="tabItems" color="primary" @update:model-value="emit('complete')" />
    </div>

    <!-- Tab 1: Perturbation Simulator -->
    <div v-if="activeTab === 'perturb'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-3 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-100">
            選擇一種擾動施加於平衡（ΔH° = +58.0 kJ，吸熱）：
          </div>
          <div class="font-mono text-xs text-slate-600 dark:text-stone-400">
            N₂O₄(g) + 熱量 ⇌ 2 NO₂(g)
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="btn in eventButtons"
              :key="btn.id"
              size="xs"
              :color="selectedEvent === btn.id ? btn.color : 'neutral'"
              :variant="selectedEvent === btn.id ? 'solid' : 'soft'"
              @click="chooseEvent(btn.id)"
            >
              {{ btn.label }}
            </UButton>
          </div>
        </div>

        <div
          class="rounded-xl border p-4 space-y-1.5 text-xs sm:text-sm"
          :class="pRes.kChanged
            ? 'border-rose-300 dark:border-rose-700 bg-rose-50/60 dark:bg-rose-950/35'
            : 'border-teal-300 dark:border-teal-700 bg-teal-50/60 dark:bg-teal-950/35'"
        >
          <div class="flex flex-wrap items-center gap-2">
            <UBadge :color="pRes.kChanged ? 'error' : 'primary'" variant="solid" size="xs">{{ pRes.shiftLabel }}</UBadge>
            <UBadge :color="pRes.kChanged ? 'warning' : 'neutral'" variant="soft" size="xs">{{ pRes.kEffectLabel }}</UBadge>
          </div>
          <p class="leading-relaxed text-slate-700 dark:text-stone-200 pt-1">{{ pRes.explanation }}</p>
        </div>
      </div>

      <div class="lg:col-span-7 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-100 mb-2">
            濃度–時間擾動階梯圖（t = 3.0 s 施加干擾）
          </div>
          <svg :viewBox="`0 0 ${W} ${H}`" class="w-full h-auto max-w-full select-none">
            <line :x1="pad.left" :y1="pad.top" :x2="pad.left" :y2="H - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line :x1="pad.left" :y1="H - pad.bottom" :x2="W - pad.right" :y2="H - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <!-- Disturbance vertical line -->
            <line :x1="psx(3.0)" :y1="pad.top" :x2="psx(3.0)" :y2="H - pad.bottom" stroke="#e11d48" stroke-dasharray="4 3" stroke-width="1.5" />
            <text :x="psx(3.0)" :y="pad.top - 6" text-anchor="middle" fill="var(--chem-svg-rose-text)" font-size="11" font-weight="700">干擾發生</text>

            <path :d="pathN2O4" fill="none" stroke="#0d9488" stroke-width="2.5" />
            <path :d="pathNO2" fill="none" stroke="#d97706" stroke-width="2.5" />

            <text :x="W - pad.right - 2" :y="Math.max(pad.top + 12, psy(pRes.points[100]!.n2o4) - 6)" text-anchor="end" fill="var(--chem-svg-teal-text)" font-size="11" font-weight="700">[N₂O₄]</text>
            <text :x="W - pad.right - 2" :y="Math.max(pad.top + 12, psy(pRes.points[100]!.no2) + 14)" text-anchor="end" fill="var(--chem-svg-amber-text)" font-size="11" font-weight="700">[NO₂]</text>
            <text :x="pad.left + pW / 2" :y="H - 8" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11">時間 (s)</text>
            <text x="14" :y="pad.top + pH / 2" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11" :transform="`rotate(-90 14 ${pad.top + pH / 2})`">濃度 (M)</text>
          </svg>
        </div>
      </div>
    </div>

    <!-- Tab 2: Cobalt Complex Color Demo -->
    <div v-else-if="activeTab === 'cobalt'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
      <div class="lg:col-span-6 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-4">
          <div class="font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-stone-100">
            熱量 + Co(H₂O)₆²⁺(粉紅) + 4 Cl⁻ ⇌ CoCl₄²⁻(深藍) + 6 H₂O
          </div>
          <div>
            <div class="flex justify-between text-xs mb-1">
              <span class="font-medium text-rose-700 dark:text-rose-400">水浴溫度</span>
              <span class="font-mono font-bold">{{ cobaltTempC }} °C</span>
            </div>
            <USlider v-model="cobaltTempC" :min="0" :max="100" :step="2" color="error" @update:model-value="emit('complete')" />
            <div class="flex justify-between text-xs text-slate-500 dark:text-stone-400 mt-1">
              <span>冰水 (0 °C)</span>
              <span>室溫溫水 (50 °C)</span>
              <span>沸水 (100 °C)</span>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3 text-center">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="text-xs text-slate-500 dark:text-stone-400">粉紅離子比例</div>
              <div class="font-mono font-bold text-rose-600 dark:text-rose-300">{{ (cobalt.pinkFraction * 100).toFixed(0) }}%</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="text-xs text-slate-500 dark:text-stone-400">深藍離子比例</div>
              <div class="font-mono font-bold text-blue-700 dark:text-blue-300">{{ (cobalt.blueFraction * 100).toFixed(0) }}%</div>
            </div>
          </div>

          <div class="text-xs sm:text-sm font-semibold text-center text-slate-800 dark:text-stone-100">
            溶液外觀：{{ cobalt.label }}
          </div>
        </div>
      </div>

      <div class="lg:col-span-6 flex justify-center">
        <svg viewBox="0 0 240 200" class="w-full h-auto max-w-[240px] select-none">
          <!-- Beaker liquid -->
          <rect
            x="66"
            y="68"
            width="108"
            height="100"
            rx="10"
            :fill="cobalt.colorHex"
            style="transition: fill 0.3s ease;"
          />
          <!-- Beaker glass outline -->
          <path d="M 60 40 L 66 164 A 10 10 0 0 0 76 172 L 164 172 A 10 10 0 0 0 174 164 L 180 40" fill="none" stroke="var(--chem-svg-axis)" stroke-width="3" stroke-linecap="round" />
          <ellipse cx="120" cy="40" rx="60" ry="8" fill="none" stroke="var(--chem-svg-axis)" stroke-width="2" />
          <text x="120" y="122" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">
            {{ cobaltTempC }} °C
          </text>
          <text x="120" y="192" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11">
            相對平衡常數 K = {{ cobalt.kRel.toFixed(2) }}
          </text>
        </svg>
      </div>
    </div>

    <!-- Tab 3: Closer Look (Kinetic Explanation of T & Catalyst) -->
    <div v-else class="mt-4 space-y-4">
      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="endoMode ? 'error' : 'neutral'" :variant="endoMode ? 'solid' : 'soft'" @click="endoMode = true; emit('complete')">
          吸熱反應（ΔE &gt; 0，E<sub>a,f</sub> &gt; E<sub>a,r</sub>）
        </UButton>
        <UButton size="xs" :color="!endoMode ? 'primary' : 'neutral'" :variant="!endoMode ? 'solid' : 'soft'" @click="endoMode = false; emit('complete')">
          放熱反應（ΔE &lt; 0，E<sub>a,r</sub> &gt; E<sub>a,f</sub>）
        </UButton>
        <UButton size="xs" :color="catalyzed ? 'success' : 'neutral'" :variant="catalyzed ? 'solid' : 'outline'" icon="i-lucide-sparkles" @click="catalyzed = !catalyzed; emit('complete')">
          {{ catalyzed ? '已加入催化劑（降低 Eₐ）' : '加入催化劑看看' }}
        </UButton>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <!-- Energy profile SVG -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-100 mb-2">
            能量剖面圖（K = k<sub>f</sub> / k<sub>r</sub>）
          </div>
          <svg viewBox="0 0 360 190" class="w-full h-auto max-w-full select-none">
            <line x1="36" y1="20" x2="36" y2="162" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line x1="36" y1="162" x2="340" y2="162" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <!-- Uncatalyzed curve -->
            <path
              :d="endoMode
                ? 'M 52 132 L 96 132 C 138 132 146 34 188 34 C 230 34 238 92 276 92 L 324 92'
                : 'M 52 92 L 96 92 C 138 92 146 34 188 34 C 230 34 238 132 276 132 L 324 132'"
              fill="none"
              stroke="var(--chem-svg-axis)"
              stroke-width="2.5"
            />
            <!-- Catalyzed curve -->
            <path
              v-if="catalyzed"
              :d="endoMode
                ? 'M 52 132 L 96 132 C 138 132 146 68 188 68 C 230 68 238 92 276 92 L 324 92'
                : 'M 52 92 L 96 92 C 138 92 146 68 188 68 C 230 68 238 132 276 132 L 324 132'"
              fill="none"
              stroke="#10b981"
              stroke-width="2.5"
              stroke-dasharray="6 3"
            />
            <text x="72" :y="endoMode ? 148 : 108" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11" font-weight="700">反應物 A</text>
            <text x="300" :y="endoMode ? 108 : 148" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11" font-weight="700">產物 B</text>
            <text x="188" y="26" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11">過渡態</text>
            <text v-if="catalyzed" x="188" y="62" text-anchor="middle" fill="var(--chem-svg-emerald-text)" font-size="11" font-weight="700">催化降低 ΔEₐ</text>
            <text x="188" y="180" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11">反應進度 →</text>
          </svg>
        </div>

        <!-- Kinetic explanation box -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4 flex flex-col justify-center space-y-3 text-xs sm:text-sm">
          <div class="font-bold text-slate-800 dark:text-stone-100">
            從 400 K 降溫到 300 K 時，正逆速率常數怎麼變？
          </div>
          <div class="grid grid-cols-2 gap-3 text-center">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="text-xs text-slate-500 dark:text-stone-400">k<sub>f</sub> 變為原來的</div>
              <div class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ (fRateDrop * 100).toFixed(2) }}%</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="text-xs text-slate-500 dark:text-stone-400">k<sub>r</sub> 變為原來的</div>
              <div class="font-mono font-bold text-amber-700 dark:text-amber-300">{{ (rRateDrop * 100).toFixed(2) }}%</div>
            </div>
          </div>
          <p class="leading-relaxed text-slate-700 dark:text-stone-300">
            {{ endoMode
              ? '吸熱反應的正向活化能較大（Eₐ,f > Eₐ,r），降溫時 k_f 掉得比 k_r 更快，因此 K = k_f / k_r 變小、平衡向左移！'
              : '放熱反應的逆向活化能較大（Eₐ,r > Eₐ,f），降溫時 k_r 掉得比 k_f 更快，因此 K = k_f / k_r 變大、平衡向右移！' }}
          </p>
          <p class="text-xs text-emerald-700 dark:text-emerald-300 font-semibold">
            催化劑對正逆兩側降低相同的活化能 ΔEₐ，所以加快達平衡速度，但 <strong>K 值與最終產率毫無改變</strong>。
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
