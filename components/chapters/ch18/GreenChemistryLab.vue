<script setup lang="ts">
import {
  GREEN_PRINCIPLES,
  SCCO2_KINETICS_DATA,
  calcAtomEconomy,
  type GreenCategory
} from '~/utils/ch18Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeCategory = ref<GreenCategory>('all')
const activeTab = ref('styrene')
const choiceAnswers = ref<Record<string, 'a' | 'b'>>({})

const filteredPrinciples = computed(() =>
  activeCategory.value === 'all'
    ? GREEN_PRINCIPLES
    : GREEN_PRINCIPLES.filter(p => p.category === activeCategory.value)
)

const tabs = [
  { label: '苯乙烯製程', value: 'styrene' },
  { label: '超臨界 scCO₂', value: 'scco2' },
  { label: '對苯二酚與點擊反應', value: 'click' },
  { label: '綠色抉擇挑戰', value: 'quiz' }
]

const styreneOldAE = computed(() => calcAtomEconomy(104.15, 78.11 + 28.05))
const styreneNewAE = computed(() => calcAtomEconomy(104.15, 92.14 + 32.04))

// SVG kinetics chart for scCO2 vs CH2Cl2 (viewBox 0 0 420 180)
const kX = (t: number) => 44 + (Math.min(10, t) / 10) * 280 + (t > 10 ? 45 : 0)
const kY = (conv: number) => 150 - (conv / 100) * 120

const scPath = computed(() =>
  SCCO2_KINETICS_DATA.map((d, i) => `${i === 0 ? 'M' : 'L'} ${kX(d.timeH).toFixed(1)} ${kY(d.scCO2).toFixed(1)}`).join(' ')
)
const chPath = computed(() =>
  SCCO2_KINETICS_DATA.map((d, i) => `${i === 0 ? 'M' : 'L'} ${kX(d.timeH).toFixed(1)} ${kY(d.ch2cl2).toFixed(1)}`).join(' ')
)

const greenChoices = [
  {
    id: 'bv',
    prompt: 'Baeyer–Villiger 氧化反應（酮 → 內酯）',
    optA: '使用 mCPBA（易爆且產生大量副產物廢料）',
    optB: '使用 H₂O₂ + 可回收錫觸媒（副產物為水）',
    best: 'b' as const,
    why: '過氧化氫副產物只有 H₂O，且大幅降低爆炸風險與廢棄物，同時符合預防廢物、低毒合成、催化劑與本質安全原則。'
  },
  {
    id: 'pu',
    prompt: '聚氨酯單體合成路線',
    optA: '使用胺類與 CO₂ 反應（副產物 H₂O）',
    optB: '使用胺類與劇毒光氣 COCl₂ 反應（副產物 HCl）',
    best: 'a' as const,
    why: '改用無毒且來源豐富的 CO₂ 取代劇毒光氣，並避免產生具腐蝕性的 HCl 副產物。'
  },
  {
    id: 'feed',
    prompt: '化學品原料與溶劑選擇',
    optA: '石油原料 + 甲苯溶劑 + 800 K 無催化',
    optB: '玉米殼生質原料 + 水／scCO₂ + 600 K 催化',
    best: 'b' as const,
    why: '同時滿足可再生原料、更安全溶劑、催化劑與節能降溫等綠色化學核心精神。'
  }
]

function notify() {
  emit('complete')
}

function pickChoice(id: string, opt: 'a' | 'b') {
  choiceAnswers.value[id] = opt
  notify()
}
</script>

