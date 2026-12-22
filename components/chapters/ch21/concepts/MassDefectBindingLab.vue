<script setup lang="ts">
import {
  BINDING_ENERGY_CURVE_POINTS,
  BINDING_ENERGY_PRESETS,
  computeBindingEnergy,
  energyPerMolFromDeltaU
} from '~/utils/ch21Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const selectedId = ref<string>('he4')
const customDeltaU = ref<number>(-0.0046)

const activePreset = computed(
  () => BINDING_ENERGY_PRESETS.find((p) => p.id === selectedId.value) ?? BINDING_ENERGY_PRESETS[1]!
)

const bindingResult = computed(() =>
  computeBindingEnergy(activePreset.value.z, activePreset.value.a, activePreset.value.nuclearMassU)
)

const reactionEnergyJPerMol = computed(() => energyPerMolFromDeltaU(customDeltaU.value))
const methaneEquivalentMols = computed(() => Math.abs(reactionEnergyJPerMol.value) / 890000)

// SVG Binding Energy Curve
const svgW = 400
const svgH = 230
const padL = 52
const padR = 16
const padT = 18
const padB = 36

function xOf(a: number) {
  return padL + (a / 240) * (svgW - padL - padR)
}

function yOf(be12: number) {
  return svgH - padB - (be12 / 1.55) * (svgH - padT - padB)
}

const curvePath = computed(() => {
  return `M ${BINDING_ENERGY_CURVE_POINTS.map((p) => `${xOf(p.a).toFixed(1)},${yOf(p.bePerNucleon12).toFixed(1)}`).join(' L ')}`
})

function selectNuclide(id: string) {
  selectedId.value = id
  emit('complete')
}

