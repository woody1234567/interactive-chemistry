<script setup lang="ts">
import {
  calculateConcentrationCellE,
  calculateMembranePotentialMv,
  calculateNernstE,
  generateNernstCurvePoints
} from '~/utils/ch20Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeMode = ref<'nernst' | 'concentration'>('nernst')
const interacted = ref(false)

// Mode 1: Zn + Cu2+ -> Zn2+ + Cu (E° = 1.10 V, n = 2)
const znConcExp = ref(-1.3) // log10([Zn2+]) => ~0.05 M
const cuConcExp = ref(0.7) // log10([Cu2+]) => ~5.0 M
const tempC = ref(25)

const concZn2 = computed(() => Math.pow(10, znConcExp.value))
const concCu2 = computed(() => Math.pow(10, cuConcExp.value))
const qVal = computed(() => concZn2.value / concCu2.value)
const logQVal = computed(() => Math.log10(qVal.value))
const tempK = computed(() => tempC.value + 273.15)
const nernstE = computed(() => calculateNernstE(1.10, 2, qVal.value, tempK.value))

const curvePoints = computed(() =>
  generateNernstCurvePoints(1.10, 2, -6, 6, 24, tempK.value)
)
const curvePath = computed(() =>
  curvePoints.value.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.svgX} ${p.svgY}`).join(' ')
)
const currentPointSvg = computed(() => {
  const clampedLogQ = Math.max(-6, Math.min(6, logQVal.value))
  const x = 50 + ((clampedLogQ + 6) / 12) * 290
  const clampedE = Math.max(-0.2, Math.min(1.6, nernstE.value))
  const y = 24 + ((1.6 - clampedE) / 1.8) * 176
  return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) }
})

// Mode 2: Ni/Ni2+ Concentration Cell & Biological K+ Membrane
const leftNiExp = ref(-3) // 1.0e-3 M
const rightNiExp = ref(0) // 1.0 M
const leftNiConc = computed(() => Math.pow(10, leftNiExp.value))
const rightNiConc = computed(() => Math.pow(10, rightNiExp.value))
const concCell = computed(() =>
  calculateConcentrationCellE(2, leftNiConc.value, rightNiConc.value, 298.15)
)

const cardiacKPotentialMv = computed(() => calculateMembranePotentialMv(135, 4, 37, 1))

function markInteracted() {
  if (!interacted.value) {
    interacted.value = true
    emit('complete')
  }
}

function resetDefaults() {
  znConcExp.value = -1.3
  cuConcExp.value = 0.7
  tempC.value = 25
  leftNiExp.value = -3
  rightNiExp.value = 0
}

function formatConc(val: number): string {
  if (val >= 0.1) return `${val.toFixed(2)} M`
  return `${val.toExponential(1)} M`
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <!-- Header -->
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="warning" variant="subtle" size="xs">20-6 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">Nernst Equation &amp; Concentration Cells</span>
        </div>
        <h2 class="mt-1 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
          能斯特方程式與濃差電池動態實驗室
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        class="self-start sm:self-auto"
        @click="resetDefaults"
      >
        重設預設值
      </UButton>
    </div>

    <!-- Background Story -->
    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-amber-950/30 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 電池為什麼會「沒電」？電鰻與心臟又如何靠濃度差發電？
      </div>
      電池放電時，反應物不斷消耗、產物持續累積，導致反應商 Q 越來越大，電壓 E 也隨之下降，直到 <strong>Q = K、E = 0 V</strong>（達到化學平衡）便宣告「沒電」。<strong>能斯特方程式（Nernst Equation）</strong>不只解釋電池放電，更說明了即使兩端電極完全相同（E° = 0 V），只要兩側離子濃度不同，就能構成<strong>濃差電池（Concentration Cell）</strong>——這正是 pH 計、電鰻電擊與人類心跳節律的電化學基礎！
    </div>

    <!-- Mode Switcher -->
    <div class="flex flex-wrap gap-2">
      <UButton
        size="xs"
        :color="activeMode === 'nernst' ? 'secondary' : 'neutral'"
        :variant="activeMode === 'nernst' ? 'solid' : 'outline'"
        @click="activeMode = 'nernst'; markInteracted()"
      >
        模式一：能斯特方程式（Zn–Cu 非標準條件）
      </UButton>
      <UButton
        size="xs"
        :color="activeMode === 'concentration' ? 'primary' : 'neutral'"
        :variant="activeMode === 'concentration' ? 'solid' : 'outline'"
        @click="activeMode = 'concentration'; markInteracted()"
      >
        模式二：濃差電池（Ni²⁺ 濃差與心肌膜電位）
      </UButton>
    </div>

    <!-- MODE 1: Nernst Equation -->
    <div v-if="activeMode === 'nernst'" class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <div class="min-w-0 space-y-4 lg:col-span-5">
        <div class="rounded-xl border border-stone-200 bg-stone-50/60 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-3">
          <div class="font-mono text-xs font-bold text-slate-800 dark:text-stone-200">
            Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s) &nbsp;(E° = +1.10 V, n = 2)
          </div>

          <div>
            <div class="mb-1 flex items-center justify-between text-xs font-semibold">
              <span class="text-slate-700 dark:text-stone-300">反應物 [Cu²⁺]（陰極）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ formatConc(concCu2) }}</span>
            </div>
            <input
              v-model.number="cuConcExp"
              type="range"
              min="-3"
              max="1"
              step="0.1"
              class="chem-slider"
              @input="markInteracted"
            >
          </div>

          <div>
            <div class="mb-1 flex items-center justify-between text-xs font-semibold">
              <span class="text-slate-700 dark:text-stone-300">產物 [Zn²⁺]（陽極）</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-300">{{ formatConc(concZn2) }}</span>
            </div>
            <input
              v-model.number="znConcExp"
              type="range"
              min="-3"
              max="1"
              step="0.1"
              class="chem-slider-amber"
              @input="markInteracted"
            >
          </div>

          <div>
            <div class="mb-1 flex items-center justify-between text-xs font-semibold">
              <span class="text-slate-700 dark:text-stone-300">溫度 T</span>
              <span class="font-mono font-bold text-slate-700 dark:text-stone-200">{{ tempC }} °C ({{ tempK.toFixed(1) }} K)</span>
            </div>
            <input
              v-model.number="tempC"
              type="range"
              min="0"
              max="80"
              step="5"
              class="chem-slider"
              @input="markInteracted"
            >
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-amber-200 bg-amber-50/60 p-3 dark:border-amber-900/60 dark:bg-amber-950/30">
            <div class="text-xs font-semibold text-amber-800 dark:text-amber-300">實際電壓 E</div>
            <div class="mt-1 font-mono text-xl font-extrabold text-slate-900 dark:text-stone-100">
              +{{ nernstE.toFixed(3) }} V
            </div>
            <div class="text-[11px] text-slate-500 dark:text-stone-400">
              {{ nernstE > 1.10 ? '高於標準電位' : nernstE < 1.10 ? '低於標準電位' : '等於標準電位' }}
            </div>
          </div>
          <div class="rounded-xl border border-teal-200 bg-teal-50/60 p-3 dark:border-teal-900/60 dark:bg-teal-950/30">
            <div class="text-xs font-semibold text-teal-800 dark:text-teal-300">反應商 log₁₀ Q</div>
            <div class="mt-1 font-mono text-xl font-extrabold text-slate-900 dark:text-stone-100">
              {{ logQVal >= 0 ? '+' : '' }}{{ logQVal.toFixed(2) }}
            </div>
            <div class="text-[11px] font-mono text-slate-500 dark:text-stone-400">
              Q = [Zn²⁺]/[Cu²⁺]
            </div>
          </div>
        </div>
      </div>

      <!-- Right: E vs log Q SVG Plot -->
      <div class="min-w-0 rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 lg:col-span-7 dark:border-stone-800 dark:bg-stone-800/40">
        <svg viewBox="0 0 380 235" class="h-auto w-full max-w-full select-none" role="img" aria-label="能斯特方程式 E 對 log Q 曲線圖">
          <!-- Grid -->
          <line x1="50" y1="24" x2="50" y2="200" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
          <line x1="50" y1="200" x2="345" y2="200" stroke="var(--chem-svg-axis)" stroke-width="1.5" />

          <!-- Standard state guide (log Q = 0) -->
          <line x1="195" y1="24" x2="195" y2="200" stroke="var(--chem-svg-grid-slate)" stroke-width="1.5" stroke-dasharray="4 4" />
          <text x="195" y="16" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">標準狀態 (log Q = 0, E° = 1.10 V)</text>

          <!-- Nernst line -->
          <path :d="curvePath" fill="none" stroke="#d97706" stroke-width="3" />

          <!-- Current operating point -->
          <line :x1="currentPointSvg.x" :y1="currentPointSvg.y" :x2="currentPointSvg.x" y2="200" stroke="#0d9488" stroke-width="1.5" stroke-dasharray="3 3" />
          <circle
            :cx="currentPointSvg.x"
            :cy="currentPointSvg.y"
            r="6"
            fill="#0d9488"
            stroke="var(--chem-svg-point-stroke)"
            stroke-width="2"
          />
          <text
            :x="currentPointSvg.x > 250 ? currentPointSvg.x - 10 : currentPointSvg.x + 10"
            :y="currentPointSvg.y - 8"
            :text-anchor="currentPointSvg.x > 250 ? 'end' : 'start'"
            font-size="11"
            font-weight="700"
            fill="var(--chem-svg-teal-text)"
          >
            E = {{ nernstE.toFixed(2) }} V
          </text>

          <!-- Axis labels -->
          <text x="195" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">
            log₁₀ Q（放電時向右增加 →）
          </text>
          <text x="16" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)" transform="rotate(-90 16 114)">
            電池電位 E (V)
          </text>
          <text x="50" y="214" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">−6</text>
          <text x="195" y="214" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">0</text>
          <text x="340" y="214" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">+6</text>
        </svg>
      </div>
    </div>

    <!-- MODE 2: Concentration Cell -->
    <div v-else class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <div class="min-w-0 space-y-4 lg:col-span-6">
        <div class="rounded-xl border border-stone-200 bg-stone-50/60 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-3">
          <div class="font-mono text-xs font-bold text-slate-800 dark:text-stone-200">
            Ni(s) | Ni²⁺(左) || Ni²⁺(右) | Ni(s) &nbsp;(E°cell = 0.00 V, n = 2)
          </div>

          <div>
            <div class="mb-1 flex items-center justify-between text-xs font-semibold">
              <span class="text-slate-700 dark:text-stone-300">左杯 [Ni²⁺]</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ formatConc(leftNiConc) }}</span>
            </div>
            <input
              v-model.number="leftNiExp"
              type="range"
              min="-4"
              max="0"
              step="0.2"
              class="chem-slider"
              @input="markInteracted"
            >
          </div>

          <div>
            <div class="mb-1 flex items-center justify-between text-xs font-semibold">
              <span class="text-slate-700 dark:text-stone-300">右杯 [Ni²⁺]</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-300">{{ formatConc(rightNiConc) }}</span>
            </div>
            <input
              v-model.number="rightNiExp"
              type="range"
              min="-4"
              max="0"
              step="0.2"
              class="chem-slider-amber"
              @input="markInteracted"
            >
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-teal-200 bg-teal-50/60 p-3 dark:border-teal-900/60 dark:bg-teal-950/30">
            <div class="text-xs font-semibold text-teal-800 dark:text-teal-300">濃差電池電壓 E</div>
            <div class="mt-1 font-mono text-xl font-extrabold text-slate-900 dark:text-stone-100">
              +{{ concCell.eCellV.toFixed(3) }} V
            </div>
            <div class="text-[11px] text-slate-500 dark:text-stone-400">
              {{ concCell.anodeSide === 'equilibrium' ? '兩杯濃度相等，已達平衡' : `稀溶液（${concCell.anodeSide === 'left' ? '左杯' : '右杯'}）為陽極` }}
            </div>
          </div>
          <div class="rounded-xl border border-amber-200 bg-amber-50/60 p-3 dark:border-amber-900/60 dark:bg-amber-950/30">
            <div class="text-xs font-semibold text-amber-800 dark:text-amber-300">電子流向</div>
            <div class="mt-1 text-base font-extrabold text-slate-900 dark:text-stone-100">
              {{
                concCell.anodeSide === 'left'
                  ? '左杯 → 右杯'
                  : concCell.anodeSide === 'right'
                    ? '右杯 → 左杯'
                    : '無淨電流'
              }}
            </div>
            <div class="text-[11px] text-slate-500 dark:text-stone-400">
              趨勢：使兩側濃度趨於一致
            </div>
          </div>
        </div>
      </div>

      <div class="min-w-0 space-y-3 lg:col-span-6">
        <UAlert
          color="primary"
          variant="soft"
          icon="i-lucide-heart-pulse"
          title="生命化學連結：心跳與心電圖（ECG）的濃差電位"
          :description="`人體心肌細胞內液（ICF）的 K⁺ 約 135 mM，細胞外液（ECF）約 4 mM。在 37 °C 下利用能斯特方程式（E° = 0）計算 K⁺ 跨膜電位約為 ${cardiacKPotentialMv.toFixed(0)} mV！心臟節律細胞正是藉由週期性調控膜內外離子濃度差，產生規律電脈衝驅動心肌收縮。`"
        />
        <div class="rounded-xl border border-stone-200 bg-stone-50/60 p-4 text-xs leading-relaxed text-slate-700 dark:border-stone-800 dark:bg-stone-800/40 dark:text-stone-300 space-y-1.5">
          <div class="font-bold text-slate-900 dark:text-stone-100">為什麼濃差電池能當 pH 計？</div>
          <p>
            只要將其中一側維持為已知參考濃度的電極，另一側浸入待測溶液，測得的電壓 E 就會與 <strong>log [H⁺]</strong>（也就是 pH）呈線性關係！室溫下每改變 1 個 pH 單位，電壓約變化 <strong>59.2 mV</strong>。
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
