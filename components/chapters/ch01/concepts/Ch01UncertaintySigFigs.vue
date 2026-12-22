<script setup lang="ts">
import {
  analyzeSignificantFigures,
  evaluateDartStats,
  evaluateSigFigOperation,
  type DartPoint
} from '~/utils/ch01Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const dartPresets: Record<string, DartPoint[]> = {
  'high-acc-high-prec': [
    { x: 2, y: -3 },
    { x: -3, y: 2 },
    { x: 1, y: 4 },
    { x: -2, y: -2 },
    { x: 3, y: 1 }
  ],
  'low-acc-high-prec': [
    { x: 36, y: -26 },
    { x: 39, y: -23 },
    { x: 34, y: -28 },
    { x: 38, y: -27 },
    { x: 35, y: -24 }
  ],
  'low-acc-low-prec': [
    { x: -42, y: 30 },
    { x: 28, y: 42 },
    { x: -18, y: -44 },
    { x: 46, y: -12 },
    { x: 12, y: 24 }
  ],
  'good-acc-low-prec': [
    { x: -28, y: 0 },
    { x: 28, y: 0 },
    { x: 0, y: -28 },
    { x: 0, y: 28 },
    { x: 2, y: -2 }
  ]
}

const selectedDartMode = ref<keyof typeof dartPresets>('high-acc-high-prec')
const dartStats = computed(() => evaluateDartStats(dartPresets[selectedDartMode.value]!))

const sigInput = ref('0.01080')
const sigAnalysis = computed(() => analyzeSignificantFigures(sigInput.value))

const opA = ref('837.63')
const opB = ref('836.25')
const opType = ref<'+' | '-' | '*' | '/'>('-')
const opResult = computed(() => evaluateSigFigOperation(opA.value, opB.value, opType.value))

const scaleReadingGuess = ref(27)

function selectDartMode(mode: keyof typeof dartPresets) {
  selectedDartMode.value = mode
  emit('complete')
}

function resetAll() {
  selectedDartMode.value = 'high-acc-high-prec'
  sigInput.value = '0.01080'
  opA.value = '837.63'
  opB.value = '836.25'
  opType.value = '-'
  scaleReadingGuess.value = 27
}
</script>

