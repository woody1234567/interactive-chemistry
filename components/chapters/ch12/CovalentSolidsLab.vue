<script setup lang="ts">
const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('0')
const tabItems = [
  { label: '分子固體：對稱性與熔沸點', value: '0' },
  { label: '共價網狀：鑽石 vs. 石墨', value: '1' }
]

interface MolecularSolidCase {
  id: string
  nameZh: string
  formula: string
  mpC: number
  bpC: number
  symmetryZh: string
  imfZh: string
  insight: string
}

const MOLECULAR_CASES: MolecularSolidCase[] = [
  {
    id: 'benzene',
    nameZh: '苯（Benzene）',
    formula: 'C₆H₆',
    mpC: 5,
    bpC: 80,
    symmetryZh: '高度對稱的平面六角環',
    imfZh: '僅有分散力（非極性）',
    insight: '因為分子高度對稱，在固態晶格中能像平整磁磚一樣緊密堆積，所以熔點（5 °C）竟然比分子量更大的甲苯高出 100 °C！'
  },
  {
    id: 'toluene',
    nameZh: '甲苯（Toluene）',
    formula: 'C₆H₅CH₃',
    mpC: -95,
    bpC: 111,
    symmetryZh: '多了一個突出的甲基（−CH₃），對稱性大幅下降',
    imfZh: '分散力略大於苯（分子量較大）',
    insight: '突出的甲基破壞了晶體堆積效率，導致熔點暴跌至 −95 °C；但進入液態後分子可自由翻滾，較大的分散力反而讓它的沸點（111 °C）高於苯！'
  },
  {
    id: 'phenol',
    nameZh: '苯酚（Phenol）',
    formula: 'C₆H₅OH',
    mpC: 43,
    bpC: 182,
    symmetryZh: '苯環接上羥基（−OH）',
    imfZh: '強分子間氫鍵 + 分散力',
    insight: '−OH 官能基能形成強大的分子間氫鍵，因此熔點（43 °C）與沸點（182 °C）全面超越苯與甲苯。'
  },
  {
    id: 'sucrose',
    nameZh: '蔗糖（Sucrose）',
    formula: 'C₁₂H₂₂O₁₁',
    mpC: 184,
    bpC: 200,
    symmetryZh: '大型雙醣分子',
    imfZh: '每個分子多達 8 個 −OH 基團形成密集氫鍵網',
    insight: '雖然仍是分子固體，但每個分子擁有 8 個氫鍵接點，使蔗糖在室溫為結晶固體，熔點高達 184 °C（超過約 200 °C 即分解焦糖化）。'
  }
]

const selectedMolId = ref('benzene')
const currentMol = computed(() => MOLECULAR_CASES.find((m) => m.id === selectedMolId.value) ?? MOLECULAR_CASES[0])

// Tab 2: Covalent-Network Solids
type NetworkId = 'diamond' | 'graphite' | 'bn' | 'quartz'
const selectedNetwork = ref<NetworkId>('diamond')

