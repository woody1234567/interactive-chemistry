<script setup lang="ts">
import {
  COMMON_ELEMENTS,
  MATTER_SAMPLES,
  computeElectrolysisWater,
  type MatterCategory
} from '~/utils/ch01Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

type MatterState = 'solid' | 'liquid' | 'gas'

const activeState = ref<MatterState>('liquid')
const gasCompression = ref(100)
const waterMoles = ref(4)
const selectedSampleId = ref(MATTER_SAMPLES[0]!.id)
const guessedCategory = ref<MatterCategory | null>(null)
const showLatinElements = ref(false)

const stateInfo: Record<
  MatterState,
  { label: string; shape: string; volume: string; compressible: string; motion: string }
> = {
  solid: {
    label: '固態（Solid）',
    shape: '固定形狀',
    volume: '固定體積',
    compressible: '幾乎不可壓縮',
    motion: '粒子緊密排列於固定晶格位置，僅能原地輕微振動。'
  },
  liquid: {
    label: '液態（Liquid）',
    shape: '隨容器形狀改變',
    volume: '固定體積',
    compressible: '幾乎不可壓縮',
    motion: '粒子彼此緊鄰但可快速滑動互換位置，因此液體具有流動性。'
  },
  gas: {
    label: '氣態（Gas / Vapor）',
    shape: '充滿整個容器',
    volume: '無固定體積',
    compressible: '容易被壓縮或膨脹',
    motion: '粒子間距極大且高速隨機運動，頻繁與容器壁碰撞。'
  }
}

// Deterministic particle coordinates for SVG states of matter
const solidParticles = computed(() => {
  const pts: { x: number; y: number }[] = []
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 5; col++) {
      pts.push({ x: 88 + col * 24, y: 74 + row * 22 })
    }
  }
  return pts
})

const liquidParticles = [
  { x: 65, y: 102 }, { x: 90, y: 108 }, { x: 115, y: 98 }, { x: 140, y: 106 }, { x: 166, y: 100 }, { x: 192, y: 108 },
  { x: 74, y: 126 }, { x: 100, y: 130 }, { x: 127, y: 124 }, { x: 152, y: 132 }, { x: 178, y: 125 }, { x: 204, y: 131 },
  { x: 64, y: 148 }, { x: 91, y: 150 }, { x: 118, y: 147 }, { x: 145, y: 151 }, { x: 172, y: 148 }, { x: 198, y: 150 }
]

const gasBaseParticles = [
  { x: 70, y: 35 }, { x: 130, y: 48 }, { x: 195, y: 32 },
  { x: 92, y: 78 }, { x: 162, y: 66 }, { x: 210, y: 86 },
  { x: 65, y: 122 }, { x: 125, y: 110 }, { x: 185, y: 130 },
  { x: 96, y: 146 }, { x: 155, y: 148 }
]

const gasPistonTopY = computed(() => {
  if (activeState.value !== 'gas') return 20
  // compression 40..100 -> top moves down from 20 to 82
  return Math.round(20 + ((100 - gasCompression.value) / 60) * 62)
})

const gasParticles = computed(() => {
  const top = gasPistonTopY.value + 14
  const bottom = 152
  const span = Math.max(20, bottom - top)
  return gasBaseParticles.map((p) => {
    const normY = (p.y - 25) / 130
    return {
      x: p.x,
      y: Math.round(top + normY * span)
    }
  })
})

const electrolysis = computed(() => computeElectrolysisWater(waterMoles.value))

const activeSample = computed(
  () => MATTER_SAMPLES.find((s) => s.id === selectedSampleId.value) ?? MATTER_SAMPLES[0]!
)

const categoryLabels: Record<MatterCategory, string> = {
  element: '元素（Element）',
  compound: '化合物（Compound）',
  homogeneous: '均勻混合物／溶液（Homogeneous Mixture）',
  heterogeneous: '非均勻混合物（Heterogeneous Mixture）'
}

function setState(st: MatterState) {
  activeState.value = st
  emit('complete')
}

function selectSample(id: string) {
  selectedSampleId.value = id
  guessedCategory.value = null
  emit('complete')
}

function guessCategory(cat: MatterCategory) {
  guessedCategory.value = cat
  emit('complete')
}

function resetAll() {
  activeState.value = 'liquid'
  gasCompression.value = 100
  waterMoles.value = 4
  selectedSampleId.value = MATTER_SAMPLES[0]!.id
  guessedCategory.value = null
}
</script>

