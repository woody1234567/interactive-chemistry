<script setup lang="ts">
import {
  atomsInNanosphere,
  bandGapToWavelengthNm,
  cdSeQuantumDotBandGapEv,
  wavelengthToSpectrumInfo
} from '~/utils/ch12Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('0')
const tabItems = [
  { label: '量子點粒徑調色', value: '0' },
  { label: '奈米金屬與沸石多孔材', value: '1' },
  { label: '低維度碳家族', value: '2' }
]

// Tab 0: CdSe Quantum Dot simulator
const qdDiameterNm = ref(3.5)
const qdBandGapEv = computed(() => cdSeQuantumDotBandGapEv(qdDiameterNm.value))
const qdWavelengthNm = computed(() => bandGapToWavelengthNm(qdBandGapEv.value))
const qdSpectrum = computed(() => wavelengthToSpectrumInfo(qdWavelengthNm.value))

// Tab 1: Gold nanosphere atom counter
const goldDiameterNm = ref(20)
const goldAtomsCount = computed(() =>
  Math.round(atomsInNanosphere({ diameterNm: goldDiameterNm.value, edgePm: 408, atomsPerCell: 4 }))
)

// Tab 2: Nanocarbons
type CarbonNanoId = 'c60' | 'cnt' | 'graphene'
const selectedCarbon = ref<CarbonNanoId>('c60')

const NANOCARBONS: Record<CarbonNanoId, {
  dim: string
  zh: string
  en: string
  structure: string
  properties: string
  uses: string
}> = {
  c60: {
    dim: '0D 奈米分子',
    zh: '巴克球／富勒烯（C₆₀）',
    en: 'Buckminsterfullerene',
    structure: '60 顆 sp² 碳原子構成 12 個五邊形與 20 個六邊形的空心足球結構（截角二十面體）。',
    properties: '屬於具有明確分子量（720 u）與熔點的獨立分子，可溶於有機溶劑（鑽石與石墨皆不溶）。',
    uses: '有機太陽能電子受體、藥物載體、超導摻雜研究'
  },
  cnt: {
    dim: '1D 奈米管',
    zh: '奈米碳管（Carbon Nanotubes）',
    en: 'Single- & Multi-Walled CNTs',
    structure: '將單層石墨片捲成直徑僅約 1 nm、長度可達 1000 nm 以上的圓管（分扶手椅型與鋸齒型）。',
    properties: '無需摻雜，僅靠捲曲方式與管徑就能決定它是「金屬導體」還是「半導體」；強度遠勝同尺度鋼材。',
    uses: '高強度複合纖維、奈米電子電晶體、導電添加劑'
  },
  graphene: {
    dim: '2D 單原子層',
    zh: '石墨烯（Graphene）',
    en: '2D Honeycomb Carbon Sheet',
    structure: '從石墨剝離出的單層 sp² 六角蜂巢碳片（2004 年以膠帶成功分離，獲 2010 年諾貝爾物理獎）。',
    properties: '零能隙半金屬（Semimetal），電子自由程長達 0.3 μm，可承受比銅高 10⁶ 倍的電流密度，單層即可吸收 2.3% 陽光。',
    uses: '高速感測器、柔性透明電極、次世代電池與複合材料'
  }
}

function resetLab() {
  qdDiameterNm.value = 3.5
  goldDiameterNm.value = 20
  selectedCarbon.value = 'c60'
}
</script>

