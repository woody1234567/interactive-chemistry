<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  BOND_CURVE_PRESETS,
  morsePotentialKjPerMol,
  sampleMorseCurve
} from '~/utils/ch09Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const presetId = ref<'H2' | 'Cl2'>('H2')
const distancePm = ref<number>(74)

const preset = computed(() => BOND_CURVE_PRESETS[presetId.value])

const currentEnergy = computed(() =>
  morsePotentialKjPerMol(
    distancePm.value,
    preset.value.deKjPerMol,
    preset.value.rePm,
    preset.value.aPerPm
  )
)

const regime = computed(() => {
  const diff = distancePm.value - preset.value.rePm
  if (Math.abs(diff) <= 6) {
    return {
      label: '平衡鍵長（能量最低點）',
      color: 'success' as const,
      detail: `在 ${preset.value.rePm} pm 處，電子–核吸引力與核–核排斥力達成完美平衡，位能降至最低 −${preset.value.deKjPerMol} kJ/mol，即為共價鍵長與鍵能。`
    }
  }
  if (diff < -6) {
    return {
      label: '距離過近（核間強排斥區）',
      color: 'error' as const,
      detail: '兩顆帶正電的原子核靠得太近，靜電排斥力急劇上升，位能迅速飆高，分子會把彼此推開。'
    }
  }
  return {
    label: '逐步靠近（軌域重疊吸引區）',
    color: 'primary' as const,
    detail: '隨著距離縮短，兩顆原子的價軌域開始重疊，核間電子雲密度增加並同時吸引雙核，系統位能持續下降。'
  }
})

// Chart coordinate mapping for viewBox 0 0 420 230
const plotLeft = 56
const plotRight = 398
const plotTop = 24
const plotBottom = 190
const eMin = -500
const eMax = 250

function mapX(r: number): number {
  const p = preset.value
  return plotLeft + ((r - p.rMinPm) / (p.rMaxPm - p.rMinPm)) * (plotRight - plotLeft)
}

function mapY(energy: number): number {
  const clamped = Math.max(eMin, Math.min(eMax, energy))
  return plotBottom - ((clamped - eMin) / (eMax - eMin)) * (plotBottom - plotTop)
}

const curvePoints = computed(() => {
  const pts = sampleMorseCurve(presetId.value, 80)
  return pts
    .map((pt) => `${mapX(pt.rPm).toFixed(1)},${mapY(pt.energyKjPerMol).toFixed(1)}`)
    .join(' ')
})

const zeroY = computed(() => mapY(0))
const eqX = computed(() => mapX(preset.value.rePm))
const eqY = computed(() => mapY(-preset.value.deKjPerMol))
const curX = computed(() => mapX(distancePm.value))
const curY = computed(() => mapY(currentEnergy.value))

// Visual separation for the 2 overlapping atomic spheres (px)
const orbitalSepPx = computed(() => {
  const p = preset.value
  const frac = (distancePm.value - p.rMinPm) / (p.rMaxPm - p.rMinPm)
  return 26 + frac * 116
})

function switchPreset(id: 'H2' | 'Cl2') {
  presetId.value = id
  distancePm.value = BOND_CURVE_PRESETS[id].rePm
  emit('complete')
}

function onDistanceInput() {
  emit('complete')
}

function resetLab() {
  presetId.value = 'H2'
  distancePm.value = 74
}
</script>

