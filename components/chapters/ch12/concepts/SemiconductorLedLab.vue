<script setup lang="ts">
import {
  bandGapToWavelengthNm,
  classifyDopingType,
  classifyElectricalMaterial,
  solidSolutionBandGapEv,
  wavelengthToSpectrumInfo
} from '~/utils/ch12Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('0')
const tabItems = [
  { label: '能隙與週期趨勢', value: '0' },
  { label: 'n 型／p 型摻雜', value: '1' },
  { label: 'LED 發光調色與太陽能', value: '2' }
]

interface SemiMaterial {
  formula: string
  nameZh: string
  family: string
  egEv: number
  note: string
}

const SEMICONDUCTOR_LIST: SemiMaterial[] = [
  { formula: 'C (鑽石)', nameZh: '鑽石（第 14 族）', family: '元素絕緣體', egEv: 5.5, note: 'C–C 鍵極短、軌域重疊極強，能隙 > 3.5 eV 屬絕緣體。' },
  { formula: 'Si', nameZh: '矽（第 14 族）', family: '元素半導體', egEv: 1.11, note: '積體電路與太陽能電池主力，吸收約 1117 nm 以下太陽光。' },
  { formula: 'Ge', nameZh: '鍺（第 14 族）', family: '元素半導體', egEv: 0.67, note: '鍵長比 Si 長、軌域重疊變弱，能隙縮小。' },
  { formula: 'Sn (灰錫)', nameZh: '灰錫（第 14 族）', family: '元素半導體', egEv: 0.08, note: '同族再往下（Pb）能隙完全消失變成金屬。' },
  { formula: 'GaAs', nameZh: '砷化鎵（III–V）', family: '化合物半導體', egEv: 1.43, note: '平均價電子 4，帶極性共價鍵故能隙大於同週期 Ge（0.67 eV）。' },
  { formula: 'GaP', nameZh: '磷化鎵（III–V）', family: '化合物半導體', egEv: 2.26, note: 'P 在 As 上方，鍵長更短使能隙大於 GaAs，發綠光（549 nm）。' },
  { formula: 'ZnSe', nameZh: '硒化鋅（II–VI）', family: '化合物半導體', egEv: 2.58, note: '族數差達 4（第 12 與 16 族），鍵極性更強，能隙大於 GaAs。' },
  { formula: 'CdTe', nameZh: '碲化鎘（II–VI）', family: '化合物半導體', egEv: 1.50, note: '薄膜太陽能電池關鍵材料，吸收閾值約 827 nm。' },
  { formula: 'GaN', nameZh: '氮化鎵（III–V）', family: '化合物半導體', egEv: 3.40, note: 'N 在 P 上方，極強軌域重疊使能隙高達 3.4 eV，為藍光／紫外 LED 核心。' }
]

const selectedSemi = ref<SemiMaterial>(SEMICONDUCTOR_LIST[1])
const semiClass = computed(() => classifyElectricalMaterial(selectedSemi.value.egEv))
const semiLambdaNm = computed(() => bandGapToWavelengthNm(selectedSemi.value.egEv))

// Tab 1: Doping simulator (Host = Si, 4 valence electrons)
interface DopantOption {
  symbol: string
  nameZh: string
  group: number
  valence: number
  desc: string
}

const DOPANTS: DopantOption[] = [
  { symbol: 'Al', nameZh: '鋁 Al（第 13 族）', group: 13, valence: 3, desc: '少 1 顆價電子，在價帶留下帶正電的「電洞（Hole, h⁺）」，形成 p 型半導體。' },
  { symbol: 'Ga', nameZh: '鎵 Ga（第 13 族）', group: 13, valence: 3, desc: '少 1 顆價電子，產生價帶電洞，形成 p 型半導體。' },
  { symbol: 'C', nameZh: '碳 C（第 14 族）', group: 14, valence: 4, desc: '同為 4 顆價電子，不產生額外電子或電洞（本質半導體）。' },
  { symbol: 'P', nameZh: '磷 P（第 15 族）', group: 15, valence: 5, desc: '多 1 顆價電子被迫進入導帶自由移動，形成 n 型半導體（僅數 ppm 即可讓導電度暴增百萬倍！）。' },
  { symbol: 'As', nameZh: '砷 As（第 15 族）', group: 15, valence: 5, desc: '多 1 顆價電子進入導帶，形成 n 型半導體。' }
]

