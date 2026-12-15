<script setup lang="ts">
import { computed, ref } from 'vue'
import { STOICHIOMETRY_PRESETS, calculateStoichiometry } from '~/utils/ch03Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedId = ref(STOICHIOMETRY_PRESETS[0]!.id)
const gramsA = ref(STOICHIOMETRY_PRESETS[0]!.defaultGramsA)

const currentPreset = computed(
  () => STOICHIOMETRY_PRESETS.find((p) => p.id === selectedId.value) ?? STOICHIOMETRY_PRESETS[0]!
)

const result = computed(() =>
  calculateStoichiometry(
    gramsA.value,
    currentPreset.value.speciesA.molarMass,
    currentPreset.value.speciesA.coeff,
    currentPreset.value.speciesB.molarMass,
    currentPreset.value.speciesB.coeff
  )
)

function selectPreset(id: string) {
  const found = STOICHIOMETRY_PRESETS.find((p) => p.id === id)
  if (found) {
    selectedId.value = found.id
    gramsA.value = found.defaultGramsA
    emit('complete')
  }
}

function resetDefaults() {
  selectedId.value = STOICHIOMETRY_PRESETS[0]!.id
  gramsA.value = STOICHIOMETRY_PRESETS[0]!.defaultGramsA
}
</script>

<template>
  <section
    id="sec-stoichiometry"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 6 · 反應化學計量
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          三步驟質量對質量換算器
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

    <div class="rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 太空艙裡需要多少公斤的二氧化碳吸收劑？
      </div>
      在密封的太空船座艙裡，太空人不斷呼出二氧化碳（CO₂）；工程師必須在發射前精準計算需要攜帶多少固體氫氧化鋰（LiOH）來吸收這些廢氣，少帶會危及生命，多帶則浪費寶貴的燃料與載重。平衡方程式的係數代表<strong>莫耳數比例</strong>，透過「<strong>克 A → 莫耳 A → 莫耳 B → 克 B</strong>」的三步驟流程，就能串聯起所有反應物與產物的質量！
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="preset in STOICHIOMETRY_PRESETS"
        :key="preset.id"
        size="xs"
        :color="selectedId === preset.id ? 'primary' : 'neutral'"
        :variant="selectedId === preset.id ? 'solid' : 'outline'"
        @click="selectPreset(preset.id)"
      >
        {{ preset.titleZh }}
      </UButton>
    </div>

    <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div class="font-mono text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100" v-html="currentPreset.equationHtml" />
        <UBadge color="secondary" variant="soft" size="sm">
          計量比：{{ currentPreset.speciesA.coeff }} mol {{ currentPreset.speciesA.formula }} ≙ {{ currentPreset.speciesB.coeff }} mol {{ currentPreset.speciesB.formula }}
        </UBadge>
      </div>

      <p class="text-xs sm:text-sm text-slate-600 dark:text-stone-400">
        {{ currentPreset.contextZh }}
      </p>

      <div class="space-y-2">
        <div class="flex items-center justify-between text-xs sm:text-sm font-semibold">
          <span class="text-slate-700 dark:text-stone-300">
            輸入 {{ currentPreset.speciesA.nameZh }}（{{ currentPreset.speciesA.formula }}）質量
          </span>
          <span class="font-mono text-teal-700 dark:text-teal-300">{{ gramsA.toFixed(2) }} g</span>
        </div>
        <input
          v-model.number="gramsA"
          type="range"
          :min="currentPreset.minGramsA"
          :max="currentPreset.maxGramsA"
          :step="currentPreset.stepGramsA"
          class="chem-slider"
          @input="emit('complete')"
        />
      </div>

      <!-- 3-Step Dimensional Analysis Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div class="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-3">
          <div class="text-[11px] font-semibold text-slate-500 dark:text-stone-400">
            起點 · {{ currentPreset.speciesA.formula }} 克數
          </div>
          <div class="text-lg font-extrabold font-mono text-slate-900 dark:text-stone-100 mt-1">
            {{ result.gramsA.toFixed(2) }} g
          </div>
          <div class="text-[11px] text-slate-500 dark:text-stone-400 mt-0.5">
            莫耳質量 {{ currentPreset.speciesA.molarMass.toFixed(2) }} g/mol
          </div>
        </div>

        <div class="rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/40 dark:bg-teal-950/30 p-3">
          <div class="text-[11px] font-semibold text-teal-700 dark:text-teal-300">
            步驟 1 · {{ currentPreset.speciesA.formula }} 莫耳數
          </div>
          <div class="text-lg font-extrabold font-mono text-teal-700 dark:text-teal-300 mt-1">
            {{ result.molesA.toFixed(4) }} mol
          </div>
          <div class="text-[11px] text-slate-600 dark:text-stone-400 mt-0.5">
            {{ result.gramsA.toFixed(2) }} ÷ {{ currentPreset.speciesA.molarMass.toFixed(2) }}
          </div>
        </div>

        <div class="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/40 dark:bg-amber-950/30 p-3">
          <div class="text-[11px] font-semibold text-amber-700 dark:text-amber-300">
            步驟 2 · {{ currentPreset.speciesB.formula }} 莫耳數
          </div>
          <div class="text-lg font-extrabold font-mono text-amber-700 dark:text-amber-300 mt-1">
            {{ result.molesB.toFixed(4) }} mol
          </div>
          <div class="text-[11px] text-slate-600 dark:text-stone-400 mt-0.5">
            × ({{ currentPreset.speciesB.coeff }} / {{ currentPreset.speciesA.coeff }})
          </div>
        </div>

        <div class="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/30 p-3">
          <div class="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
            步驟 3 · {{ currentPreset.speciesB.formula }} 克數
          </div>
          <div class="text-lg font-extrabold font-mono text-emerald-700 dark:text-emerald-300 mt-1">
            {{ result.gramsB.toFixed(3) }} g
          </div>
          <div class="text-[11px] text-slate-600 dark:text-stone-400 mt-0.5">
            × {{ currentPreset.speciesB.molarMass.toFixed(2) }} g/mol
          </div>
        </div>
      </div>

      <UAlert
        color="neutral"
        variant="soft"
        icon="i-lucide-flame"
        title="反應熱也是化學計量的一部分"
        description="化學反應吸收或放出的熱量同樣與莫耳數成正比。例如 1 mol 辛烷（C₈H₁₈）完全燃燒放出 5470 kJ 熱量，若燃燒 2 mol 就會放出 10940 kJ。"
      />
    </div>
  </section>
</template>
