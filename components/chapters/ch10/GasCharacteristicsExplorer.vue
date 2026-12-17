<script setup lang="ts">
import { computed, ref } from 'vue'
import { COMMON_GASES, type CommonGasInfo } from '~/utils/ch10Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

type PhaseKey = 'solid' | 'liquid' | 'gas'
type HazardFilter = 'all' | CommonGasInfo['hazard']

const selectedPhase = ref<PhaseKey>('gas')
const compressionLevel = ref(0) // 0 to 60%
const hazardFilter = ref<HazardFilter>('all')

const phaseItems = [
  { label: '固態（Solid）', value: 'solid' },
  { label: '液態（Liquid）', value: 'liquid' },
  { label: '氣態（Gas）', value: 'gas' }
]

const phaseDetails: Record<
  PhaseKey,
  {
    title: string
    spaceOccupied: string
    compressibility: string
    mixing: string
    summary: string
    maxCompress: number
  }
> = {
  solid: {
    title: '固態：緊密排列、幾乎無法壓縮',
    spaceOccupied: '約 70%–74% 體積被粒子佔據',
    compressibility: '極低（施加壓力體積幾乎不變）',
    mixing: '通常不自發均勻混合',
    summary: '粒子被固定在晶格位置附近振動，彼此緊貼，因此保有固定形狀與固定體積。',
    maxCompress: 2
  },
  liquid: {
    title: '液態：緊密接觸但可滑動',
    spaceOccupied: '約 60%–65% 體積被粒子佔據',
    compressibility: '極低（水與油幾乎不可壓縮）',
    mixing: '視分子極性而定（例如水與汽油會分層）',
    summary: '粒子間距仍非常小，能流動貼合容器底部，但不會自動膨脹填滿整個容器。',
    maxCompress: 4
  },
  gas: {
    title: '氣態：99.9% 都是空隙！',
    spaceOccupied: '常溫常壓下僅約 0.1% 被分子佔據',
    compressibility: '極高（輕推活塞就能大幅縮小體積）',
    mixing: '任意比例皆會自發形成均勻混合物',
    summary: '分子間距極大，彼此幾乎像不存在一樣各自運動，因此會自發膨脹填滿容器，且不同氣體的物理行為高度相似。',
    maxCompress: 60
  }
}

const currentPhase = computed(() => phaseDetails[selectedPhase.value])

const effectiveCompression = computed(() => {
  return Math.min(compressionLevel.value, currentPhase.value.maxCompress)
})

const pistonY = computed(() => {
  // Cylinder interior y: 40 to 200
  return 44 + (effectiveCompression.value / 100) * 120
})

const gasParticles = [
  { x: 92, y: 0.18 },
  { x: 158, y: 0.34 },
  { x: 224, y: 0.22 },
  { x: 118, y: 0.62 },
  { x: 186, y: 0.56 },
  { x: 248, y: 0.72 },
  { x: 142, y: 0.84 },
  { x: 208, y: 0.88 }
]

const liquidParticles = Array.from({ length: 24 }, (_, idx) => {
  const col = idx % 6
  const row = Math.floor(idx / 6)
  return {
    x: 92 + col * 32 + (row % 2 === 1 ? 10 : 0),
    y: 188 - row * 17
  }
})

const solidParticles = Array.from({ length: 24 }, (_, idx) => {
  const col = idx % 6
  const row = Math.floor(idx / 6)
  return {
    x: 96 + col * 30,
    y: 188 - row * 18
  }
})

const filteredGases = computed(() => {
  if (hazardFilter.value === 'all') return COMMON_GASES
  return COMMON_GASES.filter((g) => g.hazard === hazardFilter.value)
})

const hazardBadgeMap: Record<CommonGasInfo['hazard'], { label: string; color: 'success' | 'warning' | 'error' | 'neutral' }> = {
  safe: { label: '一般 / 惰性', color: 'success' },
  flammable: { label: '易燃氣體', color: 'warning' },
  irritating: { label: '刺激性', color: 'neutral' },
  toxic: { label: '具毒性', color: 'error' }
}

function selectPhase(phase: PhaseKey) {
  selectedPhase.value = phase
  emit('complete')
}

function handleSliderInput() {
  emit('complete')
}

function resetDefaults() {
  selectedPhase.value = 'gas'
  compressionLevel.value = 0
  hazardFilter.value = 'all'
}
</script>