<template>
  <section
    id="sec-classification"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div class="space-y-1">
        <UBadge variant="subtle" color="primary" size="sm">
          核心分類 · 三態、純物質與混合物
        </UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          物質的三態與分類
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        class="self-start sm:self-auto"
        @click="resetAll"
      >
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 從圖書館書架到宇宙萬物
      </div>
      就像走進圖書館必須先將書籍分類才能迅速找到目標，化學家也從「物理狀態」與「微觀組成」兩條線索替萬物建立秩序：為什麼冰塊能保持方正、液態水會貼合杯壁，而水蒸氣卻能充滿整個房間？又為什麼我們呼吸的空氣與喝下的純水，在微觀下分別屬於「混合物」與「化合物」？
    </div>

    <!-- Part A: States of Matter + Electrolysis -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
      <!-- States of Matter Simulator -->
      <div class="min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
            1. 物質三態粒子模擬器
          </h3>
          <div class="flex flex-wrap gap-1.5">
            <UButton
              v-for="st in (['solid', 'liquid', 'gas'] as MatterState[])"
              :key="st"
              size="xs"
              :color="activeState === st ? 'primary' : 'neutral'"
              :variant="activeState === st ? 'solid' : 'outline'"
              @click="setState(st)"
            >
              {{ st === 'solid' ? '固態' : st === 'liquid' ? '液態' : '氣態' }}
            </UButton>
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3">
          <svg viewBox="0 0 270 170" class="w-full h-auto max-w-full select-none" role="img" aria-label="物質三態微觀粒子圖">
            <!-- Container -->
            <rect
              x="45"
              y="18"
              width="180"
              height="142"
              rx="6"
              fill="var(--chem-svg-surface)"
              stroke="var(--chem-svg-axis)"
              stroke-width="2"
            />
            <!-- Piston for gas -->
            <g v-if="activeState === 'gas'">
              <rect
                x="47"
                y="20"
                width="176"
                :height="Math.max(0, gasPistonTopY - 20)"
                fill="var(--chem-svg-grid)"
                opacity="0.55"
              />
              <line
                x1="46"
                :y1="gasPistonTopY"
                x2="224"
                :y2="gasPistonTopY"
                stroke="var(--chem-svg-amber-text)"
                stroke-width="4"
              />
            </g>
            <!-- Particles -->
            <template v-if="activeState === 'solid'">
              <circle
                v-for="(p, i) in solidParticles"
                :key="i"
                :cx="p.x"
                :cy="p.y"
                r="8"
                fill="#0d9488"
                stroke="var(--chem-svg-point-stroke)"
                stroke-width="1.5"
              />
            </template>
            <template v-else-if="activeState === 'liquid'">
              <rect x="47" y="90" width="176" height="68" fill="var(--chem-svg-area-teal)" opacity="0.45" />
              <circle
                v-for="(p, i) in liquidParticles"
                :key="i"
                :cx="p.x"
                :cy="p.y"
                r="7.5"
                fill="#0d9488"
                stroke="var(--chem-svg-point-stroke)"
                stroke-width="1.5"
              />
            </template>
            <template v-else>
              <circle
                v-for="(p, i) in gasParticles"
                :key="i"
                :cx="p.x"
                :cy="p.y"
                r="6.5"
                fill="#d97706"
                stroke="var(--chem-svg-point-stroke)"
                stroke-width="1.5"
              />
            </template>
          </svg>
        </div>

        <div v-if="activeState === 'gas'" class="space-y-1.5">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="font-medium text-slate-700 dark:text-stone-300">氣體活塞體積（壓縮測試）</span>
            <span class="font-mono font-semibold text-amber-700 dark:text-amber-300">{{ gasCompression }}%</span>
          </div>
          <USlider v-model="gasCompression" :min="40" :max="100" :step="5" color="secondary" @update:model-value="emit('complete')" />
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 p-2.5">
            <div class="text-slate-500 dark:text-stone-400">形狀</div>
            <div class="font-semibold text-slate-800 dark:text-stone-200">{{ stateInfo[activeState].shape }}</div>
          </div>
          <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 p-2.5">
            <div class="text-slate-500 dark:text-stone-400">體積</div>
            <div class="font-semibold text-slate-800 dark:text-stone-200">{{ stateInfo[activeState].volume }}</div>
          </div>
          <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 p-2.5">
            <div class="text-slate-500 dark:text-stone-400">可壓縮性</div>
            <div class="font-semibold text-slate-800 dark:text-stone-200">{{ stateInfo[activeState].compressible }}</div>
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
          {{ stateInfo[activeState].motion }}
        </p>
      </div>

      <!-- Law of Constant Composition: Water Electrolysis -->
      <div class="min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
            2. 水的電解與定比定律
          </h3>
          <UBadge color="secondary" variant="soft" size="xs">
            2 H₂O → 2 H₂ + O₂
          </UBadge>
        </div>

        <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
          化合物遵守<strong class="text-slate-800 dark:text-stone-200">定比定律（Law of Constant Composition）</strong>：無論水的來源是高山雪水或實驗室合成，每個水分子永遠由 2 個 H 與 1 個 O 組成。通電分解水時，產生的氫氣體積永遠是氧氣的 2 倍！
        </p>

        <div class="space-y-1.5">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="font-medium text-slate-700 dark:text-stone-300">參與電解的水分子數（莫耳數）</span>
            <span class="font-mono font-semibold text-teal-700 dark:text-teal-300">{{ waterMoles }} mol H₂O</span>
          </div>
          <USlider v-model="waterMoles" :min="2" :max="10" :step="2" color="primary" @update:model-value="emit('complete')" />
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3">
          <svg viewBox="0 0 280 140" class="w-full h-auto max-w-full select-none" role="img" aria-label="水的電解產氣體積比較圖">
            <rect x="4" y="4" width="272" height="132" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" />
            <!-- H2 Tube -->
            <rect x="46" y="20" width="56" height="96" rx="8" fill="var(--chem-svg-surface-alt)" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <rect
              x="48"
              y="22"
              width="52"
              :height="Math.round((waterMoles / 10) * 86)"
              rx="6"
              fill="var(--chem-svg-area-teal)"
            />
            <text x="74" y="130" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-teal-text)">
              H₂: {{ electrolysis.h2Moles }} mol
            </text>

            <!-- O2 Tube -->
            <rect x="178" y="20" width="56" height="96" rx="8" fill="var(--chem-svg-surface-alt)" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <rect
              x="180"
              y="22"
              width="52"
              :height="Math.round((waterMoles / 10) * 43)"
              rx="6"
              fill="var(--chem-svg-area-rose)"
            />
            <text x="206" y="130" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-rose-text)">
              O₂: {{ electrolysis.o2Moles }} mol
            </text>

            <text x="140" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-text)">
              體積比 2 : 1
            </text>
          </svg>
        </div>

        <div class="grid grid-cols-2 gap-2 text-xs">
          <div class="rounded-lg bg-teal-50/70 dark:bg-teal-950/30 p-2.5 text-center">
            <div class="text-slate-500 dark:text-stone-400">氫元素質量比例</div>
            <div class="font-mono text-sm font-bold text-teal-700 dark:text-teal-300">{{ electrolysis.hMassPercent }}%</div>
          </div>
          <div class="rounded-lg bg-rose-50/70 dark:bg-rose-950/30 p-2.5 text-center">
            <div class="text-slate-500 dark:text-stone-400">氧元素質量比例</div>
            <div class="font-mono text-sm font-bold text-rose-700 dark:text-rose-300">{{ electrolysis.oMassPercent }}%</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Part B: Classification Challenge & Element Symbols -->
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
          3. 物質分類決策挑戰
        </h3>
        <UButton
          size="xs"
          variant="soft"
          color="neutral"
          @click="showLatinElements = !showLatinElements"
        >
          {{ showLatinElements ? '隱藏常見元素符號表' : '展開常見元素符號表（含拉丁字源）' }}
        </UButton>
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="sample in MATTER_SAMPLES"
          :key="sample.id"
          size="xs"
          :color="selectedSampleId === sample.id ? 'primary' : 'neutral'"
          :variant="selectedSampleId === sample.id ? 'solid' : 'outline'"
          @click="selectSample(sample.id)"
        >
          {{ sample.nameZh }}
        </UButton>
      </div>

      <div class="rounded-xl bg-stone-50 dark:bg-stone-800/50 p-3.5 space-y-3">
        <div class="text-xs sm:text-sm font-semibold text-slate-800 dark:text-stone-200">
          請判斷「{{ activeSample.nameZh }}」屬於哪一類物質？
        </div>
        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="cat in (['element', 'compound', 'homogeneous', 'heterogeneous'] as MatterCategory[])"
            :key="cat"
            size="xs"
            :color="
              guessedCategory === cat
                ? cat === activeSample.category
                  ? 'success'
                  : 'error'
                : 'neutral'
            "
            :variant="guessedCategory === cat ? 'solid' : 'soft'"
            @click="guessCategory(cat)"
          >
            {{ categoryLabels[cat] }}
          </UButton>
        </div>

        <div
          v-if="guessedCategory"
          class="rounded-lg border p-3 text-xs sm:text-sm leading-relaxed"
          :class="
            guessedCategory === activeSample.category
              ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/35 text-emerald-900 dark:text-emerald-200'
              : 'border-rose-300 bg-rose-50/70 dark:border-rose-800 dark:bg-rose-950/35 text-rose-900 dark:text-rose-200'
          "
        >
          <span class="font-bold">{{ guessedCategory === activeSample.category ? '判斷正確！' : '再檢視分類樹：' }}</span>
          {{ activeSample.reasonZh }}
        </div>
      </div>

      <div v-if="showLatinElements" class="w-full overflow-x-auto">
        <table class="w-full text-left text-xs border-collapse">
          <thead>
            <tr class="border-b border-stone-200 dark:border-stone-700 text-slate-500 dark:text-stone-400">
              <th class="py-2 pr-3">元素名稱</th>
              <th class="py-2 pr-3">化學符號</th>
              <th class="py-2">字源備註</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="el in COMMON_ELEMENTS"
              :key="el.symbol"
              class="border-b border-stone-100 dark:border-stone-800/80"
            >
              <td class="py-1.5 pr-3 font-medium text-slate-800 dark:text-stone-200">
                {{ el.nameZh }}（{{ el.nameEn }}）
              </td>
              <td class="py-1.5 pr-3 font-mono font-bold text-teal-700 dark:text-teal-300">
                {{ el.symbol }}
              </td>
              <td class="py-1.5 text-slate-500 dark:text-stone-400">
                {{ el.originNote ?? '源自英文名稱' }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>