<template>
  <section
    id="sec-nanomaterials"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 奈米尺度效應與前沿材料
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          奈米材料、量子點發光與低維度碳家族
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetLab">
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 教堂彩繪玻璃的紅寶石色與「會變色」的奈米晶粒
      </div>
      早在十二世紀，歐洲工匠就知道在熔融玻璃裡撒入微量黃金，玻璃就會綻放深邃迷人的寶石紅；1857 年法拉第也製出了深紅色的奈米金膠體。當物質尺寸縮小到 <strong>1–100 nm</strong>（約 10–1000 顆原子寬）時，量子效應與極大的表面積／體積比會徹底顛覆巨觀常識：原本惰性的黃金變得具催化活性，而同一種 CdSe 半導體只要微調粒徑，就能發出整道彩虹！
    </div>

    <div class="mt-4">
      <UTabs v-model="activeTab" :items="tabItems" @update:model-value="emit('complete')" />
    </div>

    <!-- Tab 0: Quantum Dots -->
    <div v-if="activeTab === '0'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
      <div class="lg:col-span-6 min-w-0 space-y-3 text-xs sm:text-sm">
        <div class="flex flex-wrap gap-1.5">
          <UButton size="xs" variant="soft" color="primary" @click="qdDiameterNm = 2.0; emit('complete')">2.0 nm (藍光)</UButton>
          <UButton size="xs" variant="soft" color="success" @click="qdDiameterNm = 3.2; emit('complete')">3.2 nm (綠光)</UButton>
          <UButton size="xs" variant="soft" color="secondary" @click="qdDiameterNm = 4.6; emit('complete')">4.6 nm (黃橙光)</UButton>
          <UButton size="xs" variant="soft" color="error" @click="qdDiameterNm = 7.0; emit('complete')">7.0 nm (紅光)</UButton>
        </div>

        <div>
          <div class="flex justify-between mb-1">
            <span>CdSe 量子點粒徑（1–10 nm 量子侷限區）</span>
            <span class="font-mono font-bold text-teal-700 dark:text-teal-400">{{ qdDiameterNm.toFixed(1) }} nm</span>
          </div>
          <input v-model.number="qdDiameterNm" type="range" min="2.0" max="7.0" step="0.1" class="chem-slider" @input="emit('complete')" />
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">能隙 <em>E</em><sub>g</sub></div>
            <div class="mt-0.5 text-lg font-bold font-mono text-teal-700 dark:text-teal-400">{{ qdBandGapEv.toFixed(2) }} eV</div>
          </div>
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">光致發光波長 λ</div>
            <div class="mt-0.5 text-lg font-bold font-mono text-amber-700 dark:text-amber-400">{{ Math.round(qdWavelengthNm) }} nm</div>
          </div>
        </div>

        <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
          <strong>核心規律：</strong>粒徑越小 → 量子侷限越強 → 能隙 <em>E</em><sub>g</sub> 越<strong>大</strong> → 發出光子能量越高、波長越<strong>短</strong>（藍移）。因此若塊材 ZnS 原本就已發紫外光（340 nm），再把晶粒縮小只會更偏短波紫外，<strong>不可能</strong>移到可見光區！
        </p>
      </div>

      <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-900 p-4">
        <svg viewBox="0 0 320 185" class="w-full h-auto max-w-full select-none">
          <rect x="4" y="4" width="312" height="177" rx="10" fill="#0f172a" stroke="#334155" />
          <text x="160" y="24" text-anchor="middle" fill="#a5b4fc" font-size="11" font-weight="600">UV 紫外光激發光致發光（Photoluminescence）</text>
          <!-- Glowing vial -->
          <rect x="132" y="46" width="56" height="92" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="2" />
          <rect x="136" y="72" width="48" height="62" rx="4" :fill="qdSpectrum.colorHex" opacity="0.88" />
          <!-- Particle size indicator circle inside vial -->
          <circle cx="160" cy="103" :r="4 + qdDiameterNm * 2.2" fill="#ffffff" fill-opacity="0.28" stroke="#ffffff" stroke-width="1.2" />
          <text x="160" y="164" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">
            CdSe ({{ qdDiameterNm.toFixed(1) }} nm) → {{ qdSpectrum.colorLabelZh }} ({{ Math.round(qdWavelengthNm) }} nm)
          </text>
        </svg>
      </div>
    </div>

    <!-- Tab 1: Nanoscale Metals & Zeolites -->
    <div v-else-if="activeTab === '1'" class="mt-4 space-y-4">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div class="lg:col-span-6 min-w-0 space-y-3 text-xs sm:text-sm">
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
            奈米金球原子數估算（FCC 晶格，a = 408 pm，Z = 4）
          </h3>
          <div>
            <div class="flex justify-between mb-1">
              <span>奈米金球直徑 d</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-400">{{ goldDiameterNm }} nm</span>
            </div>
            <input v-model.number="goldDiameterNm" type="range" min="2" max="50" step="1" class="chem-slider-amber" @input="emit('complete')" />
          </div>
          <div class="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/60 dark:bg-amber-950/35 p-3">
            <div class="text-xs text-amber-800 dark:text-amber-300">球體內估計金原子數（V球 / V晶胞 × 4）</div>
            <div class="mt-0.5 text-lg font-bold font-mono text-amber-700 dark:text-amber-300">
              約 {{ goldAtomsCount.toLocaleString() }} 顆 Au 原子
            </div>
          </div>
          <p class="text-xs text-slate-600 dark:text-stone-400">
            室溫下金屬電子平均自由徑約為 1–100 nm。當金顆粒小於 20 nm 時熔點顯著下降；縮小到 2–3 nm 時，原本「高貴不反應」的黃金竟會轉變為高活性催化劑！
          </p>
        </div>

        <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-4 text-xs sm:text-sm space-y-2">
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
            多孔材料與「離子海綿」沸石（Zeolites）
          </h3>
          <ul class="list-disc pl-5 space-y-1.5 text-slate-700 dark:text-stone-300">
            <li><strong>微孔（Microporous, &lt; 2 nm）</strong>：如沸石 ZSM-5（孔徑約 0.5 nm），具巨大比表面積。</li>
            <li><strong>介孔（Mesoporous, 2–50 nm）</strong>與<strong>巨孔（Macroporous, 肉眼可見）</strong>：如海綿與汽車觸媒轉化器蜂巢陶瓷。</li>
            <li><strong>離子交換實戰</strong>：鈉型沸石可吸附硬水中的 Ca²⁺/Mg²⁺ 軟化水質（以高濃度 Na⁺ 沖洗即可再生），也曾用於日本福島核電廠周邊吸附放射性 ¹³⁴Cs⁺ 與 ¹³⁷Cs⁺！</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Tab 2: Low-Dimensional Carbon Family -->
    <div v-else class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
      <div class="lg:col-span-6 min-w-0 space-y-3">
        <div class="flex flex-wrap gap-2">
          <UButton size="xs" :color="selectedCarbon === 'c60' ? 'primary' : 'neutral'" :variant="selectedCarbon === 'c60' ? 'solid' : 'outline'" @click="selectedCarbon = 'c60'; emit('complete')">
            0D 巴克球 C₆₀
          </UButton>
          <UButton size="xs" :color="selectedCarbon === 'cnt' ? 'primary' : 'neutral'" :variant="selectedCarbon === 'cnt' ? 'solid' : 'outline'" @click="selectedCarbon = 'cnt'; emit('complete')">
            1D 奈米碳管
          </UButton>
          <UButton size="xs" :color="selectedCarbon === 'graphene' ? 'primary' : 'neutral'" :variant="selectedCarbon === 'graphene' ? 'solid' : 'outline'" @click="selectedCarbon = 'graphene'; emit('complete')">
            2D 石墨烯
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-4 text-xs sm:text-sm space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <strong class="text-base text-slate-900 dark:text-stone-100">{{ NANOCARBONS[selectedCarbon].zh }}</strong>
            <UBadge color="primary" variant="subtle" size="xs">{{ NANOCARBONS[selectedCarbon].dim }}</UBadge>
          </div>
          <p><strong>結構特徵：</strong>{{ NANOCARBONS[selectedCarbon].structure }}</p>
          <p><strong>獨特物性：</strong>{{ NANOCARBONS[selectedCarbon].properties }}</p>
          <p class="text-xs text-slate-500 dark:text-stone-400"><strong>應用方向：</strong>{{ NANOCARBONS[selectedCarbon].uses }}</p>
        </div>
      </div>

      <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
        <svg viewBox="0 0 320 180" class="w-full h-auto max-w-full select-none">
          <rect x="6" y="6" width="308" height="168" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" />
          <!-- 0D C60 -->
          <g v-if="selectedCarbon === 'c60'">
            <circle cx="160" cy="84" r="52" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="2" />
            <polygon points="160,58 182,74 174,100 146,100 138,74" fill="none" stroke="var(--chem-svg-axis)" stroke-width="2" />
            <g stroke="var(--chem-svg-axis)" stroke-width="1.6">
              <line x1="160" y1="58" x2="160" y2="34" />
              <line x1="182" y1="74" x2="208" y2="66" />
              <line x1="174" y1="100" x2="192" y2="124" />
              <line x1="146" y1="100" x2="128" y2="124" />
              <line x1="138" y1="74" x2="112" y2="66" />
            </g>
            <text x="160" y="158" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11">C₆₀：12 個五邊形 + 20 個六邊形（sp² 獨立分子）</text>
          </g>
          <!-- 1D CNT -->
          <g v-else-if="selectedCarbon === 'cnt'">
            <ellipse cx="90" cy="84" rx="18" ry="40" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="2" />
            <rect x="90" y="44" width="140" height="80" fill="var(--chem-svg-area-teal)" opacity="0.6" />
            <line x1="90" y1="44" x2="230" y2="44" stroke="#0d9488" stroke-width="2" />
            <line x1="90" y1="124" x2="230" y2="124" stroke="#0d9488" stroke-width="2" />
            <ellipse cx="230" cy="84" rx="18" ry="40" fill="none" stroke="#0d9488" stroke-width="2" />
            <g stroke="var(--chem-svg-axis)" stroke-width="1.4" opacity="0.7">
              <line x1="120" y1="46" x2="120" y2="122" />
              <line x1="155" y1="46" x2="155" y2="122" />
              <line x1="190" y1="46" x2="190" y2="122" />
              <line x1="105" y1="68" x2="215" y2="68" />
              <line x1="105" y1="100" x2="215" y2="100" />
            </g>
            <text x="160" y="158" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11">捲曲方向決定扶手椅型（金屬）或鋸齒型（半導體／金屬）</text>
          </g>
          <!-- 2D Graphene -->
          <g v-else>
            <g fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="2">
              <polygon points="88,62 110,48 132,62 132,88 110,102 88,88" />
              <polygon points="132,62 154,48 176,62 176,88 154,102 132,88" />
              <polygon points="176,62 198,48 220,62 220,88 198,102 176,88" />
              <polygon points="110,102 132,88 154,102 154,128 132,140 110,128" />
              <polygon points="154,102 176,88 198,102 198,128 176,140 154,128" />
            </g>
            <text x="160" y="160" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11">單原子厚二維蜂巢網：零能隙半金屬，導熱與載流能力驚人</text>
          </g>
        </svg>
      </div>
    </div>
  </section>
</template>
