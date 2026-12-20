<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  HABER_PRESSURES_MPA,
  HABER_TEMPS_C,
  HABER_YIELD_MATRIX,
  HABER_KP_TABLE,
  interpolateHaberYield,
  noFormationKp,
  formatKParts
} from '~/utils/ch15Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeTab = ref<string>('haber')
const tabItems = [
  { label: '哈伯–波希製氨最佳化', value: 'haber', icon: 'i-lucide-factory' },
  { label: '汽車廢氣 NO 排放控制', value: 'no', icon: 'i-lucide-car' }
]

// ── Tab 1: Haber Process ──
const haberTempC = ref<number>(450)
const haberPressMPa = ref<number>(30.4)
const yieldPct = computed(() => interpolateHaberYield(haberTempC.value, haberPressMPa.value))

const yieldCellColor = (val: number) => {
  if (val >= 50) return 'bg-emerald-600 text-white'
  if (val >= 35) return 'bg-emerald-500/80 text-white'
  if (val >= 25) return 'bg-teal-500/70 text-white'
  if (val >= 15) return 'bg-amber-400/70 text-slate-900'
  return 'bg-rose-400/70 text-slate-900'
}

// ── Tab 2: NO Formation vs Temperature ──
const noTempK = ref<number>(1200)
const noKp = computed(() => noFormationKp(noTempK.value))
const noKpParts = computed(() => formatKParts(noKp.value))

const W = 400
const H = 220
const pad = { left: 54, right: 18, top: 20, bottom: 32 }
const pW = W - pad.left - pad.right
const pH = H - pad.top - pad.bottom

const nsx = (t: number) => pad.left + (t / 2500) * pW
const nsy = (logK: number) => pad.top + (1 - (logK - -16) / (0 - -16)) * pH

const noCurvePath = computed(() => {
  const pts: string[] = []
  for (let t = 300; t <= 2500; t += 40) {
    const lk = Math.max(-16, Math.min(0, Math.log10(noFormationKp(t))))
    pts.push(`${t === 300 ? 'M' : 'L'} ${nsx(t).toFixed(1)} ${nsy(lk).toFixed(1)}`)
  }
  return pts.join(' ')
})

const currentNoLog = computed(() => Math.max(-16, Math.min(0, Math.log10(noKp.value))))

function resetDefaults() {
  haberTempC.value = 450
  haberPressMPa.value = 30.4
  noTempK.value = 1200
}
</script>

