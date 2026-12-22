<script setup lang="ts">
import {
  COMMON_ANIONS,
  COMMON_CATIONS,
  buildIonicFormula
} from '~/utils/ch02Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedCationId = ref('Mg2+')
const selectedAnionId = ref('NO3-')

const selectedCation = computed(
  () => COMMON_CATIONS.find((c) => c.id === selectedCationId.value) ?? COMMON_CATIONS[0]!
)
const selectedAnion = computed(
  () => COMMON_ANIONS.find((a) => a.id === selectedAnionId.value) ?? COMMON_ANIONS[0]!
)

const ionicResult = computed(() => buildIonicFormula(selectedCation.value, selectedAnion.value))

// Quick compound classifier challenge
interface ClassifierItem {
  formula: string
  type: 'ionic' | 'molecular'
  reason: string
}

const classifierItems: ClassifierItem[] = [
  { formula: 'CaCl₂', type: 'ionic', reason: '鈣（金屬）與氯（非金屬）結合，屬離子化合物。' },
  { formula: 'SF₄', type: 'molecular', reason: '硫與氟皆為非金屬，形成分子化合物。' },
  { formula: 'Na₂O', type: 'ionic', reason: '鈉（金屬）與氧（非金屬）結合，屬離子化合物。' },
  { formula: 'N₂O', type: 'molecular', reason: '氮與氧皆為非金屬，形成分子化合物。' },
  { formula: 'Mg(NO₃)₂', type: 'ionic', reason: '鎂離子與多原子硝酸根離子組成離子化合物。' }
]

const classifierAnswers = ref<Record<string, 'ionic' | 'molecular'>>({})

function answerClassifier(formula: string, choice: 'ionic' | 'molecular') {
  classifierAnswers.value[formula] = choice
  emit('complete')
}

function selectCation(id: string) {
  selectedCationId.value = id
  emit('complete')
}

function selectAnion(id: string) {
  selectedAnionId.value = id
  emit('complete')
}

function resetLab() {
  selectedCationId.value = 'Mg2+'
  selectedAnionId.value = 'NO3-'
  classifierAnswers.value = {}
}
</script>