<template>
  <section
    id="sec-orbital-overlap"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="primary" variant="subtle" size="sm">價鍵理論 · 軌域重疊</UBadge>
        <h2 class="mt-2 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          價鍵理論與軌域重疊位能曲線
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        @click="resetLab"
      >
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 共價鍵就像拉鍊的齒一樣需要「重疊咬合」
      </div>
      VSEPR 模型能精準預測分子形狀，但它沒告訴我們「為什麼原子靠近時會形成穩定共價鍵，卻又不會撞在一起？」<strong>價鍵理論（Valence-Bond Theory）</strong>指出：當兩個原子各自的半滿價軌域在空間中<strong>重疊（Overlap）</strong>時，自旋相反的兩個電子會集中在兩核之間，同時被兩個原子核吸引而降低系統位能——但若靠得過近，帶正電的兩核又會激烈排斥。拉動下方核間距滑桿，親手找出最佳鍵長！
    </div>

    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 min-w-0 space-y-4">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-4">
          <div class="flex flex-wrap gap-2">
            <UButton
              size="sm"
              :color="presetId === 'H2' ? 'primary' : 'neutral'"
              :variant="presetId === 'H2' ? 'solid' : 'outline'"
              @click="switchPreset('H2')"
            >
              H₂（1s–1s 重疊）
            </UButton>
            <UButton
              size="sm"
              :color="presetId === 'Cl2' ? 'primary' : 'neutral'"
              :variant="presetId === 'Cl2' ? 'solid' : 'outline'"
              @click="switchPreset('Cl2')"
            >
              Cl₂（3p–3p 重疊）
            </UButton>
          </div>

          <div class="space-y-1.5">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span class="text-slate-600 dark:text-stone-400">核間距離 r（pm）</span>
              <span class="font-bold text-teal-700 dark:text-teal-300">{{ distancePm }} pm</span>
            </div>
            <input
              v-model.number="distancePm"
              type="range"
              :min="preset.rMinPm"
              :max="preset.rMaxPm"
              step="1"
              class="chem-slider"
              @input="onDistanceInput"
            >
          </div>

          <div class="grid grid-cols-2 gap-2 text-xs">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="text-slate-500 dark:text-stone-400">目前系統位能</div>
              <div class="text-base font-bold text-slate-900 dark:text-stone-100 mt-0.5">
                {{ currentEnergy > 240 ? '> +240' : `${Math.round(currentEnergy)}` }} kJ/mol
              </div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="text-slate-500 dark:text-stone-400">平衡鍵長 / 鍵能</div>
              <div class="text-base font-bold text-teal-700 dark:text-teal-300 mt-0.5">
                {{ preset.rePm }} pm / {{ preset.deKjPerMol }}
              </div>
            </div>
          </div>

          <UAlert
            :color="regime.color"
            variant="subtle"
            :title="regime.label"
            :description="regime.detail"
          />
        </div>

        <!-- Orbital overlap animation preview -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-300 mb-1">
            即時軌域重疊視覺化（{{ preset.orbitalsLabel }}）
          </div>
          <svg viewBox="0 0 320 96" class="w-full h-auto max-w-full select-none" role="img" aria-label="原子軌域重疊動畫">
            <circle
              :cx="160 - orbitalSepPx / 2"
              cy="48"
              r="34"
              :fill="presetId === 'H2' ? '#0ea5e9' : '#f43f5e'"
              opacity="0.32"
              :stroke="presetId === 'H2' ? '#0284c7' : '#e11d48'"
              stroke-width="1.5"
            />
            <circle
              :cx="160 + orbitalSepPx / 2"
              cy="48"
              r="34"
              :fill="presetId === 'H2' ? '#0ea5e9' : '#f43f5e'"
              opacity="0.32"
              :stroke="presetId === 'H2' ? '#0284c7' : '#e11d48'"
              stroke-width="1.5"
            />
            <circle :cx="160 - orbitalSepPx / 2" cy="48" r="4.5" fill="var(--chem-svg-axis)" />
            <circle :cx="160 + orbitalSepPx / 2" cy="48" r="4.5" fill="var(--chem-svg-axis)" />
            <text x="160" y="92" text-anchor="middle" class="fill-slate-600 dark:fill-stone-400 text-[11px]">
              黑點＝原子核 · 彩色圓＝價電子雲重疊區域
            </text>
          </svg>
        </div>
      </div>

      <!-- Potential Energy Curve SVG -->
      <div class="lg:col-span-7 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-300 mb-2">
            {{ preset.formula }} 核間位能曲線（Potential Energy Curve）
          </div>
          <svg viewBox="0 0 420 230" class="w-full h-auto max-w-full select-none" role="img" aria-label="共價鍵位能曲線圖">
            <!-- Axes -->
            <line :x1="plotLeft" :y1="plotTop" :x2="plotLeft" :y2="plotBottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line :x1="plotLeft" :y1="zeroY" :x2="plotRight" :y2="zeroY" stroke="var(--chem-svg-axis)" stroke-width="1.4" stroke-dasharray="4 3" />
            <line :x1="plotLeft" :y1="plotBottom" :x2="plotRight" :y2="plotBottom" stroke="var(--chem-svg-grid-slate)" stroke-width="1" />

            <!-- Axis labels -->
            <text x="14" y="110" transform="rotate(-90 14 110)" text-anchor="middle" class="fill-slate-600 dark:fill-stone-300 text-[11px] font-semibold">
              位能 (kJ/mol)
            </text>
            <text x="228" y="218" text-anchor="middle" class="fill-slate-600 dark:fill-stone-300 text-[11px] font-semibold">
              核間距離 r (pm)
            </text>
            <text :x="plotLeft - 8" :y="zeroY + 4" text-anchor="end" class="fill-slate-500 dark:fill-stone-400 text-[11px]">
              0
            </text>
            <text :x="plotLeft - 8" :y="eqY + 4" text-anchor="end" class="fill-teal-700 dark:fill-teal-300 text-[11px] font-semibold">
              −{{ preset.deKjPerMol }}
            </text>

            <!-- Equilibrium guides -->
            <line :x1="eqX" :y1="zeroY" :x2="eqX" :y2="plotBottom" stroke="#0d9488" stroke-dasharray="3 3" stroke-width="1.2" />
            <line :x1="plotLeft" :y1="eqY" :x2="eqX" :y2="eqY" stroke="#0d9488" stroke-dasharray="3 3" stroke-width="1.2" />
            <text :x="eqX" :y="plotBottom + 14" text-anchor="middle" class="fill-teal-700 dark:fill-teal-300 text-[11px] font-bold">
              {{ preset.rePm }} pm
            </text>

            <!-- Morse curve -->
            <polyline
              :points="curvePoints"
              fill="none"
              stroke="#0d9488"
              stroke-width="2.8"
              stroke-linecap="round"
              stroke-linejoin="round"
            />

            <!-- Current marker -->
            <line :x1="curX" :y1="plotTop" :x2="curX" :y2="plotBottom" stroke="#f59e0b" stroke-dasharray="2 3" stroke-width="1.2" />
            <circle :cx="curX" :cy="curY" r="6.5" fill="#f59e0b" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
          </svg>
          <p class="mt-2 text-xs text-slate-600 dark:text-stone-400">
            除同核分子外，不同軌域也能重疊成鍵——例如氯化氫（HCl）即是由氫的 <strong>1s</strong> 軌域與氯的半滿 <strong>3p</strong> 軌域重疊形成。
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
