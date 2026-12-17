<script setup lang="ts">
import {
  PHOTOELECTRIC_METALS,
  evaluatePhotoelectric,
  formatScientific,
  visibleWavelengthToHex
} from '~/utils/ch06Chem'
import type { PhotoelectricMetal } from '~/utils/ch06Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const metalId = ref<PhotoelectricMetal['id']>('cs')
const wavelengthNm = ref<number>(500)
const intensityPercent = ref<number>(60)

const result = computed(() =>
  evaluatePhotoelectric(metalId.value, wavelengthNm.value, intensityPercent.value)
)

const beamColor = computed(() => {
  if (wavelengthNm.value < 380) return '#7c3aed'
  if (wavelengthNm.value > 750) return '#dc2626'
  return visibleWavelengthToHex(wavelengthNm.value)
})

const photonCount = computed(() => Math.max(2, Math.round(intensityPercent.value / 15)))
const electronCount = computed(() => (result.value.ejected ? photonCount.value : 0))

// Plot Ek vs frequency (range 2e14 to 16e14 Hz)
const freqMin = 2e14
const freqMax = 16e14
const ekMax = 8e-19

function mapFreqX(freqHz: number): number {
  const t = (freqHz - freqMin) / (freqMax - freqMin)
  return 48 + Math.max(0, Math.min(1, t)) * 316
}

function mapEkY(ekJ: number): number {
  const t = Math.max(0, Math.min(1, ekJ / ekMax))
  return 162 - t * 130
}

const thresholdX = computed(() => mapFreqX(result.value.thresholdFreqHz))
const currentX = computed(() => mapFreqX(result.value.frequencyHz))
const currentY = computed(() => mapEkY(result.value.kineticEnergyJ))

const slopeEndY = computed(() => {
  const ekAtMax = Math.max(0, 6.626e-34 * freqMax - result.value.metal.workFunctionJ)
  return mapEkY(ekAtMax)
})

function onInteract() {
  emit('complete')
}

function selectMetal(id: PhotoelectricMetal['id']) {
  metalId.value = id
  emit('complete')
}

function resetDefaults() {
  metalId.value = 'cs'
  wavelengthNm.value = 500
  intensityPercent.value = 60
}
</script>

