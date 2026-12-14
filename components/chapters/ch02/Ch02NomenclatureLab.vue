<script setup lang="ts">
import { GREEK_PREFIXES, nameBinaryMolecular } from '~/utils/ch02Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('ionic')
const tabItems = [
  { label: '離子與含氧酸根階梯', value: 'ionic' },
  { label: '酸類命名轉換', value: 'acid' },
  { label: '二元分子希臘字首', value: 'molecular' }
]

// Tab 1: Oxyanion Oxygen Ladder
const oxyIndex = ref(1) // 0: per-ate, 1: -ate, 2: -ite, 3: hypo-ite, 4: -ide
const oxySteps = [
  {
    formula: 'ClO₄⁻',
    nameEn: 'perchlorate ion',
    nameZh: '過氯酸根離子',
    rule: '比 -ate 多 1 個氧原子 → 加上字首 per-，字尾維持 -ate'
  },
  {
    formula: 'ClO₃⁻',
    nameEn: 'chlorate ion',
    nameZh: '氯酸根離子',
    rule: '常見基準含氧陰離子（字尾 -ate）'
  },
  {
    formula: 'ClO₂⁻',
    nameEn: 'chlorite ion',
    nameZh: '亞氯酸根離子',
    rule: '比 -ate 少 1 個氧原子 → 字尾改為 -ite'
  },
  {
    formula: 'ClO⁻',
    nameEn: 'hypochlorite ion',
    nameZh: '次氯酸根離子',
    rule: '比 -ite 再少 1 個氧原子 → 加上字首 hypo-，字尾維持 -ite'
  },
  {
    formula: 'Cl⁻',
    nameEn: 'chloride ion',
    nameZh: '氯離子（無氧單原子）',
    rule: '不含氧的單原子陰離子 → 字尾改為 -ide'
  }
]

const currentOxy = computed(() => oxySteps[oxyIndex.value] ?? oxySteps[1]!)

// Tab 2: Acid Naming
const acidMode = ref<'ide' | 'ate' | 'ite'>('ate')
const acidRules = {
  ide: {
    label: '無氧陰離子 (-ide)',
    anionFormula: 'Cl⁻ / S²⁻ / CN⁻',
    anionName: 'chloride / sulfide / cyanide',
    acidFormula: 'HCl / H₂S / HCN (水溶液)',
    acidName: 'hydrochloric acid / hydrosulfuric acid / hydrocyanic acid',
    pattern: 'hydro- ＋ 字根 ＋ -ic acid'
  },
  ate: {
    label: '含氧陰離子 (-ate)',
    anionFormula: 'ClO₃⁻ / NO₃⁻ / SO₄²⁻',
    anionName: 'chlorate / nitrate / sulfate',
    acidFormula: 'HClO₃ / HNO₃ / H₂SO₄',
    acidName: 'chloric acid / nitric acid / sulfuric acid',
    pattern: '將 -ate 改為 -ic acid（保留 per- 字首）'
  },
  ite: {
    label: '含氧陰離子 (-ite)',
    anionFormula: 'ClO₂⁻ / NO₂⁻ / SO₃²⁻',
    anionName: 'chlorite / nitrite / sulfite',
    acidFormula: 'HClO₂ / HNO₂ / H₂SO₃',
    acidName: 'chlorous acid / nitrous acid / sulfurous acid',
    pattern: '將 -ite 改為 -ous acid（保留 hypo- 字首）'
  }
} as const

// Tab 3: Binary Molecular Naming
const firstElements = [
  { symbol: 'C', label: 'C (碳)' },
  { symbol: 'N', label: 'N (氮)' },
  { symbol: 'P', label: 'P (磷)' },
  { symbol: 'S', label: 'S (硫)' },
  { symbol: 'Cl', label: 'Cl (氯)' }
]
const secondElements = [
  { symbol: 'O', label: 'O (氧)' },
  { symbol: 'F', label: 'F (氟)' },
  { symbol: 'Cl', label: 'Cl (氯)' },
  { symbol: 'S', label: 'S (硫)' }
]

const el1 = ref('N')
const count1 = ref(2)
const el2 = ref('O')
const count2 = ref(4)

const molecularNameResult = computed(() => nameBinaryMolecular(el1.value, count1.value, el2.value, count2.value))

function resetLab() {
  oxyIndex.value = 1
  acidMode.value = 'ate'
  el1.value = 'N'
  count1.value = 2
  el2.value = 'O'
  count2.value = 4
}
</script>