<template>
  <section
    id="sec-green-chemistry"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          互動實驗 9 · 綠色化學與永續設計
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          綠色化學 12 原則與原子經濟性
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        label="重設篩選"
        @click="activeCategory = 'all'; activeTab = 'styrene'"
      />
    </div>

    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
        背景故事 · 與其花大錢清理毒廢水，不如一開始就不要製造出來！
      </div>
      地球在物質層面上幾乎是一個<strong>封閉系統</strong>（交換能量但幾乎不交換物質）。綠色化學（Green Chemistry）的核心思維不是「怎麼把污染藏起來」，而是從分子設計、催化劑與溶劑的第一步就兼顧人類健康與環境永續——追求更高的<strong>原子經濟性（Atom Economy）</strong>、更低的毒性與更少的能耗。
    </div>

    <!-- 12 Principles filterable grid -->
    <div class="space-y-3">
      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :variant="activeCategory === 'all' ? 'solid' : 'soft'" color="neutral" label="全部 12 原則" @click="activeCategory = 'all'; notify()" />
        <UButton size="xs" :variant="activeCategory === 'waste' ? 'solid' : 'soft'" color="primary" label="減廢與原子經濟" @click="activeCategory = 'waste'; notify()" />
        <UButton size="xs" :variant="activeCategory === 'safety' ? 'solid' : 'soft'" color="error" label="低毒與本質安全" @click="activeCategory = 'safety'; notify()" />
        <UButton size="xs" :variant="activeCategory === 'energy' ? 'solid' : 'soft'" color="secondary" label="節能與催化" @click="activeCategory = 'energy'; notify()" />
        <UButton size="xs" :variant="activeCategory === 'lifecycle' ? 'solid' : 'soft'" color="success" label="再生／降解／監測" @click="activeCategory = 'lifecycle'; notify()" />
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        <div
          v-for="p in filteredPrinciples"
          :key="p.number"
          class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-3 space-y-1"
        >
          <div class="flex items-center gap-2">
            <UBadge color="success" variant="subtle" size="xs">{{ p.number }}</UBadge>
            <span class="text-xs sm:text-sm font-bold text-slate-900 dark:text-stone-100">{{ p.titleZh }}</span>
          </div>
          <div class="text-[11px] font-medium text-slate-500 dark:text-stone-400">{{ p.titleEn }}</div>
          <p class="text-xs text-slate-600 dark:text-stone-300 leading-relaxed">{{ p.summary }}</p>
        </div>
      </div>
    </div>

    <!-- Case Studies Tabs -->
    <UTabs v-model="activeTab" :items="tabs" class="w-full" @update:model-value="notify">
      <template #content="{ item }">
        <div v-if="item.value === 'styrene'" class="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-3">
          <div class="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/40 dark:bg-rose-950/20 p-4 space-y-2 text-xs">
            <div class="font-bold text-rose-800 dark:text-rose-300 text-sm">傳統二步法（苯 + 乙烯）</div>
            <div class="font-mono text-slate-700 dark:text-stone-300">
              C₆H₆ + C₂H₄ → C₆H₅CH₂CH₃ → C₆H₅CH=CH₂ + H₂
            </div>
            <ul class="list-disc pl-4 space-y-1 text-slate-600 dark:text-stone-400">
              <li>原料<strong>苯為已知致癌物</strong>，且成本較高</li>
              <li>需兩步反應與高溫蒸氣，能耗高</li>
              <li>單就反應式原子經濟性約 {{ styreneOldAE.toFixed(1) }}%（未計副反應損耗）</li>
            </ul>
          </div>
          <div class="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/20 p-4 space-y-2 text-xs">
            <div class="font-bold text-emerald-800 dark:text-emerald-300 text-sm">綠色一步催化法（甲苯 + 甲醇）</div>
            <div class="font-mono text-slate-700 dark:text-stone-300">
              C₆H₅CH₃ + CH₃OH —(鹼性觸媒)→ C₆H₅CH=CH₂ + H₂ + H₂O
            </div>
            <ul class="list-disc pl-4 space-y-1 text-slate-600 dark:text-stone-400">
              <li>以毒性較低的甲苯取代致癌苯</li>
              <li>甲醇可來自生質（可再生原料），副產物 H₂ 可回收作為燃料</li>
              <li>步驟減半且能耗更低（原子經濟性約 {{ styreneNewAE.toFixed(1) }}%）</li>
            </ul>
          </div>
        </div>

        <div v-else-if="item.value === 'scco2'" class="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-3 items-start">
          <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
            <div class="text-xs font-semibold text-slate-700 dark:text-stone-300 mb-1">
              銥觸媒氫化反應轉化率比較：超臨界 CO₂ vs 二氯甲烷（CH₂Cl₂）
            </div>
            <svg viewBox="0 0 420 180" class="w-full h-auto max-w-full select-none" aria-label="超臨界二氧化碳與二氯甲烷反應速率比較圖">
              <line x1="44" y1="26" x2="44" y2="150" stroke="var(--chem-svg-axis)" stroke-width="1.4" />
              <line x1="44" y1="150" x2="385" y2="150" stroke="var(--chem-svg-axis)" stroke-width="1.4" />
              <g v-for="c in [0, 20, 40, 60, 80, 100]" :key="c">
                <line x1="44" :y1="kY(c)" x2="385" :y2="kY(c)" stroke="var(--chem-svg-grid)" stroke-width="1" />
                <text x="38" :y="kY(c) + 3" text-anchor="end" font-size="10" fill="var(--chem-svg-muted)">{{ c }}%</text>
              </g>
              <g v-for="t in [0, 2, 4, 6, 8, 10]" :key="t">
                <text :x="kX(t)" y="164" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">{{ t }}</text>
              </g>
              <text :x="kX(24)" y="164" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">24 h</text>
              <text x="215" y="177" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">反應時間 (h)</text>
              <path :d="scPath" fill="none" stroke="#059669" stroke-width="2.6" />
              <path :d="chPath" fill="none" stroke="#d97706" stroke-width="2.4" stroke-dasharray="5 3" />
              <text :x="kX(2.5)" :y="kY(95)" font-size="10.5" font-weight="700" fill="var(--chem-svg-emerald-text)">scCO₂（~1 h 達 99%）</text>
              <text :x="kX(4.8)" :y="kY(62)" font-size="10.5" font-weight="700" fill="var(--chem-svg-amber-text)">CH₂Cl₂（~24 h 達 98%）</text>
            </svg>
          </div>
          <div class="lg:col-span-5 min-w-0 space-y-2 text-xs text-slate-600 dark:text-stone-400">
            <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4 bg-white dark:bg-stone-900 space-y-2">
              <div class="text-sm font-bold text-slate-900 dark:text-stone-100">為什麼超臨界流體更綠色？</div>
              <p>超臨界流體（如 <strong>scCO₂</strong> 與 <strong>scH₂O</strong>）同時具備氣體的擴散性與液體的溶解能力，能取代具揮發性、毒性或含氯的傳統有機溶劑（如 CH₂Cl₂ 或 CFCs）。</p>
              <p>圖中可清楚看見，在 scCO₂ 溶劑中反應速率快了超過 20 倍，既減少有毒溶劑外洩，也大幅節省反應時間與能耗。</p>
            </div>
          </div>
        </div>

        <div v-else-if="item.value === 'click'" class="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-3 text-xs">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4 bg-white dark:bg-stone-900 space-y-2">
            <div class="text-sm font-bold text-slate-900 dark:text-stone-100">對苯二酚（Hydroquinone）製程升級</div>
            <p class="text-slate-600 dark:text-stone-400 leading-relaxed">
              傳統合成需消耗大量 MnO₂、H₂SO₄、Fe 與 HCl，產生難以處理的 <code>(NH₄)₂SO₄</code>、<code>MnSO₄</code> 與 <code>FeCl₂</code> 廢鹽。
              新製程則改用過氧化氫（H₂O₂），並將反應副產物（苯酚與丙酮）<strong>分離後循環回到起始原料</strong>，僅有少量 O 與 H（相當於水）未進入最終產物，原子經濟性大幅躍升。
            </p>
          </div>
          <div class="rounded-xl border border-emerald-200 dark:border-emerald-900/60 p-4 bg-emerald-50/40 dark:bg-emerald-950/20 space-y-2">
            <div class="text-sm font-bold text-emerald-800 dark:text-emerald-300">點擊反應（Click Reaction）— 100% 原子經濟典範</div>
            <div class="font-mono text-slate-800 dark:text-stone-200 bg-white dark:bg-stone-900 rounded-lg p-2 border border-stone-200 dark:border-stone-800">
              有機疊氮化物 (R₁–N₃) + 炔類 (HC≡C–R₂) —(Cu(I), 常溫)→ 三唑環單一產物
            </div>
            <p class="text-slate-600 dark:text-stone-400 leading-relaxed">
              於<strong>常溫</strong>下以銅(I)催化，幾乎達到 <strong>100% 實際產率</strong>且<strong>零副產物</strong>，所有反應物原子全部整合進目標分子中。
            </p>
          </div>
        </div>

        <div v-else class="space-y-3 pt-3">
          <div
            v-for="q in greenChoices"
            :key="q.id"
            class="rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-2.5 bg-stone-50/40 dark:bg-stone-800/40"
          >
            <div class="text-sm font-bold text-slate-900 dark:text-stone-100">{{ q.prompt }}</div>
            <div class="flex flex-wrap gap-2">
              <UButton
                size="xs"
                :variant="choiceAnswers[q.id] === 'a' ? 'solid' : 'outline'"
                :color="choiceAnswers[q.id] === 'a' ? (q.best === 'a' ? 'success' : 'error') : 'neutral'"
                :label="`A. ${q.optA}`"
                @click="pickChoice(q.id, 'a')"
              />
              <UButton
                size="xs"
                :variant="choiceAnswers[q.id] === 'b' ? 'solid' : 'outline'"
                :color="choiceAnswers[q.id] === 'b' ? (q.best === 'b' ? 'success' : 'error') : 'neutral'"
                :label="`B. ${q.optB}`"
                @click="pickChoice(q.id, 'b')"
              />
            </div>
            <div v-if="choiceAnswers[q.id]" class="text-xs text-slate-700 dark:text-stone-300 bg-white dark:bg-stone-900 rounded-lg p-2.5 border border-stone-200 dark:border-stone-800">
              <strong :class="choiceAnswers[q.id] === q.best ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'">
                {{ choiceAnswers[q.id] === q.best ? '選擇正確！' : '再想一想：' }}
              </strong>
              {{ q.why }}
            </div>
          </div>
        </div>
      </template>
    </UTabs>
  </section>
</template>
