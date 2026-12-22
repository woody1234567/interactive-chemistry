<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import {
  PHASE_DIAGRAM_SUBSTANCES,
  STANDARD_PRESSURE_KPA,
  evaluatePhaseDiagramPoint,
  meltingTempAtPressureC,
  phaseBoundaryPressureKpa,
  type PhaseDiagramSubstance
} from '~/utils/ch11Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const substanceId = ref<PhaseDiagramSubstance['id']>('h2o')
const tempC = ref(25)
const logP = ref(2.0056) // log10(101.3 kPa)
const activeStory = ref('日常生活中的液態水（25 °C, 101.3 kPa）。')

const currentSub = computed(
  () => PHASE_DIAGRAM_SUBSTANCES.find((s) => s.id === substanceId.value) ?? PHASE_DIAGRAM_SUBSTANCES[0]!
)

watch(substanceId, () => {
  const firstPreset = currentSub.value.presets[0]!
  tempC.value = firstPreset.tempC
  logP.value = Math.log10(firstPreset.pressureKpa)
  activeStory.value = firstPreset.story
  emit('complete')
})

const pressureKpa = computed(() => Math.pow(10, logP.value))
const phaseEval = computed(() =>
  evaluatePhaseDiagramPoint(substanceId.value, tempC.value, pressureKpa.value)
)

// SVG coordinate mapping: T [tMinC..tMaxC] -> x 54..376; logP [logPMin..logPMax] -> y 196..20
function mapX(t: number) {
  const sub = currentSub.value
  return 54 + ((t - sub.tMinC) / (sub.tMaxC - sub.tMinC)) * 322
}
function mapY(lp: number) {
  const sub = currentSub.value
  const clamped = Math.max(sub.logPMin, Math.min(sub.logPMax, lp))
  return 196 - ((clamped - sub.logPMin) / (sub.logPMax - sub.logPMin)) * 176
}

// Curves for SVG
const sublimationPath = computed(() => {
  const sub = currentSub.value
  const pts: string[] = []
  const steps = 25
  for (let i = 0; i <= steps; i++) {
    const t = sub.tMinC + (i / steps) * (sub.tripleTempC - sub.tMinC)
    const p = phaseBoundaryPressureKpa(sub, t, 'sublimation')
    const lp = Math.log10(Math.max(1e-4, p))
    if (lp >= sub.logPMin - 0.1) {
      pts.push(`${mapX(t).toFixed(1)},${mapY(lp).toFixed(1)}`)
    }
  }
  pts.push(`${mapX(sub.tripleTempC).toFixed(1)},${mapY(Math.log10(sub.triplePressureKpa)).toFixed(1)}`)
  return pts.join(' ')
})

const vaporizationPath = computed(() => {
  const sub = currentSub.value
  const pts: string[] = []
  const steps = 30
  for (let i = 0; i <= steps; i++) {
    const t = sub.tripleTempC + (i / steps) * (sub.criticalTempC - sub.tripleTempC)
    const p = phaseBoundaryPressureKpa(sub, t, 'vaporization')
    const lp = Math.log10(Math.max(1e-4, p))
    pts.push(`${mapX(t).toFixed(1)},${mapY(lp).toFixed(1)}`)
  }
  return pts.join(' ')
})

const meltingPath = computed(() => {
  const sub = currentSub.value
  const pTop = Math.pow(10, sub.logPMax)
  const tTop = meltingTempAtPressureC(sub, pTop)
  return `${mapX(sub.tripleTempC).toFixed(1)},${mapY(Math.log10(sub.triplePressureKpa)).toFixed(1)} ${mapX(tTop).toFixed(1)},${mapY(sub.logPMax).toFixed(1)}`
})

function applyPreset(preset: PhaseDiagramSubstance['presets'][number]) {
  tempC.value = preset.tempC
  logP.value = Math.log10(preset.pressureKpa)
  activeStory.value = preset.story
  emit('complete')
}

function formatPressure(p: number) {
  if (p >= 1000) return `${(p / 1000).toFixed(2)} MPa`
  if (p >= 1) return `${p.toFixed(1)} kPa`
  return `${p.toFixed(3)} kPa`
}

function resetDefaults() {
  substanceId.value = 'h2o'
  tempC.value = 25
  logP.value = Math.log10(101.3)
  activeStory.value = PHASE_DIAGRAM_SUBSTANCES[0]!.presets[0]!.story
}
</script>

