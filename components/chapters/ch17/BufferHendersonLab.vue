<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  BUFFER_SYSTEMS,
  calcBufferPH,
  calcRequiredBufferPartnerMoles
} from '~/utils/ch17Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedSystemId = ref('acetic')
const acidConc = ref(0.20)
const baseConc = ref(0.20)
const diluteMode = ref(false)

// Buffer preparation helper state
const prepTargetPH = ref(4.74)
const prepVolumeL = ref(1.0)
const prepAcidM = ref(0.20)

const currentSystem = computed(
  () => BUFFER_SYSTEMS.find((s) => s.id === selectedSystemId.value) ?? BUFFER_SYSTEMS[2]
)

function selectSystem(id: string) {
  selectedSystemId.value = id
  diluteMode.value = false
  acidConc.value = 0.20
  baseConc.value = 0.20
  const sys = BUFFER_SYSTEMS.find((s) => s.id === id)
  if (sys) prepTargetPH.value = Number(sys.pKa.toFixed(2))
  emit('complete')
}

function loadDiluteBreakdownCase() {
  selectedSystemId.value = 'acetic'
  diluteMode.value = true
  acidConc.value = 0.001
  baseConc.value = 0.0001
  emit('complete')
}

function resetDefaults() {
  selectedSystemId.value = 'acetic'
  diluteMode.value = false
  acidConc.value = 0.20
  baseConc.value = 0.20
  prepTargetPH.value = 4.74
  prepVolumeL.value = 1.0
  prepAcidM.value = 0.20
}

const bufferRes = computed(() =>
  calcBufferPH(currentSystem.value.ka, acidConc.value, baseConc.value)
)

const requiredBaseMol = computed(() =>
  calcRequiredBufferPartnerMoles(
    currentSystem.value.pKa,
    prepTargetPH.value,
    prepAcidM.value * prepVolumeL.value,
    'acid'
  )
)

// SVG bar widths for HA vs A-
const maxConc = computed(() => Math.max(acidConc.value, baseConc.value, 0.0001))
const acidBarH = computed(() => Math.max(12, (acidConc.value / maxConc.value) * 110))
const baseBarH = computed(() => Math.max(12, (baseConc.value / maxConc.value) * 110))

// Effective pH range bar position (0-14 mapped to x = 30..390)
const phToX = (ph: number) => 30 + (Math.min(14, Math.max(0, ph)) / 14) * 360
</script>

