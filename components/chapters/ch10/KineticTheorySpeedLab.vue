<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  averageKineticEnergyKJPerMol,
  avgSpeedMS,
  maxwellBoltzmannFractionAbove,
  maxwellBoltzmannPdf,
  mostProbableSpeedMS,
  rmsSpeedMS
} from '~/utils/ch10Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const mode = ref<'temp' | 'mass'>('temp')
const modeTabs = [
  { label: '溫度對速率分布的影響', value: 'temp' },
  { label: '莫耳質量對速率分布的影響', value: 'mass' }
]

// Mode A: Temperature effect on N2 (28.014 g/mol)
const tempK = ref(300)
const thresholdSpeed = ref(500)

const n2MolarMass = 28.014
const ump = computed(() => mostProbableSpeedMS(tempK.value, n2MolarMass))
const uav = computed(() => avgSpeedMS(tempK.value, n2MolarMass))
const urms = computed(() => rmsSpeedMS(tempK.value, n2MolarMass))
const avgEk = computed(() => averageKineticEnergyKJPerMol(tempK.value))
const fracAbove = computed(() => maxwellBoltzmannFractionAbove(thresholdSpeed.value, tempK.value, n2MolarMass))

const maxSpeedTempPlot = 1500
const maxPdfTempPlot = 0.0024

function sxTemp(v: number) {
  return 44 + (v / maxSpeedTempPlot) * 320
}
function syTemp(pdf: number) {
  return 192 - Math.min(1, pdf / maxPdfTempPlot) * 158
}

