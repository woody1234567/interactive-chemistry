<script setup lang="ts">
import { computed, ref } from 'vue'
import { simulateBufferAddition, calcBloodBufferState } from '~/utils/ch17Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('stress')
const tabs = [
  { label: '雙燒杯抗酸鹼壓力測試', value: 'stress' },
  { label: '人體血液緩衝與血紅素釋氧', value: 'blood' }
]

// Stress test state (default matches 1.000 L 0.300 M CH3COOH / 0.300 M CH3COO- + 0.020 mol NaOH)
const bufferConc = ref(0.30)
const addedType = ref<'acid' | 'base'>('base')
const addedMol = ref(0.02)

const stressRes = computed(() =>
  simulateBufferAddition({
    ka: 1.8e-5,
    acidMol: bufferConc.value,
    baseMol: bufferConc.value,
    initialVolL: 1.0,
    addedType: addedType.value,
    addedMol: addedMol.value,
    addedVolL: 0.005
  })
)

// Blood buffer state
const hco3Conc = ref(0.024)
const h2co3Conc = ref(0.0012)
const bloodScenario = ref<'rest' | 'exercise' | 'hypervent'>('rest')

const bloodState = computed(() => calcBloodBufferState(hco3Conc.value, h2co3Conc.value, 6.1))

function applyBloodPreset(preset: 'rest' | 'exercise' | 'hypervent') {
  bloodScenario.value = preset
  if (preset === 'rest') {
    hco3Conc.value = 0.024
    h2co3Conc.value = 0.0012
  } else if (preset === 'exercise') {
    hco3Conc.value = 0.022
    h2co3Conc.value = 0.0018
  } else {
    hco3Conc.value = 0.024
    h2co3Conc.value = 0.0008
  }
  emit('complete')
}

function resetDefaults() {
  bufferConc.value = 0.30
  addedType.value = 'base'
  addedMol.value = 0.02
  applyBloodPreset('rest')
}

const phBarH = (ph: number) => Math.max(8, (Math.min(14, Math.max(0, ph)) / 14) * 118)
</script>

