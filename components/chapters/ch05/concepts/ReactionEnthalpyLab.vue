<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  THERMOCHEMICAL_REACTIONS,
  calcReactionHeatFromMass,
  scaleThermochemicalDeltaH
} from '~/utils/ch05Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedId = ref(THERMOCHEMICAL_REACTIONS[0]!.id)
const multiplier = ref(1)
const isReversed = ref(false)
const useAltPhase = ref(false)
const massG = ref(THERMOCHEMICAL_REACTIONS[0]!.defaultMassG)

const preset = computed(
  () => THERMOCHEMICAL_REACTIONS.find((r) => r.id === selectedId.value) ?? THERMOCHEMICAL_REACTIONS[0]!
)

function selectPreset(id: string) {
  selectedId.value = id
  const found = THERMOCHEMICAL_REACTIONS.find((r) => r.id === id)
  if (found) {
    massG.value = found.defaultMassG
  }
  multiplier.value = 1
  isReversed.value = false
  useAltPhase.value = false
  emit('complete')
}

function resetDefaults() {
  selectPreset(THERMOCHEMICAL_REACTIONS[0]!.id)
}

const activeBaseDeltaH = computed(() => {
  if (useAltPhase.value && preset.value.altPhaseDeltaHkJ !== undefined) {
    return preset.value.altPhaseDeltaHkJ
  }
  return preset.value.deltaHkJ
})

const activeProducts = computed(() => {
  if (useAltPhase.value && preset.value.altProductsFormula) {
    return preset.value.altProductsFormula
  }
  return preset.value.productsFormula
})

const effectiveDeltaH = computed(() =>
  scaleThermochemicalDeltaH(activeBaseDeltaH.value, multiplier.value, isReversed.value)
)

const displayLeft = computed(() => (isReversed.value ? activeProducts.value : preset.value.reactantsFormula))
const displayRight = computed(() => (isReversed.value ? preset.value.reactantsFormula : activeProducts.value))

const stoichResult = computed(() =>
  calcReactionHeatFromMass(
    massG.value,
    preset.value.trackedMolarMass,
    preset.value.trackedCoeff,
    activeBaseDeltaH.value
  )
)

// Enthalpy diagram Y positions
const reactantY = computed(() => (effectiveDeltaH.value < 0 ? 52 : 168))
const productY = computed(() => (effectiveDeltaH.value < 0 ? 168 : 52))
</script>

