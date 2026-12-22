<script setup lang="ts">
import { ref, computed } from 'vue'
import { ALCOHOL_SOLUBILITIES, type AlcoholSolubilityEntry } from '~/utils/ch13Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeTab = ref<string>('alcohols')
const carbonCount = ref<number>(2)

const selectedAlcohol = computed<AlcoholSolubilityEntry>(
  () => ALCOHOL_SOLUBILITIES.find((a) => a.carbons === carbonCount.value) ?? ALCOHOL_SOLUBILITIES[1]!
)

function selectCarbon(n: number) {
  carbonCount.value = n
  emit('complete')
}

// Quiz challenge for Like Dissolves Like
interface SoluteQuizItem {
  id: string
  formula: string
  nameZh: string
  typeZh: string
  bestSolvent: 'water' | 'ccl4'
  explanationZh: string
}

const quizItems: SoluteQuizItem[] = [
  {
    id: 'c7h16',
    formula: 'C₇H₁₆',
    nameZh: '庚烷（碳氫化合物）',
    typeZh: '非極性分子',
    bestSolvent: 'ccl4',
    explanationZh: '庚烷只含非極性 C−C 與近乎非極性的 C−H 鍵，與非極性四氯化碳（CCl₄）間的色散力相近，故易溶於 CCl₄。'
  },
  {
    id: 'na2so4',
    formula: 'Na₂SO₄',
    nameZh: '硫酸鈉',
    typeZh: '離子化合物',
    bestSolvent: 'water',
    explanationZh: '由 Na⁺ 與 SO₄²⁻ 組成，需要極性水分子的強離子–偶極力才能克服晶格能並水合溶解。'
  },
  {
    id: 'hcl',
    formula: 'HCl',
    nameZh: '氯化氫',
    typeZh: '極性共價分子',
    bestSolvent: 'water',
    explanationZh: 'H 與 Cl 電負度差異大，具明顯極性，能與水產生強偶極–偶極作用力（且在水中完全解離）。'
  },
  {
    id: 'i2',
    formula: 'I₂',
    nameZh: '碘分子',
    typeZh: '非極性雙原子分子',
    bestSolvent: 'ccl4',
    explanationZh: '兩個相同的碘原子電負度完全相同、無偶極矩，靠色散力易溶於非極性溶劑 CCl₄（呈紫紅色）。'
  }
]

const guesses = ref<Record<string, 'water' | 'ccl4'>>({})

function makeGuess(id: string, solvent: 'water' | 'ccl4') {
  guesses.value[id] = solvent
  emit('complete')
}

const tabItems = [
  { label: '醇類碳鏈與溶解度', value: 'alcohols', icon: 'i-lucide-bar-chart-3' },
  { label: '維生素與分子結構', value: 'vitamins', icon: 'i-lucide-pill' },
  { label: '相似相溶配對挑戰', value: 'challenge', icon: 'i-lucide-flask-conical' }
]

// Helper to map solubility to bar width (null = infinity -> 100%)
function barPercent(val: number | null): number {
  if (val === null) return 100
  // Log-like visual scaling so 0.0058, 0.030, 0.11, 0.12 are clearly distinguishable
  return Math.max(8, Math.min(72, Math.round((Math.log10(val * 1000) / 3) * 65)))
}
</script>

