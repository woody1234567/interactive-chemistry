<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  calculateRaoultNonvolatile,
  calculateBinaryIdealSolution
} from '~/utils/ch13Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeTab = ref<string>('nonvolatile')

// Tab 1: Nonvolatile solute (Water at 25 °C: P° = 3.17 kPa; 500 mL water = 27.8 mol)
const soluteMoles = ref<number>(0.684) // Default: 50 mL glycerin in 500 mL water
const solventMoles = ref<number>(27.8)
const pPureWaterKpa = ref<number>(3.17)
const vantHoffI = ref<number>(1)

const raoultRes = computed(() =>
  calculateRaoultNonvolatile(solventMoles.value, soluteMoles.value, pPureWaterKpa.value, vantHoffI.value)
)

const vaporDotCount = computed(() => Math.max(2, Math.round((raoultRes.value.percentRetained / 100) * 14)))
const soluteDotCount = computed(() => Math.min(12, Math.round(raoultRes.value.xSolute * 28)))

// Tab 2: Binary volatile ideal solution (Benzene P°=10.0 kPa, Toluene P°=2.9 kPa at 20 °C)
const xBenzene = ref<number>(0.33)
const pPureBen = 10.0
const pPureTol = 2.9

const binaryRes = computed(() => calculateBinaryIdealSolution(xBenzene.value, pPureBen, pPureTol))

// SVG helpers for binary plot (x: 0..1 -> 52..376, y: 0..11 kPa -> 206..24)
function bx(x: number): number {
  return 52 + x * 324
}
function by(p: number): number {
  return 206 - (p / 11) * 182
}

const tabItems = [
  { label: '非揮發性溶質與拉午耳定律', value: 'nonvolatile', icon: 'i-lucide-cloud-rain' },
  { label: '雙揮發性液體與蒸餾富集', value: 'binary', icon: 'i-lucide-layers' }
]

function resetDefaults() {
  soluteMoles.value = 0.684
  solventMoles.value = 27.8
  pPureWaterKpa.value = 3.17
  vantHoffI.value = 1
  xBenzene.value = 0.33
}
</script>

