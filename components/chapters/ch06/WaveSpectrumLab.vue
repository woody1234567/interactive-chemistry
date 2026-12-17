<script setup lang="ts">
import {
  EM_PRESETS,
  classifyEmRegion,
  formatScientific,
  formatWavelengthAuto,
  frequencyFromWavelength,
  photonEnergyFromWavelength,
  visibleWavelengthToHex
} from '~/utils/ch06Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

// log10(wavelength in meters): from -11 (0.01 nm gamma/X) to +2 (100 m radio)
const DEFAULT_LOG_WL = Math.log10(5.89e-7) // 589 nm sodium vapor yellow
const logWavelength = ref<number>(DEFAULT_LOG_WL)
const activePresetId = ref<string>('sodium-lamp')

const wavelengthM = computed(() => Math.pow(10, logWavelength.value))
const frequencyHz = computed(() => frequencyFromWavelength(wavelengthM.value))
const photonEnergyJ = computed(() => photonEnergyFromWavelength(wavelengthM.value))
const region = computed(() => classifyEmRegion(wavelengthM.value))

const waveColor = computed(() => {
  if (region.value.id === 'visible') {
    return visibleWavelengthToHex(wavelengthM.value * 1e9)
  }
  if (region.value.id === 'uv' || region.value.id === 'xray' || region.value.id === 'gamma') {
    return '#7c3aed'
  }
  if (region.value.id === 'ir') return '#dc2626'
  if (region.value.id === 'microwave') return '#d97706'
  return '#0d9488'
})

// Visual wave cycles shown in the SVG (higher frequency = more cycles)
const visualCycles = computed(() => {
  // Map log10(lambda) from -11..+2 to 12..1.5 cycles
  const t = (logWavelength.value - -11) / (2 - -11)
  return Math.max(1.5, Math.min(12, 12 - t * 10.5))
})

