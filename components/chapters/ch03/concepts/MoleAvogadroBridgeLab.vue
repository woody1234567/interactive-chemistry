<script setup lang="ts">
import { computed, ref } from 'vue'
import { convertFromGrams, convertFromMoles } from '~/utils/ch03Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

interface SampleOption {
  id: string
  nameZh: string
  formula: string
  displayHtml: string
  molarMass: number
  targetElement: string
  targetAtomsPerUnit: number
  defaultGrams: number
  maxGrams: number
  stepGrams: number
  note: string
}

const SAMPLES: SampleOption[] = [
  {
    id: 'glucose',
    nameZh: '葡萄糖（血液血糖檢測主成分）',
    formula: 'C6H12O6',
    displayHtml: 'C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>',
    molarMass: 180.0,
    targetElement: 'O 原子',
    targetAtomsPerUnit: 6,
    defaultGrams: 5.23,
    maxGrams: 36,
    stepGrams: 0.1,
    note: '1 個葡萄糖分子含有 6 個氧原子，因此算出分子數後必須再乘以 6 才是氧原子數。'
  },
  {
    id: 'water',
    nameZh: '純水（一茶匙約 5.0 g）',
    formula: 'H2O',
    displayHtml: 'H<sub>2</sub>O',
    molarMass: 18.0,
    targetElement: 'H 原子',
    targetAtomsPerUnit: 2,
    defaultGrams: 5.0,
    maxGrams: 36,
    stepGrams: 0.5,
    note: '1 分子 H₂O 重 18.0 u，1 莫耳 H₂O 重 18.0 g；數值相同但單位橫跨了 6.02 × 10²³ 倍！'
  },
  {
    id: 'copper',
    nameZh: '純銅硬幣（約 3.0 g）',
    formula: 'Cu',
    displayHtml: 'Cu',
    molarMass: 63.5,
    targetElement: 'Cu 原子',
    targetAtomsPerUnit: 1,
    defaultGrams: 3.0,
    maxGrams: 63.5,
    stepGrams: 0.5,
    note: '即使只有 3 g 的小銅幣，裡面也包含約 2.8 × 10²² 個銅原子，但莫耳數只有約 0.047 mol。'
  },
  {
    id: 'ccl4',
    nameZh: '四氯化碳溶劑',
    formula: 'CCl4',
    displayHtml: 'CCl<sub>4</sub>',
    molarMass: 153.8,
    targetElement: 'Cl 原子',
    targetAtomsPerUnit: 4,
    defaultGrams: 12.2,
    maxGrams: 50,
    stepGrams: 0.2,
    note: '每 1 個 CCl₄ 分子含有 4 個氯原子，所以 12.2 g 樣品含 4.77 × 10²² 個分子，即 1.91 × 10²³ 個氯原子。'
  }
]

const selectedId = ref(SAMPLES[0]!.id)
const inputMode = ref<'grams' | 'moles'>('grams')
const inputGrams = ref(SAMPLES[0]!.defaultGrams)
const inputMoles = ref(0.433)

const currentSample = computed(
  () => SAMPLES.find((s) => s.id === selectedId.value) ?? SAMPLES[0]!
)

const result = computed(() => {
  if (inputMode.value === 'grams') {
    return convertFromGrams(
      inputGrams.value,
      currentSample.value.molarMass,
      currentSample.value.targetAtomsPerUnit
    )
  }
  return convertFromMoles(
    inputMoles.value,
    currentSample.value.molarMass,
    currentSample.value.targetAtomsPerUnit
  )
})

function formatSci(val: number): string {
  if (val === 0) return '0'
  if (val >= 0.01 && val < 10000) return val.toPrecision(3)
  const exp = Math.floor(Math.log10(Math.abs(val)))
  const mant = val / Math.pow(10, exp)
  return `${mant.toFixed(2)} × 10^${exp}`
}

function selectSample(sample: SampleOption) {
  selectedId.value = sample.id
  inputGrams.value = sample.defaultGrams
  emit('complete')
}

function resetDefaults() {
  selectedId.value = SAMPLES[0]!.id
  inputMode.value = 'grams'
  inputGrams.value = SAMPLES[0]!.defaultGrams
  inputMoles.value = 0.433
}
</script>

