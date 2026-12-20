<script setup lang="ts">
const emit = defineEmits<{ (e: 'complete'): void }>()

type SolidTypeId = 'metallic' | 'ionic' | 'covalent-network' | 'molecular'

interface SolidTypeInfo {
  id: SolidTypeId
  nameZh: string
  nameEn: string
  bondingZh: string
  particlesZh: string
  meltingPointZh: string
  conductivityZh: string
  mechanicsZh: string
  examples: string
  badgeColor: 'primary' | 'secondary' | 'success' | 'error' | 'neutral'
}

const SOLID_TYPES: SolidTypeInfo[] = [
  {
    id: 'metallic',
    nameZh: '金屬固體',
    nameEn: 'Metallic Solids',
    bondingZh: '離域價電子「電子海」與金屬陽離子的靜電吸引',
    particlesZh: '金屬原子／陽離子陣列',
    meltingPointZh: '中至高（部分如 Hg、Ga 較低）',
    conductivityZh: '固態與液態皆優良（自由移動電子）',
    mechanicsZh: '具光澤、延展性佳（可拉絲、捶成薄片）',
    examples: 'Cu（銅）、Fe（鐵）、Au（金）、Al（鋁）',
    badgeColor: 'primary'
  },
  {
    id: 'ionic',
    nameZh: '離子固體',
    nameEn: 'Ionic Solids',
    bondingZh: '陽離子與陰離子之間的強靜電離子鍵',
    particlesZh: '交替排列的正、負離子',
    meltingPointZh: '高（通常 600–3000 °C）',
    conductivityZh: '固態絕緣；熔融態或水溶液可導電',
    mechanicsZh: '堅硬但脆裂（受力錯位時同性電荷相斥）',
    examples: 'NaCl（食鹽）、MgO（氧化鎂）、CaF₂',
    badgeColor: 'secondary'
  },
  {
    id: 'covalent-network',
    nameZh: '共價網狀固體',
    nameEn: 'Covalent-Network Solids',
    bondingZh: '向三維（或二維）無限延伸的共價鍵網絡',
    particlesZh: '以共價鍵相連的原子網',
    meltingPointZh: '極高（常逾 1400–3500 °C）',
    conductivityZh: '多為絕緣體或半導體（石墨沿層面導電）',
    mechanicsZh: '極堅硬、難溶於水且耐高溫',
    examples: 'C（鑽石、石墨）、Si（矽）、SiO₂（石英）、SiC',
    badgeColor: 'success'
  },
  {
    id: 'molecular',
    nameZh: '分子固體',
    nameEn: 'Molecular Solids',
    bondingZh: '分散力、偶極–偶極力或氫鍵等分子間作用力',
    particlesZh: '獨立的中性分子或鈍氣原子',
    meltingPointZh: '低（通常低於 200 °C）',
    conductivityZh: '固態與液態皆不導電',
    mechanicsZh: '質地較軟，常溫下多為氣體、液體或低熔點固體',
    examples: 'H₂O（冰）、CO₂（乾冰）、蠟、蔗糖（C₁₂H₂₂O₁₁）',
    badgeColor: 'neutral'
  }
]

const selectedType = ref<SolidTypeId>('metallic')
const orderView = ref<'crystalline' | 'amorphous'>('crystalline')

interface UnknownSample {
  id: string
  code: string
  appearance: string
  mp: string
  solidCond: string
  meltOrAqCond: string
  solubility: string
  mechanics: string
  answer: SolidTypeId
  identityHint: string
  explanation: string
}

