<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  INDICATORS,
  getIndicatorColorAtPH,
  isIndicatorSuitable,
  calcStrongAcidStrongBasePH,
  calcWeakAcidStrongBasePH,
  calcWeakBaseStrongAcidPH,
  calcDiproticAcidTitration
} from '~/utils/ch17Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('indicator')
const tabs = [
  { label: '指示劑選擇與終點模擬', value: 'indicator' },
  { label: '多元酸二段滴定曲線 (H₃PO₃)', value: 'polyprotic' }
]

// Tab 1: Indicator selector
type TitrationCase = 'strong-strong' | 'weak-acid' | 'weak-base'
const titrationCase = ref<TitrationCase>('weak-acid')
const indicatorId = ref('phenolphthalein')
const indVol = ref(50.0)

const currentIndicator = computed(
  () => INDICATORS.find((i) => i.id === indicatorId.value) ?? INDICATORS[2]
)

const steepRanges: Record<TitrationCase, { min: number; max: number; eqPH: number; label: string }> = {
  'strong-strong': { min: 3.5, max: 10.5, eqPH: 7.0, label: '強酸＋強鹼（突躍 pH 3.5–10.5）' },
  'weak-acid': { min: 7.0, max: 10.5, eqPH: 8.72, label: '弱酸 CH₃COOH＋強鹼（當量點 pH 8.72）' },
  'weak-base': { min: 3.5, max: 6.5, eqPH: 5.28, label: '弱鹼 NH₃＋強酸（當量點 pH 5.28）' }
}

const isSuitable = computed(() => {
  const r = steepRanges[titrationCase.value]
  return isIndicatorSuitable(currentIndicator.value, r.min, r.max)
})

function indCasePH(v: number): number {
  if (titrationCase.value === 'strong-strong') return calcStrongAcidStrongBasePH(50, 0.1, v, 0.1)
  if (titrationCase.value === 'weak-acid') return calcWeakAcidStrongBasePH(50, 0.1, 1.8e-5, v, 0.1)
  return calcWeakBaseStrongAcidPH(50, 0.1, 1.8e-5, v, 0.1)
}

const indCurrentPH = computed(() => indCasePH(indVol.value))
const beakerColor = computed(() => getIndicatorColorAtPH(currentIndicator.value, indCurrentPH.value))

const vToX = (v: number) => 44 + (v / 80) * 352
const phToY = (ph: number) => 205 - (Math.min(14, Math.max(0, ph)) / 14) * 185

const indCurvePath = computed(() => {
  const vols = [0, 5, 10, 20, 30, 40, 45, 48, 49, 49.5, 50, 50.5, 51, 52, 55, 60, 70, 80]
  return vols
    .map((v, i) => `${i === 0 ? 'M' : 'L'} ${vToX(v).toFixed(1)} ${phToY(indCasePH(v)).toFixed(1)}`)
    .join(' ')
})

// Tab 2: Diprotic acid H3PO3 (pKa1 = 1.3, pKa2 = 6.7)
const diproticVol = ref(75.0)
const ka1 = Math.pow(10, -1.3)
const ka2 = Math.pow(10, -6.7)

const diproticState = computed(() => calcDiproticAcidTitration(50, 0.1, ka1, ka2, diproticVol.value, 0.1))

const vToXDi = (v: number) => 44 + (v / 120) * 352
const diproticPath = computed(() => {
  const vols: number[] = []
  for (let v = 0; v <= 120; v += 3) vols.push(v)
  for (const v of [48, 49, 50, 51, 52, 98, 99, 100, 101, 102]) vols.push(v)
  const uniq = Array.from(new Set(vols)).sort((a, b) => a - b)
  return uniq
    .map((v, i) => {
      const p = calcDiproticAcidTitration(50, 0.1, ka1, ka2, v, 0.1).pH
      return `${i === 0 ? 'M' : 'L'} ${vToXDi(v).toFixed(1)} ${phToY(p).toFixed(1)}`
    })
    .join(' ')
})

function resetDefaults() {
  titrationCase.value = 'weak-acid'
  indicatorId.value = 'phenolphthalein'
  indVol.value = 50.0
  diproticVol.value = 75.0
}
</script>

