<script setup lang="ts">
import {
  WERNER_COMPLEX_SERIES,
  solveMetalOxidationState
} from '~/utils/ch23Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedId = ref(WERNER_COMPLEX_SERIES[0]!.id)
const selectedGeometry = ref<'linear' | 'tetrahedral' | 'square-planar' | 'octahedral'>('octahedral')

// Oxidation state mini-calculator
const calcComplexCharge = ref(2)
const calcNeutralCount = ref(5)
const calcMonoNegCount = ref(1)
const calcDiNegCount = ref(0)

const activeComplex = computed(() =>
  WERNER_COMPLEX_SERIES.find((c) => c.id === selectedId.value)!
)

const computedOx = computed(() =>
  solveMetalOxidationState(calcComplexCharge.value, [
    { charge: 0, count: calcNeutralCount.value },
    { charge: -1, count: calcMonoNegCount.value },
    { charge: -2, count: calcDiNegCount.value }
  ])
)

const coordNum = computed(
  () => calcNeutralCount.value + calcMonoNegCount.value + calcDiNegCount.value
)

function chooseComplex(id: string) {
  selectedId.value = id
  const c = WERNER_COMPLEX_SERIES.find((item) => item.id === id)!
  selectedGeometry.value = c.coordNumber === 4 ? 'square-planar' : 'octahedral'
  emit('complete')
}