<template>
  <section
    id="sec-phase-diagram"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 溫度與壓力的相態地圖
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          相圖探索器：水、二氧化碳與甲烷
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
        背景故事 · 乾冰為何不會融化？冷凍乾燥與超臨界咖啡的秘密
      </div>
      把純物質在各種溫度與壓力下的平衡狀態繪製在同一張座標圖上，就成了<strong>相圖（Phase Diagram）</strong>。圖上三條曲線交會於<strong>三相點（Triple Point）</strong>，而汽化曲線則終止於<strong>臨界點（Critical Point）</strong>。比較水（H₂O）與二氧化碳（CO₂）的相圖，就能一眼看懂為何常壓下乾冰只會直接昇華、為何冷凍乾燥必須抽真空，以及超臨界 CO₂ 如何在溫和溫度下萃取咖啡因。
    </div>

    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <!-- Controls -->
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div>
          <div class="text-xs font-semibold text-slate-600 dark:text-stone-400 mb-2">
            切換物質相圖
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="sub in PHASE_DIAGRAM_SUBSTANCES"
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
              <span class="font-medium text-slate-700 dark:text-stone-300">溫度（T）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ tempC.toFixed(1) }} °C</span>
            </div>
            <input
              v-model.number="tempC"
              type="range"
              :min="currentSub.tMinC"
              :max="currentSub.tMaxC"
              step="1"
              class="chem-slider"
              @input="activeStory = ''; emit('complete')"
            >
          </div>

          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs mb-1">
              <span class="font-medium text-slate-700 dark:text-stone-300">壓力（對數刻度 P）</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-300">{{ formatPressure(pressureKpa) }}</span>
            </div>
            <input
              v-model.number="logP"
              type="range"
              :min="currentSub.logPMin"
              :max="currentSub.logPMax"
              step="0.05"
              class="chem-slider-amber"
              @input="activeStory = ''; emit('complete')"
            >
          </div>
        </div>

        <div>
          <div class="text-xs font-semibold text-slate-600 dark:text-stone-400 mb-2">
            真實應用情境一鍵定位
          </div>
          <div class="flex flex-wrap gap-1.5">
            <UButton
              v-for="preset in currentSub.presets"
              :key="preset.id"
              size="xs"
              variant="soft"
              color="secondary"
              @click="applyPreset(preset)"
            >
              {{ preset.label }}
            </UButton>
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3.5 space-y-1.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-semibold text-slate-500 dark:text-stone-400">探針所在狀態</span>
            <UBadge
              :color="phaseEval.state === 'solid' ? 'info' : phaseEval.state === 'liquid' ? 'primary' : phaseEval.state === 'gas' ? 'warning' : 'secondary'"
              variant="subtle"
            >
              {{ phaseEval.stateZh }}
            </UBadge>
          </div>
          <p class="text-xs sm:text-sm text-slate-700 dark:text-stone-300 leading-relaxed">
            {{ activeStory || phaseEval.detail }}
          </p>
          <div class="pt-1 text-[11px] font-mono text-slate-500 dark:text-stone-400">
            {{ currentSub.normalTransitionLabel }}
          </div>
        </div>
      </div>

      <!-- Phase Diagram SVG -->
      <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span class="text-xs font-bold text-slate-800 dark:text-stone-200">
            {{ currentSub.nameZh }}（{{ currentSub.formula }}）P–T 相圖（縱軸為對數壓力）
          </span>
          <UBadge :color="currentSub.meltingSlopeNegative ? 'error' : 'neutral'" variant="subtle">
            {{ currentSub.meltingSlopeNegative ? '熔化曲線負斜率（冰密度小於水）' : '熔化曲線正斜率（固態較緻密）' }}
          </UBadge>
        </div>

        <svg
          viewBox="0 0 400 232"
          class="w-full h-auto max-w-full select-none"
          role="img"
          aria-label="物質 P-T 相圖"
        >
          <rect x="0" y="0" width="400" height="232" rx="6" fill="var(--chem-svg-surface)" />

          <!-- Supercritical region highlight -->
          <rect
            :x="mapX(currentSub.criticalTempC)"
            y="20"
            :width="Math.max(0, 376 - mapX(currentSub.criticalTempC))"
            :height="Math.max(0, mapY(Math.log10(currentSub.criticalPressureKpa)) - 20)"
            fill="var(--chem-svg-area-indigo)"
            opacity="0.45"
          />

          <!-- Log pressure gridlines -->
          <g v-for="exp in [currentSub.logPMin, currentSub.logPMin + 1, currentSub.logPMin + 2, currentSub.logPMin + 3, currentSub.logPMin + 4, currentSub.logPMax]" :key="exp">
            <line
              v-if="exp <= currentSub.logPMax"
              x1="54"
              :y1="mapY(exp)"
              x2="376"
              :y2="mapY(exp)"
              stroke="var(--chem-svg-grid)"
            />
            <text
              v-if="exp <= currentSub.logPMax"
              x="48"
              :y="mapY(exp) + 4"
              text-anchor="end"
              font-size="10"
              fill="var(--chem-svg-muted)"
            >
              10^{{ exp }}
            </text>
          </g>

          <!-- 1 atm (101.3 kPa) reference line -->
          <line
            x1="54"
            :y1="mapY(Math.log10(STANDARD_PRESSURE_KPA))"
            x2="376"
            :y2="mapY(Math.log10(STANDARD_PRESSURE_KPA))"
            stroke="var(--chem-svg-muted-slate)"
            stroke-width="1.2"
            stroke-dasharray="4 3"
          />
          <text
            x="374"
            :y="mapY(Math.log10(STANDARD_PRESSURE_KPA)) - 4"
            text-anchor="end"
            font-size="10"
            fill="var(--chem-svg-muted)"
          >
            101.3 kPa (1 atm)
          </text>

          <!-- Axes -->
          <line x1="54" y1="20" x2="54" y2="196" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
          <line x1="54" y1="196" x2="378" y2="196" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
          <text x="215" y="222" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">溫度 (°C)</text>
          <text x="14" y="108" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)" transform="rotate(-90 14 108)">
            壓力 (kPa, log)
          </text>

          <!-- Phase boundary curves -->
          <polyline :points="sublimationPath" fill="none" stroke="#059669" stroke-width="2.5" />
          <polyline :points="meltingPath" fill="none" stroke="#2563eb" stroke-width="2.5" />
          <polyline :points="vaporizationPath" fill="none" stroke="#e11d48" stroke-width="2.5" />

          <!-- Region labels -->
          <text x="86" y="72" font-size="12" font-weight="700" fill="var(--chem-svg-sky-text)">固態</text>
          <text :x="mapX((currentSub.tripleTempC + currentSub.criticalTempC) / 2) - 10" y="54" font-size="12" font-weight="700" fill="var(--chem-svg-teal-text)">
            液態
          </text>
          <text x="300" y="176" font-size="12" font-weight="700" fill="var(--chem-svg-amber-text)">氣態</text>
          <text
            v-if="376 - mapX(currentSub.criticalTempC) > 36"
            :x="mapX(currentSub.criticalTempC) + 8"
            y="36"
            font-size="10"
            font-weight="700"
            fill="var(--chem-svg-indigo-text)"
          >
            超臨界流體
          </text>

          <!-- Triple point & Critical point markers -->
          <circle
            :cx="mapX(currentSub.tripleTempC)"
            :cy="mapY(Math.log10(currentSub.triplePressureKpa))"
            r="4.5"
            fill="#059669"
            stroke="var(--chem-svg-point-stroke)"
            stroke-width="1.5"
          />
          <text
            :x="mapX(currentSub.tripleTempC) + 7"
            :y="mapY(Math.log10(currentSub.triplePressureKpa)) + 14"
            font-size="10"
            font-weight="700"
            fill="var(--chem-svg-emerald-text)"
          >
            三相點 T
          </text>

          <circle
            :cx="mapX(currentSub.criticalTempC)"
            :cy="mapY(Math.log10(currentSub.criticalPressureKpa))"
            r="4.5"
            fill="#e11d48"
            stroke="var(--chem-svg-point-stroke)"
            stroke-width="1.5"
          />
          <text
            :x="mapX(currentSub.criticalTempC) - 4"
            :y="mapY(Math.log10(currentSub.criticalPressureKpa)) + 15"
            text-anchor="end"
            font-size="10"
            font-weight="700"
            fill="var(--chem-svg-rose-text)"
          >
            臨界點 C
          </text>

          <!-- Interactive cursor -->
          <circle
            :cx="mapX(tempC)"
            :cy="mapY(logP)"
            r="6.5"
            fill="#d97706"
            stroke="var(--chem-svg-point-stroke)"
            stroke-width="2"
          />
        </svg>

        <div class="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 dark:text-stone-400">
          <div>
            <strong class="text-emerald-700 dark:text-emerald-300">三相點 T</strong>：{{ currentSub.tripleTempC }} °C，{{ currentSub.triplePressureKpa }} kPa
          </div>
          <div>
            <strong class="text-rose-700 dark:text-rose-300">臨界點 C</strong>：{{ currentSub.criticalTempC }} °C，{{ (currentSub.criticalPressureKpa / 1000).toFixed(2) }} MPa
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
