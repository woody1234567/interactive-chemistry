<script setup lang="ts">
import {
  TRANSITION_METAL_MELTING_POINTS,
  classifyGoldAlloyColor,
  goldCaratFromMassPercent
} from '~/utils/ch12Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('0')
const tabItems = [
  { label: '四大合金與 K 金調色', value: '0' },
  { label: '能帶理論與熔點趨勢', value: '1' }
]

type AlloyCategory = 'substitutional' | 'interstitial' | 'heterogeneous' | 'intermetallic'
const selectedAlloy = ref<AlloyCategory>('substitutional')

const ALLOY_CARDS: Record<AlloyCategory, { zh: string; en: string; rule: string; props: string; examples: string }> = {
  substitutional: {
    zh: '置換型合金（固溶體）',
    en: 'Substitutional Alloy',
    rule: '兩種金屬原子半徑相近（差異通常小於 15%）且鍵結相似，溶質隨機取代溶劑晶格位置。',
    props: '保留良好延展性，同時比純金屬更堅硬、耐磨。',
    examples: '14K/18K 金（Au–Ag–Cu）、黃銅（Cu–Zn）、青銅（Cu–Sn）、純銀 925（Ag–Cu）'
  },
  interstitial: {
    zh: '間隙型合金（固溶體）',
    en: 'Interstitial Alloy',
    rule: '溶質原子（常為非金屬如 C、N）半徑遠小於主體金屬，填入金屬原子之間的空隙並形成共價鍵。',
    props: '額外的方向性鍵結阻礙原子層滑動，使合金顯著變硬、強度提升，但延展性下降。',
    examples: '碳鋼（Fe 含最高 3% C）、不鏽鋼（Fe + 0.4% C + 18% Cr + 1% Ni，兼含置換與間隙）'
  },
  heterogeneous: {
    zh: '非均質合金',
    en: 'Heterogeneous Alloy',
    rule: '組成元素未均勻分散，而在微觀下分離成兩種以上具不同成分的固相。',
    props: '性質同時取決於成分與冷卻速率（快冷淬火與慢冷退火會得到截然不同的微結構）。',
    examples: '波來鐵（Pearlite：體心立方純鐵 Fe 與雪明碳鐵 Fe₃C 交替層狀相）'
  },
  intermetallic: {
    zh: '金屬間化合物',
    en: 'Intermetallic Compound',
    rule: '屬於具固定化學計量比的「化合物」而非混合物，不同原子在晶格中高度有序排列。',
    props: '高溫結構穩定性與熔點極佳，但往往比置換型合金更脆。',
    examples: 'Ni₃Al（噴射引擎渦輪）、Nb₃Sn（< 18 K MRI 超導磁鐵）、SmCo₅（強力永久磁鐵）、Cr₃Pt（刮鬍刀片鍍層）'
  }
}

// Interactive Au-Ag-Cu gold alloy color simulator
const auPct = ref(75)
const agShareOfRemainder = ref(50) // % of (100 - auPct) that is Ag; rest is Cu

const agPct = computed(() => Math.round(((100 - auPct.value) * agShareOfRemainder.value) / 100))
const cuPct = computed(() => Math.max(0, 100 - auPct.value - agPct.value))
const carat = computed(() => goldCaratFromMassPercent(auPct.value))
const goldColor = computed(() => classifyGoldAlloyColor(auPct.value, agPct.value, cuPct.value))

function setGoldPreset(au: number, agShare: number) {
  auPct.value = au
  agShareOfRemainder.value = agShare
  emit('complete')
}

// Tab 2: Band Theory (Li_n chain & Transition Metal Melting Points)
const liChainStage = ref<0 | 1 | 2 | 3>(3)
const LI_STAGES = [
  { label: 'Li (1 原子)', count: 1, desc: '單一鋰原子只有 1 個半滿的 2s 原子軌域（1 個價電子）。' },
  { label: 'Li₂ (2 原子)', count: 2, desc: '2 個 2s 軌域組合成 1 個填滿的鍵結 MO 與 1 個空的反鍵結 MO。' },
  { label: 'Li₄ (4 原子)', count: 4, desc: '形成 4 個分子軌域（下方 2 個填滿、上方 2 個空），能階間距縮小。' },
  { label: 'Li∞ (巨觀晶體)', count: 24, desc: '無數原子軌域重疊形成幾乎連續的「能帶（Band）」，半滿的能帶讓電子只需極微能量即可躍遷導電！' }
]