const wavePath = computed(() => {
  const x0 = 24
  const width = 352
  const cy = 64
  const amp = 32
  const samples = 140
  const pts: string[] = []
  for (let i = 0; i <= samples; i++) {
    const frac = i / samples
    const x = x0 + frac * width
    const y = cy - Math.sin(frac * visualCycles.value * 2 * Math.PI) * amp
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`)
  }
  return pts.join(' ')
})

const singleCycleWidthPx = computed(() => 352 / visualCycles.value)

// Marker position on spectrum bar (0..100%)
const spectrumPercent = computed(() => {
  const pct = ((logWavelength.value - -11) / (2 - -11)) * 100
  return Math.max(0, Math.min(100, pct))
})

const activePreset = computed(() => EM_PRESETS.find((p) => p.id === activePresetId.value))

function selectPreset(id: string) {
  const preset = EM_PRESETS.find((p) => p.id === id)
  if (!preset) return
  activePresetId.value = id
  logWavelength.value = Math.log10(preset.wavelengthM)
  emit('complete')
}

function onSliderInput() {
  activePresetId.value = ''
  emit('complete')
}

function resetDefaults() {
  logWavelength.value = DEFAULT_LOG_WL
  activePresetId.value = 'sodium-lamp'
}

const spectrumBands = [
  { id: 'gamma', label: 'γ / X 光', range: '10⁻¹¹–10⁻⁸ m', color: 'bg-violet-600' },
  { id: 'uv', label: 'UV', range: '10⁻⁸–4×10⁻⁷ m', color: 'bg-purple-500' },
  { id: 'visible', label: '可見光', range: '400–750 nm', color: 'bg-gradient-to-r from-violet-500 via-emerald-400 to-red-500' },
  { id: 'ir', label: '紅外線', range: '750 nm–1 mm', color: 'bg-rose-500' },
  { id: 'microwave', label: '微波', range: '1 mm–30 cm', color: 'bg-amber-500' },
  { id: 'radio', label: '無線電波', range: '> 30 cm', color: 'bg-teal-600' }
]
</script>

<template>
  <section
    id="sec-wave-spectrum"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 光的波動性與電磁光譜
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          波長、頻率與電磁輻射全光譜（Wave Nature of Light）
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
        背景故事 · 看不見的彩虹與原子密碼
      </div>
      我們用眼睛看到的星光、加熱便當的微波爐、收聽廣播的 FM 訊號，以及醫院拍骨頭用的 X 光，看起來截然不同，但它們其實都是同一種東西——<strong>電磁輻射（Electromagnetic Radiation）</strong>。在真空中，所有電磁波都以完全相同的<strong>光速（Speed of Light）</strong>
      <span class="font-mono font-semibold">c = 2.998 × 10⁸ m/s</span> 前進。既然速度固定，波長（λ）越短，每秒通過的波峰次數——也就是頻率（ν）——就越高（<span class="font-mono font-semibold">λν = c</span>）。化學家正是透過分析物質吸收或放出的光，一步步揭開原子內部電子的秘密！
    </div>

    <!-- Preset buttons -->
    <div class="mt-4">
      <div class="text-xs font-semibold text-slate-600 dark:text-stone-400 mb-2">
        選擇日常與實驗室電磁波範例：
      </div>
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="preset in EM_PRESETS"
          :key="preset.id"
          size="xs"
          :color="activePresetId === preset.id ? 'primary' : 'neutral'"
          :variant="activePresetId === preset.id ? 'solid' : 'soft'"
          @click="selectPreset(preset.id)"
        >
          {{ preset.label }}
        </UButton>
      </div>
    </div>

    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <!-- Left controls + KPIs -->
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/40 p-4">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <label for="ch06-wl-slider" class="text-xs font-bold text-slate-700 dark:text-stone-200">
              調整波長 λ（對數尺度）
            </label>
            <UBadge color="primary" variant="subtle">
              {{ region.nameZh }} · {{ region.nameEn }}
            </UBadge>
          </div>
          <input
            id="ch06-wl-slider"
            v-model.number="logWavelength"
            type="range"
            min="-11"
            max="2"
            step="0.02"
            class="chem-slider"
            @input="onSliderInput"
          >
          <div class="mt-1.5 flex justify-between text-[11px] text-slate-500 dark:text-stone-400 font-mono">
            <span>10⁻¹¹ m (短波高頻)</span>
            <span>可見光</span>
            <span>10² m (長波低頻)</span>
          </div>
          <p v-if="activePreset" class="mt-3 text-xs text-slate-600 dark:text-stone-300 leading-relaxed">
            {{ activePreset.description }}
          </p>
        </div>

        <!-- KPI grid -->
        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-3">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">波長 λ (Wavelength)</div>
            <div class="mt-1 text-base font-bold font-mono text-teal-700 dark:text-teal-300">
              {{ formatWavelengthAuto(wavelengthM) }}
            </div>
            <div class="text-[11px] font-mono text-slate-500 dark:text-stone-400">
              {{ formatScientific(wavelengthM, 3) }} m
            </div>
          </div>

          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-3">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">頻率 ν = c / λ</div>
            <div class="mt-1 text-base font-bold font-mono text-amber-700 dark:text-amber-300">
              {{ formatScientific(frequencyHz, 3) }}
            </div>
            <div class="text-[11px] font-mono text-slate-500 dark:text-stone-400">
              s⁻¹ (Hz)
            </div>
          </div>

          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-3 col-span-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-[11px] text-slate-500 dark:text-stone-400">
                單顆光子能量 E = hν（搶先預覽下一節）
              </span>
              <span class="text-sm font-bold font-mono text-slate-800 dark:text-stone-100">
                {{ formatScientific(photonEnergyJ, 3) }} J
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Right SVG Waveform + Spectrum bar -->
      <div class="lg:col-span-7 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="flex items-center justify-between text-xs text-slate-600 dark:text-stone-300 mb-2">
            <span class="font-semibold">動態電磁波示意（橫軸固定空間寬度）</span>
            <span class="font-mono text-[11px]">λ · ν = 2.998 × 10⁸ m/s</span>
          </div>
          <svg viewBox="0 0 400 132" class="w-full h-auto max-w-full select-none" role="img" aria-label="電磁波波長與頻率示意圖">
            <!-- Center axis -->
            <line x1="20" y1="64" x2="380" y2="64" stroke="var(--chem-svg-axis)" stroke-width="1.2" stroke-dasharray="4 4" />
            <!-- Wave curve -->
            <path :d="wavePath" fill="none" :stroke="waveColor" stroke-width="3" stroke-linecap="round" />
            <!-- Wavelength bracket between first two peaks -->
            <g v-if="singleCycleWidthPx <= 280">
              <line
                :x1="24 + singleCycleWidthPx * 0.25"
                y1="20"
                :x2="24 + singleCycleWidthPx * 1.25"
                y2="20"
                stroke="var(--chem-svg-text)"
                stroke-width="1.5"
              />
              <line
                :x1="24 + singleCycleWidthPx * 0.25"
                y1="15"
                :x2="24 + singleCycleWidthPx * 0.25"
                y2="28"
                stroke="var(--chem-svg-text)"
                stroke-width="1.2"
              />
              <line
                :x1="24 + singleCycleWidthPx * 1.25"
                y1="15"
                :x2="24 + singleCycleWidthPx * 1.25"
                y2="28"
                stroke="var(--chem-svg-text)"
                stroke-width="1.2"
              />
              <text
                :x="24 + singleCycleWidthPx * 0.75"
                y="14"
                text-anchor="middle"
                font-size="11"
                font-weight="700"
                fill="var(--chem-svg-text)"
              >
                λ（波峰到波峰）
              </text>
            </g>
            <!-- Bottom annotation -->
            <text x="200" y="120" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
              視窗內完整波數：{{ visualCycles.toFixed(1) }} 個週期（波長越短，波峰越密集、頻率越高）
            </text>
          </svg>
        </div>

        <!-- Electromagnetic Spectrum Bar -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-200 mb-2">
            電磁光譜位置（Electromagnetic Spectrum）
          </div>
          <div class="relative pt-5 pb-2">
            <!-- Pointer -->
            <div
              class="absolute top-0 -translate-x-1/2 flex flex-col items-center transition-all duration-150"
              :style="{ left: `${spectrumPercent}%` }"
            >
              <span class="text-[11px] font-bold text-teal-700 dark:text-teal-300 whitespace-nowrap">▼</span>
            </div>
            <div class="flex h-5 rounded-lg overflow-hidden border border-stone-300 dark:border-stone-700">
              <div
                v-for="band in spectrumBands"
                :key="band.id"
                class="flex-1"
                :class="[band.color, region.id === band.id ? 'opacity-100 ring-2 ring-inset ring-white/80' : 'opacity-65']"
                :title="`${band.label}: ${band.range}`"
              />
            </div>
            <div class="mt-2 grid grid-cols-2 sm:grid-cols-6 gap-1 text-center text-[11px] text-slate-600 dark:text-stone-400">
              <div
                v-for="band in spectrumBands"
                :key="band.id"
                :class="region.id === band.id ? 'font-bold text-teal-700 dark:text-teal-300' : ''"
              >
                {{ band.label }}
              </div>
            </div>
          </div>

          <!-- Visible light callout strip -->
          <div class="mt-3 rounded-lg border border-stone-200 dark:border-stone-700 p-2.5 bg-white dark:bg-stone-900">
            <div class="flex items-center justify-between text-[11px] text-slate-600 dark:text-stone-300 mb-1.5">
              <span>人眼可見光僅佔極窄區段：</span>
              <span class="font-mono font-semibold">400 nm（紫）→ 750 nm（紅）</span>
            </div>
            <div class="h-3 rounded-full bg-gradient-to-r from-violet-600 via-blue-500 via-emerald-500 via-yellow-400 to-red-600" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
