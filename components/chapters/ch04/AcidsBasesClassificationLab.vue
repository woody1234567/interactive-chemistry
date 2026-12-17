<script setup lang="ts">
import {
  ELECTROLYTE_CLASSIFIER_ITEMS,
  STRONG_ACIDS,
  STRONG_BASES,
  type ElectrolyteCategory
} from '~/utils/ch04Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeModel = ref<'hcl' | 'h2so4' | 'ch3cooh' | 'nh3'>('ch3cooh')
const classifierIdx = ref(0)
const userGuess = ref<ElectrolyteCategory | null>(null)

const currentClassifier = computed(
  () => ELECTROLYTE_CLASSIFIER_ITEMS[classifierIdx.value] ?? ELECTROLYTE_CLASSIFIER_ITEMS[0]!
)

const isGuessCorrect = computed(() => userGuess.value === currentClassifier.value.category)

const modelInfo = computed(() => {
  switch (activeModel.value) {
    case 'hcl':
      return {
        title: '鹽酸 HCl（單質子強酸）',
        badge: '強酸 · 完全游離',
        badgeColor: 'error' as const,
        eq: 'HCl(aq) → H⁺(aq) + Cl⁻(aq)',
        desc: '每個 HCl 分子可釋出 1 個質子（H⁺），溶於水後幾乎 100% 游離，沒有未解離的 HCl 分子殘留。'
      }
    case 'h2so4':
      return {
        title: '硫酸 H₂SO₄（雙質子強酸）',
        badge: '雙質子酸 · 分兩步解離',
        badgeColor: 'error' as const,
        eq: '① H₂SO₄(aq) → H⁺(aq) + HSO₄⁻(aq)（完全）\n② HSO₄⁻(aq) ⇌ H⁺(aq) + SO₄²⁻(aq)（部分）',
        desc: '硫酸雖然是強電解質，但只有第一個質子完全解離！因此硫酸水溶液中含有 H⁺、HSO₄⁻ 與少量 SO₄²⁻，且 HSO₄⁻ 數量多於 SO₄²⁻。'
      }
    case 'ch3cooh':
      return {
        title: '醋酸 CH₃COOH（單質子弱酸）',
        badge: '弱酸 · 僅羧基 H 解離',
        badgeColor: 'warning' as const,
        eq: 'CH₃COOH(aq) ⇌ H⁺(aq) + CH₃COO⁻(aq)',
        desc: '醋酸分子雖有 4 個氫原子，但鍵結在碳上的 3 個 C−H 鍵非常穩定不會斷裂，只有鍵結在氧上（−COOH）的那 1 個 H 會部分游離（約 1%）。'
      }
    case 'nh3':
      return {
        title: '氨 NH₃（不含 OH⁻ 的分子弱鹼）',
        badge: '弱鹼 · 質子接受者',
        badgeColor: 'primary' as const,
        eq: 'NH₃(aq) + H₂O(l) ⇌ NH₄⁺(aq) + OH⁻(aq)',
        desc: '氨分子本身不含 OH⁻，但它會從水分子「搶走」一個 H⁺（扮演質子接受者），迫使水變成 OH⁻，使溶液呈鹼性！僅約 1% 反應，故為弱電解質。'
      }
  }
})

function selectModel(m: 'hcl' | 'h2so4' | 'ch3cooh' | 'nh3') {
  activeModel.value = m
  emit('complete')
}

function selectClassifierItem(idx: number) {
  classifierIdx.value = idx
  userGuess.value = null
  emit('complete')
}

function submitGuess(cat: ElectrolyteCategory) {
  userGuess.value = cat
  emit('complete')
}

function resetDefaults() {
  activeModel.value = 'ch3cooh'
  classifierIdx.value = 0
  userGuess.value = null
}
</script>