<template>
  <section
    id="sec-uncertainty"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div class="space-y-1">
        <UBadge variant="subtle" color="primary" size="sm">
          測量誤差 · 準確度、精密度與有效數字
        </UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          測量的不確定性與有效數字
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        class="self-start sm:self-auto"
        @click="resetAll"
      >
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-rose-400 bg-rose-50/50 dark:bg-rose-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300 mb-1">
        背景故事 · 為什麼計算機算出的 10 位小數不能全抄？
      </div>
      任何實際測量都存在儀器與人為的「不確定性」（只有「計數」如 12 顆雞蛋或「定義」如 1 kg = 1000 g 才是精確值）。如果用最小刻度為 5 °C 的溫度計測量，最後一位只能靠肉眼估計；把這份不精確帶進計算後，答案的精細度就必須由「最不精確的那個測量值」來把關！
    </div>

    <!-- Dartboard & Thermometer Scale -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
      <div class="min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-3">
        <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
          1. 準確度（Accuracy）vs. 精密度（Precision）
        </h3>
        <div class="flex flex-wrap gap-1.5">
          <UButton
            size="xs"
            :color="selectedDartMode === 'high-acc-high-prec' ? 'primary' : 'neutral'"
            :variant="selectedDartMode === 'high-acc-high-prec' ? 'solid' : 'outline'"
            @click="selectDartMode('high-acc-high-prec')"
          >
            高準確＋高精密
          </UButton>
          <UButton
            size="xs"
            :color="selectedDartMode === 'low-acc-high-prec' ? 'primary' : 'neutral'"
            :variant="selectedDartMode === 'low-acc-high-prec' ? 'solid' : 'outline'"
            @click="selectDartMode('low-acc-high-prec')"
          >
            低準確＋高精密
          </UButton>
          <UButton
            size="xs"
            :color="selectedDartMode === 'good-acc-low-prec' ? 'primary' : 'neutral'"
            :variant="selectedDartMode === 'good-acc-low-prec' ? 'solid' : 'outline'"
            @click="selectDartMode('good-acc-low-prec')"
          >
            平均準確＋低精密
          </UButton>
          <UButton
            size="xs"
            :color="selectedDartMode === 'low-acc-low-prec' ? 'primary' : 'neutral'"
            :variant="selectedDartMode === 'low-acc-low-prec' ? 'solid' : 'outline'"
            @click="selectDartMode('low-acc-low-prec')"
          >
            低準確＋低精密
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3">
          <svg viewBox="0 0 220 175" class="w-full h-auto max-w-[220px] mx-auto md:max-w-none select-none" role="img" aria-label="靶心準確度與精密度圖">
            <rect x="4" y="4" width="212" height="167" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" />
            <circle cx="110" cy="86" r="64" fill="var(--chem-svg-surface-alt)" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <circle cx="110" cy="86" r="42" fill="var(--chem-svg-area-amber)" opacity="0.55" stroke="var(--chem-svg-axis)" stroke-width="1" />
            <circle cx="110" cy="86" r="20" fill="var(--chem-svg-area-teal)" opacity="0.7" stroke="var(--chem-svg-axis)" stroke-width="1" />
            <circle cx="110" cy="86" r="4" fill="#0d9488" />
            <circle
              v-for="(pt, idx) in dartPresets[selectedDartMode]"
              :key="idx"
              :cx="110 + pt.x"
              :cy="86 + pt.y"
              r="4.5"
              fill="#e11d48"
              stroke="#ffffff"
              stroke-width="1.2"
            />
          </svg>
        </div>

        <div class="grid grid-cols-2 gap-2 text-xs">
          <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 p-2.5">
            <div class="text-slate-500 dark:text-stone-400">準確度（平均偏差）</div>
            <div class="font-semibold text-slate-800 dark:text-stone-200">{{ dartStats.accuracyLabel }}</div>
          </div>
          <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 p-2.5">
            <div class="text-slate-500 dark:text-stone-400">精密度（標準差）</div>
            <div class="font-semibold text-slate-800 dark:text-stone-200">{{ dartStats.precisionLabel }}</div>
          </div>
        </div>
      </div>

      <!-- Scale Reading & Significant Figures -->
      <div class="min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-3">
        <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
          2. 刻度估讀：確定數字 ＋ 1 位估計數字
        </h3>
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3">
          <svg viewBox="0 0 280 120" class="w-full h-auto max-w-full select-none" role="img" aria-label="溫度計刻度估讀圖">
            <rect x="4" y="4" width="272" height="112" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" />
            <!-- Scale bar from 20 to 35 C -->
            <line x1="30" y1="62" x2="250" y2="62" stroke="var(--chem-svg-axis)" stroke-width="2" />
            <g v-for="t in [20, 25, 30, 35]" :key="t">
              <line
                :x1="30 + ((t - 20) / 15) * 220"
                y1="48"
                :x2="30 + ((t - 20) / 15) * 220"
                y2="70"
                stroke="var(--chem-svg-axis)"
                stroke-width="2"
              />
              <text
                :x="30 + ((t - 20) / 15) * 220"
                y="88"
                text-anchor="middle"
                font-size="11"
                fill="var(--chem-svg-text)"
              >
                {{ t }}°C
              </text>
            </g>
            <!-- Liquid column -->
            <rect
              x="30"
              y="55"
              :width="Math.max(4, ((scaleReadingGuess - 20) / 15) * 220)"
              height="14"
              rx="3"
              fill="#e11d48"
              opacity="0.85"
            />
            <text x="140" y="28" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-rose-text)">
              讀數 = {{ scaleReadingGuess }} °C（個位數為估計值，共 2 位有效數字）
            </text>
          </svg>
        </div>
        <div class="space-y-1.5">
          <div class="flex justify-between text-xs">
            <span>調整液柱位置（最小刻度 5 °C）</span>
            <span class="font-mono font-semibold">{{ scaleReadingGuess }} °C</span>
          </div>
          <USlider v-model="scaleReadingGuess" :min="21" :max="34" :step="1" color="error" @update:model-value="emit('complete')" />
        </div>
      </div>
    </div>

    <!-- Significant Figures Analyzer & Operation Calculator -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
      <div class="min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-3">
        <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
          3. 有效數字拆解器
        </h3>
        <div class="flex flex-wrap items-center gap-2">
          <UInput v-model="sigInput" size="sm" class="w-36 font-mono" @update:model-value="emit('complete')" />
          <UButton
            v-for="preset in ['0.01080', '4.003', '5000', '5000.', '6.023e23']"
            :key="preset"
            size="xs"
            variant="soft"
            color="neutral"
            @click="sigInput = preset; emit('complete')"
          >
            {{ preset }}
          </UButton>
        </div>

        <div v-if="sigAnalysis.valid" class="rounded-lg bg-stone-50 dark:bg-stone-800/60 p-3 space-y-2">
          <div class="flex flex-wrap items-center gap-1 font-mono text-lg font-bold">
            <span
              v-for="(item, idx) in sigAnalysis.digitRoles"
              :key="idx"
              class="px-1 rounded"
              :class="{
                'bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-200':
                  item.role === 'nonzero' || item.role === 'captive-zero' || item.role === 'trailing-zero-sig',
                'bg-stone-200 text-stone-500 dark:bg-stone-700 dark:text-stone-400 line-through':
                  item.role === 'leading-zero' || item.role === 'trailing-zero-ambig',
                'text-slate-600 dark:text-stone-300': item.role === 'punctuation'
              }"
            >
              {{ item.char }}
            </span>
            <span v-if="sigAnalysis.exponentPart" class="text-sm text-slate-500 dark:text-stone-400">
              {{ sigAnalysis.exponentPart }}
            </span>
            <UBadge color="primary" variant="solid" size="sm" class="ml-2">
              {{ sigAnalysis.count }} 位有效數字
            </UBadge>
          </div>
          <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
            {{ sigAnalysis.explanationZh }}
          </p>
        </div>
        <p v-else class="text-xs text-rose-600 dark:text-rose-400">
          {{ sigAnalysis.explanationZh }}
        </p>
      </div>

      <div class="min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-3">
        <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
          4. 有效數字四則運算規則檢查
        </h3>
        <div class="flex flex-wrap items-center gap-2">
          <UInput v-model="opA" size="sm" class="w-24 font-mono" @update:model-value="emit('complete')" />
          <div class="flex gap-1">
            <UButton
              v-for="op in (['+', '-', '*', '/'] as const)"
              :key="op"
              size="xs"
              :color="opType === op ? 'primary' : 'neutral'"
              :variant="opType === op ? 'solid' : 'outline'"
              @click="opType = op; emit('complete')"
            >
              {{ op === '*' ? '×' : op === '/' ? '÷' : op }}
            </UButton>
          </div>
          <UInput v-model="opB" size="sm" class="w-24 font-mono" @update:model-value="emit('complete')" />
        </div>

        <div class="flex flex-wrap gap-1.5">
          <UButton size="xs" variant="soft" color="neutral" @click="opA = '20.42'; opB = '83.1'; opType = '+'; emit('complete')">
            加法示範 (20.42 + 83.1)
          </UButton>
          <UButton size="xs" variant="soft" color="neutral" @click="opA = '6.221'; opB = '5.2'; opType = '*'; emit('complete')">
            乘法示範 (6.221 × 5.2)
          </UButton>
        </div>

        <div v-if="opResult.valid" class="rounded-lg bg-stone-50 dark:bg-stone-800/60 p-3 space-y-1.5 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-slate-500 dark:text-stone-400">未進位原始值：{{ opResult.raw }}</span>
            <span class="font-mono text-sm font-bold text-teal-700 dark:text-teal-300">
              正確報告值：{{ opResult.formatted }}
            </span>
          </div>
          <p class="text-slate-600 dark:text-stone-400 leading-relaxed">
            {{ opResult.ruleSummaryZh }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
