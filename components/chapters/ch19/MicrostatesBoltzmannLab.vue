<script setup lang="ts">
import {
  calcAllInLeftProbability,
  calcBoltzmannEntropy,
  calcTwoDiceDistribution,
  calcTwoFlaskDistribution,
  formatScientific
} from '~/utils/ch19Chem'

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

// 1. Two-flask microstates explorer
const particleCount = ref(4)
const distribution = computed(() => calcTwoFlaskDistribution(particleCount.value))
const totalMicrostates = computed(() => Math.pow(2, particleCount.value))
const allLeftProb = computed(() => calcAllInLeftProbability(particleCount.value))
const maxMicrostateRow = computed(() => {
  return distribution.value.reduce((best, cur) => (cur.microstates > best.microstates ? cur : best), distribution.value[0]!)
})

// Show explicit 2-molecule microstates when N=2 or general histogram
const selectedMacroLeft = ref(2)
watch(particleCount, (n) => {
  selectedMacroLeft.value = Math.floor(n / 2)
})

function selectCount(n: number) {
  particleCount.value = n
  markDone()
}

// 2. Molecular motions switcher
type MotionMode = 'translation' | 'rotation' | 'vibration'
const motionMode = ref<MotionMode>('translation')
const motionDetails: Record<MotionMode, { title: string; subtitle: string; note: string }> = {
  translation: {
    title: '平動（Translational Motion）',
    subtitle: '整個分子在空間中直線移動',
    note: '所有氣體粒子（包含單原子 Ar 與多原子 H₂O）都具有平動自由度；氣體的平動空間遠大於液體與固體。'
  },
  rotation: {
    title: '轉動（Rotational Motion）',
    subtitle: '整個分子繞著軸線像陀螺般旋轉',
    note: '單原子氣體（如 Ar）沒有鍵結軸、不計轉動儲能；而 HCl、H₂O 等分子可繞多個軸轉動，因此擁有更多微觀狀態。'
  },
  vibration: {
    title: '振動（Vibrational Motion）',
    subtitle: '分子內部的原子沿化學鍵週期性伸縮或彎曲',
    note: '原子數愈多、分子愈複雜，振動模式就愈多（水分子有對稱伸縮、不對稱伸縮與彎曲振動），能儲存能量的方式也愈豐富！'
  }
}

// 3. Two-dice microstates (compact bonus view)
const showDice = ref(false)
const diceDist = calcTwoDiceDistribution()

function resetLab() {
  particleCount.value = 4
  selectedMacroLeft.value = 2
  motionMode.value = 'translation'
  showDice.value = false
}
</script>

