<script setup lang="ts">
import {
  ELECTRON_MASS_KG,
  MATTER_WAVE_PRESETS,
  deBroglieWavelengthMeters,
  formatScientific,
  formatWavelengthAuto,
  heisenbergMinDeltaX
} from '~/utils/ch06Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activePresetId = ref<string>('electron-fast')
const speedUncertaintyPct = ref<number>(1.0) // % of 5.0e6 m/s in H atom

const activePreset = computed(
  () => MATTER_WAVE_PRESETS.find((p) => p.id === activePresetId.value) ?? MATTER_WAVE_PRESETS[0]!
)

const deBroglieWl = computed(() =>
  deBroglieWavelengthMeters(activePreset.value.massKg, activePreset.value.velocityMs)
)

const hAtomSpeed = 5.0e6 // m/s
const deltaV = computed(() => (speedUncertaintyPct.value / 100) * hAtomSpeed)
const deltaX = computed(() => heisenbergMinDeltaX(ELECTRON_MASS_KG, deltaV.value))
const hAtomDiameterM = 1.0e-10 // 100 pm
const ratioToAtomSize = computed(() => deltaX.value / hAtomDiameterM)

// Visual bar width for Δx vs Δp trade-off (0..100%)
const precisionVScore = computed(() => {
  // Smaller speedUncertaintyPct (0.1%..10%) => higher momentum precision
  const logPct = Math.log10(speedUncertaintyPct.value) // -1 to 1
  return Math.round(((1 - logPct) / 2) * 100)
})
const uncertaintyXWidth = computed(() => Math.max(12, Math.min(180, (ratioToAtomSize.value / 15) * 160)))

function selectPreset(id: string) {
  activePresetId.value = id
  emit('complete')
}

function onSliderInput() {
  emit('complete')
}

function resetDefaults() {
  activePresetId.value = 'electron-fast'
  speedUncertaintyPct.value = 1.0
}
</script>