const highlightedGroup = ref(6) // Group 6 (Cr, Mo, W) peak!
const selectedMetalRow = computed(
  () => TRANSITION_METAL_MELTING_POINTS.find((m) => m.group === highlightedGroup.value) ?? TRANSITION_METAL_MELTING_POINTS[5]
)

// SVG coordinate helpers for melting point chart
const chartX = (group: number) => 42 + ((group - 1) / 11) * 296
const chartY = (kelvin: number) => 176 - (kelvin / 4000) * 146

const p4Path = computed(() =>
  TRANSITION_METAL_MELTING_POINTS.map((m, i) => `${i === 0 ? 'M' : 'L'}${chartX(m.group).toFixed(1)},${chartY(m.p4K).toFixed(1)}`).join(' ')
)
const p5Path = computed(() =>
  TRANSITION_METAL_MELTING_POINTS.map((m, i) => `${i === 0 ? 'M' : 'L'}${chartX(m.group).toFixed(1)},${chartY(m.p5K).toFixed(1)}`).join(' ')
)
const p6Path = computed(() =>
  TRANSITION_METAL_MELTING_POINTS.map((m, i) => `${i === 0 ? 'M' : 'L'}${chartX(m.group).toFixed(1)},${chartY(m.p6K).toFixed(1)}`).join(' ')
)

function resetLab() {
  selectedAlloy.value = 'substitutional'
  auPct.value = 75
  agShareOfRemainder.value = 50
  liChainStage.value = 3
  highlightedGroup.value = 6
}
</script>

