<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  DISCOVERY_ERAS,
  MENDELEEV_EKA_SILICON,
  MOSELEY_XRAY_DATA,
  fitMoseleyLine,
  moseleyFrequencyHz,
  predictMoseleyWavelengthPm
} from '~/utils/ch07Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('era')
const selectedEraId = ref(DISCOVERY_ERAS[0]!.id)
const probeZ = ref(26) // Default: Iron (Z=26)

const tabItems = [
  { label: '元素發現年代', value: 'era', icon: 'i-lucide-clock' },
  { label: '門得列夫預言', value: 'mendeleev', icon: 'i-lucide-sparkles' },
  { label: '莫斯利 X 光定律', value: 'moseley', icon: 'i-lucide-activity' }
]

const selectedEra = computed(() => {
  return DISCOVERY_ERAS.find((e) => e.id === selectedEraId.value) ?? DISCOVERY_ERAS[0]!
})

const moseleyFit = computed(() => fitMoseleyLine(MOSELEY_XRAY_DATA))
const probeWavelengthPm = computed(() => predictMoseleyWavelengthPm(probeZ.value, moseleyFit.value))
const probeSqrtFreq = computed(() => Math.sqrt(moseleyFrequencyHz(probeWavelengthPm.value)) / 1e8)

const probeElementLabel = computed(() => {
  const known: Record<number, string> = {
    10: 'Ne（氖）',
    18: 'Ar（氬，原子量 39.95）',
    19: 'K（鉀，原子量 39.10）',
    20: 'Ca（鈣）',
    26: 'Fe（鐵）',
    30: 'Zn（鋅）',
    36: 'Kr（氪）',
    40: 'Zr（鋯）',
    43: 'Tc（鎝，類錳空位）',
    50: 'Sn（錫）'
  }
  return known[probeZ.value] ?? `原子序 Z = ${probeZ.value}`
})

// SVG mapping for Moseley plot: Z in [0..55], sqrt(nu)/1e8 in [0..30]
const svgW = 420
const svgH = 240
const pad = { left: 54, right: 20, top: 20, bottom: 38 }
const plotW = svgW - pad.left - pad.right
const plotH = svgH - pad.top - pad.bottom

function mapX(z: number): number {
  return pad.left + (z / 55) * plotW
}

function mapY(sqrtNu1e8: number): number {
  return pad.top + plotH - (sqrtNu1e8 / 28) * plotH
}

const moseleyPointsSvg = computed(() =>
  MOSELEY_XRAY_DATA.map((p) => {
    const sq = Math.sqrt(moseleyFrequencyHz(p.wavelengthPm)) / 1e8
    return {
      ...p,
      sqrtNu1e8: sq,
      cx: mapX(p.z),
      cy: mapY(sq)
    }
  })
)

const lineStart = computed(() => ({
  x: mapX(8),
  y: mapY((moseleyFit.value.slope * 8 + moseleyFit.value.intercept) / 1e8)
}))

const lineEnd = computed(() => ({
  x: mapX(52),
  y: mapY((moseleyFit.value.slope * 52 + moseleyFit.value.intercept) / 1e8)
}))

function handleInteract() {
  emit('complete')
}

function selectEra(id: string) {
  selectedEraId.value = id
  handleInteract()
}

function resetDefaults() {
  activeTab.value = 'era'
  selectedEraId.value = DISCOVERY_ERAS[0]!.id
  probeZ.value = 26
}
</script>

