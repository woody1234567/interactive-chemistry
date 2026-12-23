<script setup lang="ts">
import { PERIOD_BOND_COMPARISONS } from '~/utils/ch22Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeMode = ref<'pi-bond' | 'oxide' | 'reaction'>('pi-bond')
const selectedBondIdx = ref(0)
const selectedReactionIdx = ref(0)

const reactionCases = [
  {
    id: 'combustion',
    title: '含氮有機物燃燒',
    subtitle: 'CH₃NH₂(g) + O₂(g)',
    equation: '4 CH₃NH₂(g) + 9 O₂(g) → 4 CO₂(g) + 10 H₂O(g) + 2 N₂(g)',
    principle: '燃燒反應偏好生成鍵能極高、熱力學極穩定的分子：CO₂（C=O 799 kJ/mol）、H₂O（O–H 463 kJ/mol）與 N₂（N≡N 941 kJ/mol）。',
    badge: '氧化反應',
    color: 'warning' as const
  },
  {
    id: 'nitride',
    title: '氮化物遇水水解',
    subtitle: 'Mg₃N₂(s) + H₂O(l)',
    equation: 'Mg₃N₂(s) + 6 H₂O(l) → 2 NH₃(g) + 3 Mg(OH)₂(s)',
    principle: 'NH₃ 是極弱的質子給予體，因此其共軛鹼 N³⁻ 是極強鹼，遇水會立刻奪取質子並釋出 OH⁻ 與氨氣。',
    badge: '質子轉移',
    color: 'primary' as const
  },
  {
    id: 'phosphide',
    title: '磷化物遇水水解',
    subtitle: 'Mg₃P₂(s) + H₂O(l)',
    equation: 'Mg₃P₂(s) + 6 H₂O(l) → 2 PH₃(g) + 3 Mg(OH)₂(s)',
    principle: '與氮類似，PH₃ 幾乎不顯酸性，因此 P³⁻ 同樣會強力從水中抓取 H⁺ 形成有毒的磷化氫氣體與沉澱。',
    badge: '質子轉移',
    color: 'primary' as const
  },
  {
    id: 'carbide',
    title: '碳化鈣遇水產氣',
    subtitle: 'CaC₂(s) + H₂O(l)',
    equation: 'CaC₂(s) + 2 H₂O(l) → Ca(OH)₂(aq) + C₂H₂(g)',
    principle: '乙炔根 C₂²⁻ 為強鹼，會自水分子奪取兩個質子，產生用於氣焊的高熱燃料乙炔（H–C≡C–H）。',
    badge: '質子轉移',
    color: 'success' as const
  }
]

const selectedBond = computed(() => PERIOD_BOND_COMPARISONS[selectedBondIdx.value] ?? PERIOD_BOND_COMPARISONS[0]!)
const activeReaction = computed(() => reactionCases[selectedReactionIdx.value] ?? reactionCases[0]!)

function resetLab() {
  activeMode.value = 'pi-bond'
  selectedBondIdx.value = 0
  selectedReactionIdx.value = 0
}

function selectMode(mode: 'pi-bond' | 'oxide' | 'reaction') {
  activeMode.value = mode
  emit('complete')
}

function selectBond(idx: number) {
  selectedBondIdx.value = idx
  emit('complete')
}

