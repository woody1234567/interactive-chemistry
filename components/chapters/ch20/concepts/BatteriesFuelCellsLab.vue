<script setup lang="ts">
import {
  BATTERY_SYSTEMS,
  calculateSeriesPackVoltage,
  energyDensityToSvgPoint
} from '~/utils/ch20Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedBatteryId = ref('li-ion')
const seriesCount = ref(1)
const liIonMode = ref<'discharge' | 'charge'>('discharge')
const interacted = ref(false)

const battery = computed(
  () => BATTERY_SYSTEMS.find((b) => b.id === selectedBatteryId.value) ?? BATTERY_SYSTEMS[4]!
)

const totalPackVoltage = computed(() =>
  calculateSeriesPackVoltage(battery.value.cellVoltageV, seriesCount.value)
)

function selectBattery(id: string) {
  selectedBatteryId.value = id
  const found = BATTERY_SYSTEMS.find((b) => b.id === id)
  if (found) {
    seriesCount.value = found.typicalCellsInSeries > 12 ? 6 : found.typicalCellsInSeries
  }
  markInteracted()
}

function markInteracted() {
  if (!interacted.value) {
    interacted.value = true
    emit('complete')
  }
}

function resetDefaults() {
  selectedBatteryId.value = 'li-ion'
  seriesCount.value = 1
  liIonMode.value = 'discharge'
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <!-- Header -->
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="success" variant="subtle" size="xs">20-7 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">Commercial Batteries &amp; Fuel Cells</span>
        </div>
        <h2 class="mt-1 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
          商用電池、鋰離子嵌脫與能源密度探索器
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        class="self-start sm:self-auto"
        @click="resetDefaults"
      >
        重設預設值
      </UButton>
    </div>

    <!-- Background Story -->
    <div class="rounded-xl border-l-4 border-emerald-500 bg-emerald-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-emerald-950/30 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
        背景故事 · 為什麼電動車不用便宜耐用的汽車鉛蓄電池？
      </div>
      不同應用對電池的需求截然不同：汽車啟動需要瞬間大電流（鉛蓄電池，6 顆 2 V 串聯成 12 V）；手電筒需要便宜長壽（1.5 V 鹼性電池）；電動車與智慧型手機則需要<strong>高質量能量密度（更輕）</strong>與<strong>高體積能量密度（更小）</strong>的鋰離子電池。至於<strong>氫氣燃料電池</strong>則打破封閉電池框架，只要持續灌入氫氣就能高效發電並只排放純水！
    </div>

    <!-- Battery Selector -->
    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="item in BATTERY_SYSTEMS"
        :key="item.id"
        size="xs"
        :color="selectedBatteryId === item.id ? 'success' : 'neutral'"
        :variant="selectedBatteryId === item.id ? 'solid' : 'outline'"
        @click="selectBattery(item.id)"
      >
        {{ item.nameZh }}
      </UButton>
    </div>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <!-- Left: Energy Density Bubble Chart SVG + Series Pack Calculator -->
      <div class="min-w-0 space-y-4 lg:col-span-6">
        <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 dark:border-stone-800 dark:bg-stone-800/40">
          <div class="mb-1.5 text-xs font-bold text-slate-700 dark:text-stone-200">
            質量能量密度（Wh/kg）vs. 體積能量密度（Wh/L）比較圖（點擊氣泡切換）
          </div>
          <svg viewBox="0 0 360 232" class="h-auto w-full max-w-full select-none" role="img" aria-label="各式電池能量密度比較圖">
            <!-- Axes -->
            <line x1="52" y1="24" x2="52" y2="200" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line x1="52" y1="200" x2="340" y2="200" stroke="var(--chem-svg-axis)" stroke-width="1.5" />

            <!-- Grid lines -->
            <g v-for="yVal in [100, 200, 300, 400]" :key="yVal">
              <line
                x1="52"
                :y1="energyDensityToSvgPoint(0, yVal).y"
                x2="340"
                :y2="energyDensityToSvgPoint(0, yVal).y"
                stroke="var(--chem-svg-grid)"
                stroke-width="1"
              />
              <text
                x="46"
                :y="energyDensityToSvgPoint(0, yVal).y + 4"
                text-anchor="end"
                font-size="10"
                fill="var(--chem-svg-muted)"
              >
                {{ yVal }}
              </text>
            </g>

            <g v-for="xVal in [50, 100, 150, 200, 250]" :key="xVal">
              <text
                :x="energyDensityToSvgPoint(xVal, 0).x"
                y="214"
                text-anchor="middle"
                font-size="10"
                fill="var(--chem-svg-muted)"
              >
                {{ xVal }}
              </text>
            </g>

            <!-- Bubbles -->
            <g
              v-for="item in BATTERY_SYSTEMS"
              :key="item.id"
              class="cursor-pointer"
              @click="selectBattery(item.id)"
            >
              <circle
                :cx="energyDensityToSvgPoint(item.specificEnergyWhKg, item.volumetricEnergyWhL).x"
                :cy="energyDensityToSvgPoint(item.specificEnergyWhKg, item.volumetricEnergyWhL).y"
                :r="selectedBatteryId === item.id ? 20 : 14"
                :fill="item.colorHex"
                :fill-opacity="selectedBatteryId === item.id ? 0.85 : 0.45"
                :stroke="selectedBatteryId === item.id ? 'var(--chem-svg-point-stroke)' : item.colorHex"
                :stroke-width="selectedBatteryId === item.id ? 2.5 : 1.5"
              />
              <text
                :x="energyDensityToSvgPoint(item.specificEnergyWhKg, item.volumetricEnergyWhL).x"
                :y="energyDensityToSvgPoint(item.specificEnergyWhKg, item.volumetricEnergyWhL).y - 22"
                text-anchor="middle"
                font-size="10"
                font-weight="700"
                fill="var(--chem-svg-text)"
              >
                {{ item.nameZh.split('（')[0] }}
              </text>
            </g>

            <!-- Axis titles -->
            <text x="196" y="229" text-anchor="middle" font-size="10" font-weight="700" fill="var(--chem-svg-text)">
              質量能量密度 (Wh/kg) → 更輕量化
            </text>
            <text x="14" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="var(--chem-svg-text)" transform="rotate(-90 14 112)">
              體積能量密度 (Wh/L)
            </text>
          </svg>
        </div>

        <!-- Series Voltage Calculator -->
        <div class="rounded-xl border border-stone-200 bg-stone-50/60 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-2.5">
          <div class="flex items-center justify-between text-xs font-semibold">
            <span class="text-slate-700 dark:text-stone-300">電池串聯數量（Series Cells）</span>
            <span class="font-mono font-bold text-emerald-700 dark:text-emerald-300">
              {{ seriesCount }} 顆串聯 ＝ {{ totalPackVoltage.toFixed(2) }} V
            </span>
          </div>
          <input
            v-model.number="seriesCount"
            type="range"
            min="1"
            max="12"
            step="1"
            class="chem-slider-emerald"
            @input="markInteracted"
          >
          <p class="text-xs text-slate-500 dark:text-stone-400">
            單胞電壓 {{ battery.cellVoltageV.toFixed(2) }} V；將前顆陰極（+）接後顆陽極（−）串聯時，總電壓為各單胞電壓相加。
          </p>
        </div>
      </div>

      <!-- Right: Selected Battery Spec & Li-ion Charge/Discharge Toggle -->
      <div class="min-w-0 space-y-3 lg:col-span-6">
        <div class="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/25 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-base font-extrabold text-slate-900 dark:text-stone-100">
                {{ battery.nameZh }}
              </h3>
              <p class="text-xs text-slate-500 dark:text-stone-400">{{ battery.nameEn }}</p>
            </div>
            <UBadge color="success" variant="soft" size="xs">{{ battery.categoryZh }}</UBadge>
          </div>

          <div class="grid grid-cols-2 gap-2.5 pt-1 text-xs">
            <div class="rounded-lg bg-white/90 p-2.5 dark:bg-stone-900">
              <div class="text-slate-500 dark:text-stone-400">單胞電壓</div>
              <div class="font-mono text-base font-extrabold text-emerald-700 dark:text-emerald-300">
                {{ battery.cellVoltageV.toFixed(2) }} V
              </div>
            </div>
            <div class="rounded-lg bg-white/90 p-2.5 dark:bg-stone-900">
              <div class="text-slate-500 dark:text-stone-400">電解質／隔膜</div>
              <div class="font-semibold text-slate-800 dark:text-stone-200">{{ battery.electrolyteZh }}</div>
            </div>
          </div>

          <div class="space-y-1.5 rounded-lg bg-white/90 p-3 font-mono text-xs dark:bg-stone-900">
            <div><span class="font-bold text-amber-700 dark:text-amber-300">陽極：</span>{{ battery.anodeEq }}</div>
            <div><span class="font-bold text-teal-700 dark:text-teal-300">陰極：</span>{{ battery.cathodeEq }}</div>
            <div class="border-t border-stone-200 pt-1.5 dark:border-stone-700">
              <span class="font-bold text-slate-700 dark:text-stone-200">總反應：</span>{{ battery.overallEq }}
            </div>
          </div>
        </div>

        <!-- Interactive Li-ion Rocking-Chair Mode -->
        <div
          v-if="battery.id === 'li-ion'"
          class="rounded-xl border border-indigo-200 bg-indigo-50/40 p-3.5 dark:border-indigo-900/60 dark:bg-indigo-950/30 space-y-2"
        >
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-bold text-indigo-800 dark:text-indigo-300">
              鋰離子「搖椅式」嵌脫方向模擬
            </span>
            <div class="flex gap-1.5">
              <UButton
                size="xs"
                :color="liIonMode === 'discharge' ? 'primary' : 'neutral'"
                :variant="liIonMode === 'discharge' ? 'solid' : 'outline'"
                @click="liIonMode = 'discharge'; markInteracted()"
              >
                放電（供電）
              </UButton>
              <UButton
                size="xs"
                :color="liIonMode === 'charge' ? 'secondary' : 'neutral'"
                :variant="liIonMode === 'charge' ? 'solid' : 'outline'"
                @click="liIonMode = 'charge'; markInteracted()"
              >
                充電（外加電源）
              </UButton>
            </div>
          </div>
          <p class="text-xs leading-relaxed text-slate-700 dark:text-stone-300">
            <template v-if="liIonMode === 'discharge'">
              <strong>放電時：</strong>Li⁺ 自發由<strong>石墨層間（陽極 −）</strong>經電解質游向 <strong>LiCoO₂（陰極 +）</strong>嵌入，Co 離子被還原，電子經外電路流向手機／馬達作功。
            </template>
            <template v-else>
              <strong>充電時：</strong>外加充電器將電子反向推回石墨，Co 離子被氧化（+3 → +4），Li⁺ 被迫離開 LiCoO₂ 重新嵌入石墨層間儲存能量。
            </template>
          </p>
        </div>

        <div class="rounded-xl border border-stone-200 bg-stone-50/60 p-3.5 text-xs space-y-1.5 dark:border-stone-800 dark:bg-stone-800/40">
          <p class="text-slate-700 dark:text-stone-300">
            <strong class="text-emerald-700 dark:text-emerald-300">工程優勢：</strong>{{ battery.highlightsZh }}
          </p>
          <p class="text-slate-600 dark:text-stone-400">
            <strong class="text-rose-700 dark:text-rose-300">限制與權衡：</strong>{{ battery.limitationsZh }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
