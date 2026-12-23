<script setup lang="ts">
import { XENON_SPECIES, computeAverageXeFBondEnthalpy } from '~/utils/ch22Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const selectedIdx = ref(1) // Default: XeF4
const active = computed(() => XENON_SPECIES[selectedIdx.value] ?? XENON_SPECIES[1]!)

const avgEnthalpies = [
  { formula: 'XeF₂', val: computeAverageXeFBondEnthalpy('XeF2') },
  { formula: 'XeF₄', val: computeAverageXeFBondEnthalpy('XeF4') },
  { formula: 'XeF₆', val: computeAverageXeFBondEnthalpy('XeF6') }
]

interface AtomNode {
  x: number
  y: number
  label: string
  color: string
  isDouble?: boolean
}

const diagramNodes = computed<{ atoms: AtomNode[]; lonePairs: Array<{ x: number; y: number }> }>(() => {
  const f = active.value.formula
  if (f === 'XeF₂') {
    return {
      atoms: [
        { x: 180, y: 40, label: 'F', color: '#0d9488' },
        { x: 180, y: 200, label: 'F', color: '#0d9488' }
      ],
      lonePairs: [
        { x: 118, y: 120 },
        { x: 242, y: 100 },
        { x: 242, y: 140 }
      ]
    }
  }
  if (f === 'XeF₄') {
    return {
      atoms: [
        { x: 115, y: 72, label: 'F', color: '#0d9488' },
        { x: 245, y: 72, label: 'F', color: '#0d9488' },
        { x: 115, y: 168, label: 'F', color: '#0d9488' },
        { x: 245, y: 168, label: 'F', color: '#0d9488' }
      ],
      lonePairs: [
        { x: 180, y: 58 },
        { x: 180, y: 182 }
      ]
    }
  }
  if (f === 'XeF₃⁺') {
    return {
      atoms: [
        { x: 180, y: 42, label: 'F', color: '#0d9488' },
        { x: 180, y: 198, label: 'F', color: '#0d9488' },
        { x: 258, y: 120, label: 'F', color: '#0d9488' }
      ],
      lonePairs: [
        { x: 116, y: 92 },
        { x: 116, y: 148 }
      ]
    }
  }
  if (f === 'XeO₃') {
    return {
      atoms: [
        { x: 115, y: 168, label: 'O', color: '#e11d48', isDouble: true },
        { x: 180, y: 188, label: 'O', color: '#e11d48', isDouble: true },
        { x: 245, y: 168, label: 'O', color: '#e11d48', isDouble: true }
      ],
      lonePairs: [{ x: 180, y: 58 }]
    }
  }
  if (f === 'XeO₄') {
    return {
      atoms: [
        { x: 180, y: 42, label: 'O', color: '#e11d48', isDouble: true },
        { x: 112, y: 165, label: 'O', color: '#e11d48', isDouble: true },
        { x: 248, y: 165, label: 'O', color: '#e11d48', isDouble: true },
        { x: 180, y: 188, label: 'O', color: '#e11d48', isDouble: true }
      ],
      lonePairs: []
    }
  }
  if (f === 'XeOF₄') {
    return {
      atoms: [
        { x: 180, y: 40, label: 'O', color: '#e11d48', isDouble: true },
        { x: 112, y: 100, label: 'F', color: '#0d9488' },
        { x: 248, y: 100, label: 'F', color: '#0d9488' },
        { x: 118, y: 160, label: 'F', color: '#0d9488' },
        { x: 242, y: 160, label: 'F', color: '#0d9488' }
      ],
      lonePairs: [{ x: 180, y: 186 }]
    }
  }
  if (f === 'XeO₂F₂') {
    return {
      atoms: [
        { x: 180, y: 42, label: 'F', color: '#0d9488' },
        { x: 180, y: 198, label: 'F', color: '#0d9488' },
        { x: 112, y: 102, label: 'O', color: '#e11d48', isDouble: true },
        { x: 112, y: 142, label: 'O', color: '#e11d48', isDouble: true }
      ],
      lonePairs: [{ x: 242, y: 120 }]
    }
  }
  // XeF6
  return {
    atoms: [
      { x: 180, y: 38, label: 'F', color: '#0d9488' },
      { x: 110, y: 78, label: 'F', color: '#0d9488' },
      { x: 250, y: 78, label: 'F', color: '#0d9488' },
      { x: 110, y: 162, label: 'F', color: '#0d9488' },
      { x: 250, y: 162, label: 'F', color: '#0d9488' },
      { x: 180, y: 202, label: 'F', color: '#0d9488' }
    ],
    lonePairs: [{ x: 238, y: 120 }]
  }
})

function selectSpecies(idx: number) {
  selectedIdx.value = idx
  emit('complete')
}

