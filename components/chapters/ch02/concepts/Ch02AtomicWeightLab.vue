<script setup lang="ts">
import {
  ISOTOPE_PRESETS,
  calcAverageAtomicWeight,
  type IsotopeEntry
} from '~/utils/ch02Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedPresetId = ref('Cl')
const customIsotopes = ref<IsotopeEntry[]>(
  ISOTOPE_PRESETS[0]!.isotopes.map((iso) => ({ ...iso }))
)

function selectPreset(id: string) {
  selectedPresetId.value = id
  const found = ISOTOPE_PRESETS.find((p) => p.id === id)
  if (found) {
    customIsotopes.value = found.isotopes.map((iso) => ({ ...iso }))
  }
  emit('complete')
}

const currentPreset = computed(
  () => ISOTOPE_PRESETS.find((p) => p.id === selectedPresetId.value) ?? ISOTOPE_PRESETS[0]!
)

const avgResult = computed(() => calcAverageAtomicWeight(customIsotopes.value))

const minMass = computed(() => {
  const masses = customIsotopes.value.map((i) => i.massNumber)
  return Math.min(...masses) - 1.5
})
const maxMass = computed(() => {
  const masses = customIsotopes.value.map((i) => i.massNumber)
  return Math.max(...masses) + 1.5
})

function mapX(mass: number): number {
  const span = Math.max(1, maxMass.value - minMass.value)
  return 45 + ((mass - minMass.value) / span) * 320
}

function resetLab() {
  selectPreset('Cl')
}
</script>

