<script setup lang="ts">
import { computed, ref } from 'vue'
import { calculateFormulaComposition } from '~/utils/ch03Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

interface CompoundOption {
  formula: string
  displayHtml: string
  nameZh: string
  nameEn: string
  kind: '分子化合物（分子量 MW）' | '離子化合物（式量 FW）'
  note: string
}

const COMPOUNDS: CompoundOption[] = [
  {
    formula: 'H2SO4',
    displayHtml: 'H<sub>2</sub>SO<sub>4</sub>',
    nameZh: '硫酸',
    nameEn: 'Sulfuric Acid',
    kind: '分子化合物（分子量 MW）',
    note: '雖然硫原子只佔 7 個原子中的 1 個，但因硫原子比氫重許多，質量百分比高達 32.7%。'
  },
  {
    formula: 'C12H22O11',
    displayHtml: 'C<sub>12</sub>H<sub>22</sub>O<sub>11</sub>',
    nameZh: '蔗糖（日常砂糖）',
    nameEn: 'Sucrose',
    kind: '分子化合物（分子量 MW）',
    note: '所有元素質量百分比總和必定等於 100.0%（碳 42.1% + 氫 6.4% + 氧 51.5%）。'
  },
  {
    formula: 'Ca(NO3)2',
    displayHtml: 'Ca(NO<sub>3</sub>)<sub>2</sub>',
    nameZh: '硝酸鈣',
    nameEn: 'Calcium Nitrate',
    kind: '離子化合物（式量 FW）',
    note: '化學式括號外的下標 2 會乘以括號內所有原子：共含 1 Ca、2 N 與 6 O。'
  },
  {
    formula: 'C17H21NO4',
    displayHtml: 'C<sub>17</sub>H<sub>21</sub>NO<sub>4</sub>',
    nameZh: '古柯鹼（鑑識比對樣本）',
    nameEn: 'Cocaine',
    kind: '分子化合物（分子量 MW）',
    note: '法醫鑑識常透過元素分析測得碳含量百分比，再與候選分子的理論百分比比對。'
  },
  {
    formula: 'C8H10N4O2',
    displayHtml: 'C<sub>8</sub>H<sub>10</sub>N<sub>4</sub>O<sub>2</sub>',
    nameZh: '咖啡因',
    nameEn: 'Caffeine',
    kind: '分子化合物（分子量 MW）',
    note: '咖啡與茶葉中的提神成分，四個氮原子貢獻約 28.9% 的質量。'
  }
]

const ELEMENT_COLORS: Record<string, string> = {
  C: '#334155',
  H: '#0d9488',
  O: '#e11d48',
  N: '#4f46e5',
  S: '#d97706',
  Ca: '#0284c7'
}

const selectedFormula = ref(COMPOUNDS[0]!.formula)

const selectedMeta = computed(
  () => COMPOUNDS.find((c) => c.formula === selectedFormula.value) ?? COMPOUNDS[0]!
)

const composition = computed(() => calculateFormulaComposition(selectedFormula.value))

const stackedSegments = computed(() => {
  let offset = 0
  return composition.value.elements.map((el) => {
    const start = offset
    const width = el.massPercent
    offset += width
    return {
      ...el,
      start,
      width,
      color: ELEMENT_COLORS[el.symbol] ?? '#64748b'
    }
  })
})

function selectCompound(formula: string) {
  selectedFormula.value = formula
  emit('complete')
}

function resetDefaults() {
  selectedFormula.value = COMPOUNDS[0]!.formula
}
</script>

