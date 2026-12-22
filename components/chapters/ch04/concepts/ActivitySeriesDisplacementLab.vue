<script setup lang="ts">
import {
  ACTIVITY_SERIES,
  predictDisplacementReaction
} from '~/utils/ch04Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const metalChoices = ['Mg', 'Al', 'Zn', 'Fe', 'Ni', 'Cu', 'Ag', 'Au']
const solutionChoices = [
  { parentSymbol: 'H₂', label: 'HCl(aq)（含 H⁺）', tint: '#f1f5f9' },
  { parentSymbol: 'Ag', label: 'AgNO₃(aq)（含 Ag⁺）', tint: '#e2e8f0' },
  { parentSymbol: 'Cu', label: 'Cu(NO₃)₂(aq)（含 Cu²⁺）', tint: '#bae6fd' },
  { parentSymbol: 'Ni', label: 'Ni(NO₃)₂(aq)（含 Ni²⁺）', tint: '#bbf7d0' },
  { parentSymbol: 'Fe', label: 'FeCl₂(aq)（含 Fe²⁺）', tint: '#d1fae5' },
  { parentSymbol: 'Mg', label: 'MgSO₄(aq)（含 Mg²⁺）', tint: '#f8fafc' }
]

const selectedMetal = ref<string>('Cu')
const selectedSolnParent = ref<string>('Ag')

const prediction = computed(() =>
  predictDisplacementReaction(selectedMetal.value, selectedSolnParent.value)
)

const liquidFillColor = computed(() => {
  if (prediction.value.occurs && prediction.value.solutionTurnsBlue) return '#38bdf8'
  if (prediction.value.occurs && prediction.value.solutionFadesBlue) return '#e0f2fe'
  return solutionChoices.find((s) => s.parentSymbol === selectedSolnParent.value)?.tint ?? '#e0f2fe'
})

const metalStripColor = computed(() => {
  switch (selectedMetal.value) {
    case 'Cu': return '#d97706'
    case 'Au': return '#eab308'
    case 'Ag': return '#cbd5e1'
    default: return '#94a3b8'
  }
})

function pickMetal(m: string) {
  selectedMetal.value = m
  emit('complete')
}

function pickSolution(s: string) {
  selectedSolnParent.value = s
  emit('complete')
}

function resetDefaults() {
  selectedMetal.value = 'Cu'
  selectedSolnParent.value = 'Ag'
}
</script>