<template>
  <section
    id="sec-matter-wave"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 物質波與測不準原理
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          德布羅意物質波與海森堡測不準原理（Wave Behavior of Matter）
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
        背景故事 · 為什麼電子顯微鏡能看清單顆碳原子？
      </div>
      如果原本被當成「波」的光可以表現得像粒子（光子），那原本被當成「粒子」的電子是否也能表現得像波？德布羅意提出任何質量為 <span class="font-mono">m</span>、速度為 <span class="font-mono">v</span> 的物體都伴隨<strong>物質波（Matter Wave）</strong>，其波長為 <span class="font-mono font-semibold">λ = h / (mv)</span>。電子質量極小，因此電子束波長可短至次奈米級，讓電子顯微鏡放大倍率高達三百萬倍！然而，物質的波動性也帶來了<strong>海森堡測不準原理（Uncertainty Principle）</strong>：<span class="font-mono font-semibold">Δx · Δ(mv) ≥ h / (4π)</span>——我們越精確測定電子的速度（動量），就越無法得知它此刻的位置。
    </div>

    <div class="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
      <!-- Left: de Broglie Scale Comparator -->
      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-4 min-w-0">
        <div>
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
            1. 德布羅意物質波跨尺度對比（λ = h / mv）
          </h3>
          <p class="mt-1 text-xs text-slate-600 dark:text-stone-400">
            切換不同質量的移動物體，觀察為何日常物體看不出波動性，微觀粒子卻顯著繞射。
          </p>
        </div>

        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="p in MATTER_WAVE_PRESETS"
            :key="p.id"
            size="xs"
            :color="activePresetId === p.id ? 'primary' : 'neutral'"
            :variant="activePresetId === p.id ? 'solid' : 'soft'"
            @click="selectPreset(p.id)"
          >
            {{ p.nameZh }}
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-3.5 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-sm font-bold text-slate-900 dark:text-stone-100">
              {{ activePreset.nameZh }}（{{ activePreset.nameEn }}）
            </span>
            <UBadge :color="activePreset.category === 'quantum' ? 'primary' : 'neutral'" variant="subtle">
              {{ activePreset.category === 'quantum' ? '量子波動顯著' : '巨觀粒子尺度' }}
            </UBadge>
          </div>
          <div class="grid grid-cols-2 gap-2.5 text-xs">
            <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 p-2.5">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">質量 m</div>
              <div class="font-mono font-bold text-slate-800 dark:text-stone-100">
                {{ formatScientific(activePreset.massKg, 3) }} kg
              </div>
            </div>
            <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 p-2.5">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">速度 v</div>
              <div class="font-mono font-bold text-slate-800 dark:text-stone-100">
                {{ formatScientific(activePreset.velocityMs, 3) }} m/s
              </div>
            </div>
          </div>
          <div class="rounded-lg bg-teal-50/70 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/70 p-3">
            <div class="text-[11px] text-teal-800 dark:text-teal-300">德布羅意波長 λ = h / (mv)</div>
            <div class="mt-0.5 text-base font-bold font-mono text-teal-900 dark:text-teal-200">
              {{ formatScientific(deBroglieWl, 3) }} m
              <span v-if="deBroglieWl >= 1e-13" class="text-xs font-normal">
                （≈ {{ formatWavelengthAuto(deBroglieWl) }}）
              </span>
            </div>
          </div>
          <p class="text-xs text-slate-600 dark:text-stone-300 leading-relaxed">
            {{ activePreset.note }}
          </p>
        </div>
      </div>

      <!-- Right: Heisenberg Uncertainty Trade-off -->
      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-4 min-w-0">
        <div>
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
            2. 海森堡測不準原理權衡（氫原子中的電子）
          </h3>
          <p class="mt-1 text-xs text-slate-600 dark:text-stone-400">
            假設電子平均速度為 <span class="font-mono">5.0 × 10⁶ m/s</span>。試著把速度誤差調得更小，看看位置不確定度 Δx 會膨脹成什麼樣子！
          </p>
        </div>

        <div>
          <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <label for="ch06-unc-slider" class="text-xs font-bold text-slate-700 dark:text-stone-200">
              速度量測不確定度（相對誤差）
            </label>
            <span class="text-xs font-mono font-bold text-amber-700 dark:text-amber-300">
              ±{{ speedUncertaintyPct.toFixed(1) }}%（Δv = {{ formatScientific(deltaV, 2) }} m/s）
            </span>
          </div>
          <input
            id="ch06-unc-slider"
            v-model.number="speedUncertaintyPct"
            type="range"
            min="0.1"
            max="10"
            step="0.1"
            class="chem-slider-amber"
            @input="onSliderInput"
          >
          <div class="mt-1 flex justify-between text-[11px] text-slate-500 dark:text-stone-400">
            <span>±0.1%（速度極精準）</span>
            <span>±1.0%</span>
            <span>±10%（速度較模糊）</span>
          </div>
        </div>

        <!-- Visual comparison SVG: Atom diameter vs Δx blur cloud -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-3">
          <svg viewBox="0 0 360 120" class="w-full h-auto max-w-full select-none" role="img" aria-label="電子位置不確定度與氫原子直徑比較">
            <!-- Uncertainty cloud bar -->
            <rect
              :x="180 - uncertaintyXWidth / 2"
              y="34"
              :width="uncertaintyXWidth"
              height="36"
              rx="18"
              fill="var(--chem-svg-area-amber)"
              stroke="#d97706"
              stroke-width="1.5"
              stroke-dasharray="4 3"
            />
            <!-- Hydrogen atom reference circle (diameter ~ 12px on this scale) -->
            <circle cx="180" cy="52" r="9" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="2" />
            <circle cx="180" cy="52" r="2.5" fill="#0f766e" />

            <text x="180" y="22" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">
              位置不確定區間 Δx ≥ {{ formatWavelengthAuto(deltaX) }}（約為氫原子直徑的 {{ ratioToAtomSize.toFixed(1) }} 倍）
            </text>
            <text x="180" y="96" text-anchor="middle" font-size="11" fill="var(--chem-svg-teal-text)">
              中央藍綠圓圈 = 氫原子實際直徑（≈ 0.10 nm）
            </text>
            <text x="180" y="112" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
              動量精準度指標：{{ precisionVScore }}%（越精準，位置雲就越發散）
            </text>
          </svg>
        </div>

        <UAlert
          color="secondary"
          variant="subtle"
          icon="i-lucide-sparkles"
          title="為什麼必須放棄「固定圓軌道」？"
          description="就算速度誤差放寬到 ±1%，電子的位置不確定度 Δx 仍超過 1 nm——比整顆氫原子直徑大了十倍！因此現代量子力學不再描述電子的精確路徑，而是改用「機率密度」來描繪電子雲。"
        />
      </div>
    </div>
  </section>
</template>