<template>
  <section
    id="sec-indicator-polyprotic"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 酸鹼指示劑與多元酸滴定
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          如何挑對變色指示劑？以及二元酸的雙台階滴定曲線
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
        背景故事 · 變色那一瞬間就是當量點嗎？
      </div>
      實驗室常用<strong>酸鹼指示劑（Acid–Base Indicator）</strong>來抓出滴定<strong>終點（End Point）</strong>。只要指示劑的變色 pH 區間落在滴定曲線的「垂直突躍段」內，一滴滴定劑就能完成變色、精準逼近當量點；但如果挑錯指示劑（例如拿甲基紅去滴定醋酸），溶液會在遠未到當量點前就提前變色！此外，像亞磷酸（H₃PO₃）這類具有兩個可解離質子的<strong>多元酸（Polyprotic Acid）</strong>，則會分兩階段中和，走出迷人的「雙階梯」曲線。
    </div>

    <div class="mt-4">
      <UTabs
        :items="tabs"
        :model-value="activeTab"
        color="primary"
        @update:model-value="(v) => { activeTab = String(v); emit('complete') }"
      />
    </div>

    <!-- Tab 1: Indicators -->
    <div v-if="activeTab === 'indicator'" class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/40 p-4 space-y-4">
          <div class="space-y-2">
            <div class="text-xs font-semibold text-slate-700 dark:text-stone-300">1. 選擇滴定類型</div>
            <div class="flex flex-wrap gap-2">
              <UButton
                v-for="(info, key) in steepRanges"
                :key="key"
                size="xs"
                :color="titrationCase === key ? 'primary' : 'neutral'"
                :variant="titrationCase === key ? 'solid' : 'soft'"
                @click="titrationCase = key as TitrationCase; emit('complete')"
              >
                {{ key === 'strong-strong' ? '強酸＋強鹼' : key === 'weak-acid' ? '弱酸＋強鹼' : '弱鹼＋強酸' }}
              </UButton>
            </div>
          </div>

          <div class="space-y-2">
            <div class="text-xs font-semibold text-slate-700 dark:text-stone-300">2. 選擇酸鹼指示劑</div>
            <div class="flex flex-wrap gap-2">
              <UButton
                v-for="ind in INDICATORS"
                :key="ind.id"
                size="xs"
                :color="indicatorId === ind.id ? 'secondary' : 'neutral'"
                :variant="indicatorId === ind.id ? 'solid' : 'soft'"
                @click="indicatorId = ind.id; emit('complete')"
              >
                {{ ind.nameZh }} ({{ ind.pHLow }}–{{ ind.pHHigh }})
              </UButton>
            </div>
          </div>

          <div class="space-y-1.5">
            <div class="flex justify-between text-xs">
              <span class="font-medium text-slate-700 dark:text-stone-300">滴定劑加入體積</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ indVol.toFixed(1) }} mL（pH {{ indCurrentPH.toFixed(2) }}）</span>
            </div>
            <input
              v-model.number="indVol"
              type="range"
              min="0"
              max="80"
              step="1"
              class="chem-slider"
              @input="emit('complete')"
            >
          </div>
        </div>

        <UAlert
          :color="isSuitable ? 'success' : 'error'"
          variant="subtle"
          :icon="isSuitable ? 'i-lucide-check-circle-2' : 'i-lucide-x-circle'"
          :title="isSuitable ? `適合選擇！${currentIndicator.nameZh}可精準標示當量點` : `不適合！${currentIndicator.nameZh}會造成嚴重誤差`"
          :description="
            isSuitable
              ? `${currentIndicator.nameZh} 的變色區間（pH ${currentIndicator.pHLow}–${currentIndicator.pHHigh}）正好落在 ${steepRanges[titrationCase].label} 的陡峭突躍區內。`
              : `${currentIndicator.nameZh} 的變色區間（pH ${currentIndicator.pHLow}–${currentIndicator.pHHigh}）偏離當量點（pH ${steepRanges[titrationCase].eqPH.toFixed(2)}），${(currentIndicator.pHLow + currentIndicator.pHHigh) / 2 < steepRanges[titrationCase].eqPH ? '在到達當量點前就會提前變色！' : '必須超過當量點之後才會延後變色！'}`
          "
        />

        <!-- Live beaker color preview -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3 flex items-center gap-3">
          <div
            class="h-12 w-12 shrink-0 rounded-xl border-2 border-stone-300 dark:border-stone-700 transition-colors"
            :style="{ backgroundColor: beakerColor }"
          />
          <div class="text-xs text-slate-700 dark:text-stone-300">
            <div class="font-bold">{{ currentIndicator.nameZh }}（{{ currentIndicator.nameEn }}）即時呈色</div>
            <div class="text-slate-500 dark:text-stone-400">
              酸性（pH &lt; {{ currentIndicator.pHLow }}）：{{ currentIndicator.colorAcidZh }} → 鹼性（pH &gt; {{ currentIndicator.pHHigh }}）：{{ currentIndicator.colorBaseZh }}
            </div>
          </div>
        </div>
      </div>

      <div class="lg:col-span-7 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-300 mb-2">
            滴定曲線與指示劑變色色帶疊圖
          </div>
          <svg
            viewBox="0 0 420 235"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="酸鹼滴定曲線與指示劑變色區間疊圖"
          >
            <!-- Indicator color band -->
            <rect
              x="44"
              :y="phToY(currentIndicator.pHHigh)"
              width="352"
              :height="Math.max(4, phToY(currentIndicator.pHLow) - phToY(currentIndicator.pHHigh))"
              :fill="currentIndicator.colorMid"
              opacity="0.32"
            />
            <text
              x="390"
              :y="(phToY(currentIndicator.pHHigh) + phToY(currentIndicator.pHLow)) / 2 + 4"
              text-anchor="end"
              font-size="11"
              font-weight="700"
              fill="var(--chem-svg-text)"
            >
              {{ currentIndicator.nameZh }}變色區 ({{ currentIndicator.pHLow }}–{{ currentIndicator.pHHigh }})
            </text>

            <!-- Grid & Axes -->
            <line x1="44" y1="20" x2="44" y2="205" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line x1="44" y1="205" x2="396" y2="205" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line :x1="vToX(50)" y1="20" :x2="vToX(50)" y2="205" stroke="#e11d48" stroke-dasharray="4 3" />

            <g v-for="phTick in [0, 2, 4, 6, 8, 10, 12, 14]" :key="phTick">
              <text x="36" :y="phToY(phTick) + 4" text-anchor="end" font-size="11" fill="var(--chem-svg-muted)">{{ phTick }}</text>
            </g>
            <g v-for="vTick in [0, 20, 40, 50, 60, 80]" :key="vTick">
              <text :x="vToX(vTick)" y="222" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">{{ vTick }}</text>
            </g>

            <path :d="indCurvePath" fill="none" stroke="#0d9488" stroke-width="2.5" />
            <circle :cx="vToX(50)" :cy="phToY(steepRanges[titrationCase].eqPH)" r="5" fill="#e11d48" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
            <circle :cx="vToX(indVol)" :cy="phToY(indCurrentPH)" r="6.5" :fill="beakerColor" stroke="var(--chem-svg-axis)" stroke-width="2" />
          </svg>
        </div>
      </div>
    </div>

    <!-- Tab 2: Diprotic Acid H3PO3 -->
    <div v-else class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="text-xs font-bold text-slate-900 dark:text-stone-100">
            50.0 mL 0.10 M 亞磷酸（H₃PO₃）以 0.10 M NaOH 滴定
          </div>
          <div class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
            亞磷酸雖然有 3 個 H，但其中 1 個直接鍵結在磷原子上不可解離，因此是<strong>二元酸（Diprotic Acid）</strong>，具兩組解離常數：pK<sub>a1</sub> = 1.3、pK<sub>a2</sub> = 6.7。
          </div>

          <div class="space-y-1.5">
            <div class="flex justify-between text-xs">
              <span class="font-medium text-slate-700 dark:text-stone-300">加入 0.10 M NaOH 體積</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ diproticVol.toFixed(1) }} mL（pH {{ diproticState.pH.toFixed(2) }}）</span>
            </div>
            <input
              v-model.number="diproticVol"
              type="range"
              min="0"
              max="120"
              step="1"
              class="chem-slider"
              @input="emit('complete')"
            >
            <div class="flex flex-wrap gap-1.5 pt-1">
              <UButton size="xs" variant="soft" color="warning" @click="diproticVol = 25; emit('complete')">25 mL (pKa1)</UButton>
              <UButton size="xs" variant="soft" color="neutral" @click="diproticVol = 50; emit('complete')">50 mL (第一當量)</UButton>
              <UButton size="xs" variant="soft" color="primary" @click="diproticVol = 75; emit('complete')">75 mL (pKa2)</UButton>
              <UButton size="xs" variant="soft" color="neutral" @click="diproticVol = 100; emit('complete')">100 mL (第二當量)</UButton>
            </div>
          </div>
        </div>

        <!-- Species distribution bars -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 space-y-2.5">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200">目前 pH 下溶液中主要物種比例</div>
          <div class="space-y-2 text-xs">
            <div>
              <div class="flex justify-between font-mono mb-0.5">
                <span>H₃PO₃（未解離）</span>
                <span>{{ (diproticState.alpha0 * 100).toFixed(1) }}%</span>
              </div>
              <div class="h-2 rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden">
                <div class="h-full bg-rose-500 transition-all" :style="{ width: `${diproticState.alpha0 * 100}%` }" />
              </div>
            </div>
            <div>
              <div class="flex justify-between font-mono mb-0.5">
                <span>H₂PO₃⁻（一級去質子）</span>
                <span>{{ (diproticState.alpha1 * 100).toFixed(1) }}%</span>
              </div>
              <div class="h-2 rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden">
                <div class="h-full bg-amber-500 transition-all" :style="{ width: `${diproticState.alpha1 * 100}%` }" />
              </div>
            </div>
            <div>
              <div class="flex justify-between font-mono mb-0.5">
                <span>HPO₃²⁻（二級去質子）</span>
                <span>{{ (diproticState.alpha2 * 100).toFixed(1) }}%</span>
              </div>
              <div class="h-2 rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden">
                <div class="h-full bg-teal-600 transition-all" :style="{ width: `${diproticState.alpha2 * 100}%` }" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="lg:col-span-7 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-300 mb-2">
            二元酸滴定曲線：兩個當量點與兩處半當量點（pK<sub>a1</sub>, pK<sub>a2</sub>）
          </div>
          <svg
            viewBox="0 0 420 235"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="二元酸亞磷酸滴定曲線圖"
          >
            <line x1="44" y1="20" x2="44" y2="205" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line x1="44" y1="205" x2="396" y2="205" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line :x1="vToXDi(50)" y1="20" :x2="vToXDi(50)" y2="205" stroke="#e11d48" stroke-dasharray="4 3" />
            <line :x1="vToXDi(100)" y1="20" :x2="vToXDi(100)" y2="205" stroke="#e11d48" stroke-dasharray="4 3" />

            <g v-for="phTick in [0, 2, 4, 6, 8, 10, 12, 14]" :key="phTick">
              <text x="36" :y="phToY(phTick) + 4" text-anchor="end" font-size="11" fill="var(--chem-svg-muted)">{{ phTick }}</text>
            </g>
            <g v-for="vTick in [0, 25, 50, 75, 100, 120]" :key="vTick">
              <text :x="vToXDi(vTick)" y="222" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">{{ vTick }}</text>
            </g>

            <path :d="diproticPath" fill="none" stroke="#0d9488" stroke-width="2.6" />

            <!-- pKa1 & pKa2 markers -->
            <circle :cx="vToXDi(25)" :cy="phToY(1.3)" r="4.5" fill="#f59e0b" />
            <text :x="vToXDi(25)" :y="phToY(1.3) - 9" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">pKa1 ≈ 1.3</text>

            <circle :cx="vToXDi(75)" :cy="phToY(6.7)" r="4.5" fill="#f59e0b" />
            <text :x="vToXDi(75)" :y="phToY(6.7) - 9" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">pKa2 ≈ 6.7</text>

            <!-- Active point -->
            <circle
              :cx="vToXDi(diproticVol)"
              :cy="phToY(diproticState.pH)"
              r="6.5"
              fill="#0f766e"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="2"
            />
          </svg>
        </div>
      </div>
    </div>
  </section>
</template>