function selectReaction(idx: number) {
  selectedReactionIdx.value = idx
  emit('complete')
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 sm:p-6 shadow-sm space-y-5 dark:border-stone-800 dark:bg-stone-900">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="primary" variant="subtle" size="xs">22-1 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">Periodic Trends &amp; π-Bonding</span>
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          為什麼 CO₂ 是氣體，SiO₂ 卻是堅硬石英砂？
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

    <!-- Self-contained Background Story -->
    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 空氣中的氣體 vs 腳下的沙粒
      </div>
      碳（C）與矽（Si）位於週期表同一族，價電子數完全一樣。但人類吐出的二氧化碳（CO₂）在室溫下自由飄散在空氣裡，同族的二氧化矽（SiO₂）卻變成了海灘上堅硬的石英砂與玻璃原料！秘密就在第二週期與第三週期非金屬的<strong>原子半徑</strong>與<strong>p 軌域側向重疊能力（π 鍵強度）</strong>差異。
    </div>

    <!-- Mode Switcher -->
    <div class="flex flex-wrap gap-2">
      <UButton
        size="xs"
        :variant="activeMode === 'pi-bond' ? 'solid' : 'outline'"
        color="primary"
        icon="i-lucide-git-compare"
        @click="selectMode('pi-bond')"
      >
        1. π 鍵與鍵能比較
      </UButton>
      <UButton
        size="xs"
        :variant="activeMode === 'oxide' ? 'solid' : 'outline'"
        color="primary"
        icon="i-lucide-boxes"
        @click="selectMode('oxide')"
      >
        2. CO₂ vs SiO₂ 結構差異
      </UButton>
      <UButton
        size="xs"
        :variant="activeMode === 'reaction' ? 'solid' : 'outline'"
        color="primary"
        icon="i-lucide-flask-conical"
        @click="selectMode('reaction')"
      >
        3. 燃燒與水解產物預測
      </UButton>
    </div>

    <!-- Mode 1: Pi Bond Comparison -->
    <div v-if="activeMode === 'pi-bond'" class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <div class="lg:col-span-5 space-y-3 min-w-0">
        <p class="text-xs sm:text-sm text-slate-600 dark:text-stone-400">
          選擇元素鍵結組合，觀察單鍵與多重鍵之間的鍵焓差值（近似 π 鍵貢獻）：
        </p>
        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="(item, idx) in PERIOD_BOND_COMPARISONS"
            :key="item.pair"
            size="xs"
            :color="item.period === 2 ? 'primary' : 'warning'"
            :variant="selectedBondIdx === idx ? 'solid' : 'soft'"
            @click="selectBond(idx)"
          >
            {{ item.pair }}
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3">
          <div class="flex items-center justify-between gap-2">
            <span class="font-bold text-sm text-slate-900 dark:text-stone-100">{{ selectedBond.pair }}</span>
            <UBadge :color="selectedBond.period === 2 ? 'primary' : 'warning'" variant="subtle" size="xs">
              第 {{ selectedBond.period }} 週期
            </UBadge>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-lg bg-white dark:bg-stone-900 p-2.5 border border-stone-200 dark:border-stone-700">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">單鍵鍵焓</div>
              <div class="text-base font-bold text-slate-800 dark:text-stone-100">{{ selectedBond.singleEnthalpyKj }} kJ/mol</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 p-2.5 border border-stone-200 dark:border-stone-700">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">{{ selectedBond.orderLabel }}</div>
              <div class="text-base font-bold text-teal-700 dark:text-teal-400">{{ selectedBond.multipleEnthalpyKj }} kJ/mol</div>
            </div>
          </div>
          <div class="rounded-lg p-3 text-xs leading-relaxed bg-teal-50/70 dark:bg-teal-950/35 text-teal-900 dark:text-teal-200">
            <strong>額外 π 鍵強度差：{{ selectedBond.piContributionKj }} kJ/mol</strong> — {{ selectedBond.note }}
          </div>
        </div>
      </div>

      <div class="lg:col-span-7 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 460 250" class="w-full h-auto max-w-full select-none" role="img" aria-label="第二週期與第三週期 p 軌域重疊比較">
            <!-- Top: Period 2 close overlap -->
            <text x="20" y="26" font-size="12" font-weight="700" fill="var(--chem-svg-teal-text)">第二週期（如 C–C）：原子小、核距短 → p 軌域側向重疊強</text>
            <!-- Left p orbital -->
            <ellipse cx="145" cy="70" rx="18" ry="26" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="1.5" opacity="0.85" />
            <ellipse cx="145" cy="118" rx="18" ry="26" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="1.5" opacity="0.85" />
            <!-- Right p orbital (close) -->
            <ellipse cx="173" cy="70" rx="18" ry="26" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="1.5" opacity="0.85" />
            <ellipse cx="173" cy="118" rx="18" ry="26" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="1.5" opacity="0.85" />
            <!-- Nuclei -->
            <circle cx="145" cy="94" r="9" fill="#0f766e" />
            <text x="145" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">C</text>
            <circle cx="173" cy="94" r="9" fill="#0f766e" />
            <text x="173" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">C</text>
            <text x="230" y="88" font-size="12" font-weight="700" fill="var(--chem-svg-text)">Δ(C=C − C–C) ≈ 266 kJ/mol</text>
            <text x="230" y="108" font-size="11" fill="var(--chem-svg-muted)">強 π 鍵 → 可形成雙鍵、參鍵、石墨烯</text>

            <line x1="20" y1="150" x2="440" y2="150" stroke="var(--chem-svg-grid-slate)" stroke-dasharray="4 4" />

            <!-- Bottom: Period 3 weak overlap -->
            <text x="20" y="176" font-size="12" font-weight="700" fill="var(--chem-svg-amber-text)">第三週期（如 Si–Si）：原子大、核距長 → p 軌域重疊弱</text>
            <!-- Left 3p orbital -->
            <ellipse cx="122" cy="204" rx="16" ry="21" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="1.5" opacity="0.85" />
            <ellipse cx="122" cy="236" rx="16" ry="21" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="1.5" opacity="0.85" />
            <!-- Right 3p orbital (farther) -->
            <ellipse cx="196" cy="204" rx="16" ry="21" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="1.5" opacity="0.85" />
            <ellipse cx="196" cy="236" rx="16" ry="21" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="1.5" opacity="0.85" />
            <line x1="138" y1="220" x2="180" y2="220" stroke="var(--chem-svg-axis)" stroke-dasharray="3 3" stroke-width="1.2" />
            <circle cx="122" cy="220" r="11" fill="#b45309" />
            <text x="122" y="224" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Si</text>
            <circle cx="196" cy="220" r="11" fill="#b45309" />
            <text x="196" y="224" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Si</text>
            <text x="230" y="214" font-size="12" font-weight="700" fill="var(--chem-svg-text)">Δ(Si=Si − Si–Si) ≈ 100 kJ/mol</text>
            <text x="230" y="234" font-size="11" fill="var(--chem-svg-muted)">弱 π 鍵 → 偏好單鍵三維網狀固體</text>
          </svg>
        </div>
      </div>
    </div>

    <!-- Mode 2: CO2 vs SiO2 -->
    <div v-else-if="activeMode === 'oxide'" class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div class="rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/40 dark:bg-teal-950/30 p-4 space-y-3 min-w-0">
        <div class="flex items-center justify-between">
          <h3 class="font-bold text-slate-900 dark:text-stone-100">CO₂：獨立分子氣體</h3>
          <UBadge color="primary" variant="subtle" size="xs">C=O 雙鍵</UBadge>
        </div>
        <svg viewBox="0 0 320 140" class="w-full h-auto max-w-full select-none">
          <line x1="88" y1="64" x2="146" y2="64" stroke="var(--chem-svg-axis)" stroke-width="3" />
          <line x1="88" y1="76" x2="146" y2="76" stroke="var(--chem-svg-axis)" stroke-width="3" />
          <line x1="174" y1="64" x2="232" y2="64" stroke="var(--chem-svg-axis)" stroke-width="3" />
          <line x1="174" y1="76" x2="232" y2="76" stroke="var(--chem-svg-axis)" stroke-width="3" />
          <circle cx="76" cy="70" r="18" fill="#e11d48" />
          <text x="76" y="75" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">O</text>
          <circle cx="160" cy="70" r="18" fill="#0f766e" />
          <text x="160" y="75" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">C</text>
          <circle cx="244" cy="70" r="18" fill="#e11d48" />
          <text x="244" y="75" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">O</text>
          <text x="160" y="122" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">分子間僅有弱色散力 → 室溫為氣體（−78 °C 昇華）</text>
        </svg>
        <p class="text-xs text-slate-700 dark:text-stone-300 leading-relaxed">
          每個碳形成 2 條強 C=O 雙鍵就已滿足八隅體，不需再與鄰近分子鍵結。
        </p>
      </div>

      <div class="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/40 dark:bg-amber-950/30 p-4 space-y-3 min-w-0">
        <div class="flex items-center justify-between">
          <h3 class="font-bold text-slate-900 dark:text-stone-100">SiO₂：三維共價網狀固體</h3>
          <UBadge color="warning" variant="subtle" size="xs">全 Si–O 單鍵</UBadge>
        </div>
        <svg viewBox="0 0 320 140" class="w-full h-auto max-w-full select-none">
          <!-- Links -->
          <line x1="70" y1="68" x2="115" y2="42" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
          <line x1="115" y1="42" x2="160" y2="68" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
          <line x1="160" y1="68" x2="205" y2="42" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
          <line x1="205" y1="42" x2="250" y2="68" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
          <line x1="160" y1="68" x2="160" y2="96" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
          <line x1="70" y1="68" x2="70" y2="96" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
          <line x1="250" y1="68" x2="250" y2="96" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
          <!-- Nodes -->
          <circle cx="70" cy="68" r="14" fill="#b45309" />
          <text x="70" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Si</text>
          <circle cx="115" cy="42" r="11" fill="#e11d48" />
          <text x="115" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">O</text>
          <circle cx="160" cy="68" r="14" fill="#b45309" />
          <text x="160" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Si</text>
          <circle cx="205" cy="42" r="11" fill="#e11d48" />
          <text x="205" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">O</text>
          <circle cx="250" cy="68" r="14" fill="#b45309" />
          <text x="250" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Si</text>
          <circle cx="70" cy="96" r="10" fill="#e11d48" />
          <circle cx="160" cy="96" r="10" fill="#e11d48" />
          <circle cx="250" cy="96" r="10" fill="#e11d48" />
          <text x="160" y="128" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">無限延伸的 Si–O–Si 網狀鍵結 → 熔點約 1600 °C</text>
        </svg>
        <p class="text-xs text-slate-700 dark:text-stone-300 leading-relaxed">
          每個矽與四個氧以單鍵相連，每個氧再橋接另一個矽，組成最簡式 SiO₂ 的堅硬石英晶體。
        </p>
      </div>
    </div>

    <!-- Mode 3: Reaction Predictor -->
    <div v-else class="space-y-4">
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="(rc, idx) in reactionCases"
          :key="rc.id"
          size="xs"
          :color="rc.color"
          :variant="selectedReactionIdx === idx ? 'solid' : 'soft'"
          @click="selectReaction(idx)"
        >
          {{ rc.title }}
        </UButton>
      </div>

      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 sm:p-5 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="text-xs text-slate-500 dark:text-stone-400">反應物：{{ activeReaction.subtitle }}</div>
            <h3 class="text-base font-bold text-slate-900 dark:text-stone-100">{{ activeReaction.title }}</h3>
          </div>
          <UBadge :color="activeReaction.color" variant="subtle" size="xs">{{ activeReaction.badge }}</UBadge>
        </div>

        <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 font-mono text-xs sm:text-sm font-semibold text-teal-800 dark:text-teal-300 break-words">
          {{ activeReaction.equation }}
        </div>

        <p class="text-xs sm:text-sm text-slate-700 dark:text-stone-300 leading-relaxed">
          {{ activeReaction.principle }}
        </p>
      </div>
    </div>

    <!-- Bottom Summary Alert -->
    <UAlert
      color="primary"
      variant="subtle"
      icon="i-lucide-lightbulb"
      title="核心結論：第二週期元素的兩大「與眾不同」"
      description="1) 原子半徑小，最多只能接 4 個鄰居（不能擴張價殼層，如 NCl₃ vs PCl₅）；2) 2p 軌域重疊緊密，極易形成強 π 鍵（如 CO₂、N₂、O₂、石墨）。"
    />
  </section>
</template>