<template>
  <section
    id="sec-buffer-hh"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 緩衝溶液與 Henderson–Hasselbalch 方程式
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          緩衝溶液設計儀：如何精準調配目標 pH 並看懂近似公式的極限？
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

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 果醬與生化實驗室的「pH 穩定器」
      </div>
      打開果醬罐頭的成分表，常會看到「檸檬酸」與「檸檬酸鈉（E331）」同時出現。它們組成一對<strong>弱共軛酸鹼對（Weak Conjugate Acid–Base Pair）</strong>：弱酸負責中和外來的鹼，共軛鹼負責中和外來的酸，而且兩者互不消耗。這種能抵抗 pH 劇烈波動的溶液稱為<strong>緩衝溶液（Buffer）</strong>。透過 <strong>Henderson–Hasselbalch 方程式</strong> <code>pH = pKa + log([base]/[acid])</code>，我們能迅速調配出幾乎任何目標 pH——但當溶液過於稀薄時，這個近似公式也會失效！
    </div>

    <!-- Buffer system selector -->
    <div class="mt-4 flex flex-wrap gap-2">
      <UButton
        v-for="sys in BUFFER_SYSTEMS"
        :key="sys.id"
        size="xs"
        :color="selectedSystemId === sys.id && !diluteMode ? 'primary' : 'neutral'"
        :variant="selectedSystemId === sys.id && !diluteMode ? 'solid' : 'soft'"
        @click="selectSystem(sys.id)"
      >
        {{ sys.acidFormula }} / {{ sys.baseFormula }} (pKa {{ sys.pKa.toFixed(2) }})
      </UButton>
      <UButton
        size="xs"
        :color="diluteMode ? 'error' : 'warning'"
        :variant="diluteMode ? 'solid' : 'soft'"
        icon="i-lucide-alert-triangle"
        @click="loadDiluteBreakdownCase"
      >
        極稀陷阱案例（H–H 失效）
      </UButton>
    </div>

    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <!-- Left controls -->
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/40 p-4 space-y-4">
          <div>
            <div class="text-sm font-bold text-slate-900 dark:text-stone-100">
              {{ currentSystem.nameZh }}（{{ currentSystem.acidFormula }} / {{ currentSystem.baseFormula }}）
            </div>
            <div class="text-xs text-slate-500 dark:text-stone-400 mt-0.5">
              {{ currentSystem.useCaseZh }}
            </div>
          </div>

          <div class="space-y-1.5">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <label class="font-medium text-slate-700 dark:text-stone-300">弱酸濃度 [{{ currentSystem.acidFormula }}]</label>
              <span class="font-mono font-semibold text-rose-700 dark:text-rose-300">
                {{ diluteMode ? acidConc.toExponential(2) : acidConc.toFixed(2) }} M
              </span>
            </div>
            <input
              v-model.number="acidConc"
              type="range"
              :min="diluteMode ? 0.0001 : 0.02"
              :max="diluteMode ? 0.005 : 0.50"
              :step="diluteMode ? 0.0001 : 0.01"
              class="chem-slider"
              @input="emit('complete')"
            >
          </div>

          <div class="space-y-1.5">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <label class="font-medium text-slate-700 dark:text-stone-300">共軛鹼濃度 [{{ currentSystem.baseFormula }}]</label>
              <span class="font-mono font-semibold text-teal-700 dark:text-teal-300">
                {{ diluteMode ? baseConc.toExponential(2) : baseConc.toFixed(2) }} M
              </span>
            </div>
            <input
              v-model.number="baseConc"
              type="range"
              :min="diluteMode ? 0.0001 : 0.02"
              :max="diluteMode ? 0.005 : 0.50"
              :step="diluteMode ? 0.0001 : 0.01"
              class="chem-slider-emerald"
              @input="emit('complete')"
            >
          </div>

          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 text-xs font-mono space-y-1">
            <div class="text-slate-500 dark:text-stone-400">Henderson–Hasselbalch 公式</div>
            <div class="text-slate-900 dark:text-stone-100">
              pH = {{ bufferRes.pKa.toFixed(2) }} + log({{ bufferRes.ratio.toFixed(2) }}) = <strong>{{ bufferRes.hhPH.toFixed(2) }}</strong>
            </div>
          </div>
        </div>

        <!-- Comparison cards -->
        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">H–H 近似解 pH</div>
            <div class="mt-1 text-xl font-bold font-mono text-slate-900 dark:text-stone-100">
              {{ bufferRes.hhPH.toFixed(2) }}
            </div>
          </div>
          <div
            class="rounded-xl border p-3"
            :class="
              bufferRes.isHHAccurate
                ? 'border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/50 dark:bg-emerald-950/35'
                : 'border-rose-200 dark:border-rose-800/70 bg-rose-50/50 dark:bg-rose-950/35'
            "
          >
            <div class="text-xs text-slate-600 dark:text-stone-300">精確二次解 pH</div>
            <div
              class="mt-1 text-xl font-bold font-mono"
              :class="bufferRes.isHHAccurate ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'"
            >
              {{ bufferRes.exactPH.toFixed(2) }}
            </div>
            <div class="text-xs text-slate-500 dark:text-stone-400">
              誤差 ΔpH = {{ bufferRes.deltaPH.toFixed(2) }}
            </div>
          </div>
        </div>

        <UAlert
          v-if="!bufferRes.isHHAccurate"
          color="error"
          variant="subtle"
          icon="i-lucide-alert-octagon"
          title="近似假設失效！請改用精確二次方程式"
          description="當緩衝液初始濃度不夠遠大於 Ka（例如僅約 10–100 倍）時，弱酸解離量 x 不可忽略，必須列出 ICE 表格解二次方程式，才能得到正確的 pH。"
        />
        <UAlert
          v-else-if="!bufferRes.isInEffectiveRange"
          color="warning"
          variant="subtle"
          icon="i-lucide-info"
          title="超出最佳有效緩衝區間（pKa ± 1）"
          description="當 [base]/[acid] 超過 10:1 或低於 1:10 時，緩衝能力會大幅下降，建議改選 pKa 更接近目標 pH 的弱酸系統。"
        />
      </div>

      <!-- Right SVG + Prep Calculator -->
      <div class="lg:col-span-7 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-300 mb-2">
            酸鹼庫存雙柱圖與有效緩衝區間（pK<sub>a</sub> ± 1）
          </div>
          <svg
            viewBox="0 0 420 220"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="緩衝溶液酸鹼組分比例與有效緩衝範圍圖"
          >
            <!-- Acid / Base inventory bars -->
            <line x1="65" y1="130" x2="355" y2="130" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <rect
              x="110"
              :y="130 - acidBarH"
              width="74"
              :height="acidBarH"
              rx="6"
              fill="#f43f5e"
              opacity="0.82"
            />
            <text x="147" :y="123 - acidBarH" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-rose-text)">
              {{ currentSystem.acidFormula }}
            </text>
            <text x="147" y="146" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
              中和外來 OH⁻
            </text>

            <rect
              x="236"
              :y="130 - baseBarH"
              width="74"
              :height="baseBarH"
              rx="6"
              fill="#0d9488"
              opacity="0.85"
            />
            <text x="273" :y="123 - baseBarH" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">
              {{ currentSystem.baseFormula }}
            </text>
            <text x="273" y="146" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
              中和外來 H⁺
            </text>

            <!-- pH scale with effective range band -->
            <rect x="30" y="172" width="360" height="14" rx="7" fill="var(--chem-svg-grid)" />
            <rect
              :x="phToX(bufferRes.pKa - 1)"
              y="170"
              :width="Math.max(4, phToX(bufferRes.pKa + 1) - phToX(bufferRes.pKa - 1))"
              height="18"
              rx="6"
              fill="var(--chem-svg-area-emerald)"
              stroke="#10b981"
              stroke-width="1.5"
            />
            <!-- pKa tick -->
            <line
              :x1="phToX(bufferRes.pKa)"
              y1="166"
              :x2="phToX(bufferRes.pKa)"
              y2="192"
              stroke="#059669"
              stroke-width="1.5"
              stroke-dasharray="3 2"
            />
            <!-- Current exact pH marker -->
            <circle
              :cx="phToX(bufferRes.exactPH)"
              cy="179"
              r="6.5"
              fill="#0f766e"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="2"
            />
            <text x="30" y="208" font-size="11" fill="var(--chem-svg-muted)">pH 0</text>
            <text :x="phToX(bufferRes.pKa)" y="208" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-emerald-text)">
              有效區 {{ (bufferRes.pKa - 1).toFixed(1) }}–{{ (bufferRes.pKa + 1).toFixed(1) }}
            </text>
            <text x="390" y="208" text-anchor="end" font-size="11" fill="var(--chem-svg-muted)">pH 14</text>
          </svg>
        </div>

        <!-- Mini Buffer Preparation Calculator -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
              反向配製計算機：我要配製指定 pH 的 {{ currentSystem.acidFormula }}/{{ currentSystem.baseFormula }} 緩衝液
            </div>
            <UBadge color="success" variant="subtle" size="xs">體積 {{ prepVolumeL.toFixed(1) }} L</UBadge>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="space-y-1">
              <div class="flex justify-between text-xs">
                <span class="text-slate-600 dark:text-stone-400">目標 pH</span>
                <span class="font-mono font-semibold text-teal-700 dark:text-teal-300">{{ prepTargetPH.toFixed(2) }}</span>
              </div>
              <input
                v-model.number="prepTargetPH"
                type="range"
                :min="Math.max(1, Number((currentSystem.pKa - 1.2).toFixed(1)))"
                :max="Math.min(13, Number((currentSystem.pKa + 1.2).toFixed(1)))"
                step="0.05"
                class="chem-slider"
                @input="emit('complete')"
              >
            </div>
            <div class="space-y-1">
              <div class="flex justify-between text-xs">
                <span class="text-slate-600 dark:text-stone-400">已知弱酸濃度</span>
                <span class="font-mono font-semibold text-slate-800 dark:text-stone-200">{{ prepAcidM.toFixed(2) }} M</span>
              </div>
              <input
                v-model.number="prepAcidM"
                type="range"
                min="0.05"
                max="0.50"
                step="0.05"
                class="chem-slider-amber"
                @input="emit('complete')"
              >
            </div>
          </div>

          <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 p-3 text-xs text-slate-700 dark:text-stone-300">
            在 <strong>{{ prepVolumeL.toFixed(1) }} L</strong>、<strong>{{ prepAcidM.toFixed(2) }} M</strong> 的 {{ currentSystem.acidFormula }} 中，需加入
            <strong class="font-mono text-teal-700 dark:text-teal-300">{{ requiredBaseMol.toFixed(3) }} mol</strong>
            的共軛鹼鹽（{{ currentSystem.baseFormula }}），使 [base]/[acid] = {{ Math.pow(10, prepTargetPH - currentSystem.pKa).toFixed(2) }}，即可達標 pH {{ prepTargetPH.toFixed(2) }}。
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
