<script setup lang="ts">
import {
  countDecayChainEmissions,
  estimateBeltCenterNeutrons,
  EVEN_ODD_STABLE_STATS,
  MAGIC_NEUTRON_NUMBERS,
  MAGIC_PROTON_NUMBERS,
  predictNuclearStability,
  U238_DECAY_CHAIN
} from '~/utils/ch21Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeTab = ref<'belt' | 'chain'>('belt')
const protonsZ = ref<number>(6)
const neutronsN = ref<number>(8)
const chainStep = ref<number>(0)

const prediction = computed(() => predictNuclearStability(protonsZ.value, neutronsN.value))
const chainSummary = countDecayChainEmissions(92, 238, 82, 206)

// SVG coordinate mapping for Belt of Stability (Z: 0..100, N: 0..160)
const svgW = 380
const svgH = 260
const padL = 46
const padR = 16
const padT = 16
const padB = 38

function toX(z: number) {
  return padL + (z / 100) * (svgW - padL - padR)
}

function toY(n: number) {
  return svgH - padB - (n / 160) * (svgH - padT - padB)
}

const beltCenterPath = computed(() => {
  const pts: string[] = []
  for (let z = 1; z <= 83; z += 2) {
    pts.push(`${toX(z).toFixed(1)},${toY(estimateBeltCenterNeutrons(z)).toFixed(1)}`)
  }
  return `M ${pts.join(' L ')}`
})

const beltBandPolygon = computed(() => {
  const upper: string[] = []
  const lower: string[] = []
  for (let z = 1; z <= 83; z += 2) {
    const c = estimateBeltCenterNeutrons(z)
    const tol = z <= 20 ? 1.8 : Math.max(2.5, z * 0.065)
    upper.push(`${toX(z).toFixed(1)},${toY(Math.min(160, c + tol)).toFixed(1)}`)
    lower.unshift(`${toX(z).toFixed(1)},${toY(Math.max(0, c - tol)).toFixed(1)}`)
  }
  return [...upper, ...lower].join(' ')
})

const quickNuclides = [
  { label: '¹⁴₆C（穩定帶上方）', z: 6, n: 8 },
  { label: '¹¹⁸₅₄Xe（穩定帶下方）', z: 54, n: 64 },
  { label: '⁵⁶₂₆Fe（穩定核心）', z: 26, n: 30 },
  { label: '²⁰⁸₈₂Pb（雙魔數）', z: 82, n: 126 },
  { label: '²³⁸₉₂U（Z ≥ 84）', z: 92, n: 146 }
]

function setNuclide(z: number, n: number) {
  protonsZ.value = z
  neutronsN.value = n
  emit('complete')
}

function advanceChain(delta: number) {
  chainStep.value = Math.max(0, Math.min(U238_DECAY_CHAIN.length - 1, chainStep.value + delta))
  emit('complete')
}

function resetLab() {
  activeTab.value = 'belt'
  protonsZ.value = 6
  neutronsN.value = 8
  chainStep.value = 0
}

