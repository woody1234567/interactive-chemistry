<script setup lang="ts">
import {
  EARTH_ENERGY_BUDGET,
  FUEL_SPECS,
  calcCombustionCO2FromLiters,
  calcCombustionCO2FromMassKg,
  getMaunaLoaCO2Curve
} from '~/utils/ch18Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const co2PpmScenario = ref(400)
const selectedFuel = ref<'gasoline' | 'propane' | 'butane'>('gasoline')
const inputMode = ref<'volume' | 'mass'>('volume')
const fuelAmount = ref(5.0)

const currentFuelSpec = computed(() => FUEL_SPECS.find(f => f.id === selectedFuel.value)!)
const emittedCO2Kg = computed(() =>
  inputMode.value === 'volume'
    ? calcCombustionCO2FromLiters(selectedFuel.value, fuelAmount.value)
    : calcCombustionCO2FromMassKg(selectedFuel.value, fuelAmount.value)
)

// Adjust simulated back-radiation smoothly from 400 ppm baseline
const extraForcing = computed(() => 18 * Math.log2(co2PpmScenario.value / 400))
const simulatedBackRadiation = computed(() => EARTH_ENERGY_BUDGET.backRadiation + extraForcing.value)
const tempShiftC = computed(() => 2.0 * Math.log2(co2PpmScenario.value / 280))

function notify() {
  emit('complete')
}

function resetAll() {
  co2PpmScenario.value = 400
  selectedFuel.value = 'gasoline'
  inputMode.value = 'volume'
  fuelAmount.value = 5.0
}

