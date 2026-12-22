<script setup lang="ts">
const emit = defineEmits<{
  (e: 'complete'): void
}>()

const hasCompleted = ref(false)
function markDone() {
  if (!hasCompleted.value) {
    hasCompleted.value = true
    emit('complete')
  }
}

// 1. Spontaneity vs Temperature Interactive Lab (Ice / Water)
const ambientTempC = ref(20)
const iceStatus = computed(() => {
  if (ambientTempC.value > 0) {
    return {
      label: '冰塊自發熔化（正向自發）',
      badgeColor: 'success' as const,
      detail: '周圍溫度高於 0°C，熱量自發由環境流入冰塊；冰熔化成水為自發吸熱過程，逆向（水自動結冰）則為非自發。'
    }
  }
  if (ambientTempC.value < 0) {
    return {
      label: '液態水自發結冰（逆向自發）',
      badgeColor: 'warning' as const,
      detail: '周圍溫度低於 0°C，液態水會自發放熱結成冰；此時冰塊熔化變成非自發過程。'
    }
  }
  return {
    label: '固液動態平衡（T = 0°C）',
    badgeColor: 'primary' as const,
    detail: '在 101.3 kPa、0°C 下，冰熔化與水結冰速率相等，兩相處於可逆平衡狀態。'
  }
})

// 2. Irreversible vs Reversible Piston Simulation
type ExpansionStep = 'confined' | 'free-expanded' | 'recompressed'
const pistonStep = ref<ExpansionStep>('confined')

const pistonInfo = computed(() => {
  if (pistonStep.value === 'confined') {
    return {
      title: '初始狀態：氣體被隔板限制在右半部',
      workLabel: 'w = 0',
      surroundingsNote: '環境尚未對系統做功，左側為真空。',
      pistonX: 46,
      partitionVisible: true
    }
  }
  if (pistonStep.value === 'free-expanded') {
    return {
      title: '移除隔板：氣體自發向真空自由膨脹（不可逆）',
      workLabel: 'w = 0（無外壓抵抗，系統未做功）',
      surroundingsNote: '氣體瞬間充滿整個氣缸，完全不需外力協助，但不可能自己縮回右半部。',
      pistonX: 46,
      partitionVisible: false
    }
  }
  return {
    title: '推動活塞壓縮復原：環境必須對系統做功',
    workLabel: 'w > 0（環境對氣體做正功）',
    surroundingsNote: '雖然氣體回到原體積，但環境消耗了功並多出散失的熱能，留下永久改變——這正是不可逆過程的特徵！',
    pistonX: 180,
    partitionVisible: false
  }
})

function setPistonStep(step: ExpansionStep) {
  pistonStep.value = step
  markDone()
}

// 3. Quick Spontaneity Classification Challenge
interface SpontaneityCase {
  id: string
  prompt: string
  answer: 'spontaneous' | 'reverse' | 'equilibrium'
  explanation: string
}

const cases: SpontaneityCase[] = [
  {
    id: 'hot-metal',
    prompt: '將 150°C 的金屬塊放入 40°C 水中，水溫上升。',
    answer: 'spontaneous',
    explanation: '熱量會自發由高溫物體傳向低溫物體，直到達成熱平衡。'
  },
  {
    id: 'water-decomp',
    prompt: '室溫下的純水自動分解成 H₂(g) 與 O₂(g) 冒出氣泡。',
    answer: 'reverse',
    explanation: '室溫下水不會自發分解成氫與氧（必須靠電解提供電能）；相反方向（氫與氧結合生成水）才是自發的。'
  },
  {
    id: 'benzene-bp',
    prompt: '苯蒸氣在正常沸點 80.1°C、101.3 kPa 下凝結成液態苯。',
    answer: 'equilibrium',
    explanation: '在正常沸點與標準大氣壓下，液相與氣相處於動態平衡；若溫度降到 80.1°C 以下，凝結才會變成自發。'
  },
  {
    id: 'iron-rust',
    prompt: '潮濕空氣中的鐵釘逐漸氧化生鏽。',
    answer: 'spontaneous',
    explanation: '鐵生鏽雖然速率很慢，但不需要外力干預就會自行發生，屬於自發過程（自發不等於快速！）。'
  }
]

