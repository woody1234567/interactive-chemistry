<script setup lang="ts">
import { computed, ref } from 'vue'
import { predictIonicFormula } from '~/utils/ch03Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('combination')

const tabs = [
  { label: '化合反應 (A + B → C)', value: 'combination' },
  { label: '分解反應 (C → A + B)', value: 'decomposition' },
  { label: '燃燒反應 (燃料 + O₂)', value: 'combustion' }
]

const metalOptions = [
  { symbol: 'Li', nameZh: '鋰', charge: 1 },
  { symbol: 'Na', nameZh: '鈉', charge: 1 },
  { symbol: 'Mg', nameZh: '鎂', charge: 2 },
  { symbol: 'Al', nameZh: '鋁', charge: 3 }
]

const nonmetalOptions = [
  { symbol: 'F', diatomic: 'F₂', nameZh: '氟', chargeAbs: 1 },
  { symbol: 'Cl', diatomic: 'Cl₂', nameZh: '氯', chargeAbs: 1 },
  { symbol: 'O', diatomic: 'O₂', nameZh: '氧', chargeAbs: 2 },
  { symbol: 'S', diatomic: 'S', nameZh: '硫', chargeAbs: 2 }
]

const selectedMetal = ref('Mg')
const selectedNonmetal = ref('O')

const currentMetal = computed(() => metalOptions.find((m) => m.symbol === selectedMetal.value) ?? metalOptions[2]!)
const currentNonmetal = computed(
  () => nonmetalOptions.find((n) => n.symbol === selectedNonmetal.value) ?? nonmetalOptions[2]!
)

const predictedIonicProduct = computed(() =>
  predictIonicFormula(
    currentMetal.value.symbol,
    currentMetal.value.charge,
    currentNonmetal.value.symbol,
    currentNonmetal.value.chargeAbs
  )
)

const classificationQuiz = [
  {
    id: 'q1',
    equation: '2 NaN₃(s) → 2 Na(s) + 3 N₂(g)',
    context: '汽車安全氣囊撞擊瞬間膨脹',
    answer: 'decomposition',
    explain: '單一化合物（疊氮化鈉）分解成兩種物質（鈉與氮氣），屬於分解反應。'
  },
  {
    id: 'q2',
    equation: 'C₃H₈(g) + 5 O₂(g) → 3 CO₂(g) + 4 H₂O(g)',
    context: '露營瓦斯爐丙烷燃燒產生藍色火焰',
    answer: 'combustion',
    explain: '碳氫化合物與氧氣快速反應產生火焰、CO₂ 與 H₂O，是典型的燃燒反應。'
  },
  {
    id: 'q3',
    equation: 'N₂(g) + 3 H₂(g) → 2 NH₃(g)',
    context: '工業合成製造肥料的關鍵原料氨氣',
    answer: 'combination',
    explain: '兩種元素氣體結合形成單一產物 NH₃，屬於化合反應（A + B → C）。'
  }
]

const quizAnswers = ref<Record<string, string>>({})

function answerQuiz(qId: string, choice: string) {
  quizAnswers.value = { ...quizAnswers.value, [qId]: choice }
  emit('complete')
}

function resetDefaults() {
  activeTab.value = 'combination'
  selectedMetal.value = 'Mg'
  selectedNonmetal.value = 'O'
  quizAnswers.value = {}
}
</script>

