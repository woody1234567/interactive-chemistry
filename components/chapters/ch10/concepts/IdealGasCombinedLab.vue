<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  gasCelsiusToKelvin,
  gasKelvinToCelsius,
  solveCombinedGas,
  solveIdealGas,
  STP_MOLAR_VOLUME_L
} from '~/utils/ch10Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeTab = ref<'ideal' | 'combined'>('ideal')
const tabItems = [
  { label: '理想氣體方程式 (PV = nRT)', value: 'ideal' },
  { label: '聯合氣體定律 (狀態 1 → 狀態 2)', value: 'combined' }
]

// Ideal Gas Solver
const targetVar = ref<'P' | 'V' | 'n' | 'T'>('n')
const pKpa = ref(131.72)
const vL = ref(0.25)
const nMol = ref(1.0)
const tC = ref(31)

const idealResult = computed(() => {
  const tK = Math.max(10, gasCelsiusToKelvin(tC.value))
  const safeP = Math.max(0.1, pKpa.value)
  const safeV = Math.max(0.01, vL.value)
  const safeN = Math.max(0.001, nMol.value)
  if (targetVar.value === 'P') return solveIdealGas({ vL: safeV, nMol: safeN, tK })
  if (targetVar.value === 'V') return solveIdealGas({ pKpa: safeP, nMol: safeN, tK })
  if (targetVar.value === 'n') return solveIdealGas({ pKpa: safeP, vL: safeV, tK })
  return solveIdealGas({ pKpa: safeP, vL: safeV, nMol: safeN })
})

// Combined Gas Law Scenarios
const scenario = ref<'balloon' | 'aerosol' | 'scuba'>('balloon')
const p1Kpa = ref(101.3)
const v1L = ref(6.0)
const t1C = ref(22)
const p2Kpa = ref(45.6)
const v2L = ref(11.4)
const t2C = ref(-21)
const combinedSolveFor = ref<'V2' | 'P2' | 'T2'>('V2')

const combinedResult = computed(() => {
  const t1K = Math.max(10, gasCelsiusToKelvin(t1C.value))
  const t2K = Math.max(10, gasCelsiusToKelvin(t2C.value))
  const safeP1 = Math.max(1, p1Kpa.value)
  const safeV1 = Math.max(0.1, v1L.value)
  const safeP2 = Math.max(1, p2Kpa.value)
  const safeV2 = Math.max(0.1, v2L.value)

  if (combinedSolveFor.value === 'V2') {
    return solveCombinedGas({ p1Kpa: safeP1, v1L: safeV1, t1K, p2Kpa: safeP2, t2K })
  }
  if (combinedSolveFor.value === 'P2') {
    return solveCombinedGas({ p1Kpa: safeP1, v1L: safeV1, t1K, v2L: safeV2, t2K })
  }
  return solveCombinedGas({ p1Kpa: safeP1, v1L: safeV1, t1K, p2Kpa: safeP2, v2L: safeV2 })
})

function applyIdealPreset(kind: 'caco3' | 'stp' | 'tennis') {
  if (kind === 'caco3') {
    targetVar.value = 'n'
    pKpa.value = 131.72
    vL.value = 0.25
    tC.value = 31
  } else if (kind === 'stp') {
    targetVar.value = 'V'
    pKpa.value = 101.325
    nMol.value = 1.0
    tC.value = 0
  } else {
    targetVar.value = 'P'
    vL.value = 0.144
    nMol.value = 0.33 / 28.014
    tC.value = 24
  }
  emit('complete')
}

function applyCombinedPreset(kind: 'balloon' | 'aerosol' | 'scuba') {
  scenario.value = kind
  if (kind === 'balloon') {
    combinedSolveFor.value = 'V2'
    p1Kpa.value = 101.3
    v1L.value = 6.0
    t1C.value = 22
    p2Kpa.value = 45.6
    t2C.value = -21
  } else if (kind === 'aerosol') {
    combinedSolveFor.value = 'P2'
    p1Kpa.value = 152
    v1L.value = 0.5
    t1C.value = 25
    v2L.value = 0.5
    t2C.value = 450
  } else {
    combinedSolveFor.value = 'V2'
    p1Kpa.value = 1875
    v1L.value = 50.0
    t1C.value = 21
    p2Kpa.value = 101.3
    t2C.value = 21
  }
  emit('complete')
}

function resetDefaults() {
  activeTab.value = 'ideal'
  applyIdealPreset('caco3')
  applyCombinedPreset('balloon')
}
</script>

