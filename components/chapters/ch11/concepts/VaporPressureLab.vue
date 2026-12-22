<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  STANDARD_PRESSURE_KPA,
  VAPOR_PRESSURE_LIQUIDS,
  boilingPointAtPressureKpa,
  clausiusClapeyronDeltaHvap,
  kineticEnergyDensity,
  vaporPressureAtTempC
} from '~/utils/ch11Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const externalPressureKpa = ref(101.3)
const keTempC = ref(60)

// Two-point Clausius-Clapeyron interactive calculator (default: Octane)
const ccP1 = ref(1.86)
const ccT1 = ref(25)
const ccP2 = ref(19.3)
const ccT2 = ref(75)

const calculatedDeltaHvap = computed(() => {
  if (ccP1.value <= 0 || ccP2.value <= 0 || ccT1.value === ccT2.value) return 0
  return clausiusClapeyronDeltaHvap(ccP1.value, ccT1.value, ccP2.value, ccT2.value)
})

const boilingPoints = computed(() =>
  VAPOR_PRESSURE_LIQUIDS.map((liq) => ({
    ...liq,
    bpAtExtP: boilingPointAtPressureKpa(liq.id, externalPressureKpa.value)
  }))
)

// Vapor pressure curve SVG coordinates: T 0..110 °C -> x 48..376, P 0..130 kPa -> y 192..22
function mapVpX(tC: number) {
  return 48 + (tC / 110) * 328
}
function mapVpY(pKpa: number) {
  return 192 - (Math.min(130, Math.max(0, pKpa)) / 130) * 170
}

const vpCurvePaths = computed(() =>
  VAPOR_PRESSURE_LIQUIDS.map((liq) => {
    const pts: string[] = []
    for (let t = 0; t <= 110; t += 2) {
      const p = vaporPressureAtTempC(liq.id, t)
      if (p <= 132) {
        pts.push(`${mapVpX(t).toFixed(1)},${mapVpY(p).toFixed(1)}`)
      }
    }
    return {
      ...liq,
      points: pts.join(' ')
    }
  })
)