const UNKNOWN_SAMPLES: UnknownSample[] = [
  {
    id: 'sample-a',
    code: '樣本 A',
    appearance: '白色晶體粉末',
    mp: '1500 °C',
    solidCond: '不導電',
    meltOrAqCond: '熔融態與水溶液皆可導電',
    solubility: '可溶於水',
    mechanics: '質脆，敲擊易沿平面碎裂',
    answer: 'ionic',
    identityHint: '典型高熔點鹽類（如鹼土金屬鹵化物）',
    explanation: '固態離子被鎖在晶格中無法移動，因此不導電；熔融或溶於水後離子可自由移動而導電，且高熔點與脆性正是離子固體的標準特徵。'
  },
  {
    id: 'sample-b',
    code: '樣本 B',
    appearance: '灰銀色不透明固體',
    mp: '700 °C',
    solidCond: '固態即具優良導電性',
    meltOrAqCond: '熔融態仍可導電',
    solubility: '不溶於水',
    mechanics: '受力可彎折變形、不易碎裂',
    answer: 'metallic',
    identityHint: '金屬單質或合金（例如鎂、鋁等）',
    explanation: '固態就能良好導電、不溶於水且具延展性，表示內部具有離域移動的「電子海」，屬於金屬固體。'
  },
  {
    id: 'sample-c',
    code: '樣本 C',
    appearance: '無色透明極硬晶體',
    mp: '1710 °C',
    solidCond: '不導電',
    meltOrAqCond: '熔融態亦不導電',
    solubility: '不溶於水與一般溶劑',
    mechanics: '極為堅硬、無延展性',
    answer: 'covalent-network',
    identityHint: '二氧化矽（SiO₂，石英）',
    explanation: '極高熔點、極高硬度且無論固態或熔融態都不導電、不溶於水，代表原子間是以延伸的共價鍵網絡緊密相連，屬於共價網狀固體。'
  },
  {
    id: 'sample-d',
    code: '樣本 D',
    appearance: '淡黃色軟質固體',
    mp: '115 °C',
    solidCond: '不導電',
    meltOrAqCond: '熔融態不導電',
    solubility: '不溶於水，可溶於非極性溶劑',
    mechanics: '質軟、容易刮傷',
    answer: 'molecular',
    identityHint: '硫（S₈）或有機蠟類',
    explanation: '熔點低於 200 °C、質軟且不導電，說明微粒之間僅靠較弱的分子間作用力結合，屬於分子固體。'
  }
]

const selectedSampleId = ref<string>('sample-a')
const userGuess = ref<SolidTypeId | null>(null)

const currentSolid = computed(() => SOLID_TYPES.find((s) => s.id === selectedType.value) ?? SOLID_TYPES[0])
const currentSample = computed(() => UNKNOWN_SAMPLES.find((s) => s.id === selectedSampleId.value) ?? UNKNOWN_SAMPLES[0])

function selectSolidType(id: SolidTypeId) {
  selectedType.value = id
  emit('complete')
}

function selectOrderView(mode: 'crystalline' | 'amorphous') {
  orderView.value = mode
  emit('complete')
}

function selectSample(id: string) {
  selectedSampleId.value = id
  userGuess.value = null
  emit('complete')
}

function submitGuess(guess: SolidTypeId) {
  userGuess.value = guess
  emit('complete')
}

function resetLab() {
  selectedType.value = 'metallic'
  orderView.value = 'crystalline'
  selectedSampleId.value = 'sample-a'
  userGuess.value = null
}
</script>

