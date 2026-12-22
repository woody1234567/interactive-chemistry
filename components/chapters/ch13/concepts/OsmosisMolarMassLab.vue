<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  calculateOsmoticPressureKPa,
  classifyTonicity,
  calculateMolarMassFromBoilingElevation,
  calculateMolarMassFromOsmoticPressure
} from '~/utils/ch13Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeTab = ref<string>('osmosis')

// Tab 1: U-Tube Osmosis & Reverse Osmosis
const soluteMolarity = ref<number>(0.31)
const tempC = ref<number>(25)
const vantHoffI = ref<number>(1)
const appliedPressureKpa = ref<number>(0)

const osmoticPressureKpa = computed(() =>
  calculateOsmoticPressureKPa(soluteMolarity.value, tempC.value, vantHoffI.value)
)

const flowMode = computed(() => {
  if (appliedPressureKpa.value > osmoticPressureKpa.value + 15) {
    return {
      mode: 'reverse-osmosis',
      label: '逆滲透（Reverse Osmosis · 海水淡化）',
      color: 'warning' as const,
      desc: `外加壓力（${appliedPressureKpa.value} kPa）大於滲透壓（${osmoticPressureKpa.value.toFixed(0)} kPa），水分子被強迫從濃溶液側穿越半透膜流向純水側，產生純水！`
    }
  }
  if (Math.abs(appliedPressureKpa.value - osmoticPressureKpa.value) <= 15) {
    return {
      mode: 'equilibrium',
      label: '滲透平衡（液面等高）',
      color: 'success' as const,
      desc: `外加壓力剛好抵銷滲透壓（Π ≈ ${osmoticPressureKpa.value.toFixed(0)} kPa），水分子雙向進出速率相等，無淨流動。`
    }
  }
  return {
    mode: 'forward-osmosis',
    label: '正向滲透（純水 → 溶液側）',
    color: 'primary' as const,
    desc: `溶劑水分子由純水（較低溶質濃度）淨流入右側溶液，直到右側液柱高度差產生的靜水壓等於 Π = ${osmoticPressureKpa.value.toFixed(0)} kPa。`
  }
})

// Tab 2: Red Blood Cell Tonicity
const externalOsmolarity = ref<number>(0.31) // 0.31 M particles = Isotonic (0.9% NaCl / 5.3% glucose)
const tonicityInfo = computed(() => classifyTonicity(externalOsmolarity.value))

// Tab 3: Molar Mass Determination
const mmMethod = ref<'osmotic' | 'boiling'>('osmotic')
const sampleMassMg = ref<number>(3.5) // 3.50 mg protein
const sampleVolumeMl = ref<number>(5.0) // 5.00 mL
const measuredPiPa = ref<number>(205) // 205 Pa = 0.205 kPa

const osmoticMmResult = computed(() =>
  calculateMolarMassFromOsmoticPressure(
    sampleMassMg.value / 1000,
    sampleVolumeMl.value / 1000,
    measuredPiPa.value / 1000,
    25,
    1
  )
)

const bpSoluteMassG = ref<number>(0.25)
const bpSolventMassG = ref<number>(40.0) // CCl4, Kb = 5.02 °C/m
const bpDeltaTb = ref<number>(0.357)

const boilingMmResult = computed(() =>
  calculateMolarMassFromBoilingElevation(
    bpSoluteMassG.value,
    bpSolventMassG.value / 1000,
    bpDeltaTb.value,
    5.02,
    1
  )
)

const tabItems = [
  { label: 'U 型管滲透與逆滲透', value: 'osmosis', icon: 'i-lucide-arrow-left-right' },
  { label: '紅血球與點滴張力', value: 'rbc', icon: 'i-lucide-heart-pulse' },
  { label: '測定未知物莫耳質量', value: 'molarmass', icon: 'i-lucide-scale' }
]

function resetDefaults() {
  soluteMolarity.value = 0.31
  tempC.value = 25
  vantHoffI.value = 1
  appliedPressureKpa.value = 0
  externalOsmolarity.value = 0.31
}
</script>

