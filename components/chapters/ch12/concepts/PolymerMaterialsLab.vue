<script setup lang="ts">
import { POLYETHENE_CRYSTALLINITY_DATA, interpolatePolyetheneProperties } from '~/utils/ch12Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('0')
const tabItems = [
  { label: '塑膠分類與聚合反應', value: '0' },
  { label: '結晶度與硫化交聯調控', value: '1' }
]

interface RecycleCode {
  code: number
  abbr: string
  nameZh: string
  reaction: '加成聚合' | '縮合聚合' | '混合／其他'
  uses: string
}

const RECYCLE_CODES: RecycleCode[] = [
  { code: 1, abbr: 'PET / PETE', nameZh: '聚對苯二甲酸乙二酯', reaction: '縮合聚合', uses: '寶特瓶、聚酯纖維衣料' },
  { code: 2, abbr: 'HDPE', nameZh: '高密度聚乙烯', reaction: '加成聚合', uses: '牛奶瓶、清潔劑瓶、水管' },
  { code: 3, abbr: 'PVC', nameZh: '聚氯乙烯', reaction: '加成聚合', uses: '排水管件、電線絕緣包覆' },
  { code: 4, abbr: 'LDPE', nameZh: '低密度聚乙烯', reaction: '加成聚合', uses: '塑膠袋、保鮮膜、軟管' },
  { code: 5, abbr: 'PP', nameZh: '聚丙烯', reaction: '加成聚合', uses: '微波餐盒、汽車保險桿、排汗纖維' },
  { code: 6, abbr: 'PS', nameZh: '聚苯乙烯', reaction: '加成聚合', uses: '免洗餐具、保麗龍隔熱材' }
]

const polymerRxnType = ref<'addition' | 'condensation'>('addition')

// Tab 1: Crystallinity & Cross-linking sliders
const crystallinityPct = ref(70)
const crosslinkPct = ref(5) // 0 = natural sticky rubber, 5 = elastic tire, 25 = rigid thermoset

const peProps = computed(() => interpolatePolyetheneProperties(crystallinityPct.value))

const rubberState = computed(() => {
  if (crosslinkPct.value === 0) {
    return {
      label: '未硫化天然橡膠（0% 交聯）',
      desc: '聚異戊二烯長鏈彼此容易滑動，質地過軟、遇熱發黏且易氧化降解。',
      badge: 'neutral' as const
    }
  }
  if (crosslinkPct.value <= 8) {
    return {
      label: `彈性硫化橡膠（約 ${crosslinkPct.value}% 硫橋交聯）`,
      desc: '約 5% 雙鍵形成硫–硫交聯橋鍵，拉伸時能防止長鏈滑脫、放手即彈回原狀，適合輪胎與彈性體！',
      badge: 'success' as const
    }
  }
  return {
    label: `高度交聯硬質熱固性樹脂（${crosslinkPct.value}% 交聯）`,
    desc: '大量交聯將長鏈緊密鎖死成剛性三維網，失去彈性、變硬且受熱無法重新熔融塑形（如電木、硬橡膠）。',
    badge: 'error' as const
  }
})

// Chart helpers for PE crystallinity vs melting point
const peX = (c: number) => 42 + ((c - 55) / 30) * 260
const peY = (mp: number) => 145 - ((mp - 105) / 32) * 110
const peCurvePath = computed(() =>
  POLYETHENE_CRYSTALLINITY_DATA.map((p, i) => `${i === 0 ? 'M' : 'L'}${peX(p.crystallinityPct).toFixed(1)},${peY(p.meltingPointC).toFixed(1)}`).join(' ')
)

function resetLab() {
  polymerRxnType.value = 'addition'
  crystallinityPct.value = 70
  crosslinkPct.value = 5
}
</script>