function buildCurvePath(tK: number, mm: number, vMax: number, pdfMax: number) {
  const pts: string[] = []
  const steps = 80
  for (let i = 0; i <= steps; i++) {
    const v = (vMax * i) / steps
    const pdf = maxwellBoltzmannPdf(v, tK, mm)
    const x = 44 + (v / vMax) * 320
    const y = 192 - Math.min(1, pdf / pdfMax) * 158
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`)
  }
  return pts.join(' ')
}

const tempCurvePath = computed(() => buildCurvePath(tempK.value, n2MolarMass, maxSpeedTempPlot, maxPdfTempPlot))
const ref273Path = computed(() => buildCurvePath(273.15, n2MolarMass, maxSpeedTempPlot, maxPdfTempPlot))

const shadedAbovePath = computed(() => {
  const pts: string[] = [`M ${sxTemp(thresholdSpeed.value).toFixed(1)} 192`]
  const steps = 50
  for (let i = 0; i <= steps; i++) {
    const v = thresholdSpeed.value + ((maxSpeedTempPlot - thresholdSpeed.value) * i) / steps
    const pdf = maxwellBoltzmannPdf(v, tempK.value, n2MolarMass)
    pts.push(`L ${sxTemp(v).toFixed(1)} ${syTemp(pdf).toFixed(1)}`)
  }
  pts.push(`L ${sxTemp(maxSpeedTempPlot).toFixed(1)} 192 Z`)
  return pts.join(' ')
})

// Mode B: Molar Mass comparison at 298 K
const massGases = [
  { id: 'o2', formula: 'O₂', mm: 32.0, color: '#dc2626' },
  { id: 'n2', formula: 'N₂', mm: 28.01, color: '#2563eb' },
  { id: 'h2o', formula: 'H₂O', mm: 18.02, color: '#059669' },
  { id: 'he', formula: 'He', mm: 4.003, color: '#d97706' },
  { id: 'h2', formula: 'H₂', mm: 2.016, color: '#7c3aed' }
]
const selectedGasId = ref('he')

const massCurves = computed(() =>
  massGases.map((g) => ({
    ...g,
    path: buildCurvePath(298.15, g.mm, 3400, 0.0024),
    urms: rmsSpeedMS(298.15, g.mm),
    ump: mostProbableSpeedMS(298.15, g.mm)
  }))
)

const kmtPostulates = [
  { num: '1', title: '持續隨機運動', desc: '氣體由大量不斷做直線隨機運動的分子（或原子）組成。' },
  { num: '2', title: '分子本體體積可忽略', desc: '分子總體積遠小於容器體積，空間幾乎皆為空隙。' },
  { num: '3', title: '分子間作用力可忽略', desc: '理想氣體分子彼此之間沒有吸引力或排斥力。' },
  { num: '4', title: '彈性碰撞守恆', desc: '碰撞可交換能量，但定溫下整體平均動能不隨時間衰減。' },
  { num: '5', title: '平均動能正比於絕對溫度', desc: '同溫下，任何氣體的分子平均動能皆相同（E_k = 3/2 RT）。' }
]

function resetDefaults() {
  mode.value = 'temp'
  tempK.value = 300
  thresholdSpeed.value = 500
  selectedGasId.value = 'he'
}
</script>

<template>
  <section
    id="sec-kmt-speed"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 微觀分子運動模型
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          氣體動力論與馬克士威–波茲曼速率分布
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
        背景故事 · 房間裡的氮氣分子，竟然以時速 1,850 公里狂奔？
      </div>
      理想氣體方程式描述了氣體「如何」變化，但「為什麼」會這樣？<strong>氣體動力論（Kinetic-Molecular Theory, KMT）</strong>指出：氣體壓力來自分子撞擊器壁的衝量與頻率，而絕對溫度直接量測分子的<strong>平均動能</strong>。雖然常溫下 N₂ 分子的方均根速率高達 515 m/s（約 1854 km/h），但因分子間不斷碰撞，個別分子的速率其實分布成一條鐘形右偏曲線。
    </div>

    <div class="mt-5">
      <UTabs
        v-model="mode"
        :items="modeTabs"
        @update:model-value="emit('complete')"
      />
    </div>

    <!-- Mode A: Temperature Effect -->
    <div v-if="mode === 'temp'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-7 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 390 230" class="w-full h-auto max-w-full select-none" role="img" aria-label="氮氣分子在不同溫度下的馬克士威波茲曼速率分布曲線">
            <!-- Axes -->
            <line x1="44" y1="24" x2="44" y2="192" stroke="var(--chem-svg-axis)" stroke-width="1.8" />
            <line x1="44" y1="192" x2="370" y2="192" stroke="var(--chem-svg-axis)" stroke-width="1.8" />

            <!-- Shaded area above threshold -->
            <path :d="shadedAbovePath" fill="var(--chem-svg-area-teal)" opacity="0.7" />

            <!-- Reference 273 K dashed curve -->
            <path :d="ref273Path" fill="none" stroke="var(--chem-svg-muted-slate)" stroke-width="1.5" stroke-dasharray="4 4" />

            <!-- Current T curve -->
            <path :d="tempCurvePath" fill="none" stroke="#0d9488" stroke-width="2.6" />

            <!-- Characteristic speed vertical lines -->
            <line :x1="sxTemp(ump)" y1="45" :x2="sxTemp(ump)" y2="192" stroke="#0284c7" stroke-width="1.4" stroke-dasharray="2 2" />
            <line :x1="sxTemp(uav)" y1="45" :x2="sxTemp(uav)" y2="192" stroke="#d97706" stroke-width="1.4" stroke-dasharray="2 2" />
            <line :x1="sxTemp(urms)" y1="45" :x2="sxTemp(urms)" y2="192" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3 2" />

            <!-- Threshold marker -->
            <line :x1="sxTemp(thresholdSpeed)" y1="28" :x2="sxTemp(thresholdSpeed)" y2="192" stroke="#0f766e" stroke-width="1.8" />

            <!-- X-axis ticks -->
            <g v-for="v in [0, 500, 1000, 1500]" :key="v">
              <line :x1="sxTemp(v)" y1="192" :x2="sxTemp(v)" y2="197" stroke="var(--chem-svg-axis)" />
              <text :x="sxTemp(v)" y="209" text-anchor="middle" font-size="10.5" fill="var(--chem-svg-muted)">{{ v }}</text>
            </g>
            <text x="205" y="224" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)">
              分子速率 (m/s) — N₂ 氣體（虛線為 0 °C 基準）
            </text>
            <text x="15" y="110" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)" transform="rotate(-90 15 110)">
              分子比例分布
            </text>

            <!-- Legend -->
            <text x="255" y="36" font-size="10.5" font-weight="600" fill="var(--chem-svg-sky-text)">u_mp = {{ ump.toFixed(0) }} m/s</text>
            <text x="255" y="51" font-size="10.5" font-weight="600" fill="var(--chem-svg-amber-text)">u_av = {{ uav.toFixed(0) }} m/s</text>
            <text x="255" y="66" font-size="10.5" font-weight="600" fill="var(--chem-svg-rose-text)">u_rms = {{ urms.toFixed(0) }} m/s</text>
          </svg>
        </div>
      </div>

      <div class="lg:col-span-5 min-w-0 flex flex-col gap-3">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
          <div>
            <div class="flex justify-between text-xs sm:text-sm">
              <span>絕對溫度 T</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-300">
                {{ tempK }} K（{{ (tempK - 273.15).toFixed(0) }} °C）
              </span>
            </div>
            <input v-model.number="tempK" type="range" min="150" max="900" step="10" class="chem-slider-amber mt-1.5" @input="emit('complete')">
          </div>

          <div>
            <div class="flex justify-between text-xs sm:text-sm">
              <span>高速門檻（陰影區域）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">&gt; {{ thresholdSpeed }} m/s</span>
            </div>
            <input v-model.number="thresholdSpeed" type="range" min="200" max="1000" step="25" class="chem-slider mt-1.5" @input="emit('complete')">
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2.5">
          <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/30 p-3">
            <div class="text-xs text-teal-800 dark:text-teal-300">速率超過 {{ thresholdSpeed }} m/s 比例</div>
            <div class="mt-1 font-mono text-xl font-bold text-teal-900 dark:text-teal-200">
              {{ (fracAbove * 100).toFixed(1) }}%
            </div>
          </div>
          <div class="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">莫耳平均動能</div>
            <div class="mt-1 font-mono text-xl font-bold text-slate-900 dark:text-stone-100">
              {{ avgEk.toFixed(2) }} kJ/mol
            </div>
          </div>
        </div>

        <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
          三種特徵速率永遠滿足：u<sub>mp</sub> &lt; u<sub>av</sub> &lt; u<sub>rms</sub>，其中 u<sub>rms</sub> = √(3RT / ℳ)。升溫會讓曲線峰值下降、整體向右展寬，高速分子比例大幅增加！
        </p>
      </div>
    </div>

    <!-- Mode B: Molar Mass Effect -->
    <div v-else class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-7 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 390 230" class="w-full h-auto max-w-full select-none" role="img" aria-label="不同莫耳質量氣體在25度C的分子速率分布曲線">
            <line x1="44" y1="24" x2="44" y2="192" stroke="var(--chem-svg-axis)" stroke-width="1.8" />
            <line x1="44" y1="192" x2="370" y2="192" stroke="var(--chem-svg-axis)" stroke-width="1.8" />

            <path
              v-for="curve in massCurves"
              :key="curve.id"
              :d="curve.path"
              fill="none"
              :stroke="curve.color"
              :stroke-width="selectedGasId === curve.id ? 3.2 : 1.6"
              :opacity="selectedGasId === curve.id ? 1 : 0.45"
            />

            <g v-for="v in [0, 1000, 2000, 3000]" :key="v">
              <line :x1="44 + (v / 3400) * 320" y1="192" :x2="44 + (v / 3400) * 320" y2="197" stroke="var(--chem-svg-axis)" />
              <text :x="44 + (v / 3400) * 320" y="209" text-anchor="middle" font-size="10.5" fill="var(--chem-svg-muted)">{{ v }}</text>
            </g>
            <text x="205" y="224" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)">
              分子速率 (m/s) — 25 °C（298 K）同溫比較
            </text>
          </svg>
        </div>
      </div>

      <div class="lg:col-span-5 min-w-0 space-y-3">
        <div class="text-xs font-semibold text-slate-600 dark:text-stone-400">
          點選氣體凸顯曲線（皆在 25 °C，平均動能完全相同）：
        </div>
        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="g in massCurves"
            :key="g.id"
            size="xs"
            :color="selectedGasId === g.id ? 'primary' : 'neutral'"
            :variant="selectedGasId === g.id ? 'solid' : 'soft'"
            @click="selectedGasId = g.id; emit('complete')"
          >
            {{ g.formula }} ({{ g.mm }} g/mol)
          </UButton>
        </div>

        <div class="w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
          <table class="w-full text-xs text-left border-collapse">
            <thead class="bg-stone-50 dark:bg-stone-800/60 text-slate-600 dark:text-stone-400">
              <tr>
                <th class="px-2.5 py-1.5">氣體</th>
                <th class="px-2.5 py-1.5">ℳ (g/mol)</th>
                <th class="px-2.5 py-1.5">u_mp (m/s)</th>
                <th class="px-2.5 py-1.5">u_rms (m/s)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-200 dark:divide-stone-800">
              <tr
                v-for="g in massCurves"
                :key="g.id"
                :class="selectedGasId === g.id ? 'bg-teal-50/60 dark:bg-teal-950/30 font-semibold' : ''"
              >
                <td class="px-2.5 py-1.5 font-mono" :style="{ color: g.color }">{{ g.formula }}</td>
                <td class="px-2.5 py-1.5 font-mono">{{ g.mm }}</td>
                <td class="px-2.5 py-1.5 font-mono">{{ g.ump.toFixed(0) }}</td>
                <td class="px-2.5 py-1.5 font-mono">{{ g.urms.toFixed(0) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- 5 Postulates summary strip -->
    <div class="mt-6 pt-4 border-t border-stone-200 dark:border-stone-800">
      <div class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-stone-400 mb-2.5">
        氣體動力論五大核心假設
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-2.5">
        <div
          v-for="p in kmtPostulates"
          :key="p.num"
          class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/30 p-3"
        >
          <div class="text-xs font-bold text-teal-700 dark:text-teal-300">{{ p.num }}. {{ p.title }}</div>
          <p class="mt-1 text-xs text-slate-600 dark:text-stone-400 leading-relaxed">{{ p.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
