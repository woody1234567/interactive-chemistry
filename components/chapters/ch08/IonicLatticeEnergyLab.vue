<script setup lang="ts">
import {
  LATTICE_ENERGY_COMPOUNDS,
  CH08_ION_CONFIG_EXAMPLES,
  calcIonPairElectrostaticEnergy
} from '~/utils/ch08Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const q1 = ref<number>(1)
const q2 = ref<number>(1)
const distancePm = ref<number>(282)

type TrendSeries = 'alkali-chloride' | 'sodium-halide' | 'charge-jump'
const activeSeries = ref<TrendSeries>('alkali-chloride')
const activeIonId = ref<string>('fe-2plus')

const seriesTabs = [
  { label: '陽離子變大（LiCl→CsCl）', value: 'alkali-chloride' },
  { label: '陰離子變大（NaF→NaI）', value: 'sodium-halide' },
  { label: '電荷倍增（NaCl→ScN）', value: 'charge-jump' }
]

const coulombResult = computed(() =>
  calcIonPairElectrostaticEnergy(q1.value, -q2.value, distancePm.value)
)

const filteredCompounds = computed(() => {
  if (activeSeries.value === 'sodium-halide') {
    return LATTICE_ENERGY_COMPOUNDS.filter((c) =>
      ['NaF', 'NaCl', 'NaBr', 'NaI'].includes(c.formula)
    )
  }
  if (activeSeries.value === 'charge-jump') {
    return LATTICE_ENERGY_COMPOUNDS.filter((c) =>
      ['NaCl', 'MgCl₂', 'CaO', 'MgO', 'ScN'].includes(c.formula)
    )
  }
  return LATTICE_ENERGY_COMPOUNDS.filter((c) => c.series === 'alkali-chloride')
})

const maxLatticeInSeries = computed(() =>
  Math.max(...filteredCompounds.value.map((c) => c.latticeEnergyKJ), 1000)
)

const selectedIon = computed(
  () => CH08_ION_CONFIG_EXAMPLES.find((i) => i.id === activeIonId.value) ?? CH08_ION_CONFIG_EXAMPLES[0]!
)

function handleInteract() {
  emit('complete')
}

function handleSeriesChange(val: string | number) {
  activeSeries.value = val as TrendSeries
  emit('complete')
}

function resetDefaults() {
  q1.value = 1
  q2.value = 1
  distancePm.value = 282
  activeSeries.value = 'alkali-chloride'
  activeIonId.value = 'fe-2plus'
}
</script>

