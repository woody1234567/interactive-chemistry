<script setup lang="ts">
import { calcMultipleProportionRatio } from '~/utils/ch02Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activePostulate = ref(0)

const postulates = [
  {
    title: '1. 原子組成元素',
    subtitle: 'Atoms compose elements',
    desc: '每一種元素都由極微小、在化學反應中不可分割的粒子——原子（Atom）所組成。'
  },
  {
    title: '2. 同種元素原子相同',
    subtitle: 'Identical within an element',
    desc: '同一種元素的原子具有相同的化學性質；不同元素的原子則在質量與性質上各不相同。'
  },
  {
    title: '3. 原子不會憑空生滅或轉變',
    subtitle: 'Conservation of atoms',
    desc: '在化學反應中，原子只是重新排列組合；一種元素的原子不會變成另一種元素，也不會憑空產生或消失（解釋「質量守恆定律」）。'
  },
  {
    title: '4. 化合物具固定原子比例',
    subtitle: 'Constant composition',
    desc: '不同元素的原子以固定且簡單的整數比結合形成化合物；同一純化合物永遠具有相同的原子種類與比例（解釋「定比定律」）。'
  }
]

interface LawPairPreset {
  id: string
  label: string
  elementA: string
  elementB: string
  compound1Name: string
  compound1Formula: string
  massA1: number
  massB1: number
  compound2Name: string
  compound2Formula: string
  massA2: number
  massB2: number
  ratioHint: string
}

const pairPresets: LawPairPreset[] = [
  {
    id: 'water',
    label: '水 vs. 過氧化氫',
    elementA: '氫 (H)',
    elementB: '氧 (O)',
    compound1Name: '水',
    compound1Formula: 'H₂O',
    massA1: 1.0,
    massB1: 8.0,
    compound2Name: '過氧化氫（雙氧水）',
    compound2Formula: 'H₂O₂',
    massA2: 1.0,
    massB2: 16.0,
    ratioHint: '每 1.0 g 氫所結合的氧質量比為 8.0 : 16.0 = 1 : 2，代表過氧化氫每個氫原子對應的氧原子數是水的 2 倍。'
  },
  {
    id: 'carbon-oxide',
    label: '一氧化碳 vs. 二氧化碳',
    elementA: '碳 (C)',
    elementB: '氧 (O)',
    compound1Name: '一氧化碳',
    compound1Formula: 'CO',
    massA1: 12.0,
    massB1: 16.0,
    compound2Name: '二氧化碳',
    compound2Formula: 'CO₂',
    massA2: 12.0,
    massB2: 32.0,
    ratioHint: '固定 12.0 g 碳時，氧的結合質量為 16.0 g 與 32.0 g，恰好呈現 1 : 2 的小整數比。'
  },
  {
    id: 'sodium-oxide',
    label: '氧化鈉 vs. 過氧化鈉',
    elementA: '鈉 (Na)',
    elementB: '氧 (O)',
    compound1Name: '氧化鈉',
    compound1Formula: 'Na₂O',
    massA1: 23.0,
    massB1: 8.0,
    compound2Name: '過氧化鈉',
    compound2Formula: 'Na₂O₂',
    massA2: 23.0,
    massB2: 16.0,
    ratioHint: '固定 23.0 g 鈉時，氧化鈉與過氧化鈉消耗的氧質量比為 8.0 : 16.0 = 1 : 2。'
  }
]

const selectedPairId = ref<string>('water')
const baseMassA = ref(1.0)

const currentPair = computed(() => pairPresets.find((p) => p.id === selectedPairId.value) ?? pairPresets[0]!)

const scaledMassB1 = computed(() => (currentPair.value.massB1 / currentPair.value.massA1) * baseMassA.value)
const scaledMassB2 = computed(() => (currentPair.value.massB2 / currentPair.value.massA2) * baseMassA.value)

const proportionResult = computed(() =>
  calcMultipleProportionRatio(
    baseMassA.value,
    scaledMassB1.value,
    baseMassA.value,
    scaledMassB2.value
  )
)

function selectPostulate(idx: number) {
  activePostulate.value = idx
  emit('complete')
}

function selectPair(id: string) {
  selectedPairId.value = id
  emit('complete')
}