<template>
  <section
    id="sec-alloys-band-theory"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 合金工程與金屬能帶
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          合金設計與金屬鍵結能帶理論
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetLab">
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 為什麼 24K 純金做不了戒台，而鎢（W）能撐住 3695 K 高溫？
      </div>
      純金太軟容易刮花變形，純鐵容易生鏽彎曲，因此人類幾乎所有金屬製品都使用<strong>合金（Alloys）</strong>——只要微調摻入的元素與比例，就能調出玫瑰金、白 K 金、不鏽鋼或 MRI 超導磁鐵。另一方面，簡單的「電子海模型」雖然能解釋金屬導電，卻無法解釋為什麼過渡金屬的熔點不是隨價電子數一直上升，而是在第 6 族（Cr、Mo、W）達到最高峰後反轉下降——這必須靠<strong>分子軌域能帶理論（Band Theory）</strong>才能解開！
    </div>

    <div class="mt-4">
      <UTabs v-model="activeTab" :items="tabItems" @update:model-value="emit('complete')" />
    </div>

    <!-- Tab 0: Alloys & Au-Ag-Cu Gold Karat Lab -->
    <div v-if="activeTab === '0'" class="mt-4 space-y-5">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <div class="lg:col-span-7 min-w-0 space-y-3">
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="cat in (['substitutional', 'interstitial', 'heterogeneous', 'intermetallic'] as AlloyCategory[])"
              :key="cat"
              size="xs"
              :color="selectedAlloy === cat ? 'primary' : 'neutral'"
              :variant="selectedAlloy === cat ? 'solid' : 'outline'"
              @click="selectedAlloy = cat; emit('complete')"
            >
              {{ ALLOY_CARDS[cat].zh.split('（')[0] }}
            </UButton>
          </div>
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-4 text-xs sm:text-sm space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <strong class="text-slate-900 dark:text-stone-100">{{ ALLOY_CARDS[selectedAlloy].zh }}</strong>
              <UBadge color="primary" variant="subtle" size="xs">{{ ALLOY_CARDS[selectedAlloy].en }}</UBadge>
            </div>
            <p class="text-slate-700 dark:text-stone-300"><strong>結構機制：</strong>{{ ALLOY_CARDS[selectedAlloy].rule }}</p>
            <p class="text-slate-700 dark:text-stone-300"><strong>材料特性：</strong>{{ ALLOY_CARDS[selectedAlloy].props }}</p>
            <p class="text-xs text-slate-500 dark:text-stone-400"><strong>代表應用：</strong>{{ ALLOY_CARDS[selectedAlloy].examples }}</p>
          </div>
        </div>

        <div class="lg:col-span-5 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3">
          <svg viewBox="0 0 280 150" class="w-full h-auto max-w-full select-none">
            <rect x="6" y="6" width="268" height="138" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" />
            <!-- Substitutional -->
            <g v-if="selectedAlloy === 'substitutional'">
              <g v-for="r in 3" :key="'sr-' + r">
                <circle
                  v-for="c in 6"
                  :key="'sc-' + c"
                  :cx="44 + (c - 1) * 38"
                  :cy="38 + (r - 1) * 36"
                  r="14"
                  :fill="(r === 1 && c === 3) || (r === 2 && c === 5) || (r === 3 && c === 2) ? '#cbd5e1' : '#eab308'"
                  stroke="var(--chem-svg-point-stroke)"
                  stroke-width="1.5"
                />
              </g>
              <text x="140" y="136" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11">大小相近的銀/銅原子隨機取代金原子位置</text>
            </g>
            <!-- Interstitial -->
            <g v-else-if="selectedAlloy === 'interstitial'">
              <g v-for="r in 3" :key="'ir-' + r">
                <circle
                  v-for="c in 6"
                  :key="'ic-' + c"
                  :cx="44 + (c - 1) * 38"
                  :cy="38 + (r - 1) * 36"
                  r="14"
                  fill="#b45309"
                  stroke="var(--chem-svg-point-stroke)"
                  stroke-width="1.5"
                />
              </g>
              <g fill="#334155" stroke="#ffffff" stroke-width="1.2">
                <circle cx="63" cy="56" r="5.5" />
                <circle cx="139" cy="56" r="5.5" />
                <circle cx="177" cy="92" r="5.5" />
                <circle cx="101" cy="92" r="5.5" />
              </g>
              <text x="140" y="136" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11">體積小的碳原子填入鐵原子間隙，阻礙滑動變硬</text>
            </g>
            <!-- Heterogeneous -->
            <g v-else-if="selectedAlloy === 'heterogeneous'">
              <rect x="24" y="22" width="112" height="92" rx="6" fill="var(--chem-svg-area-amber)" />
              <rect x="144" y="22" width="112" height="92" rx="6" fill="var(--chem-svg-area-teal)" />
              <text x="80" y="66" text-anchor="middle" fill="var(--chem-svg-amber-text)" font-size="12" font-weight="700">相區 A：純鐵</text>
              <text x="80" y="84" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11">BCC Fe</text>
              <text x="200" y="66" text-anchor="middle" fill="var(--chem-svg-teal-text)" font-size="12" font-weight="700">相區 B：雪明碳鐵</text>
              <text x="200" y="84" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11">Fe₃C</text>
              <text x="140" y="136" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11">微觀下分成兩個獨立相區（波來鐵）</text>
            </g>
            <!-- Intermetallic -->
            <g v-else>
              <g v-for="r in 3" :key="'mr-' + r">
                <circle
                  v-for="c in 6"
                  :key="'mc-' + c"
                  :cx="44 + (c - 1) * 38"
                  :cy="38 + (r - 1) * 36"
                  r="14"
                  :fill="(r + c) % 2 === 0 ? '#0d9488' : '#6366f1'"
                  stroke="var(--chem-svg-point-stroke)"
                  stroke-width="1.5"
                />
              </g>
              <text x="140" y="136" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11">不同金屬依固定比例高度有序排列（如 Ni₃Al）</text>
            </g>
          </svg>
        </div>
      </div>

      <!-- Gold Karat & Color Mixer -->
      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
              Au–Ag–Cu 置換型 K 金調色盤（純金 = 24K）
            </h3>
            <p class="text-xs text-slate-500 dark:text-stone-400">
              Au、Ag、Cu 同為 FCC 晶格且半徑相近，幾乎能以任意比例混合調出各種珠寶色澤。
            </p>
          </div>
          <div class="flex flex-wrap gap-1.5">
            <UButton size="xs" variant="soft" color="secondary" @click="setGoldPreset(75, 50)">18K 黃金</UButton>
            <UButton size="xs" variant="soft" color="error" @click="setGoldPreset(58, 12)">14K 玫瑰金</UButton>
            <UButton size="xs" variant="soft" color="success" @click="setGoldPreset(75, 92)">18K 青金</UButton>
            <UButton size="xs" variant="soft" color="neutral" @click="setGoldPreset(30, 95)">銀白合金</UButton>
          </div>
        </div>

        <div class="mt-3 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div class="lg:col-span-7 min-w-0 space-y-3 text-xs sm:text-sm">
            <div>
              <div class="flex justify-between mb-1">
                <span>含金量（mass% Au）</span>
                <span class="font-mono font-semibold text-amber-700 dark:text-amber-400">{{ auPct }}%（{{ carat.toFixed(1) }}K）</span>
              </div>
              <input v-model.number="auPct" type="range" min="10" max="100" step="1" class="chem-slider-amber" @input="emit('complete')" />
            </div>
            <div>
              <div class="flex justify-between mb-1">
                <span>其餘金屬中「銀（Ag）vs. 銅（Cu）」比例</span>
                <span class="font-mono text-slate-700 dark:text-stone-300">Ag {{ agPct }}% / Cu {{ cuPct }}%</span>
              </div>
              <input v-model.number="agShareOfRemainder" type="range" min="0" max="100" step="2" class="chem-slider" @input="emit('complete')" />
            </div>
          </div>

          <div class="lg:col-span-5 min-w-0 flex items-center gap-3 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3">
            <div
              class="h-14 w-14 shrink-0 rounded-full border-2 border-stone-300 dark:border-stone-600 shadow-inner"
              :style="{ backgroundColor: goldColor.hex }"
            />
            <div class="min-w-0">
              <div class="text-sm font-bold text-slate-900 dark:text-stone-100">{{ goldColor.labelZh }}</div>
              <div class="text-xs text-slate-500 dark:text-stone-400">{{ goldColor.labelEn }}</div>
              <div class="mt-1 text-xs font-mono text-teal-700 dark:text-teal-400">
                Au {{ auPct }}% · Ag {{ agPct }}% · Cu {{ cuPct }}%
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Tab 1: Band Theory & Transition Metal Melting Points -->
    <div v-else class="mt-4 space-y-5">
      <!-- Li_n band formation -->
      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
            從離散分子軌域到連續能帶（Li → Li₂ → Li₄ → Li∞）
          </h3>
          <div class="flex flex-wrap gap-1.5">
            <UButton
              v-for="(st, idx) in LI_STAGES"
              :key="st.label"
              size="xs"
              :color="liChainStage === idx ? 'primary' : 'neutral'"
              :variant="liChainStage === idx ? 'solid' : 'outline'"
              @click="liChainStage = idx as 0 | 1 | 2 | 3; emit('complete')"
            >
              {{ st.label }}
            </UButton>
          </div>
        </div>

        <div class="mt-3 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div class="lg:col-span-6 min-w-0">
            <svg viewBox="0 0 320 140" class="w-full h-auto max-w-full select-none">
              <rect x="6" y="6" width="308" height="128" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" />
              <line x1="36" y1="118" x2="36" y2="22" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
              <text x="20" y="72" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11" transform="rotate(-90 20 72)">能量 Energy</text>

              <!-- Draw MO levels or continuous band -->
              <g v-if="liChainStage < 3">
                <g v-for="k in LI_STAGES[liChainStage].count" :key="k">
                  <line
                    x1="110"
                    :y1="108 - ((k - 0.5) / LI_STAGES[liChainStage].count) * 76"
                    x2="210"
                    :y2="108 - ((k - 0.5) / LI_STAGES[liChainStage].count) * 76"
                    :stroke="k <= Math.ceil(LI_STAGES[liChainStage].count / 2) ? '#0d9488' : '#f43f5e'"
                    stroke-width="3"
                  />
                </g>
              </g>
              <g v-else>
                <rect x="115" y="70" width="90" height="40" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="1.5" />
                <rect x="115" y="30" width="90" height="40" fill="var(--chem-svg-area-rose)" stroke="#f43f5e" stroke-width="1.5" />
                <text x="160" y="94" text-anchor="middle" fill="var(--chem-svg-teal-text)" font-size="11" font-weight="700">填滿 MOs（鍵結）</text>
                <text x="160" y="54" text-anchor="middle" fill="var(--chem-svg-rose-text)" font-size="11" font-weight="700">空 MOs（反鍵結）</text>
              </g>
              <text x="260" y="40" text-anchor="middle" fill="var(--chem-svg-rose-text)" font-size="10">最強反鍵結</text>
              <text x="260" y="108" text-anchor="middle" fill="var(--chem-svg-teal-text)" font-size="10">最強鍵結</text>
            </svg>
          </div>
          <div class="lg:col-span-6 min-w-0 text-xs sm:text-sm text-slate-700 dark:text-stone-300 leading-relaxed space-y-2">
            <p>{{ LI_STAGES[liChainStage].desc }}</p>
            <p class="text-xs text-slate-500 dark:text-stone-400">
              在真實金屬（如 Mg、Ni）中，s、p、d 能帶彼此重疊，使能帶永遠處於「部分填充」狀態，因此只要施加微小電壓或熱能，電子就能輕易進入緊鄰的空能階自由移動。
            </p>
          </div>
        </div>
      </div>

      <!-- Transition Metal Melting Point Curve -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 360 205" class="w-full h-auto max-w-full select-none">
            <rect x="6" y="6" width="348" height="193" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" />
            <!-- Grid & Axes -->
            <g stroke="var(--chem-svg-grid)" stroke-width="1">
              <line v-for="k in [1000, 2000, 3000, 4000]" :key="k" x1="42" :y1="chartY(k)" x2="342" :y2="chartY(k)" />
            </g>
            <line x1="42" y1="176" x2="342" y2="176" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line x1="42" y1="24" x2="42" y2="176" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <text v-for="k in [0, 1000, 2000, 3000, 4000]" :key="'yl-' + k" x="37" :y="chartY(k) + 4" text-anchor="end" fill="var(--chem-svg-muted)" font-size="10">{{ k }}</text>
            <text v-for="g in [1, 2, 4, 6, 8, 10, 12]" :key="'xl-' + g" :x="chartX(g)" y="191" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="10">G{{ g }}</text>

            <!-- Highlighted vertical guide -->
            <line :x1="chartX(highlightedGroup)" y1="26" :x2="chartX(highlightedGroup)" y2="176" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4 3" />

            <!-- Curves -->
            <path :d="p4Path" fill="none" stroke="#0d9488" stroke-width="2.2" />
            <path :d="p5Path" fill="none" stroke="#6366f1" stroke-width="2.2" />
            <path :d="p6Path" fill="none" stroke="#e11d48" stroke-width="2.5" />

            <!-- Active points -->
            <circle :cx="chartX(selectedMetalRow.group)" :cy="chartY(selectedMetalRow.p4K)" r="4.5" fill="#0d9488" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
            <circle :cx="chartX(selectedMetalRow.group)" :cy="chartY(selectedMetalRow.p5K)" r="4.5" fill="#6366f1" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
            <circle :cx="chartX(selectedMetalRow.group)" :cy="chartY(selectedMetalRow.p6K)" r="5" fill="#e11d48" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />

            <!-- Legend -->
            <g font-size="10" font-weight="600">
              <text x="52" y="34" fill="#e11d48">● 第6週期 (Cs–Hg)</text>
              <text x="155" y="34" fill="#6366f1">● 第5週期 (Rb–Cd)</text>
              <text x="255" y="34" fill="#0d9488">● 第4週期 (K–Zn)</text>
            </g>
          </svg>
        </div>

        <div class="lg:col-span-5 min-w-0 space-y-3 text-xs sm:text-sm">
          <div>
            <div class="flex justify-between mb-1">
              <span class="font-medium text-slate-700 dark:text-stone-300">檢視週期表族別（Group）</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-400">第 {{ highlightedGroup }} 族</span>
            </div>
            <input v-model.number="highlightedGroup" type="range" min="1" max="12" step="1" class="chem-slider-amber" @input="emit('complete')" />
          </div>

          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-3.5 space-y-1.5">
            <div class="flex justify-between">
              <span>第 4 週期 <strong>{{ selectedMetalRow.p4Symbol }}</strong></span>
              <span class="font-mono text-teal-700 dark:text-teal-400">{{ selectedMetalRow.p4K }} K</span>
            </div>
            <div class="flex justify-between">
              <span>第 5 週期 <strong>{{ selectedMetalRow.p5Symbol }}</strong></span>
              <span class="font-mono text-indigo-700 dark:text-indigo-400">{{ selectedMetalRow.p5K }} K</span>
            </div>
            <div class="flex justify-between">
              <span>第 6 週期 <strong>{{ selectedMetalRow.p6Symbol }}</strong></span>
              <span class="font-mono text-rose-700 dark:text-rose-400">{{ selectedMetalRow.p6K }} K</span>
            </div>
          </div>

          <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
            <strong>趨勢解析：</strong>從第 1 族到第 6 族（Cr、Mo、W），價電子陸續填入<strong>鍵結分子軌域</strong>，金屬鍵越來越強、熔點飆升；過了中間（第 7–12 族）後，新增電子開始填入<strong>反鍵結分子軌域</strong>，削弱金屬鍵，因此熔點一路回落（至 Zn、Cd、Hg 最低）。
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
