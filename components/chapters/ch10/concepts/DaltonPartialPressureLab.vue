<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  gasCelsiusToKelvin,
  daltonMixture,
  stopcockMixTwoBulbs,
  waterVaporPressureKpa
} from '~/utils/ch10Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeTab = ref<'mixture' | 'stopcock' | 'water'>('mixture')
const tabItems = [
  { label: '混合氣體與分壓', value: 'mixture' },
  { label: '雙瓶閥門連通混合', value: 'stopcock' },
  { label: '排水集氣法（扣除水蒸氣壓）', value: 'water' }
]

// Tab 1: Mixture
const nO2 = ref(0.19)
const nCH4 = ref(0.56)
const nN2 = ref(0.0)
const mixVolumeL = ref(15.0)
const mixTempC = ref(0)

const mixResult = computed(() =>
  daltonMixture({
    components: [
      { id: 'o2', label: 'O₂', moles: nO2.value, color: '#0284c7' },
      { id: 'ch4', label: 'CH₄', moles: nCH4.value, color: '#d97706' },
      { id: 'n2', label: 'N₂', moles: nN2.value, color: '#0d9488' }
    ],
    volumeL: mixVolumeL.value,
    tempK: gasCelsiusToKelvin(mixTempC.value)
  })
)

function applyMixPreset(kind: 'o2ch4' | 'air' | 'dental') {
  if (kind === 'o2ch4') {
    nO2.value = 0.19
    nCH4.value = 0.56
    nN2.value = 0
    mixVolumeL.value = 15.0
    mixTempC.value = 0
  } else if (kind === 'air') {
    nO2.value = 0.21
    nCH4.value = 0.01
    nN2.value = 0.78
    mixVolumeL.value = 22.4
    mixTempC.value = 0
  } else {
    nO2.value = 0.33
    nCH4.value = 0.67
    nN2.value = 0
    mixVolumeL.value = 20.0
    mixTempC.value = 25
  }
  emit('complete')
}

// Tab 2: Stopcock
const valveOpen = ref(false)
const pLeftKpa = ref(101.3)
const vLeftL = ref(2.0)
const pRightKpa = ref(202.7)
const vRightL = ref(3.0)

const bulbResult = computed(() =>
  stopcockMixTwoBulbs({
    p1Kpa: pLeftKpa.value,
    v1L: vLeftL.value,
    p2Kpa: pRightKpa.value,
    v2L: vRightL.value
  })
)

// Tab 3: Collecting over water
const waterTempC = ref(23)
const baroTotalKpa = ref(100.4)
const pH2OKpa = computed(() => waterVaporPressureKpa(waterTempC.value))
const pDryGasKpa = computed(() => Math.max(0, baroTotalKpa.value - pH2OKpa.value))

function resetDefaults() {
  activeTab.value = 'mixture'
  applyMixPreset('o2ch4')
  valveOpen.value = false
  pLeftKpa.value = 101.3
  vLeftL.value = 2.0
  pRightKpa.value = 202.7
  vRightL.value = 3.0
  waterTempC.value = 23
  baroTotalKpa.value = 100.4
}
</script>

