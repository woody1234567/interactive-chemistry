<script setup lang="ts">
import {
  TEMP_REACTION_PRESETS,
  calcCrossoverTempK,
  calcDeltaG,
  classifySpontaneityRegime,
  formatSigned,
  kelvinToCelsius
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

const selectedPresetId = ref(TEMP_REACTION_PRESETS[0]!.id)
const deltaH = ref(TEMP_REACTION_PRESETS[0]!.deltaH_kJ)
const deltaS = ref(TEMP_REACTION_PRESETS[0]!.deltaS_JPerK)
const tempK = ref(TEMP_REACTION_PRESETS[0]!.defaultTempK)

const activePreset = computed(
  () => TEMP_REACTION_PRESETS.find((p) => p.id === selectedPresetId.value) ?? null
)

function selectPreset(id: string) {
  selectedPresetId.value = id
  const found = TEMP_REACTION_PRESETS.find((p) => p.id === id)
  if (found) {
    deltaH.value = found.deltaH_kJ
    deltaS.value = found.deltaS_JPerK
    tempK.value = found.defaultTempK
  }
  markDone()
}

const result = computed(() => calcDeltaG(deltaH.value, deltaS.value, tempK.value))
const regime = computed(() => classifySpontaneityRegime(deltaH.value, deltaS.value))
const crossoverK = computed(() => calcCrossoverTempK(deltaH.value, deltaS.value))

const regimeText = computed(() => {
  switch (regime.value) {
    case 'always-spontaneous':
      return { label: '所有溫度皆自發（ΔH < 0, ΔS > 0）', color: 'success' as const }
    case 'never-spontaneous':
      return { label: '所有溫度皆非自發（ΔH > 0, ΔS < 0）', color: 'error' as const }
    case 'spontaneous-low-T':
      return { label: '低溫自發、高溫非自發（ΔH < 0, ΔS < 0）', color: 'warning' as const }
    default:
      return { label: '高溫自發、低溫非自發（ΔH > 0, ΔS > 0）', color: 'primary' as const }
  }
})

// SVG plotting for ΔG(T) over T = 100..900 K
const tMin = 100
const tMax = 900
const gDomain = computed(() => {
  const g1 = calcDeltaG(deltaH.value, deltaS.value, tMin).deltaG_kJ
  const g2 = calcDeltaG(deltaH.value, deltaS.value, tMax).deltaG_kJ
  const maxAbs = Math.max(80, Math.abs(g1), Math.abs(g2)) * 1.15
  return { min: -maxAbs, max: maxAbs }
})

function mapX(t: number) {
  return 48 + ((t - tMin) / (tMax - tMin)) * 310
}
function mapY(g: number) {
  const { min, max } = gDomain.value
  return 170 - ((g - min) / (max - min)) * 144
}

const zeroY = computed(() => mapY(0))
const gStartY = computed(() => mapY(calcDeltaG(deltaH.value, deltaS.value, tMin).deltaG_kJ))
const gEndY = computed(() => mapY(calcDeltaG(deltaH.value, deltaS.value, tMax).deltaG_kJ))

// Four-quadrant table rows
const quadrants = [
  { key: 'always-spontaneous', dh: '−', ds: '+', tds: '−', dg: '恆為 −', trait: '所有溫度皆自發', example: '2 O₃(g) → 3 O₂(g)' },
  { key: 'never-spontaneous', dh: '+', ds: '−', tds: '+', dg: '恆為 +', trait: '所有溫度皆非自發', example: '3 O₂(g) → 2 O₃(g)' },
  { key: 'spontaneous-low-T', dh: '−', ds: '−', tds: '+', dg: '低溫 − ／ 高溫 +', trait: '低溫自發，高溫逆轉', example: 'N₂ + 3 H₂ ⇌ 2 NH₃' },
  { key: 'spontaneous-high-T', dh: '+', ds: '+', tds: '−', dg: '低溫 + ／ 高溫 −', trait: '高溫自發，低溫非自發', example: 'H₂O(s) ⇌ H₂O(l)' }
]

function resetLab() {
  selectPreset(TEMP_REACTION_PRESETS[0]!.id)
}
</script>

<template>
  <section
    id="sec-free-energy-temp"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <span class="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
          溫度效應 · 焓項與熵項的拉鋸戰
        </span>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          溫度如何翻轉反應自發性（ΔG = ΔH − TΔS）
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

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 為什麼同一塊冰在室溫融化、進冷凍庫卻結冰？
      </div>
      在公式 <strong>ΔG = ΔH + (−TΔS)</strong> 中，ΔH 與 ΔS 隨溫度變化不大，真正把溫度影響放大的關鍵是 <strong>−TΔS</strong>！當 ΔH 與 −TΔS 異號時，兩股力量會互相拔河：<strong>低溫由 ΔH 主導，高溫由 −TΔS 主導</strong>；兩者剛好抵銷（ΔG = 0）的臨界點就是轉折溫度 <strong>T = ΔH / ΔS</strong>（例如熔點、沸點或平衡反轉溫度）。
    </div>

    <!-- Preset buttons -->
    <div class="flex flex-wrap gap-1.5">
      <UButton
        v-for="p in TEMP_REACTION_PRESETS"
        :key="p.id"
        size="xs"
        :variant="selectedPresetId === p.id ? 'solid' : 'outline'"
        color="primary"
        @click="selectPreset(p.id)"
      >
        {{ p.nameZh }}
      </UButton>
    </div>

    <!-- Interactive Chart + Controls -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <div class="lg:col-span-5 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <UBadge :color="regimeText.color" variant="soft" size="sm">
            {{ regimeText.label }}
          </UBadge>
        </div>

        <div class="space-y-2.5">
          <div class="space-y-1">
            <div class="flex justify-between text-xs">
              <span class="text-slate-600 dark:text-stone-400">溫度 T</span>
              <span class="font-mono font-bold text-slate-900 dark:text-stone-100">{{ tempK }} K ({{ kelvinToCelsius(tempK).toFixed(0) }} °C)</span>
            </div>
            <input v-model.number="tempK" type="range" :min="tMin" :max="tMax" step="5" class="chem-slider-amber" @input="markDone">
          </div>

          <div class="space-y-1">
            <div class="flex justify-between text-xs">
              <span class="text-slate-600 dark:text-stone-400">反應焓 ΔH</span>
              <span class="font-mono font-semibold text-slate-800 dark:text-stone-200">{{ formatSigned(deltaH, 1) }} kJ</span>
            </div>
            <input v-model.number="deltaH" type="range" min="-300" max="300" step="2" class="chem-slider" @input="selectedPresetId = ''; markDone()">
          </div>

          <div class="space-y-1">
            <div class="flex justify-between text-xs">
              <span class="text-slate-600 dark:text-stone-400">反應熵 ΔS</span>
              <span class="font-mono font-semibold text-slate-800 dark:text-stone-200">{{ formatSigned(deltaS, 1) }} J/K</span>
            </div>
            <input v-model.number="deltaS" type="range" min="-250" max="250" step="2" class="chem-slider-emerald" @input="selectedPresetId = ''; markDone()">
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">ΔH</div>
            <div class="font-mono text-xs sm:text-sm font-bold text-amber-600 dark:text-amber-400">{{ formatSigned(result.enthalpyTerm_kJ, 1) }}</div>
            <div class="text-[10px] text-slate-400">kJ</div>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">−TΔS</div>
            <div class="font-mono text-xs sm:text-sm font-bold text-teal-600 dark:text-teal-400">{{ formatSigned(result.entropyTerm_kJ, 1) }}</div>
            <div class="text-[10px] text-slate-400">kJ</div>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">ΔG</div>
            <div
              class="font-mono text-xs sm:text-sm font-bold"
              :class="result.spontaneity === 'spontaneous' ? 'text-emerald-600 dark:text-emerald-400' : result.spontaneity === 'nonspontaneous' ? 'text-rose-600 dark:text-rose-400' : 'text-amber-600 dark:text-amber-400'"
            >
              {{ formatSigned(result.deltaG_kJ, 1) }}
            </div>
            <div class="text-[10px] text-slate-400">kJ</div>
          </div>
        </div>

        <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 text-xs space-y-1">
          <div class="font-bold text-slate-800 dark:text-stone-200">
            轉折平衡溫度（ΔG = 0）：
            <span class="font-mono text-teal-600 dark:text-teal-400">
              {{ crossoverK !== null ? `${crossoverK.toFixed(0)} K (${kelvinToCelsius(crossoverK).toFixed(0)} °C)` : '不存在（不隨溫度變號）' }}
            </span>
          </div>
          <p v-if="activePreset" class="text-slate-600 dark:text-stone-400 leading-relaxed">
            {{ activePreset.insightZh }}
          </p>
        </div>
      </div>

      <!-- SVG ΔG vs T Plot -->
      <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3 sm:p-4 space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span class="font-bold text-slate-800 dark:text-stone-200">ΔG 隨溫度 T 變化線性圖（斜率 = −ΔS）</span>
          <span class="text-slate-500 dark:text-stone-400">綠色區域 ΔG &lt; 0（自發）</span>
        </div>

        <svg viewBox="0 0 380 212" class="w-full h-auto max-w-full select-none" role="img" aria-label="吉布斯自由能隨絕對溫度線性變化與轉折溫度圖">
          <!-- Spontaneous zone (below zero) -->
          <rect x="48" :y="zeroY" width="310" :height="Math.max(0, 170 - zeroY)" fill="var(--chem-svg-area-emerald)" opacity="0.35" />
          <!-- Nonspontaneous zone (above zero) -->
          <rect x="48" y="26" width="310" :height="Math.max(0, zeroY - 26)" fill="var(--chem-svg-area-rose)" opacity="0.25" />

          <!-- Zero line -->
          <line x1="48" :y1="zeroY" x2="358" :y2="zeroY" stroke="var(--chem-svg-axis)" stroke-width="1.5" stroke-dasharray="4 3" />
          <text x="42" :y="zeroY + 4" text-anchor="end" font-size="11" fill="var(--chem-svg-text)" font-weight="700">0</text>

          <!-- Axes -->
          <line x1="48" y1="22" x2="48" y2="170" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
          <line x1="48" y1="170" x2="358" y2="170" stroke="var(--chem-svg-axis)" stroke-width="1.5" />

          <!-- ΔG(T) line -->
          <line
            :x1="mapX(tMin)"
            :y1="gStartY"
            :x2="mapX(tMax)"
            :y2="gEndY"
            stroke="#0d9488"
            stroke-width="3"
          />

          <!-- Crossover point if in range -->
          <g v-if="crossoverK !== null && crossoverK >= tMin && crossoverK <= tMax">
            <line
              :x1="mapX(crossoverK)"
              y1="26"
              :x2="mapX(crossoverK)"
              y2="170"
              stroke="#d97706"
              stroke-width="1.4"
              stroke-dasharray="3 3"
            />
            <circle :cx="mapX(crossoverK)" :cy="zeroY" r="5" fill="#d97706" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
            <text :x="mapX(crossoverK)" y="20" text-anchor="middle" font-size="10" fill="var(--chem-svg-amber-text)" font-weight="700">
              T* = {{ crossoverK.toFixed(0) }} K
            </text>
          </g>

          <!-- Current probe point -->
          <circle
            :cx="mapX(tempK)"
            :cy="mapY(result.deltaG_kJ)"
            r="6.5"
            :fill="result.deltaG_kJ < 0 ? '#059669' : '#e11d48'"
            stroke="var(--chem-svg-point-stroke)"
            stroke-width="2"
          />

          <!-- Region labels -->
          <text x="352" y="42" text-anchor="end" font-size="10" fill="var(--chem-svg-rose-text)" font-weight="600">ΔG &gt; 0（非自發）</text>
          <text x="352" y="162" text-anchor="end" font-size="10" fill="var(--chem-svg-emerald-text)" font-weight="600">ΔG &lt; 0（自發）</text>

          <!-- Ticks -->
          <text :x="mapX(100)" y="185" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">100 K</text>
          <text :x="mapX(300)" y="185" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">300 K</text>
          <text :x="mapX(500)" y="185" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">500 K</text>
          <text :x="mapX(700)" y="185" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">700 K</text>
          <text :x="mapX(900)" y="185" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">900 K</text>
          <text x="204" y="204" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)">溫度 T (K)</text>
          <text x="15" y="96" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)" transform="rotate(-90 15 96)">ΔG (kJ)</text>
        </svg>
      </div>
    </div>

    <!-- Four-Quadrant Summary Table -->
    <div class="w-full overflow-x-auto">
      <table class="w-full text-xs text-left border-collapse">
        <thead>
          <tr class="border-b border-stone-200 dark:border-stone-700 text-slate-500 dark:text-stone-400">
            <th class="py-2 px-2">ΔH</th>
            <th class="py-2 px-2">ΔS</th>
            <th class="py-2 px-2">−TΔS</th>
            <th class="py-2 px-2">ΔG = ΔH − TΔS</th>
            <th class="py-2 px-2">自發性特徵</th>
            <th class="py-2 px-2">代表範例</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-stone-100 dark:divide-stone-800">
          <tr
            v-for="q in quadrants"
            :key="q.key"
            :class="regime === q.key ? 'bg-teal-50/70 dark:bg-teal-950/40 font-semibold' : ''"
          >
            <td class="py-2 px-2 font-mono">{{ q.dh }}</td>
            <td class="py-2 px-2 font-mono">{{ q.ds }}</td>
            <td class="py-2 px-2 font-mono">{{ q.tds }}</td>
            <td class="py-2 px-2 font-mono">{{ q.dg }}</td>
            <td class="py-2 px-2 text-slate-800 dark:text-stone-200">{{ q.trait }}</td>
            <td class="py-2 px-2 font-mono text-slate-600 dark:text-stone-400">{{ q.example }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