// Kinetic energy curve SVG (x: 0..6 -> 20..280, y: 0..0.4 -> 115..18)
const escapeThresholdKE = 2.6
const keCurveLow = computed(() => {
  const pts: string[] = []
  for (let ke = 0; ke <= 6; ke += 0.15) {
    const x = 20 + (ke / 6) * 260
    const y = 115 - kineticEnergyDensity(ke, 293.15) * 230
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`)
  }
  return pts.join(' ')
})
const keCurveHigh = computed(() => {
  const tK = keTempC.value + 273.15
  const pts: string[] = []
  for (let ke = 0; ke <= 6; ke += 0.15) {
    const x = 20 + (ke / 6) * 260
    const y = 115 - kineticEnergyDensity(ke, tK) * 230
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`)
  }
  return pts.join(' ')
})
const keShadedTail = computed(() => {
  const tK = keTempC.value + 273.15
  const xStart = 20 + (escapeThresholdKE / 6) * 260
  const pts: string[] = [`${xStart.toFixed(1)},115`]
  for (let ke = escapeThresholdKE; ke <= 6; ke += 0.15) {
    const x = 20 + (ke / 6) * 260
    const y = 115 - kineticEnergyDensity(ke, tK) * 230
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`)
  }
  pts.push('280,115')
  return pts.join(' ')
})

function setPressurePreset(p: number) {
  externalPressureKpa.value = p
  emit('complete')
}

function resetDefaults() {
  externalPressureKpa.value = 101.3
  keTempC.value = 60
  ccP1.value = 1.86
  ccT1.value = 25
  ccP2.value = 19.3
  ccT2.value = 75
}
</script>

<template>
  <section
    id="sec-vapor-pressure"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 動態平衡與沸點調控
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          蒸氣壓、沸點與克勞修斯–克拉佩龍方程式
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
        背景故事 · 為什麼高山上煮水泡不開濃茶，而壓力鍋卻能快速燉爛牛肉？
      </div>
      在密閉容器中，液體表面分子不斷蒸發、氣相分子也不斷撞回液面凝結，當兩者速率相等時便達成<strong>動態平衡（Dynamic Equilibrium）</strong>，此時蒸氣產生的壓力即為<strong>蒸氣壓（Vapor Pressure）</strong>。當液體蒸氣壓剛好等於「外界大氣壓」時就會沸騰！因此改變外界氣壓，就能直接改變液體的沸點。
    </div>

    <!-- Vapor Pressure vs Temperature Interactive Chart -->
    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-3.5 space-y-3">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs mb-1">
              <span class="font-medium text-slate-700 dark:text-stone-300">外界壓力（P<sub>ext</sub>）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">
                {{ externalPressureKpa.toFixed(1) }} kPa
              </span>
            </div>
            <input
              v-model.number="externalPressureKpa"
              type="range"
              min="25"
              max="125"
              step="0.5"
              class="chem-slider"
              @input="emit('complete')"
            >
          </div>

          <div class="flex flex-wrap gap-1.5">
            <UButton size="xs" variant="soft" color="secondary" @click="setPressurePreset(50)">
              真空抽氣 (50 kPa)
            </UButton>
            <UButton size="xs" variant="soft" color="secondary" @click="setPressurePreset(80)">
              室溫煮乙醚 (80 kPa)
            </UButton>
            <UButton size="xs" variant="soft" color="secondary" @click="setPressurePreset(84.3)">
              高山城市 (84.3 kPa)
            </UButton>
            <UButton size="xs" variant="soft" color="primary" @click="setPressurePreset(101.3)">
              海平面 (101.3 kPa)
            </UButton>
            <UButton size="xs" variant="soft" color="error" @click="setPressurePreset(122)">
              壓力鍋增壓 (122 kPa)
            </UButton>
          </div>
        </div>

        <!-- Live Boiling Points Table -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3 space-y-2">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
            在 {{ externalPressureKpa.toFixed(1) }} kPa 下各液體的沸點
          </div>
          <div
            v-for="liq in boilingPoints"
            :key="liq.id"
            class="flex items-center justify-between text-xs py-1 border-b last:border-b-0 border-stone-100 dark:border-stone-800"
          >
            <span class="flex items-center gap-2 font-medium text-slate-700 dark:text-stone-300">
              <span class="inline-block h-2.5 w-2.5 rounded-full" :style="{ backgroundColor: liq.colorHex }" />
              {{ liq.nameZh }}
            </span>
            <span class="font-mono font-bold text-slate-900 dark:text-stone-100">
              {{ liq.bpAtExtP.toFixed(1) }} °C
            </span>
          </div>
        </div>

        <!-- Kinetic Energy Distribution Mini-SVG -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs mb-1.5">
            <span class="font-bold text-slate-800 dark:text-stone-200">升溫如何增加逃逸分子比例？</span>
            <span class="font-mono text-amber-700 dark:text-amber-300">{{ keTempC }} °C</span>
          </div>
          <input
            v-model.number="keTempC"
            type="range"
            min="20"
            max="100"
            step="5"
            class="chem-slider-amber mb-2"
            @input="emit('complete')"
          >
          <svg
            viewBox="0 0 300 132"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="液體表面分子動能分布曲線"
          >
            <rect x="0" y="0" width="300" height="132" rx="6" fill="var(--chem-svg-surface)" />
            <polygon :points="keShadedTail" fill="var(--chem-svg-area-rose)" opacity="0.7" />
            <polyline :points="keCurveLow" fill="none" stroke="#0d9488" stroke-width="1.8" stroke-dasharray="4 2" />
            <polyline :points="keCurveHigh" fill="none" stroke="#e11d48" stroke-width="2.2" />
            <line
              :x1="20 + (escapeThresholdKE / 6) * 260"
              y1="16"
              :x2="20 + (escapeThresholdKE / 6) * 260"
              y2="115"
              stroke="var(--chem-svg-axis)"
              stroke-dasharray="3 3"
            />
            <line x1="20" y1="115" x2="285" y2="115" stroke="var(--chem-svg-axis)" stroke-width="1.2" />
            <text :x="24 + (escapeThresholdKE / 6) * 260" y="28" font-size="10" font-weight="600" fill="var(--chem-svg-rose-text)">
              逃逸門檻動能
            </text>
            <text x="150" y="128" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">
              分子動能（陰影面積＝可蒸發分子比例）
            </text>
          </svg>
        </div>
      </div>

      <!-- Main Vapor Pressure Curve SVG + Clausius-Clapeyron -->
      <div class="lg:col-span-7 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200 mb-2">
            四種液體的蒸氣壓–溫度曲線（虛線＝外界壓力 {{ externalPressureKpa.toFixed(1) }} kPa）
          </div>
          <svg
            viewBox="0 0 400 225"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="四種液體蒸氣壓與溫度曲線圖"
          >
            <rect x="0" y="0" width="400" height="225" rx="6" fill="var(--chem-svg-surface)" />

            <!-- Grid -->
            <g v-for="p in [0, 30, 60, 90, 120]" :key="p">
              <line x1="48" :y1="mapVpY(p)" x2="376" :y2="mapVpY(p)" stroke="var(--chem-svg-grid)" />
              <text x="42" :y="mapVpY(p) + 4" text-anchor="end" font-size="11" fill="var(--chem-svg-muted)">{{ p }}</text>
            </g>
            <g v-for="t in [0, 20, 40, 60, 80, 100]" :key="t">
              <line :x1="mapVpX(t)" y1="22" :x2="mapVpX(t)" y2="192" stroke="var(--chem-svg-grid)" />
              <text :x="mapVpX(t)" y="206" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">{{ t }}</text>
            </g>

            <!-- Normal 101.3 kPa reference -->
            <line
              x1="48"
              :y1="mapVpY(STANDARD_PRESSURE_KPA)"
              x2="376"
              :y2="mapVpY(STANDARD_PRESSURE_KPA)"
              stroke="var(--chem-svg-muted-slate)"
              stroke-dasharray="2 3"
            />

            <!-- External pressure horizontal line -->
            <line
              x1="48"
              :y1="mapVpY(externalPressureKpa)"
              x2="376"
              :y2="mapVpY(externalPressureKpa)"
              stroke="#0d9488"
              stroke-width="2"
              stroke-dasharray="5 3"
            />

            <!-- Axes -->
            <line x1="48" y1="20" x2="48" y2="192" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line x1="48" y1="192" x2="378" y2="192" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <text x="212" y="220" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">溫度 (°C)</text>
            <text x="14" y="108" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)" transform="rotate(-90 14 108)">
              蒸氣壓 (kPa)
            </text>

            <!-- Curves -->
            <polyline
              v-for="curve in vpCurvePaths"
              :key="curve.id"
              :points="curve.points"
              fill="none"
              :stroke="curve.colorHex"
              stroke-width="2.4"
            />

            <!-- Intersection boiling-point dots -->
            <g v-for="liq in boilingPoints" :key="liq.id">
              <circle
                v-if="liq.bpAtExtP >= 0 && liq.bpAtExtP <= 110"
                :cx="mapVpX(liq.bpAtExtP)"
                :cy="mapVpY(externalPressureKpa)"
                r="5"
                :fill="liq.colorHex"
                stroke="var(--chem-svg-point-stroke)"
                stroke-width="1.5"
              />
            </g>

            <!-- Legend labels -->
            <text x="122" y="38" font-size="11" font-weight="700" fill="#e11d48">乙醚</text>
            <text x="255" y="42" font-size="11" font-weight="700" fill="#d97706">乙醇</text>
            <text x="336" y="42" font-size="11" font-weight="700" fill="#0d9488">水</text>
            <text x="326" y="176" font-size="11" font-weight="700" fill="#6366f1">乙二醇</text>
          </svg>
        </div>

        <!-- Clausius-Clapeyron Two-Point Calculator -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-bold text-slate-800 dark:text-stone-200">
              克勞修斯–克拉佩龍雙點計算器（Clausius–Clapeyron）
            </span>
            <UBadge color="primary" variant="subtle">
              ln(P₁ / P₂) = −(ΔH<sub>vap</sub> / R)(1/T₁ − 1/T₂)
            </UBadge>
          </div>
          <p class="text-xs text-slate-600 dark:text-stone-400">
            將 ln P 對 1/T 作圖可得斜率為 −ΔH<sub>vap</sub> / R 的直線。輸入任兩組蒸氣壓與溫度（預設為汽油成分辛烷），即時推算莫耳汽化焓：
          </p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-2.5 space-y-2">
              <div class="text-[11px] font-semibold text-slate-500 dark:text-stone-400">數據點 1（T₁, P₁）</div>
              <div class="grid grid-cols-2 gap-2">
                <label class="text-xs text-slate-700 dark:text-stone-300">
                  T₁ (°C)
                  <input v-model.number="ccT1" type="number" class="mt-0.5 w-full rounded border border-stone-300 dark:border-stone-700 bg-transparent px-2 py-1 font-mono text-xs" @input="emit('complete')">
                </label>
                <label class="text-xs text-slate-700 dark:text-stone-300">
                  P₁ (kPa)
                  <input v-model.number="ccP1" type="number" step="0.1" class="mt-0.5 w-full rounded border border-stone-300 dark:border-stone-700 bg-transparent px-2 py-1 font-mono text-xs" @input="emit('complete')">
                </label>
              </div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-2.5 space-y-2">
              <div class="text-[11px] font-semibold text-slate-500 dark:text-stone-400">數據點 2（T₂, P₂）</div>
              <div class="grid grid-cols-2 gap-2">
                <label class="text-xs text-slate-700 dark:text-stone-300">
                  T₂ (°C)
                  <input v-model.number="ccT2" type="number" class="mt-0.5 w-full rounded border border-stone-300 dark:border-stone-700 bg-transparent px-2 py-1 font-mono text-xs" @input="emit('complete')">
                </label>
                <label class="text-xs text-slate-700 dark:text-stone-300">
                  P₂ (kPa)
                  <input v-model.number="ccP2" type="number" step="0.1" class="mt-0.5 w-full rounded border border-stone-300 dark:border-stone-700 bg-transparent px-2 py-1 font-mono text-xs" @input="emit('complete')">
                </label>
              </div>
            </div>
          </div>
          <div class="rounded-lg bg-teal-50/70 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/70 p-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="text-teal-900 dark:text-teal-200 font-medium">推算莫耳汽化焓 ΔH<sub>vap</sub></span>
            <span class="font-mono text-sm font-bold text-teal-800 dark:text-teal-300">
              {{ calculatedDeltaHvap.toFixed(2) }} kJ/mol
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