const selectedDopant = ref<DopantOption>(DOPANTS[3])
const dopingType = computed(() => classifyDopingType(4, selectedDopant.value.valence))

// Tab 2: LED Solid-Solution Lab
const ledSystem = ref<'gap-gaas' | 'gan-inn'>('gap-gaas')
const ledFractionX = ref(0.8) // x in GaP_x As_(1-x) or Ga_x In_(1-x) N

const ledBandGapEv = computed(() => {
  if (ledSystem.value === 'gap-gaas') {
    return solidSolutionBandGapEv(ledFractionX.value, 2.26, 1.43)
  }
  return solidSolutionBandGapEv(ledFractionX.value, 3.4, 2.4)
})
const ledWavelengthNm = computed(() => bandGapToWavelengthNm(ledBandGapEv.value))
const ledSpectrum = computed(() => wavelengthToSpectrumInfo(ledWavelengthNm.value))

function resetLab() {
  selectedSemi.value = SEMICONDUCTOR_LIST[1]
  selectedDopant.value = DOPANTS[3]
  ledSystem.value = 'gap-gaas'
  ledFractionX.value = 0.8
}
</script>

<template>
  <section
    id="sec-semiconductor-led"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 半導體物理與固態照明
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          半導體能隙工程、n/p 型摻雜與 LED 發光調色
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetLab">
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 「九個九」純矽與改寫全球照明史的藍光 LED
      </div>
      製造電腦晶片用的矽必須高達 <strong>99.9999999%（九個九）</strong>純度，因為只要在純矽裡精準摻入百萬分之一（ppm）的磷或鋁原子，導電度就會暴增<strong>一百萬倍</strong>！另一方面，把 n 型與 p 型半導體接在一起就成了 p–n 接面二極體——當外加電壓把電子與電洞推向接面復合時，便會釋出能量等於能隙 <em>E</em><sub>g</sub> 的光子，這正是高效率 <strong>LED 燈</strong>的發光心臟。
    </div>

    <div class="mt-4">
      <UTabs v-model="activeTab" :items="tabItems" @update:model-value="emit('complete')" />
    </div>

    <!-- Tab 0: Band Gap & Periodic Trends -->
    <div v-if="activeTab === '0'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-7 min-w-0 space-y-3">
        <div class="flex flex-wrap gap-1.5">
          <UButton
            v-for="m in SEMICONDUCTOR_LIST"
            :key="m.formula"
            size="xs"
            :color="selectedSemi.formula === m.formula ? 'primary' : 'neutral'"
            :variant="selectedSemi.formula === m.formula ? 'solid' : 'outline'"
            @click="selectedSemi = m; emit('complete')"
          >
            {{ m.formula }}
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-4 text-xs sm:text-sm space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <strong class="text-base text-slate-900 dark:text-stone-100">{{ selectedSemi.nameZh }}</strong>
            <UBadge :color="semiClass === 'insulator' ? 'error' : 'primary'" variant="subtle" size="xs">
              {{ semiClass === 'insulator' ? '絕緣體 (Eg > 3.5 eV)' : '半導體' }}
            </UBadge>
          </div>
          <div class="grid grid-cols-2 gap-2">
            <div class="rounded-lg bg-white dark:bg-stone-900 p-2.5 border border-stone-200/70 dark:border-stone-700/70">
              <div class="text-xs text-slate-500 dark:text-stone-400">能隙（Band Gap, <em>E</em><sub>g</sub>）</div>
              <div class="font-mono font-bold text-teal-700 dark:text-teal-400 text-base">{{ selectedSemi.egEv.toFixed(2) }} eV</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 p-2.5 border border-stone-200/70 dark:border-stone-700/70">
              <div class="text-xs text-slate-500 dark:text-stone-400">對應光子波長 λ = hc / <em>E</em><sub>g</sub></div>
              <div class="font-mono font-bold text-amber-700 dark:text-amber-400 text-base">{{ Math.round(semiLambdaNm) }} nm</div>
            </div>
          </div>
          <p class="text-slate-700 dark:text-stone-300">{{ selectedSemi.note }}</p>
          <p class="text-xs text-slate-500 dark:text-stone-400">
            <strong>兩大週期規律：</strong>(1) 週期越往上（鍵長越短、軌域重疊越強），能隙越大；(2) 化合物兩元素在週期表水平距離越遠（電負度差越大、鍵極性越強），能隙越大。
          </p>
        </div>
      </div>

      <div class="lg:col-span-5 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
        <svg viewBox="0 0 280 205" class="w-full h-auto max-w-full select-none">
          <rect x="6" y="6" width="268" height="193" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" />
          <line x1="36" y1="180" x2="36" y2="24" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
          <text x="20" y="104" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11" transform="rotate(-90 20 104)">能量 Energy</text>

          <!-- Dynamic band gap height -->
          <rect x="92" y="24" width="118" :height="Math.max(24, 68 - selectedSemi.egEv * 7)" fill="var(--chem-svg-area-rose)" stroke="#e11d48" stroke-width="1.6" rx="4" />
          <text x="151" :y="24 + Math.max(24, 68 - selectedSemi.egEv * 7) / 2 + 4" text-anchor="middle" fill="var(--chem-svg-rose-text)" font-size="11" font-weight="700">導帶（空反鍵結）</text>

          <rect x="92" :y="134" width="118" height="44" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="1.6" rx="4" />
          <text x="151" y="160" text-anchor="middle" fill="var(--chem-svg-teal-text)" font-size="11" font-weight="700">價帶（滿鍵結）</text>

          <!-- Band gap double arrow -->
          <line x1="151" :y1="26 + Math.max(24, 68 - selectedSemi.egEv * 7)" x2="151" y2="132" stroke="#d97706" stroke-width="2" stroke-dasharray="4 3" />
          <text x="218" :y="(26 + Math.max(24, 68 - selectedSemi.egEv * 7) + 132) / 2 + 4" fill="var(--chem-svg-amber-text)" font-size="11" font-weight="700">
            Eg = {{ selectedSemi.egEv }} eV
          </text>
        </svg>
      </div>
    </div>

    <!-- Tab 1: n-type & p-type Doping -->
    <div v-else-if="activeTab === '1'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
      <div class="lg:col-span-6 min-w-0 space-y-3">
        <div class="text-xs font-semibold text-slate-600 dark:text-stone-300">
          主體晶體：<strong>矽 Si（第 14 族，4 顆價電子）</strong> — 選擇摻雜元素（Dopant）：
        </div>
        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="d in DOPANTS"
            :key="d.symbol"
            size="xs"
            :color="selectedDopant.symbol === d.symbol ? 'primary' : 'neutral'"
            :variant="selectedDopant.symbol === d.symbol ? 'solid' : 'outline'"
            @click="selectedDopant = d; emit('complete')"
          >
            {{ d.nameZh }}
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-4 text-xs sm:text-sm space-y-2">
          <div class="flex items-center justify-between">
            <strong class="text-slate-900 dark:text-stone-100">摻雜結果</strong>
            <UBadge
              :color="dopingType === 'n-type' ? 'primary' : dopingType === 'p-type' ? 'error' : 'neutral'"
              variant="solid"
              size="sm"
            >
              {{ dopingType === 'n-type' ? 'n 型半導體（負電子導電）' : dopingType === 'p-type' ? 'p 型半導體（正電洞導電）' : '未摻雜／本質半導體' }}
            </UBadge>
          </div>
          <p class="text-slate-700 dark:text-stone-300">{{ selectedDopant.desc }}</p>
        </div>
      </div>

      <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
        <svg viewBox="0 0 320 185" class="w-full h-auto max-w-full select-none">
          <rect x="6" y="6" width="308" height="173" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" />
          <!-- Conduction band -->
          <rect x="90" y="22" width="140" height="50" fill="var(--chem-svg-area-rose)" stroke="#e11d48" stroke-width="1.6" rx="4" />
          <rect v-if="dopingType === 'n-type'" x="90" y="58" width="140" height="14" fill="#0d9488" opacity="0.85" rx="2" />
          <text x="160" y="45" text-anchor="middle" fill="var(--chem-svg-rose-text)" font-size="11" font-weight="700">導帶 Conduction Band</text>
          <text v-if="dopingType === 'n-type'" x="160" y="68" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">多餘自由電子 e⁻</text>

          <!-- Valence band -->
          <rect x="90" y="106" width="140" height="52" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="1.6" rx="4" />
          <rect v-if="dopingType === 'p-type'" x="90" y="106" width="140" height="15" fill="var(--chem-svg-area-rose)" stroke="#e11d48" stroke-width="1.2" rx="2" />
          <text x="160" y="140" text-anchor="middle" fill="var(--chem-svg-teal-text)" font-size="11" font-weight="700">價帶 Valence Band</text>
          <text v-if="dopingType === 'p-type'" x="160" y="117" text-anchor="middle" fill="var(--chem-svg-rose-text)" font-size="10" font-weight="700">電子空缺（電洞 h⁺）</text>

          <text x="160" y="93" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11">能隙 Eg</text>
        </svg>
      </div>
    </div>

    <!-- Tab 2: Solid-State LED Tuner -->
    <div v-else class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
      <div class="lg:col-span-6 min-w-0 space-y-3">
        <div class="flex flex-wrap gap-2">
          <UButton
            size="xs"
            :color="ledSystem === 'gap-gaas' ? 'primary' : 'neutral'"
            :variant="ledSystem === 'gap-gaas' ? 'solid' : 'outline'"
            @click="ledSystem = 'gap-gaas'; ledFractionX = 0.8; emit('complete')"
          >
            紅／橙／黃／綠：GaPₓAs₁₋ₓ
          </UButton>
          <UButton
            size="xs"
            :color="ledSystem === 'gan-inn' ? 'primary' : 'neutral'"
            :variant="ledSystem === 'gan-inn' ? 'solid' : 'outline'"
            @click="ledSystem = 'gan-inn'; ledFractionX = 0.45; emit('complete')"
          >
            藍／青／紫外：GaₓIn₁₋ₓN
          </UButton>
        </div>

        <div class="text-xs sm:text-sm">
          <div class="flex justify-between mb-1">
            <span>{{ ledSystem === 'gap-gaas' ? '磷化鎵比例 x（GaPₓAs₁₋ₓ）' : '氮化鎵比例 x（GaₓIn₁₋ₓN）' }}</span>
            <span class="font-mono font-bold text-teal-700 dark:text-teal-400">x = {{ ledFractionX.toFixed(2) }}</span>
          </div>
          <input v-model.number="ledFractionX" type="range" min="0" max="1" step="0.02" class="chem-slider" @input="emit('complete')" />
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">合成能隙 <em>E</em><sub>g</sub></div>
            <div class="mt-0.5 text-lg font-bold font-mono text-teal-700 dark:text-teal-400">{{ ledBandGapEv.toFixed(2) }} eV</div>
          </div>
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">發射波長 λ</div>
            <div class="mt-0.5 text-lg font-bold font-mono text-amber-700 dark:text-amber-400">{{ Math.round(ledWavelengthNm) }} nm</div>
          </div>
        </div>

        <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
          公式：<em>E</em><sub>g</sub> = <em>hc</em>/λ ⇒ λ(nm) ≈ 1240 / <em>E</em><sub>g</sub>(eV)。在太陽能電池中，只有波長<strong>短於</strong>閾值（能量 ≥ <em>E</em><sub>g</sub>）的陽光才能被吸收：Si（1.11 eV, 1117 nm）能吸收全可見光與部分近紅外光，而 CdTe（1.50 eV, 827 nm）吸收比例略小於 Si。
        </p>
      </div>

      <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
        <svg viewBox="0 0 320 190" class="w-full h-auto max-w-full select-none">
          <rect x="6" y="6" width="308" height="178" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" />
          <!-- Glow halo -->
          <circle cx="160" cy="84" r="52" :fill="ledSpectrum.colorHex" opacity="0.22" />
          <circle cx="160" cy="84" r="34" :fill="ledSpectrum.colorHex" opacity="0.45" />
          <!-- LED bulb dome -->
          <path d="M 136 105 L 136 74 A 24 24 0 0 1 184 74 L 184 105 Z" :fill="ledSpectrum.colorHex" stroke="var(--chem-svg-axis)" stroke-width="2" />
          <rect x="130" y="105" width="60" height="8" rx="2" fill="var(--chem-svg-axis)" />
          <line x1="148" y1="113" x2="148" y2="142" stroke="var(--chem-svg-axis)" stroke-width="3" />
          <line x1="172" y1="113" x2="172" y2="136" stroke="var(--chem-svg-axis)" stroke-width="3" />
          <text x="160" y="166" text-anchor="middle" fill="var(--chem-svg-text)" font-size="12" font-weight="700">
            {{ ledSpectrum.colorLabelZh }} · {{ ledSpectrum.regionZh }} ({{ Math.round(ledWavelengthNm) }} nm)
          </text>
        </svg>
      </div>
    </div>
  </section>
</template>