<template>
  <section
    id="sec-activity-series"
    class="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm p-4 sm:p-6 space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 置換反應與活性排序
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          金屬活性序列與置換反應模擬器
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

    <!-- Background Story -->
    <div class="rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 能用鐵桶裝硝酸鎳溶液嗎？為什麼銅線泡進硝酸銀會「長出銀樹」？
      </div>
      工廠工程師絕不會拿鐵桶去裝硝酸鎳（Ni(NO₃)₂）溶液，因為鐵比鎳更容易失去電子，過不了多久整座鐵桶就會被溶液腐蝕溶解！將金屬依照「被氧化的難易程度」由高到低排列，就得到<strong>金屬活性序列（Activity Series）</strong>。掌握一條黃金法則：<strong>排在序列上方的金屬（活性大），才能被下方元素的離子（或 H⁺）氧化並發生置換反應（Displacement Reaction）</strong>。
    </div>

    <!-- Split Lab: Virtual Test Tube + Activity Series Ladder -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <!-- Left: Controls + Virtual Test Tube -->
      <div class="lg:col-span-7 min-w-0 space-y-4">
        <div class="space-y-2.5">
          <div>
            <div class="text-xs font-semibold text-slate-600 dark:text-stone-400 mb-1.5">
              1. 選擇要投入試管的固體金屬片：
            </div>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                v-for="m in metalChoices"
                :key="m"
                size="xs"
                :color="selectedMetal === m ? 'primary' : 'neutral'"
                :variant="selectedMetal === m ? 'solid' : 'outline'"
                @click="pickMetal(m)"
              >
                {{ m }}(s)
              </UButton>
            </div>
          </div>

          <div>
            <div class="text-xs font-semibold text-slate-600 dark:text-stone-400 mb-1.5">
              2. 選擇試管中的水溶液（酸或金屬鹽）：
            </div>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                v-for="s in solutionChoices"
                :key="s.parentSymbol"
                size="xs"
                :color="selectedSolnParent === s.parentSymbol ? 'secondary' : 'neutral'"
                :variant="selectedSolnParent === s.parentSymbol ? 'solid' : 'outline'"
                @click="pickSolution(s.parentSymbol)"
              >
                {{ s.label }}
              </UButton>
            </div>
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div class="sm:col-span-5 min-w-0">
              <svg
                viewBox="0 0 180 220"
                class="w-full h-auto max-w-[170px] mx-auto sm:max-w-none select-none"
                role="img"
                aria-label="金屬浸入試管反應示意圖"
              >
                <!-- Test tube outline -->
                <path
                  d="M 54 20 L 54 166 A 36 36 0 0 0 126 166 L 126 20"
                  fill="none"
                  stroke="var(--chem-svg-axis)"
                  stroke-width="2.5"
                />
                <!-- Solution inside test tube -->
                <path
                  d="M 57 86 L 57 166 A 33 33 0 0 0 123 166 L 123 86 Z"
                  :fill="liquidFillColor"
                  fill-opacity="0.72"
                />
                <!-- Metal strip dipped inside -->
                <rect
                  x="81"
                  y="34"
                  width="18"
                  height="146"
                  rx="3"
                  :fill="metalStripColor"
                  stroke="#475569"
                  stroke-width="1.3"
                />
                <text x="90" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">
                  {{ selectedMetal }}
                </text>

                <!-- H2 gas bubbles if occurs & acid -->
                <g v-if="prediction.occurs && prediction.producesH2Gas">
                  <circle cx="72" cy="144" r="4" fill="#ffffff" stroke="#0d9488" stroke-width="1.2" />
                  <circle cx="108" cy="128" r="4.5" fill="#ffffff" stroke="#0d9488" stroke-width="1.2" />
                  <circle cx="75" cy="108" r="5" fill="#ffffff" stroke="#0d9488" stroke-width="1.2" />
                  <circle cx="105" cy="94" r="4" fill="#ffffff" stroke="#0d9488" stroke-width="1.2" />
                  <text x="90" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">
                    ↑ H₂(g) 氣泡
                  </text>
                </g>

                <!-- Metal deposit crystals on strip if salt displacement occurs -->
                <g v-if="prediction.occurs && !prediction.producesH2Gas">
                  <circle cx="78" cy="122" r="4.5" fill="#e2e8f0" stroke="#475569" stroke-width="1" />
                  <circle cx="102" cy="136" r="5" fill="#e2e8f0" stroke="#475569" stroke-width="1" />
                  <circle cx="78" cy="152" r="5" fill="#e2e8f0" stroke="#475569" stroke-width="1" />
                  <circle cx="103" cy="160" r="4.5" fill="#e2e8f0" stroke="#475569" stroke-width="1" />
                </g>

                <text x="90" y="214" text-anchor="middle" font-size="11" font-weight="700" :fill="prediction.occurs ? 'var(--chem-svg-emerald-text)' : 'var(--chem-svg-muted)'">
                  {{ prediction.occurs ? '發生置換反應！' : '無反應 (NR)' }}
                </text>
              </svg>
            </div>

            <div class="sm:col-span-7 min-w-0 space-y-3">
              <div class="flex items-center gap-2">
                <UBadge :color="prediction.occurs ? 'success' : 'neutral'" variant="solid" size="sm">
                  {{ prediction.occurs ? '反應自發進行' : '無反應 (No Reaction)' }}
                </UBadge>
              </div>
              <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3">
                <div class="text-[11px] text-slate-500 dark:text-stone-400">淨離子方程式</div>
                <div class="font-mono text-xs sm:text-sm font-bold text-teal-800 dark:text-teal-300 mt-0.5 break-words">
                  {{ prediction.netIonicEq }}
                </div>
              </div>
              <p class="text-xs leading-relaxed text-slate-700 dark:text-stone-300">
                <strong>實驗現象：</strong>{{ prediction.observationZh }}
              </p>
              <p class="text-xs leading-relaxed text-slate-600 dark:text-stone-400">
                {{ prediction.explanationZh }}
              </p>
            </div>
          </div>
        </div>

        <UAlert
          color="warning"
          variant="soft"
          icon="i-lucide-alert-triangle"
          title="特別注意：銅不與鹽酸 (HCl) 反應，為何卻能溶於硝酸 (HNO₃)？"
          description="銅在活性序列中位於氫下方，因此無法被 H⁺ 氧化產生 H₂。但硝酸中的硝酸根（NO₃⁻，氮氧化數 +5）本身是強氧化劑，能直接將 Cu 氧化成 Cu²⁺ 並產生紅棕色 NO₂(g) 氣體：Cu(s) + 4 HNO₃(aq) → Cu(NO₃)₂(aq) + 2 H₂O(l) + 2 NO₂(g)。"
        />
      </div>

      <!-- Right: Interactive Activity Series Ladder -->
      <div class="lg:col-span-5 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-3.5 space-y-2">
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs font-bold text-slate-800 dark:text-stone-100">金屬活性序列（越上方越易氧化）</span>
          <UBadge color="primary" variant="subtle" size="xs">↑ 活性遞增</UBadge>
        </div>

        <div class="max-h-[340px] overflow-y-auto space-y-1 pr-1">
          <div
            v-for="entry in ACTIVITY_SERIES"
            :key="entry.symbol"
            class="flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs border transition-colors"
            :class="[
              entry.symbol === selectedMetal
                ? 'bg-teal-100/90 dark:bg-teal-900/60 border-teal-400 dark:border-teal-600 font-bold text-teal-900 dark:text-teal-100'
                : entry.symbol === selectedSolnParent
                  ? 'bg-amber-100/90 dark:bg-amber-900/50 border-amber-400 dark:border-amber-600 font-bold text-amber-900 dark:text-amber-100'
                  : entry.groupTag === 'hydrogen'
                    ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 font-semibold text-rose-800 dark:text-rose-200'
                    : 'bg-white dark:bg-stone-900 border-stone-200/80 dark:border-stone-800 text-slate-700 dark:text-stone-300'
            ]"
          >
            <div class="flex items-center gap-2 min-w-0">
              <span class="font-mono font-bold w-7 shrink-0">{{ entry.symbol }}</span>
              <span class="truncate">{{ entry.nameZh }}</span>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <UBadge v-if="entry.symbol === selectedMetal" color="primary" variant="solid" size="xs">金屬</UBadge>
              <UBadge v-if="entry.symbol === selectedSolnParent" color="secondary" variant="solid" size="xs">離子</UBadge>
              <span class="font-mono text-[11px] text-slate-500 dark:text-stone-400 hidden sm:inline">
                {{ entry.ionFormula }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
