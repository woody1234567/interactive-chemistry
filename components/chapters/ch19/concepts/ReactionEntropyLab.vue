<script setup lang="ts">
import {
  HYDROCARBON_ENTROPY_SERIES,
  REACTION_PRESETS,
  calcReactionStandardThermo,
  calcWaterSchematicEntropy,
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

// 1. Interactive S vs T Curve for Water
const probeTempK = ref(298)
const waterPoint = computed(() => calcWaterSchematicEntropy(probeTempK.value))

// Precompute polyline paths for SVG (viewBox 0 0 380 210)
// x: 0..450 K -> 46..358; y: 0..220 J/(mol·K) -> 172..22
function mapTx(t: number) {
  return 46 + (t / 450) * 312
}
function mapSy(s: number) {
  return 172 - (s / 220) * 150
}

const solidPath = computed(() => {
  const pts: string[] = []
  for (let t = 0; t <= 272; t += 12) {
    pts.push(`${mapTx(t).toFixed(1)},${mapSy(calcWaterSchematicEntropy(t).s_JPerMolK).toFixed(1)}`)
  }
  pts.push(`${mapTx(273).toFixed(1)},${mapSy(41.3).toFixed(1)}`)
  return pts.join(' ')
})

const liquidPath = computed(() => {
  const pts: string[] = [`${mapTx(273).toFixed(1)},${mapSy(63.3).toFixed(1)}`]
  for (let t = 283; t <= 370; t += 10) {
    pts.push(`${mapTx(t).toFixed(1)},${mapSy(calcWaterSchematicEntropy(t).s_JPerMolK).toFixed(1)}`)
  }
  pts.push(`${mapTx(373).toFixed(1)},${mapSy(86.7).toFixed(1)}`)
  return pts.join(' ')
})

const gasPath = computed(() => {
  const pts: string[] = [`${mapTx(373).toFixed(1)},${mapSy(195.7).toFixed(1)}`]
  for (let t = 385; t <= 450; t += 10) {
    pts.push(`${mapTx(t).toFixed(1)},${mapSy(calcWaterSchematicEntropy(t).s_JPerMolK).toFixed(1)}`)
  }
  return pts.join(' ')
})

// 2. Reaction ΔS° & ΔS°_surr Calculator
const selectedRxnId = ref(REACTION_PRESETS[0]!.id)
const activeRxn = computed(
  () => REACTION_PRESETS.find((r) => r.id === selectedRxnId.value) ?? REACTION_PRESETS[0]!
)
const rxnThermo = computed(() => calcReactionStandardThermo(activeRxn.value))

function selectReaction(id: string) {
  selectedRxnId.value = id
  markDone()
}

function resetLab() {
  probeTempK.value = 298
  selectedRxnId.value = REACTION_PRESETS[0]!.id
}
</script>

<template>
  <section
    id="sec-reaction-entropy"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <span class="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
          定量計算 · 標準莫耳熵與反應熵變
        </span>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          熵隨溫度變化曲線與化學反應標準熵 ΔS°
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

    <div class="rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 沒有「熵量熱計」，化學家怎麼算出任何反應的 ΔS°？
      </div>
      我們能用卡計測出反應熱 ΔH，卻沒有直接測量 ΔS 的儀器。幸好熱力學第三定律給了我們起點 S(0 K) = 0！科學家只要沿著升溫曲線積分熱容量與相變潛熱，就能定出每個物質在 298 K、1 atm 下的<strong>標準莫耳熵 S°</strong>（單位 J/mol·K；注意<strong>純元素的 S° 不為零</strong>），再透過 <strong>ΔS° = ΣnS°(產物) − ΣmS°(反應物)</strong> 精準算出反應的熵變。
    </div>

    <!-- Part 1: S–T Curve & Hydrocarbon Complexity -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/30 p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
            水的莫耳熵隨溫度變化（S–T 曲線）
          </h3>
          <UBadge color="primary" variant="soft" size="sm">
            T = {{ probeTempK }} K · S ≈ {{ waterPoint.s_JPerMolK.toFixed(1) }} J/mol·K
          </UBadge>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-2.5">
          <svg viewBox="0 0 380 210" class="w-full h-auto max-w-full select-none" role="img" aria-label="純物質莫耳熵隨溫度上升與相變垂直跳升曲線圖">
            <!-- Phase background zones -->
            <rect :x="mapTx(0)" y="22" :width="mapTx(273) - mapTx(0)" height="150" fill="var(--chem-svg-area-indigo)" opacity="0.35" />
            <rect :x="mapTx(273)" y="22" :width="mapTx(373) - mapTx(273)" height="150" fill="var(--chem-svg-area-teal)" opacity="0.35" />
            <rect :x="mapTx(373)" y="22" :width="mapTx(450) - mapTx(373)" height="150" fill="var(--chem-svg-area-amber)" opacity="0.35" />

            <!-- Axes -->
            <line x1="46" y1="20" x2="46" y2="172" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line x1="46" y1="172" x2="364" y2="172" stroke="var(--chem-svg-axis)" stroke-width="1.5" />

            <!-- Curves + vertical jumps -->
            <polyline :points="solidPath" fill="none" stroke="#4f46e5" stroke-width="2.5" />
            <line :x1="mapTx(273)" :y1="mapSy(41.3)" :x2="mapTx(273)" :y2="mapSy(63.3)" stroke="#0d9488" stroke-width="2.5" />
            <polyline :points="liquidPath" fill="none" stroke="#0d9488" stroke-width="2.5" />
            <line :x1="mapTx(373)" :y1="mapSy(86.7)" :x2="mapTx(373)" :y2="mapSy(195.7)" stroke="#d97706" stroke-width="2.5" />
            <polyline :points="gasPath" fill="none" stroke="#d97706" stroke-width="2.5" />

            <!-- Labels -->
            <text :x="mapTx(135)" y="38" text-anchor="middle" font-size="11" fill="var(--chem-svg-indigo-text)" font-weight="600">固態 (Ice)</text>
            <text :x="mapTx(323)" y="38" text-anchor="middle" font-size="11" fill="var(--chem-svg-teal-text)" font-weight="600">液態</text>
            <text :x="mapTx(412)" y="38" text-anchor="middle" font-size="11" fill="var(--chem-svg-amber-text)" font-weight="600">氣態</text>

            <text :x="mapTx(266)" :y="mapSy(52)" text-anchor="end" font-size="10" fill="var(--chem-svg-teal-text)" font-weight="600">熔化 +22</text>
            <text :x="mapTx(366)" :y="mapSy(142)" text-anchor="end" font-size="10" fill="var(--chem-svg-amber-text)" font-weight="600">沸騰 +109</text>

            <!-- Probe marker -->
            <line
              :x1="mapTx(probeTempK)"
              y1="22"
              :x2="mapTx(probeTempK)"
              y2="172"
              stroke="#e11d48"
              stroke-width="1.2"
              stroke-dasharray="4 3"
            />
            <circle
              :cx="mapTx(probeTempK)"
              :cy="mapSy(waterPoint.s_JPerMolK)"
              r="5.5"
              fill="#e11d48"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="1.8"
            />

            <!-- Ticks -->
            <text :x="mapTx(0)" y="186" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">0</text>
            <text :x="mapTx(273)" y="186" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">273 K</text>
            <text :x="mapTx(373)" y="186" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">373 K</text>
            <text x="206" y="203" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)">絕對溫度 T (K)</text>
            <text x="15" y="98" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)" transform="rotate(-90 15 98)">莫耳熵 S (J/mol·K)</text>
          </svg>
        </div>

        <div class="space-y-1">
          <div class="flex justify-between text-xs text-slate-600 dark:text-stone-400">
            <span>拖曳探索溫度</span>
            <span class="font-mono">{{ probeTempK }} K（{{ (probeTempK - 273.15).toFixed(0) }} °C）</span>
          </div>
          <input v-model.number="probeTempK" type="range" min="0" max="440" step="2" class="chem-slider" @input="markDone">
          <p class="text-[11px] text-slate-500 dark:text-stone-400">
            沸騰時的垂直跳升（+109 J/mol·K）遠大於熔化（+22 J/mol·K），因為液體轉成氣體時體積暴增逾千倍。
          </p>
        </div>
      </div>

      <!-- Molecular Complexity & Standard Molar Entropy Rules -->
      <div class="lg:col-span-5 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/30 p-4 space-y-3">
        <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
          標準莫耳熵 S°（298 K）的四大規律
        </h3>
        <ul class="space-y-1.5 text-xs text-slate-700 dark:text-stone-300 leading-relaxed list-disc pl-4">
          <li><strong>純元素 S° ≠ 0</strong>（例如 O₂(g) = 205.0、Fe(s) = 27.23 J/mol·K）。</li>
          <li>同物質三態：<strong>S°(g) &gt; S°(l) &gt; S°(s)</strong>。</li>
          <li>同類物質中，<strong>莫耳質量愈大</strong>，S° 通常愈大（Li 29.1 &lt; Na 51.4 &lt; K 64.7）。</li>
          <li><strong>分子原子數愈多、結構愈複雜</strong>，振動模式愈多，S° 愈大：</li>
        </ul>

        <div class="space-y-2 pt-1">
          <div
            v-for="hc in HYDROCARBON_ENTROPY_SERIES"
            :key="hc.formula"
            class="space-y-1"
          >
            <div class="flex justify-between text-xs">
              <span class="font-medium text-slate-800 dark:text-stone-200">{{ hc.nameZh }} {{ hc.formula }}（{{ hc.atoms }} 原子）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ hc.s0.toFixed(1) }} J/mol·K</span>
            </div>
            <div class="h-2 rounded-full bg-stone-200 dark:bg-stone-700 overflow-hidden">
              <div class="h-full rounded-full bg-teal-500 dark:bg-teal-400" :style="{ width: `${(hc.s0 / 330) * 100}%` }" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Part 2: Reaction ΔS° & ΔS°_surr Calculator -->
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
            互動計算器 · 反應標準熵 ΔS° 與宇宙總熵變 ΔS°<sub>univ</sub>（298 K）
          </h3>
          <p class="text-xs text-slate-600 dark:text-stone-400 mt-0.5">
            定壓下環境熵變 ΔS°<sub>surr</sub> = −ΔH°<sub>sys</sub> / T；放熱反應（ΔH° &lt; 0）會讓環境熵增加！
          </p>
        </div>
      </div>

      <div class="flex flex-wrap gap-1.5">
        <UButton
          v-for="rxn in REACTION_PRESETS"
          :key="rxn.id"
          size="xs"
          :variant="selectedRxnId === rxn.id ? 'solid' : 'outline'"
          color="primary"
          @click="selectReaction(rxn.id)"
        >
          {{ rxn.nameZh }}
        </UButton>
      </div>

      <div class="rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-4 space-y-3">
        <div class="font-mono text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
          {{ activeRxn.equation }}
        </div>

        <div class="w-full overflow-x-auto">
          <table class="w-full text-xs text-left border-collapse">
            <thead>
              <tr class="border-b border-stone-200 dark:border-stone-700 text-slate-500 dark:text-stone-400">
                <th class="py-1.5 pr-3">角色</th>
                <th class="py-1.5 px-2">物質</th>
                <th class="py-1.5 px-2 text-right">係數</th>
                <th class="py-1.5 px-2 text-right">S° (J/mol·K)</th>
                <th class="py-1.5 pl-2 text-right">ΔH°<sub>f</sub> (kJ/mol)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-100 dark:divide-stone-800 font-mono">
              <tr v-for="r in activeRxn.reactants" :key="`r-${r.formula}`">
                <td class="py-1.5 pr-3 font-sans text-rose-600 dark:text-rose-400">反應物 (−)</td>
                <td class="py-1.5 px-2 text-slate-800 dark:text-stone-200">{{ r.formula }}</td>
                <td class="py-1.5 px-2 text-right">{{ r.coeff }}</td>
                <td class="py-1.5 px-2 text-right">{{ r.s0.toFixed(1) }}</td>
                <td class="py-1.5 pl-2 text-right">{{ r.dhf0.toFixed(2) }}</td>
              </tr>
              <tr v-for="p in activeRxn.products" :key="`p-${p.formula}`">
                <td class="py-1.5 pr-3 font-sans text-emerald-600 dark:text-emerald-400">產物 (+)</td>
                <td class="py-1.5 px-2 text-slate-800 dark:text-stone-200">{{ p.formula }}</td>
                <td class="py-1.5 px-2 text-right">{{ p.coeff }}</td>
                <td class="py-1.5 px-2 text-right">{{ p.s0.toFixed(1) }}</td>
                <td class="py-1.5 pl-2 text-right">{{ p.dhf0.toFixed(2) }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1">
          <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700 p-2.5">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">反應焓 ΔH°</div>
            <div class="font-mono text-sm font-bold text-amber-600 dark:text-amber-400">{{ formatSigned(rxnThermo.deltaH0_kJ, 2) }} kJ</div>
          </div>
          <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700 p-2.5">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">系統熵變 ΔS°<sub>sys</sub></div>
            <div class="font-mono text-sm font-bold text-teal-600 dark:text-teal-400">{{ formatSigned(rxnThermo.deltaS0_JPerK, 1) }} J/K</div>
          </div>
          <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700 p-2.5">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">環境熵變 −ΔH°/298 K</div>
            <div class="font-mono text-sm font-bold text-indigo-600 dark:text-indigo-400">{{ formatSigned(rxnThermo.deltaS0_surr_298_JPerK, 1) }} J/K</div>
          </div>
          <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700 p-2.5">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">宇宙總熵 ΔS°<sub>univ</sub></div>
            <div
              class="font-mono text-sm font-bold"
              :class="rxnThermo.deltaS0_univ_298_JPerK > 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'"
            >
              {{ formatSigned(rxnThermo.deltaS0_univ_298_JPerK, 1) }} J/K
            </div>
          </div>
        </div>

        <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
          {{ activeRxn.noteZh }}
        </p>
      </div>
    </div>
  </section>
</template>
