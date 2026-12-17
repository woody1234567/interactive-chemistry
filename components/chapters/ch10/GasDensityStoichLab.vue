<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  gasCelsiusToKelvin,
  dumasBulbMolarMass,
  gasDensityGPerL,
  reactantMassForGasVolume
} from '~/utils/ch10Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeTab = ref<'density' | 'dumas' | 'stoich'>('density')
const tabItems = [
  { label: '氣體密度與浮沉', value: 'density' },
  { label: '未知氣體莫耳質量測定', value: 'dumas' },
  { label: '氣體反應計量（安全氣囊）', value: 'stoich' }
]

// Tab 1: Density comparison
const densityTempC = ref(25)
const densityPressureKpa = ref(101.325)

const compareGases = [
  { formula: 'He', name: '氦氣', mm: 4.003, color: '#0284c7' },
  { formula: 'CH₄', name: '甲烷', mm: 16.04, color: '#0d9488' },
  { formula: 'N₂', name: '氮氣', mm: 28.014, color: '#6366f1' },
  { formula: '空氣', name: '平均空氣', mm: 28.97, color: '#64748b' },
  { formula: 'O₂', name: '氧氣', mm: 31.998, color: '#059669' },
  { formula: 'CO₂', name: '二氧化碳', mm: 44.01, color: '#d97706' },
  { formula: 'CCl₄', name: '四氯化碳蒸氣', mm: 153.82, color: '#dc2626' }
]

const computedDensities = computed(() => {
  const tK = gasCelsiusToKelvin(densityTempC.value)
  const airDensity = gasDensityGPerL(densityPressureKpa.value, 28.97, tK)
  return compareGases.map((g) => {
    const d = gasDensityGPerL(densityPressureKpa.value, g.mm, tK)
    return {
      ...g,
      density: d,
      floatsInAir: d < airDensity - 0.01,
      sinksInAir: d > airDensity + 0.01
    }
  })
})

const maxDensity = computed(() =>
  Math.max(...computedDensities.value.map((g) => g.density), 1)
)

// Tab 2: Dumas / Evacuated Flask Molar Mass
const emptyFlaskG = ref(134.567)
const gasFlaskG = ref(137.456)
const waterFlaskG = ref(1067.9)
const dumasPKpa = ref(97.99)
const dumasTC = ref(31)

const dumasRes = computed(() =>
  dumasBulbMolarMass({
    emptyFlaskG: emptyFlaskG.value,
    gasFlaskG: Math.max(emptyFlaskG.value + 0.05, gasFlaskG.value),
    waterFlaskG: Math.max(emptyFlaskG.value + 10, waterFlaskG.value),
    waterDensityGPerMl: 0.997,
    pKpa: Math.max(10, dumasPKpa.value),
    tC: dumasTC.value
  })
)

// Tab 3: Gas Stoichiometry (Airbag / Life raft / Ostwald)
const stoichPreset = ref<'airbag' | 'liferaft'>('airbag')
const targetVolL = ref(36)
const stoichPKpa = ref(116.5)
const stoichTC = ref(26)

const stoichMeta = computed(() => {
  if (stoichPreset.value === 'airbag') {
    return {
      title: '汽車安全氣囊急速充氣',
      equation: '2 NaN₃(s) → 2 Na(s) + 3 N₂(g)',
      reactantFormula: 'NaN₃',
      gasFormula: 'N₂',
      ratio: 2 / 3,
      reactantMM: 65.01,
      ratioText: '2 mol NaN₃ / 3 mol N₂'
    }
  }
  return {
    title: '救生筏氫氣急速產生器',
    equation: 'CaH₂(s) + 2 H₂O(l) → Ca(OH)₂(aq) + 2 H₂(g)',
    reactantFormula: 'CaH₂',
    gasFormula: 'H₂',
    ratio: 1 / 2,
    reactantMM: 42.09,
    ratioText: '1 mol CaH₂ / 2 mol H₂'
  }
})

const stoichRes = computed(() =>
  reactantMassForGasVolume({
    targetVolumeL: Math.max(1, targetVolL.value),
    pKpa: Math.max(10, stoichPKpa.value),
    tK: gasCelsiusToKelvin(stoichTC.value),
    stoichReactantPerGas: stoichMeta.value.ratio,
    reactantMolarMass: stoichMeta.value.reactantMM
  })
)

function selectStoichPreset(kind: 'airbag' | 'liferaft') {
  stoichPreset.value = kind
  if (kind === 'airbag') {
    targetVolL.value = 36
    stoichPKpa.value = 116.5
    stoichTC.value = 26
  } else {
    targetVolL.value = 145
    stoichPKpa.value = 110
    stoichTC.value = 21
  }
  emit('complete')
}

function resetDefaults() {
  activeTab.value = 'density'
  densityTempC.value = 25
  densityPressureKpa.value = 101.325
  emptyFlaskG.value = 134.567
  gasFlaskG.value = 137.456
  waterFlaskG.value = 1067.9
  dumasPKpa.value = 97.99
  dumasTC.value = 31
  selectStoichPreset('airbag')
}
</script>

