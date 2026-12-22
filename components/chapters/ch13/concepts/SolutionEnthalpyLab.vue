<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  SOLUTION_ENTHALPY_PRESETS,
  calculateSolutionEnthalpy,
  type SolutionEnthalpyPreset
} from '~/utils/ch13Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activePresetId = ref<string>('mgso4')
const deltaHBreak = ref<number>(300) // Scaled display units (kJ/mol) for custom mode
const deltaHMix = ref<number>(-391)
const showHydrationTab = ref<string>('enthalpy')

const activePreset = computed<SolutionEnthalpyPreset>(
  () => SOLUTION_ENTHALPY_PRESETS.find((p) => p.id === activePresetId.value) ?? SOLUTION_ENTHALPY_PRESETS[0]!
)

// Normalize real presets onto a clean 0–400 kJ/mol visual scale while keeping exact ΔH_soln
const customDeltaHSolute = ref<number>(220)
const customDeltaHSolvent = ref<number>(80)
const customDeltaHMix = ref<number>(-391.2)
const isCustom = ref(false)

function selectPreset(preset: SolutionEnthalpyPreset) {
  activePresetId.value = preset.id
  isCustom.value = false
  // Scale break/mix proportionally for clear visual diagram while preserving exact ΔH_soln
  if (preset.id === 'mgso4') {
    customDeltaHSolute.value = 220
    customDeltaHSolvent.value = 80
    customDeltaHMix.value = -391.2
  } else if (preset.id === 'cacl2') {
    customDeltaHSolute.value = 210
    customDeltaHSolvent.value = 75
    customDeltaHMix.value = -366.3
  } else if (preset.id === 'nacl') {
    customDeltaHSolute.value = 180
    customDeltaHSolvent.value = 60
    customDeltaHMix.value = -236.1
  } else if (preset.id === 'nh4no3') {
    customDeltaHSolute.value = 170
    customDeltaHSolvent.value = 60
    customDeltaHMix.value = -203.6
  } else {
    customDeltaHSolute.value = 42
    customDeltaHSolvent.value = 185
    customDeltaHMix.value = -32
  }
  emit('complete')
}

function handleSliderInput() {
  isCustom.value = true
  emit('complete')
}

function resetDefaults() {
  selectPreset(SOLUTION_ENTHALPY_PRESETS[0]!)
}

const enthalpyResult = computed(() =>
  calculateSolutionEnthalpy(customDeltaHSolute.value, customDeltaHSolvent.value, customDeltaHMix.value)
)

// SVG coordinate mapping for enthalpy level diagram (viewBox 0 0 420 250)
const baseY = 148
const pxPerKj = 0.34

const soluteTopY = computed(() => Math.max(24, baseY - customDeltaHSolute.value * pxPerKj))
const totalBreakTopY = computed(() =>
  Math.max(22, baseY - (customDeltaHSolute.value + customDeltaHSolvent.value) * pxPerKj)
)
const finalY = computed(() => {
  const raw = baseY - enthalpyResult.value.deltaHSoln * pxPerKj
  return Math.min(222, Math.max(28, raw))
})

const tabItems = [
  { label: '三步驟焓循環', value: 'enthalpy', icon: 'i-lucide-flame' },
  { label: '水合作用與物理 vs. 化學溶解', value: 'hydration', icon: 'i-lucide-droplets' }
]
</script>

