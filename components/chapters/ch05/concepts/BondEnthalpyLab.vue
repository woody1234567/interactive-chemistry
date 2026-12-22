<script setup lang="ts">
import { computed, ref } from 'vue'
import { BOND_REACTION_PRESETS, calcEnthalpyFromBondEnthalpies } from '~/utils/ch05Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedId = ref(BOND_REACTION_PRESETS[0]!.id)

const preset = computed(
  () => BOND_REACTION_PRESETS.find((p) => p.id === selectedId.value) ?? BOND_REACTION_PRESETS[0]!
)

const result = computed(() =>
  calcEnthalpyFromBondEnthalpies(preset.value.bondsBroken, preset.value.bondsFormed)
)

const diffFromExact = computed(() => result.value.estimatedDeltaH - preset.value.exactDeltaHkJ)

function selectPreset(id: string) {
  selectedId.value = id
  emit('complete')
}

function resetDefaults() {
  selectPreset(BOND_REACTION_PRESETS[0]!.id)
}

// SVG bar heights proportional to broken & formed bond energies
const maxEnergy = computed(() => Math.max(result.value.totalBroken, result.value.totalFormed, 1))
const reactantY = 128
const peakY = 30
const productY = computed(() => {
  const dropRatio = result.value.totalFormed / maxEnergy.value
  const riseRatio = result.value.totalBroken / maxEnergy.value
  const netShift = (dropRatio - riseRatio) * 98
  return Math.min(198, Math.max(48, reactantY + netShift))
})
</script>

