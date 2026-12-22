<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import {
  CRITICAL_CONSTANTS,
  HEATING_CURVE_SUBSTANCES,
  PHASE_CHANGE_ENTHALPIES,
  calculateHeatingCurve,
  getStateAtHeatAdded,
  type HeatingCurveSubstance
} from '~/utils/ch11Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const substanceId = ref<HeatingCurveSubstance['id']>('water')
const moles = ref(1.0)
const startTempC = ref(-25)
const endTempC = ref(125)
const heatProgressPct = ref(65)

watch(substanceId, (nextId) => {
  const sub = HEATING_CURVE_SUBSTANCES.find((s) => s.id === nextId) ?? HEATING_CURVE_SUBSTANCES[0]!
  startTempC.value = sub.defaultStartC
  endTempC.value = sub.defaultEndC
  heatProgressPct.value = 65
  emit('complete')
})

const curve = computed(() =>
  calculateHeatingCurve(substanceId.value, moles.value, startTempC.value, endTempC.value)
)

const currentHeatKJ = computed(() => (heatProgressPct.value / 100) * curve.value.totalHeatKJ)
const snapshot = computed(() => getStateAtHeatAdded(curve.value, currentHeatKJ.value))

// SVG coordinates: heat 0..totalHeatKJ -> x 52..376; temp min..max -> y 192..24
const yMin = computed(() => Math.min(curve.value.substance.minTempC, startTempC.value - 10))
const yMax = computed(() => Math.max(curve.value.substance.maxTempC, endTempC.value + 10))

function mapX(heatKJ: number) {
  const maxH = Math.max(0.1, curve.value.totalHeatKJ)
  return 52 + (heatKJ / maxH) * 324
}

function mapY(tempC: number) {
  const span = Math.max(10, yMax.value - yMin.value)
  return 192 - ((tempC - yMin.value) / span) * 168
}

function resetDefaults() {
  substanceId.value = 'water'
  moles.value = 1.0
  startTempC.value = -25
  endTempC.value = 125
  heatProgressPct.value = 65
}
</script>