function resetLab() {
  activePostulate.value = 0
  selectedPairId.value = 'water'
  baseMassA.value = 1.0
}
</script>

<template>
  <section
    id="sec-atomic-theory"
    class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900"
  >
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          核心理論 · 原子說與質量定律
        </div>
        <h2 class="mt-0.5 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
          道耳頓原子說與倍比定律（Atomic Theory & Multiple Proportions）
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
        背景故事 · 僅靠一百種積木拼出萬千世界
      </div>
      為什麼鑽石透明又極度堅硬，食鹽卻一敲就碎還能溶於水？為什麼鋁片能導電，但鋁生鏽形成的氧化鋁卻完全絕緣？
      儘管自然界的材料千變萬化，所有物質其實都只由大約一百種基本「原子（Atom）」組成——就像 26 個英文字母能拼出無數單字一樣。
      十九世紀初，道耳頓（John Dalton）透過精確的質量測量，整理出四條原子假說，成功解釋了為何化學反應前後質量永遠不變，並大膽預言了「倍比定律」。
    </div>

    <!-- Dalton's 4 Postulates -->
    <div class="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
      <div class="min-w-0 space-y-2 lg:col-span-6">
        <div class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-stone-400">
          點擊探索道耳頓四大假說
        </div>
        <button
          v-for="(item, idx) in postulates"
          :key="item.title"
          type="button"
          class="w-full cursor-pointer rounded-xl border p-3 text-left transition-all"
          :class="
            activePostulate === idx
              ? 'border-teal-500 bg-teal-50/70 shadow-sm dark:border-teal-600 dark:bg-teal-950/40'
              : 'border-stone-200 bg-stone-50/50 hover:border-teal-300 dark:border-stone-800 dark:bg-stone-800/40 dark:hover:border-teal-700'
          "
          @click="selectPostulate(idx)"
        >
          <div class="flex items-center justify-between gap-2">
            <span class="text-sm font-bold text-slate-900 dark:text-stone-100">{{ item.title }}</span>
            <span class="text-[11px] font-medium text-teal-700 dark:text-teal-300">{{ item.subtitle }}</span>
          </div>
          <p class="mt-1 text-xs leading-relaxed text-slate-600 dark:text-stone-400">
            {{ item.desc }}
          </p>
        </button>
      </div>

      <!-- Visual SVG of Atomic Rearrangement -->
      <div class="min-w-0 rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 lg:col-span-6 dark:border-stone-800 dark:bg-stone-800/40">
        <div class="mb-2 flex items-center justify-between">
          <span class="text-xs font-bold text-slate-700 dark:text-stone-300">微觀反應示意：原子重排與守恆</span>
          <UBadge color="primary" variant="subtle" size="xs">
            質量守恆 · 定比
          </UBadge>
        </div>
        <svg viewBox="0 0 380 210" class="h-auto w-full max-w-full select-none">
          <!-- Reactants box -->
          <rect x="12" y="16" width="144" height="140" rx="12" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid-slate)" stroke-width="1.5" />
          <text x="84" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">反應前：獨立元素原子</text>
          <!-- 2 Blue N atoms -->
          <circle cx="52" cy="76" r="14" fill="#0284c7" />
          <text x="52" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">N</text>
          <circle cx="52" cy="118" r="14" fill="#0284c7" />
          <text x="52" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">N</text>
          <!-- 2 Red O atoms -->
          <circle cx="114" cy="76" r="14" fill="#e11d48" />
          <text x="114" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">O</text>
          <circle cx="114" cy="118" r="14" fill="#e11d48" />
          <text x="114" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">O</text>

          <!-- Arrow -->
          <line x1="166" y1="86" x2="210" y2="86" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
          <polygon points="210,80 222,86 210,92" fill="var(--chem-svg-axis)" />
          <text x="192" y="72" text-anchor="middle" font-size="10" font-weight="600" fill="var(--chem-svg-muted)">化學反應</text>

          <!-- Products box -->
          <rect x="228" y="16" width="140" height="140" rx="12" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid-slate)" stroke-width="1.5" />
          <text x="298" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">反應後：形成化合物 NO</text>
          <!-- Pair 1 -->
          <circle cx="282" cy="76" r="14" fill="#0284c7" />
          <text x="282" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">N</text>
          <circle cx="310" cy="76" r="14" fill="#e11d48" />
          <text x="310" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">O</text>
          <!-- Pair 2 -->
          <circle cx="282" cy="118" r="14" fill="#0284c7" />
          <text x="282" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">N</text>
          <circle cx="310" cy="118" r="14" fill="#e11d48" />
          <text x="310" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">O</text>

          <!-- Summary bar -->
          <rect x="12" y="168" width="356" height="32" rx="8" fill="var(--chem-svg-area-teal)" />
          <text x="190" y="188" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">
            反應前後皆為 2 顆 N + 2 顆 O → 原子總數與總質量完全守恆
          </text>
        </svg>
      </div>
    </div>

    <!-- Law of Multiple Proportions Interactive Lab -->
    <div class="mt-6 rounded-xl border border-stone-200 bg-stone-50/50 p-4 dark:border-stone-800 dark:bg-stone-800/30">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 class="text-sm font-bold text-slate-900 sm:text-base dark:text-stone-100">
            互動實驗 · 倍比定律計算器（Law of Multiple Proportions）
          </h3>
          <p class="mt-0.5 text-xs text-slate-600 dark:text-stone-400">
            當兩種元素 A 與 B 能形成超過一種化合物時，與固定質量 A 結合的 B 質量必成簡單整數比。
          </p>
        </div>
        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="preset in pairPresets"
            :key="preset.id"
            size="xs"
            :variant="selectedPairId === preset.id ? 'solid' : 'soft'"
            :color="selectedPairId === preset.id ? 'primary' : 'neutral'"
            @click="selectPair(preset.id)"
          >
            {{ preset.label }}
          </UButton>
        </div>
      </div>

      <div class="mt-4">
        <div class="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span class="font-semibold text-slate-700 dark:text-stone-300">
            設定基準元素 {{ currentPair.elementA }} 的固定取樣質量：
          </span>
          <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ baseMassA.toFixed(1) }} g</span>
        </div>
        <input
          v-model.number="baseMassA"
          type="range"
          min="1"
          max="20"
          step="0.5"
          class="chem-slider"
          @input="emit('complete')"
        >
      </div>

      <div class="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div class="rounded-xl border border-stone-200 bg-white p-3.5 dark:border-stone-700 dark:bg-stone-900">
          <div class="text-xs font-semibold text-slate-500 dark:text-stone-400">
            化合物 1：{{ currentPair.compound1Name }} ({{ currentPair.compound1Formula }})
          </div>
          <div class="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-stone-100">
            {{ scaledMassB1.toFixed(1) }} g {{ currentPair.elementB }}
          </div>
          <div class="mt-0.5 text-[11px] text-slate-500 dark:text-stone-400">
            搭配 {{ baseMassA.toFixed(1) }} g {{ currentPair.elementA }}
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 bg-white p-3.5 dark:border-stone-700 dark:bg-stone-900">
          <div class="text-xs font-semibold text-slate-500 dark:text-stone-400">
            化合物 2：{{ currentPair.compound2Name }} ({{ currentPair.compound2Formula }})
          </div>
          <div class="mt-1 font-mono text-lg font-extrabold text-amber-700 dark:text-amber-400">
            {{ scaledMassB2.toFixed(1) }} g {{ currentPair.elementB }}
          </div>
          <div class="mt-0.5 text-[11px] text-slate-500 dark:text-stone-400">
            搭配 {{ baseMassA.toFixed(1) }} g {{ currentPair.elementA }}
          </div>
        </div>

        <div class="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5 dark:border-emerald-800/70 dark:bg-emerald-950/30">
          <div class="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
            {{ currentPair.elementB }} 質量簡整數比
          </div>
          <div class="mt-1 font-mono text-xl font-extrabold text-emerald-700 dark:text-emerald-300">
            {{ proportionResult.nearestInt1 }} : {{ proportionResult.nearestInt2 }}
          </div>
          <div class="mt-0.5 text-[11px] text-emerald-700/80 dark:text-emerald-400">
            無論取樣幾克，比例永遠不變
          </div>
        </div>
      </div>

      <UAlert
        class="mt-3"
        color="primary"
        variant="subtle"
        icon="i-lucide-lightbulb"
        :title="currentPair.ratioHint"
      />
    </div>
  </section>
</template>
