<script setup lang="ts">
import {
  estimateOceanAcidification,
  getDissolvedO2SaturationPpm
} from '~/utils/ch18Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const waterTempC = ref(20)
const wasteLoadPct = ref(25) // 0–100% biodegradable / N-P nutrient demand
const oceanCo2Ppm = ref(400)

const satDoPpm = computed(() => getDissolvedO2SaturationPpm(waterTempC.value))
const actualDoPpm = computed(() => Math.max(0.2, satDoPpm.value * (1 - wasteLoadPct.value / 115)))
const isAerobic = computed(() => actualDoPpm.value >= 2.0)
const fishSafe = computed(() => actualDoPpm.value >= 5.0)

const oceanState = computed(() => estimateOceanAcidification(oceanCo2Ppm.value))

function notify() {
  emit('complete')
}

function resetAll() {
  waterTempC.value = 20
  wasteLoadPct.value = 25
  oceanCo2Ppm.value = 400
}
</script>

<template>
  <section
    id="sec-water-quality-ocean"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          互動實驗 7 · 水質生態與海洋化學
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          溶氧（DO）、優養化與海洋酸化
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

    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
        背景故事 · 綠成一片的池塘其實在「窒息」，海洋吸收 CO₂ 也有代價
      </div>
      在 20 °C 與 101.3 kPa 下，飽和清水的溶氧（Dissolved Oxygen, DO）大約只有 <strong>9 ppm</strong>，而冷水魚類至少需要 <strong>5 ppm</strong> 才能生存。當生活污水與含氮、磷肥料湧入湖泊時，藻類先暴增再大量死亡腐敗（<strong>優養化 Eutrophication</strong>），把水中氧氣吃光；同時，海洋雖幫人類吸收了三成至五成的 CO₂ 排放，卻讓碳酸濃度上升、pH 下探，威脅珊瑚與貝類的碳酸鈣外殼。
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
      <!-- Left: DO & Eutrophication -->
      <div class="min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">溶氧（DO）與優養化模擬</h3>
          <UBadge :color="fishSafe ? 'success' : isAerobic ? 'warning' : 'error'" variant="subtle" size="sm">
            {{ fishSafe ? '適合魚類存活' : isAerobic ? '低氧警戒' : '厭氧腐敗惡臭' }}
          </UBadge>
        </div>

        <div class="space-y-3">
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-stone-300">
              <span>水溫（升溫會降低 O₂ 溶解度）</span>
              <span class="font-mono">{{ waterTempC }} °C</span>
            </div>
            <USlider v-model="waterTempC" :min="0" :max="40" :step="1" color="secondary" @update:model-value="notify" />
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-stone-300">
              <span>需氧有機物／氮磷肥負荷</span>
              <span class="font-mono">{{ wasteLoadPct }}%</span>
            </div>
            <USlider v-model="wasteLoadPct" :min="0" :max="100" :step="5" color="error" @update:model-value="notify" />
          </div>
        </div>

        <!-- DO Gauge bar -->
        <div class="space-y-1.5">
          <div class="flex justify-between text-xs font-semibold">
            <span class="text-slate-600 dark:text-stone-400">預估溶氧：<strong class="font-mono text-slate-900 dark:text-stone-100">{{ actualDoPpm.toFixed(1) }} ppm</strong></span>
            <span class="text-slate-500 dark:text-stone-400">該溫飽和值：{{ satDoPpm.toFixed(1) }} ppm</span>
          </div>
          <div class="relative w-full h-5 rounded-full bg-stone-200 dark:bg-stone-700 overflow-hidden">
            <div
              class="h-full transition-all duration-300"
              :class="fishSafe ? 'bg-emerald-500' : isAerobic ? 'bg-amber-500' : 'bg-rose-600'"
              :style="{ width: `${Math.min(100, (actualDoPpm / 15) * 100)}%` }"
            />
            <!-- 5 ppm fish threshold line -->
            <div class="absolute top-0 bottom-0 w-0.5 bg-slate-900 dark:bg-white" :style="{ left: `${(5 / 15) * 100}%` }" title="5 ppm 魚類生存門檻" />
          </div>
          <div class="text-xs text-slate-500 dark:text-stone-400">垂直標線為冷水魚類最低生存門檻（5 ppm）。</div>
        </div>

        <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-3 text-xs space-y-1">
          <div class="font-bold" :class="isAerobic ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'">
            {{ isAerobic ? '好氧細菌分解產物（Aerobic）' : '厭氧細菌分解產物（Anaerobic）' }}
          </div>
          <div class="font-mono text-slate-700 dark:text-stone-300">
            {{ isAerobic ? 'CO₂, HCO₃⁻, H₂O, NO₃⁻, SO₄²⁻, PO₄³⁻' : 'CH₄, NH₃, H₂S（臭雞蛋味）, PH₃' }}
          </div>
        </div>
      </div>

      <!-- Right: Ocean Acidification -->
      <div class="min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">海洋酸化與珊瑚鈣化平衡</h3>
          <UBadge
            :color="oceanState.riskLevel === 'healthy' ? 'success' : oceanState.riskLevel === 'caution' ? 'warning' : 'error'"
            variant="subtle"
            size="sm"
          >
            {{ oceanState.riskLevel === 'healthy' ? '穩定' : oceanState.riskLevel === 'caution' ? '酸化警戒' : '嚴重威脅' }}
          </UBadge>
        </div>

        <div class="space-y-1.5">
          <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-stone-300">
            <span>大氣 CO₂ 濃度</span>
            <span class="font-mono text-teal-700 dark:text-teal-400">{{ oceanCo2Ppm }} ppm</span>
          </div>
          <USlider v-model="oceanCo2Ppm" :min="280" :max="900" :step="10" color="primary" @update:model-value="notify" />
          <div class="flex flex-wrap gap-2">
            <UButton size="xs" variant="soft" color="neutral" label="工業前 (280)" @click="oceanCo2Ppm = 280; notify()" />
            <UButton size="xs" variant="soft" color="primary" label="現今 (~400)" @click="oceanCo2Ppm = 400; notify()" />
            <UButton size="xs" variant="soft" color="warning" label="未來預測 (650)" @click="oceanCo2Ppm = 650; notify()" />
            <UButton size="xs" variant="soft" color="error" label="高排放 (850)" @click="oceanCo2Ppm = 850; notify()" />
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">預估表層海水 pH</div>
            <div class="text-xl font-bold font-mono text-teal-700 dark:text-teal-400 mt-0.5">
              {{ oceanState.pH.toFixed(2) }}
            </div>
            <div class="text-xs text-slate-500 dark:text-stone-400">正常範圍 8.0–8.3</div>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">相對 CO₃²⁻ 可用率</div>
            <div class="text-xl font-bold font-mono text-rose-700 dark:text-rose-400 mt-0.5">
              {{ oceanState.relativeCarbonatePct.toFixed(0) }}%
            </div>
            <div class="text-xs text-slate-500 dark:text-stone-400">相對工業前基準</div>
          </div>
        </div>

        <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-3 text-xs font-mono space-y-1 text-slate-700 dark:text-stone-300">
          <div>① CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻</div>
          <div>② CO₃²⁻ + H⁺ ⇌ HCO₃⁻（消耗碳酸根）</div>
          <div class="text-rose-700 dark:text-rose-400 font-bold">③ CaCO₃(s) ⇌ Ca²⁺ + CO₃²⁻（平衡右移，外殼溶解）</div>
          <div class="text-slate-500 dark:text-stone-400 font-sans pt-0.5">K<sub>sp</sub>(CaCO₃) = 4.5 × 10⁻⁹</div>
        </div>
      </div>
    </div>

    <UAlert
      color="warning"
      variant="subtle"
      icon="i-lucide-droplets"
      title="地下水污染風險：水力壓裂（Fracking）"
      description="開採頁岩氣時將數百萬公升含砂與添加劑的高壓水體注入岩層，可能造成廢水池滲漏、裂隙連通導致石油或硫化氫污染含水層，同時伴隨甲烷逸散（部分研究估計占產量 6–12%）。"
    />
  </section>
</template>
