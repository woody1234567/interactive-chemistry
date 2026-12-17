<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  SPECIFIC_HEAT_SUBSTANCES,
  calcBombCalibration,
  calcBombCalorimetry,
  calcCoffeeCupCalorimetry,
  calcMolarHeatCapacity,
  calcTempChangeFromHeat
} from '~/utils/ch05Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('specific-heat')
const tabs = [
  { label: '比熱與熱容量', value: 'specific-heat', icon: 'i-lucide-flame' },
  { label: '咖啡杯定壓熱量計', value: 'coffee-cup', icon: 'i-lucide-coffee' },
  { label: '彈卡計定容熱量計', value: 'bomb', icon: 'i-lucide-shield' }
]

// Tab 1: Specific heat comparison
const addedHeatKJ = ref(5.0)
const sampleMassG = ref(100)

const specificHeatComparisons = computed(() =>
  SPECIFIC_HEAT_SUBSTANCES.map((s) => {
    const deltaT = calcTempChangeFromHeat(addedHeatKJ.value * 1000, s.specificHeat, sampleMassG.value)
    const molarC = calcMolarHeatCapacity(s.specificHeat, s.molarMass)
    return { ...s, deltaT, molarC }
  })
)

// Tab 2: Coffee-cup calorimeter
interface CoffeePreset {
  id: string
  label: string
  equation: string
  solutionMassG: number
  initialTempC: number
  finalTempC: number
  reactantMoles: number
  reactantName: string
}

const COFFEE_PRESETS: CoffeePreset[] = [
  {
    id: 'hcl-naoh',
    label: '強酸強鹼中和（HCl + NaOH）',
    equation: 'HCl(aq) + NaOH(aq) → H₂O(l) + NaCl(aq)',
    solutionMassG: 100,
    initialTempC: 21.0,
    finalTempC: 27.5,
    reactantMoles: 0.05,
    reactantName: 'HCl'
  },
  {
    id: 'agno3-hcl',
    label: '沉澱反應（AgNO₃ + HCl）',
    equation: 'AgNO₃(aq) + HCl(aq) → AgCl(s) + HNO₃(aq)',
    solutionMassG: 100,
    initialTempC: 22.3,
    finalTempC: 23.11,
    reactantMoles: 0.005,
    reactantName: 'AgNO₃'
  },
  {
    id: 'nh4no3',
    label: '冰敷袋溶解（NH₄NO₃ 吸熱）',
    equation: 'NH₄NO₃(s) → NH₄⁺(aq) + NO₃⁻(aq)',
    solutionMassG: 128.5,
    initialTempC: 24.0,
    finalTempC: 18.9,
    reactantMoles: 0.1062,
    reactantName: 'NH₄NO₃'
  }
]

const coffeePresetId = ref('hcl-naoh')
const coffeeMassG = ref(100)
const coffeeT1 = ref(21.0)
const coffeeT2 = ref(27.5)
const coffeeMoles = ref(0.05)

const activeCoffeePreset = computed(
  () => COFFEE_PRESETS.find((p) => p.id === coffeePresetId.value) ?? COFFEE_PRESETS[0]!
)

function applyCoffeePreset(p: CoffeePreset) {
  coffeePresetId.value = p.id
  coffeeMassG.value = p.solutionMassG
  coffeeT1.value = p.initialTempC
  coffeeT2.value = p.finalTempC
  coffeeMoles.value = p.reactantMoles
  emit('complete')
}

const coffeeResult = computed(() =>
  calcCoffeeCupCalorimetry({
    solutionMassG: coffeeMassG.value,
    initialTempC: coffeeT1.value,
    finalTempC: coffeeT2.value,
    reactantMoles: coffeeMoles.value
  })
)

const thermometerMercuryY = computed(() => {
  const clampedT = Math.min(Math.max(coffeeT2.value, 10), 45)
  const ratio = (clampedT - 10) / 35
  return 125 - ratio * 85
})

// Tab 3: Bomb calorimeter
const bombCCal = ref(7.794)
const bombMassG = ref(4.0)
const bombMolarMass = ref(46.1)
const bombT1 = ref(25.0)
const bombT2 = ref(39.5)
const bombFuelName = ref('甲肼（CH₆N₂，火箭燃料）')

const bombResult = computed(() =>
  calcBombCalorimetry({
    cCalKJPerC: bombCCal.value,
    initialTempC: bombT1.value,
    finalTempC: bombT2.value,
    sampleMassG: bombMassG.value,
    molarMassGPerMol: bombMolarMass.value
  })
)

