<script setup lang="ts">
import {
  MOLARITY_SOLUTES,
  calculateIonConcentrations,
  calculateLiquidSoluteMolarity,
  calculateMolarityFromMass,
  calculateStockVolumeNeeded,
  type SolutePreset
} from '~/utils/ch04Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref<'molarity' | 'dilution'>('molarity')

// Tab 1: Molarity & Ion concentrations
const soluteId = ref<string>('cuso4')
const soluteMassG = ref<number>(39.9)
const solutionVolML = ref<number>(250)

const currentSolute = computed<SolutePreset>(
  () => MOLARITY_SOLUTES.find((s) => s.id === soluteId.value) ?? MOLARITY_SOLUTES[0]!
)

const molarityRes = computed(() =>
  calculateMolarityFromMass(soluteMassG.value, currentSolute.value.molarMass, solutionVolML.value)
)

const ionRes = computed(() =>
  calculateIonConcentrations(
    molarityRes.value.molarity,
    currentSolute.value.cationSubscript,
    currentSolute.value.anionSubscript,
    currentSolute.value.isElectrolyte
  )
)

const flaskFillRgba = computed(() => {
  const [r, g, b] = currentSolute.value.colorRgb
  const alpha = Math.min(0.85, Math.max(0.12, molarityRes.value.molarity * 0.45))
  return `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(2)})`
})

// Tab 2: Dilution M_conc * V_conc = M_dil * V_dil
const stockMolarity = ref<number>(3.0)
const targetDilMolarity = ref<number>(0.1)
const targetDilVolML = ref<number>(450)

const dilutionRes = computed(() => {
  const safeTargetM = Math.min(targetDilMolarity.value, stockMolarity.value)
  return calculateStockVolumeNeeded(stockMolarity.value, safeTargetM, targetDilVolML.value)
})

const dilAlphaStock = computed(() => Math.min(0.88, Math.max(0.25, stockMolarity.value * 0.25)))
const dilAlphaTarget = computed(() => Math.min(0.88, Math.max(0.1, targetDilMolarity.value * 0.25)))

// Liquid solute density worked calculation (beer 5.0% v/v ethanol)
const beerEthanol = calculateLiquidSoluteMolarity(50.0, 0.789, 46.0, 1.0)

function onInteract() {
  emit('complete')
}

function applyPresetExample(which: 'cuso4' | 'na2so4' | 'cano32') {
  if (which === 'cuso4') {
    soluteId.value = 'cuso4'
    soluteMassG.value = 39.9
    solutionVolML.value = 250
  } else if (which === 'na2so4') {
    soluteId.value = 'na2so4'
    soluteMassG.value = 23.4
    solutionVolML.value = 125
  } else {
    soluteId.value = 'cano32'
    soluteMassG.value = 1.03
    solutionVolML.value = 250
  }
  emit('complete')
}

function resetDefaults() {
  activeTab.value = 'molarity'
  soluteId.value = 'cuso4'
  soluteMassG.value = 39.9
  solutionVolML.value = 250
  stockMolarity.value = 3.0
  targetDilMolarity.value = 0.1
  targetDilVolML.value = 450
}
</script>