<template>
  <section
    id="sec-nomenclature"
    class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900"
  >
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          化學語言 · 系統命名規則
        </div>
        <h2 class="mt-0.5 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
          無機化合物命名工坊（Naming Inorganic Compounds）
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

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-teal-950/35 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
        背景故事 · 超過五千萬種物質怎麼可能靠死背？
      </div>
      少數歷史悠久的物質擁有俗名（例如水 H₂O、氨 NH₃），但全球已知化合物超過五千萬種，必須仰賴系統化的「化學命名法（Chemical Nomenclature）」。
      只要學會離子化合物、酸類與二元分子化合物的三套文法，看到化學式就能寫出正確名稱，看到名稱也能立即還原出化學式！
    </div>

    <UTabs
      v-model="activeTab"
      :items="tabItems"
      class="mt-5"
      @update:model-value="emit('complete')"
    />

    <!-- Tab 1: Ionic & Oxyanions -->
    <div v-if="activeTab === 'ionic'" class="mt-4 space-y-4">
      <div class="rounded-xl border border-stone-200 bg-stone-50/50 p-4 dark:border-stone-800 dark:bg-stone-800/30">
        <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-stone-400">
            含氧陰離子（Oxyanions）氧原子數階梯
          </div>
          <div class="flex flex-wrap gap-1.5">
            <UButton
              v-for="(step, idx) in oxySteps"
              :key="step.formula"
              size="xs"
              :variant="oxyIndex === idx ? 'solid' : 'soft'"
              :color="oxyIndex === idx ? 'primary' : 'neutral'"
              @click="oxyIndex = idx; emit('complete')"
            >
              {{ step.formula }}
            </UButton>
          </div>
        </div>

        <div class="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div class="rounded-xl border border-stone-200 bg-white p-4 dark:border-stone-700 dark:bg-stone-900">
            <div class="font-mono text-3xl font-extrabold text-teal-700 dark:text-teal-300">{{ currentOxy.formula }}</div>
            <div class="mt-1 text-base font-bold text-slate-900 dark:text-stone-100">{{ currentOxy.nameZh }}</div>
            <div class="text-xs font-mono text-slate-500 dark:text-stone-400">{{ currentOxy.nameEn }}</div>
          </div>
          <div class="rounded-xl border border-amber-200 bg-amber-50/60 p-4 dark:border-amber-800/70 dark:bg-amber-950/30">
            <div class="text-xs font-bold text-amber-800 dark:text-amber-300">命名規則解析</div>
            <p class="mt-1 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-stone-300">
              {{ currentOxy.rule }}
            </p>
            <p class="mt-2 text-[11px] text-slate-600 dark:text-stone-400">
              提示：加入 H⁺ 時會在名稱前加上 <span class="font-mono font-semibold">hydrogen</span>（或舊稱 <span class="font-mono">bi-</span>），例如 HCO₃⁻ 為 hydrogen carbonate（bicarbonate）。
            </p>
          </div>
        </div>
      </div>

      <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-4 text-xs dark:border-stone-800 dark:bg-stone-800/30">
        <div class="font-bold text-slate-800 dark:text-stone-200">過渡金屬的羅馬數字規則（Stock System）</div>
        <p class="mt-1 leading-relaxed text-slate-600 dark:text-stone-400">
          主族金屬（第 1、2 族與 Al³⁺）及少數固定價數的過渡金屬（Ag⁺、Zn²⁺）只形成單一陽離子，命名時不需加羅馬數字；
          但鐵（Fe²⁺ / Fe³⁺）、銅（Cu⁺ / Cu²⁺）等可變價金屬必須用括號標明電荷，例如
          <span class="font-mono font-semibold text-slate-900 dark:text-stone-100">FeCl₃ = iron(III) chloride</span>、
          <span class="font-mono font-semibold text-slate-900 dark:text-stone-100">Cu₂O = copper(I) oxide</span>。
        </p>
      </div>
    </div>

    <!-- Tab 2: Acids -->
    <div v-else-if="activeTab === 'acid'" class="mt-4 space-y-4">
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="(val, key) in acidRules"
          :key="key"
          size="xs"
          :variant="acidMode === key ? 'solid' : 'soft'"
          :color="acidMode === key ? 'primary' : 'neutral'"
          @click="acidMode = key; emit('complete')"
        >
          {{ val.label }}
        </UButton>
      </div>

      <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div class="rounded-xl border border-stone-200 bg-stone-50/60 p-4 dark:border-stone-800 dark:bg-stone-800/40">
          <div class="text-xs font-semibold text-slate-500 dark:text-stone-400">1. 來源陰離子</div>
          <div class="mt-1 font-mono text-base font-bold text-slate-900 dark:text-stone-100">{{ acidRules[acidMode].anionFormula }}</div>
          <div class="mt-1 text-xs text-slate-600 dark:text-stone-400">{{ acidRules[acidMode].anionName }}</div>
        </div>
        <div class="rounded-xl border border-amber-200 bg-amber-50/60 p-4 dark:border-amber-800/70 dark:bg-amber-950/30">
          <div class="text-xs font-semibold text-amber-800 dark:text-amber-300">2. 字尾轉換公式</div>
          <div class="mt-1 text-sm font-bold text-slate-900 dark:text-stone-100">{{ acidRules[acidMode].pattern }}</div>
        </div>
        <div class="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-800/70 dark:bg-emerald-950/30">
          <div class="text-xs font-semibold text-emerald-800 dark:text-emerald-300">3. 對應酸類名稱</div>
          <div class="mt-1 font-mono text-base font-bold text-emerald-800 dark:text-emerald-300">{{ acidRules[acidMode].acidFormula }}</div>
          <div class="mt-1 text-xs text-emerald-900/80 dark:text-emerald-200/80">{{ acidRules[acidMode].acidName }}</div>
        </div>
      </div>
    </div>

    <!-- Tab 3: Binary Molecular Compounds -->
    <div v-else class="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
      <div class="min-w-0 space-y-3 lg:col-span-7">
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div class="rounded-xl border border-stone-200 bg-stone-50/50 p-3 dark:border-stone-800 dark:bg-stone-800/30">
            <div class="mb-1.5 text-xs font-bold text-slate-700 dark:text-stone-300">第一元素（較靠左／下方）</div>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                v-for="item in firstElements"
                :key="item.symbol"
                size="xs"
                :variant="el1 === item.symbol ? 'solid' : 'soft'"
                :color="el1 === item.symbol ? 'primary' : 'neutral'"
                @click="el1 = item.symbol; emit('complete')"
              >
                {{ item.label }}
              </UButton>
            </div>
            <div class="mt-3 flex items-center justify-between text-xs">
              <span>原子數：</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ count1 }} ({{ GREEK_PREFIXES[count1] }})</span>
            </div>
            <input v-model.number="count1" type="range" min="1" max="4" step="1" class="chem-slider mt-1" @input="emit('complete')">
          </div>

          <div class="rounded-xl border border-stone-200 bg-stone-50/50 p-3 dark:border-stone-800 dark:bg-stone-800/30">
            <div class="mb-1.5 text-xs font-bold text-slate-700 dark:text-stone-300">第二元素（字尾改 -ide）</div>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                v-for="item in secondElements"
                :key="item.symbol"
                size="xs"
                :variant="el2 === item.symbol ? 'solid' : 'soft'"
                :color="el2 === item.symbol ? 'secondary' : 'neutral'"
                @click="el2 = item.symbol; emit('complete')"
              >
                {{ item.label }}
              </UButton>
            </div>
            <div class="mt-3 flex items-center justify-between text-xs">
              <span>原子數：</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-300">{{ count2 }} ({{ GREEK_PREFIXES[count2] }})</span>
            </div>
            <input v-model.number="count2" type="range" min="1" max="10" step="1" class="chem-slider-amber mt-1" @input="emit('complete')">
          </div>
        </div>
      </div>

      <div class="min-w-0 lg:col-span-5">
        <div class="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-800/70 dark:bg-emerald-950/30">
          <div class="text-xs font-semibold text-emerald-800 dark:text-emerald-300">二元分子化合物命名結果</div>
          <div class="mt-2 font-mono text-3xl font-extrabold text-slate-900 dark:text-stone-100">
            {{ molecularNameResult.formula }}
          </div>
          <div class="mt-1 font-mono text-lg font-bold text-emerald-700 dark:text-emerald-300">
            {{ molecularNameResult.englishName }}
          </div>
          <ul class="mt-3 space-y-1 text-xs text-slate-600 dark:text-stone-400">
            <li>• 第一個元素數量為 1 時，一律省略 <span class="font-mono">mono-</span>（如 CO 為 carbon monoxide）。</li>
            <li>• 字首結尾的 <span class="font-mono">a</span> 或 <span class="font-mono">o</span> 遇到 <span class="font-mono">oxide</span> 時通常省略（如 tetroxide）。</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
