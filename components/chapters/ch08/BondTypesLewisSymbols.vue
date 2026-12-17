<script setup lang="ts">
import {
  LEWIS_MAIN_GROUP_ELEMENTS,
  getLewisDotSides,
  type LewisElementInfo
} from '~/utils/ch08Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

type BondTypeKey = 'ionic' | 'covalent' | 'metallic'

const activeBondType = ref<BondTypeKey>('ionic')
const selectedSymbol = ref<string>('S')

const bondTabs = [
  { label: '離子鍵（NaCl）', value: 'ionic' },
  { label: '共價鍵（H₂O）', value: 'covalent' },
  { label: '金屬鍵（Fe）', value: 'metallic' }
]

const bondDetails: Record<
  BondTypeKey,
  {
    titleZh: string
    titleEn: string
    substance: string
    mechanism: string
    macroProperty: string
    badgeColor: 'primary' | 'secondary' | 'neutral'
  }
> = {
  ionic: {
    titleZh: '離子鍵',
    titleEn: 'Ionic Bond',
    substance: '食鹽（氯化鈉，NaCl）',
    mechanism: '金屬原子將電子轉移給非金屬原子，形成帶正電的 Na⁺ 與帶負電的 Cl⁻，彼此靠強烈靜電吸引力排列成三維晶格。',
    macroProperty: '熔點高（801 °C）、質地脆硬，且極易溶於水並解離導電。',
    badgeColor: 'secondary'
  },
  covalent: {
    titleZh: '共價鍵',
    titleEn: 'Covalent Bond',
    substance: '純水（H₂O）',
    mechanism: '非金屬原子彼此不願輕易交出電子，改採「共用電子對」的方式將電子雲集中在兩核之間，形成獨立分子。',
    macroProperty: '多以獨立分子存在，熔沸點通常較離子固體低，純水幾乎不導電。',
    badgeColor: 'primary'
  },
  metallic: {
    titleZh: '金屬鍵',
    titleEn: 'Metallic Bond',
    substance: '不鏽鋼湯匙（鐵，Fe）',
    mechanism: '金屬原子的外層電子脫離個別原子核束縛，形成可在整個晶體內自由流動的「電子海（Sea of Electrons）」。',
    macroProperty: '具金屬光澤、良好延展性與優異導電導熱性，且不會溶於水。',
    badgeColor: 'neutral'
  }
}

const currentBond = computed(() => bondDetails[activeBondType.value])

const period2Elements = computed(() =>
  LEWIS_MAIN_GROUP_ELEMENTS.filter((e) => e.period === 2)
)
const period3Elements = computed(() =>
  LEWIS_MAIN_GROUP_ELEMENTS.filter((e) => e.period === 3)
)

const selectedElement = computed<LewisElementInfo>(() => {
  return (
    LEWIS_MAIN_GROUP_ELEMENTS.find((e) => e.symbol === selectedSymbol.value) ??
    LEWIS_MAIN_GROUP_ELEMENTS[13]!
  )
})

const dotSides = computed(() => getLewisDotSides(selectedElement.value.valenceElectrons))

// SVG coordinates for dots around center (100, 100)
const dotCoords = computed(() => {
  const [top, right, bottom, left] = dotSides.value
  const pts: Array<{ cx: number; cy: number }> = []

  // Top
  if (top === 1) pts.push({ cx: 100, cy: 52 })
  else if (top === 2) pts.push({ cx: 90, cy: 52 }, { cx: 110, cy: 52 })

  // Right
  if (right === 1) pts.push({ cx: 148, cy: 100 })
  else if (right === 2) pts.push({ cx: 148, cy: 90 }, { cx: 148, cy: 110 })

  // Bottom
  if (bottom === 1) pts.push({ cx: 100, cy: 148 })
  else if (bottom === 2) pts.push({ cx: 90, cy: 148 }, { cx: 110, cy: 148 })

  // Left
  if (left === 1) pts.push({ cx: 52, cy: 100 })
  else if (left === 2) pts.push({ cx: 52, cy: 90 }, { cx: 52, cy: 110 })

  return pts
})