<template>
  <section
    id="sec-density-stoich"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 理想氣體進階應用
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          氣體密度、莫耳質量測定與氣體化學計量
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

    <div class="mt-3 rounded-xl border-l-4 border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
        背景故事 · 乾冰白霧為何向下沉？安全氣囊又該放幾克藥劑？
      </div>
      只要將理想氣體方程式改寫為 d = Pℳ/(RT)，就能立刻看出氣體密度正比於莫耳質量 ℳ 與壓力 P、反比於絕對溫度 T：CO₂ 比空氣重，因此乾冰霧氣往下沉、滅火器能覆蓋火源隔絕氧氣；熱空氣密度低於冷空氣，所以熱氣球能升空。反過來，實驗室也能藉由測量密度直接反推未知氣體的莫耳質量 ℳ = dRT/P。
    </div>

    <div class="mt-5">
      <UTabs
        v-model="activeTab"
        :items="tabItems"
        @update:model-value="emit('complete')"
      />
    </div>

    <!-- Tab 1: Density & Buoyancy -->
    <div v-if="activeTab === 'density'" class="mt-4 space-y-4">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4">
        <div>
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="text-slate-700 dark:text-stone-300">溫度 T</span>
            <span class="font-mono font-bold text-amber-700 dark:text-amber-300">
              {{ densityTempC }} °C（{{ gasCelsiusToKelvin(densityTempC).toFixed(1) }} K）
            </span>
          </div>
          <input
            v-model.number="densityTempC"
            type="range"
            min="-50"
            max="200"
            step="5"
            class="chem-slider-amber mt-1.5"
            @input="emit('complete')"
          >
        </div>
        <div>
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="text-slate-700 dark:text-stone-300">壓力 P</span>
            <span class="font-mono font-bold text-teal-700 dark:text-teal-300">
              {{ densityPressureKpa.toFixed(1) }} kPa
            </span>
          </div>
          <input
            v-model.number="densityPressureKpa"
            type="range"
            min="50"
            max="250"
            step="5"
            class="chem-slider mt-1.5"
            @input="emit('complete')"
          >
        </div>
      </div>

      <div class="space-y-2.5">
        <div
          v-for="item in computedDensities"
          :key="item.formula"
          class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/30 p-3"
        >
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm mb-1.5">
            <div class="flex items-center gap-2">
              <span class="font-mono font-bold text-slate-900 dark:text-stone-100">{{ item.formula }}</span>
              <span class="text-slate-600 dark:text-stone-400">{{ item.name }} ({{ item.mm }} g/mol)</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="font-mono font-bold text-slate-900 dark:text-stone-100">{{ item.density.toFixed(2) }} g/L</span>
              <UBadge
                v-if="item.floatsInAir"
                color="primary"
                variant="subtle"
                size="xs"
              >
                比空氣輕（上升）
              </UBadge>
              <UBadge
                v-else-if="item.sinksInAir"
                color="warning"
                variant="subtle"
                size="xs"
              >
                比空氣重（下沉）
              </UBadge>
              <UBadge
                v-else
                color="neutral"
                variant="subtle"
                size="xs"
              >
                空氣基準
              </UBadge>
            </div>
          </div>
          <div class="h-2.5 w-full rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden">
            <div
              class="h-full rounded-full transition-all duration-200"
              :style="{
                width: `${Math.max(3, (item.density / maxDensity) * 100)}%`,
                backgroundColor: item.color
              }"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Tab 2: Evacuated Flask / Dumas Bulb -->
    <div
      v-else-if="activeTab === 'dumas'"
      class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6"
    >
      <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
        <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
          抽真空燒瓶秤重實驗數據（可自行調整數值）
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div>
            <label class="text-slate-600 dark:text-stone-400">抽真空空瓶質量 (g)</label>
            <UInput v-model.number="emptyFlaskG" type="number" step="0.01" size="sm" class="mt-1" @update:model-value="emit('complete')" />
          </div>
          <div>
            <label class="text-slate-600 dark:text-stone-400">充滿未知氣體質量 (g)</label>
            <UInput v-model.number="gasFlaskG" type="number" step="0.01" size="sm" class="mt-1" @update:model-value="emit('complete')" />
          </div>
          <div>
            <label class="text-slate-600 dark:text-stone-400">裝滿純水質量 (g)</label>
            <UInput v-model.number="waterFlaskG" type="number" step="0.1" size="sm" class="mt-1" @update:model-value="emit('complete')" />
          </div>
          <div>
            <label class="text-slate-600 dark:text-stone-400">氣體壓力 P (kPa)</label>
            <UInput v-model.number="dumasPKpa" type="number" step="0.1" size="sm" class="mt-1" @update:model-value="emit('complete')" />
          </div>
          <div>
            <label class="text-slate-600 dark:text-stone-400">實驗溫度 T (°C)</label>
            <UInput v-model.number="dumasTC" type="number" step="1" size="sm" class="mt-1" @update:model-value="emit('complete')" />
          </div>
        </div>
      </div>

      <div class="lg:col-span-6 min-w-0 flex flex-col justify-between gap-3 rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/30 p-4">
        <div class="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-stone-300">
          <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
            四步驟反推未知氣體莫耳質量
          </div>
          <div>1. 燒瓶容積 V = ({{ waterFlaskG }} − {{ emptyFlaskG }}) / 0.997 = <span class="font-mono font-bold">{{ dumasRes.volumeL.toFixed(3) }} L</span></div>
          <div>2. 氣體淨重 m = {{ gasFlaskG }} − {{ emptyFlaskG }} = <span class="font-mono font-bold">{{ dumasRes.gasMassG.toFixed(3) }} g</span></div>
          <div>3. 氣體密度 d = m/V = <span class="font-mono font-bold">{{ dumasRes.densityGPerL.toFixed(2) }} g/L</span></div>
          <div>4. 套用 ℳ = dRT / P：</div>
        </div>
        <div class="rounded-lg bg-white/90 dark:bg-stone-900/80 p-3.5 text-center">
          <div class="text-xs text-slate-500 dark:text-stone-400">測得未知氣體莫耳質量</div>
          <div class="mt-1 font-mono text-2xl font-bold text-teal-700 dark:text-teal-300">
            {{ dumasRes.molarMassGPerMol.toFixed(1) }} g/mol
          </div>
        </div>
      </div>
    </div>

    <!-- Tab 3: Gas Stoichiometry -->
    <div v-else class="mt-4 space-y-4">
      <div class="flex flex-wrap gap-2">
        <UButton
          size="xs"
          :color="stoichPreset === 'airbag' ? 'primary' : 'neutral'"
          :variant="stoichPreset === 'airbag' ? 'solid' : 'soft'"
          @click="selectStoichPreset('airbag')"
        >
          汽車安全氣囊（NaN₃ → N₂）
        </UButton>
        <UButton
          size="xs"
          :color="stoichPreset === 'liferaft' ? 'primary' : 'neutral'"
          :variant="stoichPreset === 'liferaft' ? 'solid' : 'soft'"
          @click="selectStoichPreset('liferaft')"
        >
          救生筏充氣（CaH₂ → H₂）
        </UButton>
      </div>

      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="text-sm font-bold text-slate-900 dark:text-stone-100">{{ stoichMeta.title }}</div>
          <span class="font-mono text-xs sm:text-sm font-semibold text-teal-700 dark:text-teal-300">{{ stoichMeta.equation }}</span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <div class="flex justify-between text-xs">
              <span>目標氣體體積 V</span>
              <span class="font-mono font-bold">{{ targetVolL }} L</span>
            </div>
            <input v-model.number="targetVolL" type="range" min="10" max="200" step="2" class="chem-slider mt-1" @input="emit('complete')">
          </div>
          <div>
            <div class="flex justify-between text-xs">
              <span>充氣壓力 P</span>
              <span class="font-mono font-bold">{{ stoichPKpa }} kPa</span>
            </div>
            <input v-model.number="stoichPKpa" type="range" min="90" max="160" step="1" class="chem-slider-amber mt-1" @input="emit('complete')">
          </div>
          <div>
            <div class="flex justify-between text-xs">
              <span>氣體溫度 T</span>
              <span class="font-mono font-bold">{{ stoichTC }} °C</span>
            </div>
            <input v-model.number="stoichTC" type="range" min="0" max="60" step="1" class="chem-slider-emerald mt-1" @input="emit('complete')">
          </div>
        </div>

        <!-- 3-step stoichiometry pipeline -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div class="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">步驟 1：由 PV = nRT 求氣體莫耳數</div>
            <div class="mt-1 font-mono text-lg font-bold text-teal-700 dark:text-teal-300">
              {{ stoichRes.gasMoles.toFixed(2) }} mol {{ stoichMeta.gasFormula }}
            </div>
          </div>
          <div class="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">步驟 2：係數比（{{ stoichMeta.ratioText }}）</div>
            <div class="mt-1 font-mono text-lg font-bold text-amber-700 dark:text-amber-300">
              {{ stoichRes.reactantMoles.toFixed(2) }} mol {{ stoichMeta.reactantFormula }}
            </div>
          </div>
          <div class="rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/50 dark:bg-emerald-950/30 p-3">
            <div class="text-xs text-emerald-800 dark:text-emerald-300">步驟 3：乘以莫耳質量（{{ stoichMeta.reactantMM }} g/mol）</div>
            <div class="mt-1 font-mono text-lg font-bold text-emerald-900 dark:text-emerald-200">
              需 {{ stoichRes.reactantMassG.toFixed(1) }} g {{ stoichMeta.reactantFormula }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