<template>
  <section
    id="sec-photoelectric"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          互動實驗 · 能量量子化與光電效應
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          光子能量與光電效應實驗室（Quantized Energy & Photoelectric Effect）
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
        背景故事 · 為什麼超亮紅光打不出電子，微弱紫光卻能做到？
      </div>
      十九世紀末，古典波動理論遇上了兩道死胡同：一是加熱鐵釘時顏色會隨溫度從暗紅變黃白（黑體輻射），二是光照射金屬表面會打出電子（<strong>光電效應 / Photoelectric Effect</strong>）。奇怪的是，若入射光頻率低於金屬的「門檻頻率」，無論把燈泡調得多亮，一顆電子都打不出來！普朗克與愛因斯坦提出震撼物理界的解釋：光就像一顆顆不可分割的能量包裹——<strong>光子（Photon）</strong>，每顆能量為 <span class="font-mono font-semibold">E = hν = hc/λ</span>（像走樓梯一樣一份一份增加，而非連續斜坡）。只有單顆光子能量超過金屬的<strong>功函數（Work Function, Φ）</strong>，才能把電子撞出來；多餘的能量則轉為電子的動能。
    </div>

    <!-- Metal selector -->
    <div class="mt-4">
      <div class="text-xs font-semibold text-slate-600 dark:text-stone-400 mb-2">
        選擇靶材金屬（不同金屬束縛電子的功函數 Φ 不同）：
      </div>
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="m in PHOTOELECTRIC_METALS"
          :key="m.id"
          size="xs"
          :color="metalId === m.id ? 'secondary' : 'neutral'"
          :variant="metalId === m.id ? 'solid' : 'soft'"
          @click="selectMetal(m.id)"
        >
          {{ m.symbol }}（{{ m.nameZh }}）
        </UButton>
      </div>
    </div>

    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <!-- Controls -->
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/40 p-4 space-y-4">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <label for="ch06-pe-wl" class="text-xs font-bold text-slate-700 dark:text-stone-200">
                入射光波長 λ
              </label>
              <span class="text-xs font-mono font-bold text-teal-700 dark:text-teal-300">
                {{ wavelengthNm }} nm（{{ wavelengthNm < 380 ? '紫外線 UV' : wavelengthNm <= 750 ? '可見光' : '紅外線 IR' }}）
              </span>
            </div>
            <input
              id="ch06-pe-wl"
              v-model.number="wavelengthNm"
              type="range"
              min="200"
              max="800"
              step="5"
              class="chem-slider"
              @input="onInteract"
            >
            <div class="mt-1 flex justify-between text-[11px] text-slate-500 dark:text-stone-400 font-mono">
              <span>200 nm (深 UV)</span>
              <span>門檻 {{ Math.round(result.thresholdWavelengthNm) }} nm</span>
              <span>800 nm (IR)</span>
            </div>
          </div>

          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <label for="ch06-pe-int" class="text-xs font-bold text-slate-700 dark:text-stone-200">
                光強度（每秒光子數）
              </label>
              <span class="text-xs font-mono font-bold text-amber-700 dark:text-amber-300">
                {{ intensityPercent }}%
              </span>
            </div>
            <input
              id="ch06-pe-int"
              v-model.number="intensityPercent"
              type="range"
              min="10"
              max="100"
              step="10"
              class="chem-slider-amber"
              @input="onInteract"
            >
            <p class="mt-1.5 text-[11px] text-slate-500 dark:text-stone-400">
              試試看：當波長大於門檻波長時，即使把光強度拉到 100%，仍不會有電子逸出！
            </p>
          </div>
        </div>

        <!-- Status Alert -->
        <UAlert
          :color="result.ejected ? 'success' : 'error'"
          variant="subtle"
          :icon="result.ejected ? 'i-lucide-zap' : 'i-lucide-shield-alert'"
          :title="result.ejected ? '光電子成功逸出！' : '無法打出光電子（能量不足）'"
          :description="
            result.ejected
              ? `單顆光子能量 (${formatScientific(result.photonEnergyJ)} J) ≥ ${result.metal.symbol} 功函數 (${formatScientific(result.metal.workFunctionJ)} J)，多餘能量轉為電子動能，光電流正比於光強度。`
              : `單顆光子能量 (${formatScientific(result.photonEnergyJ)} J) < ${result.metal.symbol} 功函數 (${formatScientific(result.metal.workFunctionJ)} J)。請調短波長（提高頻率）至 ${Math.round(result.thresholdWavelengthNm)} nm 以下！`
          "
        />

        <!-- Numeric readout -->
        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-3">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">單顆光子能量 E = hν</div>
            <div class="mt-1 text-sm font-bold font-mono text-slate-900 dark:text-stone-100">
              {{ formatScientific(result.photonEnergyJ, 3) }} J
            </div>
            <div class="text-[11px] font-mono text-slate-500 dark:text-stone-400">
              {{ result.molarEnergyKj.toFixed(0) }} kJ/mol
            </div>
          </div>
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-3">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">電子最大動能 Eₖ</div>
            <div
              class="mt-1 text-sm font-bold font-mono"
              :class="result.ejected ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-600 dark:text-rose-400'"
            >
              {{ result.ejected ? `${formatScientific(result.kineticEnergyJ, 3)} J` : '0 J' }}
            </div>
            <div class="text-[11px] font-mono text-slate-500 dark:text-stone-400">
              vₘₐₓ ≈ {{ result.ejected ? `${formatScientific(result.maxElectronSpeedMs, 2)} m/s` : '0 m/s' }}
            </div>
          </div>
        </div>
      </div>

      <!-- Visuals: Metal plate + Ek vs Frequency plot -->
      <div class="lg:col-span-7 space-y-4 min-w-0">
        <!-- Photoelectric Chamber SVG -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="flex items-center justify-between text-xs text-slate-600 dark:text-stone-300 mb-2">
            <span class="font-semibold">光電效應微觀示意（{{ result.metal.nameZh }} {{ result.metal.symbol }} 靶面）</span>
            <span class="font-mono text-[11px]">Φ = {{ formatScientific(result.metal.workFunctionJ, 3) }} J</span>
          </div>
          <svg viewBox="0 0 400 155" class="w-full h-auto max-w-full select-none" role="img" aria-label="光電效應靶面示意圖">
            <!-- Metal slab -->
            <rect
              x="40"
              y="112"
              width="320"
              height="32"
              rx="6"
              fill="var(--chem-svg-surface-alt)"
              stroke="var(--chem-svg-axis)"
              stroke-width="1.5"
            />
            <text x="200" y="133" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-text)">
              {{ result.metal.nameZh }}金屬表面（{{ result.metal.symbol }}）
            </text>

            <!-- Incoming photons -->
            <g v-for="i in photonCount" :key="`p-${i}`">
              <line
                :x1="45 + i * 24"
                y1="18"
                :x2="95 + i * 24"
                y2="108"
                :stroke="beamColor"
                stroke-width="2.2"
                stroke-dasharray="5 3"
              />
              <circle :cx="75 + i * 24" :cy="72" r="4.5" :fill="beamColor" />
            </g>
            <text x="58" y="14" font-size="11" font-weight="600" :fill="beamColor">
              入射光子 hν（{{ photonCount }} 束）
            </text>

            <!-- Ejected electrons -->
            <g v-if="result.ejected">
              <g v-for="i in electronCount" :key="`e-${i}`">
                <line
                  :x1="155 + i * 24"
                  y1="108"
                  :x2="205 + i * 24"
                  y2="28"
                  stroke="#059669"
                  stroke-width="2"
                />
                <circle :cx="195 + i * 24" :cy="44" r="6" fill="#10b981" />
                <text :x="195 + i * 24" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">
                  e⁻
                </text>
              </g>
              <text x="295" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-emerald-text)">
                光電子逸出（相對電流 {{ result.relativeCurrent }}%）
              </text>
            </g>
            <g v-else>
              <text x="285" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-rose-text)">
                無電子逸出（hν &lt; Φ）
              </text>
            </g>
          </svg>
        </div>

        <!-- Ek vs Frequency Graph -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="flex items-center justify-between text-xs text-slate-600 dark:text-stone-300 mb-2">
            <span class="font-semibold">電子最大動能 Eₖ vs. 入射光頻率 ν（直線斜率 = 普朗克常數 h）</span>
          </div>
          <svg viewBox="0 0 400 192" class="w-full h-auto max-w-full select-none" role="img" aria-label="光電效應動能對頻率關係圖">
            <!-- Axes -->
            <line x1="48" y1="162" x2="372" y2="162" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line x1="48" y1="24" x2="48" y2="162" stroke="var(--chem-svg-axis)" stroke-width="1.5" />

            <!-- Horizontal grid -->
            <line x1="48" y1="97" x2="368" y2="97" stroke="var(--chem-svg-grid)" stroke-width="1" stroke-dasharray="3 3" />
            <line x1="48" y1="32" x2="368" y2="32" stroke="var(--chem-svg-grid)" stroke-width="1" stroke-dasharray="3 3" />

            <!-- Zero kinetic energy segment below threshold -->
            <line x1="48" y1="162" :x2="thresholdX" y2="162" stroke="#94a3b8" stroke-width="3" />
            <!-- Linear Ek = h*nu - Phi segment above threshold -->
            <line :x1="thresholdX" y1="162" x2="364" :y2="slopeEndY" stroke="#0d9488" stroke-width="3" />

            <!-- Threshold marker -->
            <line :x1="thresholdX" y1="162" :x2="thresholdX" y2="146" stroke="#d97706" stroke-width="1.5" stroke-dasharray="2 2" />
            <text :x="thresholdX" y="177" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">
              ν₀ = {{ (result.thresholdFreqHz / 1e14).toFixed(1) }}×10¹⁴
            </text>

            <!-- Current operating point -->
            <line :x1="currentX" y1="162" :x2="currentX" :y2="currentY" stroke="var(--chem-svg-muted)" stroke-width="1" stroke-dasharray="3 3" />
            <circle
              :cx="currentX"
              :cy="currentY"
              r="6"
              :fill="result.ejected ? '#10b981' : '#e11d48'"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="2"
            />

            <!-- Axis labels -->
            <text x="210" y="190" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)">
              入射光頻率 ν (×10¹⁴ s⁻¹)
            </text>
            <text x="16" y="95" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)" transform="rotate(-90 16 95)">
              電子動能 Eₖ
            </text>
          </svg>
        </div>
      </div>
    </div>
  </section>
</template>