<template>
  <section
    id="sec-periodic-history"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div class="space-y-1">
        <div class="flex flex-wrap items-center gap-2">
          <UBadge color="primary" variant="subtle" size="sm">核心概念 · 週期表演進</UBadge>
          <UBadge color="neutral" variant="soft" size="sm">門得列夫與莫斯利</UBadge>
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          1. 週期表的誕生與原子序密碼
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

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 從黃金到 X 光的排隊規則
      </div>
      金、銀、銅在數千年前就被古人發現，因為它們化學性質不活潑，常以純金屬形態直接存在於自然界；但大多數元素都牢牢鎖在化合物中，直到 19 世紀化學技術進步才陸續被分離出來。當已知元素暴增到超過 60 種，科學家發現按「原子量」排列會出現週期性重複的化學性質，但卻遇到奇怪的例外：氬（Ar）比鉀（K）重，性質卻應該排在鉀前面。究竟是哪個物理量真正決定了元素的座位？
    </div>

    <UTabs v-model="activeTab" :items="tabItems" @update:model-value="handleInteract" />

    <!-- Tab 1: Discovery Eras -->
    <div v-if="activeTab === 'era'" class="space-y-4">
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="era in DISCOVERY_ERAS"
          :key="era.id"
          size="xs"
          :color="selectedEraId === era.id ? 'primary' : 'neutral'"
          :variant="selectedEraId === era.id ? 'solid' : 'soft'"
          @click="selectEra(era.id)"
        >
          {{ era.periodRange }} · {{ era.labelZh }} ({{ era.count }})
        </UButton>
      </div>

      <div class="rounded-xl border p-4 space-y-3" :class="selectedEra.colorClass">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="font-bold text-sm sm:text-base">
            {{ selectedEra.labelZh }}（{{ selectedEra.periodRange }}）
          </div>
          <UBadge color="neutral" variant="solid" size="sm">
            此時期發現約 {{ selectedEra.count }} 種元素
          </UBadge>
        </div>
        <p class="text-xs sm:text-sm leading-relaxed">
          {{ selectedEra.summaryZh }}
        </p>
        <div class="flex flex-wrap gap-1.5 pt-1">
          <span
            v-for="el in selectedEra.highlightElements"
            :key="el"
            class="inline-flex items-center justify-center rounded-lg border border-current/25 bg-white/70 dark:bg-stone-900/60 px-2.5 py-1 text-xs font-bold"
          >
            {{ el }}
          </span>
        </div>
      </div>
    </div>

    <!-- Tab 2: Mendeleev Eka-Silicon Prediction -->
    <div v-else-if="activeTab === 'mendeleev'" class="space-y-4">
      <p class="text-xs sm:text-sm text-slate-600 dark:text-stone-400 leading-relaxed">
        1869 年門得列夫（Dmitri Mendeleev）堅持把性質相似的元素放進同一縱行（族），因此大膽在表中留下空位，並預言矽（Si）正下方尚未發現的元素「類矽（eka-silicon）」的性質。15 年後鍺（Ge）被發現，實測結果幾乎完全吻合：
      </p>
      <div class="w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
        <table class="w-full text-left text-xs sm:text-sm border-collapse">
          <thead class="bg-stone-100/80 dark:bg-stone-800/80 text-slate-700 dark:text-stone-200">
            <tr>
              <th class="px-3 py-2.5 font-semibold">性質項目</th>
              <th class="px-3 py-2.5 font-semibold text-amber-800 dark:text-amber-300">1871 年門得列夫預言（類矽）</th>
              <th class="px-3 py-2.5 font-semibold text-teal-800 dark:text-teal-300">1886 年鍺（Ge）實測值</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-stone-200 dark:divide-stone-800">
            <tr
              v-for="row in MENDELEEV_EKA_SILICON"
              :key="row.propertyZh"
              class="hover:bg-stone-50 dark:hover:bg-stone-800/40"
            >
              <td class="px-3 py-2 font-medium text-slate-800 dark:text-stone-200">{{ row.propertyZh }}</td>
              <td class="px-3 py-2 text-slate-600 dark:text-stone-400">{{ row.predicted1871 }}</td>
              <td class="px-3 py-2 font-semibold text-teal-700 dark:text-teal-300">{{ row.observedGe1886 }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Tab 3: Moseley X-ray Law -->
    <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <label for="moseley-z-slider" class="text-xs sm:text-sm font-semibold text-slate-800 dark:text-stone-200">
              探索元素原子序（Atomic Number, Z）
            </label>
            <UBadge color="primary" variant="subtle">{{ probeElementLabel }}</UBadge>
          </div>
          <input
            id="moseley-z-slider"
            v-model.number="probeZ"
            type="range"
            min="10"
            max="50"
            step="1"
            class="chem-slider"
            @input="handleInteract"
          />
          <div class="flex flex-wrap gap-1.5">
            <UButton size="xs" variant="soft" color="neutral" @click="probeZ = 18; handleInteract()">Ar (Z=18)</UButton>
            <UButton size="xs" variant="soft" color="neutral" @click="probeZ = 19; handleInteract()">K (Z=19)</UButton>
            <UButton size="xs" variant="soft" color="neutral" @click="probeZ = 26; handleInteract()">Fe (Z=26)</UButton>
            <UButton size="xs" variant="soft" color="neutral" @click="probeZ = 36; handleInteract()">Kr (Z=36)</UButton>
            <UButton size="xs" variant="soft" color="neutral" @click="probeZ = 43; handleInteract()">Tc (Z=43)</UButton>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-3 bg-white dark:bg-stone-900">
            <div class="text-xs text-slate-500 dark:text-stone-400">預測 X 光波長 λ</div>
            <div class="text-lg font-bold text-teal-700 dark:text-teal-300 mt-0.5">
              {{ probeWavelengthPm.toFixed(1) }} pm
            </div>
          </div>
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-3 bg-white dark:bg-stone-900">
            <div class="text-xs text-slate-500 dark:text-stone-400">頻率平方根 √ν</div>
            <div class="text-lg font-bold text-amber-700 dark:text-amber-300 mt-0.5">
              {{ probeSqrtFreq.toFixed(2) }} × 10⁸ Hz½
            </div>
          </div>
        </div>

        <UAlert
          color="primary"
          variant="soft"
          icon="i-lucide-lightbulb"
          title="為什麼 Ar 排在 K 前面？"
          description="1913 年莫斯利用高能電子轟擊元素，發現 X 光頻率的平方根 √ν 與原子核內的質子數（原子序 Z）成嚴格直線關係！雖然 Ar 原子量（39.95）大於 K（39.10），但 Ar 只有 18 個質子、K 有 19 個質子，按 Z 排列所有性質便完美歸位。"
        />
      </div>

      <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
        <div class="text-xs font-semibold text-slate-700 dark:text-stone-300 mb-2">
          莫斯利定律：特徵 X 光頻率平方根（√ν）vs. 原子序（Z）
        </div>
        <svg :viewBox="`0 0 ${svgW} ${svgH}`" class="w-full h-auto max-w-full select-none">
          <!-- Grid lines -->
          <line
            v-for="g in [5, 10, 15, 20, 25]"
            :key="`gy-${g}`"
            :x1="pad.left"
            :x2="svgW - pad.right"
            :y1="mapY(g)"
            :y2="mapY(g)"
            stroke="var(--chem-svg-grid)"
            stroke-dasharray="3 3"
          />
          <line
            v-for="gz in [10, 20, 30, 40, 50]"
            :key="`gx-${gz}`"
            :x1="mapX(gz)"
            :x2="mapX(gz)"
            :y1="pad.top"
            :y2="svgH - pad.bottom"
            stroke="var(--chem-svg-grid)"
            stroke-dasharray="3 3"
          />
          <!-- Axes -->
          <line :x1="pad.left" :x2="svgW - pad.right" :y1="svgH - pad.bottom" :y2="svgH - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
          <line :x1="pad.left" :x2="pad.left" :y1="pad.top" :y2="svgH - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />

          <!-- Linear fit -->
          <line
            :x1="lineStart.x"
            :y1="lineStart.y"
            :x2="lineEnd.x"
            :y2="lineEnd.y"
            stroke="#0d9488"
            stroke-width="2.2"
          />

          <!-- Experimental reference points -->
          <g v-for="pt in moseleyPointsSvg" :key="pt.symbol">
            <circle :cx="pt.cx" :cy="pt.cy" r="4.5" fill="#0d9488" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
            <text
              :x="pt.cx"
              :y="pt.cy - 9"
              text-anchor="middle"
              font-size="11"
              font-weight="600"
              fill="var(--chem-svg-text)"
            >
              {{ pt.symbol }}
            </text>
          </g>

          <!-- Interactive Probe Point -->
          <line
            :x1="mapX(probeZ)"
            :x2="mapX(probeZ)"
            :y1="mapY(probeSqrtFreq)"
            :y2="svgH - pad.bottom"
            stroke="#d97706"
            stroke-dasharray="4 3"
            stroke-width="1.5"
          />
          <line
            :x1="pad.left"
            :x2="mapX(probeZ)"
            :y1="mapY(probeSqrtFreq)"
            :y2="mapY(probeSqrtFreq)"
            stroke="#d97706"
            stroke-dasharray="4 3"
            stroke-width="1.5"
          />
          <circle
            :cx="mapX(probeZ)"
            :cy="mapY(probeSqrtFreq)"
            r="6.5"
            fill="#f59e0b"
            stroke="var(--chem-svg-point-stroke)"
            stroke-width="2"
          />

          <!-- Axis ticks & labels -->
          <text
            v-for="gz in [10, 20, 30, 40, 50]"
            :key="`lx-${gz}`"
            :x="mapX(gz)"
            :y="svgH - pad.bottom + 15"
            text-anchor="middle"
            font-size="11"
            fill="var(--chem-svg-muted)"
          >
            {{ gz }}
          </text>
          <text
            v-for="g in [5, 10, 15, 20, 25]"
            :key="`ly-${g}`"
            :x="pad.left - 8"
            :y="mapY(g) + 4"
            text-anchor="end"
            font-size="11"
            fill="var(--chem-svg-muted)"
          >
            {{ g }}
          </text>
          <text :x="pad.left + plotW / 2" :y="svgH - 4" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">
            原子序 Z（質子數）
          </text>
          <text
            :x="14"
            :y="pad.top + plotH / 2"
            text-anchor="middle"
            font-size="11"
            font-weight="600"
            fill="var(--chem-svg-text)"
            :transform="`rotate(-90, 14, ${pad.top + plotH / 2})`"
          >
            √ν (10⁸ Hz½)
          </text>
        </svg>
      </div>
    </div>
  </section>
</template>