const currentChainNode = computed(() => U238_DECAY_CHAIN[chainStep.value] ?? U238_DECAY_CHAIN[0]!)
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <!-- Header -->
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="primary" variant="subtle" size="xs">21-2 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">
            Belt of Stability, Magic Numbers &amp; Decay Chain
          </span>
        </div>
        <h2 class="mt-1 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
          核穩定帶（n/p 比）與鈾-238 放射性衰變鏈探索器
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        class="self-start sm:self-auto"
        @click="resetLab"
      >
        重設預設值
      </UButton>
    </div>

    <!-- Self-contained Story -->
    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-amber-950/30 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold tracking-wider text-amber-800 uppercase dark:text-amber-300">
        背景故事 · 為什麼多一顆中子，碳就變得不穩定？
      </div>
      原子核裡擠滿了帶正電的質子，照理說同性相斥早就該四分五裂，全靠短距離的<strong>強核力（Strong Nuclear Force）</strong>與中子充當「緩衝膠水」把原子核拉在一起。質子越多的重元素，需要更高比例的中子才能抵銷質子斥力；當一個核種的中子質子比（n/p）偏離這條<strong>核穩定帶（Belt of Stability）</strong>，就會自動選擇特定的衰變方式回到穩定地帶。
    </div>

    <!-- Mode Switch -->
    <div class="flex flex-wrap gap-2">
      <UButton
        size="xs"
        :color="activeTab === 'belt' ? 'primary' : 'neutral'"
        :variant="activeTab === 'belt' ? 'solid' : 'outline'"
        icon="i-lucide-compass"
        @click="activeTab = 'belt'; emit('complete')"
      >
        模式一：核穩定帶與魔數診斷
      </UButton>
      <UButton
        size="xs"
        :color="activeTab === 'chain' ? 'primary' : 'neutral'"
        :variant="activeTab === 'chain' ? 'solid' : 'outline'"
        icon="i-lucide-git-commit-vertical"
        @click="activeTab = 'chain'; emit('complete')"
      >
        模式二：²³⁸U → ²⁰⁶Pb 十四步衰變鏈
      </UButton>
    </div>

    <!-- TAB 1: Belt of Stability -->
    <div v-if="activeTab === 'belt'" class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <div class="min-w-0 space-y-4 lg:col-span-5">
        <div class="flex flex-wrap gap-1.5">
          <UButton
            v-for="item in quickNuclides"
            :key="item.label"
            size="xs"
            variant="soft"
            color="neutral"
            @click="setNuclide(item.z, item.n)"
          >
            {{ item.label }}
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-3">
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="text-slate-600 dark:text-stone-400">質子數（Z）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">
                {{ protonsZ }}（{{ prediction.symbol }}）
              </span>
            </div>
            <input
              v-model.number="protonsZ"
              type="range"
              min="1"
              max="96"
              step="1"
              class="chem-slider"
              @input="emit('complete')"
            >
          </div>

          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="text-slate-600 dark:text-stone-400">中子數（N）</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-300">
                {{ neutronsN }}（質量數 A = {{ prediction.a }}）
              </span>
            </div>
            <input
              v-model.number="neutronsN"
              type="range"
              min="0"
              max="155"
              step="1"
              class="chem-slider-amber"
              @input="emit('complete')"
            >
          </div>

          <div class="grid grid-cols-2 gap-2 pt-2 border-t border-stone-200 dark:border-stone-700">
            <div class="rounded-lg bg-white p-2.5 dark:bg-stone-900 border border-stone-200 dark:border-stone-700">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">目前 n/p 比</div>
              <div class="font-mono text-base font-extrabold text-slate-900 dark:text-stone-100">
                {{ prediction.nToPRatio.toFixed(2) }}
              </div>
            </div>
            <div class="rounded-lg bg-white p-2.5 dark:bg-stone-900 border border-stone-200 dark:border-stone-700">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">該 Z 參考穩定 n/p</div>
              <div class="font-mono text-base font-extrabold text-teal-700 dark:text-teal-300">
                {{ protonsZ >= 84 ? '無穩定核' : prediction.idealRatio.toFixed(2) }}
              </div>
            </div>
          </div>
        </div>

        <UAlert
          :color="prediction.region === 'on-belt' ? 'success' : prediction.region === 'heavy-unstable' ? 'error' : 'warning'"
          variant="soft"
          icon="i-lucide-shield-alert"
          :title="`核種 ${prediction.a}${prediction.symbol} 預測衰變模式`"
          :description="prediction.predictedDecayZh"
        />

        <div class="rounded-xl border border-stone-200 bg-stone-50/50 p-3 text-xs space-y-1.5 dark:border-stone-800 dark:bg-stone-800/40">
          <div class="font-bold text-slate-700 dark:text-stone-200">殼層魔數與偶偶配對檢查</div>
          <div class="flex flex-wrap gap-1.5">
            <UBadge :color="prediction.isMagicProton ? 'success' : 'neutral'" variant="subtle" size="xs">
              質子魔數：{{ prediction.isMagicProton ? `是（${protonsZ}）` : '否' }}
            </UBadge>
            <UBadge :color="prediction.isMagicNeutron ? 'success' : 'neutral'" variant="subtle" size="xs">
              中子魔數：{{ prediction.isMagicNeutron ? `是（${neutronsN}）` : '否' }}
            </UBadge>
            <UBadge v-if="prediction.isDoublyMagic" color="primary" variant="solid" size="xs">
              雙魔數核！
            </UBadge>
          </div>
          <p class="text-slate-600 dark:text-stone-400">
            配對型態：<strong>{{ prediction.parityZh }}</strong>（魔數：Z = {{ MAGIC_PROTON_NUMBERS.join(', ') }}；N = {{ MAGIC_NEUTRON_NUMBERS.join(', ') }}）
          </p>
        </div>
      </div>

      <!-- Right: Belt of Stability SVG -->
      <div class="min-w-0 space-y-4 lg:col-span-7">
        <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 dark:border-stone-800 dark:bg-stone-800/40">
          <svg
            :viewBox="`0 0 ${svgW} ${svgH}`"
            class="h-auto w-full max-w-full select-none"
            role="img"
            aria-label="Belt of stability plot of neutrons versus protons"
          >
            <!-- Grid lines -->
            <g stroke="var(--chem-svg-grid)" stroke-width="1">
              <line v-for="zTick in [20, 40, 60, 80, 100]" :key="`gx-${zTick}`" :x1="toX(zTick)" :y1="padT" :x2="toX(zTick)" :y2="svgH - padB" />
              <line v-for="nTick in [40, 80, 120, 160]" :key="`gy-${nTick}`" :x1="padL" :y1="toY(nTick)" :x2="svgW - padR" :y2="toY(nTick)" />
            </g>

            <!-- Z = 84 cutoff zone -->
            <rect
              :x="toX(84)"
              :y="padT"
              :width="toX(100) - toX(84)"
              :height="svgH - padT - padB"
              fill="var(--chem-svg-area-rose)"
              opacity="0.45"
            />
            <line :x1="toX(84)" :y1="padT" :x2="toX(84)" :y2="svgH - padB" stroke="#e11d48" stroke-width="1.2" stroke-dasharray="4 3" />
            <text :x="toX(92)" :y="padT + 14" text-anchor="middle" class="fill-rose-700 dark:fill-rose-300 text-[10px] font-bold">
              Z ≥ 84
            </text>
            <text :x="toX(92)" :y="padT + 27" text-anchor="middle" class="fill-rose-700 dark:fill-rose-300 text-[10px]">
              α 衰變區
            </text>

            <!-- 1:1 Reference Line -->
            <line
              :x1="toX(0)"
              :y1="toY(0)"
              :x2="toX(100)"
              :y2="toY(100)"
              stroke="#e11d48"
              stroke-width="1.5"
              stroke-dasharray="5 4"
            />
            <text :x="toX(76)" :y="toY(64)" class="fill-rose-600 dark:fill-rose-400 text-[10px] font-semibold">
              n/p = 1:1
            </text>

            <!-- Belt of Stability Band -->
            <polygon :points="beltBandPolygon" fill="var(--chem-svg-area-teal)" opacity="0.8" />
            <path :d="beltCenterPath" fill="none" stroke="#0f766e" stroke-width="2.2" />

            <!-- Region labels -->
            <text :x="toX(28)" :y="toY(125)" class="fill-amber-700 dark:fill-amber-300 text-[11px] font-bold">
              穩定帶上方：β⁻ 衰變
            </text>
            <text :x="toX(42)" :y="toY(28)" class="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold">
              穩定帶下方：β⁺ / EC
            </text>

            <!-- Selected Nuclide Marker -->
            <line :x1="toX(protonsZ)" :y1="toY(neutronsN)" :x2="toX(protonsZ)" :y2="svgH - padB" stroke="#0d9488" stroke-width="1" stroke-dasharray="3 3" />
            <line :x1="padL" :y1="toY(neutronsN)" :x2="toX(protonsZ)" :y2="toY(neutronsN)" stroke="#d97706" stroke-width="1" stroke-dasharray="3 3" />
            <circle
              :cx="toX(protonsZ)"
              :cy="toY(neutronsN)"
              r="6"
              fill="#0d9488"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="2"
            />
            <text
              :x="Math.min(svgW - 54, toX(protonsZ) + 9)"
              :y="Math.max(28, toY(neutronsN) - 8)"
              class="fill-slate-900 dark:fill-stone-100 text-[11px] font-extrabold"
            >
              {{ prediction.a }}{{ prediction.symbol }}
            </text>

            <!-- Axes -->
            <line :x1="padL" :y1="padT" :x2="padL" :y2="svgH - padB" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line :x1="padL" :y1="svgH - padB" :x2="svgW - padR" :y2="svgH - padB" stroke="var(--chem-svg-axis)" stroke-width="1.5" />

            <!-- Axis ticks & labels -->
            <g class="fill-slate-600 dark:fill-stone-400 text-[10px]" text-anchor="middle">
              <text v-for="zTick in [0, 20, 40, 60, 80, 100]" :key="`tx-${zTick}`" :x="toX(zTick)" :y="svgH - padB + 14">{{ zTick }}</text>
              <text :x="(padL + svgW - padR) / 2" :y="svgH - 6" class="font-bold text-[11px]">質子數 Z (Protons)</text>
            </g>
            <g class="fill-slate-600 dark:fill-stone-400 text-[10px]" text-anchor="end">
              <text v-for="nTick in [0, 40, 80, 120, 160]" :key="`ty-${nTick}`" :x="padL - 6" :y="toY(nTick) + 4">{{ nTick }}</text>
            </g>
            <text
              :x="14"
              :y="(padT + svgH - padB) / 2"
              :transform="`rotate(-90, 14, ${(padT + svgH - padB) / 2})`"
              text-anchor="middle"
              class="fill-slate-600 dark:fill-stone-400 text-[11px] font-bold"
            >
              中子數 N (Neutrons)
            </text>
          </svg>
        </div>

        <!-- Even-Odd Pairing Table -->
        <div class="w-full overflow-x-auto">
          <table class="w-full text-left text-xs border-collapse">
            <thead>
              <tr class="border-b border-stone-200 bg-stone-50 text-slate-600 dark:border-stone-800 dark:bg-stone-800/60 dark:text-stone-300">
                <th class="px-3 py-1.5 font-bold">質子／中子奇偶配對</th>
                <th class="px-3 py-1.5 font-bold">已知穩定核種數</th>
                <th class="px-3 py-1.5 font-bold">佔比</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-200 dark:divide-stone-800">
              <tr v-for="row in EVEN_ODD_STABLE_STATS" :key="row.labelZh">
                <td class="px-3 py-1.5 font-medium text-slate-800 dark:text-stone-200">{{ row.labelZh }}</td>
                <td class="px-3 py-1.5 font-mono font-bold text-teal-700 dark:text-teal-300">{{ row.stableCount }}</td>
                <td class="px-3 py-1.5 font-mono text-slate-600 dark:text-stone-400">{{ row.percent }}%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- TAB 2: U-238 Decay Chain -->
    <div v-else class="space-y-4">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/40">
        <div>
          <div class="text-xs font-semibold text-slate-500 dark:text-stone-400">
            第 {{ chainStep }} / 14 步 · 共 {{ chainSummary.alphaCount }} 次 α 衰變 + {{ chainSummary.betaCount }} 次 β⁻ 衰變
          </div>
          <div class="mt-1 text-base font-extrabold text-slate-900 dark:text-stone-100">
            目前核種：{{ currentChainNode.a }}{{ currentChainNode.symbol }}（Z = {{ currentChainNode.z }}）
            <UBadge
              class="ml-2"
              :color="currentChainNode.nextDecay === 'stable' ? 'success' : currentChainNode.nextDecay === 'alpha' ? 'primary' : 'warning'"
              variant="subtle"
              size="xs"
            >
              {{
                currentChainNode.nextDecay === 'stable'
                  ? '抵達穩定終點 ²⁰⁶Pb！'
                  : currentChainNode.nextDecay === 'alpha'
                    ? '下一步：α 衰變（Z−2, A−4）'
                    : '下一步：β⁻ 衰變（Z+1, A 不變）'
              }}
            </UBadge>
          </div>
        </div>
        <div class="flex flex-wrap gap-2">
          <UButton size="xs" variant="outline" color="neutral" :disabled="chainStep === 0" @click="advanceChain(-1)">
            上一步
          </UButton>
          <UButton size="xs" variant="solid" color="primary" :disabled="chainStep === U238_DECAY_CHAIN.length - 1" @click="advanceChain(1)">
            下一步衰變
          </UButton>
        </div>
      </div>

      <div class="flex flex-wrap gap-2">
        <button
          v-for="node in U238_DECAY_CHAIN"
          :key="node.step"
          type="button"
          class="rounded-lg border px-2.5 py-1.5 text-xs font-mono transition"
          :class="
            node.step === chainStep
              ? 'border-teal-500 bg-teal-600 text-white font-bold shadow-xs'
              : node.step < chainStep
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300'
                : 'border-stone-200 bg-white text-slate-600 hover:border-teal-400 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-400'
          "
          @click="chainStep = node.step; emit('complete')"
        >
          {{ node.step }}. <sup>{{ node.a }}</sup><sub>{{ node.z }}</sub>{{ node.symbol }}
        </button>
      </div>
    </div>
  </section>
</template>
