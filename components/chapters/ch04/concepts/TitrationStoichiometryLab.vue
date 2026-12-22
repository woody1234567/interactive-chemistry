<script setup lang="ts">
import {
  TITRATION_SCENARIOS,
  calculateEquivalenceVolumeML,
  calculateSolutionLimitingReactant,
  calculateTitrationSignal,
  calculateTitrationUnknownMolarity,
  type TitrationScenario
} from '~/utils/ch04Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedScenarioId = ref<string>('hcl-naoh')
const addedVolML = ref<number>(12.0)

// Mini-lab 2: Solution Limiting Reactant (K3PO4 + 3 AgNO3 -> Ag3PO4 + 3 KNO3)
const k3po4MassMg = ref<number>(70.5)
const agno3VolML = ref<number>(15.0)

const currentScenario = computed<TitrationScenario>(
  () => TITRATION_SCENARIOS.find((s) => s.id === selectedScenarioId.value) ?? TITRATION_SCENARIOS[0]!
)

const eqVolML = computed(() => calculateEquivalenceVolumeML(currentScenario.value))
const maxBuretteML = computed(() => Math.ceil((eqVolML.value * 1.45) / 5) * 5)

const signalState = computed(() => calculateTitrationSignal(addedVolML.value, eqVolML.value))

const analysisResult = computed(() =>
  calculateTitrationUnknownMolarity(
    currentScenario.value.standardMolarity,
    eqVolML.value,
    currentScenario.value.analyteVolumeML,
    currentScenario.value.stoichAnalytePerStandard
  )
)

const flaskColor = computed(() => {
  const s = signalState.value.signal
  if (currentScenario.value.id === 'hcl-naoh') {
    return `rgba(244, 63, 94, ${(0.06 + s * 0.56).toFixed(2)})`
  }
  if (currentScenario.value.id === 'h2so4-naoh') {
    return `rgba(244, 63, 94, ${(0.62 - s * 0.54).toFixed(2)})`
  }
  // AgCl white turbidity increases until equivalence
  const pct = Math.min(1, addedVolML.value / eqVolML.value)
  return `rgba(203, 213, 225, ${(0.25 + pct * 0.65).toFixed(2)})`
})

