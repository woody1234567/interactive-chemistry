<script setup lang="ts">
import {
  HYDROGEN_ISOTOPES,
  MOLECULAR_HYDRIDES_DATA,
  computeFeTiHydrogenStorage,
  computeFuelComparison,
  computeHydrogenMassPercentInWater
} from '~/utils/ch22Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeTab = ref<'isotope' | 'fuel' | 'hydrides'>('isotope')
const alloyMassKg = ref(100)
const hydrideFilter = ref<'all' | 'ionic' | 'metallic' | 'molecular'>('all')

const h2Fuel = computeFuelComparison('H2')
const ch4Fuel = computeFuelComparison('CH4')
const h2oPct = computeHydrogenMassPercentInWater(1.008)
const d2oPct = computeHydrogenMassPercentInWater(2.014)

const storage = computed(() => computeFeTiHydrogenStorage(alloyMassKg.value))

const hydrideCards = [
  {
    type: 'ionic' as const,
    title: '離子型氫化物（Ionic Hydrides）',
    badge: '含 H⁻ 氫負離子',
    color: 'primary' as const,
    examples: 'NaH、CaH₂、LiAlH₄',
    desc: '由極活潑金屬（鹼金屬、重鹼土金屬）與氫形成。H⁻ 極具鹼性，遇水劇烈反應生成 H₂(g) 與 OH⁻，適合用作救生艇或氣象氣球的可攜式造氫源。'
  },
  {
    type: 'metallic' as const,
    title: '金屬型／間隙型氫化物（Metallic Hydrides）',
    badge: '非整數計量',
    color: 'warning' as const,
    examples: 'TiH₁.₈、VH₀.₅₆、FeTiH₂、LaNi₄.₇Al₀.₃H₆',
    desc: '氫原子體積小，能嵌入過渡金屬晶格空隙中，保留金屬導電性。儲氫體積緊湊且較安全，但因合金本身沉重，單位質量儲氫量偏低。'
  },
  {
    type: 'molecular' as const,
    title: '分子型氫化物（Molecular Hydrides）',
    badge: '共價分子',
    color: 'success' as const,
    examples: 'CH₄、NH₃、H₂O、HF、H₂S、PH₃',
    desc: '由非金屬與類金屬形成，室溫多為氣體或液體。同族向下熱力學穩定度（ΔG°f）顯著變差，例如 HF (−271 kJ/mol) 遠比 HI (+1.30 kJ/mol) 穩定。'
  }
]

const filteredHydrideCards = computed(() =>
  hydrideFilter.value === 'all'
    ? hydrideCards
    : hydrideCards.filter((c) => c.type === hydrideFilter.value)
)

function deltaColorClass(val: number) {
  if (val <= -100) return 'bg-emerald-100 border-emerald-300 text-emerald-900 dark:bg-emerald-950/60 dark:border-emerald-700 dark:text-emerald-200'
  if (val < 0) return 'bg-teal-50 border-teal-200 text-teal-900 dark:bg-teal-950/50 dark:border-teal-700 dark:text-teal-200'
  if (val < 100) return 'bg-amber-50 border-amber-200 text-amber-900 dark:bg-amber-950/50 dark:border-amber-700 dark:text-amber-200'
  return 'bg-rose-50 border-rose-200 text-rose-900 dark:bg-rose-950/50 dark:border-rose-700 dark:text-rose-200'
}

function setTab(tab: 'isotope' | 'fuel' | 'hydrides') {
  activeTab.value = tab
  emit('complete')
}