<template>
  <section
    id="sec-dalton-partial"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 混合氣體與分壓
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          混合氣體、道耳頓分壓定律與莫耳分率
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

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 牙科笑氣配比與深海潛水的氧氣安全分壓
      </div>
      牙科鎮靜常將笑氣（N₂O）與氧氣依 2:1 混合，而深海潛水員若在高壓下吸入氧分壓過高的氣體會引發氧中毒。道耳頓（John Dalton）發現：理想氣體混合時彼此互不干擾，<strong>總壓等於各氣體單獨存在時的分壓總和（P<sub>t</sub> = P₁ + P₂ + …）</strong>，且每種氣體貢獻的壓力比例正好等於它的<strong>莫耳分率（Mole Fraction, Xᵢ = nᵢ / n<sub>t</sub>）</strong>，即 Pᵢ = XᵢP<sub>t</sub>。
    </div>

    <div class="mt-5">
      <UTabs
        v-model="activeTab"
        :items="tabItems"
        @update:model-value="emit('complete')"
      />
    </div>

    <!-- Tab 1: Dalton Mixture -->
    <div v-if="activeTab === 'mixture'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-6 min-w-0 space-y-3">
        <div class="flex flex-wrap gap-2">
          <UButton size="xs" variant="soft" color="primary" @click="applyMixPreset('o2ch4')">
            範例：O₂ + CH₄ 混合
          </UButton>
          <UButton size="xs" variant="soft" color="neutral" @click="applyMixPreset('air')">
            模擬乾燥空氣（78% N₂, 21% O₂）
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
          <div>
            <div class="flex justify-between text-xs sm:text-sm">
              <span class="font-medium text-sky-700 dark:text-sky-300">O₂ 莫耳數</span>
              <span class="font-mono font-bold">{{ nO2.toFixed(2) }} mol</span>
            </div>
            <input v-model.number="nO2" type="range" min="0" max="1.5" step="0.01" class="chem-slider mt-1" @input="emit('complete')">
          </div>
          <div>
            <div class="flex justify-between text-xs sm:text-sm">
              <span class="font-medium text-amber-700 dark:text-amber-300">CH₄ 莫耳數</span>
              <span class="font-mono font-bold">{{ nCH4.toFixed(2) }} mol</span>
            </div>
            <input v-model.number="nCH4" type="range" min="0" max="1.5" step="0.01" class="chem-slider-amber mt-1" @input="emit('complete')">
          </div>
          <div>
            <div class="flex justify-between text-xs sm:text-sm">
              <span class="font-medium text-teal-700 dark:text-teal-300">N₂ 莫耳數</span>
              <span class="font-mono font-bold">{{ nN2.toFixed(2) }} mol</span>
            </div>
            <input v-model.number="nN2" type="range" min="0" max="1.5" step="0.01" class="chem-slider-emerald mt-1" @input="emit('complete')">
          </div>
          <div class="grid grid-cols-2 gap-3 pt-2 border-t border-stone-200 dark:border-stone-700">
            <div>
              <div class="flex justify-between text-xs">
                <span>容器體積 V</span>
                <span class="font-mono font-bold">{{ mixVolumeL.toFixed(1) }} L</span>
              </div>
              <input v-model.number="mixVolumeL" type="range" min="5" max="30" step="0.5" class="chem-slider mt-1" @input="emit('complete')">
            </div>
            <div>
              <div class="flex justify-between text-xs">
                <span>溫度 T</span>
                <span class="font-mono font-bold">{{ mixTempC }} °C</span>
              </div>
              <input v-model.number="mixTempC" type="range" min="0" max="100" step="5" class="chem-slider-amber mt-1" @input="emit('complete')">
            </div>
          </div>
        </div>
      </div>

      <div class="lg:col-span-6 min-w-0 flex flex-col gap-3">
        <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/30 p-4">
          <div class="flex flex-wrap items-baseline justify-between gap-2">
            <span class="text-xs font-semibold text-teal-800 dark:text-teal-300">容器總壓力（P<sub>t</sub> = Σ Pᵢ）</span>
            <span class="font-mono text-2xl font-bold text-teal-900 dark:text-teal-200">
              {{ mixResult.totalPressureKpa.toFixed(2) }} kPa
            </span>
          </div>
          <div class="text-xs text-slate-600 dark:text-stone-400 mt-0.5">
            總莫耳數 n<sub>t</sub> = {{ mixResult.totalMoles.toFixed(2) }} mol · 約 {{ mixResult.totalPressureAtm.toFixed(3) }} atm
          </div>

          <!-- Stacked partial pressure bar -->
          <div class="mt-3 h-5 w-full rounded-full overflow-hidden flex bg-stone-200 dark:bg-stone-800">
            <div
              v-for="comp in mixResult.components"
              :key="comp.id"
              class="h-full transition-all duration-200"
              :style="{
                width: `${comp.moleFraction * 100}%`,
                backgroundColor: comp.color
              }"
              :title="`${comp.label}: ${comp.partialPressureKpa.toFixed(1)} kPa`"
            />
          </div>
        </div>

        <div class="w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
          <table class="w-full text-xs sm:text-sm text-left border-collapse">
            <thead class="bg-stone-50 dark:bg-stone-800/60 text-slate-600 dark:text-stone-400">
              <tr>
                <th class="px-3 py-2">氣體</th>
                <th class="px-3 py-2">莫耳數 (mol)</th>
                <th class="px-3 py-2">莫耳分率 (X)</th>
                <th class="px-3 py-2">分壓 (kPa)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-200 dark:divide-stone-800">
              <tr v-for="comp in mixResult.components" :key="comp.id">
                <td class="px-3 py-2 font-mono font-bold" :style="{ color: comp.color }">{{ comp.label }}</td>
                <td class="px-3 py-2 font-mono">{{ comp.moles.toFixed(2) }}</td>
                <td class="px-3 py-2 font-mono">{{ comp.moleFraction.toFixed(3) }} ({{ (comp.moleFraction * 100).toFixed(1) }}%)</td>
                <td class="px-3 py-2 font-mono font-semibold">{{ comp.partialPressureKpa.toFixed(2) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Tab 2: Two-bulb stopcock mixing -->
    <div v-else-if="activeTab === 'stopcock'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-6 min-w-0 space-y-3">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 360 175" class="w-full h-auto max-w-full select-none" role="img" aria-label="雙球閥門連通混合示意圖">
            <!-- Connecting tube -->
            <rect x="130" y="76" width="100" height="18" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="2" />
            <!-- Left bulb N2 -->
            <circle
              cx="88"
              cy="85"
              r="52"
              :fill="valveOpen ? 'var(--chem-svg-area-indigo)' : 'var(--chem-svg-area-teal)'"
              stroke="var(--chem-svg-axis)"
              stroke-width="2.2"
            />
            <!-- Right bulb O2 -->
            <circle
              cx="272"
              cy="85"
              r="58"
              :fill="valveOpen ? 'var(--chem-svg-area-indigo)' : 'var(--chem-svg-area-amber)'"
              stroke="var(--chem-svg-axis)"
              stroke-width="2.2"
            />
            <!-- Stopcock valve -->
            <circle cx="180" cy="85" r="14" :fill="valveOpen ? '#059669' : '#dc2626'" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
            <line
              :x1="valveOpen ? 168 : 180"
              :y1="valveOpen ? 85 : 73"
              :x2="valveOpen ? 192 : 180"
              :y2="valveOpen ? 85 : 97"
              stroke="#ffffff"
              stroke-width="3"
            />
            <text x="88" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="var(--chem-svg-text)">
              {{ valveOpen ? 'N₂ + O₂' : 'N₂' }}
            </text>
            <text x="88" y="98" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
              {{ vLeftL.toFixed(1) }} L · {{ valveOpen ? `${bulbResult.pTotalKpa.toFixed(1)} kPa` : `${pLeftKpa.toFixed(1)} kPa` }}
            </text>
            <text x="272" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="var(--chem-svg-text)">
              {{ valveOpen ? 'N₂ + O₂' : 'O₂' }}
            </text>
            <text x="272" y="98" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
              {{ vRightL.toFixed(1) }} L · {{ valveOpen ? `${bulbResult.pTotalKpa.toFixed(1)} kPa` : `${pRightKpa.toFixed(1)} kPa` }}
            </text>
            <text x="180" y="162" text-anchor="middle" font-size="11" font-weight="600" :fill="valveOpen ? 'var(--chem-svg-emerald-text)' : 'var(--chem-svg-rose-text)'">
              {{ valveOpen ? `閥門已開啟：總體積 = ${bulbResult.totalVolumeL.toFixed(1)} L，兩氣體各自膨脹互不干擾` : '閥門關閉：兩氣體各自獨立存在' }}
            </text>
          </svg>
        </div>

        <div class="flex justify-center">
          <UButton
            :color="valveOpen ? 'error' : 'primary'"
            :icon="valveOpen ? 'i-lucide-lock' : 'i-lucide-unlock'"
            @click="valveOpen = !valveOpen; emit('complete')"
          >
            {{ valveOpen ? '關閉閥門並恢復原狀' : '開啟中央閥門讓氣體混合！' }}
          </UButton>
        </div>
      </div>

      <div class="lg:col-span-6 min-w-0 space-y-3">
        <div class="grid grid-cols-2 gap-3 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-3.5 text-xs">
          <div class="space-y-2">
            <div class="font-bold text-teal-700 dark:text-teal-300">左瓶（N₂）</div>
            <div>
              <label>初始壓力 (kPa)</label>
              <UInput v-model.number="pLeftKpa" type="number" step="5" size="xs" class="mt-0.5" @update:model-value="emit('complete')" />
            </div>
            <div>
              <label>容積 (L)</label>
              <UInput v-model.number="vLeftL" type="number" step="0.5" size="xs" class="mt-0.5" @update:model-value="emit('complete')" />
            </div>
          </div>
          <div class="space-y-2">
            <div class="font-bold text-amber-700 dark:text-amber-300">右瓶（O₂）</div>
            <div>
              <label>初始壓力 (kPa)</label>
              <UInput v-model.number="pRightKpa" type="number" step="5" size="xs" class="mt-0.5" @update:model-value="emit('complete')" />
            </div>
            <div>
              <label>容積 (L)</label>
              <UInput v-model.number="vRightL" type="number" step="0.5" size="xs" class="mt-0.5" @update:model-value="emit('complete')" />
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div class="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">混合後 P(N₂)</div>
            <div class="mt-1 font-mono text-lg font-bold text-teal-700 dark:text-teal-300">
              {{ bulbResult.p1AfterKpa.toFixed(1) }} kPa
            </div>
          </div>
          <div class="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">混合後 P(O₂)</div>
            <div class="mt-1 font-mono text-lg font-bold text-amber-700 dark:text-amber-300">
              {{ bulbResult.p2AfterKpa.toFixed(1) }} kPa
            </div>
          </div>
          <div class="rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/50 dark:bg-emerald-950/30 p-3">
            <div class="text-xs text-emerald-800 dark:text-emerald-300">系統總壓 P_t</div>
            <div class="mt-1 font-mono text-lg font-bold text-emerald-900 dark:text-emerald-200">
              {{ bulbResult.pTotalKpa.toFixed(1) }} kPa
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Tab 3: Collecting Gas Over Water -->
    <div v-else class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
        <div class="text-xs sm:text-sm font-bold text-slate-900 dark:text-stone-100">
          排水集氣法：P<sub>total</sub> = P<sub>gas</sub> + P<sub>H₂O</sub>
        </div>
        <div>
          <div class="flex justify-between text-xs sm:text-sm">
            <span>水溫 T（決定飽和水蒸氣壓）</span>
            <span class="font-mono font-bold text-amber-700 dark:text-amber-300">{{ waterTempC }} °C</span>
          </div>
          <input v-model.number="waterTempC" type="range" min="0" max="40" step="1" class="chem-slider-amber mt-1.5" @input="emit('complete')">
        </div>
        <div>
          <div class="flex justify-between text-xs sm:text-sm">
            <span>集氣瓶內總壓（= 外界大氣壓）</span>
            <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ baroTotalKpa.toFixed(1) }} kPa</span>
          </div>
          <input v-model.number="baroTotalKpa" type="range" min="90" max="108" step="0.2" class="chem-slider mt-1.5" @input="emit('complete')">
        </div>
      </div>

      <div class="lg:col-span-6 min-w-0 flex flex-col justify-between gap-3 rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/30 p-4">
        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-lg bg-white/90 dark:bg-stone-900/80 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">飽和水蒸氣壓 P<sub>H₂O</sub></div>
            <div class="mt-1 font-mono text-xl font-bold text-sky-700 dark:text-sky-300">
              {{ pH2OKpa.toFixed(2) }} kPa
            </div>
          </div>
          <div class="rounded-lg bg-white/90 dark:bg-stone-900/80 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">乾燥氣體分壓 P<sub>gas</sub></div>
            <div class="mt-1 font-mono text-xl font-bold text-teal-700 dark:text-teal-300">
              {{ pDryGasKpa.toFixed(2) }} kPa
            </div>
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
          用排水集氣法收集 H₂ 或 C₂H₂ 等難溶於水的氣體時，集氣瓶中必然混有該溫度下的飽和水蒸氣。帶入 PV = nRT 計算收集氣體莫耳數前，<strong>必須先扣除 P<sub>H₂O</sub></strong>！
        </p>
      </div>
    </div>
  </section>
</template>