<template>
  <section
    id="sec-ideal-combined"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 狀態方程式與聯合變化
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          理想氣體方程式與聯合氣體定律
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
        背景故事 · 為什麼噴霧罐嚴禁火烤？高空氣球又會變大還是變小？
      </div>
      將波以耳、查理與亞佛加厥三條定律合併，便得到化學中最核心的<strong>理想氣體方程式（Ideal Gas Equation, PV = nRT）</strong>。當密封氣體的莫耳數不變時，還可進一步寫成<strong>聯合氣體定律（P₁V₁/T₁ = P₂V₂/T₂）</strong>，精準預測噴霧罐受熱時的危險暴壓，或氣象氣球升空同時面對「低壓膨脹」與「低溫收縮」時的最終體積。
    </div>

    <div class="mt-5">
      <UTabs
        v-model="activeTab"
        :items="tabItems"
        @update:model-value="emit('complete')"
      />
    </div>

    <!-- Tab 1: Ideal Gas Equation -->
    <div
      v-if="activeTab === 'ideal'"
      class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6"
    >
      <div class="lg:col-span-6 min-w-0 space-y-4">
        <div>
          <div class="text-xs font-semibold text-slate-600 dark:text-stone-400 mb-2">
            1. 選擇要求解的未知變數：
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="v in [
                { id: 'P', label: '求壓力 P' },
                { id: 'V', label: '求體積 V' },
                { id: 'n', label: '求莫耳數 n' },
                { id: 'T', label: '求溫度 T' }
              ]"
              :key="v.id"
              size="xs"
              :color="targetVar === v.id ? 'primary' : 'neutral'"
              :variant="targetVar === v.id ? 'solid' : 'soft'"
              @click="targetVar = v.id as 'P' | 'V' | 'n' | 'T'; emit('complete')"
            >
              {{ v.label }}
            </UButton>
          </div>
        </div>

        <div class="flex flex-wrap gap-2">
          <UButton size="xs" variant="outline" color="neutral" @click="applyIdealPreset('caco3')">
            範例：加熱石灰石收集 CO₂
          </UButton>
          <UButton size="xs" variant="outline" color="neutral" @click="applyIdealPreset('stp')">
            範例：STP 莫耳體積 (22.41 L)
          </UButton>
          <UButton size="xs" variant="outline" color="neutral" @click="applyIdealPreset('tennis')">
            範例：網球內氮氣壓力
          </UButton>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4">
          <div>
            <label class="text-xs font-medium text-slate-700 dark:text-stone-300">
              壓力 P (kPa)
              <UBadge v-if="targetVar === 'P'" color="primary" size="xs" class="ml-1">求解目標</UBadge>
            </label>
            <UInput
              v-model.number="pKpa"
              type="number"
              step="0.1"
              size="sm"
              class="mt-1"
              :disabled="targetVar === 'P'"
              @update:model-value="emit('complete')"
            />
          </div>
          <div>
            <label class="text-xs font-medium text-slate-700 dark:text-stone-300">
              體積 V (L)
              <UBadge v-if="targetVar === 'V'" color="primary" size="xs" class="ml-1">求解目標</UBadge>
            </label>
            <UInput
              v-model.number="vL"
              type="number"
              step="0.01"
              size="sm"
              class="mt-1"
              :disabled="targetVar === 'V'"
              @update:model-value="emit('complete')"
            />
          </div>
          <div>
            <label class="text-xs font-medium text-slate-700 dark:text-stone-300">
              莫耳數 n (mol)
              <UBadge v-if="targetVar === 'n'" color="primary" size="xs" class="ml-1">求解目標</UBadge>
            </label>
            <UInput
              v-model.number="nMol"
              type="number"
              step="0.01"
              size="sm"
              class="mt-1"
              :disabled="targetVar === 'n'"
              @update:model-value="emit('complete')"
            />
          </div>
          <div>
            <label class="text-xs font-medium text-slate-700 dark:text-stone-300">
              溫度 T (°C)
              <UBadge v-if="targetVar === 'T'" color="primary" size="xs" class="ml-1">求解目標</UBadge>
            </label>
            <UInput
              v-model.number="tC"
              type="number"
              step="1"
              size="sm"
              class="mt-1"
              :disabled="targetVar === 'T'"
              @update:model-value="emit('complete')"
            />
          </div>
        </div>
      </div>

      <div class="lg:col-span-6 min-w-0 flex flex-col gap-3">
        <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/30 p-4">
          <div class="text-xs font-semibold uppercase tracking-wider text-teal-800 dark:text-teal-300">
            即時計算結果（R = 8.314 L·kPa/(mol·K)）
          </div>
          <div class="mt-2 font-mono text-xl sm:text-2xl font-bold text-teal-900 dark:text-teal-200">
            <template v-if="idealResult.solvedFor === 'P'">
              P = {{ idealResult.pKpa.toFixed(2) }} kPa（{{ idealResult.pAtm.toFixed(3) }} atm）
            </template>
            <template v-else-if="idealResult.solvedFor === 'V'">
              V = {{ idealResult.vL.toFixed(3) }} L
            </template>
            <template v-else-if="idealResult.solvedFor === 'n'">
              n = {{ idealResult.nMol.toFixed(4) }} mol
            </template>
            <template v-else>
              T = {{ idealResult.tK.toFixed(1) }} K（{{ idealResult.tC.toFixed(1) }} °C）
            </template>
          </div>
          <div class="mt-2 text-xs font-mono text-slate-600 dark:text-stone-400">
            <template v-if="idealResult.solvedFor === 'P'">
              P = nRT / V = ({{ idealResult.nMol.toFixed(4) }})(8.314)({{ idealResult.tK.toFixed(1) }}) / {{ idealResult.vL }}
            </template>
            <template v-else-if="idealResult.solvedFor === 'V'">
              V = nRT / P = ({{ idealResult.nMol.toFixed(4) }})(8.314)({{ idealResult.tK.toFixed(1) }}) / {{ idealResult.pKpa }}
            </template>
            <template v-else-if="idealResult.solvedFor === 'n'">
              n = PV / RT = ({{ idealResult.pKpa }})({{ idealResult.vL }}) / [(8.314)({{ idealResult.tK.toFixed(1) }})]
            </template>
            <template v-else>
              T = PV / nR = ({{ idealResult.pKpa }})({{ idealResult.vL }}) / [({{ idealResult.nMol.toFixed(4) }})(8.314)]
            </template>
          </div>
        </div>

        <!-- Gas Constant R Reference Table -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/30 p-3.5">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200 mb-2">
            氣體常數 R 的常用單位對照（務必與 P, V 單位一致）
          </div>
          <div class="w-full overflow-x-auto">
            <table class="w-full text-xs text-left border-collapse">
              <thead>
                <tr class="border-b border-stone-200 dark:border-stone-700 text-slate-500 dark:text-stone-400">
                  <th class="py-1.5 pr-3">單位</th>
                  <th class="py-1.5 pr-3">數值</th>
                  <th class="py-1.5">適用情境</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-stone-200/70 dark:divide-stone-800 text-slate-700 dark:text-stone-300">
                <tr>
                  <td class="py-1.5 pr-3 font-mono">L·kPa / (mol·K)</td>
                  <td class="py-1.5 pr-3 font-mono font-bold">8.314</td>
                  <td class="py-1.5">SI 單位制（kPa + L 或 Pa + m³）</td>
                </tr>
                <tr>
                  <td class="py-1.5 pr-3 font-mono">L·atm / (mol·K)</td>
                  <td class="py-1.5 pr-3 font-mono font-bold">0.08206</td>
                  <td class="py-1.5">壓力以 atm 表示時</td>
                </tr>
                <tr>
                  <td class="py-1.5 pr-3 font-mono">J / (mol·K)</td>
                  <td class="py-1.5 pr-3 font-mono font-bold">8.314</td>
                  <td class="py-1.5">動能與分子速率計算（1 J = 1 Pa·m³）</td>
                </tr>
                <tr>
                  <td class="py-1.5 pr-3 font-mono">L·torr / (mol·K)</td>
                  <td class="py-1.5 pr-3 font-mono font-bold">62.36</td>
                  <td class="py-1.5">壓力以 torr 或 mm Hg 表示時</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="mt-2 text-xs text-slate-500 dark:text-stone-400">
            標準溫壓（STP：0 °C = 273.15 K、101.325 kPa = 1 atm）下，1 mol 理想氣體的莫耳體積為 <span class="font-mono font-semibold">{{ STP_MOLAR_VOLUME_L.toFixed(2) }} L</span>。
          </p>
        </div>
      </div>
    </div>

    <!-- Tab 2: Combined Gas Law -->
    <div
      v-else
      class="mt-4 space-y-4"
    >
      <div class="flex flex-wrap gap-2">
        <UButton
          size="xs"
          :color="scenario === 'balloon' ? 'primary' : 'neutral'"
          :variant="scenario === 'balloon' ? 'solid' : 'soft'"
          @click="applyCombinedPreset('balloon')"
        >
          情境 1：高空氣球升空（求 V₂）
        </UButton>
        <UButton
          size="xs"
          :color="scenario === 'aerosol' ? 'primary' : 'neutral'"
          :variant="scenario === 'aerosol' ? 'solid' : 'soft'"
          @click="applyCombinedPreset('aerosol')"
        >
          情境 2：噴霧罐受熱至 450 °C（求 P₂）
        </UButton>
        <UButton
          size="xs"
          :color="scenario === 'scuba' ? 'primary' : 'neutral'"
          :variant="scenario === 'scuba' ? 'solid' : 'soft'"
          @click="applyCombinedPreset('scuba')"
        >
          情境 3：高壓氧氣鋼瓶減壓（求 V₂）
        </UButton>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
            狀態 1（初始）→ 狀態 2（變化後）參數設定
          </div>
          <div class="grid grid-cols-2 gap-3 text-xs">
            <div class="space-y-2">
              <div class="font-semibold text-teal-700 dark:text-teal-300">初始狀態 1</div>
              <div>
                <label class="text-slate-600 dark:text-stone-400">P₁ (kPa)</label>
                <UInput v-model.number="p1Kpa" type="number" step="0.1" size="xs" class="mt-0.5" @update:model-value="emit('complete')" />
              </div>
              <div>
                <label class="text-slate-600 dark:text-stone-400">V₁ (L)</label>
                <UInput v-model.number="v1L" type="number" step="0.1" size="xs" class="mt-0.5" @update:model-value="emit('complete')" />
              </div>
              <div>
                <label class="text-slate-600 dark:text-stone-400">T₁ (°C)</label>
                <UInput v-model.number="t1C" type="number" step="1" size="xs" class="mt-0.5" @update:model-value="emit('complete')" />
              </div>
            </div>
            <div class="space-y-2">
              <div class="font-semibold text-amber-700 dark:text-amber-300">最終狀態 2</div>
              <div>
                <label class="text-slate-600 dark:text-stone-400">P₂ (kPa)</label>
                <UInput v-model.number="p2Kpa" type="number" step="0.1" size="xs" class="mt-0.5" :disabled="combinedSolveFor === 'P2'" @update:model-value="emit('complete')" />
              </div>
              <div>
                <label class="text-slate-600 dark:text-stone-400">V₂ (L)</label>
                <UInput v-model.number="v2L" type="number" step="0.1" size="xs" class="mt-0.5" :disabled="combinedSolveFor === 'V2'" @update:model-value="emit('complete')" />
              </div>
              <div>
                <label class="text-slate-600 dark:text-stone-400">T₂ (°C)</label>
                <UInput v-model.number="t2C" type="number" step="1" size="xs" class="mt-0.5" :disabled="combinedSolveFor === 'T2'" @update:model-value="emit('complete')" />
              </div>
            </div>
          </div>
          <div class="flex flex-wrap gap-1.5 pt-1">
            <span class="text-xs text-slate-500 dark:text-stone-400 self-center">求解目標：</span>
            <UButton
              v-for="opt in (['V2', 'P2', 'T2'] as const)"
              :key="opt"
              size="xs"
              :color="combinedSolveFor === opt ? 'primary' : 'neutral'"
              :variant="combinedSolveFor === opt ? 'solid' : 'soft'"
              @click="combinedSolveFor = opt; emit('complete')"
            >
              {{ opt }}
            </UButton>
          </div>
        </div>

        <div class="lg:col-span-6 min-w-0 flex flex-col justify-between gap-3 rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/50 dark:bg-amber-950/30 p-4">
          <div>
            <div class="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              聯合氣體定律結果（P₁V₁ / T₁ = P₂V₂ / T₂）
            </div>
            <div class="mt-2 font-mono text-2xl font-bold text-amber-900 dark:text-amber-200">
              <template v-if="combinedResult.solvedFor === 'V2'">
                V₂ = {{ combinedResult.v2L.toFixed(2) }} L
              </template>
              <template v-else-if="combinedResult.solvedFor === 'P2'">
                P₂ = {{ combinedResult.p2Kpa.toFixed(1) }} kPa
              </template>
              <template v-else>
                T₂ = {{ combinedResult.t2K.toFixed(1) }} K（{{ gasKelvinToCelsius(combinedResult.t2K).toFixed(1) }} °C）
              </template>
            </div>
          </div>

          <div class="rounded-lg bg-white/80 dark:bg-stone-900/70 p-3 text-xs text-slate-700 dark:text-stone-300 space-y-1">
            <div class="font-semibold">物理直覺檢查：</div>
            <p v-if="scenario === 'balloon'">
              氣球升空時壓力大幅下降（101.3 → 45.6 kPa，推動膨脹），溫度雖下降（295 → 252 K，推動收縮），但壓力降幅遠大於溫度降幅，因此最終體積仍明顯膨脹至約 {{ combinedResult.v2L.toFixed(1) }} L！
            </p>
            <p v-else-if="scenario === 'aerosol'">
              噴霧罐體積固定，溫度從 25 °C（298 K）飆升至 450 °C（723 K）時，絕對溫度增加為 2.43 倍，罐內壓力也同步暴增至 {{ combinedResult.p2Kpa.toFixed(1) }} kPa，這就是噴霧罐不可焚燒的原因。
            </p>
            <p v-else>
              定溫下將高壓鋼瓶內 50 L 氧氣釋放至常壓（101.3 kPa），體積膨脹超過 18 倍，充分展現氣體的高壓儲氣能力。
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