<template>
  <section
    id="sec-bond-enthalpy"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <span class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          微觀鍵結估算 · 平均鍵能
        </span>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          鍵能估算反應焓（Bond Enthalpies）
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

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/60 dark:bg-teal-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 沒有生成焓表怎麼辦？直接數「斷了幾根鍵、接了幾根鍵」！
      </div>
      當我們想預測一個全新氣相分子的反應熱，卻查不到它的 ΔH<sub>f</sub>° 時，可以直接想像反應分兩步：先花能量把反應物的化學鍵全部拆斷（ΔH₁ &gt; 0），再把原子重新接成產物釋放能量（ΔH₂ &lt; 0）。注意公式順序與生成焓<strong>剛好相反</strong>：<strong>ΔH<sub>rxn</sub> ≈ ΣD(斷鍵) − ΣD(成鍵)</strong>！
    </div>

    <div class="mt-4 flex flex-wrap gap-2">
      <UButton
        v-for="p in BOND_REACTION_PRESETS"
        :key="p.id"
        size="xs"
        :variant="selectedId === p.id ? 'solid' : 'soft'"
        :color="selectedId === p.id ? 'primary' : 'neutral'"
        @click="selectPreset(p.id)"
      >
        {{ p.nameZh }}
      </UButton>
    </div>

    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <!-- Bond tallying panel -->
      <div class="lg:col-span-7 min-w-0 space-y-4">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3">
          <div class="font-mono text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
            {{ preset.equation }}
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-amber-200 dark:border-amber-800/70 p-3">
              <div class="font-bold text-amber-800 dark:text-amber-300 mb-1.5">
                步驟 ① 斷裂的鍵（吸熱 +）
              </div>
              <div v-for="b in preset.bondsBroken" :key="b.bond" class="font-mono text-slate-700 dark:text-stone-300">
                {{ b.count }} × ({{ b.bond }}) × {{ b.enthalpy }} = +{{ b.count * b.enthalpy }} kJ
              </div>
              <div class="mt-1.5 border-t border-stone-200 dark:border-stone-700 pt-1 font-mono font-bold text-amber-700 dark:text-amber-300">
                ΣD(斷鍵) = +{{ result.totalBroken }} kJ
              </div>
            </div>

            <div class="rounded-lg bg-white dark:bg-stone-900 border border-teal-200 dark:border-teal-800/70 p-3">
              <div class="font-bold text-teal-800 dark:text-teal-300 mb-1.5">
                步驟 ② 生成的鍵（放熱 −）
              </div>
              <div v-for="b in preset.bondsFormed" :key="b.bond" class="font-mono text-slate-700 dark:text-stone-300">
                {{ b.count }} × ({{ b.bond }}) × {{ b.enthalpy }} = −{{ b.count * b.enthalpy }} kJ
              </div>
              <div class="mt-1.5 border-t border-stone-200 dark:border-stone-700 pt-1 font-mono font-bold text-teal-700 dark:text-teal-300">
                −ΣD(成鍵) = −{{ result.totalFormed }} kJ
              </div>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3">
              <div class="text-xs text-slate-500 dark:text-stone-400">平均鍵能估算 ΔH</div>
              <div class="mt-1 font-mono text-base font-bold text-rose-700 dark:text-rose-400">
                {{ result.estimatedDeltaH }} kJ
              </div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3">
              <div class="text-xs text-slate-500 dark:text-stone-400">標準生成焓精確值</div>
              <div class="mt-1 font-mono text-base font-bold text-slate-900 dark:text-stone-100">
                {{ preset.exactDeltaHkJ }} kJ
              </div>
              <div class="text-xs text-slate-500 dark:text-stone-400">誤差 {{ diffFromExact > 0 ? `+${diffFromExact.toFixed(1)}` : diffFromExact.toFixed(1) }} kJ</div>
            </div>
          </div>
        </div>

        <UAlert
          color="secondary"
          variant="soft"
          icon="i-lucide-alert-triangle"
          title="使用限制：僅適用於氣相反應"
          :description="preset.noteZh"
        />
      </div>

      <!-- Two-step Bond Energy SVG -->
      <div class="lg:col-span-5 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 340 230" class="w-full h-auto max-w-full select-none">
            <line x1="36" y1="18" x2="36" y2="206" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <text x="14" y="114" fill="var(--chem-svg-text)" font-size="11" font-weight="600" transform="rotate(-90 14 114)" text-anchor="middle">
              焓 Enthalpy (H)
            </text>

            <!-- Isolated gaseous atoms level -->
            <line x1="90" :y1="peakY" x2="265" :y2="peakY" stroke="var(--chem-svg-axis)" stroke-width="2" stroke-dasharray="4 3" />
            <text x="178" :y="peakY - 8" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11" font-weight="700">
              自由氣態原子（全部斷鍵）
            </text>

            <!-- Reactants -->
            <line x1="52" :y1="reactantY" x2="145" :y2="reactantY" stroke="#d97706" stroke-width="3" />
            <text x="98" :y="reactantY + 16" text-anchor="middle" fill="var(--chem-svg-amber-text)" font-size="11" font-weight="700">
              反應物
            </text>

            <!-- Arrow up: break bonds -->
            <line x1="115" :y1="reactantY" x2="115" :y2="peakY + 5" stroke="#d97706" stroke-width="2.5" />
            <polygon :points="`115,${peakY + 2} 110,${peakY + 11} 120,${peakY + 11}`" fill="#d97706" />
            <text x="52" y="84" fill="var(--chem-svg-amber-text)" font-size="11" font-weight="700">
              +{{ result.totalBroken }}
            </text>

            <!-- Products -->
            <line x1="195" :y1="productY" x2="310" :y2="productY" stroke="#0d9488" stroke-width="3" />
            <text x="252" :y="productY + 16" text-anchor="middle" fill="var(--chem-svg-teal-text)" font-size="11" font-weight="700">
              產物
            </text>

            <!-- Arrow down: form bonds -->
            <line x1="230" :y1="peakY" x2="230" :y2="productY - 5" stroke="#0d9488" stroke-width="2.5" />
            <polygon :points="`230,${productY - 2} 225,${productY - 11} 235,${productY - 11}`" fill="#0d9488" />
            <text x="242" y="100" fill="var(--chem-svg-teal-text)" font-size="11" font-weight="700">
              −{{ result.totalFormed }}
            </text>

            <!-- Net ΔH -->
            <line x1="168" :y1="reactantY" x2="168" :y2="productY" stroke="#e11d48" stroke-width="2.5" />
            <text x="168" y="222" text-anchor="middle" fill="var(--chem-svg-rose-text)" font-size="12" font-weight="700">
              估算 ΔH = {{ result.estimatedDeltaH }} kJ
            </text>
          </svg>
        </div>
      </div>
    </div>
  </section>
</template>