<template>
  <section
    id="sec-patterns"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 2 · 簡單化學反應規律
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          三大基本反應模式與產物預測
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
        背景故事 · 煙火、安全氣囊與露營火爐的共通密碼
      </div>
      煙火裡鎂帶燃燒發出耀眼白光、汽車安全氣囊在撞擊瞬間爆出大量氮氣、石灰岩高溫燒製水泥用的生石灰，以及露營瓦斯爐的藍色火焰——世界上有數以百萬計的化學反應，但許多日常關鍵反應都可以歸納為<strong>化合</strong>、<strong>分解</strong>與<strong>燃燒</strong>三大基本模式。
    </div>

    <UTabs v-model="activeTab" :items="tabs" class="w-full" @update:model-value="emit('complete')">
      <template #content="{ item }">
        <div v-if="item.value === 'combination'" class="pt-4 space-y-4">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            <div class="lg:col-span-7 min-w-0 space-y-3">
              <p class="text-xs sm:text-sm text-slate-700 dark:text-stone-300 leading-relaxed">
                <strong>化合反應（Combination Reaction）</strong>是指兩種或多種反應物結合成<strong>單一產物</strong>（A + B → C）。當<strong>金屬</strong>與<strong>非金屬</strong>化合時，金屬失去電子形成陽離子，非金屬獲得電子形成陰離子，生成電中性的離子固體。
              </p>

              <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
                <div class="text-xs font-bold text-slate-700 dark:text-stone-300">金屬 + 非金屬 產物化學式預測器</div>
                <div class="space-y-2">
                  <div class="text-xs text-slate-600 dark:text-stone-400">選擇金屬（陽離子）：</div>
                  <div class="flex flex-wrap gap-2">
                    <UButton
                      v-for="m in metalOptions"
                      :key="m.symbol"
                      size="xs"
                      :color="selectedMetal === m.symbol ? 'primary' : 'neutral'"
                      :variant="selectedMetal === m.symbol ? 'solid' : 'outline'"
                      @click="selectedMetal = m.symbol; emit('complete')"
                    >
                      {{ m.symbol }} ({{ m.nameZh }}, {{ m.charge }}+)
                    </UButton>
                  </div>
                </div>

                <div class="space-y-2">
                  <div class="text-xs text-slate-600 dark:text-stone-400">選擇非金屬（陰離子）：</div>
                  <div class="flex flex-wrap gap-2">
                    <UButton
                      v-for="n in nonmetalOptions"
                      :key="n.symbol"
                      size="xs"
                      :color="selectedNonmetal === n.symbol ? 'secondary' : 'neutral'"
                      :variant="selectedNonmetal === n.symbol ? 'solid' : 'outline'"
                      @click="selectedNonmetal = n.symbol; emit('complete')"
                    >
                      {{ n.diatomic }} ({{ n.nameZh }}, {{ n.chargeAbs }}-)
                    </UButton>
                  </div>
                </div>
              </div>
            </div>

            <div class="lg:col-span-5 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4 space-y-3">
              <div class="text-xs font-semibold text-slate-500 dark:text-stone-400">電荷平衡與預測結果</div>
              <div class="flex items-center justify-center gap-3 py-3 rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700">
                <UBadge color="primary" variant="soft" size="md">
                  {{ currentMetal.symbol }}<sup>{{ currentMetal.charge > 1 ? currentMetal.charge : '' }}+</sup>
                </UBadge>
                <span class="text-slate-400">+</span>
                <UBadge color="secondary" variant="soft" size="md">
                  {{ currentNonmetal.symbol }}<sup>{{ currentNonmetal.chargeAbs > 1 ? currentNonmetal.chargeAbs : '' }}-</sup>
                </UBadge>
                <span class="text-slate-400">→</span>
                <span class="text-xl font-bold text-emerald-700 dark:text-emerald-400">
                  {{ predictedIonicProduct }}(s)
                </span>
              </div>
              <div class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
                正負離子總電荷必須抵銷為零：{{ currentMetal.nameZh }}離子帶 +{{ currentMetal.charge }} 電荷，{{ currentNonmetal.nameZh }}離子帶 -{{ currentNonmetal.chargeAbs }} 電荷，因此離子固體的最簡化學式為 <strong>{{ predictedIonicProduct }}</strong>。
              </div>
            </div>
          </div>
        </div>

        <div v-else-if="item.value === 'decomposition'" class="pt-4 space-y-3">
          <p class="text-xs sm:text-sm text-slate-700 dark:text-stone-300 leading-relaxed">
            <strong>分解反應（Decomposition Reaction）</strong>是化合反應的逆過程：<strong>單一反應物</strong>受熱（Δ）或受撞擊後分裂成兩種或更多產物（C → A + B）。
          </p>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-3.5 space-y-1.5">
              <div class="text-xs font-bold text-amber-700 dark:text-amber-300">金屬碳酸鹽熱分解</div>
              <div class="font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-stone-100">
                CaCO₃(s) → CaO(s) + CO₂(g)
              </div>
              <p class="text-xs text-slate-600 dark:text-stone-400">
                石灰石與貝殼高溫鍛燒製成生石灰（CaO），廣泛用於水泥、玻璃與煉鋼。
              </p>
            </div>
            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-3.5 space-y-1.5">
              <div class="text-xs font-bold text-rose-700 dark:text-rose-300">汽車安全氣囊</div>
              <div class="font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-stone-100">
                2 NaN₃(s) → 2 Na(s) + 3 N₂(g)
              </div>
              <p class="text-xs text-slate-600 dark:text-stone-400">
                約 100 g 疊氮化鈉在撞擊瞬間迅速分解，產生約 50 L 氮氣撐開氣囊。
              </p>
            </div>
            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-3.5 space-y-1.5">
              <div class="text-xs font-bold text-teal-700 dark:text-teal-300">氯酸鉀加熱製氧</div>
              <div class="font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-stone-100">
                2 KClO₃(s) → 2 KCl(s) + 3 O₂(g)
              </div>
              <p class="text-xs text-slate-600 dark:text-stone-400">
                實驗室常藉加熱氯酸鹽來製備純氧氣體。
              </p>
            </div>
          </div>
        </div>

        <div v-else class="pt-4 space-y-3">
          <p class="text-xs sm:text-sm text-slate-700 dark:text-stone-300 leading-relaxed">
            <strong>燃燒反應（Combustion Reaction）</strong>是伴隨火焰與放熱的快速反應，通常與空氣中的氧氣（O₂）反應。當<strong>碳氫化合物（Hydrocarbons）</strong>或其<strong>含氧衍生物</strong>（如酒精、糖類）完全燃燒時，產物一律為<strong>二氧化碳（CO₂）與水（H₂O）</strong>。
          </p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-3.5 space-y-1.5">
              <div class="text-xs font-bold text-amber-700 dark:text-amber-300">丙烷（瓦斯燃料）燃燒</div>
              <div class="font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-stone-100">
                C₃H₈(g) + 5 O₂(g) → 3 CO₂(g) + 4 H₂O(g)
              </div>
              <p class="text-xs text-slate-600 dark:text-stone-400">
                放熱產生高溫藍色火焰，水以水蒸氣形式逸散。
              </p>
            </div>
            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-3.5 space-y-1.5">
              <div class="text-xs font-bold text-emerald-700 dark:text-emerald-300">甲醇（含氧燃料）燃燒</div>
              <div class="font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-stone-100">
                2 CH₃OH(l) + 3 O₂(g) → 2 CO₂(g) + 4 H₂O(g)
              </div>
              <p class="text-xs text-slate-600 dark:text-stone-400">
                若平衡 O₂ 時出現分數係數 3/2，將整條方程式乘以 2 即可化為最小整數比。
              </p>
            </div>
          </div>
        </div>
      </template>
    </UTabs>

    <!-- Mini Classification Challenge -->
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
      <div class="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-stone-300">
        即時辨識挑戰 · 判斷反應類型
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div
          v-for="q in classificationQuiz"
          :key="q.id"
          class="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-3 space-y-2.5 flex flex-col justify-between"
        >
          <div>
            <div class="text-[11px] text-slate-500 dark:text-stone-400">{{ q.context }}</div>
            <div class="font-mono text-xs font-bold text-slate-900 dark:text-stone-100 mt-1">
              {{ q.equation }}
            </div>
          </div>
          <div class="flex flex-wrap gap-1.5">
            <UButton
              v-for="opt in [
                { key: 'combination', label: '化合' },
                { key: 'decomposition', label: '分解' },
                { key: 'combustion', label: '燃燒' }
              ]"
              :key="opt.key"
              size="xs"
              :color="
                quizAnswers[q.id] === opt.key
                  ? opt.key === q.answer
                    ? 'success'
                    : 'error'
                  : 'neutral'
              "
              :variant="quizAnswers[q.id] === opt.key ? 'solid' : 'outline'"
              @click="answerQuiz(q.id, opt.key)"
            >
              {{ opt.label }}
            </UButton>
          </div>
          <div
            v-if="quizAnswers[q.id]"
            class="text-[11px] leading-relaxed"
            :class="
              quizAnswers[q.id] === q.answer
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-rose-700 dark:text-rose-400'
            "
          >
            {{ quizAnswers[q.id] === q.answer ? '答對了！' : '再想想看：' }}{{ q.explain }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