const NETWORK_SOLIDS: Record<NetworkId, {
  zh: string
  en: string
  hybridization: string
  geometry: string
  mp: string
  conductivity: string
  mechanics: string
  uses: string
}> = {
  diamond: {
    zh: '鑽石（Diamond）',
    en: 'C (sp³ 3D Network)',
    hybridization: 'sp³ 混成',
    geometry: '每個碳與 4 個碳形成正四面體單鍵（109.5°，結構同閃鋅礦）',
    mp: '3550 °C',
    conductivity: '電絕緣體（能隙 5.5 eV），卻是已知最強的導熱體之一',
    mechanics: '極度堅硬（三維剛性共價網）',
    uses: '工業切割鋸片、鑽頭、珠寶、散熱片'
  },
  graphite: {
    zh: '石墨（Graphite）',
    en: 'C (sp² Layered Network)',
    hybridization: 'sp² 混成',
    geometry: '層內六角蜂巢（C–C 鍵長 142 pm），層間相距 335 pm 僅靠分散力相吸',
    mp: '~3600 °C（昇華）',
    conductivity: '沿碳層方向具優良導電性（離域 π 電子）',
    mechanics: '碳層易滑動、質軟具油膩感',
    uses: '鉛筆筆芯、高溫潤滑劑、電池導電電極'
  },
  bn: {
    zh: '立方氮化硼（Cubic BN）',
    en: 'Boron Nitride (Isoelectronic with C)',
    hybridization: 'sp³ 混成',
    geometry: '與鑽石「等電子且同結構」（B 3 價 + N 5 價，平均 4 價電子）',
    mp: '~2970 °C',
    conductivity: '電絕緣體、導熱極佳',
    mechanics: '理論抗應力甚至可與鑽石匹敵，且高溫抗拒氧化',
    uses: '高溫切削與研磨刀具'
  },
  quartz: {
    zh: '石英與碳化矽（SiO₂ / SiC）',
    en: 'Quartz & Silicon Carbide',
    hybridization: 'sp³ 混成',
    geometry: 'Si 採正四面體四配位，形成延伸的三維共價網狀骨架',
    mp: 'SiO₂ 1710 °C；SiC 2700 °C',
    conductivity: 'SiO₂ 為絕緣體；SiC 為寬能隙半導體',
    mechanics: '高硬度、高熱穩定性、不溶於水',
    uses: '石英振盪器、光纖、高溫陶瓷、電動車功率元件（SiC）'
  }
}

function resetLab() {
  selectedMolId.value = 'benzene'
  selectedNetwork.value = 'diamond'
}
</script>