<template>
  <section
    id="sec-formula-weight"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 3 · 式量與元素組成
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          式量、分子量與質量百分比分析儀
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

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 刑案現場的白色粉末是什麼？
      </div>
      想像你是鑑識實驗室的化學家，現場發現一包不明白色粉末——它可能是食鹽、砂糖，還是管制藥品？只要測出樣品中各元素的<strong>質量百分比（Percent Composition）</strong>，就能與候選化合物的<strong>式量（Formula Weight, FW）</strong>或<strong>分子量（Molecular Weight, MW）</strong>比對出真相！
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="item in COMPOUNDS"
        :key="item.formula"
        size="xs"
        :color="selectedFormula === item.formula ? 'primary' : 'neutral'"
        :variant="selectedFormula === item.formula ? 'solid' : 'outline'"
        @click="selectCompound(item.formula)"
      >
        {{ item.nameZh }}
      </UButton>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <div class="lg:col-span-5 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <div class="text-xl font-bold text-slate-900 dark:text-stone-100" v-html="selectedMeta.displayHtml" />
          <UBadge color="primary" variant="soft" size="xs">{{ selectedMeta.kind }}</UBadge>
        </div>
        <div class="text-xs text-slate-600 dark:text-stone-400">
          {{ selectedMeta.nameZh }}（{{ selectedMeta.nameEn }}）
        </div>

        <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3">
          <div class="text-xs text-slate-500 dark:text-stone-400">總式量／分子量（取原子量小數點後一位）</div>
          <div class="text-2xl font-extrabold text-teal-700 dark:text-teal-300 mt-0.5">
            {{ composition.formulaWeight.toFixed(1) }} <span class="text-sm font-semibold">amu (g/mol)</span>
          </div>
        </div>

        <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
          {{ selectedMeta.note }}
        </p>
      </div>

      <div class="lg:col-span-7 min-w-0 space-y-4">
        <!-- Stacked SVG percentage bar -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4 space-y-2">
          <div class="text-xs font-bold text-slate-700 dark:text-stone-300">
            元素質量百分比組成圖（總和 = 100.0%）
          </div>
          <svg
            viewBox="0 0 400 54"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="元素質量百分比堆疊長條圖"
          >
            <g v-for="seg in stackedSegments" :key="seg.symbol">
              <rect
                :x="(seg.start / 100) * 400"
                y="8"
                :width="Math.max(2, (seg.width / 100) * 400)"
                height="24"
                :fill="seg.color"
              />
              <text
                v-if="seg.width >= 9"
                :x="((seg.start + seg.width / 2) / 100) * 400"
                y="24"
                text-anchor="middle"
                font-size="11"
                font-weight="700"
                fill="#ffffff"
              >
                {{ seg.symbol }} {{ seg.massPercent.toFixed(1) }}%
              </text>
            </g>
            <text x="0" y="48" font-size="10" fill="var(--chem-svg-muted)">0%</text>
            <text x="200" y="48" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">50%</text>
            <text x="400" y="48" text-anchor="end" font-size="10" fill="var(--chem-svg-muted)">100%</text>
          </svg>
        </div>

        <!-- Breakdown Table -->
        <div class="w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
          <table class="w-full text-left text-xs sm:text-sm border-collapse">
            <thead class="bg-stone-100/80 dark:bg-stone-800/80 text-slate-700 dark:text-stone-300">
              <tr>
                <th class="py-2 px-3 font-semibold">元素</th>
                <th class="py-2 px-3 font-semibold">原子數</th>
                <th class="py-2 px-3 font-semibold">原子量 (amu)</th>
                <th class="py-2 px-3 font-semibold">總質量貢獻</th>
                <th class="py-2 px-3 font-semibold">質量百分比</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-200 dark:divide-stone-800 bg-white dark:bg-stone-900">
              <tr v-for="el in composition.elements" :key="el.symbol">
                <td class="py-2 px-3 font-bold text-slate-900 dark:text-stone-100">
                  {{ el.symbol }} ({{ el.nameZh }})
                </td>
                <td class="py-2 px-3 font-mono text-slate-700 dark:text-stone-300">{{ el.count }}</td>
                <td class="py-2 px-3 font-mono text-slate-700 dark:text-stone-300">{{ el.atomicWeight.toFixed(1) }}</td>
                <td class="py-2 px-3 font-mono text-slate-700 dark:text-stone-300">{{ el.totalMass.toFixed(1) }} amu</td>
                <td class="py-2 px-3 font-mono font-bold text-teal-700 dark:text-teal-300">
                  {{ el.massPercent.toFixed(1) }}%
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
</template>