<template>
  <section
    id="sec-solid-classification"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          核心概念 · 固體分類與原子排列
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          固體的四大分類與結晶／非晶質構造
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        @click="resetLab"
      >
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 藏在一支手機裡的四種固體世界
      </div>
      當你滑動智慧型手機螢幕時，指尖下方同時運作著截然不同的固體材料：高速傳導電流的<strong>銅金屬導線</strong>、負責邏輯運算的<strong>矽半導體晶片</strong>、阻隔漏電的<strong>氧化鉿絕緣層</strong>，以及抗刮透明的<strong>非晶質強化玻璃</strong>。為什麼同樣是「固體」，有的硬如鑽石、有的軟如蠟燭，有的能導電、有的卻滴電不漏？秘密全藏在把原子固定住的<strong>化學鍵結類型</strong>與<strong>排列秩序</strong>之中。
    </div>

    <!-- Part 1: 4 Solid Types Explorer -->
    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-7 min-w-0 space-y-3">
        <div class="text-xs font-semibold text-slate-500 dark:text-stone-400">
          選擇固體類型，觀察微觀鍵結與巨觀性質的對應關係：
        </div>
        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="item in SOLID_TYPES"
            :key="item.id"
            size="sm"
            :color="selectedType === item.id ? 'primary' : 'neutral'"
            :variant="selectedType === item.id ? 'solid' : 'outline'"
            @click="selectSolidType(item.id)"
          >
            {{ item.nameZh }}
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-base font-bold text-slate-900 dark:text-stone-100">
                {{ currentSolid.nameZh }}
                <span class="text-xs font-normal text-slate-500 dark:text-stone-400 ml-1">({{ currentSolid.nameEn }})</span>
              </h3>
            </div>
            <UBadge :color="currentSolid.badgeColor" variant="subtle" size="sm">
              {{ currentSolid.particlesZh }}
            </UBadge>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-700/70 p-3">
              <div class="text-xs font-semibold text-teal-700 dark:text-teal-400">主要作用力（Bonding）</div>
              <p class="mt-1 text-slate-700 dark:text-stone-300">{{ currentSolid.bondingZh }}</p>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-700/70 p-3">
              <div class="text-xs font-semibold text-amber-700 dark:text-amber-400">熔點範圍（Melting Point）</div>
              <p class="mt-1 text-slate-700 dark:text-stone-300">{{ currentSolid.meltingPointZh }}</p>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-700/70 p-3">
              <div class="text-xs font-semibold text-emerald-700 dark:text-emerald-400">導電性（Conductivity）</div>
              <p class="mt-1 text-slate-700 dark:text-stone-300">{{ currentSolid.conductivityZh }}</p>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-700/70 p-3">
              <div class="text-xs font-semibold text-rose-700 dark:text-rose-400">力學性質與實例</div>
              <p class="mt-1 text-slate-700 dark:text-stone-300">{{ currentSolid.mechanicsZh }}</p>
              <p class="mt-1 text-xs text-slate-500 dark:text-stone-400">常見例子：{{ currentSolid.examples }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Micro-structure SVG -->
      <div class="lg:col-span-5 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4 flex flex-col justify-between">
        <div class="text-xs font-semibold text-slate-600 dark:text-stone-300 mb-2">
          微觀鍵結模型（Microscopic Model）
        </div>
        <svg viewBox="0 0 320 210" class="w-full h-auto max-w-full select-none">
          <rect x="10" y="10" width="300" height="190" rx="12" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" stroke-width="1.5" />

          <!-- Metallic -->
          <g v-if="selectedType === 'metallic'">
            <rect x="26" y="24" width="268" height="148" rx="10" fill="var(--chem-svg-area-teal)" opacity="0.55" />
            <g v-for="row in 3" :key="'m-r-' + row">
              <g v-for="col in 5" :key="'m-c-' + col">
                <circle :cx="58 + (col - 1) * 51" :cy="54 + (row - 1) * 44" r="15" fill="#0d9488" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
                <text :x="58 + (col - 1) * 51" :y="58 + (row - 1) * 44" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">+</text>
              </g>
            </g>
            <g fill="#f59e0b" font-size="11" font-weight="700">
              <text x="84" y="42">e⁻</text>
              <text x="135" y="76">e⁻</text>
              <text x="186" y="42">e⁻</text>
              <text x="236" y="120">e⁻</text>
              <text x="84" y="120">e⁻</text>
              <text x="186" y="160">e⁻</text>
            </g>
            <text x="160" y="191" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11">金屬陽離子沉浸在可自由流動的離域電子海中</text>
          </g>

          <!-- Ionic -->
          <g v-else-if="selectedType === 'ionic'">
            <g v-for="row in 3" :key="'i-r-' + row">
              <g v-for="col in 5" :key="'i-c-' + col">
                <circle
                  :cx="58 + (col - 1) * 51"
                  :cy="54 + (row - 1) * 44"
                  :r="(row + col) % 2 === 0 ? 11 : 17"
                  :fill="(row + col) % 2 === 0 ? '#7c3aed' : '#10b981'"
                  stroke="var(--chem-svg-point-stroke)"
                  stroke-width="2"
                />
                <text
                  :x="58 + (col - 1) * 51"
                  :y="58 + (row - 1) * 44"
                  text-anchor="middle"
                  fill="#ffffff"
                  font-size="12"
                  font-weight="700"
                >
                  {{ (row + col) % 2 === 0 ? '+' : '−' }}
                </text>
              </g>
            </g>
            <text x="160" y="191" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11">正負離子嚴密交替排列，靜電引力極強</text>
          </g>

          <!-- Covalent-network -->
          <g v-else-if="selectedType === 'covalent-network'">
            <g stroke="var(--chem-svg-axis)" stroke-width="2.5">
              <line x1="70" y1="60" x2="120" y2="40" />
              <line x1="120" y1="40" x2="170" y2="60" />
              <line x1="170" y1="60" x2="220" y2="40" />
              <line x1="220" y1="40" x2="265" y2="65" />
              <line x1="70" y1="60" x2="70" y2="115" />
              <line x1="170" y1="60" x2="170" y2="115" />
              <line x1="70" y1="115" x2="120" y2="145" />
              <line x1="120" y1="145" x2="170" y2="115" />
              <line x1="170" y1="115" x2="220" y2="145" />
              <line x1="220" y1="145" x2="265" y2="115" />
              <line x1="265" y1="65" x2="265" y2="115" />
              <line x1="120" y1="40" x2="120" y2="90" />
              <line x1="120" y1="90" x2="170" y2="115" />
              <line x1="120" y1="90" x2="70" y2="115" />
            </g>
            <g fill="#0f766e" stroke="var(--chem-svg-point-stroke)" stroke-width="2">
              <circle cx="70" cy="60" r="10" />
              <circle cx="120" cy="40" r="10" />
              <circle cx="170" cy="60" r="10" />
              <circle cx="220" cy="40" r="10" />
              <circle cx="265" cy="65" r="10" />
              <circle cx="70" cy="115" r="10" />
              <circle cx="120" cy="90" r="10" />
              <circle cx="170" cy="115" r="10" />
              <circle cx="120" cy="145" r="10" />
              <circle cx="220" cy="145" r="10" />
              <circle cx="265" cy="115" r="10" />
            </g>
            <text x="160" y="191" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11">原子以強共價鍵彼此串聯成連續的巨型立體網</text>
          </g>

          <!-- Molecular -->
          <g v-else>
            <g stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 4">
              <line x1="102" y1="68" x2="188" y2="62" />
              <line x1="90" y1="92" x2="132" y2="126" />
              <line x1="204" y1="84" x2="218" y2="124" />
              <line x1="158" y1="138" x2="205" y2="138" />
            </g>
            <!-- Discrete H2O-like molecules -->
            <g v-for="(mol, idx) in [{ x: 85, y: 72 }, { x: 205, y: 65 }, { x: 145, y: 138 }, { x: 230, y: 138 }]" :key="idx">
              <circle :cx="mol.x" :cy="mol.y" r="12" fill="#e11d48" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
              <circle :cx="mol.x - 13" :cy="mol.y + 11" r="7" fill="#cbd5e1" stroke="var(--chem-svg-axis)" stroke-width="1" />
              <circle :cx="mol.x + 13" :cy="mol.y + 11" r="7" fill="#cbd5e1" stroke="var(--chem-svg-axis)" stroke-width="1" />
            </g>
            <text x="160" y="191" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11">獨立分子間僅靠虛線所示的弱分子間作用力結合</text>
          </g>
        </svg>
        <p class="mt-2 text-xs text-slate-500 dark:text-stone-400">
          除四大類別外，現代材料還包含由長鏈構成的<strong>高分子聚合物（Polymers）</strong>與尺度在 1–100 nm 的<strong>奈米材料（Nanomaterials）</strong>。
        </p>
      </div>
    </div>

    <!-- Part 2: Crystalline vs Amorphous -->
    <div class="mt-6 pt-5 border-t border-stone-200 dark:border-stone-800">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
          結晶固體（Crystalline）vs. 非晶質固體（Amorphous）
        </h3>
        <div class="flex flex-wrap gap-2">
          <UButton
            size="xs"
            :color="orderView === 'crystalline' ? 'primary' : 'neutral'"
            :variant="orderView === 'crystalline' ? 'solid' : 'outline'"
            @click="selectOrderView('crystalline')"
          >
            結晶固體（如石英 SiO₂）
          </UButton>
          <UButton
            size="xs"
            :color="orderView === 'amorphous' ? 'secondary' : 'neutral'"
            :variant="orderView === 'amorphous' ? 'solid' : 'outline'"
            @click="selectOrderView('amorphous')"
          >
            非晶質固體（如玻璃、黑曜石）
          </UButton>
        </div>
      </div>

      <div class="mt-3 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div class="lg:col-span-5 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3">
          <svg viewBox="0 0 300 150" class="w-full h-auto max-w-full select-none">
            <rect x="6" y="6" width="288" height="138" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" />
            <g v-if="orderView === 'crystalline'">
              <g stroke="var(--chem-svg-axis)" stroke-width="1.8">
                <line v-for="r in 3" :key="'ch-' + r" x1="40" :y1="32 + (r - 1) * 42" x2="260" :y2="32 + (r - 1) * 42" />
                <line v-for="c in 6" :key="'cv-' + c" :x1="40 + (c - 1) * 44" y1="32" :x2="40 + (c - 1) * 44" y2="116" />
              </g>
              <g v-for="r in 3" :key="'cnr-' + r">
                <circle
                  v-for="c in 6"
                  :key="'cnc-' + c"
                  :cx="40 + (c - 1) * 44"
                  :cy="32 + (r - 1) * 42"
                  r="7"
                  fill="#0d9488"
                  stroke="var(--chem-svg-point-stroke)"
                  stroke-width="1.5"
                />
              </g>
            </g>
            <g v-else>
              <g stroke="var(--chem-svg-axis)" stroke-width="1.8" opacity="0.85">
                <line x1="44" y1="36" x2="96" y2="28" />
                <line x1="96" y1="28" x2="142" y2="52" />
                <line x1="142" y1="52" x2="195" y2="30" />
                <line x1="195" y1="30" x2="248" y2="46" />
                <line x1="44" y1="36" x2="58" y2="86" />
                <line x1="96" y1="28" x2="108" y2="82" />
                <line x1="58" y1="86" x2="108" y2="82" />
                <line x1="108" y1="82" x2="156" y2="112" />
                <line x1="142" y1="52" x2="188" y2="88" />
                <line x1="188" y1="88" x2="248" y2="46" />
                <line x1="188" y1="88" x2="236" y2="118" />
                <line x1="58" y1="86" x2="88" y2="124" />
                <line x1="88" y1="124" x2="156" y2="112" />
                <line x1="156" y1="112" x2="236" y2="118" />
              </g>
              <g fill="#d97706" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5">
                <circle cx="44" cy="36" r="7" />
                <circle cx="96" cy="28" r="7" />
                <circle cx="142" cy="52" r="7" />
                <circle cx="195" cy="30" r="7" />
                <circle cx="248" cy="46" r="7" />
                <circle cx="58" cy="86" r="7" />
                <circle cx="108" cy="82" r="7" />
                <circle cx="188" cy="88" r="7" />
                <circle cx="88" cy="124" r="7" />
                <circle cx="156" cy="112" r="7" />
                <circle cx="236" cy="118" r="7" />
              </g>
            </g>
          </svg>
        </div>
        <div class="lg:col-span-7 min-w-0 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300 space-y-2">
          <p v-if="orderView === 'crystalline'">
            <strong>結晶固體（Crystalline Solids）</strong>具有<strong>長程週期性秩序（Long-range order）</strong>，原子依固定幾何規律重複排列，因此在巨觀下會長出平整且具特定夾角的晶面（如黃鐵礦、石英、鑽石），並擁有<strong>明確的熔點</strong>與較高的堆積密度（例如結晶石英 SiO₂ 密度為 2.65 g/cm³）。
          </p>
          <p v-else>
            <strong>非晶質固體（Amorphous Solids）</strong>（源自希臘文「無固定形狀」）缺乏長程週期秩序，微觀結構類似「被凍結住的液體」。它沒有明確晶面，受熱時是在一段溫度區間內逐漸軟化，且堆積效率較低（例如非晶質二氧化矽玻璃密度僅約 2.2 g/cm³，常見例子還有橡膠與黑曜石）。
          </p>
        </div>
      </div>
    </div>

    <!-- Part 3: Unknown Solid Diagnostic Lab -->
    <div class="mt-6 pt-5 border-t border-stone-200 dark:border-stone-800">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
            互動實驗 · 未知固體鑑別挑戰
          </h3>
          <p class="text-xs text-slate-500 dark:text-stone-400">
            閱讀實驗室測得的物性數據，判斷該未知固體屬於哪一類！
          </p>
        </div>
        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="s in UNKNOWN_SAMPLES"
            :key="s.id"
            size="xs"
            :color="selectedSampleId === s.id ? 'primary' : 'neutral'"
            :variant="selectedSampleId === s.id ? 'solid' : 'soft'"
            @click="selectSample(s.id)"
          >
            {{ s.code }}
          </UButton>
        </div>
      </div>

      <div class="mt-3 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs sm:text-sm">
          <div class="rounded-lg bg-white dark:bg-stone-900 p-2.5 border border-stone-200/70 dark:border-stone-700/70">
            <span class="text-slate-500 dark:text-stone-400">外觀：</span>
            <strong class="text-slate-900 dark:text-stone-100">{{ currentSample.appearance }}</strong>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 p-2.5 border border-stone-200/70 dark:border-stone-700/70">
            <span class="text-slate-500 dark:text-stone-400">熔點：</span>
            <strong class="text-slate-900 dark:text-stone-100">{{ currentSample.mp }}</strong>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 p-2.5 border border-stone-200/70 dark:border-stone-700/70">
            <span class="text-slate-500 dark:text-stone-400">固態導電性：</span>
            <strong class="text-slate-900 dark:text-stone-100">{{ currentSample.solidCond }}</strong>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 p-2.5 border border-stone-200/70 dark:border-stone-700/70">
            <span class="text-slate-500 dark:text-stone-400">熔融／水溶液：</span>
            <strong class="text-slate-900 dark:text-stone-100">{{ currentSample.meltOrAqCond }}</strong>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 p-2.5 border border-stone-200/70 dark:border-stone-700/70">
            <span class="text-slate-500 dark:text-stone-400">溶解度：</span>
            <strong class="text-slate-900 dark:text-stone-100">{{ currentSample.solubility }}</strong>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 p-2.5 border border-stone-200/70 dark:border-stone-700/70">
            <span class="text-slate-500 dark:text-stone-400">力學測試：</span>
            <strong class="text-slate-900 dark:text-stone-100">{{ currentSample.mechanics }}</strong>
          </div>
        </div>

        <div class="mt-3 flex flex-wrap items-center gap-2">
          <span class="text-xs font-semibold text-slate-600 dark:text-stone-300">你的判定：</span>
          <UButton
            v-for="item in SOLID_TYPES"
            :key="'guess-' + item.id"
            size="xs"
            :color="userGuess === item.id ? (userGuess === currentSample.answer ? 'success' : 'error') : 'neutral'"
            :variant="userGuess === item.id ? 'solid' : 'outline'"
            @click="submitGuess(item.id)"
          >
            {{ item.nameZh }}
          </UButton>
        </div>

        <UAlert
          v-if="userGuess"
          class="mt-3"
          :color="userGuess === currentSample.answer ? 'success' : 'error'"
          variant="subtle"
          :title="userGuess === currentSample.answer ? `判定正確！${currentSample.code} 可能是：${currentSample.identityHint}` : '再檢視一次導電性與熔點線索！'"
          :description="currentSample.explanation"
        />
      </div>
    </div>
  </section>
</template>