const selectedAnswers = ref<Record<string, 'spontaneous' | 'reverse' | 'equilibrium'>>({})

function answerCase(id: string, choice: 'spontaneous' | 'reverse' | 'equilibrium') {
  selectedAnswers.value = { ...selectedAnswers.value, [id]: choice }
  markDone()
}

function resetLab() {
  ambientTempC.value = 20
  pistonStep.value = 'confined'
  selectedAnswers.value = {}
}

// Deterministic gas particles for SVG
const gasParticles = [
  { cxConfined: 215, cxExpanded: 85, cy: 62 },
  { cxConfined: 245, cxExpanded: 132, cy: 96 },
  { cxConfined: 272, cxExpanded: 175, cy: 58 },
  { cxConfined: 298, cxExpanded: 224, cy: 108 },
  { cxConfined: 230, cxExpanded: 268, cy: 76 },
  { cxConfined: 262, cxExpanded: 304, cy: 92 },
  { cxConfined: 288, cxExpanded: 112, cy: 114 },
  { cxConfined: 205, cxExpanded: 196, cy: 84 }
]
</script>

<template>
  <section
    id="sec-spontaneity-paths"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <span class="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
          核心概念 · 方向性與熱力學路徑
        </span>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          自發過程、方向性與可逆路徑
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        @click="resetLab"
      >
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 摔破的雞蛋為什麼不會自己拼回去？
      </div>
      放手讓雞蛋掉在地上會瞬間摔碎、鐵釘淋雨會慢慢生鏽、剛泡好的熱茶放在桌上終究會變涼。大自然中的物理與化學變化有著明確的「單行道」方向——不需要外力協助就能自行發生的稱為<strong>自發過程（Spontaneous Process）</strong>，其逆向則必為<strong>非自發（Nonspontaneous）</strong>。不過，自發並不等於「很快」，也不代表一定要「放熱」：室溫下的冰塊就會吸熱並自發融化！
    </div>

    <!-- Part A: Temperature & Spontaneity + Key Distinctions -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
            溫度如何決定自發方向？（冰 ⇌ 水）
          </h3>
          <UBadge :color="iceStatus.badgeColor" variant="soft" size="sm">
            {{ ambientTempC }} °C
          </UBadge>
        </div>
        <div class="space-y-1.5">
          <div class="flex items-center justify-between text-xs text-slate-600 dark:text-stone-400">
            <span>環境溫度（101.3 kPa）</span>
            <span class="font-mono font-semibold text-slate-800 dark:text-stone-200">{{ ambientTempC }} °C ({{ (ambientTempC + 273.15).toFixed(1) }} K)</span>
          </div>
          <input
            v-model.number="ambientTempC"
            type="range"
            min="-20"
            max="35"
            step="1"
            class="chem-slider"
            @input="markDone"
          >
          <div class="flex justify-between text-[11px] text-slate-500 dark:text-stone-400">
            <span>−20 °C（冷凍）</span>
            <span>0 °C（平衡）</span>
            <span>+35 °C（室溫以上）</span>
          </div>
        </div>
        <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 space-y-1">
          <div class="text-xs font-bold text-teal-700 dark:text-teal-300">
            {{ iceStatus.label }}
          </div>
          <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
            {{ iceStatus.detail }}
          </p>
        </div>
      </div>

      <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-2.5">
        <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
          初學者最容易混淆的三件事
        </h3>
        <ul class="space-y-2 text-xs text-slate-700 dark:text-stone-300 leading-relaxed">
          <li class="flex items-start gap-2">
            <UIcon name="i-lucide-clock" class="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <span><strong>自發 ≠ 快速：</strong>熱力學只預測反應「會不會往某方向走」與「最終程度」，不管速率（酸鹼中和極快，鐵生鏽極慢，但兩者皆自發）。</span>
          </li>
          <li class="flex items-start gap-2">
            <UIcon name="i-lucide-zap" class="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
            <span><strong>非自發 ≠ 不可能：</strong>食鹽 NaCl 不會自己分解成鈉與氯氣，但只要輸入外部電能（電解），仍可強制驅動。</span>
          </li>
          <li class="flex items-start gap-2">
            <UIcon name="i-lucide-flame" class="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
            <span><strong>自發 ≠ 必定放熱：</strong>多數自發反應放熱，但冰在室溫熔化、硝酸銨溶於水吸熱降溫，都是<strong>自發的吸熱過程</strong>——代表能量下降之外，還有另一股驅動力（熵）！</span>
          </li>
        </ul>
      </div>
    </div>

    <!-- Part B: Reversible vs Irreversible Piston Lab -->
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/30 p-4 space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
            互動實驗 · 為什麼所有真實自發過程都是「不可逆」的？
          </h3>
          <p class="text-xs text-slate-600 dark:text-stone-400 mt-0.5">
            比較理想氣體向真空自由膨脹與活塞壓縮復原：觀察功（w）與環境留下的淨變化。
          </p>
        </div>
        <div class="flex flex-wrap gap-2">
          <UButton
            size="xs"
            :variant="pistonStep === 'confined' ? 'solid' : 'outline'"
            color="primary"
            @click="setPistonStep('confined')"
          >
            1. 初始隔離
          </UButton>
          <UButton
            size="xs"
            :variant="pistonStep === 'free-expanded' ? 'solid' : 'outline'"
            color="warning"
            @click="setPistonStep('free-expanded')"
          >
            2. 移除隔板（自由膨脹）
          </UButton>
          <UButton
            size="xs"
            :variant="pistonStep === 'recompressed' ? 'solid' : 'outline'"
            color="error"
            @click="setPistonStep('recompressed')"
          >
            3. 外力壓回原狀
          </UButton>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3">
          <svg viewBox="0 0 360 155" class="w-full h-auto max-w-full select-none" role="img" aria-label="理想氣體不可逆自由膨脹與壓縮復原示意圖">
            <!-- Cylinder body -->
            <rect
              x="44"
              y="32"
              width="284"
              height="96"
              rx="6"
              fill="var(--chem-svg-surface-alt)"
              stroke="var(--chem-svg-axis)"
              stroke-width="2.5"
            />
            <!-- Gas region tint -->
            <rect
              :x="pistonStep === 'free-expanded' ? 46 : 186"
              y="34"
              :width="pistonStep === 'free-expanded' ? 280 : 140"
              height="92"
              fill="var(--chem-svg-area-teal)"
              opacity="0.55"
            />
            <!-- Piston rod & head -->
            <line
              x1="10"
              y1="80"
              :x2="pistonInfo.pistonX"
              y2="80"
              stroke="var(--chem-svg-axis)"
              stroke-width="5"
              stroke-linecap="round"
            />
            <rect
              :x="pistonInfo.pistonX"
              y="34"
              width="10"
              height="92"
              rx="2"
              fill="var(--chem-svg-axis)"
            />
            <!-- Movable partition -->
            <line
              v-if="pistonInfo.partitionVisible"
              x1="186"
              y1="32"
              x2="186"
              y2="128"
              stroke="#d97706"
              stroke-width="3"
              stroke-dasharray="5 3"
            />
            <text
              v-if="pistonInfo.partitionVisible"
              x="186"
              y="22"
              text-anchor="middle"
              font-size="11"
              fill="var(--chem-svg-amber-text)"
              font-weight="600"
            >
              可抽離隔板
            </text>
            <!-- Force arrow when recompressing -->
            <g v-if="pistonStep === 'recompressed'">
              <line x1="88" y1="80" x2="165" y2="80" stroke="#e11d48" stroke-width="3" />
              <polygon points="172,80 160,74 160,86" fill="#e11d48" />
              <text x="128" y="68" text-anchor="middle" font-size="11" fill="var(--chem-svg-rose-text)" font-weight="700">
                外力做功 (w &gt; 0)
              </text>
            </g>
            <!-- Vacuum label -->
            <text
              v-if="pistonStep === 'confined'"
              x="120"
              y="84"
              text-anchor="middle"
              font-size="12"
              fill="var(--chem-svg-muted)"
            >
              真空（Vacuum）
            </text>
            <!-- Gas particles -->
            <circle
              v-for="(p, idx) in gasParticles"
              :key="idx"
              :cx="pistonStep === 'free-expanded' ? p.cxExpanded : p.cxConfined"
              :cy="p.cy"
              r="5"
              fill="#0d9488"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="1.2"
            />
            <!-- Bottom axis labels -->
            <text x="186" y="146" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)">
              {{ pistonStep === 'confined' ? '左半真空 · 右半氣體' : pistonStep === 'free-expanded' ? '氣體充滿全缸（不可逆膨脹）' : '氣體回到右半，但環境已付出功' }}
            </text>
          </svg>
        </div>

        <div class="lg:col-span-5 min-w-0 space-y-2.5 text-xs">
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 space-y-1.5">
            <div class="font-bold text-slate-900 dark:text-stone-100">
              {{ pistonInfo.title }}
            </div>
            <div class="font-mono text-teal-700 dark:text-teal-300 font-semibold">
              {{ pistonInfo.workLabel }}
            </div>
            <p class="text-slate-600 dark:text-stone-400 leading-relaxed">
              {{ pistonInfo.surroundingsNote }}
            </p>
          </div>
          <div class="rounded-lg bg-teal-50/50 dark:bg-teal-950/35 border border-teal-200 dark:border-teal-800/70 p-3 text-slate-700 dark:text-stone-300 leading-relaxed">
            <strong>可逆過程（Reversible）</strong>是理想極限：系統與環境僅差無限小的溫度（δT）或壓力，以無限慢的速度進行，能做最大功且復原後不留痕跡。<strong>所有真實自發過程皆為不可逆。</strong>
          </div>
        </div>
      </div>
    </div>

    <!-- Part C: Interactive Spontaneity Classification -->
    <div class="space-y-3">
      <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
        隨堂判斷 · 下列過程屬於正向自發、逆向自發，還是平衡？
      </h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div
          v-for="item in cases"
          :key="item.id"
          class="min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/30 p-3.5 space-y-2.5"
        >
          <p class="text-xs sm:text-sm font-medium text-slate-800 dark:text-stone-200">
            {{ item.prompt }}
          </p>
          <div class="flex flex-wrap gap-1.5">
            <UButton
              size="xs"
              :color="selectedAnswers[item.id] === 'spontaneous' ? (item.answer === 'spontaneous' ? 'success' : 'error') : 'neutral'"
              :variant="selectedAnswers[item.id] === 'spontaneous' ? 'solid' : 'outline'"
              @click="answerCase(item.id, 'spontaneous')"
            >
              正向自發
            </UButton>
            <UButton
              size="xs"
              :color="selectedAnswers[item.id] === 'reverse' ? (item.answer === 'reverse' ? 'success' : 'error') : 'neutral'"
              :variant="selectedAnswers[item.id] === 'reverse' ? 'solid' : 'outline'"
              @click="answerCase(item.id, 'reverse')"
            >
              逆向自發
            </UButton>
            <UButton
              size="xs"
              :color="selectedAnswers[item.id] === 'equilibrium' ? (item.answer === 'equilibrium' ? 'success' : 'error') : 'neutral'"
              :variant="selectedAnswers[item.id] === 'equilibrium' ? 'solid' : 'outline'"
              @click="answerCase(item.id, 'equilibrium')"
            >
              平衡狀態
            </UButton>
          </div>
          <p
            v-if="selectedAnswers[item.id]"
            class="text-xs leading-relaxed rounded-lg p-2"
            :class="selectedAnswers[item.id] === item.answer
              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
              : 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300'"
          >
            {{ selectedAnswers[item.id] === item.answer ? '答對了！' : '再想想：' }}{{ item.explanation }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