function resetLab() {
  selectedIdx.value = 1
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 sm:p-6 shadow-sm space-y-5 dark:border-stone-800 dark:bg-stone-900">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="primary" variant="subtle" size="xs">22-3 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">Noble Gases &amp; Xenon VSEPR</span>
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          打破「惰性」神話：氙化合物的幾何與鍵焓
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

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 1962 年震撼化學界的發現
      </div>
      長久以來人們都以為第 18 族鈍氣擁有完整的八隅體電子層，絕對不會與其他元素化合。但 1962 年化學家把最能奪取電子的氟氣（F₂）遇上較大、游離能較低的氙（Xe），竟然合成出穩定晶體！點選下列各種氙化合物，用 VSEPR 模型觀察孤對電子如何塑形分子。
    </div>

    <!-- Species Selector -->
    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="(sp, idx) in XENON_SPECIES"
        :key="sp.formula"
        size="xs"
        :color="sp.fluorineCount > 0 ? 'primary' : 'warning'"
        :variant="selectedIdx === idx ? 'solid' : 'soft'"
        @click="selectSpecies(idx)"
      >
        {{ sp.formula }}
      </UButton>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <!-- Interactive VSEPR SVG -->
      <div class="lg:col-span-6 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4 min-w-0">
        <svg viewBox="0 0 360 240" class="w-full h-auto max-w-full select-none" role="img" :aria-label="`${active.formula} VSEPR 幾何示意圖`">
          <!-- Bonds -->
          <g v-for="(atom, i) in diagramNodes.atoms" :key="`b-${i}`">
            <line
              x1="180"
              y1="120"
              :x2="atom.x"
              :y2="atom.y"
              stroke="var(--chem-svg-axis)"
              :stroke-width="atom.isDouble ? 4 : 2.5"
            />
            <line
              v-if="atom.isDouble"
              x1="180"
              y1="120"
              :x2="atom.x"
              :y2="atom.y"
              stroke="var(--chem-svg-surface)"
              stroke-width="1.2"
            />
          </g>

          <!-- Lone pair clouds -->
          <g v-for="(lp, i) in diagramNodes.lonePairs" :key="`lp-${i}`">
            <circle :cx="lp.x" :cy="lp.y" r="15" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-dasharray="3 2" stroke-width="1.5" />
            <circle :cx="lp.x - 4" :cy="lp.y" r="2.4" fill="#b45309" />
            <circle :cx="lp.x + 4" :cy="lp.y" r="2.4" fill="#b45309" />
          </g>

          <!-- Outer atoms -->
          <g v-for="(atom, i) in diagramNodes.atoms" :key="`a-${i}`">
            <circle :cx="atom.x" :cy="atom.y" r="17" :fill="atom.color" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
            <text :x="atom.x" :y="atom.y + 4" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">{{ atom.label }}</text>
          </g>

          <!-- Central Xe -->
          <circle cx="180" cy="120" r="24" fill="#334155" stroke="var(--chem-svg-point-stroke)" stroke-width="2.5" />
          <text x="180" y="125" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">Xe</text>

          <text x="16" y="226" font-size="11" fill="var(--chem-svg-muted)">琥珀虛線圓表示 Xe 上的非鍵結孤對電子（Lone Pair）</text>
        </svg>
      </div>

      <!-- Details Panel -->
      <div class="lg:col-span-6 space-y-3 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="flex items-center justify-between gap-2">
            <div>
              <div class="text-xs text-slate-500 dark:text-stone-400">{{ active.nameZh }}</div>
              <div class="text-xl font-extrabold text-slate-900 dark:text-stone-100">{{ active.formula }}</div>
            </div>
            <UBadge color="warning" variant="subtle" size="sm">Xe 氧化態：+{{ active.xeOxidationState }}</UBadge>
          </div>

          <div class="grid grid-cols-2 gap-2.5 text-xs">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="text-slate-500 dark:text-stone-400">價電子總數</div>
              <div class="font-bold text-slate-900 dark:text-stone-100 text-sm">{{ active.valenceElectrons }} e⁻</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="text-slate-500 dark:text-stone-400">電子域（鍵結 + 孤對）</div>
              <div class="font-bold text-teal-700 dark:text-teal-300 text-sm">
                {{ active.totalDomains }}（{{ active.bondingDomains }} + {{ active.lonePairsOnXe }}）
              </div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="text-slate-500 dark:text-stone-400">電子域幾何</div>
              <div class="font-bold text-slate-800 dark:text-stone-100">{{ active.electronGeometryZh }}</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="text-slate-500 dark:text-stone-400">分子幾何</div>
              <div class="font-bold text-emerald-700 dark:text-emerald-300">{{ active.molecularGeometryZh }}</div>
            </div>
          </div>

          <div class="text-xs text-slate-600 dark:text-stone-300 flex flex-wrap gap-x-4 gap-y-1">
            <span><strong>物性：</strong>{{ active.stateOrMpZh }}</span>
            <span v-if="active.deltaHfKjMol !== null">
              <strong>ΔH°f：</strong>{{ active.deltaHfKjMol > 0 ? '+' : '' }}{{ active.deltaHfKjMol }} kJ/mol
            </span>
          </div>
        </div>

        <!-- Average Xe-F bond enthalpy card -->
        <div class="rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/40 dark:bg-teal-950/30 p-3.5 space-y-2">
          <div class="text-xs font-bold text-teal-900 dark:text-teal-200">
            氟化氙平均 Xe–F 鍵焓（ΔH°f(F, g) = +79.0 kJ/mol）
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <div
              v-for="e in avgEnthalpies"
              :key="e.formula"
              class="rounded-lg bg-white dark:bg-stone-900 p-2 text-center border border-teal-100 dark:border-teal-800/60"
            >
              <div class="text-[11px] font-semibold text-slate-500 dark:text-stone-400">{{ e.formula }}</div>
              <div class="text-sm font-bold text-teal-700 dark:text-teal-300">{{ e.val.toFixed(1) }} kJ/mol</div>
            </div>
          </div>
          <p class="text-[11px] text-slate-600 dark:text-stone-400">
            XeF₆ 鍵焓略低，顯示 6 顆氟原子擠在周圍造成較大的排斥。
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