<template>
  <section
    id="sec-microstates-boltzmann"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <span class="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
          微觀詮釋 · 統計熱力學與波茲曼
        </span>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          波茲曼微觀狀態（Microstates）與分子運動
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
        背景故事 · 為什麼氣體打開活栓後不會自己縮回單側燒瓶？
      </div>
      想像足球場進球瞬間，數萬名觀眾各自發出不同聲調，卻匯聚成一聲巨響。氣體的溫度與壓力是<strong>巨觀狀態（Macrostate）</strong>，而每個瞬間所有分子的位置與動能快照則是<strong>微觀狀態（Microstate）</strong>。奧地利物理學家波茲曼（Ludwig Boltzmann）提出著名的 <strong>S = k ln W</strong>（k = 1.38 × 10⁻²³ J/K）：對應的微觀狀態數 <strong>W</strong> 愈多，系統的熵就愈高！
    </div>

    <!-- Part 1: Two-Flask Probability Distribution -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3.5">
        <div class="flex items-center justify-between gap-2">
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
            雙燒瓶氣體分子分布模擬
          </h3>
          <UBadge color="primary" variant="soft" size="sm">N = {{ particleCount }} 分子</UBadge>
        </div>

        <div class="flex flex-wrap gap-1.5">
          <UButton
            v-for="n in [2, 3, 4, 6, 8, 12]"
            :key="n"
            size="xs"
            :variant="particleCount === n ? 'solid' : 'outline'"
            color="primary"
            @click="selectCount(n)"
          >
            {{ n }} 個
          </UButton>
        </div>

        <div class="grid grid-cols-2 gap-2.5 text-xs">
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
            <div class="text-slate-500 dark:text-stone-400">總微觀狀態 W<sub>total</sub></div>
            <div class="font-mono text-sm font-bold text-teal-600 dark:text-teal-400 mt-0.5">
              2<sup>{{ particleCount }}</sup> = {{ totalMicrostates.toLocaleString() }}
            </div>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
            <div class="text-slate-500 dark:text-stone-400">全擠在左瓶的機率</div>
            <div class="font-mono text-sm font-bold text-rose-600 dark:text-rose-400 mt-0.5">
              1 / {{ totalMicrostates.toLocaleString() }} ({{ (allLeftProb * 100).toFixed(2) }}%)
            </div>
          </div>
        </div>

        <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 text-xs space-y-1">
          <div class="font-bold text-slate-800 dark:text-stone-200">
            最可能狀態：左 {{ maxMicrostateRow.leftCount }} ／ 右 {{ maxMicrostateRow.rightCount }}
          </div>
          <p class="text-slate-600 dark:text-stone-400 leading-relaxed">
            共有 <strong>{{ maxMicrostateRow.microstates }}</strong> 種排列（機率 {{ (maxMicrostateRow.probability * 100).toFixed(1) }}%），對應熵 S = k ln({{ maxMicrostateRow.microstates }}) = {{ formatScientific(calcBoltzmannEntropy(maxMicrostateRow.microstates), 2) }} J/K。
          </p>
        </div>

        <div class="rounded-lg bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 p-3 text-xs text-slate-700 dark:text-stone-300 leading-relaxed">
          <strong>當分子數擴大到 1 mol（6.02 × 10²³）：</strong>全擠回左燒瓶的機率是 (1/2)<sup>6.02×10²³</sup>，幾乎為零！這就是為何氣體自發均勻擴散，絕不會自動退回單側。
        </div>
      </div>

      <!-- SVG Histogram of Microstates -->
      <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3 sm:p-4 flex flex-col justify-between gap-3">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span class="font-bold text-slate-800 dark:text-stone-200">微觀狀態數 W 分布直方圖（左瓶分子數）</span>
          <span class="text-slate-500 dark:text-stone-400">左右均分時 W 最大、熵最高</span>
        </div>

        <svg viewBox="0 0 400 200" class="w-full h-auto max-w-full select-none" role="img" aria-label="雙燒瓶氣體分子微觀狀態分布長條圖">
          <!-- Axes -->
          <line x1="42" y1="20" x2="42" y2="162" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
          <line x1="42" y1="162" x2="386" y2="162" stroke="var(--chem-svg-axis)" stroke-width="1.5" />

          <!-- Bars -->
          <g v-for="(row, idx) in distribution" :key="row.leftCount">
            <rect
              :x="50 + idx * (328 / distribution.length) + 3"
              :y="162 - (row.microstates / maxMicrostateRow.microstates) * 124"
              :width="Math.max(10, (328 / distribution.length) - 6)"
              :height="Math.max(3, (row.microstates / maxMicrostateRow.microstates) * 124)"
              rx="3"
              :fill="row.leftCount === maxMicrostateRow.leftCount ? '#0d9488' : (row.leftCount === particleCount || row.leftCount === 0 ? '#e11d48' : '#14b8a6')"
              :opacity="row.leftCount === maxMicrostateRow.leftCount ? 1 : 0.72"
            />
            <text
              v-if="distribution.length <= 9 || idx % 2 === 0 || row.leftCount === maxMicrostateRow.leftCount"
              :x="50 + idx * (328 / distribution.length) + (328 / distribution.length) / 2"
              :y="156 - (row.microstates / maxMicrostateRow.microstates) * 124"
              text-anchor="middle"
              font-size="10"
              fill="var(--chem-svg-text)"
              font-weight="600"
            >
              {{ row.microstates }}
            </text>
            <text
              :x="50 + idx * (328 / distribution.length) + (328 / distribution.length) / 2"
              y="177"
              text-anchor="middle"
              font-size="10"
              fill="var(--chem-svg-muted)"
            >
              {{ row.leftCount }}
            </text>
          </g>

          <text x="214" y="194" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)">
            左燒瓶中的分子數（右燒瓶 = N − 左）
          </text>
          <text x="14" y="92" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)" transform="rotate(-90 14 92)">
            微觀狀態數 W
          </text>
        </svg>

        <div class="flex items-center justify-between gap-2 pt-1 border-t border-stone-200 dark:border-stone-800">
          <span class="text-xs text-slate-600 dark:text-stone-400">
            類比思考：擲兩顆骰子的點數總和也是同樣原理！
          </span>
          <UButton size="xs" variant="soft" color="neutral" @click="showDice = !showDice; markDone()">
            {{ showDice ? '隱藏骰子對照' : '看雙骰子微觀狀態' }}
          </UButton>
        </div>

        <div v-if="showDice" class="w-full overflow-x-auto">
          <table class="w-full text-xs text-center border-collapse">
            <thead>
              <tr class="border-b border-stone-200 dark:border-stone-700 text-slate-500 dark:text-stone-400">
                <th class="py-1.5 px-1.5">總和</th>
                <th v-for="d in diceDist" :key="d.sum" class="py-1.5 px-1.5 font-mono" :class="d.sum === 7 ? 'text-teal-600 dark:text-teal-400 font-bold' : ''">{{ d.sum }}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="py-1.5 px-1.5 text-slate-500 dark:text-stone-400">W</td>
                <td v-for="d in diceDist" :key="d.sum" class="py-1.5 px-1.5 font-mono" :class="d.sum === 7 ? 'text-teal-600 dark:text-teal-400 font-bold bg-teal-50/70 dark:bg-teal-950/40 rounded' : 'text-slate-700 dark:text-stone-300'">{{ d.microstates }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Part 2: Three Types of Molecular Motion -->
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/30 p-4 space-y-3.5">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
            分子儲存能量的三種運動自由度（以 H₂O 為例）
          </h3>
          <p class="text-xs text-slate-600 dark:text-stone-400 mt-0.5">
            運動方式愈多，分子分配動能的微觀狀態 W 就愈龐大，標準莫耳熵 S° 也愈高。
          </p>
        </div>
        <div class="flex flex-wrap gap-1.5">
          <UButton size="xs" :variant="motionMode === 'translation' ? 'solid' : 'outline'" color="primary" @click="motionMode = 'translation'; markDone()">平動</UButton>
          <UButton size="xs" :variant="motionMode === 'rotation' ? 'solid' : 'outline'" color="secondary" @click="motionMode = 'rotation'; markDone()">轉動</UButton>
          <UButton size="xs" :variant="motionMode === 'vibration' ? 'solid' : 'outline'" color="success" @click="motionMode = 'vibration'; markDone()">振動</UButton>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div class="lg:col-span-5 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3">
          <svg viewBox="0 0 280 140" class="w-full h-auto max-w-[260px] mx-auto lg:max-w-none select-none" role="img" aria-label="水分子平動轉動與振動模式示意圖">
            <!-- Translation -->
            <g v-if="motionMode === 'translation'">
              <line x1="40" y1="70" x2="230" y2="70" stroke="#0d9488" stroke-width="2.5" stroke-dasharray="5 3" />
              <polygon points="242,70 228,63 228,77" fill="#0d9488" />
              <g transform="translate(110, 62)">
                <line x1="0" y1="0" x2="-22" y2="20" stroke="var(--chem-svg-axis)" stroke-width="3" />
                <line x1="0" y1="0" x2="22" y2="20" stroke="var(--chem-svg-axis)" stroke-width="3" />
                <circle cx="0" cy="0" r="14" fill="#e11d48" />
                <circle cx="-22" cy="20" r="9" fill="#cbd5e1" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
                <circle cx="22" cy="20" r="9" fill="#cbd5e1" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
              </g>
              <text x="140" y="124" text-anchor="middle" font-size="11" fill="var(--chem-svg-teal-text)" font-weight="600">整顆分子沿空間平移</text>
            </g>

            <!-- Rotation -->
            <g v-else-if="motionMode === 'rotation'">
              <line x1="140" y1="16" x2="140" y2="112" stroke="var(--chem-svg-muted)" stroke-width="1.5" stroke-dasharray="4 3" />
              <path d="M 118 28 A 28 10 0 1 1 162 28" fill="none" stroke="#d97706" stroke-width="2.5" />
              <polygon points="164,31 155,24 166,21" fill="#d97706" />
              <g transform="translate(140, 66)">
                <line x1="0" y1="0" x2="-28" y2="22" stroke="var(--chem-svg-axis)" stroke-width="3" />
                <line x1="0" y1="0" x2="28" y2="22" stroke="var(--chem-svg-axis)" stroke-width="3" />
                <circle cx="0" cy="0" r="15" fill="#e11d48" />
                <circle cx="-28" cy="22" r="9.5" fill="#cbd5e1" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
                <circle cx="28" cy="22" r="9.5" fill="#cbd5e1" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
              </g>
              <text x="140" y="128" text-anchor="middle" font-size="11" fill="var(--chem-svg-amber-text)" font-weight="600">分子繞對稱軸翻轉自旋</text>
            </g>

            <!-- Vibration -->
            <g v-else>
              <g transform="translate(140, 56)">
                <line x1="0" y1="0" x2="-30" y2="26" stroke="var(--chem-svg-axis)" stroke-width="3" />
                <line x1="0" y1="0" x2="30" y2="26" stroke="var(--chem-svg-axis)" stroke-width="3" />
                <!-- Vibration arrows -->
                <line x1="-38" y1="33" x2="-52" y2="45" stroke="#059669" stroke-width="2.5" />
                <polygon points="-56,48 -46,45 -52,38" fill="#059669" />
                <line x1="38" y1="33" x2="52" y2="45" stroke="#059669" stroke-width="2.5" />
                <polygon points="56,48 52,38 46,45" fill="#059669" />
                <circle cx="0" cy="0" r="15" fill="#e11d48" />
                <circle cx="-30" cy="26" r="9.5" fill="#cbd5e1" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
                <circle cx="30" cy="26" r="9.5" fill="#cbd5e1" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
              </g>
              <text x="140" y="128" text-anchor="middle" font-size="11" fill="var(--chem-svg-emerald-text)" font-weight="600">O–H 鍵週期性伸縮與彎曲</text>
            </g>
          </svg>
        </div>

        <div class="lg:col-span-7 min-w-0 space-y-2 text-xs">
          <div class="text-sm font-bold text-slate-900 dark:text-stone-100">
            {{ motionDetails[motionMode].title }}
          </div>
          <div class="text-teal-700 dark:text-teal-300 font-medium">
            {{ motionDetails[motionMode].subtitle }}
          </div>
          <p class="text-slate-600 dark:text-stone-400 leading-relaxed">
            {{ motionDetails[motionMode].note }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