<template>
  <section
    id="sec-raoult-vapor-pressure"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          依數性質（一）· 蒸氣壓下降與拉午耳定律
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          蒸氣壓下降、拉午耳定律與雙成分分餾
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
        背景故事 · 為什麼糖水比純水難蒸發？煉油廠又怎麼分離汽油與柴油？
      </div>
      溶液有四種神奇的<strong>依數性質（Colligative Properties）</strong>——它們只取決於<strong>溶質粒子的總濃度</strong>，而不管溶質是什麼種類。當我們在純水中加入非揮發性溶質（如甘油、糖或食鹽），混合熵的增加會讓溶劑分子更「喜歡」留在液相中，逃逸到氣相的傾向變低，使蒸氣壓下降；而當兩種都會揮發的液體混合時，蒸氣中總是富含較易揮發的成分，這正是煉油廠<strong>分餾塔（Distillation）</strong>純化原油的核心原理！
    </div>

    <div class="mt-4">
      <UTabs
        v-model="activeTab"
        :items="tabItems"
        color="primary"
        @update:model-value="emit('complete')"
      />
    </div>

    <!-- Tab 1: Nonvolatile Solute -->
    <div v-if="activeTab === 'nonvolatile'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-6 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3">
          <div class="flex flex-wrap gap-2">
            <UButton
              size="xs"
              variant="soft"
              color="primary"
              @click="soluteMoles = 0.684; solventMoles = 27.8; pPureWaterKpa = 3.17; vantHoffI = 1; emit('complete')"
            >
              甘油水溶液（25 °C）
            </UButton>
            <UButton
              size="xs"
              variant="soft"
              color="warning"
              @click="soluteMoles = 6.95; solventMoles = 27.8; pPureWaterKpa = 2.33; vantHoffI = 1; emit('complete')"
            >
              濃葡萄糖（X = 0.20, 20 °C）
            </UButton>
          </div>

          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-700 dark:text-stone-300 mb-1">
              <span>非揮發性溶質莫耳數（溶劑固定 {{ solventMoles.toFixed(1) }} mol 水）</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-400">{{ soluteMoles.toFixed(2) }} mol</span>
            </div>
            <input
              v-model.number="soluteMoles"
              type="range"
              min="0"
              max="12"
              step="0.2"
              class="chem-slider-amber"
              @input="emit('complete')"
            >
          </div>

          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-700 dark:text-stone-300 mb-1">
              <span>溶質類型（凡特荷夫因子 i）</span>
              <div class="flex gap-1.5">
                <UButton
                  v-for="iVal in [1, 2, 3]"
                  :key="iVal"
                  size="xs"
                  :variant="vantHoffI === iVal ? 'solid' : 'soft'"
                  :color="vantHoffI === iVal ? 'primary' : 'neutral'"
                  @click="vantHoffI = iVal; emit('complete')"
                >
                  i = {{ iVal }}
                </UButton>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="text-xs text-slate-500 dark:text-stone-400">溶液蒸氣壓 P<sub>soln</sub></div>
              <div class="font-mono font-bold text-base text-teal-700 dark:text-teal-400 mt-0.5">
                {{ raoultRes.pSolnKpa.toFixed(2) }} kPa
              </div>
              <div class="text-xs text-slate-500 dark:text-stone-400">
                純水 P° = {{ pPureWaterKpa.toFixed(2) }} kPa
              </div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="text-xs text-slate-500 dark:text-stone-400">蒸氣壓下降量 ΔP</div>
              <div class="font-mono font-bold text-base text-rose-600 dark:text-rose-400 mt-0.5">
                −{{ raoultRes.deltaPKpa.toFixed(3) }} kPa
              </div>
              <div class="text-xs text-slate-500 dark:text-stone-400">
                X<sub>solvent</sub> = {{ raoultRes.xSolvent.toFixed(3) }}
              </div>
            </div>
          </div>

          <UAlert
            color="primary"
            variant="soft"
            icon="i-lucide-lightbulb"
            title="釐清常見迷思：不是單純『擋住液面』！"
            description="蒸氣壓下降的真正熱力學原因，是溶質與溶劑混合帶來熵增（ΔS > 0），使液相溶劑更穩定、逃逸至氣相的自由能門檻提高，而不只是溶質分子在表面物理性阻擋。"
          />
        </div>
      </div>

      <!-- SVG closed vessel -->
      <div class="lg:col-span-6 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-300 mb-2">
            密閉容器蒸氣壓平衡：P<sub>soln</sub> = X<sub>solvent</sub> · P°<sub>solvent</sub>
          </div>
          <svg viewBox="0 0 360 220" class="w-full h-auto max-w-full select-none" role="img" aria-label="蒸氣壓下降密閉容器示意圖">
            <!-- Pure Solvent (Left) -->
            <rect x="26" y="26" width="132" height="162" rx="10" fill="none" stroke="var(--chem-svg-axis)" stroke-width="2" />
            <rect x="28" y="114" width="128" height="72" rx="6" fill="var(--chem-svg-area-teal)" opacity="0.7" />
            <text x="92" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">
              純溶劑 ({{ pPureWaterKpa.toFixed(2) }} kPa)
            </text>
            <!-- Vapor dots (14) -->
            <circle
              v-for="n in 14"
              :key="'pv-' + n"
              :cx="40 + ((n * 23) % 104)"
              :cy="38 + ((n * 17) % 64)"
              r="4"
              fill="#0284c7"
            />

            <!-- Solution (Right) -->
            <rect x="202" y="26" width="132" height="162" rx="10" fill="none" stroke="var(--chem-svg-axis)" stroke-width="2" />
            <rect x="204" y="114" width="128" height="72" rx="6" fill="var(--chem-svg-area-amber)" opacity="0.6" />
            <text x="268" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">
              溶液 ({{ raoultRes.pSolnKpa.toFixed(2) }} kPa)
            </text>
            <!-- Fewer vapor dots -->
            <circle
              v-for="n in vaporDotCount"
              :key="'sv-' + n"
              :cx="216 + ((n * 23) % 104)"
              :cy="38 + ((n * 17) % 64)"
              r="4"
              fill="#0284c7"
            />
            <!-- Nonvolatile solute particles in liquid -->
            <circle
              v-for="n in soluteDotCount"
              :key="'sol-' + n"
              :cx="216 + ((n * 29) % 104)"
              :cy="126 + ((n * 19) % 48)"
              r="5"
              fill="#e11d48"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="1"
            />
            <text x="180" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-rose-text)">
              −{{ (100 - raoultRes.percentRetained).toFixed(1) }}%
            </text>
          </svg>
        </div>
      </div>
    </div>

    <!-- Tab 2: Binary Volatile Ideal Solution (Benzene + Toluene) -->
    <div v-else class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
            理想雙揮發性溶液：苯（P° = 10.0 kPa）+ 甲苯（P° = 2.9 kPa）於 20 °C
          </div>
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-700 dark:text-stone-300 mb-1">
              <span>液相中苯的莫耳分率 X<sub>benzene</sub></span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-400">{{ xBenzene.toFixed(2) }}</span>
            </div>
            <input
              v-model.number="xBenzene"
              type="range"
              min="0"
              max="1"
              step="0.01"
              class="chem-slider"
              @input="emit('complete')"
            >
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="text-xs text-slate-500 dark:text-stone-400">總蒸氣壓 P<sub>total</sub></div>
              <div class="font-mono font-bold text-base text-slate-900 dark:text-stone-100 mt-0.5">
                {{ binaryRes.pTotalKpa.toFixed(2) }} kPa
              </div>
              <div class="text-xs text-slate-500 dark:text-stone-400">
                P<sub>ben</sub>={{ binaryRes.pAKpa.toFixed(2) }} + P<sub>tol</sub>={{ binaryRes.pBKpa.toFixed(2) }}
              </div>
            </div>
            <div class="rounded-lg bg-teal-50/60 dark:bg-teal-950/35 border border-teal-200 dark:border-teal-800/70 p-2.5">
              <div class="text-xs text-teal-800 dark:text-teal-300 font-semibold">氣相中苯比例 Y<sub>benzene</sub></div>
              <div class="font-mono font-bold text-base text-teal-700 dark:text-teal-300 mt-0.5">
                {{ (binaryRes.yA * 100).toFixed(1) }}%
              </div>
              <div class="text-xs text-slate-600 dark:text-stone-400">
                液相僅佔 {{ (binaryRes.xA * 100).toFixed(0) }}% → 蒸氣顯著富集！
              </div>
            </div>
          </div>

          <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
            <strong>理想 vs. 非理想溶液：</strong>當溶質–溶劑吸引力弱於同類間吸引力（如丙酮＋二硫化碳），蒸氣壓會<strong>高於</strong>拉午耳預測（正偏差）；若溶質–溶劑能形成更強氫鍵，蒸氣壓則<strong>低於</strong>預測（負偏差）。
          </p>
        </div>
      </div>

      <div class="lg:col-span-7 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 420 245" class="w-full h-auto max-w-full select-none" role="img" aria-label="苯與甲苯理想溶液蒸氣壓組成圖">
            <g v-for="p in [0, 2, 4, 6, 8, 10]" :key="'bp-' + p">
              <line x1="52" :y1="by(p)" x2="376" :y2="by(p)" stroke="var(--chem-svg-grid)" stroke-width="1" />
              <text x="46" :y="by(p) + 4" text-anchor="end" font-size="10" fill="var(--chem-svg-muted)">{{ p }}</text>
            </g>
            <g v-for="x in [0, 0.25, 0.5, 0.75, 1.0]" :key="'bx-' + x">
              <line :x1="bx(x)" y1="24" :x2="bx(x)" y2="206" stroke="var(--chem-svg-grid)" stroke-width="1" />
              <text :x="bx(x)" y="220" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">{{ x.toFixed(2) }}</text>
            </g>

            <line x1="52" y1="206" x2="376" y2="206" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line x1="52" y1="24" x2="52" y2="206" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <text x="214" y="238" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">
              液相苯莫耳分率 X_benzene
            </text>
            <text x="16" y="115" transform="rotate(-90 16 115)" text-anchor="middle" font-size="10" font-weight="600" fill="var(--chem-svg-text)">
              蒸氣壓 Pressure (kPa)
            </text>

            <!-- Partial & Total pressure lines -->
            <line :x1="bx(0)" :y1="by(0)" :x2="bx(1)" :y2="by(pPureBen)" stroke="#0d9488" stroke-width="2" stroke-dasharray="5 3" />
            <line :x1="bx(0)" :y1="by(pPureTol)" :x2="bx(1)" :y2="by(0)" stroke="#d97706" stroke-width="2" stroke-dasharray="5 3" />
            <line :x1="bx(0)" :y1="by(pPureTol)" :x2="bx(1)" :y2="by(pPureBen)" stroke="#e11d48" stroke-width="2.8" />

            <!-- Current composition guide -->
            <line :x1="bx(xBenzene)" y1="24" :x2="bx(xBenzene)" y2="206" stroke="var(--chem-svg-axis)" stroke-width="1.2" stroke-dasharray="3 3" />
            <circle :cx="bx(xBenzene)" :cy="by(binaryRes.pTotalKpa)" r="5" fill="#e11d48" stroke="var(--chem-svg-point-stroke)" stroke-width="1.8" />
            <circle :cx="bx(xBenzene)" :cy="by(binaryRes.pAKpa)" r="4" fill="#0d9488" />
            <circle :cx="bx(xBenzene)" :cy="by(binaryRes.pBKpa)" r="4" fill="#d97706" />

            <text x="380" :y="by(pPureBen) + 4" font-size="10" font-weight="700" fill="var(--chem-svg-rose-text)">P_total</text>
            <text x="380" :y="by(pPureBen) + 18" font-size="10" font-weight="600" fill="var(--chem-svg-teal-text)">P_ben</text>
            <text x="58" :y="by(pPureTol) - 6" font-size="10" font-weight="600" fill="var(--chem-svg-amber-text)">P_tol</text>
          </svg>
        </div>
      </div>
    </div>
  </section>
</template>