<template>
  <section
    id="sec-ions"
    class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900"
  >
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          電子轉移 · 陽離子、陰離子與化學式
        </div>
        <h2 class="mt-0.5 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
          離子與離子化合物（Ions & Ionic Compounds）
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

    <div class="mt-3 rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-amber-950/30 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 劇烈爆炸的金屬鈉 + 毒氣氯 = 餐桌上的食鹽
      </div>
      金屬鈉（Na）丟進水裡會劇烈起火，氯氣（Cl₂）則是致命毒氣。但當鈉原子把 1 個電子轉移給氯原子，
      分別變成帶正電的<strong>陽離子（Cation, Na⁺）</strong>與帶負電的<strong>陰離子（Anion, Cl⁻）</strong>後，
      正負相吸排列成穩定的三維離子晶格——竟成了每天吃的食鹽（NaCl）！
      因為離子晶體中沒有獨立的「單一分子」，離子化合物一律只寫最簡整數比的<strong>實驗式</strong>。
    </div>

    <!-- Charge Rule Quick Banner -->
    <div class="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
      <div class="rounded-xl border border-stone-200 bg-stone-50/50 p-3.5 text-xs dark:border-stone-800 dark:bg-stone-800/30">
        <div class="font-bold text-teal-800 dark:text-teal-300">主族離子電荷預測捷徑（向最近鈍氣看齊）</div>
        <div class="mt-1.5 flex flex-wrap gap-1.5">
          <UBadge color="primary" variant="subtle" size="xs">第 1 族：1+</UBadge>
          <UBadge color="primary" variant="subtle" size="xs">第 2 族：2+</UBadge>
          <UBadge color="primary" variant="subtle" size="xs">Al (13 族)：3+</UBadge>
          <UBadge color="secondary" variant="subtle" size="xs">第 15 族：3−</UBadge>
          <UBadge color="secondary" variant="subtle" size="xs">第 16 族：2−</UBadge>
          <UBadge color="secondary" variant="subtle" size="xs">第 17 族：1−</UBadge>
        </div>
      </div>

      <div class="rounded-xl border border-stone-200 bg-stone-50/50 p-3.5 text-xs dark:border-stone-800 dark:bg-stone-800/30">
        <div class="font-bold text-amber-800 dark:text-amber-300">離子 vs. 分子化合物判斷通則</div>
        <p class="mt-1 text-slate-600 dark:text-stone-400">
          金屬失去電子成陽離子，非金屬得到電子成陰離子。因此<strong>金屬 + 非金屬（或含多原子離子如 NH₄⁺）</strong>通常為離子化合物；<strong>全由非金屬組成</strong>通常為分子化合物。
        </p>
      </div>
    </div>

    <!-- Crisscross Ionic Formula Builder -->
    <div class="mt-5 rounded-xl border border-stone-200 bg-stone-50/40 p-4 dark:border-stone-800 dark:bg-stone-800/30">
      <div class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-stone-400">
        互動實驗 · 離子電荷平衡與交叉配對產生器
      </div>

      <div class="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div class="min-w-0 space-y-3 lg:col-span-7">
          <div>
            <div class="mb-1.5 text-xs font-semibold text-slate-700 dark:text-stone-300">1. 選擇陽離子（Cation, +）</div>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                v-for="cat in COMMON_CATIONS"
                :key="cat.id"
                size="xs"
                :variant="selectedCationId === cat.id ? 'solid' : 'soft'"
                :color="selectedCationId === cat.id ? 'primary' : 'neutral'"
                @click="selectCation(cat.id)"
              >
                {{ cat.symbol }}
              </UButton>
            </div>
          </div>

          <div>
            <div class="mb-1.5 text-xs font-semibold text-slate-700 dark:text-stone-300">2. 選擇陰離子（Anion, −）</div>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                v-for="an in COMMON_ANIONS"
                :key="an.id"
                size="xs"
                :variant="selectedAnionId === an.id ? 'solid' : 'soft'"
                :color="selectedAnionId === an.id ? 'secondary' : 'neutral'"
                @click="selectAnion(an.id)"
              >
                {{ an.symbol }}
              </UButton>
            </div>
          </div>
        </div>

        <!-- Formula Result Card -->
        <div class="min-w-0 lg:col-span-5">
          <div class="rounded-xl border border-emerald-200 bg-white p-4 shadow-sm dark:border-emerald-800/70 dark:bg-stone-900">
            <div class="text-xs font-semibold text-slate-500 dark:text-stone-400">電中性離子化合物化學式</div>
            <div class="mt-2 font-mono text-3xl font-extrabold text-emerald-700 dark:text-emerald-300">
              {{ ionicResult.formula }}
            </div>
            <div class="mt-1 text-sm font-bold text-slate-800 dark:text-stone-200">
              {{ ionicResult.zhName }}
              <span class="ml-1 font-normal text-xs text-slate-500 dark:text-stone-400">({{ ionicResult.englishName }})</span>
            </div>

            <div class="mt-3 space-y-1 border-t border-stone-100 pt-2.5 text-xs text-slate-600 dark:border-stone-800 dark:text-stone-400">
              <div>
                • 陽離子：<span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ ionicResult.cationCount }} × {{ selectedCation.symbol }}</span>（總正電荷 +{{ ionicResult.totalPositiveCharge }}）
              </div>
              <div>
                • 陰離子：<span class="font-mono font-bold text-amber-700 dark:text-amber-300">{{ ionicResult.anionCount }} × {{ selectedAnion.symbol }}</span>（總負電荷 {{ ionicResult.totalNegativeCharge }}）
              </div>
              <div v-if="ionicResult.needsCationParens || ionicResult.needsAnionParens" class="text-teal-700 dark:text-teal-300">
                • 因為多原子離子數量超過 1 個，必須加上括號！
              </div>
              <div v-if="ionicResult.wasReduced" class="text-amber-700 dark:text-amber-300">
                • 電荷公因數已約分至最簡整數比。
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick Classification Practice -->
    <div class="mt-5">
      <div class="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-stone-400">
        隨堂小練：判斷以下屬於離子還是分子化合物
      </div>
      <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="item in classifierItems"
          :key="item.formula"
          class="rounded-xl border border-stone-200 bg-stone-50/50 p-3 dark:border-stone-800 dark:bg-stone-800/30"
        >
          <div class="flex items-center justify-between gap-2">
            <span class="font-mono text-base font-extrabold text-slate-900 dark:text-stone-100">{{ item.formula }}</span>
            <div class="flex gap-1.5">
              <UButton
                size="xs"
                :variant="classifierAnswers[item.formula] === 'ionic' ? 'solid' : 'soft'"
                :color="classifierAnswers[item.formula] === 'ionic' ? (item.type === 'ionic' ? 'success' : 'error') : 'neutral'"
                @click="answerClassifier(item.formula, 'ionic')"
              >
                離子
              </UButton>
              <UButton
                size="xs"
                :variant="classifierAnswers[item.formula] === 'molecular' ? 'solid' : 'soft'"
                :color="classifierAnswers[item.formula] === 'molecular' ? (item.type === 'molecular' ? 'success' : 'error') : 'neutral'"
                @click="answerClassifier(item.formula, 'molecular')"
              >
                分子
              </UButton>
            </div>
          </div>
          <p v-if="classifierAnswers[item.formula]" class="mt-2 text-[11px] leading-relaxed text-slate-600 dark:text-stone-400">
            {{ item.reason }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