<template>
  <section
    id="sec-mole-bridge"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 4 · 亞佛加厥數與莫耳橋樑
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          克 ⇄ 莫耳 ⇄ 粒子數 雙向換算橋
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
        背景故事 · 為什麼一茶匙水有 2 × 10²³ 個分子？
      </div>
      生活中我們用「打（12 個）」來數雞蛋；在化學實驗室裡，哪怕是一茶匙（約 5 mL）的水，裡頭就擠了約 2 × 10²³ 個水分子——如果把這麼多顆彈珠鋪滿地球表面，厚度會接近 5 公里！化學家因此定義了<strong>莫耳（Mole, 縮寫 mol）</strong>：1 mol 永遠等於<strong>亞佛加厥數（Avogadro's Number, 6.02 × 10²³）</strong>個粒子，而 1 mol 物質的克數（<strong>莫耳質量 Molar Mass, g/mol</strong>）恰好等於它的式量數值。
    </div>

    <!-- Preset Samples -->
    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="s in SAMPLES"
        :key="s.id"
        size="xs"
        :color="selectedId === s.id ? 'primary' : 'neutral'"
        :variant="selectedId === s.id ? 'solid' : 'outline'"
        @click="selectSample(s)"
      >
        {{ s.nameZh }}
      </UButton>
    </div>

    <!-- Mode & Slider -->
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-2">
          <UButton
            size="xs"
            :color="inputMode === 'grams' ? 'primary' : 'neutral'"
            :variant="inputMode === 'grams' ? 'solid' : 'outline'"
            @click="inputMode = 'grams'; emit('complete')"
          >
            由質量（g）出發
          </UButton>
          <UButton
            size="xs"
            :color="inputMode === 'moles' ? 'secondary' : 'neutral'"
            :variant="inputMode === 'moles' ? 'solid' : 'outline'"
            @click="inputMode = 'moles'; emit('complete')"
          >
            由莫耳數（mol）出發
          </UButton>
        </div>
        <UBadge color="neutral" variant="soft" size="sm">
          莫耳質量 = {{ currentSample.molarMass.toFixed(1) }} g/mol
        </UBadge>
      </div>

      <div v-if="inputMode === 'grams'" class="space-y-2">
        <div class="flex items-center justify-between text-xs sm:text-sm font-semibold">
          <span class="text-slate-700 dark:text-stone-300">
            樣品質量（<span v-html="currentSample.displayHtml" />）
          </span>
          <span class="font-mono text-teal-700 dark:text-teal-300">{{ inputGrams.toFixed(2) }} g</span>
        </div>
        <input
          v-model.number="inputGrams"
          type="range"
          min="0.1"
          :max="currentSample.maxGrams"
          :step="currentSample.stepGrams"
          class="chem-slider"
          @input="emit('complete')"
        />
      </div>

      <div v-else class="space-y-2">
        <div class="flex items-center justify-between text-xs sm:text-sm font-semibold">
          <span class="text-slate-700 dark:text-stone-300">
            樣品莫耳數（<span v-html="currentSample.displayHtml" />）
          </span>
          <span class="font-mono text-amber-700 dark:text-amber-300">{{ inputMoles.toFixed(3) }} mol</span>
        </div>
        <input
          v-model.number="inputMoles"
          type="range"
          min="0.01"
          max="2.0"
          step="0.005"
          class="chem-slider-amber"
          @input="emit('complete')"
        />
      </div>

      <!-- 4-step visual bridge -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div class="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-3">
          <div class="text-[11px] font-semibold text-slate-500 dark:text-stone-400">① 質量 (Mass)</div>
          <div class="text-lg font-extrabold text-slate-900 dark:text-stone-100 mt-1 font-mono">
            {{ result.grams.toFixed(2) }} g
          </div>
          <div class="text-[11px] text-slate-500 dark:text-stone-400 mt-0.5">天平可測量的巨觀克數</div>
        </div>

        <div class="rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/40 dark:bg-teal-950/30 p-3">
          <div class="text-[11px] font-semibold text-teal-700 dark:text-teal-300">② 莫耳數 (Moles)</div>
          <div class="text-lg font-extrabold text-teal-700 dark:text-teal-300 mt-1 font-mono">
            {{ result.moles.toFixed(4) }} mol
          </div>
          <div class="text-[11px] text-slate-600 dark:text-stone-400 mt-0.5">
            ÷ {{ currentSample.molarMass.toFixed(1) }} g/mol
          </div>
        </div>

        <div class="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/40 dark:bg-amber-950/30 p-3">
          <div class="text-[11px] font-semibold text-amber-700 dark:text-amber-300">③ 分子／單位數</div>
          <div class="text-lg font-extrabold text-amber-700 dark:text-amber-300 mt-1 font-mono">
            {{ formatSci(result.particles) }}
          </div>
          <div class="text-[11px] text-slate-600 dark:text-stone-400 mt-0.5">
            × 6.02 × 10²³ mol⁻¹
          </div>
        </div>

        <div class="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/30 p-3">
          <div class="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
            ④ {{ currentSample.targetElement }}數
          </div>
          <div class="text-lg font-extrabold text-emerald-700 dark:text-emerald-300 mt-1 font-mono">
            {{ formatSci(result.targetAtoms) }}
          </div>
          <div class="text-[11px] text-slate-600 dark:text-stone-400 mt-0.5">
            × {{ currentSample.targetAtomsPerUnit }} 原子/單位
          </div>
        </div>
      </div>

      <UAlert
        color="neutral"
        variant="soft"
        icon="i-lucide-info"
        title="化學式明確性提醒（如 N 與 N₂）"
        :description="`${currentSample.note} 此外，說明「1 mol 氮」時務必指明是原子氮 N (14.0 g) 還是雙原子分子氮氣 N₂ (28.0 g)，以免相差一倍。`"
      />
    </div>
  </section>
</template>