const benzoicCalibCCal = computed(() => calcBombCalibration(1.0, 4.857))

function applyBombPreset(name: string, cCal: number, m: number, mm: number, t1: number, t2: number) {
  bombFuelName.value = name
  bombCCal.value = cCal
  bombMassG.value = m
  bombMolarMass.value = mm
  bombT1.value = t1
  bombT2.value = t2
  emit('complete')
}

function resetDefaults() {
  addedHeatKJ.value = 5.0
  sampleMassG.value = 100
  applyCoffeePreset(COFFEE_PRESETS[0]!)
  applyBombPreset('甲肼（CH₆N₂，火箭燃料）', 7.794, 4.0, 46.1, 25.0, 39.5)
}
</script>

<template>
  <section
    id="sec-calorimetry"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <span class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗室 · 量熱法與比熱
        </span>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          熱量計與比熱實驗室（Calorimetry）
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

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/60 dark:bg-teal-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 怎麼「量出」看不見的熱量？
      </div>
      我們無法直接用尺量出焦耳數，但可以透過「溫度變化 ΔT」反推熱流——這就是<strong>量熱法（Calorimetry）</strong>。因為水的比熱高達 4.18 J/(g·K)，海洋能穩定地球氣候，而人體運動流汗蒸發（H₂O(l) → H₂O(g)，ΔH = +44.0 kJ/mol）也能帶走大量體熱。實驗室裡常用「咖啡杯熱量計」測溶液反應的 ΔH，用「彈卡計」測燃燒反應的 ΔE。
    </div>

    <div class="mt-4">
      <UTabs
        v-model="activeTab"
        :items="tabs"
        color="primary"
        @update:model-value="emit('complete')"
      />
    </div>

    <!-- Tab 1: Specific Heat -->
    <div v-if="activeTab === 'specific-heat'" class="mt-4 space-y-4">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4">
        <div>
          <div class="flex items-center justify-between text-xs sm:text-sm font-medium text-slate-700 dark:text-stone-200 mb-1">
            <span>輸入相同熱量 q</span>
            <span class="font-mono font-bold text-amber-700 dark:text-amber-300">{{ addedHeatKJ.toFixed(1) }} kJ</span>
          </div>
          <input
            v-model.number="addedHeatKJ"
            type="range"
            min="1"
            max="20"
            step="0.5"
            class="chem-slider-amber"
            @input="emit('complete')"
          >
        </div>
        <div>
          <div class="flex items-center justify-between text-xs sm:text-sm font-medium text-slate-700 dark:text-stone-200 mb-1">
            <span>樣品等質量 m</span>
            <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ sampleMassG }} g</span>
          </div>
          <input
            v-model.number="sampleMassG"
            type="range"
            min="25"
            max="250"
            step="5"
            class="chem-slider"
            @input="emit('complete')"
          >
        </div>
      </div>

      <div class="w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
        <table class="w-full text-left text-xs sm:text-sm">
          <thead class="bg-stone-50 dark:bg-stone-800/70 text-slate-600 dark:text-stone-300">
            <tr>
              <th class="px-3 py-2.5 font-semibold">物質</th>
              <th class="px-3 py-2.5 font-semibold">比熱 c (J/g·K)</th>
              <th class="px-3 py-2.5 font-semibold">莫耳熱容量 C<sub>m</sub> (J/mol·K)</th>
              <th class="px-3 py-2.5 font-semibold">升溫 ΔT (°C)</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-stone-200 dark:divide-stone-800">
            <tr v-for="item in specificHeatComparisons" :key="item.id" class="bg-white dark:bg-stone-900">
              <td class="px-3 py-2 font-medium text-slate-900 dark:text-stone-100 whitespace-nowrap">
                {{ item.nameZh }} <span class="font-mono text-xs text-slate-500">{{ item.formula }}</span>
              </td>
              <td class="px-3 py-2 font-mono">{{ item.specificHeat.toFixed(2) }}</td>
              <td class="px-3 py-2 font-mono">{{ item.molarC.toFixed(1) }}</td>
              <td class="px-3 py-2">
                <div class="flex items-center gap-2">
                  <span class="font-mono font-bold text-teal-700 dark:text-teal-300 w-16">+{{ item.deltaT.toFixed(1) }}°C</span>
                  <div class="h-2 flex-1 min-w-[60px] rounded-full bg-stone-100 dark:bg-stone-800 overflow-hidden">
                    <div
                      class="h-full rounded-full bg-amber-500 transition-all"
                      :style="{ width: `${Math.min(100, (item.deltaT / 200) * 100)}%` }"
                    />
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Tab 2: Coffee-cup Calorimeter -->
    <div v-else-if="activeTab === 'coffee-cup'" class="mt-4 space-y-4">
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="p in COFFEE_PRESETS"
          :key="p.id"
          size="xs"
          :variant="coffeePresetId === p.id ? 'solid' : 'soft'"
          :color="coffeePresetId === p.id ? 'primary' : 'neutral'"
          @click="applyCoffeePreset(p)"
        >
          {{ p.label }}
        </UButton>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
        <div class="lg:col-span-7 min-w-0 space-y-4">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3">
            <div class="font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-stone-100">
              {{ activeCoffeePreset.equation }}
            </div>
            <div>
              <div class="flex justify-between text-xs sm:text-sm mb-1">
                <span>混合後末溫 T<sub>final</sub>（初溫 {{ coffeeT1.toFixed(1) }} °C）</span>
                <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ coffeeT2.toFixed(2) }} °C</span>
              </div>
              <input
                v-model.number="coffeeT2"
                type="range"
                min="12"
                max="42"
                step="0.05"
                class="chem-slider"
                @input="emit('complete')"
              >
            </div>
            <div>
              <div class="flex justify-between text-xs sm:text-sm mb-1">
                <span>溶液總質量 m<sub>soln</sub></span>
                <span class="font-mono font-bold">{{ coffeeMassG.toFixed(1) }} g</span>
              </div>
              <input
                v-model.number="coffeeMassG"
                type="range"
                min="50"
                max="250"
                step="1"
                class="chem-slider-amber"
                @input="emit('complete')"
              >
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-3">
              <div class="text-xs text-slate-500 dark:text-stone-400">反應熱 q<sub>rxn</sub> = −c·m·ΔT</div>
              <div
                class="mt-1 font-mono text-base font-bold"
                :class="coffeeResult.isExothermic ? 'text-rose-700 dark:text-rose-400' : 'text-teal-700 dark:text-teal-300'"
              >
                {{ coffeeResult.qRxnkJ > 0 ? `+${coffeeResult.qRxnkJ.toFixed(2)}` : coffeeResult.qRxnkJ.toFixed(2) }} kJ
              </div>
              <div class="text-xs text-slate-500 dark:text-stone-400">ΔT = {{ coffeeResult.deltaTC > 0 ? `+${coffeeResult.deltaTC.toFixed(2)}` : coffeeResult.deltaTC.toFixed(2) }} °C</div>
            </div>
            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-3">
              <div class="text-xs text-slate-500 dark:text-stone-400">莫耳反應焓 ΔH（每 mol {{ activeCoffeePreset.reactantName }}）</div>
              <div
                class="mt-1 font-mono text-base font-bold"
                :class="coffeeResult.isExothermic ? 'text-rose-700 dark:text-rose-400' : 'text-teal-700 dark:text-teal-300'"
              >
                {{ coffeeResult.deltaHkJPerMol > 0 ? `+${coffeeResult.deltaHkJPerMol.toFixed(1)}` : coffeeResult.deltaHkJPerMol.toFixed(1) }} kJ/mol
              </div>
              <div class="text-xs text-slate-500 dark:text-stone-400">
                {{ coffeeResult.isExothermic ? '溶液升溫 → 反應放熱' : '溶液降溫 → 反應吸熱' }}
              </div>
            </div>
          </div>
        </div>

        <!-- Coffee-cup SVG -->
        <div class="lg:col-span-5 min-w-0">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
            <svg viewBox="0 0 280 210" class="w-full h-auto max-w-[260px] mx-auto lg:max-w-none select-none">
              <!-- Outer nested Styrofoam cup -->
              <polygon points="72,62 208,62 192,188 88,188" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="2" />
              <!-- Inner cup wall -->
              <polygon points="80,68 200,68 186,180 94,180" fill="none" stroke="var(--chem-svg-muted-slate)" stroke-width="1.2" stroke-dasharray="3 2" />
              <!-- Solution -->
              <polygon
                points="85,108 195,108 186,180 94,180"
                :fill="coffeeResult.isExothermic ? 'var(--chem-svg-area-rose)' : 'var(--chem-svg-area-teal)'"
                opacity="0.85"
              />
              <!-- Cork lid -->
              <rect x="66" y="54" width="148" height="12" rx="4" fill="#d97706" opacity="0.85" />
              <!-- Thermometer tube -->
              <rect x="135" y="18" width="10" height="132" rx="5" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
              <circle cx="140" cy="152" r="8" fill="#e11d48" />
              <rect
                x="138"
                :y="thermometerMercuryY"
                width="4"
                :height="152 - thermometerMercuryY"
                fill="#e11d48"
              />
              <!-- Labels -->
              <text x="155" y="34" fill="var(--chem-svg-text)" font-size="11" font-weight="700">
                {{ coffeeT2.toFixed(1) }} °C
              </text>
              <text x="140" y="203" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11">
                雙層保麗龍杯（定壓、絕熱）
              </text>
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Tab 3: Bomb Calorimeter -->
    <div v-else class="mt-4 space-y-4">
      <div class="flex flex-wrap gap-2">
        <UButton
          size="xs"
          variant="soft"
          color="primary"
          @click="applyBombPreset('甲肼（CH₆N₂，火箭燃料）', 7.794, 4.0, 46.1, 25.0, 39.5)"
        >
          火箭燃料：甲肼 CH₆N₂
        </UButton>
        <UButton
          size="xs"
          variant="soft"
          color="neutral"
          @click="applyBombPreset('乳酸（HC₃H₅O₃）', 4.812, 0.5865, 90.08, 23.1, 24.95)"
        >
          生醫分子：乳酸 HC₃H₅O₃
        </UButton>
        <UButton
          size="xs"
          variant="soft"
          color="neutral"
          @click="applyBombPreset('苯醌（C₆H₄O₂）', 8.5, 1.5, 108.1, 25.0, 29.49)"
        >
          有機物：苯醌 C₆H₄O₂
        </UButton>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
        <div class="lg:col-span-7 min-w-0 space-y-4">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3">
            <div class="text-sm font-bold text-slate-900 dark:text-stone-100">
              待測燃料：{{ bombFuelName }}（樣品 {{ bombMassG }} g，M = {{ bombMolarMass }} g/mol）
            </div>
            <div>
              <div class="flex justify-between text-xs sm:text-sm mb-1">
                <span>量熱器總熱容量 C<sub>cal</sub></span>
                <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ bombCCal.toFixed(3) }} kJ/°C</span>
              </div>
              <input
                v-model.number="bombCCal"
                type="range"
                min="3"
                max="12"
                step="0.05"
                class="chem-slider"
                @input="emit('complete')"
              >
            </div>
            <div>
              <div class="flex justify-between text-xs sm:text-sm mb-1">
                <span>燃燒後水浴末溫（初溫 {{ bombT1.toFixed(2) }} °C）</span>
                <span class="font-mono font-bold text-rose-700 dark:text-rose-400">{{ bombT2.toFixed(2) }} °C</span>
              </div>
              <input
                v-model.number="bombT2"
                type="range"
                min="24"
                max="45"
                step="0.05"
                class="chem-slider-amber"
                @input="emit('complete')"
              >
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-3">
              <div class="text-xs text-slate-500 dark:text-stone-400">q<sub>rxn</sub> = −C<sub>cal</sub>·ΔT</div>
              <div class="mt-1 font-mono text-base font-bold text-rose-700 dark:text-rose-400">
                {{ bombResult.qRxnkJ.toFixed(1) }} kJ
              </div>
            </div>
            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-3">
              <div class="text-xs text-slate-500 dark:text-stone-400">每克燃燒熱</div>
              <div class="mt-1 font-mono text-base font-bold text-slate-900 dark:text-stone-100">
                {{ bombResult.kJPerGram.toFixed(2) }} kJ/g
              </div>
            </div>
            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-3">
              <div class="text-xs text-slate-500 dark:text-stone-400">莫耳燃燒熱（ΔE）</div>
              <div class="mt-1 font-mono text-base font-bold text-amber-700 dark:text-amber-300">
                {{ bombResult.kJPerMol.toFixed(0) }} kJ/mol
              </div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-5 min-w-0">
          <UAlert
            color="secondary"
            variant="soft"
            icon="i-lucide-gauge"
            title="為什麼要先用苯甲酸校正 C_cal？"
            :description="`1.000 g 苯甲酸在彈卡計中完全燃燒會穩定放出 26.38 kJ。若測得升溫 4.857 °C，即可反推出儀器總熱容量 C_cal = 26.38 ÷ 4.857 = ${benzoicCalibCCal.toFixed(3)} kJ/°C。因彈卡計為剛性密閉鋼筒（ΔV = 0），測得之熱量直接等於 ΔE。`"
          />
        </div>
      </div>
    </div>
  </section>
</template>