<template>
  <section
    id="sec-ionic-lattice"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="secondary" variant="subtle" size="sm" class="mb-1.5">
          互動實驗 · 庫侖靜電與晶體穩定
        </UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          離子鍵、晶格能趨勢與離子電子組態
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
        背景故事 · 從劇毒氯氣與活潑金屬鈉，到餐桌上的食鹽晶體
      </div>
      銀白色的軟金屬鈉（Na）遇上黃綠色劇毒氯氣（Cl₂）時，會伴隨強光與高熱劇烈反應（ΔH°f = −410.9 kJ/mol），瞬間轉化為潔白、穩定、熔點高達 801 °C 的食鹽晶體 NaCl(s)。同樣是離子固體，為什麼氧化鎂（MgO）的晶格能高達 3795 kJ/mol，幾乎是食鹽（788 kJ/mol）的五倍？關鍵就在<strong>離子電荷</strong>與<strong>離子間距</strong>。
    </div>

    <!-- Part 1: Coulomb's Law Interactive Simulator -->
    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div class="lg:col-span-5 min-w-0 space-y-4 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4">
        <h3 class="text-sm font-bold text-slate-800 dark:text-stone-200">
          庫侖靜電勢能模擬（Eₑₗ = κQ₁Q₂ / d）
        </h3>

        <div class="space-y-3">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs mb-1">
              <span class="font-medium text-slate-700 dark:text-stone-300">陽離子電荷 Q₁</span>
              <span class="font-bold text-teal-700 dark:text-teal-300">+{{ q1 }}</span>
            </div>
            <input
              v-model.number="q1"
              type="range"
              min="1"
              max="3"
              step="1"
              class="chem-slider"
              @input="handleInteract"
            >
          </div>

          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs mb-1">
              <span class="font-medium text-slate-700 dark:text-stone-300">陰離子電荷 Q₂</span>
              <span class="font-bold text-amber-700 dark:text-amber-300">−{{ q2 }}</span>
            </div>
            <input
              v-model.number="q2"
              type="range"
              min="1"
              max="3"
              step="1"
              class="chem-slider-amber"
              @input="handleInteract"
            >
          </div>

          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs mb-1">
              <span class="font-medium text-slate-700 dark:text-stone-300">核間距離 d（離子半徑總和）</span>
              <span class="font-bold text-slate-900 dark:text-stone-100">{{ distancePm }} pm</span>
            </div>
            <input
              v-model.number="distancePm"
              type="range"
              min="180"
              max="400"
              step="5"
              class="chem-slider-emerald"
              @input="handleInteract"
            >
          </div>
        </div>

        <!-- Dynamic ion-pair SVG -->
        <svg viewBox="0 0 300 105" class="w-full h-auto max-w-full select-none" aria-label="正負離子吸引力示意">
          <line
            :x1="150 - distancePm * 0.23"
            y1="48"
            :x2="150 + distancePm * 0.23"
            y2="48"
            stroke="var(--chem-svg-axis)"
            stroke-width="2"
            stroke-dasharray="4 3"
          />
          <circle
            :cx="150 - distancePm * 0.23"
            cy="48"
            :r="14 + (distancePm - 180) * 0.03"
            fill="#0d9488"
            stroke="var(--chem-svg-point-stroke)"
            stroke-width="2"
          />
          <text
            :x="150 - distancePm * 0.23"
            y="52"
            text-anchor="middle"
            font-size="12"
            font-weight="700"
            fill="#ffffff"
          >
            {{ q1 }}+
          </text>

          <circle
            :cx="150 + distancePm * 0.23"
            cy="48"
            :r="18 + (distancePm - 180) * 0.04"
            fill="#d97706"
            stroke="var(--chem-svg-point-stroke)"
            stroke-width="2"
          />
          <text
            :x="150 + distancePm * 0.23"
            y="52"
            text-anchor="middle"
            font-size="12"
            font-weight="700"
            fill="#ffffff"
          >
            {{ q2 }}−
          </text>

          <text x="150" y="92" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
            d = {{ distancePm }} pm · |Q₁×Q₂| = {{ q1 * q2 }}
          </text>
        </svg>

        <div class="grid grid-cols-2 gap-2.5">
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">相對晶格引力（對比 NaCl）</div>
            <div class="text-base font-bold text-teal-700 dark:text-teal-300">
              {{ coulombResult.relativeMagnitude.toFixed(2) }}×
            </div>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">單離子對莫耳位能</div>
            <div class="text-base font-bold text-amber-700 dark:text-amber-300">
              {{ Math.round(coulombResult.energyKJPerMol) }} kJ/mol
            </div>
          </div>
        </div>
      </div>

      <!-- Part 2: Experimental Lattice Energy Bar Chart -->
      <div class="lg:col-span-7 min-w-0 flex flex-col justify-between rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4">
        <div>
          <h3 class="text-sm font-bold text-slate-800 dark:text-stone-200 mb-2">
            實測晶格能趨勢對照（ΔH_lattice，拆散 1 mol 晶體所需吸熱）
          </h3>
          <UTabs
            :model-value="activeSeries"
            :items="seriesTabs"
            :content="false"
            size="xs"
            @update:model-value="handleSeriesChange"
          />
        </div>

        <svg viewBox="0 0 420 225" class="w-full h-auto max-w-full select-none mt-3" aria-label="晶格能實測柱狀圖">
          <!-- Y axis -->
          <line x1="56" y1="22" x2="56" y2="180" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
          <line x1="56" y1="180" x2="405" y2="180" stroke="var(--chem-svg-axis)" stroke-width="1.5" />

          <!-- Horizontal gridlines -->
          <g v-for="step in 4" :key="step">
            <line
              x1="56"
              :y1="180 - (step * 148) / 4"
              x2="405"
              :y2="180 - (step * 148) / 4"
              stroke="var(--chem-svg-grid-slate)"
              stroke-dasharray="3 3"
            />
            <text
              x="50"
              :y="184 - (step * 148) / 4"
              text-anchor="end"
              font-size="10"
              fill="var(--chem-svg-muted)"
            >
              {{ Math.round((maxLatticeInSeries * step) / 4) }}
            </text>
          </g>

          <!-- Bars -->
          <g
            v-for="(item, idx) in filteredCompounds"
            :key="item.formula"
          >
            <rect
              :x="72 + idx * (320 / filteredCompounds.length)"
              :y="180 - (item.latticeEnergyKJ / maxLatticeInSeries) * 148"
              :width="Math.min(44, (260 / filteredCompounds.length))"
              :height="(item.latticeEnergyKJ / maxLatticeInSeries) * 148"
              rx="5"
              :fill="activeSeries === 'charge-jump' ? '#d97706' : activeSeries === 'sodium-halide' ? '#e11d48' : '#0d9488'"
              fill-opacity="0.86"
            />
            <text
              :x="72 + idx * (320 / filteredCompounds.length) + Math.min(44, (260 / filteredCompounds.length)) / 2"
              :y="174 - (item.latticeEnergyKJ / maxLatticeInSeries) * 148"
              text-anchor="middle"
              font-size="11"
              font-weight="700"
              fill="var(--chem-svg-text)"
            >
              {{ item.latticeEnergyKJ }}
            </text>
            <text
              :x="72 + idx * (320 / filteredCompounds.length) + Math.min(44, (260 / filteredCompounds.length)) / 2"
              y="197"
              text-anchor="middle"
              font-size="11"
              font-weight="700"
              fill="var(--chem-svg-text)"
            >
              {{ item.formula }}
            </text>
            <text
              :x="72 + idx * (320 / filteredCompounds.length) + Math.min(44, (260 / filteredCompounds.length)) / 2"
              y="212"
              text-anchor="middle"
              font-size="10"
              fill="var(--chem-svg-muted)"
            >
              {{ item.q1 }}+/{{ Math.abs(item.q2) }}−
            </text>
          </g>

          <text x="14" y="102" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)" transform="rotate(-90 14 102)">
            晶格能 (kJ/mol)
          </text>
        </svg>

        <p class="mt-2 text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
          <strong>關鍵結論：</strong>電荷乘積 |Q₁Q₂| 對晶格能的影響遠大於離子半徑變化（例如 CaO 的 2+/2− 達 3414 kJ/mol、ScN 的 3+/3− 達 7547 kJ/mol）；電荷相同時，離子愈小、距離 d 愈短，晶格能愈高。
        </p>
      </div>
    </div>

    <!-- Part 3: Ion Electron Configurations -->
    <div class="mt-6 pt-5 border-t border-stone-200 dark:border-stone-800">
      <h3 class="text-sm sm:text-base font-bold text-slate-800 dark:text-stone-200 mb-2">
        離子電子組態檢查：主族元素 vs. 過渡金屬的「先失 ns」原則
      </h3>
      <div class="flex flex-wrap gap-2 mb-3">
        <UButton
          v-for="ion in CH08_ION_CONFIG_EXAMPLES"
          :key="ion.id"
          size="xs"
          :color="activeIonId === ion.id ? 'primary' : 'neutral'"
          :variant="activeIonId === ion.id ? 'solid' : 'soft'"
          @click="activeIonId = ion.id; handleInteract()"
        >
          {{ ion.ionFormula }}
        </UButton>
      </div>

      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4">
        <div class="flex flex-wrap items-center gap-2 mb-2">
          <span class="text-base font-bold text-slate-900 dark:text-stone-100">
            {{ selectedIon.atomSymbol }} → {{ selectedIon.ionFormula }}
          </span>
          <UBadge color="neutral" variant="subtle" size="sm">
            {{ selectedIon.groupLabel }}
          </UBadge>
          <UBadge
            :color="selectedIon.hasNobleGasConfig ? 'success' : 'warning'"
            variant="subtle"
            size="sm"
          >
            {{ selectedIon.hasNobleGasConfig ? '具備鈍氣八隅體組態' : '非鈍氣組態（d 軌域留存）' }}
          </UBadge>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs sm:text-sm my-2">
          <div class="rounded-lg bg-white dark:bg-stone-900 p-2.5 border border-stone-200 dark:border-stone-700">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">中性原子組態</div>
            <div class="font-mono font-bold text-slate-800 dark:text-stone-200 mt-0.5">{{ selectedIon.neutralConfig }}</div>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 p-2.5 border border-stone-200 dark:border-stone-700">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">電子增減路徑</div>
            <div class="font-semibold text-amber-700 dark:text-amber-300 mt-0.5">{{ selectedIon.electronChange }}</div>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 p-2.5 border border-stone-200 dark:border-stone-700">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">最終離子組態</div>
            <div class="font-mono font-bold text-teal-700 dark:text-teal-300 mt-0.5">{{ selectedIon.ionConfig }}</div>
          </div>
        </div>
        <p class="text-xs sm:text-sm text-slate-700 dark:text-stone-300 leading-relaxed mt-2">
          {{ selectedIon.explanationZh }}
        </p>
      </div>
    </div>
  </section>
</template>
