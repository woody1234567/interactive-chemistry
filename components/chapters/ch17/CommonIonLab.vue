<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  solveWeakAcidWithConjugateSalt,
  solveWeakAcidWithStrongAcid,
  solveWeakBaseWithConjugateSalt,
  formatCh17Sci as formatSci
} from '~/utils/ch17Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

type ScenarioId = 'acetic-acetate' | 'hf-hcl' | 'nh3-nh4cl'

const scenario = ref<ScenarioId>('acetic-acetate')
const weakConc = ref(0.30)
const commonConc = ref(0.30)

const scenarioTabs = [
  { label: '弱酸＋共軛鹼鹽 (CH₃COOH / CH₃COONa)', value: 'acetic-acetate' },
  { label: '弱酸＋強酸 (HF / HCl)', value: 'hf-hcl' },
  { label: '弱鹼＋共軛酸鹽 (NH₃ / NH₄Cl)', value: 'nh3-nh4cl' }
]

function onInteract() {
  emit('complete')
}

function switchScenario(val: string | number) {
  scenario.value = String(val) as ScenarioId
  if (scenario.value === 'acetic-acetate') {
    weakConc.value = 0.30
    commonConc.value = 0.30
  } else if (scenario.value === 'hf-hcl') {
    weakConc.value = 0.20
    commonConc.value = 0.10
  } else {
    weakConc.value = 0.10
    commonConc.value = 0.10
  }
  onInteract()
}

function resetDefaults() {
  scenario.value = 'acetic-acetate'
  weakConc.value = 0.30
  commonConc.value = 0.30
}

const aceticRes = computed(() =>
  solveWeakAcidWithConjugateSalt(1.8e-5, weakConc.value, commonConc.value)
)

const hfRes = computed(() =>
  solveWeakAcidWithStrongAcid(6.8e-4, weakConc.value, commonConc.value)
)

const nh3Res = computed(() =>
  solveWeakBaseWithConjugateSalt(1.8e-5, weakConc.value, commonConc.value)
)

const summary = computed(() => {
  if (scenario.value === 'acetic-acetate') {
    const r = aceticRes.value
    return {
      equation: 'CH₃COOH(aq) ⇌ H⁺(aq) + CH₃COO⁻(aq)',
      kLabel: 'Ka = 1.8 × 10⁻⁵',
      commonIon: 'CH₃COO⁻（來自 CH₃COONa）',
      weakLabel: '醋酸 [CH₃COOH]₀',
      commonLabel: '醋酸鈉 [CH₃COONa]₀',
      purePH: r.purePH,
      commonPH: r.commonPHExact,
      purePct: r.purePercentIonization,
      commonPct: r.commonPercentIonization,
      suppression: r.suppressionFactor,
      targetIonLabel: '平衡 [H⁺]',
      targetIonVal: formatSci(r.commonHPlusExact, 2) + ' M',
      iceRows: [
        { stage: '初始 Initial (M)', col1: weakConc.value.toFixed(2), col2: '0', col3: commonConc.value.toFixed(2) },
        { stage: '變化 Change (M)', col1: '−x', col2: '+x', col3: '+x' },
        {
          stage: '平衡 Equilibrium (M)',
          col1: `${weakConc.value.toFixed(2)} − x`,
          col2: formatSci(r.commonHPlusExact, 2),
          col3: `${commonConc.value.toFixed(2)} + x`
        }
      ],
      headers: ['CH₃COOH', 'H⁺', 'CH₃COO⁻']
    }
  }
  if (scenario.value === 'hf-hcl') {
    const r = hfRes.value
    return {
      equation: 'HF(aq) ⇌ H⁺(aq) + F⁻(aq)',
      kLabel: 'Ka = 6.8 × 10⁻⁴',
      commonIon: 'H⁺（來自強酸 HCl）',
      weakLabel: '氫氟酸 [HF]₀',
      commonLabel: '鹽酸 [HCl]₀',
      purePH: r.purePH,
      commonPH: r.commonPH,
      purePct: r.purePercentIonization,
      commonPct: r.commonPercentIonization,
      suppression: r.suppressionFactor,
      targetIonLabel: '平衡 [F⁻]',
      targetIonVal: formatSci(r.commonAnionConcExact, 2) + ' M',
      iceRows: [
        { stage: '初始 Initial (M)', col1: weakConc.value.toFixed(2), col2: commonConc.value.toFixed(2), col3: '0' },
        { stage: '變化 Change (M)', col1: '−x', col2: '+x', col3: '+x' },
        {
          stage: '平衡 Equilibrium (M)',
          col1: `${weakConc.value.toFixed(2)} − x`,
          col2: `${commonConc.value.toFixed(2)} + x`,
          col3: formatSci(r.commonAnionConcExact, 2)
        }
      ],
      headers: ['HF', 'H⁺', 'F⁻']
    }
  }
  const r = nh3Res.value
  return {
    equation: 'NH₃(aq) + H₂O(l) ⇌ NH₄⁺(aq) + OH⁻(aq)',
    kLabel: 'Kb = 1.8 × 10⁻⁵',
    commonIon: 'NH₄⁺（來自 NH₄Cl）',
    weakLabel: '氨水 [NH₃]₀',
    commonLabel: '氯化銨 [NH₄Cl]₀',
    purePH: r.purePH,
    commonPH: r.commonPHExact,
    purePct: r.purePercentIonization,
    commonPct: r.commonPercentIonization,
    suppression: r.suppressionFactor,
    targetIonLabel: '平衡 [OH⁻]',
    targetIonVal: formatSci(r.commonOHExact, 2) + ' M',
    iceRows: [
      { stage: '初始 Initial (M)', col1: weakConc.value.toFixed(2), col2: commonConc.value.toFixed(2), col3: '0' },
      { stage: '變化 Change (M)', col1: '−x', col2: '+x', col3: '+x' },
      {
        stage: '平衡 Equilibrium (M)',
        col1: `${weakConc.value.toFixed(2)} − x`,
        col2: `${commonConc.value.toFixed(2)} + x`,
        col3: formatSci(r.commonOHExact, 2)
      }
    ],
    headers: ['NH₃', 'NH₄⁺', 'OH⁻']
  }
})

