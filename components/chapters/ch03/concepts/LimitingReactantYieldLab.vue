<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  LIMITING_REACTANT_PRESETS,
  calculateLimitingReactant,
  calculatePercentYield
} from '~/utils/ch03Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedId = ref(LIMITING_REACTANT_PRESETS[0]!.id)
const mol1 = ref(LIMITING_REACTANT_PRESETS[0]!.defaultMol1)
const mol2 = ref(LIMITING_REACTANT_PRESETS[0]!.defaultMol2)
const actualYieldRatio = ref(77) // percent slider for yield lab

const currentPreset = computed(
  () => LIMITING_REACTANT_PRESETS.find((p) => p.id === selectedId.value) ?? LIMITING_REACTANT_PRESETS[0]!
)

const sim = computed(() =>
  calculateLimitingReactant(
    mol1.value,
    mol2.value,
    currentPreset.value.reactant1.coeff,
    currentPreset.value.reactant2.coeff,
    currentPreset.value.product.coeff,
    currentPreset.value.product.molarMass
  )
)

const actualYieldGrams = computed(() => (sim.value.theoreticalYieldGrams * actualYieldRatio.value) / 100)
const percentYield = computed(() =>
  calculatePercentYield(actualYieldGrams.value, sim.value.theoreticalYieldGrams)
)

const limitingLabel = computed(() => {
  if (sim.value.limitingReactant === 'reactant1') {
    return `${currentPreset.value.reactant1.formula} 是限量試劑（先耗盡）`
  }
  if (sim.value.limitingReactant === 'reactant2') {
    return `${currentPreset.value.reactant2.formula} 是限量試劑（先耗盡）`
  }
  return '兩者恰好完全反應（無過量）'
})

// Generate deterministic grid coordinates for SVG particle box (up to 16 molecules per species)
function particlePositions(count: number, boxOffsetX: number, rowOffset: number) {
  const n = Math.min(16, Math.round(count))
  const list: Array<{ x: number; y: number }> = []
  for (let i = 0; i < n; i++) {
    const col = i % 4
    const row = Math.floor(i / 4)
    list.push({
      x: boxOffsetX + 26 + col * 36,
      y: rowOffset + 26 + row * 28
    })
  }
  return list
}

const beforeR1Dots = computed(() => particlePositions(sim.value.before.r1, 8, 22))
const beforeR2Dots = computed(() => particlePositions(sim.value.before.r2, 8, 128))
const afterProdDots = computed(() => particlePositions(sim.value.after.prod, 240, 22))
const afterExcessDots = computed(() => {
  const leftover = sim.value.after.r1 > 0.01 ? sim.value.after.r1 : sim.value.after.r2
  return particlePositions(leftover, 240, 128)
})
const excessColor = computed(() =>
  sim.value.after.r1 > 0.01 ? currentPreset.value.reactant1.color : currentPreset.value.reactant2.color
)
const excessFormula = computed(() =>
  sim.value.after.r1 > 0.01
    ? currentPreset.value.reactant1.formula
    : sim.value.after.r2 > 0.01
      ? currentPreset.value.reactant2.formula
      : '無剩餘'
)

function selectPreset(id: string) {
  const found = LIMITING_REACTANT_PRESETS.find((p) => p.id === id)
  if (found) {
    selectedId.value = found.id
    mol1.value = found.defaultMol1
    mol2.value = found.defaultMol2
    emit('complete')
  }
}

function resetDefaults() {
  selectedId.value = LIMITING_REACTANT_PRESETS[0]!.id
  mol1.value = LIMITING_REACTANT_PRESETS[0]!.defaultMol1
  mol2.value = LIMITING_REACTANT_PRESETS[0]!.defaultMol2
  actualYieldRatio.value = 77
}
</script>