<template>
  <section
    id="sec-industrial-eq"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="success" variant="subtle" size="xs">真實應用 · 平衡與速率的權衡</UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-1">
          工程兩難：哈伯法製氨與汽車廢氣 NO 控制
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
        背景故事 · 理論說低溫好，工廠為什麼還是開到 500 °C？
      </div>
      化學工程師每天都在解「<strong>能產多少（平衡熱力學）</strong>」與「<strong>多快達成（動力學速率）</strong>」的拔河題！合成氨是放熱反應，低溫理論產率高，但速率慢到無利可圖；相反地，汽車汽缸內 2400 K 的高溫會產生有毒一氧化氮（NO），冷卻到 1200 K 排氣時理論上應分解回氮氣與氧氣，卻因為速率太慢而被「動力學鎖住」——這兩大難題的關鍵解方都是<strong>高效催化劑</strong>。
    </div>

    <div class="mt-4">
      <UTabs v-model="activeTab" :items="tabItems" color="primary" @update:model-value="emit('complete')" />
    </div>

    <!-- Tab 1: Haber-Bosch Process -->
    <div v-if="activeTab === 'haber'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-4">
          <div class="font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-stone-100">
            N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)（放熱）
          </div>
          <div>
            <div class="flex justify-between text-xs mb-1">
              <span class="font-medium text-rose-700 dark:text-rose-400">操作溫度 T</span>
              <span class="font-mono font-bold">{{ haberTempC }} °C</span>
            </div>
            <USlider v-model="haberTempC" :min="400" :max="550" :step="5" color="error" @update:model-value="emit('complete')" />
          </div>
          <div>
            <div class="flex justify-between text-xs mb-1">
              <span class="font-medium text-teal-700 dark:text-teal-400">操作總壓 P</span>
              <span class="font-mono font-bold">{{ haberPressMPa.toFixed(1) }} MPa</span>
            </div>
            <USlider v-model="haberPressMPa" :min="20.3" :max="50.6" :step="0.5" color="primary" @update:model-value="emit('complete')" />
          </div>

          <div class="rounded-lg bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-700 p-3 text-center">
            <div class="text-xs text-emerald-800 dark:text-emerald-300">單次通過平衡 NH₃ 莫耳百分率（H₂:N₂ = 3:1）</div>
            <div class="font-mono text-3xl font-bold text-emerald-700 dark:text-emerald-200">{{ yieldPct.toFixed(1) }}%</div>
          </div>

          <div class="w-full overflow-x-auto">
            <table class="w-full text-xs text-center border-collapse">
              <thead>
                <tr class="border-b border-stone-300 dark:border-stone-700 text-slate-500 dark:text-stone-400">
                  <th class="py-1 px-1">溫度</th>
                  <th class="py-1 px-1">K<sub>p</sub> (1 bar 標準)</th>
                </tr>
              </thead>
              <tbody class="font-mono">
                <tr v-for="row in HABER_KP_TABLE" :key="row.tempC" class="border-b border-stone-200 dark:border-stone-800 last:border-b-0">
                  <td class="py-1 px-1">{{ row.tempC }} °C</td>
                  <td class="py-1 px-1">{{ row.kpBar.toExponential(2) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="lg:col-span-7 space-y-4 min-w-0">
        <!-- Yield Heatmap Table -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4 space-y-2">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-100">
            NH₃ 平衡產率熱力表（低溫＋高壓最高，但須兼顧反應速率與鋼爐成本）
          </div>
          <div class="w-full overflow-x-auto">
            <table class="w-full text-xs text-center border-separate border-spacing-1">
              <thead>
                <tr class="text-slate-600 dark:text-stone-400">
                  <th class="p-1.5">T \ P</th>
                  <th v-for="p in HABER_PRESSURES_MPA" :key="p" class="p-1.5 font-mono">{{ p }} MPa</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(t, ti) in HABER_TEMPS_C" :key="t">
                  <td class="p-1.5 font-mono font-bold text-slate-700 dark:text-stone-300">{{ t }} °C</td>
                  <td
                    v-for="(p, pi) in HABER_PRESSURES_MPA"
                    :key="p"
                    class="rounded-md p-2 font-mono font-bold cursor-pointer transition-transform hover:scale-105"
                    :class="yieldCellColor(HABER_YIELD_MATRIX[ti]![pi]!)"
                    @click="haberTempC = t; haberPressMPa = p; emit('complete')"
                  >
                    {{ HABER_YIELD_MATRIX[ti]![pi]!.toFixed(1) }}%
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Industrial Recycle Loop Diagram -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-100 mb-2">
            工業製程的秘密武器：持續移除產物 NH₃ 推動平衡向右！
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs text-center">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="font-bold text-teal-700 dark:text-teal-300">① 進料加壓</div>
              <div class="text-slate-600 dark:text-stone-400 mt-0.5">N₂ + 3 H₂<br>20–60 MPa</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-amber-300 dark:border-amber-700 p-2.5">
              <div class="font-bold text-amber-700 dark:text-amber-300">② 催化反應器</div>
              <div class="text-slate-600 dark:text-stone-400 mt-0.5">鐵氧化物觸媒<br>400–500 °C</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-emerald-300 dark:border-emerald-700 p-2.5">
              <div class="font-bold text-emerald-700 dark:text-emerald-300">③ 冷卻液化分離</div>
              <div class="text-slate-600 dark:text-stone-400 mt-0.5">NH₃ 沸點高 (−33 °C)<br>優先液化排出</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-sky-300 dark:border-sky-700 p-2.5">
              <div class="font-bold text-sky-700 dark:text-sky-300">④ 未反應氣循環</div>
              <div class="text-slate-600 dark:text-stone-400 mt-0.5">N₂、H₂ 回流<br>總轉化率逼近 100%</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Tab 2: Automotive NO Emissions -->
    <div v-else class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-4">
          <div class="font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-stone-100">
            ½ N₂(g) + ½ O₂(g) ⇌ NO(g)（ΔH° = +90.4 kJ）
          </div>
          <div>
            <div class="flex justify-between text-xs mb-1">
              <span class="font-medium text-rose-700 dark:text-rose-400">氣體溫度 T</span>
              <span class="font-mono font-bold">{{ noTempK }} K</span>
            </div>
            <USlider v-model="noTempK" :min="300" :max="2400" :step="50" color="error" @update:model-value="emit('complete')" />
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton size="xs" variant="soft" color="neutral" @click="noTempK = 300; emit('complete')">常溫空氣 (300 K)</UButton>
            <UButton size="xs" variant="soft" color="warning" @click="noTempK = 1200; emit('complete')">排氣管 (1200 K)</UButton>
            <UButton size="xs" variant="soft" color="error" @click="noTempK = 2400; emit('complete')">汽缸燃燒 (2400 K)</UButton>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 text-center">
            <div class="text-xs text-slate-500 dark:text-stone-400">該溫度下的平衡常數 K<sub>p</sub></div>
            <div class="font-mono text-xl font-bold text-rose-700 dark:text-rose-300">
              {{ noKpParts.mantissa }}<template v-if="noKpParts.exp !== null"> × 10<sup>{{ noKpParts.exp }}</sup></template>
            </div>
          </div>
          <p class="text-xs leading-relaxed text-slate-600 dark:text-stone-400">
            在汽缸燃燒（2400 K）時 K<sub>p</sub> 高達約 0.05（比常溫大 10¹³ 倍！），導致大量 NO 生成；氣體排出冷卻到 1200 K 時，平衡雖想退回 N₂ 與 O₂，但無觸媒時速率太慢，必須裝設<strong>觸媒轉化器</strong>加速降解。
          </p>
        </div>
      </div>

      <div class="lg:col-span-7 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-100 mb-2">
            NO 生成平衡常數 K<sub>p</sub> 隨溫度指數攀升（對數縱軸）
          </div>
          <svg :viewBox="`0 0 ${W} ${H}`" class="w-full h-auto max-w-full select-none">
            <line :x1="pad.left" :y1="pad.top" :x2="pad.left" :y2="H - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line :x1="pad.left" :y1="H - pad.bottom" :x2="W - pad.right" :y2="H - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <!-- Horizontal grid ticks -->
            <g v-for="exp in [-15, -10, -5, 0]" :key="exp">
              <line :x1="pad.left" :y1="nsy(exp)" :x2="W - pad.right" :y2="nsy(exp)" stroke="var(--chem-svg-grid-slate)" stroke-dasharray="3 3" />
              <text :x="pad.left - 6" :y="nsy(exp) + 4" text-anchor="end" fill="var(--chem-svg-muted)" font-size="10" font-family="monospace">
                {{ exp === 0 ? '1' : `10^${exp}` }}
              </text>
            </g>
            <!-- Curve -->
            <path :d="noCurvePath" fill="none" stroke="#e11d48" stroke-width="2.6" />
            <!-- Exhaust & Cylinder reference dots -->
            <circle :cx="nsx(1200)" :cy="nsy(Math.log10(noFormationKp(1200)))" r="4.5" fill="#f59e0b" />
            <text :x="nsx(1200)" :y="nsy(Math.log10(noFormationKp(1200))) - 10" text-anchor="middle" fill="var(--chem-svg-amber-text)" font-size="11">排氣管</text>
            <circle :cx="nsx(2400)" :cy="nsy(Math.log10(noFormationKp(2400)))" r="4.5" fill="#dc2626" />
            <text :x="nsx(2400) - 8" :y="nsy(Math.log10(noFormationKp(2400))) + 18" text-anchor="end" fill="var(--chem-svg-rose-text)" font-size="11">汽缸</text>
            <!-- Interactive marker -->
            <circle
              :cx="nsx(noTempK)"
              :cy="nsy(currentNoLog)"
              r="7"
              fill="#0d9488"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="2"
            />
            <text :x="pad.left + pW / 2" :y="H - 8" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11">溫度 (K)</text>
          </svg>
        </div>
      </div>
    </div>
  </section>
</template>