<template>
  <section
    id="sec-polymer-materials"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 高分子與軟物質材料
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          高分子聚合物：聚合反應、結晶度與硫化交聯
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetLab">
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 都是「聚乙烯」，為何保鮮膜柔軟、牛奶瓶卻堅硬？
      </div>
      <strong>高分子聚合物（Polymers）</strong>是由成千上萬個小分子<strong>單體（Monomers）</strong>串聯而成的巨分子長鏈（分子量常達 10⁴–10⁶ u）。同樣由乙烯聚合而成，帶許多支鏈的 <strong>LDPE</strong> 只能軟軟地當保鮮膜，而幾乎無支鏈的 <strong>HDPE</strong> 卻能做成堅硬耐壓的牛奶瓶與水管；1839 年固特異（Goodyear）更意外發現，在天然橡膠裡加硫加熱（<strong>硫化交聯</strong>），就能把軟黏的樹膠變成強韌彈性的汽車輪胎！
    </div>

    <div class="mt-4">
      <UTabs v-model="activeTab" :items="tabItems" @update:model-value="emit('complete')" />
    </div>

    <!-- Tab 0: Addition vs Condensation + Recycling codes -->
    <div v-if="activeTab === '0'" class="mt-4 space-y-5">
      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
            兩大聚合機制對比：加成聚合 vs. 縮合聚合
          </h3>
          <div class="flex flex-wrap gap-2">
            <UButton size="xs" :color="polymerRxnType === 'addition' ? 'primary' : 'neutral'" :variant="polymerRxnType === 'addition' ? 'solid' : 'outline'" @click="polymerRxnType = 'addition'; emit('complete')">
              加成聚合（如聚乙烯）
            </UButton>
            <UButton size="xs" :color="polymerRxnType === 'condensation' ? 'secondary' : 'neutral'" :variant="polymerRxnType === 'condensation' ? 'solid' : 'outline'" @click="polymerRxnType = 'condensation'; emit('complete')">
              縮合聚合（如耐綸 6,6）
            </UButton>
          </div>
        </div>

        <div class="mt-3 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div class="lg:col-span-6 min-w-0">
            <svg viewBox="0 0 340 130" class="w-full h-auto max-w-full select-none">
              <rect x="6" y="6" width="328" height="118" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" />
              <g v-if="polymerRxnType === 'addition'">
                <text x="86" y="54" text-anchor="middle" fill="var(--chem-svg-teal-text)" font-size="13" font-weight="700">n CH₂=CH₂</text>
                <text x="86" y="74" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11">乙烯單體（打開 π 鍵）</text>
                <text x="165" y="56" text-anchor="middle" fill="var(--chem-svg-axis)" font-size="16" font-weight="700">→</text>
                <text x="252" y="54" text-anchor="middle" fill="var(--chem-svg-emerald-text)" font-size="13" font-weight="700">—[CH₂—CH₂]ₙ—</text>
                <text x="252" y="74" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11">100% 原子進入主鏈，無副產物</text>
                <text x="170" y="108" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11">同類實例：PP、PVC、PS、鐵氟龍（PTFE）</text>
              </g>
              <g v-else>
                <text x="95" y="46" text-anchor="middle" fill="var(--chem-svg-amber-text)" font-size="11" font-weight="700">H₂N-(CH₂)₆-NH₂</text>
                <text x="95" y="64" text-anchor="middle" fill="var(--chem-svg-teal-text)" font-size="11" font-weight="700">+ HOOC-(CH₂)₄-COOH</text>
                <text x="182" y="56" text-anchor="middle" fill="var(--chem-svg-axis)" font-size="16" font-weight="700">→</text>
                <text x="260" y="48" text-anchor="middle" fill="var(--chem-svg-emerald-text)" font-size="12" font-weight="700">耐綸 6,6 共聚物</text>
                <text x="260" y="68" text-anchor="middle" fill="var(--chem-svg-rose-text)" font-size="12" font-weight="700">+ 2n H₂O ↑</text>
                <text x="170" y="108" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11">主鏈含 N 或 O 原子，每接一段就脫去小分子（如 H₂O）</text>
              </g>
            </svg>
          </div>
          <div class="lg:col-span-6 min-w-0 text-xs sm:text-sm text-slate-700 dark:text-stone-300 leading-relaxed space-y-1.5">
            <p><strong>熱塑性塑膠（Thermoplastics）</strong>：獨立長鏈構成，加熱軟化可重複塑形回收（如 PE、PP、PET）。</p>
            <p><strong>熱固性塑膠（Thermosets）</strong>：加熱形成不可逆化學交聯，成型後無法再熔融重塑（如硫化橡膠、聚氨酯泡棉、電木）。</p>
            <p><strong>彈性體（Elastomers）</strong>：受拉伸變形後，外力移除可彈回原狀的橡膠類材料。</p>
          </div>
        </div>
      </div>

      <div class="w-full overflow-x-auto">
        <table class="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr class="border-b border-stone-200 dark:border-stone-700 text-slate-500 dark:text-stone-400">
              <th class="py-2 px-3">回收編號</th>
              <th class="py-2 px-3">縮寫</th>
              <th class="py-2 px-3">高分子名稱</th>
              <th class="py-2 px-3">聚合方式</th>
              <th class="py-2 px-3">日常用途</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="rc in RECYCLE_CODES" :key="rc.code" class="border-b border-stone-100 dark:border-stone-800/80">
              <td class="py-2 px-3 font-mono font-bold text-teal-700 dark:text-teal-400">#{{ rc.code }}</td>
              <td class="py-2 px-3 font-semibold text-slate-900 dark:text-stone-100">{{ rc.abbr }}</td>
              <td class="py-2 px-3 text-slate-700 dark:text-stone-300">{{ rc.nameZh }}</td>
              <td class="py-2 px-3">
                <UBadge :color="rc.reaction === '加成聚合' ? 'primary' : 'secondary'" variant="subtle" size="xs">{{ rc.reaction }}</UBadge>
              </td>
              <td class="py-2 px-3 text-slate-600 dark:text-stone-400">{{ rc.uses }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Tab 1: Crystallinity & Vulcanization -->
    <div v-else class="mt-4 space-y-5">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
        <div class="lg:col-span-6 min-w-0 space-y-3 text-xs sm:text-sm">
          <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
            聚乙烯結晶度（Degree of Crystallinity）調控
          </h3>
          <div>
            <div class="flex justify-between mb-1">
              <span>結晶度（LDPE 較低 → HDPE 較高）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-400">{{ crystallinityPct }}%</span>
            </div>
            <input v-model.number="crystallinityPct" type="range" min="55" max="85" step="1" class="chem-slider" @input="emit('complete')" />
          </div>

          <div class="grid grid-cols-2 gap-2.5">
            <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="text-xs text-slate-500 dark:text-stone-400">熔點</div>
              <div class="font-mono font-bold text-teal-700 dark:text-teal-400">{{ peProps.meltingPointC.toFixed(1) }} °C</div>
            </div>
            <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="text-xs text-slate-500 dark:text-stone-400">密度</div>
              <div class="font-mono font-bold text-emerald-700 dark:text-emerald-400">{{ peProps.densityGPerCm3.toFixed(3) }} g/cm³</div>
            </div>
            <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="text-xs text-slate-500 dark:text-stone-400">剛性指標（Stiffness）</div>
              <div class="font-mono font-bold text-amber-700 dark:text-amber-400">{{ Math.round(peProps.stiffnessPa) }} Pa</div>
            </div>
            <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="text-xs text-slate-500 dark:text-stone-400">降伏應力（Yield Stress）</div>
              <div class="font-mono font-bold text-rose-700 dark:text-rose-400">{{ peProps.yieldStressMpa.toFixed(1) }} MPa</div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3">
          <svg viewBox="0 0 330 170" class="w-full h-auto max-w-full select-none">
            <rect x="6" y="6" width="318" height="158" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" />
            <line x1="42" y1="145" x2="306" y2="145" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line x1="42" y1="26" x2="42" y2="145" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <path :d="peCurvePath" fill="none" stroke="#0d9488" stroke-width="2.5" />
            <circle :cx="peX(crystallinityPct)" :cy="peY(peProps.meltingPointC)" r="5.5" fill="#d97706" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
            <text x="42" y="160" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="10">55%</text>
            <text x="172" y="160" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="10">結晶度 70%</text>
            <text x="302" y="160" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="10">85%</text>
            <text x="36" y="134" text-anchor="end" fill="var(--chem-svg-muted)" font-size="10">109°C</text>
            <text x="36" y="42" text-anchor="end" fill="var(--chem-svg-muted)" font-size="10">133°C</text>
            <text x="180" y="24" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11" font-weight="600">聚乙烯熔點隨結晶度上升而提高</text>
          </svg>
        </div>
      </div>

      <!-- Cross-linking / Vulcanization -->
      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
            化學交聯（Cross-Linking）與橡膠硫化（Vulcanization）
          </h3>
          <UBadge :color="rubberState.badge" variant="subtle" size="sm">{{ rubberState.label }}</UBadge>
        </div>
        <div>
          <div class="flex justify-between text-xs mb-1">
            <span>鏈間硫橋交聯比例</span>
            <span class="font-mono font-bold text-amber-700 dark:text-amber-400">{{ crosslinkPct }}%</span>
          </div>
          <input v-model.number="crosslinkPct" type="range" min="0" max="30" step="1" class="chem-slider-amber" @input="emit('complete')" />
        </div>
        <p class="text-xs sm:text-sm text-slate-700 dark:text-stone-300">{{ rubberState.desc }}</p>
        <UAlert
          color="primary"
          variant="subtle"
          title="塑膠也能導電嗎？——共軛導電高分子（Conducting Polymers）"
          description="一般 sp³ 碳鏈聚合物（如聚乙烯）缺乏離域 π 電子而呈絕緣無色；但若主鏈具有交替單雙鍵共振（如聚乙炔 —[CH=CH]ₙ—，能隙 1.91 eV），π 電子可沿長鏈離域移動，成為軟性有機太陽能電池與 OLED 的核心材料！"
        />
      </div>
    </div>
  </section>
</template>