function selectElement(sym: string) {
  selectedSymbol.value = sym
  emit('complete')
}

function handleBondTabChange(val: string | number) {
  activeBondType.value = val as BondTypeKey
  emit('complete')
}

function resetDefaults() {
  activeBondType.value = 'ionic'
  selectedSymbol.value = 'S'
}
</script>

<template>
  <section
    id="sec-lewis-symbols"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="primary" variant="subtle" size="sm" class="mb-1.5">
          核心概念 · 化學鍵與價電子
        </UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          三大化學鍵、路易斯點符號與八隅體規則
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

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 廚房裡的三種化學鍵
      </div>
      當你拿著一支不鏽鋼湯匙，舀起一匙食鹽倒進清水裡攪拌時，其實同時握著化學界最核心的三種鍵結：食鹽（NaCl）迅速溶解消失、清水（H₂O）自由流動，而鐵製湯匙（Fe）卻堅硬如常、絲毫不溶。為何原子組合起來會有如此天差地遠的個性？答案全藏在原子最外層的<strong>價電子（Valence Electrons）</strong>如何彼此連結！
    </div>

    <!-- Part 1: Three Types of Chemical Bonds -->
    <div class="mt-5">
      <h3 class="text-sm sm:text-base font-bold text-slate-800 dark:text-stone-200 mb-2">
        1. 切換觀察三種主要化學鍵的微觀結構
      </h3>
      <UTabs
        :model-value="activeBondType"
        :items="bondTabs"
        :content="false"
        size="sm"
        @update:model-value="handleBondTabChange"
      />

      <div class="mt-3 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div class="lg:col-span-5 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 320 190" class="w-full h-auto max-w-full select-none" aria-label="三種化學鍵微觀示意圖">
            <!-- Ionic Lattice -->
            <g v-if="activeBondType === 'ionic'">
              <text x="160" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-text)">
                離子鍵：正負離子交錯晶格（Na⁺ / Cl⁻）
              </text>
              <g v-for="row in 3" :key="'r' + row">
                <g v-for="col in 4" :key="'c' + col">
                  <circle
                    :cx="75 + (col - 1) * 56"
                    :cy="54 + (row - 1) * 48"
                    :r="(row + col) % 2 === 0 ? 15 : 21"
                    :fill="(row + col) % 2 === 0 ? '#8b5cf6' : '#10b981'"
                    fill-opacity="0.88"
                    stroke="var(--chem-svg-point-stroke)"
                    stroke-width="2"
                  />
                  <text
                    :x="75 + (col - 1) * 56"
                    :y="58 + (row - 1) * 48"
                    text-anchor="middle"
                    font-size="11"
                    font-weight="700"
                    fill="#ffffff"
                  >
                    {{ (row + col) % 2 === 0 ? '+' : '−' }}
                  </text>
                </g>
              </g>
            </g>

            <!-- Covalent H2O -->
            <g v-else-if="activeBondType === 'covalent'">
              <text x="160" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-text)">
                共價鍵：共用電子對形成獨立分子（H₂O）
              </text>
              <!-- Electron clouds -->
              <ellipse cx="122" cy="112" rx="44" ry="22" transform="rotate(-35 122 112)" fill="var(--chem-svg-area-teal)" opacity="0.8" />
              <ellipse cx="198" cy="112" rx="44" ry="22" transform="rotate(35 198 112)" fill="var(--chem-svg-area-teal)" opacity="0.8" />
              <!-- Bonds -->
              <line x1="160" y1="86" x2="104" y2="132" stroke="#0d9488" stroke-width="5" stroke-linecap="round" />
              <line x1="160" y1="86" x2="216" y2="132" stroke="#0d9488" stroke-width="5" stroke-linecap="round" />
              <!-- O atom -->
              <circle cx="160" cy="86" r="28" fill="#ef4444" stroke="var(--chem-svg-point-stroke)" stroke-width="2.5" />
              <text x="160" y="91" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">O</text>
              <!-- H atoms -->
              <circle cx="104" cy="132" r="18" fill="#0284c7" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
              <text x="104" y="137" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">H</text>
              <circle cx="216" cy="132" r="18" fill="#0284c7" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
              <text x="216" y="137" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">H</text>
              <!-- Shared dots -->
              <circle cx="129" cy="107" r="3.5" fill="#fbbf24" />
              <circle cx="135" cy="113" r="3.5" fill="#fbbf24" />
              <circle cx="191" cy="107" r="3.5" fill="#fbbf24" />
              <circle cx="185" cy="113" r="3.5" fill="#fbbf24" />
              <text x="160" y="176" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
                電子對集中在 O 與 H 原子核之間
              </text>
            </g>

            <!-- Metallic Fe -->
            <g v-else>
              <text x="160" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-text)">
                金屬鍵：金屬原子核浸泡在自由電子海中
              </text>
              <rect x="42" y="34" width="236" height="136" rx="18" fill="var(--chem-svg-area-amber)" opacity="0.6" />
              <g v-for="row in 3" :key="'mr' + row">
                <g v-for="col in 4" :key="'mc' + col">
                  <circle
                    :cx="78 + (col - 1) * 55"
                    :cy="60 + (row - 1) * 42"
                    r="15"
                    fill="#d97706"
                    fill-opacity="0.85"
                    stroke="var(--chem-svg-point-stroke)"
                    stroke-width="1.5"
                  />
                  <text
                    :x="78 + (col - 1) * 55"
                    :y="64 + (row - 1) * 42"
                    text-anchor="middle"
                    font-size="11"
                    font-weight="700"
                    fill="#ffffff"
                  >
                    Fe⁺
                  </text>
                </g>
              </g>
              <!-- Delocalized e- -->
              <g v-for="(pos, idx) in [[54,48],[106,82],[162,48],[215,82],[264,52],[82,126],[140,126],[198,126],[252,126]]" :key="'e' + idx">
                <circle :cx="pos[0]" :cy="pos[1]" r="4.5" fill="#0d9488" />
                <text :x="pos[0]" :y="pos[1]! + 3" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">−</text>
              </g>
            </g>
          </svg>
        </div>

        <div class="lg:col-span-7 min-w-0 space-y-3">
          <div class="flex flex-wrap items-center gap-2">
            <UBadge :color="currentBond.badgeColor" variant="soft" size="md">
              {{ currentBond.titleZh }}（{{ currentBond.titleEn }}）
            </UBadge>
            <span class="text-xs sm:text-sm font-medium text-slate-600 dark:text-stone-400">
              代表物質：{{ currentBond.substance }}
            </span>
          </div>
          <p class="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
            <strong class="text-slate-900 dark:text-stone-100">成鍵機制：</strong>{{ currentBond.mechanism }}
          </p>
          <p class="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
            <strong class="text-slate-900 dark:text-stone-100">巨觀性質：</strong>{{ currentBond.macroProperty }}
          </p>
        </div>
      </div>
    </div>

    <!-- Part 2: Interactive Lewis Symbol Explorer -->
    <div class="mt-6 pt-5 border-t border-stone-200 dark:border-stone-800">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h3 class="text-sm sm:text-base font-bold text-slate-800 dark:text-stone-200">
            2. 路易斯點符號（Lewis Symbol）與八隅體規則探索器
          </h3>
          <p class="text-xs text-slate-600 dark:text-stone-400 mt-0.5">
            點選第 2、3 週期任一主族元素，觀察價電子如何「先四面分散、再兩兩成對」排列。
          </p>
        </div>
      </div>

      <!-- Mini periodic table selector -->
      <div class="space-y-2">
        <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-1.5">
          <button
            v-for="el in period2Elements"
            :key="el.symbol"
            type="button"
            class="rounded-lg border px-2 py-2 text-center transition-all cursor-pointer"
            :class="selectedSymbol === el.symbol
              ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-200 ring-2 ring-teal-500/30'
              : 'border-stone-200 dark:border-stone-700 bg-stone-50/70 dark:bg-stone-800/60 hover:border-teal-300 dark:hover:border-teal-700 text-slate-700 dark:text-stone-300'"
            @click="selectElement(el.symbol)"
          >
            <div class="text-[11px] text-slate-500 dark:text-stone-400">第 {{ el.group }} 族</div>
            <div class="text-base font-bold">{{ el.symbol }}</div>
            <div class="text-[11px]">{{ el.valenceElectrons }}e⁻</div>
          </button>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-1.5">
          <button
            v-for="el in period3Elements"
            :key="el.symbol"
            type="button"
            class="rounded-lg border px-2 py-2 text-center transition-all cursor-pointer"
            :class="selectedSymbol === el.symbol
              ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-200 ring-2 ring-teal-500/30'
              : 'border-stone-200 dark:border-stone-700 bg-stone-50/70 dark:bg-stone-800/60 hover:border-teal-300 dark:hover:border-teal-700 text-slate-700 dark:text-stone-300'"
            @click="selectElement(el.symbol)"
          >
            <div class="text-[11px] text-slate-500 dark:text-stone-400">第 {{ el.group }} 族</div>
            <div class="text-base font-bold">{{ el.symbol }}</div>
            <div class="text-[11px]">{{ el.valenceElectrons }}e⁻</div>
          </button>
        </div>
      </div>

      <!-- Lewis Dot SVG + Element Info -->
      <div class="mt-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div class="md:col-span-4 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-3 flex justify-center">
          <svg viewBox="0 0 200 200" class="w-full max-w-[200px] h-auto select-none" aria-label="路易斯電子點符號">
            <rect x="20" y="20" width="160" height="160" rx="20" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid-slate)" stroke-width="1.5" />
            <!-- Dashed 4-side guide box -->
            <rect x="64" y="64" width="72" height="72" rx="12" fill="none" stroke="var(--chem-svg-grid-slate)" stroke-dasharray="4 4" />
            <text x="100" y="114" text-anchor="middle" font-size="40" font-weight="800" fill="var(--chem-svg-text)">
              {{ selectedElement.symbol }}
            </text>
            <circle
              v-for="(dot, idx) in dotCoords"
              :key="idx"
              :cx="dot.cx"
              :cy="dot.cy"
              r="6.5"
              fill="#0d9488"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="1.5"
            />
            <text x="100" y="192" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
              價電子數：{{ selectedElement.valenceElectrons }}（四面先單放再成對）
            </text>
          </svg>
        </div>

        <div class="md:col-span-8 min-w-0 space-y-3">
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-lg font-bold text-slate-900 dark:text-stone-100">
              {{ selectedElement.nameZh }}（{{ selectedElement.nameEn }}，{{ selectedElement.symbol }}）
            </span>
            <UBadge color="primary" variant="subtle" size="sm">
              電子組態 {{ selectedElement.config }}
            </UBadge>
            <UBadge color="secondary" variant="subtle" size="sm">
              第 {{ selectedElement.group }} 族 · 價電子 {{ selectedElement.valenceElectrons }}
            </UBadge>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-3">
              <div class="text-xs text-slate-500 dark:text-stone-400">常見離子</div>
              <div class="text-base font-bold text-slate-900 dark:text-stone-100 mt-0.5">
                {{ selectedElement.typicalIon }}
              </div>
            </div>
            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-3">
              <div class="text-xs text-slate-500 dark:text-stone-400">常見共價鍵數</div>
              <div class="text-base font-bold text-teal-700 dark:text-teal-300 mt-0.5">
                {{ selectedElement.typicalCovalentBonds > 0 ? `${selectedElement.typicalCovalentBonds} 鍵` : '多採離子或鈍氣態' }}
              </div>
            </div>
          </div>

          <UAlert
            color="primary"
            variant="subtle"
            icon="i-lucide-sparkles"
            title="八隅體規則（Octet Rule）解析"
            :description="selectedElement.octetActionZh"
          />
        </div>
      </div>
    </div>
  </section>
</template>