function resetLab() {
  selectedId.value = 'he4'
  customDeltaU.value = -0.0046
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <!-- Header -->
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="warning" variant="subtle" size="xs">21-6 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">
            Mass–Energy Equivalence &amp; Nuclear Binding Energy
          </span>
        </div>
        <h2 class="mt-1 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
          質量虧損計算器與每核子束縛能曲線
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

    <!-- Self-contained Story -->
    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-amber-950/30 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold tracking-wider text-amber-800 uppercase dark:text-amber-300">
        背景故事 · 拼在一起反而「變輕」的原子核！
      </div>
      把 2 顆質子與 2 顆中子分開秤重，總質量是 4.03188 u；但一旦將它們緊密結合成一個氦-4 原子核，實測質量卻只剩 4.00150 u——憑空少了 0.03038 u！愛因斯坦的 <strong>E = mc²</strong> 揭曉了謎底：這段消失的<strong>質量虧損（Mass Defect）</strong>全都化成了把核子牢牢鎖住的<strong>核束縛能（Nuclear Binding Energy）</strong>。這正是核反應釋放能量比燃燒石油高出數十萬倍的根本原因。
    </div>

    <!-- Nuclide Selector -->
    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="item in BINDING_ENERGY_PRESETS"
        :key="item.id"
        size="xs"
        :color="selectedId === item.id ? 'secondary' : 'neutral'"
        :variant="selectedId === item.id ? 'solid' : 'outline'"
        @click="selectNuclide(item.id)"
      >
        {{ item.label }}
      </UButton>
    </div>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <!-- Left: Mass Defect Breakdown -->
      <div class="min-w-0 space-y-4 lg:col-span-5">
        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-3">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-100">
            {{ activePreset.label }} 質量虧損拆解（{{ bindingResult.z }} 質子 + {{ bindingResult.n }} 中子）
          </div>
          <div class="space-y-1.5 text-xs font-mono">
            <div class="flex justify-between">
              <span class="text-slate-600 dark:text-stone-400">單獨核子總質量</span>
              <span class="font-bold text-slate-900 dark:text-stone-100">{{ bindingResult.constituentMassU.toFixed(5) }} u</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-600 dark:text-stone-400">實際原子核質量</span>
              <span class="font-bold text-slate-900 dark:text-stone-100">{{ bindingResult.nuclearMassU.toFixed(5) }} u</span>
            </div>
            <div class="flex justify-between border-t border-stone-200 pt-1.5 dark:border-stone-700">
              <span class="font-bold text-rose-700 dark:text-rose-300">質量虧損 Δm</span>
              <span class="font-extrabold text-rose-700 dark:text-rose-300">{{ bindingResult.massDefectU.toFixed(5) }} u</span>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-2 pt-1">
            <div class="rounded-lg bg-white p-2.5 dark:bg-stone-900 border border-stone-200 dark:border-stone-700">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">單核總束縛能</div>
              <div class="font-mono text-sm font-extrabold text-amber-700 dark:text-amber-300">
                {{ bindingResult.bindingEnergyJ.toExponential(2) }} J
              </div>
            </div>
            <div class="rounded-lg bg-white p-2.5 dark:bg-stone-900 border border-stone-200 dark:border-stone-700">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">每核子束縛能</div>
              <div class="font-mono text-sm font-extrabold text-teal-700 dark:text-teal-300">
                {{ (bindingResult.bindingEnergyPerNucleonJ / 1e-12).toFixed(2) }} × 10⁻¹² J
              </div>
            </div>
          </div>

          <p class="text-xs text-slate-600 dark:text-stone-400">
            {{ activePreset.noteZh }}
          </p>
        </div>

        <!-- E = mc^2 Mini Calculator -->
        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-2.5">
          <div class="flex items-center justify-between text-xs">
            <span class="font-bold text-slate-800 dark:text-stone-100">ΔE = c²Δm 莫耳質量損失換算</span>
            <span class="font-mono font-bold text-rose-700 dark:text-rose-300">{{ customDeltaU.toFixed(4) }} g/mol</span>
          </div>
          <input
            v-model.number="customDeltaU"
            type="range"
            min="-0.0250"
            max="-0.0010"
            step="0.0005"
            class="chem-slider-amber"
            @input="emit('complete')"
          >
          <div class="text-xs space-y-1">
            <div>
              釋放能量 ΔE = <strong class="font-mono text-teal-700 dark:text-teal-300">{{ reactionEnergyJPerMol.toExponential(2) }} J/mol</strong>
            </div>
            <div class="text-slate-600 dark:text-stone-400">
              約相當於燃燒 <strong class="font-mono text-amber-700 dark:text-amber-300">{{ Math.round(methaneEquivalentMols).toLocaleString() }} mol</strong> 甲烷（CH₄）的熱量！
            </div>
          </div>
        </div>
      </div>

      <!-- Right: Binding Energy per Nucleon SVG Curve -->
      <div class="min-w-0 lg:col-span-7">
        <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-2">
          <div class="text-xs font-bold text-slate-700 dark:text-stone-200">
            每核子平均束縛能曲線（愈高代表原子核愈穩定）
          </div>
          <svg
            :viewBox="`0 0 ${svgW} ${svgH}`"
            class="h-auto w-full max-w-full select-none"
            role="img"
            aria-label="Binding energy per nucleon versus mass number curve"
          >
            <!-- Grid lines -->
            <g stroke="var(--chem-svg-grid)" stroke-width="1">
              <line v-for="v in [0.4, 0.8, 1.2, 1.4]" :key="`g-${v}`" :x1="padL" :y1="yOf(v)" :x2="svgW - padR" :y2="yOf(v)" />
            </g>

            <!-- Peak Fe-56 dashed vertical -->
            <line :x1="xOf(56)" :y1="padT" :x2="xOf(56)" :y2="svgH - padB" stroke="#d97706" stroke-width="1.3" stroke-dasharray="4 3" />

            <!-- Fusion & Fission direction hints -->
            <text :x="xOf(28)" :y="yOf(0.58)" text-anchor="middle" class="fill-teal-700 dark:fill-teal-300 text-[11px] font-bold">
              核融合 →
            </text>
            <text :x="xOf(28)" :y="yOf(0.42)" text-anchor="middle" class="fill-slate-500 dark:fill-stone-400 text-[10px]">
              輕核結合放熱
            </text>

            <text :x="xOf(175)" :y="yOf(0.95)" text-anchor="middle" class="fill-amber-700 dark:fill-amber-300 text-[11px] font-bold">
              ← 核分裂
            </text>
            <text :x="xOf(175)" :y="yOf(0.79)" text-anchor="middle" class="fill-slate-500 dark:fill-stone-400 text-[10px]">
              重核分裂放熱
            </text>

            <!-- Curve -->
            <path :d="curvePath" fill="none" stroke="#e11d48" stroke-width="2.5" />

            <!-- Key Landmark Labels -->
            <circle :cx="xOf(56)" :cy="yOf(1.41)" r="4" fill="#d97706" />
            <text :x="xOf(56)" :y="yOf(1.41) - 7" text-anchor="middle" class="fill-amber-800 dark:fill-amber-300 text-[11px] font-bold">
              ⁵⁶Fe 頂峰
            </text>

            <!-- Selected Nuclide Highlight -->
            <circle
              :cx="xOf(bindingResult.a)"
              :cy="yOf(bindingResult.bindingEnergyPerNucleonJ / 1e-12)"
              r="6"
              fill="#0d9488"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="2"
            />

            <!-- Axes -->
            <line :x1="padL" :y1="padT" :x2="padL" :y2="svgH - padB" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line :x1="padL" :y1="svgH - padB" :x2="svgW - padR" :y2="svgH - padB" stroke="var(--chem-svg-axis)" stroke-width="1.5" />

            <!-- Tick labels -->
            <g class="fill-slate-600 dark:fill-stone-400 text-[10px]" text-anchor="middle">
              <text v-for="aTick in [0, 40, 80, 120, 160, 200, 240]" :key="`tx-${aTick}`" :x="xOf(aTick)" :y="svgH - padB + 14">{{ aTick }}</text>
              <text :x="(padL + svgW - padR) / 2" :y="svgH - 6" class="font-bold text-[11px]">質量數 A (Mass Number)</text>
            </g>
            <g class="fill-slate-600 dark:fill-stone-400 text-[10px]" text-anchor="end">
              <text v-for="v in [0, 0.4, 0.8, 1.2, 1.4]" :key="`ty-${v}`" :x="padL - 6" :y="yOf(v) + 4">{{ v.toFixed(1) }}</text>
            </g>
            <text
              :x="14"
              :y="(padT + svgH - padB) / 2"
              :transform="`rotate(-90, 14, ${(padT + svgH - padB) / 2})`"
              text-anchor="middle"
              class="fill-slate-600 dark:fill-stone-400 text-[10px] font-bold"
            >
              每核子束縛能 (10⁻¹² J)
            </text>
          </svg>
        </div>
      </div>
    </div>
  </section>
</template>