<template>
  <section
    id="sec-solution-enthalpy"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          核心概念 · 溶解過程與熱力學
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          溶解過程、熵增與三步驟焓循環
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
        背景故事 · 急用熱敷包與冰敷袋的秘密
      </div>
      運動員扭傷時，防護員只需捏破急用冰敷袋內的水囊，原本室溫的硝酸銨（NH<sub>4</sub>NO<sub>3</sub>）遇水瞬間變得冰冷刺骨；相反地，捏破硫酸鎂（MgSO<sub>4</sub>）熱敷包卻會迅速發燙。同樣都是「把白色鹽類溶進水裡」，為什麼一個吸熱、一個放熱？而略微吸熱的食鹽（NaCl）為何依然能輕鬆溶解，汽油卻完全不溶於水？這取決於<strong>分子間作用力的能量收支（焓變 ΔH<sub>soln</sub>）</strong>與<strong>粒子自然分散的趨勢（熵增 ΔS）</strong>。
    </div>

    <div class="mt-4">
      <UTabs
        v-model="showHydrationTab"
        :items="tabItems"
        color="primary"
        @update:model-value="emit('complete')"
      />
    </div>

    <!-- Tab 1: Three-step enthalpy cycle -->
    <div v-if="showHydrationTab === 'enthalpy'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div>
          <div class="text-xs font-semibold text-slate-600 dark:text-stone-400 mb-2">
            選擇真實溶解情境（或自行拖曳滑桿）
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="preset in SOLUTION_ENTHALPY_PRESETS"
              :key="preset.id"
              size="xs"
              :variant="!isCustom && activePresetId === preset.id ? 'solid' : 'soft'"
              :color="!isCustom && activePresetId === preset.id ? 'primary' : 'neutral'"
              @click="selectPreset(preset)"
            >
              {{ preset.formula.split(' ')[0] }}
            </UButton>
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-3.5 space-y-3">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-700 dark:text-stone-300 mb-1">
              <span>① 分開溶質粒子 ΔH<sub>solute</sub>（吸熱 &gt; 0）</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-400">+{{ customDeltaHSolute.toFixed(0) }} kJ/mol</span>
            </div>
            <input
              v-model.number="customDeltaHSolute"
              type="range"
              min="20"
              max="260"
              step="5"
              class="chem-slider-amber"
              @input="handleSliderInput"
            >
          </div>

          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-700 dark:text-stone-300 mb-1">
              <span>② 分開溶劑分子 ΔH<sub>solvent</sub>（吸熱 &gt; 0）</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-400">+{{ customDeltaHSolvent.toFixed(0) }} kJ/mol</span>
            </div>
            <input
              v-model.number="customDeltaHSolvent"
              type="range"
              min="20"
              max="200"
              step="5"
              class="chem-slider-amber"
              @input="handleSliderInput"
            >
          </div>

          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-700 dark:text-stone-300 mb-1">
              <span>③ 溶質–溶劑混合水合 ΔH<sub>mix</sub>（放熱 &lt; 0）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-400">{{ customDeltaHMix.toFixed(1) }} kJ/mol</span>
            </div>
            <input
              v-model.number="customDeltaHMix"
              type="range"
              min="-420"
              max="-20"
              step="1"
              class="chem-slider"
              @input="handleSliderInput"
            >
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-800/60 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">總溶解焓 ΔH<sub>soln</sub></div>
            <div
              class="text-lg font-bold font-mono mt-0.5"
              :class="
                enthalpyResult.deltaHSoln < 0
                  ? 'text-rose-600 dark:text-rose-400'
                  : enthalpyResult.deltaHSoln > 45
                    ? 'text-amber-700 dark:text-amber-400'
                    : 'text-sky-700 dark:text-sky-400'
              "
            >
              {{ enthalpyResult.deltaHSoln > 0 ? '+' : '' }}{{ enthalpyResult.deltaHSoln.toFixed(1) }} kJ/mol
            </div>
          </div>
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-800/60 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">溶解預測結果</div>
            <div class="mt-1">
              <UBadge
                :color="enthalpyResult.likelyDissolves ? (enthalpyResult.thermalType === 'exothermic' ? 'error' : 'primary') : 'warning'"
                variant="subtle"
              >
                {{
                  !enthalpyResult.likelyDissolves
                    ? '吸熱過大 · 不易互溶'
                    : enthalpyResult.thermalType === 'exothermic'
                      ? '放熱溶解（溶液升溫）'
                      : '吸熱但熵增驅動（降溫）'
                }}
              </UBadge>
            </div>
          </div>
        </div>

        <UAlert
          v-if="!isCustom"
          :color="activePreset.spontaneous ? 'primary' : 'warning'"
          variant="soft"
          icon="i-lucide-sparkles"
          :title="`${activePreset.nameZh}（${activePreset.formula}）`"
          :description="`${activePreset.applicationZh} ${activePreset.mechanismZh}`"
        />
        <UAlert
          v-else
          color="neutral"
          variant="soft"
          icon="i-lucide-sliders-horizontal"
          title="自訂焓循環分析"
          :description="
            enthalpyResult.likelyDissolves
              ? 'ΔH_mix 的放熱量足以補償（或接近補償）拆開溶質與溶劑所需的能量，配合混合熵增 ΔS > 0，溶液可自發形成。'
              : 'ΔH_solute + ΔH_solvent 遠大於 |ΔH_mix|，新產生的溶質–溶劑吸引力太弱，系統無法克服能量門檻而分層。'
          "
        />
      </div>

      <!-- SVG Enthalpy Diagram -->
      <div class="lg:col-span-7 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span class="text-xs font-semibold text-slate-700 dark:text-stone-300">
              黑斯定律三步驟溶解焓能階圖（ΔH<sub>soln</sub> = ΔH<sub>solute</sub> + ΔH<sub>solvent</sub> + ΔH<sub>mix</sub>）
            </span>
          </div>
          <svg viewBox="0 0 420 250" class="w-full h-auto max-w-full select-none" role="img" aria-label="三步驟溶解焓能階圖">
            <defs>
              <marker id="ch13-arr-up" viewBox="0 0 10 10" refX="5" refY="2" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 9 L 5 1 L 9 9 z" fill="#d97706" />
              </marker>
              <marker id="ch13-arr-down" viewBox="0 0 10 10" refX="5" refY="8" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1 L 5 9 L 9 1 z" fill="#0d9488" />
              </marker>
              <marker id="ch13-arr-net" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 0 L 10 5 L 0 10 z" :fill="enthalpyResult.deltaHSoln < 0 ? '#e11d48' : '#0284c7'" />
              </marker>
            </defs>

            <!-- Y axis -->
            <line x1="36" y1="230" x2="36" y2="18" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <polygon points="36,12 32,22 40,22" fill="var(--chem-svg-axis)" />
            <text x="16" y="130" transform="rotate(-90 16 130)" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">
              焓 Enthalpy (H)
            </text>

            <!-- Initial baseline -->
            <line x1="44" :y1="baseY" x2="398" :y2="baseY" stroke="var(--chem-svg-grid-slate)" stroke-width="1" stroke-dasharray="4 3" />
            <line x1="56" :y1="baseY" x2="128" :y2="baseY" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
            <text x="92" :y="baseY + 15" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">
              純溶質 + 純溶劑
            </text>
            <text x="92" :y="baseY + 29" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">
              H_initial
            </text>

            <!-- Step 1: Solute separated -->
            <line x1="126" :y1="baseY - 2" x2="126" :y2="soluteTopY + 4" stroke="#d97706" stroke-width="2.2" marker-end="url(#ch13-arr-up)" />
            <line x1="112" :y1="soluteTopY" x2="178" :y2="soluteTopY" stroke="#d97706" stroke-width="2" stroke-dasharray="3 2" />
            <text x="148" :y="(baseY + soluteTopY) / 2 + 4" font-size="11" font-weight="600" fill="var(--chem-svg-amber-text)">
              ΔH_solute
            </text>

            <!-- Step 2: Solvent separated -->
            <line x1="196" :y1="soluteTopY - 2" x2="196" :y2="totalBreakTopY + 4" stroke="#d97706" stroke-width="2.2" marker-end="url(#ch13-arr-up)" />
            <line x1="176" :y1="totalBreakTopY" x2="296" :y2="totalBreakTopY" stroke="#d97706" stroke-width="2.5" />
            <text x="236" :y="totalBreakTopY - 6" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-amber-text)">
              分散的溶質 + 分散的溶劑
            </text>
            <text x="206" :y="(soluteTopY + totalBreakTopY) / 2 + 4" font-size="10" font-weight="600" fill="var(--chem-svg-amber-text)">
              +ΔH_solvent
            </text>

            <!-- Step 3: Mixing (Exothermic downward arrow) -->
            <line x1="278" :y1="totalBreakTopY + 2" x2="278" :y2="finalY - 4" stroke="#0d9488" stroke-width="2.4" marker-end="url(#ch13-arr-down)" />
            <text x="290" :y="(totalBreakTopY + finalY) / 2 + 4" font-size="11" font-weight="600" fill="var(--chem-svg-teal-text)">
              ΔH_mix
            </text>

            <!-- Final Solution State -->
            <line x1="296" :y1="finalY" x2="394" :y2="finalY" :stroke="enthalpyResult.deltaHSoln < 0 ? '#e11d48' : '#0284c7'" stroke-width="3" />
            <text x="345" :y="finalY + (enthalpyResult.deltaHSoln < 0 ? 15 : -8)" text-anchor="middle" font-size="11" font-weight="700" :fill="enthalpyResult.deltaHSoln < 0 ? 'var(--chem-svg-rose-text)' : 'var(--chem-svg-sky-text)'">
              溶液 (H_final)
            </text>

            <!-- Net ΔH_soln arrow -->
            <line
              x1="360"
              :y1="baseY"
              x2="360"
              :y2="finalY"
              :stroke="enthalpyResult.deltaHSoln < 0 ? '#e11d48' : '#0284c7'"
              stroke-width="2.5"
              stroke-dasharray="4 2"
              marker-end="url(#ch13-arr-net)"
            />
            <text
              x="366"
              :y="(baseY + finalY) / 2 + 4"
              font-size="11"
              font-weight="700"
              :fill="enthalpyResult.deltaHSoln < 0 ? 'var(--chem-svg-rose-text)' : 'var(--chem-svg-sky-text)'"
            >
              ΔH_soln
            </text>
          </svg>
        </div>
      </div>
    </div>

    <!-- Tab 2: Hydration & Physical vs Chemical Dissolution -->
    <div v-else class="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 min-w-0">
        <div class="text-sm font-bold text-slate-800 dark:text-stone-100 mb-2">
          水合作用（Hydration）：極性水分子如何拆解離子晶體？
        </div>
        <svg viewBox="0 0 360 190" class="w-full h-auto max-w-full select-none" role="img" aria-label="鈉離子與氯離子的水合作用示意圖">
          <!-- Hydrated Na+ (Left) -->
          <circle cx="95" cy="95" r="20" fill="#7c3aed" />
          <text x="95" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">Na⁺</text>
          <!-- Water molecules pointing O (red, δ-) toward Na+ -->
          <g v-for="(angle, idx) in [0, 90, 180, 270]" :key="'na-' + idx" :transform="`translate(95 95) rotate(${angle})`">
            <line x1="22" y1="0" x2="36" y2="0" stroke="var(--chem-svg-axis)" stroke-width="1.2" stroke-dasharray="2 2" />
            <circle cx="46" cy="0" r="9" fill="#e11d48" />
            <text x="46" y="3" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">O</text>
            <circle cx="57" cy="-9" r="5.5" fill="#cbd5e1" stroke="#475569" stroke-width="1" />
            <circle cx="57" cy="9" r="5.5" fill="#cbd5e1" stroke="#475569" stroke-width="1" />
          </g>
          <text x="95" y="176" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">
            水分子負電端 (O, δ⁻) 朝向 Na⁺
          </text>

          <!-- Hydrated Cl- (Right) -->
          <circle cx="265" cy="95" r="24" fill="#059669" />
          <text x="265" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">Cl⁻</text>
          <!-- Water molecules pointing H (white, δ+) toward Cl- -->
          <g v-for="(angle, idx) in [0, 90, 180, 270]" :key="'cl-' + idx" :transform="`translate(265 95) rotate(${angle})`">
            <line x1="26" y1="0" x2="38" y2="0" stroke="var(--chem-svg-axis)" stroke-width="1.2" stroke-dasharray="2 2" />
            <circle cx="45" cy="-8" r="5.5" fill="#cbd5e1" stroke="#475569" stroke-width="1" />
            <circle cx="45" cy="8" r="5.5" fill="#cbd5e1" stroke="#475569" stroke-width="1" />
            <circle cx="56" cy="0" r="9" fill="#e11d48" />
            <text x="56" y="3" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">O</text>
          </g>
          <text x="265" y="176" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">
            水分子正電端 (H, δ⁺) 朝向 Cl⁻
          </text>
        </svg>
        <p class="text-xs text-slate-600 dark:text-stone-400 mt-2 leading-relaxed">
          溶劑分子包圍溶質粒子的過程稱為<strong>溶劑合（Solvation）</strong>；當溶劑為水時特稱為<strong>水合（Hydration）</strong>。強烈的離子–偶極力能把表面離子拉離晶格。
        </p>
      </div>

      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3 min-w-0">
        <div class="text-sm font-bold text-slate-800 dark:text-stone-100">
          小心區分：物理溶解 vs. 化學反應
        </div>
        <div class="rounded-lg border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/35 p-3 text-xs leading-relaxed text-slate-700 dark:text-stone-300">
          <div class="font-bold text-teal-800 dark:text-teal-300 mb-1">物理溶解（Physical Dissolution）</div>
          將 NaCl(s) 溶於水後若將水蒸乾，會重新得到原本的白色 <strong>NaCl(s)</strong> 晶體，溶質本質沒有改變。本章探討的溶液性質皆屬於此類可逆物理過程。
        </div>
        <div class="rounded-lg border border-rose-200 dark:border-rose-800/70 bg-rose-50/50 dark:bg-rose-950/35 p-3 text-xs leading-relaxed text-slate-700 dark:text-stone-300">
          <div class="font-bold text-rose-800 dark:text-rose-300 mb-1">化學反應導致的「溶解」（Chemical Reaction）</div>
          把金屬鎳放入鹽酸中，金屬消失並形成翠綠色溶液：
          <div class="font-mono text-xs my-1.5 text-slate-900 dark:text-stone-100">
            Ni(s) + 2 HCl(aq) → NiCl<sub>2</sub>(aq) + H<sub>2</sub>(g)
          </div>
          將溶液蒸乾後得到的不是鎳金屬，而是綠色結晶水合物 <strong>NiCl<sub>2</sub>·6H<sub>2</sub>O(s)</strong>（六水合氯化鎳(II)）。
        </div>
      </div>
    </div>
  </section>
</template>