<template>
  <section
    id="sec-heating-curve"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 相變能量與加熱曲線
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          相變焓、加熱曲線與臨界點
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
        背景故事 · 泳池上岸的涼意與持續加熱卻不升溫的沸水
      </div>
      剛離開泳池時覺得特別冷，是因為皮膚上的水滴蒸發時吸收了大量<strong>汽化熱（ΔH<sub>vap</sub>）</strong>；而當我們用固定火力加熱一塊冰塊時，在 0 °C 融化與 100 °C 沸騰的過程中，溫度計竟然完全停住不動！因為這段時間加入的熱能並非用來提高分子動能，而是全部用來<strong>克服分子間吸引力</strong>。
    </div>

    <!-- Interactive Heating Curve Simulator -->
    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div>
          <div class="text-xs font-semibold text-slate-600 dark:text-stone-400 mb-2">
            選擇加熱物質
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="sub in HEATING_CURVE_SUBSTANCES"
              :key="sub.id"
              size="xs"
              :color="substanceId === sub.id ? 'primary' : 'neutral'"
              :variant="substanceId === sub.id ? 'solid' : 'outline'"
              @click="substanceId = sub.id"
            >
              {{ sub.nameZh }} ({{ sub.formula }})
            </UButton>
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-3.5 space-y-3">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs mb-1">
              <span class="font-medium text-slate-700 dark:text-stone-300">樣品莫耳數（n）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">
                {{ moles.toFixed(2) }} mol（{{ curve.massG.toFixed(1) }} g）
              </span>
            </div>
            <input
              v-model.number="moles"
              type="range"
              min="0.25"
              max="3"
              step="0.25"
              class="chem-slider"
              @input="emit('complete')"
            >
          </div>

          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs mb-1">
              <span class="font-medium text-slate-700 dark:text-stone-300">加熱進度探針</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-300">
                已加入 {{ snapshot.heatKJ.toFixed(2) }} / {{ curve.totalHeatKJ.toFixed(2) }} kJ
              </span>
            </div>
            <input
              v-model.number="heatProgressPct"
              type="range"
              min="0"
              max="100"
              step="1"
              class="chem-slider-amber"
              @input="emit('complete')"
            >
          </div>
        </div>

        <!-- Live State KPI -->
        <div class="grid grid-cols-2 gap-2.5">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">當前溫度</div>
            <div class="text-lg font-bold font-mono text-slate-900 dark:text-stone-100">
              {{ snapshot.tempC.toFixed(1) }} °C
            </div>
          </div>
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">區段與狀態</div>
            <div class="text-sm font-bold text-teal-700 dark:text-teal-300 mt-0.5">
              {{ snapshot.segmentId }} · {{ snapshot.phaseDesc }}
            </div>
          </div>
        </div>

        <!-- Segment Breakdown -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-3 space-y-1.5">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200 mb-1">
            各區段焓變拆解（總計 ΔH = {{ curve.totalHeatKJ.toFixed(2) }} kJ）
          </div>
          <div
            v-for="seg in curve.segments"
            :key="seg.id"
            class="flex items-center justify-between text-xs px-2 py-1 rounded-md"
            :class="snapshot.segmentId === seg.id ? 'bg-teal-100/70 dark:bg-teal-900/50 font-semibold text-teal-900 dark:text-teal-200' : 'text-slate-600 dark:text-stone-400'"
          >
            <span>{{ seg.label }}</span>
            <span class="font-mono">{{ seg.deltaHKJ.toFixed(2) }} kJ</span>
          </div>
        </div>
      </div>

      <!-- SVG Heating Curve -->
      <div class="lg:col-span-7 min-w-0 space-y-4">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span class="text-xs font-bold text-slate-800 dark:text-stone-200">
              {{ curve.substance.nameZh }}（{{ curve.substance.formula }}）定壓加熱曲線
            </span>
            <UBadge :color="snapshot.isPlateau ? 'error' : 'primary'" variant="subtle">
              {{ snapshot.isPlateau ? '等溫相變平台（破壞分子間作用力）' : '單相升溫斜線（提高粒子動能）' }}
            </UBadge>
          </div>

          <svg
            viewBox="0 0 400 225"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="定壓加熱曲線動態圖"
          >
            <rect x="0" y="0" width="400" height="225" rx="6" fill="var(--chem-svg-surface)" />

            <!-- Horizontal reference lines for mp and bp -->
            <line
              x1="52"
              :y1="mapY(curve.substance.mpC)"
              x2="376"
              :y2="mapY(curve.substance.mpC)"
              stroke="var(--chem-svg-grid)"
              stroke-dasharray="4 3"
            />
            <text
              x="46"
              :y="mapY(curve.substance.mpC) + 4"
              text-anchor="end"
              font-size="11"
              fill="var(--chem-svg-muted)"
            >
              {{ curve.substance.mpC.toFixed(0) }}°
            </text>

            <line
              x1="52"
              :y1="mapY(curve.substance.bpC)"
              x2="376"
              :y2="mapY(curve.substance.bpC)"
              stroke="var(--chem-svg-grid)"
              stroke-dasharray="4 3"
            />
            <text
              x="46"
              :y="mapY(curve.substance.bpC) + 4"
              text-anchor="end"
              font-size="11"
              fill="var(--chem-svg-muted)"
            >
              {{ curve.substance.bpC.toFixed(0) }}°
            </text>

            <!-- Axes -->
            <line x1="52" y1="18" x2="52" y2="192" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line x1="52" y1="192" x2="380" y2="192" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <text x="216" y="216" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
              加入熱量（kJ）
            </text>
            <text x="14" y="106" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)" transform="rotate(-90 14 106)">
              溫度 (°C)
            </text>

            <!-- Segments -->
            <line
              v-for="seg in curve.segments"
              :key="seg.id"
              :x1="mapX(seg.startHeatKJ)"
              :y1="mapY(seg.startTempC)"
              :x2="mapX(seg.endHeatKJ)"
              :y2="mapY(seg.endTempC)"
              :stroke="seg.isPhaseChange ? '#e11d48' : '#0d9488'"
              stroke-width="3"
              stroke-linecap="round"
            />

            <!-- Key points A..F -->
            <g v-for="pt in curve.points" :key="pt.label">
              <circle
                :cx="mapX(pt.heatKJ)"
                :cy="mapY(pt.tempC)"
                r="3.5"
                fill="var(--chem-svg-axis)"
              />
              <text
                :x="mapX(pt.heatKJ)"
                :y="mapY(pt.tempC) - 8"
                text-anchor="middle"
                font-size="11"
                font-weight="700"
                fill="var(--chem-svg-text)"
              >
                {{ pt.label }}
              </text>
            </g>

            <!-- Active probe dot -->
            <line
              :x1="mapX(snapshot.heatKJ)"
              :y1="mapY(snapshot.tempC)"
              :x2="mapX(snapshot.heatKJ)"
              y2="192"
              stroke="#d97706"
              stroke-width="1.5"
              stroke-dasharray="3 3"
            />
            <circle
              :cx="mapX(snapshot.heatKJ)"
              :cy="mapY(snapshot.tempC)"
              r="6"
              fill="#d97706"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="2"
            />
          </svg>

          <p class="mt-2 text-xs text-slate-600 dark:text-stone-400">
            注意紅線 <strong>DE（汽化平台）遠長於 BC（熔化平台）</strong>：液體變氣體必須幾乎完全切斷所有分子間吸引力，因此 ΔH<sub>vap</sub> 遠大於 ΔH<sub>fus</sub>；另外根據黑斯定律，昇華焓永遠滿足 <strong>ΔH<sub>sub</sub> = ΔH<sub>fus</sub> + ΔH<sub>vap</sub></strong>。
          </p>
        </div>

        <!-- Enthalpy Comparison & Critical Constants -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-3">
            <div class="text-xs font-bold text-slate-800 dark:text-stone-200 mb-2">
              常見物質相變焓比較（kJ/mol）
            </div>
            <div class="w-full overflow-x-auto">
              <table class="w-full text-left text-xs border-collapse">
                <thead class="text-slate-500 dark:text-stone-400 border-b border-stone-200 dark:border-stone-700">
                  <tr>
                    <th class="py-1 pr-2">物質</th>
                    <th class="py-1 px-1.5">ΔH<sub>fus</sub></th>
                    <th class="py-1 px-1.5">ΔH<sub>vap</sub></th>
                    <th class="py-1 pl-1.5">ΔH<sub>sub</sub></th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-stone-200 dark:divide-stone-800 text-slate-700 dark:text-stone-300 font-mono">
                  <tr v-for="row in PHASE_CHANGE_ENTHALPIES" :key="row.formula">
                    <td class="py-1 pr-2 font-sans font-medium">{{ row.nameZh }}</td>
                    <td class="py-1 px-1.5">{{ row.deltaHfusKJ }}</td>
                    <td class="py-1 px-1.5 text-rose-700 dark:text-rose-300 font-semibold">{{ row.deltaHvapKJ }}</td>
                    <td class="py-1 pl-1.5">{{ row.deltaHsubKJ }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-3">
            <div class="text-xs font-bold text-slate-800 dark:text-stone-200 mb-2">
              臨界溫度（T<sub>c</sub>）與臨界壓力（P<sub>c</sub>）
            </div>
            <div class="w-full overflow-x-auto">
              <table class="w-full text-left text-xs border-collapse">
                <thead class="text-slate-500 dark:text-stone-400 border-b border-stone-200 dark:border-stone-700">
                  <tr>
                    <th class="py-1 pr-2">物質</th>
                    <th class="py-1 px-1.5">T<sub>c</sub> (K)</th>
                    <th class="py-1 pl-1.5">P<sub>c</sub> (MPa)</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-stone-200 dark:divide-stone-800 text-slate-700 dark:text-stone-300 font-mono">
                  <tr v-for="row in CRITICAL_CONSTANTS.slice(0, 5)" :key="row.formula">
                    <td class="py-1 pr-2 font-sans font-medium">{{ row.nameZh }} ({{ row.formula }})</td>
                    <td class="py-1 px-1.5 text-teal-700 dark:text-teal-300">{{ row.tcK }}</td>
                    <td class="py-1 pl-1.5">{{ row.pcMPa }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