<template>
  <section
    id="sec-atomic-weight"
    class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900"
  >
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          定量分析 · 同位素加權與質譜儀
        </div>
        <h2 class="mt-0.5 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
          原子量與質譜分析（Atomic Weights & Mass Spectrometry）
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        class="self-start sm:self-auto"
        @click="resetLab"
      >
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-teal-950/35 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
        背景故事 · 為什麼氯的原子量是 35.45，而不是整數？
      </div>
      一顆原子的質量極小（例如 ¹H 僅約 1.6735 × 10⁻²⁴ g），因此化學家以單顆 ¹²C 原子精確定義為 <strong>12 u</strong>（原子質量單位，1 u = 1.66054 × 10⁻²⁴ g）。
      但週期表上寫著氯的原子量為 35.45 u——自然界並沒有「0.45 顆中子」的原子！
      透過<strong>質譜儀（Mass Spectrometer）</strong>將原子游離並經磁場偏轉分離後，科學家發現天然氯其實是 ³⁵Cl（約 75.78%）與 ³⁷Cl（約 24.22%）的混合物，加權平均後才得到 35.45 u。
    </div>

    <div class="mt-4 flex flex-wrap gap-2">
      <UButton
        v-for="preset in ISOTOPE_PRESETS"
        :key="preset.id"
        size="xs"
        :variant="selectedPresetId === preset.id ? 'solid' : 'soft'"
        :color="selectedPresetId === preset.id ? 'primary' : 'neutral'"
        @click="selectPreset(preset.id)"
      >
        {{ preset.nameZh }} ({{ preset.symbol }})
      </UButton>
    </div>

    <div class="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
      <!-- Left: Isotope abundance sliders -->
      <div class="min-w-0 space-y-3 lg:col-span-6">
        <div
          v-for="iso in customIsotopes"
          :key="iso.label"
          class="rounded-xl border border-stone-200 bg-stone-50/60 p-3 dark:border-stone-800 dark:bg-stone-800/40"
        >
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="font-bold text-slate-900 dark:text-stone-100">
              {{ iso.label }}（精確質量 {{ iso.massU.toFixed(4) }} u）
            </span>
            <span class="font-mono font-bold text-teal-700 dark:text-teal-300">
              豐度 {{ iso.abundancePercent.toFixed(2) }}%
            </span>
          </div>
          <input
            v-model.number="iso.abundancePercent"
            type="range"
            min="0"
            max="100"
            step="0.1"
            class="chem-slider mt-2"
            @input="emit('complete')"
          >
        </div>

        <div class="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5 dark:border-emerald-800/70 dark:bg-emerald-950/30">
          <div class="flex items-center justify-between text-xs font-semibold text-emerald-800 dark:text-emerald-300">
            <span>{{ currentPreset.nameZh }} ({{ currentPreset.symbol }}) 加權平均原子量</span>
            <span class="font-mono text-xs">總豐度：{{ avgResult.totalAbundance.toFixed(1) }}%</span>
          </div>
          <div class="mt-1 font-mono text-2xl font-extrabold text-emerald-700 dark:text-emerald-300">
            {{ avgResult.atomicWeight.toFixed(3) }} u
          </div>
          <div class="mt-1 text-[11px] text-emerald-800/80 dark:text-emerald-300/80">
            公式：Σ (同位素質量 × 豐度分數)
          </div>
        </div>
      </div>

      <!-- Right: SVG Mass Spectrum -->
      <div class="min-w-0 rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 lg:col-span-6 dark:border-stone-800 dark:bg-stone-800/40">
        <div class="mb-2 flex items-center justify-between">
          <span class="text-xs font-bold text-slate-700 dark:text-stone-300">模擬質譜圖（Mass Spectrum）</span>
          <UBadge color="secondary" variant="subtle" size="xs">
            訊號強度 vs. 原子質量 (u)
          </UBadge>
        </div>
        <svg viewBox="0 0 400 220" class="h-auto w-full max-w-full select-none">
          <!-- Grid lines -->
          <line v-for="y in [45, 90, 135]" :key="y" x1="45" :y1="y" x2="375" :y2="y" stroke="var(--chem-svg-grid)" stroke-dasharray="4 4" />
          <!-- Axes -->
          <line x1="45" y1="25" x2="45" y2="180" stroke="var(--chem-svg-axis)" stroke-width="1.8" />
          <line x1="45" y1="180" x2="375" y2="180" stroke="var(--chem-svg-axis)" stroke-width="1.8" />

          <!-- Y axis label -->
          <text x="16" y="105" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-muted)" transform="rotate(-90 16 105)">
            相對訊號強度 (%)
          </text>
          <!-- X axis label -->
          <text x="210" y="210" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-muted)">
            原子質量 (u)
          </text>

          <!-- Weighted avg dashed marker -->
          <line
            :x1="mapX(avgResult.atomicWeight)"
            y1="30"
            :x2="mapX(avgResult.atomicWeight)"
            y2="180"
            stroke="#f59e0b"
            stroke-width="2"
            stroke-dasharray="5 3"
          />
          <text
            :x="mapX(avgResult.atomicWeight)"
            y="24"
            text-anchor="middle"
            font-size="10"
            font-weight="700"
            fill="var(--chem-svg-amber-text)"
          >
            平均 {{ avgResult.atomicWeight.toFixed(2) }} u
          </text>

          <!-- Isotope peaks -->
          <g v-for="iso in customIsotopes" :key="iso.label">
            <line
              :x1="mapX(iso.massU)"
              y1="180"
              :x2="mapX(iso.massU)"
              :y2="180 - Math.min(100, iso.abundancePercent) * 1.35"
              stroke="#0d9488"
              stroke-width="8"
              stroke-linecap="round"
            />
            <text
              :x="mapX(iso.massU)"
              :y="172 - Math.min(100, iso.abundancePercent) * 1.35"
              text-anchor="middle"
              font-size="10"
              font-weight="700"
              fill="var(--chem-svg-teal-text)"
            >
              {{ iso.label }}
            </text>
            <text
              :x="mapX(iso.massU)"
              y="194"
              text-anchor="middle"
              font-size="10"
              fill="var(--chem-svg-muted)"
            >
              {{ iso.massNumber }}
            </text>
          </g>
        </svg>
      </div>
    </div>
  </section>
</template>