// Generate SVG polyline points for the titration indicator curve
const curvePath = computed(() => {
  const maxV = maxBuretteML.value
  const pts: string[] = []
  for (let i = 0; i <= 50; i++) {
    const v = (i / 50) * maxV
    const sig = calculateTitrationSignal(v, eqVolML.value).signal
    const x = 36 + (v / maxV) * 194
    const y = 148 - sig * 112
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`)
  }
  return pts.join(' ')
})

const currentDotX = computed(() => 36 + (addedVolML.value / maxBuretteML.value) * 194)
const currentDotY = computed(() => 148 - signalState.value.signal * 112)
const eqLineX = computed(() => 36 + (eqVolML.value / maxBuretteML.value) * 194)

const limitingRes = computed(() =>
  calculateSolutionLimitingReactant(
    k3po4MassMg.value,
    212.3,
    1,
    agno3VolML.value,
    0.05,
    3,
    1,
    418.7
  )
)

function pickScenario(id: string) {
  selectedScenarioId.value = id
  addedVolML.value = 10.0
  emit('complete')
}

function addDrop(delta: number) {
  addedVolML.value = Math.min(maxBuretteML.value, Math.max(0, Number((addedVolML.value + delta).toFixed(1))))
  emit('complete')
}

function jumpToEquivalence() {
  addedVolML.value = Number(eqVolML.value.toFixed(1))
  emit('complete')
}

function onInteract() {
  emit('complete')
}

function resetDefaults() {
  selectedScenarioId.value = 'hcl-naoh'
  addedVolML.value = 12.0
  k3po4MassMg.value = 70.5
  agno3VolML.value = 15.0
}
</script>

<template>
  <section
    id="sec-titration"
    class="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm p-4 sm:p-6 space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 定量分析與溶液計量
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          溶液化學計量與酸鹼／沉澱滴定實驗室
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
    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 食品工廠如何定期確認「馬鈴薯去皮鹼液」的濃度？
      </div>
      許多食品工廠會用濃氫氧化鈉（NaOH）槽液浸泡馬鈴薯來快速去皮，但槽液濃度會隨作業而改變，必須定期檢測。直接秤溶液重量無法得知溶質多寡（因為水佔了大部分質量），於是化學家利用<strong>滴定（Titration）</strong>：從滴定管（Burette）逐滴加入已知精確濃度的<strong>標準溶液（Standard Solution）</strong>，當反應剛好完全耗盡的瞬間稱為<strong>當量點（Equivalence Point）</strong>，透過指示劑變色抓出體積，就能精準反推出未知濃度！
    </div>

    <!-- Scenario Selector -->
    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="sc in TITRATION_SCENARIOS"
        :key="sc.id"
        size="sm"
        :color="selectedScenarioId === sc.id ? 'primary' : 'neutral'"
        :variant="selectedScenarioId === sc.id ? 'solid' : 'soft'"
        @click="pickScenario(sc.id)"
      >
        {{ sc.titleZh }}
      </UButton>
    </div>

    <!-- Interactive Titration Split Lab -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <!-- Left: Burette + Flask + Indicator Curve SVG -->
      <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-bold text-slate-700 dark:text-stone-200">
            滴定裝置與指示劑響應曲線
          </span>
          <UBadge
            :color="signalState.phase === 'equivalence' ? 'success' : signalState.phase === 'after' ? 'error' : 'primary'"
            variant="solid"
            size="sm"
          >
            {{ signalState.phase === 'equivalence' ? '抵達當量點！' : signalState.phase === 'after' ? '已過當量點（標準液過量）' : '滴定進行中（尚未達當量點）' }}
          </UBadge>
        </div>

        <svg
          viewBox="0 0 430 190"
          class="w-full h-auto max-w-full select-none"
          role="img"
          :aria-label="`${currentScenario.titleZh} 滴定管與指示劑曲線圖`"
        >
          <!-- Left: Burette & Erlenmeyer Flask -->
          <rect x="66" y="10" width="16" height="72" rx="2" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="1.8" />
          <!-- Liquid inside burette drops as addedVolML increases -->
          <rect
            x="68"
            :y="14 + (addedVolML / maxBuretteML) * 56"
            width="12"
            :height="Math.max(4, 66 - (addedVolML / maxBuretteML) * 56)"
            fill="#0ea5e9"
            fill-opacity="0.5"
          />
          <line x1="74" y1="82" x2="74" y2="96" stroke="var(--chem-svg-axis)" stroke-width="2" />
          <!-- Falling droplet -->
          <circle cx="74" cy="105" r="2.8" fill="#0ea5e9" />

          <!-- Erlenmeyer Flask -->
          <path
            d="M 62 114 L 62 130 L 34 168 Q 30 176 40 176 L 108 176 Q 118 176 114 168 L 86 130 L 86 114"
            fill="none"
            stroke="var(--chem-svg-axis)"
            stroke-width="2.2"
          />
          <path
            d="M 52 144 L 37 167 Q 34 173 41 173 L 107 173 Q 114 173 111 167 L 96 144 Z"
            :fill="flaskColor"
          />
          <text x="74" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">
            {{ currentScenario.analyteName }}
          </text>
          <text x="114" y="48" font-size="11" font-weight="700" fill="var(--chem-svg-sky-text)">
            {{ addedVolML.toFixed(1) }} mL
          </text>
          <text x="114" y="64" font-size="10" fill="var(--chem-svg-muted)">
            {{ currentScenario.standardName }}
          </text>

          <!-- Right: Indicator Jump Curve Plot -->
          <g transform="translate(178, 0)">
            <!-- Axes -->
            <line x1="36" y1="24" x2="36" y2="152" stroke="var(--chem-svg-axis)" stroke-width="1.8" />
            <line x1="36" y1="152" x2="236" y2="152" stroke="var(--chem-svg-axis)" stroke-width="1.8" />

            <!-- Equivalence vertical dashed guide -->
            <line
              :x1="eqLineX"
              y1="26"
              :x2="eqLineX"
              y2="152"
              stroke="#10b981"
              stroke-width="1.5"
              stroke-dasharray="4 3"
            />
            <text :x="eqLineX" y="20" text-anchor="middle" font-size="10" font-weight="700" fill="var(--chem-svg-emerald-text)">
              當量點 {{ eqVolML.toFixed(1) }} mL
            </text>

            <!-- S-curve -->
            <polyline
              :points="curvePath"
              fill="none"
              stroke="#0d9488"
              stroke-width="2.5"
              stroke-linecap="round"
            />

            <!-- Current Position Marker -->
            <circle
              :cx="currentDotX"
              :cy="currentDotY"
              r="5.5"
              fill="#e11d48"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="1.8"
            />

            <text x="136" y="176" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
              加入標準液體積 (mL)
            </text>
            <text x="14" y="90" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)" transform="rotate(-90 14 90)">
              指示劑變色訊號
            </text>
          </g>
        </svg>

        <!-- Burette Slider & Fine Controls -->
        <div class="space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="font-semibold text-slate-700 dark:text-stone-300">
              滴定管已加入 {{ currentScenario.standardName }} 體積：
            </span>
            <span class="font-mono font-bold text-teal-700 dark:text-teal-400">
              {{ addedVolML.toFixed(1) }} mL / {{ maxBuretteML }} mL
            </span>
          </div>
          <input
            v-model.number="addedVolML"
            type="range"
            min="0"
            :max="maxBuretteML"
            step="0.1"
            class="chem-slider"
            aria-label="滴定管加入體積（毫升）"
            @input="onInteract"
          >
          <div class="flex flex-wrap gap-2">
            <UButton size="xs" variant="soft" color="neutral" @click="addDrop(-1)">−1.0 mL</UButton>
            <UButton size="xs" variant="soft" color="neutral" @click="addDrop(0.5)">+0.5 mL（緩慢滴加）</UButton>
            <UButton size="xs" variant="soft" color="neutral" @click="addDrop(5)">+5.0 mL</UButton>
            <UButton size="xs" variant="solid" color="success" @click="jumpToEquivalence">
              精準停在當量點 ({{ eqVolML.toFixed(1) }} mL)
            </UButton>
          </div>
        </div>
      </div>

      <!-- Right: Stoichiometry Step-by-Step Analysis -->
      <div class="lg:col-span-5 min-w-0 space-y-3">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-4 space-y-2.5 text-xs">
          <div class="font-bold text-slate-800 dark:text-stone-100">{{ currentScenario.titleZh }}</div>
          <p class="leading-relaxed text-slate-600 dark:text-stone-400">{{ currentScenario.contextStoryZh }}</p>
          <div class="font-mono font-semibold text-teal-800 dark:text-teal-300 bg-white dark:bg-stone-900 rounded-lg border border-stone-200 dark:border-stone-700 p-2.5 break-words">
            {{ currentScenario.balancedEq }}
          </div>
          <div class="text-[11px] text-slate-500 dark:text-stone-400">
            指示劑觀察：{{ currentScenario.indicatorNameZh }}
          </div>
        </div>

        <div class="rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/50 dark:bg-teal-950/35 p-4 space-y-2 text-xs">
          <div class="font-bold text-teal-800 dark:text-teal-300">當量點定量反推步驟</div>
          <ol class="list-decimal list-inside space-y-1.5 text-slate-700 dark:text-stone-300 font-mono">
            <li>
              n(標準液) = {{ currentScenario.standardMolarity.toFixed(3) }} M × {{ (eqVolML / 1000).toFixed(4) }} L = <strong>{{ analysisResult.molesStandard.toFixed(5) }} mol</strong>
            </li>
            <li>
              依係數比 (× {{ currentScenario.stoichAnalytePerStandard }}) ⇒ n(待測物) = <strong>{{ analysisResult.molesAnalyte.toFixed(5) }} mol</strong>
            </li>
            <li>
              待測濃度 M = {{ analysisResult.molesAnalyte.toFixed(5) }} mol ÷ {{ (currentScenario.analyteVolumeML / 1000).toFixed(4) }} L = <strong class="text-teal-700 dark:text-teal-300">{{ analysisResult.analyteMolarity.toFixed(3) }} M</strong>
            </li>
          </ol>
        </div>
      </div>
    </div>

    <!-- Mini-Lab: Solution Limiting Reactant -->
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4 space-y-3">
      <div>
        <div class="text-xs font-bold text-teal-700 dark:text-teal-400">
          進階整合 · 溶液限量試劑與沉澱理論產率計算器
        </div>
        <div class="font-mono text-xs sm:text-sm font-semibold text-slate-800 dark:text-stone-200 mt-1 break-words">
          K₃PO₄(aq) + 3 AgNO₃(aq) → Ag₃PO₄(s) + 3 KNO₃(aq)
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="space-y-3">
          <div>
            <div class="flex justify-between text-xs mb-1">
              <span class="font-semibold text-slate-700 dark:text-stone-300">加入固體 K₃PO₄ 質量（212.3 g/mol）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-400">{{ k3po4MassMg.toFixed(1) }} mg</span>
            </div>
            <input v-model.number="k3po4MassMg" type="range" min="15" max="150" step="0.5" class="chem-slider" aria-label="K3PO4 固體質量" @input="onInteract">
          </div>

          <div>
            <div class="flex justify-between text-xs mb-1">
              <span class="font-semibold text-slate-700 dark:text-stone-300">0.050 M AgNO₃(aq) 溶液體積</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-400">{{ agno3VolML.toFixed(1) }} mL</span>
            </div>
            <input v-model.number="agno3VolML" type="range" min="5" max="40" step="0.5" class="chem-slider-amber" aria-label="AgNO3 溶液體積" @input="onInteract">
          </div>
        </div>

        <div class="rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3.5 space-y-2 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="font-bold text-slate-800 dark:text-stone-100">限量試劑判定（1 mol K₃PO₄ 需 3 mol AgNO₃）</span>
            <UBadge :color="limitingRes.limitingReactant === 'solution' ? 'warning' : 'primary'" variant="solid" size="xs">
              限量試劑：{{ limitingRes.limitingReactant === 'solution' ? 'AgNO₃(aq)' : limitingRes.limitingReactant === 'solid' ? 'K₃PO₄' : '剛好完全反應' }}
            </UBadge>
          </div>
          <div class="grid grid-cols-2 gap-2 font-mono">
            <div>n(K₃PO₄) = {{ (limitingRes.molesSolid * 1000).toFixed(3) }} mmol</div>
            <div>n(AgNO₃) = {{ (limitingRes.molesSolution * 1000).toFixed(3) }} mmol</div>
          </div>
          <div class="pt-1.5 border-t border-stone-200 dark:border-stone-700 font-mono text-sm font-bold text-teal-700 dark:text-teal-400">
            理論沉澱產率：{{ limitingRes.productMassG.toFixed(3) }} g Ag₃PO₄(s)
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