function resetLab() {
  activeTab.value = 'isotope'
  alloyMassKg.value = 100
  hydrideFilter.value = 'all'
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 sm:p-6 shadow-sm space-y-5 dark:border-stone-800 dark:bg-stone-900">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="primary" variant="subtle" size="xs">22-2 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">Hydrogen &amp; Hydrides</span>
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          氫同位素、氫能密度與三大氫化物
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

    <!-- Story -->
    <div class="rounded-xl border-l-4 border-teal-400 bg-teal-50/60 dark:bg-teal-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 會沉入水底的冰塊？
      </div>
      平常把冰塊丟進杯裡總是浮在水面，但如果把普通氫（¹H）換成多一顆中子的重氫「氘（²H，D）」，水分子的氫質量比例竟從 <strong>11% 躍升到 20%</strong>，重水（D₂O）做的冰塊密度大於普通液態水，丟進水杯會直接沉底！氫同時是宇宙最豐富的元素、未來清潔能源候選，也是唯一不屬於任何一族的特殊元素。
    </div>

    <!-- Tabs -->
    <div class="flex flex-wrap gap-2">
      <UButton
        size="xs"
        :variant="activeTab === 'isotope' ? 'solid' : 'outline'"
        color="primary"
        icon="i-lucide-atom"
        @click="setTab('isotope')"
      >
        1. 氫同位素與重水
      </UButton>
      <UButton
        size="xs"
        :variant="activeTab === 'fuel' ? 'solid' : 'outline'"
        color="primary"
        icon="i-lucide-zap"
        @click="setTab('fuel')"
      >
        2. 氫經濟能量密度與儲氫
      </UButton>
      <UButton
        size="xs"
        :variant="activeTab === 'hydrides' ? 'solid' : 'outline'"
        color="primary"
        icon="i-lucide-grid-2x2"
        @click="setTab('hydrides')"
      >
        3. 三類氫化物與穩定度熱圖
      </UButton>
    </div>

    <!-- Tab 1: Isotopes -->
    <div v-if="activeTab === 'isotope'" class="space-y-4">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-3 min-w-0">
          <h3 class="font-bold text-sm text-slate-900 dark:text-stone-100">H₂O vs D₂O 物理性質與質量百分比</h3>
          <div class="w-full overflow-x-auto">
            <table class="w-full text-xs text-left border-collapse">
              <thead>
                <tr class="border-b border-stone-200 dark:border-stone-700 text-slate-500 dark:text-stone-400">
                  <th class="py-2 pr-2">性質</th>
                  <th class="py-2 px-2">H₂O（普通水）</th>
                  <th class="py-2 pl-2">D₂O（重水）</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-stone-100 dark:divide-stone-800 text-slate-700 dark:text-stone-200">
                <tr>
                  <td class="py-2 pr-2 font-medium">氫質量百分比</td>
                  <td class="py-2 px-2">{{ h2oPct.toFixed(1) }}%</td>
                  <td class="py-2 pl-2 font-bold text-teal-700 dark:text-teal-300">{{ d2oPct.toFixed(1) }}%</td>
                </tr>
                <tr>
                  <td class="py-2 pr-2 font-medium">熔點</td>
                  <td class="py-2 px-2">0.00 °C</td>
                  <td class="py-2 pl-2">3.81 °C</td>
                </tr>
                <tr>
                  <td class="py-2 pr-2 font-medium">沸點</td>
                  <td class="py-2 px-2">100.00 °C</td>
                  <td class="py-2 pl-2">101.42 °C</td>
                </tr>
                <tr>
                  <td class="py-2 pr-2 font-medium">密度（25 °C）</td>
                  <td class="py-2 px-2">0.997 g/mL</td>
                  <td class="py-2 pl-2 font-bold text-amber-700 dark:text-amber-300">1.104 g/mL</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3 min-w-0">
          <h3 class="font-bold text-sm text-slate-900 dark:text-stone-100">氫的三種同位素</h3>
          <div class="space-y-2.5">
            <div
              v-for="iso in HYDROGEN_ISOTOPES"
              :key="iso.symbol"
              class="rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-3 flex items-start justify-between gap-3"
            >
              <div class="min-w-0">
                <div class="font-bold text-xs sm:text-sm text-slate-900 dark:text-stone-100">
                  {{ iso.symbol }} · {{ iso.nameZh }}
                  <span class="font-normal text-slate-500 dark:text-stone-400">({{ iso.nameEn }})</span>
                </div>
                <p class="text-[11px] sm:text-xs text-slate-600 dark:text-stone-400 mt-0.5">{{ iso.useZh }}</p>
              </div>
              <UBadge :color="iso.radioactive ? 'error' : 'primary'" variant="subtle" size="xs" class="shrink-0">
                {{ iso.neutrons }} 中子
              </UBadge>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Tab 2: Hydrogen Economy & Storage -->
    <div v-else-if="activeTab === 'fuel'" class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <div class="lg:col-span-6 space-y-3 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 380 220" class="w-full h-auto max-w-full select-none" role="img" aria-label="H2 與 CH4 質量與體積能量密度比較">
            <text x="16" y="24" font-size="12" font-weight="700" fill="var(--chem-svg-text)">質量能量密度（kJ / g）— H₂ 大勝！</text>
            <rect x="70" y="38" width="240" height="22" rx="4" fill="#0d9488" />
            <text x="16" y="54" font-size="11" font-weight="700" fill="var(--chem-svg-text)">H₂</text>
            <text x="316" y="54" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">{{ h2Fuel.energyPerGramKj.toFixed(1) }}</text>
            <rect x="70" y="68" width="94" height="22" rx="4" fill="#d97706" />
            <text x="16" y="84" font-size="11" font-weight="700" fill="var(--chem-svg-text)">CH₄</text>
            <text x="170" y="84" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">{{ ch4Fuel.energyPerGramKj.toFixed(1) }}</text>

            <line x1="16" y1="112" x2="364" y2="112" stroke="var(--chem-svg-grid-slate)" stroke-dasharray="4 4" />

            <text x="16" y="138" font-size="12" font-weight="700" fill="var(--chem-svg-text)">體積能量密度（STP，MJ / m³）— CH₄ 大勝！</text>
            <rect x="70" y="152" width="77" height="22" rx="4" fill="#0d9488" />
            <text x="16" y="168" font-size="11" font-weight="700" fill="var(--chem-svg-text)">H₂</text>
            <text x="153" y="168" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">{{ h2Fuel.energyPerM3StpMj.toFixed(2) }}</text>
            <rect x="70" y="182" width="240" height="22" rx="4" fill="#d97706" />
            <text x="16" y="198" font-size="11" font-weight="700" fill="var(--chem-svg-text)">CH₄</text>
            <text x="316" y="198" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">{{ ch4Fuel.energyPerM3StpMj.toFixed(2) }}</text>
          </svg>
        </div>
        <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
          氫燃料的兩難：重量輕因此「每公克」能量極高，但在常壓下非常蓬鬆，因此「每立方公尺」能量遠低於天然氣，必須高壓、低溫液化或以金屬氫化物儲存。
        </p>
      </div>

      <div class="lg:col-span-6 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/40 p-4 space-y-4 min-w-0">
        <div>
          <h3 class="font-bold text-sm text-slate-900 dark:text-stone-100">FeTi 金屬間隙儲氫計算器（FeTi + H₂ ⇌ FeTiH₂）</h3>
          <p class="text-xs text-slate-500 dark:text-stone-400 mt-0.5">拖曳滑桿調整合金質量：</p>
        </div>

        <div class="space-y-2">
          <div class="flex justify-between text-xs font-semibold text-slate-700 dark:text-stone-200">
            <span>FeTi 合金質量</span>
            <span class="text-teal-700 dark:text-teal-300">{{ alloyMassKg }} kg</span>
          </div>
          <USlider
            v-model="alloyMassKg"
            :min="10"
            :max="500"
            :step="10"
            color="primary"
            @update:model-value="emit('complete')"
          />
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">可儲存 H₂ 質量</div>
            <div class="text-base font-bold text-teal-700 dark:text-teal-300">{{ (storage.gramsH2 / 1000).toFixed(2) }} kg</div>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">STP 氣體體積</div>
            <div class="text-base font-bold text-amber-700 dark:text-amber-300">{{ (storage.volumeStpL / 1000).toFixed(1) }} m³</div>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">燃燒釋能（生液態水）</div>
            <div class="text-base font-bold text-emerald-700 dark:text-emerald-300">{{ storage.energyReleasedMj.toFixed(0) }} MJ</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Tab 3: Hydrides -->
    <div v-else class="space-y-4">
      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :variant="hydrideFilter === 'all' ? 'solid' : 'outline'" color="neutral" @click="hydrideFilter = 'all'; emit('complete')">全部三類</UButton>
        <UButton size="xs" :variant="hydrideFilter === 'ionic' ? 'solid' : 'soft'" color="primary" @click="hydrideFilter = 'ionic'; emit('complete')">離子型</UButton>
        <UButton size="xs" :variant="hydrideFilter === 'metallic' ? 'solid' : 'soft'" color="warning" @click="hydrideFilter = 'metallic'; emit('complete')">金屬型</UButton>
        <UButton size="xs" :variant="hydrideFilter === 'molecular' ? 'solid' : 'soft'" color="success" @click="hydrideFilter = 'molecular'; emit('complete')">分子型</UButton>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <div
          v-for="card in filteredHydrideCards"
          :key="card.type"
          class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-2"
        >
          <UBadge :color="card.color" variant="subtle" size="xs">{{ card.badge }}</UBadge>
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">{{ card.title }}</h3>
          <div class="text-xs font-mono font-semibold text-teal-700 dark:text-teal-300">{{ card.examples }}</div>
          <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">{{ card.desc }}</p>
        </div>
      </div>

      <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-2">
        <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
          分子型氫化物標準生成自由能 ΔG°f（kJ/mol）— 越負越穩定，隨族向下穩定度遞減
        </div>
        <div class="w-full overflow-x-auto">
          <table class="w-full text-xs text-center border-separate border-spacing-1.5">
            <thead>
              <tr class="text-slate-500 dark:text-stone-400">
                <th class="py-1 px-2 text-left">週期</th>
                <th class="py-1 px-2">第 14 族</th>
                <th class="py-1 px-2">第 15 族</th>
                <th class="py-1 px-2">第 16 族</th>
                <th class="py-1 px-2">第 17 族</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="p in ([2, 3, 4, 5] as const)" :key="p">
                <td class="text-left font-bold text-slate-600 dark:text-stone-300 pr-2">第 {{ p }}</td>
                <td v-for="g in ([14, 15, 16, 17] as const)" :key="`${p}-${g}`" class="p-0">
                  <div
                    v-if="MOLECULAR_HYDRIDES_DATA.find((d) => d.period === p && d.group === g)"
                    class="rounded-lg border px-2 py-2"
                    :class="deltaColorClass(MOLECULAR_HYDRIDES_DATA.find((d) => d.period === p && d.group === g)!.deltaGfKjMol)"
                  >
                    <div class="font-bold">{{ MOLECULAR_HYDRIDES_DATA.find((d) => d.period === p && d.group === g)!.formula }}</div>
                    <div class="text-[11px]">
                      {{ MOLECULAR_HYDRIDES_DATA.find((d) => d.period === p && d.group === g)!.deltaGfKjMol > 0 ? '+' : '' }}{{ MOLECULAR_HYDRIDES_DATA.find((d) => d.period === p && d.group === g)!.deltaGfKjMol }}
                    </div>
                  </div>
                  <div v-else class="text-slate-400 dark:text-stone-600 py-2">—</div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
</template>