<template>
  <section
    id="sec-osmosis-molarmass"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          依數性質（三）· 滲透壓與莫耳質量測定
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          滲透作用、紅血球張力反應與莫耳質量反推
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

    <div class="mt-3 rounded-xl border-l-4 border-rose-400 bg-rose-50/50 dark:bg-rose-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300 mb-1">
        背景故事 · 撒糖的草莓、醫院生理食鹽水與秤出蛋白質重量
      </div>
      在新鮮草莓上撒一層細糖粉，幾分鐘後盤底就積滿果汁；醃漬小黃瓜在濃鹽水裡會迅速皺縮脫水。這是因為細胞膜是<strong>半透膜（Semipermeable Membrane）</strong>，只允許水分子自由通過，水分會自發流向溶質濃度較高的一側——這個現象就是<strong>滲透（Osmosis）</strong>。停止滲透所需的壓力稱為<strong>滲透壓（Π = iMRT）</strong>，小至紅血球點滴安全，大至海水淡化與蛋白質分子量測定都仰賴這條公式！
    </div>

    <div class="mt-4">
      <UTabs
        v-model="activeTab"
        :items="tabItems"
        color="primary"
        @update:model-value="emit('complete')"
      />
    </div>

    <!-- Tab 1: U-Tube Osmosis & RO -->
    <div v-if="activeTab === 'osmosis'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-6 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-700 dark:text-stone-300 mb-1">
              <span>右側溶液濃度 M（溫度 {{ tempC }} °C, i={{ vantHoffI }}）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-400">{{ soluteMolarity.toFixed(2) }} M</span>
            </div>
            <input
              v-model.number="soluteMolarity"
              type="range"
              min="0.05"
              max="0.60"
              step="0.01"
              class="chem-slider"
              @input="emit('complete')"
            >
          </div>

          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-700 dark:text-stone-300 mb-1">
              <span>右側活塞外加壓力 P<sub>ext</sub>（測試平衡或逆滲透）</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-400">{{ appliedPressureKpa }} kPa</span>
            </div>
            <input
              v-model.number="appliedPressureKpa"
              type="range"
              min="0"
              max="1600"
              step="20"
              class="chem-slider-amber"
              @input="emit('complete')"
            >
          </div>

          <div class="flex flex-wrap gap-2">
            <UButton size="xs" variant="soft" color="primary" @click="appliedPressureKpa = 0; emit('complete')">
              不施壓（自由滲透）
            </UButton>
            <UButton size="xs" variant="soft" color="success" @click="appliedPressureKpa = Math.round(osmoticPressureKpa); emit('complete')">
              剛好抵銷（P = Π）
            </UButton>
            <UButton size="xs" variant="soft" color="warning" @click="appliedPressureKpa = Math.min(1600, Math.round(osmoticPressureKpa * 1.35)); emit('complete')">
              啟動逆滲透（P &gt; Π）
            </UButton>
          </div>

          <div class="grid grid-cols-2 gap-3 pt-1">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="text-xs text-slate-500 dark:text-stone-400">理論滲透壓 Π = iMRT</div>
              <div class="font-mono font-bold text-base text-teal-700 dark:text-teal-400 mt-0.5">
                {{ osmoticPressureKpa.toFixed(0) }} kPa
              </div>
              <div class="text-xs text-slate-500 dark:text-stone-400">≈ {{ (osmoticPressureKpa / 101.3).toFixed(2) }} atm</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="text-xs text-slate-500 dark:text-stone-400">淨壓差（Π − P<sub>ext</sub>）</div>
              <div class="font-mono font-bold text-base text-slate-900 dark:text-stone-100 mt-0.5">
                {{ (osmoticPressureKpa - appliedPressureKpa).toFixed(0) }} kPa
              </div>
              <div class="text-xs text-slate-500 dark:text-stone-400">正值向右滲透；負值向左逆滲透</div>
            </div>
          </div>

          <UAlert
            :color="flowMode.color"
            variant="soft"
            icon="i-lucide-droplet"
            :title="flowMode.label"
            :description="flowMode.desc"
          />
        </div>
      </div>

      <!-- U-Tube SVG -->
      <div class="lg:col-span-6 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 340 220" class="w-full h-auto max-w-full select-none" role="img" aria-label="U型管滲透壓與逆滲透示意圖">
            <!-- U-tube liquid levels -->
            <!-- Left arm (pure water) -->
            <rect
              x="76"
              :y="flowMode.mode === 'forward-osmosis' ? 98 : flowMode.mode === 'reverse-osmosis' ? 56 : 78"
              width="48"
              :height="flowMode.mode === 'forward-osmosis' ? 80 : flowMode.mode === 'reverse-osmosis' ? 122 : 100"
              fill="var(--chem-svg-area-teal)"
              opacity="0.8"
            />
            <!-- Right arm (solution) -->
            <rect
              x="216"
              :y="flowMode.mode === 'forward-osmosis' ? 46 : flowMode.mode === 'reverse-osmosis' ? 98 : 78"
              width="48"
              :height="flowMode.mode === 'forward-osmosis' ? 132 : flowMode.mode === 'reverse-osmosis' ? 80 : 100"
              fill="var(--chem-svg-area-amber)"
              opacity="0.85"
            />
            <!-- Bottom bridge -->
            <rect x="76" y="156" width="188" height="28" fill="var(--chem-svg-area-teal)" opacity="0.6" />

            <!-- U-tube walls -->
            <path
              d="M 76 28 L 76 168 Q 76 186 98 186 L 242 186 Q 264 186 264 168 L 264 28"
              fill="none"
              stroke="var(--chem-svg-axis)"
              stroke-width="3"
            />
            <path
              d="M 124 28 L 124 156 L 216 156 L 216 28"
              fill="none"
              stroke="var(--chem-svg-axis)"
              stroke-width="3"
            />

            <!-- Semipermeable membrane -->
            <line x1="170" y1="156" x2="170" y2="186" stroke="#e11d48" stroke-width="4" stroke-dasharray="4 3" />
            <text x="170" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-rose-text)">
              半透膜（僅水分子通過）
            </text>

            <!-- Net flow arrow -->
            <g v-if="flowMode.mode === 'forward-osmosis'">
              <line x1="142" y1="171" x2="196" y2="171" stroke="#0d9488" stroke-width="3" />
              <polygon points="202,171 192,165 192,177" fill="#0d9488" />
            </g>
            <g v-else-if="flowMode.mode === 'reverse-osmosis'">
              <line x1="198" y1="171" x2="144" y2="171" stroke="#d97706" stroke-width="3" />
              <polygon points="138,171 148,165 148,177" fill="#d97706" />
            </g>

            <!-- Piston on right if pressure applied -->
            <g v-if="appliedPressureKpa > 0">
              <rect
                x="218"
                :y="flowMode.mode === 'reverse-osmosis' ? 88 : 68"
                width="44"
                height="10"
                fill="#475569"
              />
              <line
                x1="240"
                y1="20"
                x2="240"
                :y2="flowMode.mode === 'reverse-osmosis' ? 88 : 68"
                stroke="#475569"
                stroke-width="4"
              />
              <text x="274" y="54" font-size="10" font-weight="700" fill="var(--chem-svg-amber-text)">
                P_ext ↓
              </text>
            </g>

            <text x="100" y="20" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-teal-text)">純水側</text>
            <text x="240" y="20" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-amber-text)">溶液側</text>
          </svg>
        </div>
      </div>
    </div>

    <!-- Tab 2: Red Blood Cell Tonicity -->
    <div v-else-if="activeTab === 'rbc'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-6 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3">
          <div class="flex flex-wrap gap-2">
            <UButton size="xs" variant="soft" color="primary" @click="externalOsmolarity = 0.08; emit('complete')">
              低張溶液（近純水）
            </UButton>
            <UButton size="xs" variant="soft" color="success" @click="externalOsmolarity = 0.31; emit('complete')">
              等張生理食鹽水（0.9% NaCl）
            </UButton>
            <UButton size="xs" variant="soft" color="error" @click="externalOsmolarity = 0.65; emit('complete')">
              高張濃鹽水
            </UButton>
          </div>
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-700 dark:text-stone-300 mb-1">
              <span>細胞外液有效總粒子濃度（人體血漿 ≈ 0.31 M）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-400">{{ externalOsmolarity.toFixed(2) }} osmol/L</span>
            </div>
            <input
              v-model.number="externalOsmolarity"
              type="range"
              min="0.02"
              max="0.80"
              step="0.01"
              class="chem-slider"
              @input="emit('complete')"
            >
          </div>
          <UAlert
            :color="tonicityInfo.tonicity === 'isotonic' ? 'success' : tonicityInfo.tonicity === 'hypotonic' ? 'primary' : 'error'"
            variant="soft"
            icon="i-lucide-activity"
            :title="tonicityInfo.waterFlowZh"
            :description="tonicityInfo.cellOutcomeZh"
          />
          <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
            血液在 25 °C 的平均滲透壓約為 <strong>780 kPa</strong>，對應 <strong>0.31 M 葡萄糖（5.3% 葡萄糖點滴）</strong>或 <strong>0.16 M NaCl（0.9% 生理食鹽水，因 i ≈ 2 故粒子濃度 ≈ 0.31 M）</strong>。
          </p>
        </div>
      </div>

      <div class="lg:col-span-6 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4 flex flex-col items-center justify-center">
          <svg viewBox="0 0 280 180" class="w-full h-auto max-w-[260px] mx-auto select-none" role="img" aria-label="紅血球在不同張力溶液中的形態變化">
            <!-- Hypotonic: Swollen / Bursting -->
            <g v-if="tonicityInfo.tonicity === 'hypotonic'">
              <circle cx="140" cy="86" r="54" fill="#fb7185" stroke="#be123c" stroke-width="3" stroke-dasharray="10 4" />
              <circle cx="140" cy="86" r="24" fill="#fda4af" opacity="0.5" />
              <text x="140" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-sky-text)">
                水分湧入 → 膨脹溶血 (Hemolysis)
              </text>
            </g>
            <!-- Isotonic: Normal biconcave -->
            <g v-else-if="tonicityInfo.tonicity === 'isotonic'">
              <ellipse cx="140" cy="86" rx="52" ry="36" fill="#e11d48" stroke="#9f1239" stroke-width="2.5" />
              <ellipse cx="140" cy="86" rx="22" ry="13" fill="#be123c" opacity="0.7" />
              <text x="140" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-emerald-text)">
                進出平衡 → 正常雙凹圓盤 (Isotonic)
              </text>
            </g>
            <!-- Hypertonic: Crenated spiky -->
            <g v-else>
              <polygon
                points="140,42 152,60 176,56 168,78 186,92 164,104 170,126 146,116 140,134 128,116 106,124 114,102 96,88 116,76 110,56 130,62"
                fill="#be123c"
                stroke="#881337"
                stroke-width="2"
              />
              <text x="140" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-rose-text)">
                水分流失 → 萎縮皺縮 (Crenation)
              </text>
            </g>
          </svg>
        </div>
      </div>
    </div>

    <!-- Tab 3: Molar Mass Determination -->
    <div v-else class="mt-4 space-y-4">
      <div class="flex flex-wrap gap-2">
        <UButton
          size="xs"
          :variant="mmMethod === 'osmotic' ? 'solid' : 'soft'"
          :color="mmMethod === 'osmotic' ? 'primary' : 'neutral'"
          @click="mmMethod = 'osmotic'; emit('complete')"
        >
          滲透壓法（適合大分子／蛋白質）
        </UButton>
        <UButton
          size="xs"
          :variant="mmMethod === 'boiling' ? 'solid' : 'soft'"
          :color="mmMethod === 'boiling' ? 'primary' : 'neutral'"
          @click="mmMethod = 'boiling'; emit('complete')"
        >
          沸點上升法（適合有機小分子）
        </UButton>
      </div>

      <div v-if="mmMethod === 'osmotic'" class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
            蛋白質莫耳質量測定（25 °C 水溶液，非電解質 i = 1）
          </div>
          <div>
            <div class="flex justify-between text-xs text-slate-700 dark:text-stone-300 mb-1">
              <span>蛋白質樣品質量（溶於 {{ sampleVolumeMl.toFixed(1) }} mL）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-400">{{ sampleMassMg.toFixed(2) }} mg</span>
            </div>
            <input v-model.number="sampleMassMg" type="range" min="1" max="10" step="0.5" class="chem-slider" @input="emit('complete')">
          </div>
          <div>
            <div class="flex justify-between text-xs text-slate-700 dark:text-stone-300 mb-1">
              <span>實測滲透壓 Π（Pa）</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-400">{{ measuredPiPa }} Pa</span>
            </div>
            <input v-model.number="measuredPiPa" type="range" min="50" max="600" step="5" class="chem-slider-amber" @input="emit('complete')">
          </div>
        </div>

        <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/40 dark:bg-teal-950/30 p-4 space-y-2 text-xs">
          <div class="font-bold text-teal-900 dark:text-teal-200">逐步推算結果</div>
          <div>① 莫耳濃度 M = Π / (RT) = <strong class="font-mono">{{ osmoticMmResult.molarity.toExponential(2) }} mol/L</strong></div>
          <div>② 樣品莫耳數 n = M × V = <strong class="font-mono">{{ osmoticMmResult.moles.toExponential(2) }} mol</strong></div>
          <div class="pt-1 text-base font-bold font-mono text-teal-700 dark:text-teal-300">
            推算莫耳質量 = {{ Math.round(osmoticMmResult.molarMassGPerMol).toLocaleString() }} g/mol
          </div>
          <p class="text-slate-600 dark:text-stone-400">
            <strong>為何大分子首選滲透壓？</strong>即使濃度僅 10<sup>−5</sup> M，205 Pa 的滲透壓（約 2 cm 水柱高）依然能精準測得；相同濃度的凝固點下降卻不到 0.0002 °C，根本無法測量！
          </p>
        </div>
      </div>

      <div v-else class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
            未知非電解質溶於四氯化碳 CCl<sub>4</sub>（40.0 g, K<sub>b</sub> = 5.02 °C/m）
          </div>
          <div>
            <div class="flex justify-between text-xs text-slate-700 dark:text-stone-300 mb-1">
              <span>未知溶質質量</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-400">{{ bpSoluteMassG.toFixed(3) }} g</span>
            </div>
            <input v-model.number="bpSoluteMassG" type="range" min="0.1" max="1.0" step="0.05" class="chem-slider" @input="emit('complete')">
          </div>
          <div>
            <div class="flex justify-between text-xs text-slate-700 dark:text-stone-300 mb-1">
              <span>測得沸點上升量 ΔT<sub>b</sub></span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-400">{{ bpDeltaTb.toFixed(3) }} °C</span>
            </div>
            <input v-model.number="bpDeltaTb" type="range" min="0.1" max="1.2" step="0.01" class="chem-slider-amber" @input="emit('complete')">
          </div>
        </div>

        <div class="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/40 dark:bg-amber-950/30 p-4 space-y-2 text-xs">
          <div class="font-bold text-amber-900 dark:text-amber-200">逐步推算結果</div>
          <div>① 重量莫耳濃度 m = ΔT<sub>b</sub> / K<sub>b</sub> = <strong class="font-mono">{{ boilingMmResult.molality.toFixed(4) }} m</strong></div>
          <div>② 溶質莫耳數 n = m × 0.0400 kg = <strong class="font-mono">{{ boilingMmResult.moles.toExponential(2) }} mol</strong></div>
          <div class="pt-1 text-base font-bold font-mono text-amber-700 dark:text-amber-300">
            推算莫耳質量 = {{ boilingMmResult.molarMassGPerMol.toFixed(1) }} g/mol
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