<template>
  <section
    id="sec-reaction-enthalpy"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <span class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          熱化學計量 · 反應焓與三大規則
        </span>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          反應焓與熱化學方程式（Enthalpies of Reaction）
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

    <div class="mt-3 rounded-xl border-l-4 border-rose-400 bg-rose-50/50 dark:bg-rose-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300 mb-1">
        背景故事 · 氫氣球爆炸與水蒸氣偷走的熱量
      </div>
      點燃氫氣與氧氣會瞬間爆出火球（ΔH &lt; 0，放熱），因為產物水分子的焓比反應物更低。在化學中，把反應焓 ΔH<sub>rxn</sub> = H<sub>產物</sub> − H<sub>反應物</sub> 寫在平衡方程式旁，就叫做<strong>熱化學方程式（Thermochemical Equation）</strong>。操作下方沙盒，觀察「倍率、逆反應、物態」如何改變 ΔH！
    </div>

    <!-- Reaction selector -->
    <div class="mt-4 flex flex-wrap gap-2">
      <UButton
        v-for="r in THERMOCHEMICAL_REACTIONS"
        :key="r.id"
        size="xs"
        :variant="selectedId === r.id ? 'solid' : 'soft'"
        :color="selectedId === r.id ? 'primary' : 'neutral'"
        @click="selectPreset(r.id)"
      >
        {{ r.nameZh }}
      </UButton>
    </div>

    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <!-- Rules sandbox + Stoichiometry -->
      <div class="lg:col-span-7 min-w-0 space-y-4">
        <!-- Equation display card -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span class="text-xs font-semibold text-slate-500 dark:text-stone-400">
              目前熱化學方程式（倍率 ×{{ multiplier }}）
            </span>
            <UBadge :color="effectiveDeltaH < 0 ? 'error' : 'primary'" variant="subtle">
              {{ effectiveDeltaH < 0 ? '放熱反應（ΔH < 0）' : '吸熱反應（ΔH > 0）' }}
            </UBadge>
          </div>
          <div class="font-mono text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100 break-words">
            <span v-if="multiplier !== 1" class="text-teal-700 dark:text-teal-300">{{ multiplier }} × [ </span>
            {{ displayLeft }} → {{ displayRight }}
            <span v-if="multiplier !== 1" class="text-teal-700 dark:text-teal-300"> ]</span>
          </div>
          <div
            class="mt-2 font-mono text-lg font-bold"
            :class="effectiveDeltaH < 0 ? 'text-rose-700 dark:text-rose-400' : 'text-teal-700 dark:text-teal-300'"
          >
            ΔH = {{ effectiveDeltaH > 0 ? `+${effectiveDeltaH.toFixed(1)}` : effectiveDeltaH.toFixed(1) }} kJ
          </div>

          <!-- Controls for the 3 rules -->
          <div class="mt-4 flex flex-wrap gap-2">
            <UButton
              v-for="m in [0.5, 1, 2, 3]"
              :key="m"
              size="xs"
              :variant="multiplier === m ? 'solid' : 'outline'"
              color="primary"
              @click="multiplier = m; emit('complete')"
            >
              規則 1：倍率 ×{{ m }}
            </UButton>
            <UButton
              size="xs"
              :variant="isReversed ? 'solid' : 'outline'"
              color="secondary"
              icon="i-lucide-arrow-left-right"
              @click="isReversed = !isReversed; emit('complete')"
            >
              規則 2：{{ isReversed ? '已反轉（ΔH 變號）' : '反轉反應' }}
            </UButton>
            <UButton
              v-if="preset.altPhaseLabel"
              size="xs"
              :variant="useAltPhase ? 'solid' : 'outline'"
              color="neutral"
              @click="useAltPhase = !useAltPhase; emit('complete')"
            >
              規則 3：{{ useAltPhase ? '切回預設物態' : preset.altPhaseLabel }}
            </UButton>
          </div>
        </div>

        <!-- Mass-to-Heat Stoichiometry Calculator -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 space-y-3">
          <div class="text-sm font-bold text-slate-900 dark:text-stone-100">
            反應熱計量換算（克 → 莫耳 → kJ）
          </div>
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-stone-200 mb-1">
              <span>參與反應的 {{ preset.trackedSpecies }} 質量</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ massG.toFixed(2) }} g</span>
            </div>
            <input
              v-model.number="massG"
              type="range"
              min="1"
              max="25"
              step="0.05"
              class="chem-slider"
              @input="emit('complete')"
            >
          </div>
          <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 p-3 text-xs sm:text-sm font-mono space-y-1 text-slate-700 dark:text-stone-300">
            <div>
              ① 莫耳數 = {{ massG.toFixed(2) }} g ÷ {{ preset.trackedMolarMass }} g/mol =
              <strong>{{ stoichResult.moles.toFixed(3) }} mol {{ preset.trackedSpecies }}</strong>
            </div>
            <div>
              ② 反應熱 = ({{ stoichResult.moles.toFixed(3) }} mol ÷ {{ preset.trackedCoeff }} mol) × ({{ activeBaseDeltaH }} kJ) =
              <strong class="text-rose-700 dark:text-rose-400">{{ stoichResult.heatkJ.toFixed(1) }} kJ</strong>
            </div>
          </div>
        </div>
      </div>

      <!-- SVG Enthalpy Diagram -->
      <div class="lg:col-span-5 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 340 220" class="w-full h-auto max-w-full select-none">
            <line x1="40" y1="18" x2="40" y2="200" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <text x="16" y="110" fill="var(--chem-svg-text)" font-size="11" font-weight="600" transform="rotate(-90 16 110)" text-anchor="middle">
              焓 Enthalpy (H)
            </text>

            <!-- Reactants line -->
            <line x1="65" :y1="reactantY" x2="175" :y2="reactantY" stroke="var(--chem-svg-axis)" stroke-width="3" />
            <text x="120" :y="reactantY - 10" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11" font-weight="600">
              反應物（初態）
            </text>

            <!-- Products line -->
            <line
              x1="195"
              :y1="productY"
              x2="315"
              :y2="productY"
              :stroke="effectiveDeltaH < 0 ? '#e11d48' : '#0d9488'"
              stroke-width="3"
            />
            <text
              x="255"
              :y="productY - 10"
              text-anchor="middle"
              :fill="effectiveDeltaH < 0 ? 'var(--chem-svg-rose-text)' : 'var(--chem-svg-teal-text)'"
              font-size="11"
              font-weight="700"
            >
              產物（末態）
            </text>

            <!-- Arrow -->
            <line
              x1="185"
              :y1="reactantY"
              x2="185"
              :y2="productY"
              :stroke="effectiveDeltaH < 0 ? '#e11d48' : '#0d9488'"
              stroke-width="2.5"
            />
            <polygon
              v-if="effectiveDeltaH < 0"
              :points="`185,${productY + 2} 179,${productY - 9} 191,${productY - 9}`"
              fill="#e11d48"
            />
            <polygon
              v-else
              :points="`185,${productY - 2} 179,${productY + 9} 191,${productY + 9}`"
              fill="#0d9488"
            />

            <text
              x="255"
              y="114"
              text-anchor="middle"
              :fill="effectiveDeltaH < 0 ? 'var(--chem-svg-rose-text)' : 'var(--chem-svg-teal-text)'"
              font-size="13"
              font-weight="700"
            >
              ΔH = {{ effectiveDeltaH > 0 ? `+${effectiveDeltaH.toFixed(1)}` : effectiveDeltaH.toFixed(1) }} kJ
            </text>
          </svg>
        </div>
      </div>
    </div>
  </section>
</template>