<template>
  <section
    id="sec-gas-characteristics"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          核心概念 · 氣體的本質與特性
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          氣體的物理特性與微觀空隙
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

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 為什麼水與汽油會分層，但它們的蒸氣卻完全混合？
      </div>
      把水和汽油倒進同一個杯子裡，兩層液體會界線分明地分開；然而杯子上方空間裡的水蒸氣和汽油蒸氣，卻會自發形成均勻的氣體混合物。同樣地，用手指堵住針筒出口時，裝滿水的針筒幾乎推不動，但裝滿空氣的針筒卻能輕鬆壓縮。這一切反差，都源自於氣體在微觀世界裡「分子彼此相距極遠」的獨特性質。
    </div>

    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <!-- Left: Interactive phase & compressibility SVG -->
      <div class="lg:col-span-6 min-w-0 flex flex-col gap-4">
        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="item in phaseItems"
            :key="item.value"
            :color="selectedPhase === item.value ? 'primary' : 'neutral'"
            :variant="selectedPhase === item.value ? 'solid' : 'soft'"
            size="sm"
            @click="selectPhase(item.value as PhaseKey)"
          >
            {{ item.label }}
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg
            viewBox="0 0 340 230"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="固態、液態與氣態的可壓縮性微觀示意圖"
          >
            <!-- Cylinder walls -->
            <rect
              x="70"
              y="32"
              width="200"
              height="174"
              rx="8"
              fill="var(--chem-svg-surface)"
              stroke="var(--chem-svg-axis)"
              stroke-width="2.5"
            />
            <!-- Piston rod -->
            <rect
              x="162"
              y="6"
              width="16"
              :height="pistonY - 6"
              fill="var(--chem-svg-muted-slate)"
              rx="2"
            />
            <!-- Piston head -->
            <rect
              x="73"
              :y="pistonY - 10"
              width="194"
              height="12"
              rx="3"
              fill="#0d9488"
            />
            <text
              x="170"
              :y="pistonY - 1"
              text-anchor="middle"
              font-size="10"
              font-weight="700"
              fill="#ffffff"
            >
              可動活塞（施加壓力）
            </text>

            <!-- Gas particles -->
            <g v-if="selectedPhase === 'gas'">
              <circle
                v-for="(p, idx) in gasParticles"
                :key="idx"
                :cx="p.x"
                :cy="pistonY + 14 + p.y * (194 - pistonY - 18)"
                r="5.5"
                fill="#0d9488"
                stroke="var(--chem-svg-point-stroke)"
                stroke-width="1.5"
              />
            </g>

            <!-- Liquid particles -->
            <g v-else-if="selectedPhase === 'liquid'">
              <rect
                x="72"
                y="124"
                width="196"
                height="80"
                fill="var(--chem-svg-area-teal)"
                opacity="0.45"
              />
              <circle
                v-for="(p, idx) in liquidParticles"
                :key="idx"
                :cx="p.x"
                :cy="p.y"
                r="7.5"
                fill="#0284c7"
                stroke="var(--chem-svg-point-stroke)"
                stroke-width="1.2"
              />
            </g>

            <!-- Solid particles -->
            <g v-else>
              <rect
                x="82"
                y="124"
                width="176"
                height="78"
                rx="4"
                fill="var(--chem-svg-area-amber)"
                opacity="0.5"
              />
              <circle
                v-for="(p, idx) in solidParticles"
                :key="idx"
                :cx="p.x"
                :cy="p.y"
                r="8"
                fill="#d97706"
                stroke="var(--chem-svg-point-stroke)"
                stroke-width="1.2"
              />
            </g>

            <!-- Caption -->
            <text
              x="170"
              y="222"
              text-anchor="middle"
              font-size="11"
              fill="var(--chem-svg-muted)"
            >
              {{ selectedPhase === 'gas' ? '氣體分子體積僅佔 ~0.1%，壓縮空間極大' : '凝聚態（固／液）粒子緊貼，幾乎無法壓縮' }}
            </text>
          </svg>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-3.5">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-stone-200">
            <span>向下施壓嘗試壓縮活塞</span>
            <span class="font-mono text-teal-700 dark:text-teal-300">
              實際體積縮減：{{ effectiveCompression }}%
            </span>
          </div>
          <input
            v-model.number="compressionLevel"
            type="range"
            min="0"
            max="60"
            step="5"
            class="chem-slider mt-2"
            aria-label="壓縮活塞程度"
            @input="handleSliderInput"
          >
          <p
            v-if="selectedPhase !== 'gas' && compressionLevel > 10"
            class="mt-2 text-xs text-amber-700 dark:text-amber-300"
          >
            粒子已經緊密接觸！即使大力施壓，{{ selectedPhase === 'solid' ? '固體' : '液體' }}的體積也幾乎無法進一步縮小。
          </p>
        </div>
      </div>

      <!-- Right: Phase comparison & Vapor vs Gas -->
      <div class="lg:col-span-6 min-w-0 flex flex-col gap-4">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-3">
          <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
            {{ currentPhase.title }}
          </h3>
          <p class="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-stone-300">
            {{ currentPhase.summary }}
          </p>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
            <div class="rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-2.5">
              <div class="text-xs text-slate-500 dark:text-stone-400">粒子佔有空間</div>
              <div class="mt-1 text-xs font-semibold text-slate-800 dark:text-stone-100">
                {{ currentPhase.spaceOccupied }}
              </div>
            </div>
            <div class="rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-2.5">
              <div class="text-xs text-slate-500 dark:text-stone-400">可壓縮性</div>
              <div class="mt-1 text-xs font-semibold text-slate-800 dark:text-stone-100">
                {{ currentPhase.compressibility }}
              </div>
            </div>
            <div class="rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-2.5">
              <div class="text-xs text-slate-500 dark:text-stone-400">混合行為</div>
              <div class="mt-1 text-xs font-semibold text-slate-800 dark:text-stone-100">
                {{ currentPhase.mixing }}
              </div>
            </div>
          </div>
        </div>

        <UAlert
          color="secondary"
          variant="soft"
          icon="i-lucide-cloud"
          title="氣體（Gas）與蒸氣（Vapor）有什麼不同？"
          description="常溫常壓下原本就是氣態的物質稱為氣體（如 N₂、O₂、CO₂）；原本是液態或固態、在特定條件下轉變為氣態的物質則常稱為蒸氣（如水蒸氣 H₂O(g)、汽油蒸氣）。室溫下的氣體幾乎全由非金屬元素組成，且分子式簡單、莫耳質量較小。"
        />

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/30 p-3.5 text-xs sm:text-sm text-slate-700 dark:text-stone-300">
          <div class="font-semibold text-slate-900 dark:text-stone-100 mb-1">
            為什麼不同氣體的物理性質如此相似？
          </div>
          空氣中約 99% 由 <span class="font-semibold">N₂</span> 與 <span class="font-semibold">O₂</span> 組成：兩者化學性質天差地別（O₂ 維持生命與燃燒，N₂ 則極穩定），但因為氣體分子之間相距遙遠，物理上幾乎可以當作同一種氣體來計算壓力與體積變化。
        </div>
      </div>
    </div>

    <!-- Common Room-Temperature Gases Explorer -->
    <div class="mt-6 pt-5 border-t border-stone-200 dark:border-stone-800">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
        <div>
          <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
            常見室溫氣體圖鑑（皆為低莫耳質量非金屬分子）
          </h3>
          <p class="text-xs text-slate-500 dark:text-stone-400 mt-0.5">
            依性質篩選，快速認識生活中與實驗室常見的氣體分子。
          </p>
        </div>
        <div class="flex flex-wrap gap-1.5">
          <UButton
            v-for="opt in [
              { id: 'all', label: '全部' },
              { id: 'safe', label: '一般 / 惰性' },
              { id: 'flammable', label: '易燃' },
              { id: 'irritating', label: '刺激性' },
              { id: 'toxic', label: '具毒性' }
            ]"
            :key="opt.id"
            size="xs"
            :color="hazardFilter === opt.id ? 'primary' : 'neutral'"
            :variant="hazardFilter === opt.id ? 'solid' : 'soft'"
            @click="hazardFilter = opt.id as HazardFilter; emit('complete')"
          >
            {{ opt.label }}
          </UButton>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
        <div
          v-for="gas in filteredGases"
          :key="gas.id"
          class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3.5 flex flex-col justify-between gap-2"
        >
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="flex items-center gap-2">
                <span class="font-mono text-base font-bold text-teal-700 dark:text-teal-300">{{ gas.formula }}</span>
                <span class="text-sm font-semibold text-slate-900 dark:text-stone-100">{{ gas.nameZh }}</span>
              </div>
              <div class="text-xs text-slate-500 dark:text-stone-400">
                {{ gas.nameEn }} · {{ gas.molarMass.toFixed(2) }} g/mol
              </div>
            </div>
            <UBadge
              :color="hazardBadgeMap[gas.hazard].color"
              variant="subtle"
              size="xs"
            >
              {{ hazardBadgeMap[gas.hazard].label }}
            </UBadge>
          </div>
          <div class="text-xs text-slate-600 dark:text-stone-300">
            <span class="font-semibold text-slate-800 dark:text-stone-200">特徵：</span>{{ gas.characteristicsZh }}
          </div>
          <div class="text-xs text-slate-500 dark:text-stone-400">
            {{ gas.everydayContextZh }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