function resetLab() {
  selectedId.value = WERNER_COMPLEX_SERIES[0]!.id
  selectedGeometry.value = 'octahedral'
  calcComplexCharge.value = 2
  calcNeutralCount.value = 5
  calcMonoNegCount.value = 1
  calcDiNegCount.value = 0
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="primary" variant="subtle" size="xs">23-3</UBadge>
          <h2 class="text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
            維爾納配位理論、氧化態與幾何構型
          </h2>
        </div>
        <p class="mt-1 text-xs text-slate-500 sm:text-sm dark:text-stone-400">
          Coordination Spheres, Werner's Theory &amp; Geometries
        </p>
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

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-amber-950/30 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 破解百年氯化鈷氨變色之謎
      </div>
      同樣都是鈷、氯與氨的化合物，卻會結晶出橘黃、紫、綠與藍紫等截然不同顏色，加入過量硝酸銀時沉澱的氯化銀莫耳數也不同！瑞士化學家維爾納在路易斯共價鍵理論誕生前二十多年，便大膽提出「內配位圈」與「外層平衡離子」概念解開了這個謎題。
    </div>

    <!-- Werner Series Buttons -->
    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="c in WERNER_COMPLEX_SERIES"
        :key="c.id"
        size="xs"
        :color="selectedId === c.id ? 'primary' : 'neutral'"
        :variant="selectedId === c.id ? 'solid' : 'outline'"
        @click="chooseComplex(c.id)"
      >
        {{ c.modernFormula }}
      </UButton>
    </div>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <!-- Werner Experimental Readout -->
      <div class="min-w-0 space-y-4 lg:col-span-7">
        <div class="rounded-xl border border-stone-200 bg-stone-50/50 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-xs text-slate-500 dark:text-stone-400">早期寫法：{{ activeComplex.empiricalFormula }}</div>
              <div class="text-xl font-extrabold text-slate-900 dark:text-stone-100">
                {{ activeComplex.modernFormula }}
              </div>
            </div>
            <div class="flex items-center gap-2">
              <span
                class="h-7 w-7 rounded-full border border-stone-300 shadow-inner dark:border-stone-600"
                :style="{ backgroundColor: activeComplex.colorHex }"
              />
              <span class="text-xs font-bold text-slate-700 dark:text-stone-200">{{ activeComplex.colorZh }}</span>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-2 sm:grid-cols-4 text-xs">
            <div class="rounded-lg bg-white p-2.5 dark:bg-stone-900">
              <div class="text-slate-500 dark:text-stone-400">金屬氧化態</div>
              <div class="mt-0.5 text-sm font-bold text-teal-700 dark:text-teal-300">+{{ activeComplex.oxState }}</div>
            </div>
            <div class="rounded-lg bg-white p-2.5 dark:bg-stone-900">
              <div class="text-slate-500 dark:text-stone-400">配位數 CN</div>
              <div class="mt-0.5 text-sm font-bold text-amber-700 dark:text-amber-300">{{ activeComplex.coordNumber }}</div>
            </div>
            <div class="rounded-lg bg-white p-2.5 dark:bg-stone-900">
              <div class="text-slate-500 dark:text-stone-400">溶解總離子數</div>
              <div class="mt-0.5 text-sm font-bold text-slate-900 dark:text-stone-100">{{ activeComplex.ionsPerUnit }}</div>
            </div>
            <div class="rounded-lg bg-white p-2.5 dark:bg-stone-900">
              <div class="text-slate-500 dark:text-stone-400">過量 Ag⁺ 沉澱</div>
              <div class="mt-0.5 text-sm font-bold text-emerald-700 dark:text-emerald-300">{{ activeComplex.precipitateLabel }}</div>
            </div>
          </div>

          <p class="text-xs leading-relaxed text-slate-700 dark:text-stone-300">
            {{ activeComplex.noteZh }}
            <span v-if="activeComplex.conductanceOhmInv !== undefined" class="ml-1 font-semibold text-teal-700 dark:text-teal-300">
              （實測 0.050 M 莫耳電導度：{{ activeComplex.conductanceOhmInv }} ohm⁻¹）
            </span>
          </p>
        </div>

        <!-- Mini Oxidation State Calculator -->
        <div class="rounded-xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">配位離子氧化態與配位數計算機</h3>
            <UBadge color="secondary" variant="soft" size="xs">
              金屬氧化態 = {{ computedOx >= 0 ? `+${computedOx}` : computedOx }} ｜ CN = {{ coordNum }}
            </UBadge>
          </div>
          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
            <label class="space-y-1">
              <span class="flex justify-between"><span>錯離子淨電荷</span><strong>{{ calcComplexCharge }}</strong></span>
              <input v-model.number="calcComplexCharge" type="range" min="-4" max="4" step="1" class="chem-slider" @input="emit('complete')">
            </label>
            <label class="space-y-1">
              <span class="flex justify-between"><span>中性配體數（0 價，如 NH₃/H₂O）</span><strong>{{ calcNeutralCount }}</strong></span>
              <input v-model.number="calcNeutralCount" type="range" min="0" max="6" step="1" class="chem-slider" @input="emit('complete')">
            </label>
            <label class="space-y-1">
              <span class="flex justify-between"><span>−1 配體數（如 Cl⁻/CN⁻）</span><strong>{{ calcMonoNegCount }}</strong></span>
              <input v-model.number="calcMonoNegCount" type="range" min="0" max="6" step="1" class="chem-slider-amber" @input="emit('complete')">
            </label>
            <label class="space-y-1">
              <span class="flex justify-between"><span>−2 單牙配體數（如 O²⁻）</span><strong>{{ calcDiNegCount }}</strong></span>
              <input v-model.number="calcDiNegCount" type="range" min="0" max="4" step="1" class="chem-slider-emerald" @input="emit('complete')">
            </label>
          </div>
          <div class="rounded-lg bg-stone-50 p-2.5 font-mono text-xs text-slate-700 dark:bg-stone-800 dark:text-stone-300">
            x + {{ calcNeutralCount }}(0) + {{ calcMonoNegCount }}(−1) + {{ calcDiNegCount }}(−2) = {{ calcComplexCharge }} → x = {{ computedOx >= 0 ? `+${computedOx}` : computedOx }}
          </div>
        </div>
      </div>

      <!-- Geometry Visualizer -->
      <div class="min-w-0 rounded-xl border border-stone-200 bg-stone-50/40 p-4 lg:col-span-5 dark:border-stone-800 dark:bg-stone-800/40 space-y-3">
        <div class="text-sm font-bold text-slate-900 dark:text-stone-100">常見配位幾何構型</div>
        <div class="flex flex-wrap gap-1.5">
          <UButton
            size="xs"
            :color="selectedGeometry === 'linear' ? 'primary' : 'neutral'"
            :variant="selectedGeometry === 'linear' ? 'solid' : 'outline'"
            @click="selectedGeometry = 'linear'; emit('complete')"
          >
            線性 (2)
          </UButton>
          <UButton
            size="xs"
            :color="selectedGeometry === 'tetrahedral' ? 'primary' : 'neutral'"
            :variant="selectedGeometry === 'tetrahedral' ? 'solid' : 'outline'"
            @click="selectedGeometry = 'tetrahedral'; emit('complete')"
          >
            四面體 (4)
          </UButton>
          <UButton
            size="xs"
            :color="selectedGeometry === 'square-planar' ? 'primary' : 'neutral'"
            :variant="selectedGeometry === 'square-planar' ? 'solid' : 'outline'"
            @click="selectedGeometry = 'square-planar'; emit('complete')"
          >
            平面四方形 (4)
          </UButton>
          <UButton
            size="xs"
            :color="selectedGeometry === 'octahedral' ? 'primary' : 'neutral'"
            :variant="selectedGeometry === 'octahedral' ? 'solid' : 'outline'"
            @click="selectedGeometry = 'octahedral'; emit('complete')"
          >
            八面體 (6)
          </UButton>
        </div>

        <svg viewBox="0 0 260 220" class="mx-auto h-auto w-full max-w-[260px] select-none" role="img" aria-label="配位幾何構型示意圖">
          <!-- Linear -->
          <g v-if="selectedGeometry === 'linear'">
            <line x1="55" y1="110" x2="205" y2="110" stroke="var(--chem-svg-axis)" stroke-width="3" />
            <circle cx="55" cy="110" r="14" fill="#d97706" />
            <circle cx="205" cy="110" r="14" fill="#d97706" />
            <circle cx="130" cy="110" r="20" fill="#0d9488" />
            <text x="130" y="114" text-anchor="middle" font-size="12" font-weight="bold" fill="white">M</text>
            <text x="55" y="114" text-anchor="middle" font-size="11" font-weight="bold" fill="white">L</text>
            <text x="205" y="114" text-anchor="middle" font-size="11" font-weight="bold" fill="white">L</text>
            <text x="130" y="160" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">鍵角 180° · 例：[Ag(NH₃)₂]⁺</text>
          </g>

          <!-- Tetrahedral -->
          <g v-else-if="selectedGeometry === 'tetrahedral'">
            <line x1="130" y1="112" x2="130" y2="42" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
            <line x1="130" y1="112" x2="66" y2="152" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
            <line x1="130" y1="112" x2="188" y2="156" stroke="var(--chem-svg-axis)" stroke-width="4" />
            <line x1="130" y1="112" x2="182" y2="82" stroke="var(--chem-svg-muted)" stroke-width="2" stroke-dasharray="4 3" />
            <polygon points="130,42 66,152 188,156" fill="var(--chem-svg-area-teal)" fill-opacity="0.22" stroke="var(--chem-svg-grid-slate)" />
            <circle cx="130" cy="42" r="13" fill="#d97706" />
            <circle cx="66" cy="152" r="13" fill="#d97706" />
            <circle cx="188" cy="156" r="13" fill="#d97706" />
            <circle cx="182" cy="82" r="12" fill="#f59e0b" />
            <circle cx="130" cy="112" r="19" fill="#0d9488" />
            <text x="130" y="116" text-anchor="middle" font-size="12" font-weight="bold" fill="white">M</text>
            <text x="130" y="196" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">鍵角 109.5° · 例：[FeCl₄]⁻</text>
          </g>

          <!-- Square Planar -->
          <g v-else-if="selectedGeometry === 'square-planar'">
            <polygon points="72,146 106,74 188,74 154,146" fill="var(--chem-svg-area-amber)" fill-opacity="0.3" stroke="var(--chem-svg-axis)" stroke-dasharray="3 3" />
            <line x1="130" y1="110" x2="72" y2="146" stroke="var(--chem-svg-axis)" stroke-width="3" />
            <line x1="130" y1="110" x2="154" y2="146" stroke="var(--chem-svg-axis)" stroke-width="3" />
            <line x1="130" y1="110" x2="106" y2="74" stroke="var(--chem-svg-muted)" stroke-width="2" stroke-dasharray="4 3" />
            <line x1="130" y1="110" x2="188" y2="74" stroke="var(--chem-svg-muted)" stroke-width="2" stroke-dasharray="4 3" />
            <circle cx="72" cy="146" r="13" fill="#d97706" />
            <circle cx="154" cy="146" r="13" fill="#d97706" />
            <circle cx="106" cy="74" r="12" fill="#f59e0b" />
            <circle cx="188" cy="74" r="12" fill="#f59e0b" />
            <circle cx="130" cy="110" r="19" fill="#0d9488" />
            <text x="130" y="114" text-anchor="middle" font-size="12" font-weight="bold" fill="white">M</text>
            <text x="130" y="196" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">鍵角 90° · 常見 d⁸ 如 [PtCl₄]²⁻</text>
          </g>

          <!-- Octahedral -->
          <g v-else>
            <polygon points="72,130 106,86 188,86 154,130" fill="var(--chem-svg-area-teal)" fill-opacity="0.28" stroke="var(--chem-svg-axis)" stroke-dasharray="3 3" />
            <line x1="130" y1="108" x2="130" y2="34" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
            <line x1="130" y1="108" x2="130" y2="180" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
            <line x1="130" y1="108" x2="72" y2="130" stroke="var(--chem-svg-axis)" stroke-width="2.8" />
            <line x1="130" y1="108" x2="154" y2="130" stroke="var(--chem-svg-axis)" stroke-width="2.8" />
            <line x1="130" y1="108" x2="106" y2="86" stroke="var(--chem-svg-muted)" stroke-width="2" stroke-dasharray="4 3" />
            <line x1="130" y1="108" x2="188" y2="86" stroke="var(--chem-svg-muted)" stroke-width="2" stroke-dasharray="4 3" />
            <circle cx="130" cy="34" r="12" fill="#d97706" />
            <circle cx="130" cy="180" r="12" fill="#d97706" />
            <circle cx="72" cy="130" r="12" fill="#d97706" />
            <circle cx="154" cy="130" r="12" fill="#d97706" />
            <circle cx="106" cy="86" r="11" fill="#f59e0b" />
            <circle cx="188" cy="86" r="11" fill="#f59e0b" />
            <circle cx="130" cy="108" r="18" fill="#0d9488" />
            <text x="130" y="112" text-anchor="middle" font-size="12" font-weight="bold" fill="white">M</text>
            <text x="130" y="210" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">6 頂點等價 · 例：[FeF₆]³⁻</text>
          </g>
        </svg>
      </div>
    </div>
  </section>
</template>