<template>
  <section
    id="sec-molarity-dilution"
    class="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm p-4 sm:p-6 space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 溶液定量與稀釋法則
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          莫耳濃度、離子濃度與溶液稀釋實驗室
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
        背景故事 · 體內鐵離子與血鈉濃度的微妙平衡
      </div>
      人體本質上是一座精密的水溶液工廠：成年男性血液中的鈉離子濃度維持在約 0.135 M，一旦掉到 0.118 M 以下就會引發低血鈉症；體內鐵元素過少會貧血疲倦，過多又會導致酸中毒。為了精準量化「每公升溶液裡溶了多少莫耳的溶質」，化學家最常使用<strong>莫耳濃度（Molarity，符號 M）</strong>：
      <span class="font-mono font-bold text-teal-800 dark:text-teal-300">M = 溶質莫耳數 (mol) ÷ 溶液總體積 (L)</span>。
    </div>

    <!-- Mode Switcher -->
    <div class="flex flex-wrap gap-2">
      <UButton
        size="sm"
        :color="activeTab === 'molarity' ? 'primary' : 'neutral'"
        :variant="activeTab === 'molarity' ? 'solid' : 'soft'"
        @click="activeTab = 'molarity'; onInteract()"
      >
        定量瓶配製與離子濃度
      </UButton>
      <UButton
        size="sm"
        :color="activeTab === 'dilution' ? 'primary' : 'neutral'"
        :variant="activeTab === 'dilution' ? 'solid' : 'soft'"
        @click="activeTab = 'dilution'; onInteract()"
      >
        溶液稀釋定律 (M₁V₁ = M₂V₂)
      </UButton>
    </div>

    <!-- TAB 1: Molarity & Ion Concentrations -->
    <div v-if="activeTab === 'molarity'" class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <div class="lg:col-span-5 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs font-bold text-slate-700 dark:text-stone-200">定量瓶配製視圖</span>
          <UBadge color="primary" variant="solid" size="sm">
            {{ molarityRes.molarity.toFixed(3) }} M
          </UBadge>
        </div>

        <svg
          viewBox="0 0 260 220"
          class="w-full h-auto max-w-[240px] mx-auto lg:max-w-none select-none"
          role="img"
          aria-label="定量瓶溶液濃度與顏色深淺示意圖"
        >
          <!-- Volumetric flask neck & body -->
          <path
            d="M 114 26 L 114 86 L 66 174 Q 60 188 76 188 L 184 188 Q 200 188 194 174 L 146 86 L 146 26"
            fill="none"
            stroke="var(--chem-svg-axis)"
            stroke-width="2.5"
          />
          <!-- Calibration mark on neck -->
          <line x1="108" y1="62" x2="152" y2="62" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="3 2" />
          <text x="160" y="66" font-size="11" font-weight="700" fill="var(--chem-svg-rose-text)">
            標線 {{ solutionVolML }} mL
          </text>

          <!-- Liquid fill up to calibration mark -->
          <path
            d="M 116 64 L 116 86 L 69 173 Q 64 185 77 185 L 183 185 Q 196 185 191 173 L 144 86 L 144 64 Z"
            :fill="flaskFillRgba"
          />

          <text x="130" y="152" text-anchor="middle" font-size="14" font-weight="700" fill="var(--chem-svg-text)">
            {{ currentSolute.formula }}
          </text>
          <text x="130" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-text)">
            {{ molarityRes.molarity.toFixed(2) }} M
          </text>
          <text x="130" y="210" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
            先溶溶質，再加水至頸部標線搖勻
          </text>
        </svg>

        <div class="flex flex-wrap gap-1.5">
          <UButton size="xs" variant="outline" color="neutral" @click="applyPresetExample('cuso4')">
            範例：1.00 M CuSO₄
          </UButton>
          <UButton size="xs" variant="outline" color="neutral" @click="applyPresetExample('na2so4')">
            範例：23.4 g Na₂SO₄ / 125 mL
          </UButton>
          <UButton size="xs" variant="outline" color="neutral" @click="applyPresetExample('cano32')">
            範例：0.025 M Ca(NO₃)₂
          </UButton>
        </div>
      </div>

      <div class="lg:col-span-7 min-w-0 space-y-4">
        <div class="space-y-2">
          <div class="text-xs font-semibold text-slate-600 dark:text-stone-400">選擇溶質：</div>
          <div class="flex flex-wrap gap-1.5">
            <UButton
              v-for="s in MOLARITY_SOLUTES"
              :key="s.id"
              size="xs"
              :color="soluteId === s.id ? 'primary' : 'neutral'"
              :variant="soluteId === s.id ? 'solid' : 'outline'"
              @click="soluteId = s.id; onInteract()"
            >
              {{ s.formula }}（{{ s.nameZh }}）
            </UButton>
          </div>
        </div>

        <div class="space-y-3 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs mb-1">
              <span class="font-semibold text-slate-700 dark:text-stone-300">溶質質量（莫耳質量 {{ currentSolute.molarMass.toFixed(2) }} g/mol）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-400">{{ soluteMassG.toFixed(2) }} g</span>
            </div>
            <input
              v-model.number="soluteMassG"
              type="range"
              min="0.5"
              max="80"
              step="0.5"
              class="chem-slider"
              aria-label="溶質質量（公克）"
              @input="onInteract"
            >
          </div>

          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs mb-1">
              <span class="font-semibold text-slate-700 dark:text-stone-300">溶液總體積（定量瓶標線）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-400">{{ solutionVolML }} mL（{{ molarityRes.volumeL.toFixed(3) }} L）</span>
            </div>
            <input
              v-model.number="solutionVolML"
              type="range"
              min="50"
              max="1000"
              step="25"
              class="chem-slider"
              aria-label="溶液總體積（毫升）"
              @input="onInteract"
            >
          </div>
        </div>

        <!-- Calculated KPI Cards -->
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          <div class="rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50/60 dark:bg-stone-800/50 p-3">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">溶質莫耳數 n</div>
            <div class="font-mono text-base font-bold text-slate-900 dark:text-stone-100 mt-0.5">
              {{ molarityRes.moles.toFixed(4) }} mol
            </div>
          </div>
          <div class="rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/60 dark:bg-teal-950/35 p-3">
            <div class="text-[11px] text-teal-700 dark:text-teal-300">化合物莫耳濃度</div>
            <div class="font-mono text-base font-bold text-teal-800 dark:text-teal-200 mt-0.5">
              {{ molarityRes.molarity.toFixed(3) }} M
            </div>
          </div>
          <div class="col-span-2 sm:col-span-1 rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/35 p-3">
            <div class="text-[11px] text-amber-800 dark:text-amber-300">總溶質粒子濃度</div>
            <div class="font-mono text-base font-bold text-amber-900 dark:text-amber-200 mt-0.5">
              {{ ionRes.totalParticleMolarity.toFixed(3) }} M
            </div>
          </div>
        </div>

        <!-- Ion concentration breakdown -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3.5 text-xs space-y-1.5">
          <div class="font-bold text-slate-800 dark:text-stone-200">
            電解質各別離子濃度拆解（由化學式下標決定）
          </div>
          <div v-if="currentSolute.isElectrolyte" class="flex flex-wrap gap-3 font-mono text-sm">
            <span class="text-teal-700 dark:text-teal-400 font-bold">
              [{{ currentSolute.cationFormula }}] = {{ currentSolute.cationSubscript }} × {{ molarityRes.molarity.toFixed(3) }} = {{ ionRes.cationMolarity.toFixed(3) }} M
            </span>
            <span class="text-amber-700 dark:text-amber-400 font-bold">
              [{{ currentSolute.anionFormula }}] = {{ currentSolute.anionSubscript }} × {{ molarityRes.molarity.toFixed(3) }} = {{ ionRes.anionMolarity.toFixed(3) }} M
            </span>
          </div>
          <div v-else class="text-slate-600 dark:text-stone-400">
            蔗糖屬於非電解質，溶於水不解離，因此中性分子濃度即為 {{ molarityRes.molarity.toFixed(3) }} M。
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-3.5 text-xs leading-relaxed text-slate-600 dark:text-stone-400">
          <strong class="text-slate-800 dark:text-stone-200">液體溶質怎麼算濃度？</strong>
          若溶質本身是液體，可先用「密度」將體積換算成質量。例如 1.00 L 含 5.0% (v/v) 乙醇（50.0 mL，密度 0.789 g/mL，莫耳質量 46.0 g/mol）的啤酒，乙醇質量為 {{ beerEthanol.massG.toFixed(1) }} g，相當於 {{ beerEthanol.moles.toFixed(3) }} mol，即 <strong class="font-mono text-teal-700 dark:text-teal-400">{{ beerEthanol.molarity.toFixed(2) }} M</strong>！
        </div>
      </div>
    </div>

    <!-- TAB 2: Dilution Simulator -->
    <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
        <svg
          viewBox="0 0 380 205"
          class="w-full h-auto max-w-full select-none"
          role="img"
          aria-label="溶液稀釋前後濃度與莫耳數守恆示意圖"
        >
          <!-- Stock Flask (Concentrated) -->
          <path d="M 74 36 L 74 80 L 40 148 Q 36 158 48 158 L 116 158 Q 128 158 124 148 L 90 80 L 90 36" fill="none" stroke="var(--chem-svg-axis)" stroke-width="2.2" />
          <path d="M 76 62 L 76 80 L 43 147 Q 40 155 49 155 L 115 155 Q 124 155 121 147 L 88 80 L 88 62 Z" :fill="`rgba(2, 132, 199, ${dilAlphaStock.toFixed(2)})`" />
          <text x="82" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">
            {{ stockMolarity.toFixed(2) }} M
          </text>
          <text x="82" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">
            濃儲備液 (Stock)
          </text>
          <text x="82" y="192" text-anchor="middle" font-size="11" fill="var(--chem-svg-teal-text)">
            取 {{ dilutionRes.vConcML.toFixed(1) }} mL
          </text>

          <!-- Transfer Arrow -->
          <path d="M 134 94 L 222 94" stroke="var(--chem-svg-axis)" stroke-width="2.2" stroke-dasharray="4 3" />
          <text x="178" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">
            加純水稀釋
          </text>
          <text x="178" y="114" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-muted)">
            溶質 {{ dilutionRes.molesSolute.toFixed(4) }} mol 守恆
          </text>

          <!-- Diluted Flask -->
          <path d="M 284 36 L 284 80 L 242 150 Q 238 160 250 160 L 334 160 Q 346 160 342 150 L 300 80 L 300 36" fill="none" stroke="var(--chem-svg-axis)" stroke-width="2.2" />
          <path d="M 286 62 L 286 80 L 245 149 Q 242 157 251 157 L 333 157 Q 342 157 339 149 L 298 80 L 298 62 Z" :fill="`rgba(2, 132, 199, ${dilAlphaTarget.toFixed(2)})`" />
          <text x="292" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-text)">
            {{ Math.min(targetDilMolarity, stockMolarity).toFixed(2) }} M
          </text>
          <text x="292" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">
            稀釋後溶液
          </text>
          <text x="292" y="194" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
            總體積 {{ targetDilVolML }} mL
          </text>
        </svg>
      </div>

      <div class="lg:col-span-6 min-w-0 space-y-4">
        <div class="space-y-3 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4">
          <div>
            <div class="flex justify-between text-xs mb-1">
              <span class="font-semibold text-slate-700 dark:text-stone-300">濃儲備液濃度 M_conc</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-400">{{ stockMolarity.toFixed(2) }} M</span>
            </div>
            <input v-model.number="stockMolarity" type="range" min="0.5" max="6.0" step="0.1" class="chem-slider" aria-label="濃儲備液濃度" @input="onInteract">
          </div>

          <div>
            <div class="flex justify-between text-xs mb-1">
              <span class="font-semibold text-slate-700 dark:text-stone-300">目標稀釋濃度 M_dil</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-400">{{ Math.min(targetDilMolarity, stockMolarity).toFixed(2) }} M</span>
            </div>
            <input v-model.number="targetDilMolarity" type="range" min="0.05" :max="stockMolarity" step="0.05" class="chem-slider-amber" aria-label="目標稀釋濃度" @input="onInteract">
          </div>

          <div>
            <div class="flex justify-between text-xs mb-1">
              <span class="font-semibold text-slate-700 dark:text-stone-300">目標總體積 V_dil</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-400">{{ targetDilVolML }} mL</span>
            </div>
            <input v-model.number="targetDilVolML" type="range" min="100" max="1000" step="50" class="chem-slider" aria-label="目標總體積" @input="onInteract">
          </div>
        </div>

        <div class="rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/60 dark:bg-teal-950/35 p-4 space-y-1.5">
          <div class="text-xs font-semibold text-teal-700 dark:text-teal-300">稀釋計算結果（M_conc × V_conc = M_dil × V_dil）</div>
          <div class="font-mono text-sm sm:text-base font-bold text-teal-900 dark:text-teal-100">
            需移取濃儲備液 V_conc = {{ dilutionRes.vConcML.toFixed(1) }} mL
          </div>
          <div class="text-xs text-slate-700 dark:text-stone-300">
            將 {{ dilutionRes.vConcML.toFixed(1) }} mL 儲備液移入定量瓶，再加入純水定容至 {{ targetDilVolML }} mL（約補水 {{ dilutionRes.waterToAddML.toFixed(1) }} mL）。稀釋前後溶質皆為 <strong>{{ dilutionRes.molesSolute.toFixed(4) }} mol</strong>。
          </div>
        </div>

        <UAlert
          color="error"
          variant="soft"
          icon="i-lucide-shield-alert"
          title="實驗室安全守則：稀釋濃酸請「酸入水」，切忌「水入酸」！"
          description="濃硫酸等強酸溶於水會瞬間釋放大量熱能；將酸緩慢倒入大量水中可由水吸收熱量，若反過來把水倒進濃酸中，可能導致沸騰噴濺傷人。"
        />
      </div>
    </div>
  </section>
</template>