// Visual bar height scaling (log-like or clamped percentage for clear visual comparison)
const pureBarH = computed(() => Math.min(110, Math.max(10, Math.sqrt(summary.value.purePct) * 28)))
const commonBarH = computed(() => Math.min(110, Math.max(4, Math.sqrt(summary.value.commonPct) * 28)))
</script>

<template>
  <section
    id="sec-common-ion"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          核心概念 · 同離子效應（Common-Ion Effect）
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          同離子效應實驗室：為什麼加入共軛鹽會壓抑弱酸解離？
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

    <div class="mt-3 rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 當食用醋遇上醋酸鈉
      </div>
      一瓶 0.30 M 的純醋酸水溶液（CH₃COOH）pH 約為 2.64，喝起來相當酸。但如果把等量的白色結晶<strong>醋酸鈉（CH₃COONa）</strong>溶進去，溶液的 pH 會立刻跳升到 4.74，氫離子濃度驟降超過百倍！醋酸鈉本身不是強鹼，它只是提供了醋酸解離平衡中「已經存在」的<strong>共同離子（Common Ion）CH₃COO⁻</strong>。根據勒沙特列原理，產物濃度驟增會把平衡狠狠推向左方，大幅壓抑弱電解質的解離——但請記住，<strong>平衡常數 K<sub>a</sub> 本身完全不會改變</strong>。
    </div>

    <div class="mt-4">
      <UTabs
        :items="scenarioTabs"
        :model-value="scenario"
        color="primary"
        @update:model-value="switchScenario"
      />
    </div>

    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <!-- Controls & KPIs -->
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/40 p-4 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-semibold text-slate-600 dark:text-stone-400">主要平衡方程式</span>
            <UBadge color="primary" variant="subtle" size="sm">{{ summary.kLabel }}</UBadge>
          </div>
          <div class="text-sm font-mono font-semibold text-slate-900 dark:text-stone-100">
            {{ summary.equation }}
          </div>
          <div class="text-xs text-teal-700 dark:text-teal-300">
            共同離子：<strong>{{ summary.commonIon }}</strong>
          </div>

          <div class="space-y-1.5 pt-1">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <label class="font-medium text-slate-700 dark:text-stone-300">{{ summary.weakLabel }}</label>
              <span class="font-mono font-semibold text-teal-700 dark:text-teal-300">{{ weakConc.toFixed(2) }} M</span>
            </div>
            <input
              v-model.number="weakConc"
              type="range"
              min="0.05"
              max="0.60"
              step="0.01"
              class="chem-slider"
              @input="onInteract"
            >
          </div>

          <div class="space-y-1.5">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <label class="font-medium text-slate-700 dark:text-stone-300">{{ summary.commonLabel }}</label>
              <span class="font-mono font-semibold text-amber-700 dark:text-amber-300">{{ commonConc.toFixed(2) }} M</span>
            </div>
            <input
              v-model.number="commonConc"
              type="range"
              min="0.00"
              max="0.60"
              step="0.01"
              class="chem-slider-amber"
              @input="onInteract"
            >
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">純弱電解質 pH</div>
            <div class="mt-1 text-xl font-bold font-mono text-slate-800 dark:text-stone-100">
              {{ summary.purePH.toFixed(2) }}
            </div>
            <div class="mt-0.5 text-xs text-slate-500 dark:text-stone-400">
              解離率 {{ summary.purePct.toFixed(2) }}%
            </div>
          </div>

          <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/35 p-3">
            <div class="text-xs text-teal-800 dark:text-teal-300">加入同離子後 pH</div>
            <div class="mt-1 text-xl font-bold font-mono text-teal-800 dark:text-teal-200">
              {{ summary.commonPH.toFixed(2) }}
            </div>
            <div class="mt-0.5 text-xs text-teal-700 dark:text-teal-300">
              解離率 {{ summary.commonPct.toFixed(3) }}%
            </div>
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span class="text-slate-600 dark:text-stone-400">{{ summary.targetIonLabel }}</span>
          <span class="font-mono font-bold text-slate-900 dark:text-stone-100">{{ summary.targetIonVal }}</span>
          <UBadge v-if="commonConc > 0" color="warning" variant="subtle" size="xs">
            解離被壓抑 {{ summary.suppression.toFixed(1) }} 倍
          </UBadge>
        </div>
      </div>

      <!-- SVG Visualization + ICE Table -->
      <div class="lg:col-span-7 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-300 mb-2">
            勒沙特列平衡左移與解離百分率對比（視覺比例）
          </div>
          <svg
            viewBox="0 0 420 205"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="同離子效應對弱電解質解離百分率的壓抑圖"
          >
            <!-- Left shift arrow banner -->
            <rect
              x="20"
              y="10"
              width="380"
              height="36"
              rx="8"
              fill="var(--chem-svg-area-rose)"
              opacity="0.7"
            />
            <path
              v-if="commonConc > 0"
              d="M 355 28 L 75 28 M 90 20 L 73 28 L 90 36"
              stroke="var(--chem-svg-rose-text)"
              stroke-width="2.5"
              fill="none"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <text
              x="210"
              y="24"
              text-anchor="middle"
              font-size="11"
              font-weight="700"
              fill="var(--chem-svg-rose-text)"
            >
              {{ commonConc > 0 ? '← 外加同離子推動平衡左移，抑制解離' : '目前未加入同離子（純弱電解質平衡）' }}
            </text>
            <text
              x="210"
              y="40"
              text-anchor="middle"
              font-size="10.5"
              fill="var(--chem-svg-muted)"
            >
              平衡常數 K 維持不變，但解離百分率顯著下降
            </text>

            <!-- Axes -->
            <line x1="55" y1="170" x2="390" y2="170" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line x1="55" y1="60" x2="55" y2="170" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <text x="16" y="120" font-size="11" fill="var(--chem-svg-muted)" transform="rotate(-90 16 120)" text-anchor="middle">
              解離程度
            </text>

            <!-- Pure weak electrolyte bar -->
            <rect
              x="105"
              :y="170 - pureBarH"
              width="82"
              :height="pureBarH"
              rx="6"
              fill="#64748b"
              opacity="0.75"
            />
            <text
              x="146"
              :y="163 - pureBarH"
              text-anchor="middle"
              font-size="11.5"
              font-weight="700"
              fill="var(--chem-svg-text)"
            >
              {{ summary.purePct.toFixed(2) }}%
            </text>
            <text x="146" y="188" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--chem-svg-text)">
              純弱電解質
            </text>

            <!-- Common ion bar -->
            <rect
              x="255"
              :y="170 - commonBarH"
              width="82"
              :height="commonBarH"
              rx="6"
              fill="#0d9488"
            />
            <text
              x="296"
              :y="163 - commonBarH"
              text-anchor="middle"
              font-size="11.5"
              font-weight="700"
              fill="var(--chem-svg-teal-text)"
            >
              {{ summary.commonPct.toFixed(3) }}%
            </text>
            <text x="296" y="188" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--chem-svg-teal-text)">
              加入同離子後
            </text>
          </svg>
        </div>

        <!-- ICE Table -->
        <div class="w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
          <table class="w-full text-left text-xs">
            <thead class="bg-stone-100 dark:bg-stone-800 text-slate-700 dark:text-stone-300">
              <tr>
                <th class="px-3 py-2 font-semibold">ICE 表格</th>
                <th v-for="h in summary.headers" :key="h" class="px-3 py-2 font-mono font-semibold">{{ h }}</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-200 dark:divide-stone-800 bg-white dark:bg-stone-900 text-slate-700 dark:text-stone-300">
              <tr v-for="row in summary.iceRows" :key="row.stage">
                <td class="px-3 py-2 font-medium whitespace-nowrap">{{ row.stage }}</td>
                <td class="px-3 py-2 font-mono whitespace-nowrap">{{ row.col1 }}</td>
                <td class="px-3 py-2 font-mono whitespace-nowrap">{{ row.col2 }}</td>
                <td class="px-3 py-2 font-mono whitespace-nowrap">{{ row.col3 }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
</template>