<template>
  <section
    id="sec-acids-bases"
    class="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm p-4 sm:p-6 space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 質子轉移與電解質分類
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          酸鹼本質、強弱酸鹼與電解質判別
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

    <!-- Background Story -->
    <div class="rounded-xl border-l-4 border-rose-400 bg-rose-50/50 dark:bg-rose-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300 mb-1">
        背景故事 · 從廚房裡的酸味到清潔劑的氨水
      </div>
      酸與鹼無所不在：胃液中的鹽酸（HCl）幫助消化，食用醋（CH₃COOH）與檸檬汁帶來酸味；而小蘇打與氨水（NH₃）則是常見的鹼性清潔幫手。化學上，能在水中釋放氫離子（H⁺，即一顆質子）的物質稱為<strong>酸（Acid，質子給予者）</strong>；能接收 H⁺ 或在水中增加氫氧根離子（OH⁻）的物質稱為<strong>鹼（Base，質子接受者）</strong>。為什麼同樣含「−OH」的 NaOH 是強鹼，酒精（C₂H₅OH）卻完全不呈鹼性？
    </div>

    <!-- Proton Donor / Acceptor Explorer -->
    <div class="space-y-3">
      <div class="flex flex-wrap gap-2">
        <UButton size="sm" :color="activeModel === 'hcl' ? 'primary' : 'neutral'" :variant="activeModel === 'hcl' ? 'solid' : 'soft'" @click="selectModel('hcl')">
          HCl（單質子強酸）
        </UButton>
        <UButton size="sm" :color="activeModel === 'h2so4' ? 'primary' : 'neutral'" :variant="activeModel === 'h2so4' ? 'solid' : 'soft'" @click="selectModel('h2so4')">
          H₂SO₄（雙質子強酸）
        </UButton>
        <UButton size="sm" :color="activeModel === 'ch3cooh' ? 'primary' : 'neutral'" :variant="activeModel === 'ch3cooh' ? 'solid' : 'soft'" @click="selectModel('ch3cooh')">
          CH₃COOH（弱酸結構）
        </UButton>
        <UButton size="sm" :color="activeModel === 'nh3' ? 'primary' : 'neutral'" :variant="activeModel === 'nh3' ? 'solid' : 'soft'" @click="selectModel('nh3')">
          NH₃ + H₂O（質子轉移）
        </UButton>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
        <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg
            viewBox="0 0 380 205"
            class="w-full h-auto max-w-full select-none"
            role="img"
            :aria-label="modelInfo.title"
          >
            <!-- HCl -->
            <g v-if="activeModel === 'hcl'">
              <circle cx="72" cy="96" r="14" fill="#cbd5e1" stroke="#475569" stroke-width="1.5" />
              <text x="72" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">H</text>
              <circle cx="106" cy="96" r="24" fill="#10b981" />
              <text x="106" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">Cl</text>
              <text x="166" y="100" text-anchor="middle" font-size="18" font-weight="700" fill="var(--chem-svg-axis)">→</text>
              <circle cx="222" cy="96" r="15" fill="#e11d48" />
              <text x="222" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">H⁺</text>
              <text x="256" y="100" text-anchor="middle" font-size="14" font-weight="700" fill="var(--chem-svg-muted)">+</text>
              <circle cx="298" cy="96" r="24" fill="#10b981" />
              <text x="298" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">Cl⁻</text>
              <text x="190" y="168" text-anchor="middle" font-size="12" font-weight="600" fill="var(--chem-svg-rose-text)">
                100% 完全游離（單箭頭 →）
              </text>
            </g>

            <!-- H2SO4 -->
            <g v-else-if="activeModel === 'h2so4'">
              <rect x="20" y="28" width="340" height="62" rx="10" fill="var(--chem-svg-area-rose)" fill-opacity="0.45" stroke="#e11d48" stroke-width="1.2" />
              <text x="190" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-rose-text)">
                第一步（完全解離 →）：H₂SO₄ → H⁺ + HSO₄⁻
              </text>
              <text x="190" y="74" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
                所有 H₂SO₄ 分子皆失去第 1 顆質子
              </text>

              <rect x="20" y="106" width="340" height="68" rx="10" fill="var(--chem-svg-area-amber)" fill-opacity="0.5" stroke="#d97706" stroke-width="1.2" />
              <text x="190" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-amber-text)">
                第二步（部分平衡 ⇌）：HSO₄⁻ ⇌ H⁺ + SO₄²⁻
              </text>
              <text x="190" y="156" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
                溶液中 HSO₄⁻ 濃度 ＞ SO₄²⁻ 濃度
              </text>
            </g>

            <!-- CH3COOH -->
            <g v-else-if="activeModel === 'ch3cooh'">
              <!-- Methyl group CH3 (non-acidic) -->
              <rect x="24" y="34" width="144" height="114" rx="12" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid-slate)" stroke-dasharray="4 3" stroke-width="1.5" />
              <circle cx="96" cy="92" r="18" fill="#475569" />
              <text x="96" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">C</text>
              <circle cx="96" cy="54" r="11" fill="#cbd5e1" stroke="#64748b" stroke-width="1.2" />
              <text x="96" y="58" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">H</text>
              <circle cx="56" cy="92" r="11" fill="#cbd5e1" stroke="#64748b" stroke-width="1.2" />
              <text x="56" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">H</text>
              <circle cx="96" cy="130" r="11" fill="#cbd5e1" stroke="#64748b" stroke-width="1.2" />
              <text x="96" y="134" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">H</text>
              <text x="96" y="168" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">C−H 不解離</text>

              <!-- Carboxyl C=O and O-H -->
              <line x1="114" y1="92" x2="196" y2="92" stroke="var(--chem-svg-axis)" stroke-width="3" />
              <circle cx="212" cy="92" r="18" fill="#475569" />
              <text x="212" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">C</text>
              <line x1="212" y1="74" x2="212" y2="54" stroke="var(--chem-svg-axis)" stroke-width="3" />
              <circle cx="212" cy="44" r="14" fill="#e11d48" />
              <text x="212" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">O</text>

              <line x1="230" y1="92" x2="262" y2="92" stroke="var(--chem-svg-axis)" stroke-width="3" />
              <circle cx="276" cy="92" r="15" fill="#e11d48" />
              <text x="276" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">O</text>

              <!-- Acidic H highlighted -->
              <rect x="304" y="64" width="56" height="56" rx="12" fill="var(--chem-svg-area-rose)" stroke="#e11d48" stroke-width="1.8" />
              <circle cx="332" cy="92" r="14" fill="#e11d48" />
              <text x="332" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">H⁺</text>
              <text x="322" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-rose-text)">
                僅此酸性 H 可解離
              </text>
            </g>

            <!-- NH3 + H2O proton transfer -->
            <g v-else>
              <!-- H2O -->
              <circle cx="62" cy="98" r="17" fill="#e11d48" />
              <text x="62" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">O</text>
              <circle cx="42" cy="82" r="10" fill="#cbd5e1" stroke="#475569" stroke-width="1" />
              <text x="42" y="86" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">H</text>
              <circle cx="84" cy="84" r="10" fill="#f59e0b" stroke="#b45309" stroke-width="1.2" />
              <text x="84" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">H</text>
              <text x="62" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">H₂O (酸)</text>

              <!-- Curved Proton Transfer Arrow -->
              <path d="M 88 72 Q 118 36 142 74" fill="none" stroke="#d97706" stroke-width="2.2" stroke-dasharray="4 2" />
              <text x="116" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">H⁺ 轉移</text>

              <!-- NH3 -->
              <circle cx="154" cy="98" r="18" fill="#0284c7" />
              <text x="154" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">N</text>
              <text x="154" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">NH₃ (鹼)</text>

              <!-- Equilibrium arrow -->
              <text x="206" y="102" text-anchor="middle" font-size="18" font-weight="700" fill="var(--chem-svg-axis)">⇌</text>

              <!-- OH- -->
              <circle cx="256" cy="98" r="17" fill="#e11d48" />
              <text x="256" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">OH⁻</text>
              <text x="256" y="138" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-rose-text)">氫氧根</text>

              <text x="292" y="102" text-anchor="middle" font-size="14" font-weight="700" fill="var(--chem-svg-muted)">+</text>

              <!-- NH4+ -->
              <circle cx="334" cy="98" r="19" fill="#0d9488" />
              <text x="334" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">NH₄⁺</text>
              <text x="334" y="138" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-teal-text)">銨根離子</text>

              <text x="190" y="180" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
                約 1% 的 NH₃ 接收水分子的質子，使溶液呈弱鹼性
              </text>
            </g>
          </svg>
        </div>

        <div class="lg:col-span-6 min-w-0 space-y-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-4 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-sm font-bold text-slate-900 dark:text-stone-100">{{ modelInfo.title }}</span>
              <UBadge :color="modelInfo.badgeColor" variant="subtle" size="xs">{{ modelInfo.badge }}</UBadge>
            </div>
            <pre class="font-mono text-xs sm:text-sm font-semibold text-teal-800 dark:text-teal-300 whitespace-pre-wrap break-words">{{ modelInfo.eq }}</pre>
            <p class="text-xs leading-relaxed text-slate-700 dark:text-stone-300">{{ modelInfo.desc }}</p>
          </div>

          <!-- Reference Card: 7 Strong Acids & Strong Bases -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="rounded-xl border border-rose-200 dark:border-rose-800/70 bg-rose-50/40 dark:bg-rose-950/25 p-3">
              <div class="text-xs font-bold text-rose-700 dark:text-rose-300 mb-1.5">必背 7 大常見強酸</div>
              <div class="flex flex-wrap gap-1.5">
                <UBadge v-for="acid in STRONG_ACIDS" :key="acid" color="error" variant="soft" size="xs">{{ acid }}</UBadge>
              </div>
              <p class="text-[11px] text-slate-600 dark:text-stone-400 mt-2">
                不在這 7 個之內的酸（例如 HF、CH₃COOH、H₂CO₃）多半為<strong>弱酸</strong>。
              </p>
            </div>
            <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/40 dark:bg-teal-950/25 p-3">
              <div class="text-xs font-bold text-teal-700 dark:text-teal-300 mb-1.5">常見強鹼（可溶金屬氫氧化物）</div>
              <div class="flex flex-wrap gap-1.5">
                <UBadge v-for="base in STRONG_BASES" :key="base" color="primary" variant="soft" size="xs">{{ base }}</UBadge>
              </div>
              <p class="text-[11px] text-slate-600 dark:text-stone-400 mt-2">
                第 1 族全數 + 第 2 族重金屬（Ca、Sr、Ba）；最常見弱鹼為 <strong>NH₃</strong>。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Interactive Electrolyte Classifier Challenge -->
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <div class="text-xs font-bold text-teal-700 dark:text-teal-400">
            電解質分類決策挑戰 · 強電解質 / 弱電解質 / 非電解質
          </div>
          <p class="text-xs text-slate-600 dark:text-stone-400 mt-0.5">
            步驟：① 先判斷是離子還是分子化合物？② 若為分子，是否為 7 大強酸、弱酸或弱鹼 NH₃？
          </p>
        </div>
        <div class="flex flex-wrap gap-1.5">
          <UButton
            v-for="(item, idx) in ELECTROLYTE_CLASSIFIER_ITEMS"
            :key="item.id"
            size="xs"
            :color="classifierIdx === idx ? 'primary' : 'neutral'"
            :variant="classifierIdx === idx ? 'solid' : 'outline'"
            @click="selectClassifierItem(idx)"
          >
            {{ item.formula }}
          </UButton>
        </div>
      </div>

      <div class="rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="font-mono text-lg font-bold text-slate-900 dark:text-stone-100">{{ currentClassifier.formula }}</span>
            <span class="text-sm text-slate-600 dark:text-stone-400 ml-2">{{ currentClassifier.nameZh }}</span>
          </div>
          <UBadge color="neutral" variant="soft" size="xs">
            鍵結類型：{{ currentClassifier.bondType === 'ionic' ? '離子化合物' : '分子化合物' }}
          </UBadge>
        </div>

        <div class="flex flex-wrap gap-2">
          <UButton
            size="sm"
            :color="userGuess === 'strong' ? (isGuessCorrect ? 'success' : 'error') : 'neutral'"
            :variant="userGuess === 'strong' ? 'solid' : 'outline'"
            @click="submitGuess('strong')"
          >
            強電解質 (Strong)
          </UButton>
          <UButton
            size="sm"
            :color="userGuess === 'weak' ? (isGuessCorrect ? 'success' : 'error') : 'neutral'"
            :variant="userGuess === 'weak' ? 'solid' : 'outline'"
            @click="submitGuess('weak')"
          >
            弱電解質 (Weak)
          </UButton>
          <UButton
            size="sm"
            :color="userGuess === 'nonelectrolyte' ? (isGuessCorrect ? 'success' : 'error') : 'neutral'"
            :variant="userGuess === 'nonelectrolyte' ? 'solid' : 'outline'"
            @click="submitGuess('nonelectrolyte')"
          >
            非電解質 (Nonelectrolyte)
          </UButton>
        </div>

        <div
          v-if="userGuess"
          class="rounded-lg p-3 text-xs leading-relaxed space-y-1"
          :class="isGuessCorrect
            ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
            : 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800'"
        >
          <div>
            <strong>{{ isGuessCorrect ? '判斷正確！' : '差一點！' }}</strong>
            {{ currentClassifier.explanationZh }}
          </div>
          <div class="font-medium">
            水中主要存在粒子：{{ currentClassifier.speciesZh }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