<template>
  <section
    id="sec-limiting-reactant"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 7 · 限量試劑與產率
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          限量試劑粒子盒、反應莫耳表與百分產率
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
        背景故事 · 10 片吐司配 7 片起司，能做幾個三明治？
      </div>
      假設一份起司三明治需要 2 片吐司和 1 片起司（2 Bd + Ch → Bd₂Ch）。即使手邊有 10 片吐司與 7 片起司，吐司會在做出第 5 份時全部用完，剩下 2 片起司被迫留在盤子上。化學反應也是一樣：最先耗盡的反應物稱為<strong>限量試劑（Limiting Reactant）</strong>，它決定了產物的<strong>理論產率（Theoretical Yield）</strong>；反應沒用完的則稱為<strong>過量試劑（Excess Reactant）</strong>。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="p in LIMITING_REACTANT_PRESETS"
        :key="p.id"
        size="xs"
        :color="selectedId === p.id ? 'primary' : 'neutral'"
        :variant="selectedId === p.id ? 'solid' : 'outline'"
        @click="selectPreset(p.id)"
      >
        {{ p.titleZh }}
      </UButton>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <!-- Left: Controls & Before/Change/After Table -->
      <div class="lg:col-span-6 min-w-0 space-y-4">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="font-mono text-sm font-bold text-slate-900 dark:text-stone-100" v-html="currentPreset.equationHtml" />
            <UBadge
              :color="sim.limitingReactant === 'stoichiometric' ? 'success' : 'error'"
              variant="soft"
              size="sm"
            >
              {{ limitingLabel }}
            </UBadge>
          </div>

          <div class="space-y-1.5">
            <div class="flex justify-between text-xs font-semibold">
              <span>初始 {{ currentPreset.reactant1.nameZh }} ({{ currentPreset.reactant1.formula }})</span>
              <span class="font-mono text-teal-700 dark:text-teal-300">{{ mol1.toFixed(1) }} mol</span>
            </div>
            <input
              v-model.number="mol1"
              type="range"
              min="1"
              :max="currentPreset.maxMol"
              step="1"
              class="chem-slider"
              @input="emit('complete')"
            />
          </div>

          <div class="space-y-1.5">
            <div class="flex justify-between text-xs font-semibold">
              <span>初始 {{ currentPreset.reactant2.nameZh }} ({{ currentPreset.reactant2.formula }})</span>
              <span class="font-mono text-amber-700 dark:text-amber-300">{{ mol2.toFixed(1) }} mol</span>
            </div>
            <input
              v-model.number="mol2"
              type="range"
              min="1"
              :max="currentPreset.maxMol"
              step="1"
              class="chem-slider-amber"
              @input="emit('complete')"
            />
          </div>
        </div>

        <!-- Before / Change / After Table -->
        <div class="w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
          <table class="w-full text-left text-xs sm:text-sm border-collapse">
            <thead class="bg-stone-100/80 dark:bg-stone-800/80 text-slate-700 dark:text-stone-300">
              <tr>
                <th class="py-2 px-3 font-semibold">反應階段</th>
                <th class="py-2 px-3 font-semibold">{{ currentPreset.reactant1.formula }}</th>
                <th class="py-2 px-3 font-semibold">{{ currentPreset.reactant2.formula }}</th>
                <th class="py-2 px-3 font-semibold">{{ currentPreset.product.formula }}</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-200 dark:divide-stone-800 bg-white dark:bg-stone-900 font-mono">
              <tr>
                <td class="py-2 px-3 font-sans font-semibold text-slate-700 dark:text-stone-300">反應前 (Before)</td>
                <td class="py-2 px-3">{{ sim.before.r1.toFixed(1) }} mol</td>
                <td class="py-2 px-3">{{ sim.before.r2.toFixed(1) }} mol</td>
                <td class="py-2 px-3">0.0 mol</td>
              </tr>
              <tr class="text-amber-700 dark:text-amber-300">
                <td class="py-2 px-3 font-sans font-semibold">變化量 (Change)</td>
                <td class="py-2 px-3">{{ sim.change.r1.toFixed(1) }} mol</td>
                <td class="py-2 px-3">{{ sim.change.r2.toFixed(1) }} mol</td>
                <td class="py-2 px-3 text-emerald-700 dark:text-emerald-400">+{{ sim.change.prod.toFixed(1) }} mol</td>
              </tr>
              <tr class="font-bold bg-stone-50/70 dark:bg-stone-800/40">
                <td class="py-2 px-3 font-sans text-slate-900 dark:text-stone-100">反應後 (After)</td>
                <td class="py-2 px-3" :class="sim.after.r1 === 0 ? 'text-rose-600 dark:text-rose-400' : 'text-slate-900 dark:text-stone-100'">
                  {{ sim.after.r1.toFixed(1) }} mol
                </td>
                <td class="py-2 px-3" :class="sim.after.r2 === 0 ? 'text-rose-600 dark:text-rose-400' : 'text-slate-900 dark:text-stone-100'">
                  {{ sim.after.r2.toFixed(1) }} mol
                </td>
                <td class="py-2 px-3 text-emerald-700 dark:text-emerald-400">
                  {{ sim.after.prod.toFixed(1) }} mol
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Right: Particle Box SVG + Percent Yield -->
      <div class="lg:col-span-6 min-w-0 space-y-4">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4 space-y-2">
          <div class="text-xs font-bold text-slate-700 dark:text-stone-300">
            反應前後粒子盒模擬（1 顆圓點 = 1 mol）
          </div>
          <svg
            viewBox="0 0 420 230"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="反應前後分子粒子盒"
          >
            <!-- Left Box: Before -->
            <rect x="8" y="20" width="170" height="200" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <text x="93" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">
              反應前 (Before)
            </text>
            <text x="16" y="36" font-size="10" font-weight="600" :fill="currentPreset.reactant1.color">
              {{ currentPreset.reactant1.formula }}: {{ sim.before.r1.toFixed(0) }} mol
            </text>
            <circle
              v-for="(pt, i) in beforeR1Dots"
              :key="`br1-${i}`"
              :cx="pt.x"
              :cy="pt.y + 16"
              r="7"
              :fill="currentPreset.reactant1.color"
            />
            <text x="16" y="138" font-size="10" font-weight="600" :fill="currentPreset.reactant2.color">
              {{ currentPreset.reactant2.formula }}: {{ sim.before.r2.toFixed(0) }} mol
            </text>
            <circle
              v-for="(pt, i) in beforeR2Dots"
              :key="`br2-${i}`"
              :cx="pt.x"
              :cy="pt.y + 14"
              r="7"
              :fill="currentPreset.reactant2.color"
            />

            <!-- Arrow -->
            <path d="M 190 120 L 222 120 M 215 113 L 223 120 L 215 127" stroke="var(--chem-svg-axis)" stroke-width="2.5" fill="none" />

            <!-- Right Box: After -->
            <rect x="240" y="20" width="170" height="200" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <text x="325" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">
              反應後 (After)
            </text>
            <text x="248" y="36" font-size="10" font-weight="600" :fill="currentPreset.product.color">
              產物 {{ currentPreset.product.formula }}: {{ sim.after.prod.toFixed(1) }} mol
            </text>
            <circle
              v-for="(pt, i) in afterProdDots"
              :key="`ap-${i}`"
              :cx="pt.x"
              :cy="pt.y + 16"
              r="7"
              :fill="currentPreset.product.color"
            />
            <text x="248" y="138" font-size="10" font-weight="600" fill="var(--chem-svg-muted)">
              剩餘 {{ excessFormula }}: {{ (sim.after.r1 > 0.01 ? sim.after.r1 : sim.after.r2).toFixed(1) }} mol
            </text>
            <circle
              v-for="(pt, i) in afterExcessDots"
              :key="`ae-${i}`"
              :cx="pt.x"
              :cy="pt.y + 14"
              r="7"
              :fill="excessColor"
              fill-opacity="0.7"
            />
          </svg>
        </div>

        <!-- Percent Yield Card -->
        <div class="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/30 p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-bold text-emerald-800 dark:text-emerald-300">
              理論產率 vs. 實際產率與百分產率
            </span>
            <UBadge color="success" variant="solid" size="sm">
              百分產率 = {{ percentYield.toFixed(1) }}%
            </UBadge>
          </div>

          <div class="grid grid-cols-2 gap-2 text-xs">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="text-slate-500 dark:text-stone-400">理論產率 (100%)</div>
              <div class="font-mono font-bold text-sm text-slate-900 dark:text-stone-100 mt-0.5">
                {{ sim.theoreticalYieldGrams.toFixed(1) }} g
              </div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="text-slate-500 dark:text-stone-400">實際產率 (受副反應影響)</div>
              <div class="font-mono font-bold text-sm text-emerald-700 dark:text-emerald-300 mt-0.5">
                {{ actualYieldGrams.toFixed(1) }} g
              </div>
            </div>
          </div>

          <div class="space-y-1">
            <div class="flex justify-between text-xs text-slate-600 dark:text-stone-400">
              <span>模擬實驗回收率</span>
              <span class="font-mono font-semibold">{{ actualYieldRatio }}%</span>
            </div>
            <input
              v-model.number="actualYieldRatio"
              type="range"
              min="20"
              max="100"
              step="1"
              class="chem-slider-emerald"
              @input="emit('complete')"
            />
          </div>
          <p class="text-[11px] text-slate-600 dark:text-stone-400">
            由於副反應、反應未完全或分離純化時的損耗，實際產率幾乎總是小於（且不可能大於）理論產率。
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
