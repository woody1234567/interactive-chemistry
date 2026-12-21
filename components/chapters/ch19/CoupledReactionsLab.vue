<script setup lang="ts">
import {
  COUPLED_SYSTEMS,
  calcCoupledDeltaG,
  calcMaxAtpMoles,
  formatSigned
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

const selectedId = ref(COUPLED_SYSTEMS[0]!.id)
const activeSystem = computed(
  () => COUPLED_SYSTEMS.find((c) => c.id === selectedId.value) ?? COUPLED_SYSTEMS[0]!
)
const coupledResult = computed(() =>
  calcCoupledDeltaG(activeSystem.value.step1DeltaG_kJ, activeSystem.value.step2DeltaG_kJ)
)

// ATP efficiency slider (real cells capture ~32 ATP instead of theoretical 94)
const efficiencyPct = ref(34)
const maxAtp = calcMaxAtpMoles(-2880, -30.5)
const realisticAtp = computed(() => Math.round((maxAtp.exactRatio * efficiencyPct.value) / 100))

// SVG ladder bar scale
const maxBarRef = computed(() =>
  Math.max(Math.abs(activeSystem.value.step1DeltaG_kJ), Math.abs(activeSystem.value.step2DeltaG_kJ), 35)
)
function barHeight(val: number) {
  return Math.max(16, (Math.abs(val) / maxBarRef.value) * 95)
}

function selectSystem(id: string) {
  selectedId.value = id
  markDone()
}

function resetLab() {
  selectedId.value = COUPLED_SYSTEMS[0]!.id
  efficiencyPct.value = 34
}
</script>

<template>
  <section
    id="sec-coupled-reactions"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <span class="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
          生活與工業應用 · 借力使力的熱力學
        </span>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          偶合反應（Coupling Reactions）：驅動非自發的冶煉與生命活動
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

    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
        背景故事 · 礦石煉銅與細胞成長都「違反自發方向」，怎麼做到的？
      </div>
      許多人類與生命最需要的反應，單獨來看都是非自發的（ΔG° &gt; 0）——例如從輝銅礦（Cu₂S）提煉純銅，或是在細胞中把簡單小分子組裝成複雜的蛋白質與 DNA。因為自由能是狀態函數、具有加成性，只要將一個<strong>非自發反應（ΔG₁° &gt; 0）</strong>與另一個<strong>大幅釋放自由能的自發反應（ΔG₂° &lt; 0）</strong>相偶合，讓總和 <strong>ΔG°<sub>net</sub> = ΔG₁° + ΔG₂° &lt; 0</strong>，原本不可能自發的任務就能順利完成！
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="sys in COUPLED_SYSTEMS"
        :key="sys.id"
        size="xs"
        :variant="selectedId === sys.id ? 'solid' : 'outline'"
        color="primary"
        @click="selectSystem(sys.id)"
      >
        {{ sys.titleZh }}（{{ sys.domainZh }}）
      </UButton>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
      <!-- SVG Free Energy Coupling Diagram -->
      <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3 sm:p-4">
        <svg viewBox="0 0 360 190" class="w-full h-auto max-w-full select-none" role="img" aria-label="偶合反應自由能相加示意圖">
          <!-- Baseline -->
          <line x1="26" y1="112" x2="334" y2="112" stroke="var(--chem-svg-axis)" stroke-width="1.4" stroke-dasharray="4 3" />
          <text x="20" y="116" text-anchor="end" font-size="10" fill="var(--chem-svg-muted)">0</text>

          <!-- Step 1: Nonspontaneous (upward, rose) -->
          <rect
            x="50"
            :y="112 - barHeight(activeSystem.step1DeltaG_kJ)"
            width="64"
            :height="barHeight(activeSystem.step1DeltaG_kJ)"
            rx="5"
            fill="#e11d48"
            opacity="0.88"
          />
          <text x="82" :y="106 - barHeight(activeSystem.step1DeltaG_kJ)" text-anchor="middle" font-size="11" fill="var(--chem-svg-rose-text)" font-weight="700">
            {{ formatSigned(activeSystem.step1DeltaG_kJ, 1) }} kJ
          </text>
          <text x="82" y="132" text-anchor="middle" font-size="10" fill="var(--chem-svg-text)" font-weight="600">步驟 1</text>
          <text x="82" y="146" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">非自發</text>

          <!-- Plus sign -->
          <text x="132" y="108" text-anchor="middle" font-size="16" fill="var(--chem-svg-text)" font-weight="700">+</text>

          <!-- Step 2: Driving spontaneous (downward, teal) -->
          <rect
            x="150"
            y="112"
            width="64"
            :height="barHeight(activeSystem.step2DeltaG_kJ) * 0.65"
            rx="5"
            fill="#0d9488"
            opacity="0.9"
          />
          <text x="182" :y="128 + barHeight(activeSystem.step2DeltaG_kJ) * 0.65" text-anchor="middle" font-size="11" fill="var(--chem-svg-teal-text)" font-weight="700">
            {{ formatSigned(activeSystem.step2DeltaG_kJ, 1) }} kJ
          </text>
          <text x="182" y="102" text-anchor="middle" font-size="10" fill="var(--chem-svg-text)" font-weight="600">步驟 2 (驅動)</text>

          <!-- Equals sign -->
          <text x="234" y="108" text-anchor="middle" font-size="16" fill="var(--chem-svg-text)" font-weight="700">=</text>

          <!-- Net ΔG° (downward, emerald) -->
          <rect
            x="254"
            y="112"
            width="68"
            :height="barHeight(coupledResult.netDeltaG_kJ) * 0.65"
            rx="5"
            fill="#059669"
          />
          <text x="288" :y="128 + barHeight(coupledResult.netDeltaG_kJ) * 0.65" text-anchor="middle" font-size="11" fill="var(--chem-svg-emerald-text)" font-weight="700">
            {{ formatSigned(coupledResult.netDeltaG_kJ, 1) }} kJ
          </text>
          <text x="288" y="102" text-anchor="middle" font-size="10" fill="var(--chem-svg-emerald-text)" font-weight="700">淨反應自發！</text>
        </svg>
      </div>

      <!-- Equations & Details -->
      <div class="lg:col-span-6 min-w-0 space-y-2.5 text-xs">
        <div class="rounded-lg bg-rose-50/50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/60 p-3">
          <div class="text-[11px] font-bold text-rose-700 dark:text-rose-300">{{ activeSystem.step1Label }}</div>
          <div class="font-mono font-semibold text-slate-900 dark:text-stone-100 mt-0.5">
            {{ activeSystem.step1Equation }}　（ΔG° = {{ formatSigned(activeSystem.step1DeltaG_kJ, 1) }} kJ）
          </div>
        </div>

        <div class="rounded-lg bg-teal-50/50 dark:bg-teal-950/35 border border-teal-200 dark:border-teal-800/70 p-3">
          <div class="text-[11px] font-bold text-teal-700 dark:text-teal-300">{{ activeSystem.step2Label }}</div>
          <div class="font-mono font-semibold text-slate-900 dark:text-stone-100 mt-0.5">
            {{ activeSystem.step2Equation }}　（ΔG° = {{ formatSigned(activeSystem.step2DeltaG_kJ, 1) }} kJ）
          </div>
        </div>

        <div class="rounded-lg bg-emerald-50/60 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800/70 p-3 space-y-1">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[11px] font-bold text-emerald-800 dark:text-emerald-300">偶合總反應</span>
            <UBadge color="success" variant="soft" size="xs">ΔG° = {{ formatSigned(coupledResult.netDeltaG_kJ, 1) }} kJ</UBadge>
          </div>
          <div class="font-mono font-bold text-slate-900 dark:text-stone-100">
            {{ activeSystem.netEquation }}
          </div>
          <p class="text-slate-600 dark:text-stone-400 leading-relaxed pt-1">
            {{ activeSystem.explanationZh }}
          </p>
        </div>
      </div>
    </div>

    <!-- Cellular ATP/ADP Energy Currency Explorer -->
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/30 p-4 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
          細胞能量貨幣 · 1 mol 葡萄糖氧化能充飽幾顆 ATP？
        </h3>
        <UBadge color="secondary" variant="soft" size="sm">
          理論上限 {{ maxAtp.maxWholeAtp }} mol ATP（實際約 {{ realisticAtp }} mol）
        </UBadge>
      </div>
      <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
        完全氧化 1 mol 葡萄糖（C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O）可釋出 <strong>ΔG° = −2880 kJ</strong>；而把 1 mol ADP 合成為 ATP 需要 <strong>+30.5 kJ</strong>。理論上若 100% 轉換可產生 2880 / 30.5 ≈ <strong>94 mol ATP</strong>，但真實細胞的能量轉換效率約 34%（約產生 30–32 mol ATP），其餘能量以熱能釋出，維持恆溫動物的體溫。
      </p>
      <div class="space-y-1">
        <div class="flex justify-between text-xs text-slate-600 dark:text-stone-400">
          <span>模擬細胞能量捕獲效率</span>
          <span class="font-mono font-semibold text-slate-900 dark:text-stone-100">{{ efficiencyPct }}% → 約 {{ realisticAtp }} mol ATP</span>
        </div>
        <input v-model.number="efficiencyPct" type="range" min="10" max="100" step="2" class="chem-slider-emerald" @input="markDone">
      </div>
    </div>
  </section>
</template>