// Mauna Loa CO2 SVG path
const co2Series = getMaunaLoaCO2Curve(112)
const mlX = (year: number) => 42 + ((year - 1960) / 55) * 350
const mlY = (ppm: number) => 155 - ((ppm - 310) / 100) * 125
const co2Path = computed(() =>
  co2Series.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${mlX(pt.year).toFixed(1)} ${mlY(pt.ppm).toFixed(1)}`).join(' ')
)
</script>

<template>
  <section
    id="sec-greenhouse-climate"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          互動實驗 5 · 溫室效應與氣候變遷
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          地球能量平衡、CO₂ 趨勢與燃料碳足跡
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        label="重設預設值"
        @click="resetAll"
      />
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 地球接收 168 W/m² 卻輻射 390 W/m²，為什麼沒有結成冰球？
      </div>
      因為大氣中的水氣（H₂O）與二氧化碳（CO₂）會吸收地表放出的紅外線熱輻射，再將其中高達 <strong>324 W/m²</strong> 的能量反射回地表（就像溫室玻璃一樣留住溫暖），這正是自然界的<strong>溫室效應（Greenhouse Effect）</strong>。乾燥沙漠之所以日夜溫差極大，就是因為夜晚缺乏水氣幫地表保溫。如今化石燃料大量排放 CO₂、CH₄ 與 HFCs，則讓這條「棉被」越來越厚。
    </div>

    <!-- Energy balance + CO2 slider -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
        <div class="text-xs font-semibold text-slate-700 dark:text-stone-300 mb-2">
          地球熱輻射平衡通量示意（單位：W/m²）
        </div>
        <svg viewBox="0 0 420 220" class="w-full h-auto max-w-full select-none" aria-label="地球熱輻射能量平衡圖">
          <!-- Sky / Atmosphere / Surface layers -->
          <rect x="0" y="0" width="420" height="75" fill="var(--chem-svg-area-indigo)" opacity="0.25" />
          <rect x="0" y="75" width="420" height="90" fill="var(--chem-svg-area-teal)" opacity="0.3" />
          <rect x="0" y="165" width="420" height="55" fill="var(--chem-svg-area-emerald)" opacity="0.45" />
          <line x1="0" y1="165" x2="420" y2="165" stroke="var(--chem-svg-axis)" stroke-width="1.5" />

          <!-- Incoming solar -->
          <line x1="85" y1="12" x2="85" y2="160" stroke="#f59e0b" stroke-width="4" />
          <polygon points="85,165 78,153 92,153" fill="#f59e0b" />
          <text x="85" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="var(--chem-svg-amber-text)" dx="44">太陽入射 342</text>
          <text x="85" y="182" text-anchor="middle" font-size="10" font-weight="600" fill="var(--chem-svg-text)">地表吸收 168</text>

          <!-- Reflected solar -->
          <line x1="40" y1="160" x2="40" y2="20" stroke="#0ea5e9" stroke-width="2.5" stroke-dasharray="4 2" />
          <polygon points="40,12 34,24 46,24" fill="#0ea5e9" />
          <text x="42" y="102" font-size="10" fill="var(--chem-svg-sky-text)" font-weight="600">反射 107</text>

          <!-- Surface IR upward -->
          <line x1="215" y1="162" x2="215" y2="85" stroke="#e11d48" stroke-width="4" />
          <polygon points="215,78 208,90 222,90" fill="#e11d48" />
          <text x="215" y="182" text-anchor="middle" font-size="10" font-weight="600" fill="var(--chem-svg-rose-text)">地表紅外線 390</text>
          <text x="215" y="198" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">對流 24 + 蒸散 78</text>

          <!-- Back radiation (dynamic) -->
          <line x1="305" y1="88" x2="305" y2="158" stroke="#be123c" :stroke-width="3 + Math.max(0, extraForcing / 10)" />
          <polygon points="305,165 298,153 312,153" fill="#be123c" />
          <text x="305" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--chem-svg-rose-text)">逆輻射</text>
          <text x="305" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-rose-text)">{{ simulatedBackRadiation.toFixed(0) }} W/m²</text>

          <!-- Outgoing IR to space -->
          <line x1="355" y1="82" x2="355" y2="20" stroke="#6366f1" stroke-width="3" />
          <polygon points="355,12 348,24 362,24" fill="#6366f1" />
          <text x="355" y="55" text-anchor="middle" font-size="10" font-weight="600" fill="var(--chem-svg-indigo-text)">逸散 235</text>

          <!-- Labels -->
          <text x="16" y="18" font-size="10" fill="var(--chem-svg-muted)">太空</text>
          <text x="16" y="155" font-size="10" fill="var(--chem-svg-muted)">大氣層 (H₂O, CO₂, CH₄)</text>
          <text x="355" y="198" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">地表</text>
        </svg>
      </div>

      <div class="lg:col-span-5 min-w-0 space-y-3">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-bold text-slate-800 dark:text-stone-200">
            <span>模擬大氣 CO₂ 濃度</span>
            <span class="font-mono text-amber-700 dark:text-amber-400">{{ co2PpmScenario }} ppm</span>
          </div>
          <USlider v-model="co2PpmScenario" :min="280" :max="800" :step="10" color="secondary" @update:model-value="notify" />
          <div class="flex flex-wrap gap-2">
            <UButton size="xs" variant="soft" color="neutral" label="工業革命前 (280)" @click="co2PpmScenario = 280; notify()" />
            <UButton size="xs" variant="soft" color="primary" label="基準 (400)" @click="co2PpmScenario = 400; notify()" />
            <UButton size="xs" variant="soft" color="error" label="倍增情境 (800)" @click="co2PpmScenario = 800; notify()" />
          </div>
          <div class="grid grid-cols-2 gap-2 text-xs">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-2.5">
              <div class="text-slate-500 dark:text-stone-400">預估逆輻射</div>
              <div class="font-bold font-mono text-sm text-rose-700 dark:text-rose-400 mt-0.5">{{ simulatedBackRadiation.toFixed(1) }} W/m²</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-2.5">
              <div class="text-slate-500 dark:text-stone-400">相對工業前增溫</div>
              <div class="font-bold font-mono text-sm text-amber-700 dark:text-amber-400 mt-0.5">+{{ tempShiftC.toFixed(1) }} °C</div>
            </div>
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-3 bg-white dark:bg-stone-900 text-xs space-y-1.5">
          <div class="font-bold text-slate-800 dark:text-stone-200">全球暖化潛勢（GWP）比較</div>
          <div class="flex justify-between"><span>CO₂（基準，壽命長）</span><span class="font-mono font-semibold">1×</span></div>
          <div class="flex justify-between"><span>CH₄（甲烷，半衰期 ~10 年，反芻/濕地/漏氣）</span><span class="font-mono font-semibold text-amber-700 dark:text-amber-400">~21× / 分子</span></div>
          <div class="flex justify-between"><span>HCF₃（HFC 副產物，年增 ~10%）</span><span class="font-mono font-semibold text-rose-700 dark:text-rose-400">&gt;14,000× / g</span></div>
        </div>
      </div>
    </div>

    <!-- Mauna Loa curve + Fuel CO2 Calculator -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div class="min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
        <div class="text-xs font-semibold text-slate-700 dark:text-stone-300 mb-1">
          大氣 CO₂ 長期上升趨勢（鋸齒為北半球季節性光合作用變化）
        </div>
        <svg viewBox="0 0 410 178" class="w-full h-auto max-w-full select-none" aria-label="大氣二氧化碳長期上升趨勢圖">
          <line x1="42" y1="25" x2="42" y2="155" stroke="var(--chem-svg-axis)" stroke-width="1.4" />
          <line x1="42" y1="155" x2="392" y2="155" stroke="var(--chem-svg-axis)" stroke-width="1.4" />
          <g v-for="ppm in [320, 340, 360, 380, 400]" :key="ppm">
            <line x1="42" :y1="mlY(ppm)" x2="392" :y2="mlY(ppm)" stroke="var(--chem-svg-grid)" stroke-width="1" />
            <text x="38" :y="mlY(ppm) + 3" text-anchor="end" font-size="10" fill="var(--chem-svg-muted)">{{ ppm }}</text>
          </g>
          <g v-for="y in [1960, 1970, 1980, 1990, 2000, 2010]" :key="y">
            <text :x="mlX(y)" y="169" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">{{ y }}</text>
          </g>
          <path :d="co2Path" fill="none" stroke="#e11d48" stroke-width="2" />
        </svg>
      </div>

      <div class="min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
        <div class="text-sm font-bold text-slate-900 dark:text-stone-100">燃料燃燒 CO₂ 排放計算機</div>
        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="f in FUEL_SPECS"
            :key="f.id"
            size="xs"
            :variant="selectedFuel === f.id ? 'solid' : 'soft'"
            color="primary"
            :label="`${f.formula} ${f.nameZh.split('（')[0]}`"
            @click="selectedFuel = f.id; notify()"
          />
        </div>
        <div class="text-xs font-mono text-slate-700 dark:text-stone-300 bg-white dark:bg-stone-900 rounded-lg border border-stone-200 dark:border-stone-800 p-2">
          {{ currentFuelSpec.equation }}
        </div>
        <div class="flex flex-wrap gap-2">
          <UButton size="xs" :variant="inputMode === 'volume' ? 'solid' : 'outline'" color="neutral" label="依體積 (L)" @click="inputMode = 'volume'; notify()" />
          <UButton size="xs" :variant="inputMode === 'mass' ? 'solid' : 'outline'" color="neutral" label="依質量 (kg)" @click="inputMode = 'mass'; notify()" />
        </div>
        <div class="space-y-1.5">
          <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-stone-300">
            <span>燃料用量（{{ inputMode === 'volume' ? `L，密度 ${currentFuelSpec.densityGPerMl} g/mL` : 'kg' }}）</span>
            <span class="font-mono">{{ fuelAmount.toFixed(1) }} {{ inputMode === 'volume' ? 'L' : 'kg' }}</span>
          </div>
          <USlider v-model="fuelAmount" :min="1" :max="50" :step="0.5" color="secondary" @update:model-value="notify" />
        </div>
        <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-3 flex items-center justify-between">
          <span class="text-xs text-slate-600 dark:text-stone-400">完全燃燒排放 CO₂</span>
          <span class="text-base font-bold font-mono text-rose-700 dark:text-rose-400">{{ emittedCO2Kg.toFixed(1) }} kg</span>
        </div>
      </div>
    </div>
  </section>
</template>