<template>
  <section
    id="sec-like-dissolves-like"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          核心概念 · 分子間作用力與溶解度
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          「相似相溶」與分子結構對溶解度的影響
        </h2>
      </div>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
        背景故事 · 為什麼維生素 C 要天天吃，維生素 A 卻能儲存體內？
      </div>
      營養師常提醒：富含維生素 C 的水果要每天補充，因為多餘的維生素 C 會隨尿液排出；但脂溶性的維生素 A、D、E、K 卻會儲存在人體脂肪組織中，吃過量反而可能累積中毒。原因就藏在分子結構裡——<strong>分子間作用力相近的物質彼此互溶（Like dissolves like）</strong>：極性與能形成氫鍵的基團親水，長碳氫鏈則親油！
    </div>

    <div class="mt-4">
      <UTabs
        v-model="activeTab"
        :items="tabItems"
        color="primary"
        @update:model-value="emit('complete')"
      />
    </div>

    <!-- Tab 1: Alcohol Carbon Chain Length -->
    <div v-if="activeTab === 'alcohols'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-700 dark:text-stone-300">
            <span>直鏈醇類碳原子數（C<sub>n</sub>H<sub>2n+1</sub>OH）</span>
            <span class="font-mono font-bold text-teal-700 dark:text-teal-400">
              C{{ selectedAlcohol.carbons }} · {{ selectedAlcohol.nameZh }}（{{ selectedAlcohol.formula }}）
            </span>
          </div>
          <input
            v-model.number="carbonCount"
            type="range"
            min="1"
            max="6"
            step="1"
            class="chem-slider"
            @input="emit('complete')"
          >
          <div class="flex flex-wrap gap-1.5">
            <UButton
              v-for="alc in ALCOHOL_SOLUBILITIES"
              :key="alc.carbons"
              size="xs"
              :variant="carbonCount === alc.carbons ? 'solid' : 'soft'"
              :color="carbonCount === alc.carbons ? 'primary' : 'neutral'"
              @click="selectCarbon(alc.carbons)"
            >
              C{{ alc.carbons }} {{ alc.nameZh }}
            </UButton>
          </div>
        </div>

        <!-- Carbon chain schematic SVG -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3">
          <div class="text-xs font-semibold text-slate-600 dark:text-stone-400 mb-1.5">
            疏水碳鏈（非極性）vs. 親水羥基 −OH（氫鍵）比例
          </div>
          <svg viewBox="0 0 340 80" class="w-full h-auto max-w-full select-none" role="img" aria-label="醇類碳鏈與羥基比例圖">
            <!-- Hydrophobic carbon chain -->
            <g v-for="c in selectedAlcohol.carbons" :key="c">
              <line
                v-if="c > 1"
                :x1="28 + (c - 2) * 38 + 14"
                y1="38"
                :x2="28 + (c - 1) * 38 - 14"
                y2="38"
                stroke="var(--chem-svg-axis)"
                stroke-width="3"
              />
              <circle :cx="28 + (c - 1) * 38" cy="38" r="14" fill="#64748b" />
              <text :x="28 + (c - 1) * 38" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">
                CH{{ c === 1 ? '₃' : '₂' }}
              </text>
            </g>
            <!-- Bond to OH -->
            <line
              :x1="28 + (selectedAlcohol.carbons - 1) * 38 + 14"
              y1="38"
              :x2="28 + selectedAlcohol.carbons * 38 - 16"
              y2="38"
              stroke="var(--chem-svg-axis)"
              stroke-width="3"
            />
            <!-- Polar OH group -->
            <rect
              :x="28 + selectedAlcohol.carbons * 38 - 16"
              y="22"
              width="48"
              height="32"
              rx="16"
              fill="#0d9488"
            />
            <text
              :x="28 + selectedAlcohol.carbons * 38 + 8"
              y="42"
              text-anchor="middle"
              font-size="12"
              font-weight="700"
              fill="#ffffff"
            >
              −OH
            </text>
            <text x="170" y="72" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">
              灰：非極性疏水鏈（{{ selectedAlcohol.carbons }} 碳） ｜ 藍綠：極性氫鍵端（1 個 −OH）
            </text>
          </svg>
        </div>

        <UAlert
          color="primary"
          variant="soft"
          icon="i-lucide-info"
          :title="`${selectedAlcohol.nameZh}（${selectedAlcohol.nameEn}）的溶解特性`"
          :description="selectedAlcohol.polarityNoteZh"
        />
      </div>

      <div class="lg:col-span-7 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-300">
            20 °C 下各直鏈醇在「水（極性）」與「己烷（非極性）」中的溶解度（mol / 100 g 溶劑）
          </div>
          <div class="w-full overflow-x-auto">
            <table class="w-full text-left text-xs border-collapse">
              <thead>
                <tr class="border-b border-stone-200 dark:border-stone-700 text-slate-500 dark:text-stone-400">
                  <th class="py-2 pr-2 font-semibold">醇類</th>
                  <th class="py-2 px-2 font-semibold">水中溶解度（H<sub>2</sub>O）</th>
                  <th class="py-2 pl-2 font-semibold">己烷中溶解度（C<sub>6</sub>H<sub>14</sub>）</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="alc in ALCOHOL_SOLUBILITIES"
                  :key="alc.carbons"
                  class="border-b border-stone-100 dark:border-stone-800 cursor-pointer transition-colors"
                  :class="
                    alc.carbons === carbonCount
                      ? 'bg-teal-50/70 dark:bg-teal-950/40 font-semibold'
                      : 'hover:bg-stone-100/70 dark:hover:bg-stone-800/50'
                  "
                  @click="selectCarbon(alc.carbons)"
                >
                  <td class="py-2.5 pr-2 whitespace-nowrap text-slate-800 dark:text-stone-200">
                    {{ alc.nameZh }} <span class="font-mono text-slate-500 dark:text-stone-400">{{ alc.formula }}</span>
                  </td>
                  <td class="py-2.5 px-2">
                    <div class="flex items-center gap-2">
                      <div class="h-2.5 w-20 sm:w-28 rounded-full bg-stone-200 dark:bg-stone-700 overflow-hidden shrink-0">
                        <div
                          class="h-full rounded-full bg-teal-500"
                          :style="{ width: `${barPercent(alc.solubilityWater)}%` }"
                        />
                      </div>
                      <span class="font-mono text-teal-700 dark:text-teal-300">
                        {{ alc.solubilityWater === null ? '∞（完全互溶）' : alc.solubilityWater }}
                      </span>
                    </div>
                  </td>
                  <td class="py-2.5 pl-2">
                    <div class="flex items-center gap-2">
                      <div class="h-2.5 w-20 sm:w-28 rounded-full bg-stone-200 dark:bg-stone-700 overflow-hidden shrink-0">
                        <div
                          class="h-full rounded-full bg-amber-500"
                          :style="{ width: `${barPercent(alc.solubilityHexane)}%` }"
                        />
                      </div>
                      <span class="font-mono text-amber-700 dark:text-amber-300">
                        {{ alc.solubilityHexane === null ? '∞（完全互溶）' : alc.solubilityHexane }}
                      </span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="text-xs text-slate-500 dark:text-stone-400">
            觀察規律：隨著碳鏈拉長，醇類在<strong>水中</strong>的溶解度急劇下降，而在<strong>非極性己烷中</strong>的溶解度則上升至完全互溶（Miscible）。
          </p>
        </div>
      </div>
    </div>

    <!-- Tab 2: Vitamins & Glucose vs Cyclohexane -->
    <div v-else-if="activeTab === 'vitamins'" class="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/40 dark:bg-teal-950/30 p-4 space-y-2">
        <div class="flex items-center justify-between gap-2">
          <h3 class="text-sm font-bold text-teal-900 dark:text-teal-200">水溶性分子：葡萄糖與維生素 C</h3>
          <UBadge color="primary" variant="subtle">多個 −OH 氫鍵位點</UBadge>
        </div>
        <p class="text-xs text-slate-700 dark:text-stone-300 leading-relaxed">
          <strong>葡萄糖（C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>）</strong>在六碳骨架上帶有 <strong>5 個極性 −OH 基團</strong>，能與水形成大量氫鍵，因此極易溶於水（17.5 °C 下每公升水可溶 <strong>830 g</strong>）。
        </p>
        <p class="text-xs text-slate-700 dark:text-stone-300 leading-relaxed">
          <strong>維生素 C（抗壞血酸）</strong>與維生素 B 群同樣體積小且擁有多個 −OH 極性基團，易溶於血液與體液，不易儲存在脂肪組織中，需要每天透過飲食攝取。
        </p>
      </div>

      <div class="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/40 dark:bg-amber-950/30 p-4 space-y-2">
        <div class="flex items-center justify-between gap-2">
          <h3 class="text-sm font-bold text-amber-900 dark:text-amber-200">脂溶性分子：環己烷與維生素 A</h3>
          <UBadge color="warning" variant="subtle">幾乎全為非極性碳氫骨架</UBadge>
        </div>
        <p class="text-xs text-slate-700 dark:text-stone-300 leading-relaxed">
          <strong>環己烷（C<sub>6</sub>H<sub>12</sub>）</strong>結構與葡萄糖類似，但完全沒有 −OH 基團，25 °C 下每公升水僅能溶解 <strong>55 mg</strong>，與水幾乎完全不互溶（Immiscible）。
        </p>
        <p class="text-xs text-slate-700 dark:text-stone-300 leading-relaxed">
          <strong>維生素 A（視黃醇）</strong>雖然末端有 1 個 −OH，但連接了長達 20 個碳的龐大非極性碳鏈，整體性質高度非極性，因此與維生素 D、E、K 一樣偏好溶於油脂並儲存於脂肪組織。
        </p>
      </div>
    </div>

    <!-- Tab 3: Interactive Like-Dissolves-Like Challenge -->
    <div v-else class="mt-4 space-y-3">
      <p class="text-xs sm:text-sm text-slate-600 dark:text-stone-400">
        判斷下列四種物質分別較容易溶於<strong>極性水（H<sub>2</sub>O）</strong>，還是<strong>非極性四氯化碳（CCl<sub>4</sub>）</strong>？
      </p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div
          v-for="item in quizItems"
          :key="item.id"
          class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-3.5 space-y-2.5"
        >
          <div class="flex items-center justify-between gap-2">
            <div>
              <span class="font-mono font-bold text-sm text-slate-900 dark:text-stone-100">{{ item.formula }}</span>
              <span class="text-xs text-slate-600 dark:text-stone-400 ml-1.5">{{ item.nameZh }}</span>
            </div>
            <UBadge variant="soft" color="neutral" size="xs">{{ item.typeZh }}</UBadge>
          </div>

          <div class="flex flex-wrap gap-2">
            <UButton
              size="xs"
              :variant="guesses[item.id] === 'water' ? 'solid' : 'outline'"
              :color="
                guesses[item.id] === 'water'
                  ? item.bestSolvent === 'water'
                    ? 'success'
                    : 'error'
                  : 'primary'
              "
              @click="makeGuess(item.id, 'water')"
            >
              溶於水 H₂O（極性）
            </UButton>
            <UButton
              size="xs"
              :variant="guesses[item.id] === 'ccl4' ? 'solid' : 'outline'"
              :color="
                guesses[item.id] === 'ccl4'
                  ? item.bestSolvent === 'ccl4'
                    ? 'success'
                    : 'error'
                  : 'warning'
              "
              @click="makeGuess(item.id, 'ccl4')"
            >
              溶於 CCl₄（非極性）
            </UButton>
          </div>

          <p
            v-if="guesses[item.id]"
            class="text-xs leading-relaxed"
            :class="
              guesses[item.id] === item.bestSolvent
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-rose-700 dark:text-rose-400'
            "
          >
            <strong>{{ guesses[item.id] === item.bestSolvent ? '答對！' : '再想一下：' }}</strong>
            {{ item.explanationZh }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