<template>
  <section
    id="sec-buffer-stress"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 緩衝容量與生命化學
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          緩衝容量壓力測試與人體血液酸鹼平衡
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

    <div class="mt-3 rounded-xl border-l-4 border-rose-400 bg-rose-50/50 dark:bg-rose-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300 mb-1">
        背景故事 · 5 毫升強鹼的震撼對決與血液的生死防線
      </div>
      如果把 5 mL 的 4.0 M 濃氫氧化鈉（0.020 mol OH⁻）倒進 1 公升純水，pH 會瞬間從 7.00 飆升到 12.30（暴增 5.30 單位）；但同樣的強鹼倒進 1 公升醋酸緩衝液，pH 只從 4.74 微微上升到 4.80（僅 +0.06）！同樣的原理每天都在你的血管裡上演：人體血液必須死守 pH <strong>7.35–7.45</strong>，一旦低於 6.8 或高於 7.8 就會危及生命。
    </div>

    <div class="mt-4">
      <UTabs
        :items="tabs"
        :model-value="activeTab"
        color="primary"
        @update:model-value="(v) => { activeTab = String(v); emit('complete') }"
      />
    </div>

    <!-- Tab 1: Dual Beaker Stress Test -->
    <div v-if="activeTab === 'stress'" class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/40 p-4 space-y-4">
          <div class="flex flex-wrap gap-2">
            <UButton
              size="xs"
              :color="addedType === 'base' ? 'primary' : 'neutral'"
              :variant="addedType === 'base' ? 'solid' : 'soft'"
              @click="addedType = 'base'; emit('complete')"
            >
              加入強鹼 NaOH (OH⁻)
            </UButton>
            <UButton
              size="xs"
              :color="addedType === 'acid' ? 'error' : 'neutral'"
              :variant="addedType === 'acid' ? 'solid' : 'soft'"
              @click="addedType = 'acid'; emit('complete')"
            >
              加入強酸 HCl (H⁺)
            </UButton>
          </div>

          <div class="space-y-1.5">
            <div class="flex justify-between text-xs">
              <span class="font-medium text-slate-700 dark:text-stone-300">緩衝液初始濃度（CH₃COOH 與 CH₃COO⁻ 各）</span>
              <span class="font-mono font-semibold text-teal-700 dark:text-teal-300">{{ bufferConc.toFixed(2) }} M</span>
            </div>
            <input
              v-model.number="bufferConc"
              type="range"
              min="0.05"
              max="0.50"
              step="0.05"
              class="chem-slider"
              @input="emit('complete')"
            >
          </div>

          <div class="space-y-1.5">
            <div class="flex justify-between text-xs">
              <span class="font-medium text-slate-700 dark:text-stone-300">加入強{{ addedType === 'base' ? '鹼' : '酸' }}莫耳數（1.0 L 中）</span>
              <span class="font-mono font-semibold text-amber-700 dark:text-amber-300">{{ addedMol.toFixed(3) }} mol</span>
            </div>
            <input
              v-model.number="addedMol"
              type="range"
              min="0.000"
              max="0.350"
              step="0.005"
              class="chem-slider-amber"
              @input="emit('complete')"
            >
          </div>

          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 text-xs space-y-1.5">
            <div class="font-bold text-slate-800 dark:text-stone-200">兩步驟計算法</div>
            <div class="text-slate-600 dark:text-stone-400">
              <strong>步驟 1（完全中和計量）：</strong>
              {{ addedType === 'base' ? 'CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O' : 'CH₃COO⁻ + H⁺ → CH₃COOH' }}
            </div>
            <div class="font-mono text-slate-800 dark:text-stone-200">
              反應後：CH₃COOH = {{ stressRes.finalAcidMol.toFixed(3) }} mol，CH₃COO⁻ = {{ stressRes.finalBaseMol.toFixed(3) }} mol
            </div>
            <div class="text-slate-600 dark:text-stone-400">
              <strong>步驟 2（重新建立平衡）：</strong>
              {{ stressRes.overwhelmed ? '緩衝組分已耗盡！由過量強酸／強鹼主導 pH。' : '代入 Henderson–Hasselbalch 算出新 pH。' }}
            </div>
          </div>
        </div>

        <UAlert
          v-if="stressRes.overwhelmed"
          color="error"
          variant="subtle"
          icon="i-lucide-flame"
          title="緩衝容量已耗盡（Buffer Overwhelmed）！"
          description="加入的強酸或強鹼已完全消耗對應的緩衝組分，溶液失去抗酸鹼能力，pH 發生劇烈跳變。提高緩衝液濃度即可擴大緩衝容量（Buffer Capacity）。"
        />
      </div>

      <div class="lg:col-span-7 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-300 mb-2">
            緩衝液 vs 純水：加入相同強{{ addedType === 'base' ? '鹼' : '酸' }}後的 pH 變化
          </div>
          <svg
            viewBox="0 0 420 200"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="緩衝溶液與純水加入強酸強鹼後pH變化比較圖"
          >
            <!-- Grid lines -->
            <line x1="45" y1="160" x2="395" y2="160" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line x1="45" y1="30" x2="45" y2="160" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line x1="45" y1="101" x2="395" y2="101" stroke="var(--chem-svg-grid-slate)" stroke-dasharray="4 3" />
            <text x="38" y="105" text-anchor="end" font-size="11" fill="var(--chem-svg-muted)">7</text>
            <text x="38" y="45" text-anchor="end" font-size="11" fill="var(--chem-svg-muted)">14</text>
            <text x="38" y="163" text-anchor="end" font-size="11" fill="var(--chem-svg-muted)">0</text>

            <!-- Buffer Initial -->
            <rect x="70" :y="160 - phBarH(stressRes.initialPH)" width="52" :height="phBarH(stressRes.initialPH)" rx="5" fill="#94a3b8" opacity="0.65" />
            <text x="96" :y="153 - phBarH(stressRes.initialPH)" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">
              {{ stressRes.initialPH.toFixed(2) }}
            </text>
            <text x="96" y="178" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">緩衝(前)</text>

            <!-- Buffer Final -->
            <rect
              x="134"
              :y="160 - phBarH(stressRes.finalPH)"
              width="52"
              :height="phBarH(stressRes.finalPH)"
              rx="5"
              :fill="stressRes.overwhelmed ? '#e11d48' : '#0d9488'"
            />
            <text x="160" :y="153 - phBarH(stressRes.finalPH)" text-anchor="middle" font-size="11" font-weight="700" :fill="stressRes.overwhelmed ? 'var(--chem-svg-rose-text)' : 'var(--chem-svg-teal-text)'">
              {{ stressRes.finalPH.toFixed(2) }}
            </text>
            <text x="160" y="178" text-anchor="middle" font-size="11" font-weight="600" :fill="stressRes.overwhelmed ? 'var(--chem-svg-rose-text)' : 'var(--chem-svg-teal-text)'">
              緩衝(後)
            </text>
            <text x="128" y="194" text-anchor="middle" font-size="11" font-weight="700" :fill="stressRes.overwhelmed ? 'var(--chem-svg-rose-text)' : 'var(--chem-svg-teal-text)'">
              ΔpH = {{ stressRes.deltaPH >= 0 ? '+' : '' }}{{ stressRes.deltaPH.toFixed(2) }}
            </text>

            <!-- Water Initial -->
            <rect x="240" :y="160 - phBarH(stressRes.waterInitialPH)" width="52" :height="phBarH(stressRes.waterInitialPH)" rx="5" fill="#94a3b8" opacity="0.65" />
            <text x="266" :y="153 - phBarH(stressRes.waterInitialPH)" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">
              7.00
            </text>
            <text x="266" y="178" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">純水(前)</text>

            <!-- Water Final -->
            <rect x="304" :y="160 - phBarH(stressRes.waterFinalPH)" width="52" :height="phBarH(stressRes.waterFinalPH)" rx="5" fill="#f59e0b" />
            <text x="330" :y="153 - phBarH(stressRes.waterFinalPH)" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">
              {{ stressRes.waterFinalPH.toFixed(2) }}
            </text>
            <text x="330" y="178" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-amber-text)">純水(後)</text>
            <text x="298" y="194" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">
              ΔpH = {{ stressRes.waterDeltaPH >= 0 ? '+' : '' }}{{ stressRes.waterDeltaPH.toFixed(2) }}
            </text>
          </svg>
        </div>
      </div>
    </div>

    <!-- Tab 2: Human Blood Buffer -->
    <div v-else class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="flex flex-wrap gap-2">
          <UButton
            size="xs"
            :color="bloodScenario === 'rest' ? 'success' : 'neutral'"
            :variant="bloodScenario === 'rest' ? 'solid' : 'soft'"
            @click="applyBloodPreset('rest')"
          >
            靜息正常狀態
          </UButton>
          <UButton
            size="xs"
            :color="bloodScenario === 'exercise' ? 'error' : 'neutral'"
            :variant="bloodScenario === 'exercise' ? 'solid' : 'soft'"
            @click="applyBloodPreset('exercise')"
          >
            劇烈運動（CO₂ 暴增）
          </UButton>
          <UButton
            size="xs"
            :color="bloodScenario === 'hypervent' ? 'warning' : 'neutral'"
            :variant="bloodScenario === 'hypervent' ? 'solid' : 'soft'"
            @click="applyBloodPreset('hypervent')"
          >
            過度換氣（CO₂ 過低）
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="text-xs font-mono font-semibold text-slate-800 dark:text-stone-100">
            H⁺(aq) + HCO₃⁻(aq) ⇌ H₂CO₃(aq) ⇌ H₂O(l) + CO₂(g)
          </div>
          <div class="text-xs text-slate-600 dark:text-stone-400">
            體溫下 H₂CO₃ 的 pK<sub>a1</sub> = 6.1。正常血漿 [HCO₃⁻]/[H₂CO₃] ≈ <strong>20 : 1</strong>，專門具備高抗酸容量以對抗代謝產酸。
          </div>

          <div class="space-y-1">
            <div class="flex justify-between text-xs">
              <span>血漿碳酸氫根 [HCO₃⁻]（腎臟調節）</span>
              <span class="font-mono font-semibold text-teal-700 dark:text-teal-300">{{ hco3Conc.toFixed(4) }} M</span>
            </div>
            <input
              v-model.number="hco3Conc"
              type="range"
              min="0.012"
              max="0.036"
              step="0.001"
              class="chem-slider"
              @input="emit('complete')"
            >
          </div>

          <div class="space-y-1">
            <div class="flex justify-between text-xs">
              <span>血漿碳酸 [H₂CO₃]（肺部呼吸 CO₂ 調節）</span>
              <span class="font-mono font-semibold text-rose-700 dark:text-rose-300">{{ h2co3Conc.toFixed(4) }} M</span>
            </div>
            <input
              v-model.number="h2co3Conc"
              type="range"
              min="0.0006"
              max="0.0030"
              step="0.0001"
              class="chem-slider-amber"
              @input="emit('complete')"
            >
          </div>
        </div>
      </div>

      <div class="lg:col-span-7 space-y-4 min-w-0">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div
            class="rounded-xl border p-4"
            :class="
              bloodState.status === 'normal'
                ? 'border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/50 dark:bg-emerald-950/35'
                : 'border-rose-200 dark:border-rose-800/70 bg-rose-50/50 dark:bg-rose-950/35'
            "
          >
            <div class="text-xs text-slate-600 dark:text-stone-400">目前模擬血液 pH</div>
            <div class="mt-1 text-2xl font-bold font-mono text-slate-900 dark:text-stone-100">
              {{ bloodState.pH.toFixed(2) }}
            </div>
            <div class="mt-1 text-xs font-semibold" :class="bloodState.status === 'normal' ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'">
              {{ bloodState.statusZh }}
            </div>
          </div>

          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4">
            <div class="text-xs text-slate-600 dark:text-stone-400">[HCO₃⁻] / [H₂CO₃] 比值</div>
            <div class="mt-1 text-2xl font-bold font-mono text-teal-700 dark:text-teal-300">
              {{ bloodState.ratio.toFixed(1) }} : 1
            </div>
            <div class="mt-1 text-xs text-slate-500 dark:text-stone-400">
              正常值約 20 : 1（pH = 7.40）
            </div>
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 text-xs sm:text-sm space-y-2 text-slate-700 dark:text-stone-300">
          <div class="font-bold text-slate-900 dark:text-stone-100">
            血紅素（Hemoglobin, Hb）釋氧的三重勒沙特列協奏曲
          </div>
          <div class="font-mono text-xs bg-white dark:bg-stone-900 px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700">
            HbH⁺(aq) + O₂(aq) ⇌ HbO₂(aq) + H⁺(aq)（放熱反應）
          </div>
          <ul class="list-disc pl-5 space-y-1 text-xs leading-relaxed">
            <li><strong>肌肉耗氧（[O₂]↓）：</strong>平衡向左移動，促使氧合血紅素 HbO₂ 釋放更多 O₂。</li>
            <li><strong>代謝產 CO₂（[H⁺]↑）：</strong>pH 微幅下降推動平衡左移釋氧，同時刺激大腦呼吸中樞加快排氣。</li>
            <li><strong>體溫上升（放熱反應 T↑）：</strong>同樣將平衡推向左方，精準把氧氣送到最需要的運動組織！</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