<template>
  <section
    id="sec-covalent-solids"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 分子固體與共價網狀固體
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          分子堆積對稱性、鑽石與石墨的極端反差
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetLab">
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
        背景故事 · 同樣是共價鍵，為何冰塊 0 °C 融化、鑽石 3550 °C 才熔？
      </div>
      冰塊（H₂O）與鑽石（C）的原子間都存在極強的共價鍵，但融化冰塊只需破壞分子之間的<strong>弱分子間作用力</strong>，而融化鑽石卻必須打斷遍布整顆晶體的<strong>共價鍵網</strong>！更神奇的是，鑽石與石墨都是 100% 純碳，卻一個堅硬透明絕緣、一個柔軟烏黑導電；而苯與甲苯只差一個小甲基，熔點竟然相差整整 100 °C。
    </div>

    <div class="mt-4">
      <UTabs v-model="activeTab" :items="tabItems" @update:model-value="emit('complete')" />
    </div>

    <!-- Tab 0: Molecular Solids -->
    <div v-if="activeTab === '0'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-6 min-w-0 space-y-3">
        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="m in MOLECULAR_CASES"
            :key="m.id"
            size="xs"
            :color="selectedMolId === m.id ? 'primary' : 'neutral'"
            :variant="selectedMolId === m.id ? 'solid' : 'outline'"
            @click="selectedMolId = m.id; emit('complete')"
          >
            {{ m.nameZh.split('（')[0] }} ({{ m.formula }})
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-4 text-xs sm:text-sm space-y-2.5">
          <div class="flex items-center justify-between">
            <strong class="text-base text-slate-900 dark:text-stone-100">{{ currentMol.nameZh }}</strong>
            <span class="font-mono text-teal-700 dark:text-teal-400">{{ currentMol.formula }}</span>
          </div>
          <div class="grid grid-cols-2 gap-2">
            <div class="rounded-lg bg-white dark:bg-stone-900 p-2.5 border border-stone-200/70 dark:border-stone-700/70">
              <div class="text-xs text-slate-500 dark:text-stone-400">熔點（m.p.）</div>
              <div class="font-mono font-bold text-teal-700 dark:text-teal-400">{{ currentMol.mpC }} °C</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 p-2.5 border border-stone-200/70 dark:border-stone-700/70">
              <div class="text-xs text-slate-500 dark:text-stone-400">沸點（b.p.）</div>
              <div class="font-mono font-bold text-amber-700 dark:text-amber-400">
                {{ currentMol.id === 'sucrose' ? '受熱分解' : `${currentMol.bpC} °C` }}
              </div>
            </div>
          </div>
          <p><strong>分子形狀與對稱性：</strong>{{ currentMol.symmetryZh }}</p>
          <p><strong>分子間作用力：</strong>{{ currentMol.imfZh }}</p>
          <UAlert color="primary" variant="subtle" :description="currentMol.insight" />
        </div>
      </div>

      <!-- Benzene vs Toluene vs Phenol comparison chart -->
      <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
        <div class="text-xs font-semibold text-slate-600 dark:text-stone-300 mb-2">
          苯、甲苯、苯酚之熔點與沸點對照（°C）
        </div>
        <svg viewBox="0 0 340 210" class="w-full h-auto max-w-full select-none">
          <rect x="6" y="6" width="328" height="198" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" />
          <!-- Zero line at y = 132 -->
          <line x1="40" y1="132" x2="318" y2="132" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
          <text x="34" y="136" text-anchor="end" fill="var(--chem-svg-muted)" font-size="10">0°C</text>
          <text x="34" y="82" text-anchor="end" fill="var(--chem-svg-muted)" font-size="10">100</text>
          <text x="34" y="34" text-anchor="end" fill="var(--chem-svg-muted)" font-size="10">200</text>
          <text x="34" y="180" text-anchor="end" fill="var(--chem-svg-muted)" font-size="10">-100</text>

          <!-- Benzene (mp 5, bp 80) -->
          <rect x="68" y="129" width="24" height="3" fill="#0d9488" />
          <rect x="96" y="92" width="24" height="40" fill="#d97706" rx="2" />
          <text x="80" y="124" text-anchor="middle" fill="var(--chem-svg-teal-text)" font-size="10" font-weight="700">5°</text>
          <text x="108" y="87" text-anchor="middle" fill="var(--chem-svg-amber-text)" font-size="10" font-weight="700">80°</text>
          <text x="94" y="196" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11" font-weight="600">苯</text>

          <!-- Toluene (mp -95, bp 111) -->
          <rect x="160" y="132" width="24" height="47" fill="#0d9488" rx="2" />
          <rect x="188" y="76" width="24" height="56" fill="#d97706" rx="2" />
          <text x="172" y="190" text-anchor="middle" fill="var(--chem-svg-teal-text)" font-size="10" font-weight="700">-95°</text>
          <text x="200" y="71" text-anchor="middle" fill="var(--chem-svg-amber-text)" font-size="10" font-weight="700">111°</text>
          <text x="186" y="196" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11" font-weight="600">甲苯</text>

          <!-- Phenol (mp 43, bp 182) -->
          <rect x="252" y="110" width="24" height="22" fill="#0d9488" rx="2" />
          <rect x="280" y="41" width="24" height="91" fill="#d97706" rx="2" />
          <text x="264" y="105" text-anchor="middle" fill="var(--chem-svg-teal-text)" font-size="10" font-weight="700">43°</text>
          <text x="292" y="36" text-anchor="middle" fill="var(--chem-svg-amber-text)" font-size="10" font-weight="700">182°</text>
          <text x="278" y="196" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11" font-weight="600">苯酚</text>

          <!-- Legend -->
          <rect x="52" y="16" width="10" height="10" fill="#0d9488" rx="2" />
          <text x="66" y="25" fill="var(--chem-svg-text)" font-size="10">熔點 (m.p.)</text>
          <rect x="136" y="16" width="10" height="10" fill="#d97706" rx="2" />
          <text x="150" y="25" fill="var(--chem-svg-text)" font-size="10">沸點 (b.p.)</text>
        </svg>
      </div>
    </div>

    <!-- Tab 1: Covalent-Network Solids -->
    <div v-else class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-6 min-w-0 space-y-3">
        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="id in (['diamond', 'graphite', 'bn', 'quartz'] as NetworkId[])"
            :key="id"
            size="xs"
            :color="selectedNetwork === id ? 'primary' : 'neutral'"
            :variant="selectedNetwork === id ? 'solid' : 'outline'"
            @click="selectedNetwork = id; emit('complete')"
          >
            {{ NETWORK_SOLIDS[id].zh.split('（')[0] }}
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-4 text-xs sm:text-sm space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <strong class="text-base text-slate-900 dark:text-stone-100">{{ NETWORK_SOLIDS[selectedNetwork].zh }}</strong>
            <UBadge color="success" variant="subtle" size="xs">{{ NETWORK_SOLIDS[selectedNetwork].hybridization }}</UBadge>
          </div>
          <p><strong>鍵結幾何：</strong>{{ NETWORK_SOLIDS[selectedNetwork].geometry }}</p>
          <p><strong>熔點：</strong><span class="font-mono font-semibold text-amber-700 dark:text-amber-400">{{ NETWORK_SOLIDS[selectedNetwork].mp }}</span></p>
          <p><strong>導電／導熱：</strong>{{ NETWORK_SOLIDS[selectedNetwork].conductivity }}</p>
          <p><strong>力學特性：</strong>{{ NETWORK_SOLIDS[selectedNetwork].mechanics }}</p>
          <p class="text-xs text-slate-500 dark:text-stone-400"><strong>代表應用：</strong>{{ NETWORK_SOLIDS[selectedNetwork].uses }}</p>
        </div>
      </div>

      <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
        <svg viewBox="0 0 340 205" class="w-full h-auto max-w-full select-none">
          <rect x="6" y="6" width="328" height="193" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" />
          <g v-if="selectedNetwork !== 'graphite'">
            <!-- 3D Tetrahedral network illustration -->
            <g stroke="var(--chem-svg-axis)" stroke-width="2.6">
              <line x1="170" y1="44" x2="170" y2="92" />
              <line x1="170" y1="92" x2="112" y2="128" />
              <line x1="170" y1="92" x2="228" y2="128" />
              <line x1="170" y1="92" x2="170" y2="150" />
              <line x1="112" y1="128" x2="66" y2="152" />
              <line x1="112" y1="128" x2="112" y2="82" />
              <line x1="228" y1="128" x2="274" y2="152" />
              <line x1="228" y1="128" x2="228" y2="82" />
            </g>
            <g stroke="var(--chem-svg-point-stroke)" stroke-width="2">
              <circle cx="170" cy="44" r="11" fill="#0d9488" />
              <circle cx="170" cy="92" r="13" fill="#0f766e" />
              <circle cx="112" cy="128" r="11" fill="#0d9488" />
              <circle cx="228" cy="128" r="11" fill="#0d9488" />
              <circle cx="170" cy="150" r="10" fill="#14b8a6" />
              <circle cx="66" cy="152" r="9" fill="#0d9488" />
              <circle cx="112" cy="82" r="9" fill="#0d9488" />
              <circle cx="274" cy="152" r="9" fill="#0d9488" />
              <circle cx="228" cy="82" r="9" fill="#0d9488" />
            </g>
            <text x="170" y="185" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11">
              sp³ 正四面體三維共價網（鍵角 109.5°），無自由電子故絕緣但極堅硬
            </text>
          </g>
          <g v-else>
            <!-- Graphite layered sheets -->
            <g stroke="var(--chem-svg-axis)" stroke-width="2.2">
              <!-- Top sheet -->
              <polygon points="75,58 115,44 155,58 155,74 115,88 75,74" fill="var(--chem-svg-area-teal)" />
              <polygon points="155,58 195,44 235,58 235,74 195,88 155,74" fill="var(--chem-svg-area-teal)" />
              <polygon points="235,58 270,46 270,74 235,74" fill="none" />
              <!-- Bottom sheet -->
              <polygon points="75,134 115,120 155,134 155,150 115,164 75,150" fill="var(--chem-svg-area-amber)" />
              <polygon points="155,134 195,120 235,134 235,150 195,164 155,150" fill="var(--chem-svg-area-amber)" />
            </g>
            <!-- Weak dispersion dashed lines between layers -->
            <g stroke="#e11d48" stroke-width="1.5" stroke-dasharray="4 4">
              <line x1="115" y1="88" x2="115" y2="120" />
              <line x1="195" y1="88" x2="195" y2="120" />
              <line x1="155" y1="74" x2="155" y2="134" />
            </g>
            <text x="288" y="108" text-anchor="middle" fill="var(--chem-svg-rose-text)" font-size="11" font-weight="700">335 pm</text>
            <text x="288" y="122" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="10">弱分散力</text>
            <text x="170" y="186" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11">
              層內 C–C = 142 pm（強 sp² + 離域 π 導電）；層間 335 pm 易滑動
            </text>
          </g>
        </svg>
      </div>
    </div>
  </section>
</template>
