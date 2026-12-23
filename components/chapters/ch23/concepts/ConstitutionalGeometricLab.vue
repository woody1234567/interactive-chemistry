<script setup lang="ts">
const emit = defineEmits<{ (e: 'complete'): void }>()

type Mode = 'geometric' | 'linkage' | 'coordination' | 'tree'
const mode = ref<Mode>('geometric')
const geoComplex = ref<'pt-sq' | 'co-oct' | 'tet'>('pt-sq')
const geoIsomer = ref<'cis' | 'trans'>('cis')
const linkageMode = ref<'nitro' | 'nitrito'>('nitro')
const hydrationIdx = ref(0)

const hydrationIsomers = [
  {
    formula: '[Cr(OH₂)₆]Cl₃',
    colorZh: '藍紫色',
    colorHex: '#6d28d9',
    precipitate: '3 mol AgCl',
    ions: 4,
    desc: '6 個水分子全在配位圈內，3 個 Cl⁻ 全數在圈外成為游離平衡離子。'
  },
  {
    formula: '[Cr(OH₂)₅Cl]Cl₂·H₂O',
    colorZh: '藍綠色',
    colorHex: '#0d9488',
    precipitate: '2 mol AgCl',
    ions: 3,
    desc: '1 個 Cl⁻ 取代水分子進入配位圈，被逐出的水留在晶格中成為結晶水。'
  },
  {
    formula: '[Cr(OH₂)₄Cl₂]Cl·2H₂O',
    colorZh: '深綠色',
    colorHex: '#15803d',
    precipitate: '1 mol AgCl',
    ions: 2,
    desc: '2 個 Cl⁻ 進入配位圈，僅剩 1 個 Cl⁻ 可與 AgNO₃ 產生沉澱。'
  }
]

const activeHydration = computed(() => hydrationIsomers[hydrationIdx.value]!)

function setMode(m: Mode) {
  mode.value = m
  emit('complete')
}

function resetLab() {
  mode.value = 'geometric'
  geoComplex.value = 'pt-sq'
  geoIsomer.value = 'cis'
  linkageMode.value = 'nitro'
  hydrationIdx.value = 0
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="secondary" variant="subtle" size="xs">23-6</UBadge>
          <h2 class="text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
            構造異構物與幾何異構物探索器
          </h2>
        </div>
        <p class="mt-1 text-xs text-slate-500 sm:text-sm dark:text-stone-400">
          Constitutional &amp; Geometric Isomerism
        </p>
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

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-amber-950/30 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 決定生死的 90° 與 180°
      </div>
      化學式同樣寫作 [Pt(NH₃)₂Cl₂]，兩個氯離子相鄰（90°）的<strong>順鉑（cisplatin）</strong>是挽救無數生命的抗癌關鍵藥物，能與癌細胞 DNA 交聯阻止複製；把氯離子移到對角（180°）的<strong>反鉑（transplatin）</strong>卻完全無效。空間幾何微小差異，能造就天壤之別的化學性質！
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="xs" :color="mode === 'geometric' ? 'primary' : 'neutral'" :variant="mode === 'geometric' ? 'solid' : 'outline'" @click="setMode('geometric')">
        幾何異構（cis / trans）
      </UButton>
      <UButton size="xs" :color="mode === 'linkage' ? 'primary' : 'neutral'" :variant="mode === 'linkage' ? 'solid' : 'outline'" @click="setMode('linkage')">
        鍵結異構（NO₂⁻ vs ONO⁻）
      </UButton>
      <UButton size="xs" :color="mode === 'coordination' ? 'primary' : 'neutral'" :variant="mode === 'coordination' ? 'solid' : 'outline'" @click="setMode('coordination')">
        配位圈水合異構
      </UButton>
      <UButton size="xs" :color="mode === 'tree' ? 'primary' : 'neutral'" :variant="mode === 'tree' ? 'solid' : 'outline'" @click="setMode('tree')">
        異構物分類決策樹
      </UButton>
    </div>

    <!-- Geometric Tab -->
    <div v-if="mode === 'geometric'" class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <div class="min-w-0 rounded-xl border border-stone-200 bg-stone-50/40 p-4 lg:col-span-6 dark:border-stone-800 dark:bg-stone-800/40">
        <div class="mb-3 flex flex-wrap gap-2">
          <UButton size="xs" :variant="geoComplex === 'pt-sq' ? 'soft' : 'ghost'" color="secondary" @click="geoComplex = 'pt-sq'; emit('complete')">平面四方形 [Pt(NH₃)₂Cl₂]</UButton>
          <UButton size="xs" :variant="geoComplex === 'co-oct' ? 'soft' : 'ghost'" color="secondary" @click="geoComplex = 'co-oct'; emit('complete')">八面體 [Co(NH₃)₄Cl₂]⁺</UButton>
          <UButton size="xs" :variant="geoComplex === 'tet' ? 'soft' : 'ghost'" color="secondary" @click="geoComplex = 'tet'; emit('complete')">四面體 [Cd(H₂O)₂Cl₂]</UButton>
        </div>

        <svg viewBox="0 0 280 220" class="mx-auto h-auto w-full max-w-[280px] select-none" role="img" aria-label="幾何異構物結構示意圖">
          <!-- Square planar Pt(NH3)2Cl2 -->
          <g v-if="geoComplex === 'pt-sq'">
            <polygon points="75,155 105,65 205,65 175,155" fill="var(--chem-svg-area-amber)" fill-opacity="0.24" stroke="var(--chem-svg-axis)" stroke-dasharray="3 3" />
            <line x1="140" y1="110" x2="75" y2="155" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
            <line x1="140" y1="110" x2="175" y2="155" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
            <line x1="140" y1="110" x2="105" y2="65" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
            <line x1="140" y1="110" x2="205" y2="65" stroke="var(--chem-svg-axis)" stroke-width="2.5" />

            <!-- Ligands swap based on cis / trans -->
            <circle cx="75" cy="155" r="16" fill="#16a34a" />
            <text x="75" y="159" text-anchor="middle" font-size="11" font-weight="bold" fill="white">Cl</text>

            <circle :cx="geoIsomer === 'cis' ? 175 : 205" :cy="geoIsomer === 'cis' ? 155 : 65" r="16" fill="#16a34a" />
            <text :x="geoIsomer === 'cis' ? 175 : 205" :y="(geoIsomer === 'cis' ? 155 : 65) + 4" text-anchor="middle" font-size="11" font-weight="bold" fill="white">Cl</text>

            <circle cx="105" cy="65" r="16" fill="#0284c7" />
            <text x="105" y="69" text-anchor="middle" font-size="10" font-weight="bold" fill="white">NH₃</text>

            <circle :cx="geoIsomer === 'cis' ? 205 : 175" :cy="geoIsomer === 'cis' ? 65 : 155" r="16" fill="#0284c7" />
            <text :x="geoIsomer === 'cis' ? 205 : 175" :y="(geoIsomer === 'cis' ? 65 : 155) + 4" text-anchor="middle" font-size="10" font-weight="bold" fill="white">NH₃</text>

            <circle cx="140" cy="110" r="19" fill="#0d9488" />
            <text x="140" y="114" text-anchor="middle" font-size="12" font-weight="bold" fill="white">Pt</text>
            <text x="140" y="198" text-anchor="middle" font-size="11" font-weight="bold" fill="var(--chem-svg-text)">
              {{ geoIsomer === 'cis' ? 'cis-順鉑（Cl 相鄰 90°，具偶極矩）' : 'trans-反鉑（Cl 相對 180°，無淨偶極矩）' }}
            </text>
          </g>

          <!-- Octahedral Co(NH3)4Cl2 -->
          <g v-else-if="geoComplex === 'co-oct'">
            <polygon points="75,130 112,86 202,86 165,130" fill="var(--chem-svg-area-teal)" fill-opacity="0.22" stroke="var(--chem-svg-axis)" stroke-dasharray="3 3" />
            <line x1="140" y1="108" x2="140" y2="34" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
            <line x1="140" y1="108" x2="140" y2="180" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
            <line x1="140" y1="108" x2="75" y2="130" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
            <line x1="140" y1="108" x2="165" y2="130" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
            <line x1="140" y1="108" x2="112" y2="86" stroke="var(--chem-svg-axis)" stroke-width="2.2" stroke-dasharray="4 3" />
            <line x1="140" y1="108" x2="202" y2="86" stroke="var(--chem-svg-axis)" stroke-width="2.2" stroke-dasharray="4 3" />

            <!-- Top always Cl -->
            <circle cx="140" cy="34" r="14" fill="#16a34a" />
            <text x="140" y="38" text-anchor="middle" font-size="11" font-weight="bold" fill="white">Cl</text>

            <!-- Second Cl: adjacent (left) for cis, bottom for trans -->
            <circle :cx="geoIsomer === 'cis' ? 75 : 140" :cy="geoIsomer === 'cis' ? 130 : 180" r="14" fill="#16a34a" />
            <text :x="geoIsomer === 'cis' ? 75 : 140" :y="(geoIsomer === 'cis' ? 130 : 180) + 4" text-anchor="middle" font-size="11" font-weight="bold" fill="white">Cl</text>

            <circle :cx="geoIsomer === 'cis' ? 140 : 75" :cy="geoIsomer === 'cis' ? 180 : 130" r="14" fill="#0284c7" />
            <text :x="geoIsomer === 'cis' ? 140 : 75" :y="(geoIsomer === 'cis' ? 180 : 130) + 4" text-anchor="middle" font-size="10" font-weight="bold" fill="white">NH₃</text>

            <circle cx="165" cy="130" r="14" fill="#0284c7" />
            <text x="165" y="134" text-anchor="middle" font-size="10" font-weight="bold" fill="white">NH₃</text>
            <circle cx="112" cy="86" r="13" fill="#0284c7" />
            <text x="112" y="90" text-anchor="middle" font-size="10" font-weight="bold" fill="white">NH₃</text>
            <circle cx="202" cy="86" r="13" fill="#0284c7" />
            <text x="202" y="90" text-anchor="middle" font-size="10" font-weight="bold" fill="white">NH₃</text>

            <circle cx="140" cy="108" r="18" fill="#0d9488" />
            <text x="140" y="112" text-anchor="middle" font-size="12" font-weight="bold" fill="white">Co</text>
            <text x="140" y="212" text-anchor="middle" font-size="11" font-weight="bold" fill="var(--chem-svg-text)">
              {{ geoIsomer === 'cis' ? 'cis-[Co(NH₃)₄Cl₂]⁺（紫羅蘭色）' : 'trans-[Co(NH₃)₄Cl₂]⁺（鮮綠色）' }}
            </text>
          </g>

          <!-- Tetrahedral -->
          <g v-else>
            <line x1="140" y1="112" x2="140" y2="42" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
            <line x1="140" y1="112" x2="72" y2="152" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
            <line x1="140" y1="112" x2="202" y2="156" stroke="var(--chem-svg-axis)" stroke-width="4" />
            <line x1="140" y1="112" x2="196" y2="82" stroke="var(--chem-svg-muted)" stroke-width="2" stroke-dasharray="4 3" />
            <circle cx="140" cy="42" r="14" fill="#16a34a" />
            <text x="140" y="46" text-anchor="middle" font-size="11" font-weight="bold" fill="white">Cl</text>
            <circle cx="72" cy="152" r="14" fill="#16a34a" />
            <text x="72" y="156" text-anchor="middle" font-size="11" font-weight="bold" fill="white">Cl</text>
            <circle cx="202" cy="156" r="14" fill="#0284c7" />
            <text x="202" y="160" text-anchor="middle" font-size="10" font-weight="bold" fill="white">H₂O</text>
            <circle cx="196" cy="82" r="13" fill="#0284c7" />
            <text x="196" y="86" text-anchor="middle" font-size="10" font-weight="bold" fill="white">H₂O</text>
            <circle cx="140" cy="112" r="18" fill="#0d9488" />
            <text x="140" y="116" text-anchor="middle" font-size="12" font-weight="bold" fill="white">Cd</text>
            <text x="140" y="198" text-anchor="middle" font-size="11" font-weight="bold" fill="var(--chem-svg-amber-text)">
              四面體無順反異構！（任意兩鍵夾角皆為 109.5°）
            </text>
          </g>
        </svg>
      </div>

      <div class="min-w-0 space-y-4 lg:col-span-6">
        <div v-if="geoComplex !== 'tet'" class="flex flex-wrap gap-2">
          <UButton size="sm" :color="geoIsomer === 'cis' ? 'primary' : 'neutral'" :variant="geoIsomer === 'cis' ? 'solid' : 'outline'" @click="geoIsomer = 'cis'; emit('complete')">
            順式（cis，相鄰 90°）
          </UButton>
          <UButton size="sm" :color="geoIsomer === 'trans' ? 'secondary' : 'neutral'" :variant="geoIsomer === 'trans' ? 'solid' : 'outline'" @click="geoIsomer = 'trans'; emit('complete')">
            反式（trans，相對 180°）
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 bg-white p-4 text-xs leading-relaxed text-slate-700 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300 space-y-2">
          <template v-if="geoComplex === 'pt-sq'">
            <div class="font-bold text-slate-900 dark:text-stone-100">平面四方形 [Pt(NH₃)₂Cl₂] 性質對比</div>
            <div>• <strong>順鉑（cis）</strong>：兩個 Cl⁻ 相鄰，具有淨偶極矩；進入癌細胞後置換為水，能以 90° 距離同時與 DNA 兩個相鄰鳥糞嘌呤氮原子形成螯合交聯，破壞複製而毒殺癌細胞。</div>
            <div>• <strong>反鉑（trans）</strong>：兩個 Cl⁻ 相距 180°，極性彼此抵銷，且距離太遠無法與 DNA 雙氮螯合，沒有臨床抗癌活性。</div>
          </template>
          <template v-else-if="geoComplex === 'co-oct'">
            <div class="font-bold text-slate-900 dark:text-stone-100">八面體 [Co(NH₃)₄Cl₂]⁺ 幾何異構</div>
            <div>• 兩種異構物溶解後皆產生 2 個離子與 1 mol AgCl 沉澱，但因配體空間位置不同導致吸收波長改變：<strong>cis 為藍紫色</strong>，<strong>trans 為鮮綠色</strong>。</div>
            <div>• 若為八面體 MA₃B₃ 型（如 [Cr(OH₂)₃Cl₃]），亦有兩種幾何異構物（fac 面式與 mer 經式）。</div>
          </template>
          <template v-else>
            <div class="font-bold text-slate-900 dark:text-stone-100">為何四面體沒有順反異構物？</div>
            <div>• 四面體四個頂點彼此等價且相鄰，任意兩個配體間夾角都是 109.5°，不存在「相對」的位置，因此 <strong>MA₂B₂ 若分離出兩種異構物，即可斷定它必定是平面四方形</strong>！</div>
          </template>
        </div>
      </div>
    </div>

    <!-- Linkage Tab -->
    <div v-else-if="mode === 'linkage'" class="space-y-4">
      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="linkageMode === 'nitro' ? 'secondary' : 'neutral'" :variant="linkageMode === 'nitro' ? 'solid' : 'outline'" @click="linkageMode = 'nitro'; emit('complete')">
          硝基異構物（Nitro，透過 N 鍵結）
        </UButton>
        <UButton size="xs" :color="linkageMode === 'nitrito' ? 'error' : 'neutral'" :variant="linkageMode === 'nitrito' ? 'solid' : 'outline'" @click="linkageMode = 'nitrito'; emit('complete')">
          亞硝基異構物（Nitrito，透過 O 鍵結）
        </UButton>
      </div>
      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-4 text-center dark:border-stone-800 dark:bg-stone-800/40">
          <div class="mx-auto mb-3 h-14 w-14 rounded-full border-2 border-white shadow" :style="{ backgroundColor: linkageMode === 'nitro' ? '#eab308' : '#dc2626' }" />
          <div class="font-mono text-lg font-extrabold text-slate-900 dark:text-stone-100">
            {{ linkageMode === 'nitro' ? '[Co(NH₃)₅(NO₂)]²⁺' : '[Co(NH₃)₅(ONO)]²⁺' }}
          </div>
          <div class="mt-1 text-xs text-slate-600 dark:text-stone-400">
            {{ linkageMode === 'nitro' ? 'Co — N（黃色，N 予體場強較大）' : 'Co — O — N=O（紅色，O 予體場強較弱）' }}
          </div>
        </div>
        <div class="rounded-xl border border-stone-200 bg-white p-4 text-xs leading-relaxed text-slate-700 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300 space-y-2">
          <div class="font-bold text-slate-900 dark:text-stone-100">什麼是鍵結異構物（Linkage Isomers）？</div>
          <p>部分配體同時具有兩種不同的可能予體原子（兩可配體 ambidentate ligand），因此能以不同原子接上金屬離子，形成化學鍵不同但化學組成相同的構造異構物。</p>
          <p>另一經典例子是硫氰酸根 <strong>SCN⁻</strong>，可以透過 <strong>S 原子</strong>或 <strong>N 原子</strong>與過渡金屬鍵結。</p>
        </div>
      </div>
    </div>

    <!-- Coordination-Sphere Tab -->
    <div v-else-if="mode === 'coordination'" class="space-y-4">
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="(item, idx) in hydrationIsomers"
          :key="item.formula"
          size="xs"
          :color="hydrationIdx === idx ? 'primary' : 'neutral'"
          :variant="hydrationIdx === idx ? 'solid' : 'outline'"
          @click="hydrationIdx = idx; emit('complete')"
        >
          {{ item.formula }}
        </UButton>
      </div>
      <div class="rounded-xl border border-stone-200 bg-stone-50/50 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="font-mono text-xl font-extrabold text-slate-900 dark:text-stone-100">{{ activeHydration.formula }}</div>
          <span class="inline-flex items-center gap-1.5 text-xs font-bold">
            <span class="h-4 w-4 rounded-full border border-stone-300" :style="{ backgroundColor: activeHydration.colorHex }" />
            {{ activeHydration.colorZh }}
          </span>
        </div>
        <div class="grid grid-cols-2 gap-3 text-xs">
          <div class="rounded-lg bg-white p-2.5 dark:bg-stone-900">
            <span class="text-slate-500 dark:text-stone-400">溶解產生離子數：</span>
            <strong class="text-slate-900 dark:text-stone-100">{{ activeHydration.ions }} 個</strong>
          </div>
          <div class="rounded-lg bg-white p-2.5 dark:bg-stone-900">
            <span class="text-slate-500 dark:text-stone-400">過量 Ag⁺ 沉澱：</span>
            <strong class="text-emerald-700 dark:text-emerald-300">{{ activeHydration.precipitate }}</strong>
          </div>
        </div>
        <p class="text-xs leading-relaxed text-slate-700 dark:text-stone-300">{{ activeHydration.desc }}</p>
      </div>
    </div>

    <!-- Classification Decision Tree Tab -->
    <div v-else class="rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 dark:border-stone-800 dark:bg-stone-800/40">
      <svg viewBox="0 0 460 220" class="h-auto w-full max-w-full select-none" role="img" aria-label="配位異構物分類決策樹">
        <rect x="145" y="10" width="170" height="34" rx="8" fill="#0d9488" />
        <text x="230" y="31" text-anchor="middle" font-size="11" font-weight="bold" fill="white">相同化學組成（同原子）？</text>

        <line x1="230" y1="44" x2="230" y2="72" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
        <text x="238" y="61" font-size="10" fill="var(--chem-svg-teal-text)" font-weight="bold">是</text>

        <rect x="125" y="72" width="210" height="34" rx="8" fill="#d97706" />
        <text x="230" y="93" text-anchor="middle" font-size="11" font-weight="bold" fill="white">化學鍵連結對象完全相同？</text>

        <line x1="175" y1="106" x2="108" y2="136" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
        <line x1="285" y1="106" x2="352" y2="136" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
        <text x="122" y="120" font-size="10" fill="var(--chem-svg-rose-text)" font-weight="bold">否</text>
        <text x="326" y="120" font-size="10" fill="var(--chem-svg-teal-text)" font-weight="bold">是</text>

        <rect x="28" y="136" width="160" height="28" rx="6" fill="var(--chem-svg-area-rose)" stroke="#e11d48" />
        <text x="108" y="154" text-anchor="middle" font-size="11" font-weight="bold" fill="var(--chem-svg-rose-text)">構造異構物</text>
        <text x="108" y="182" text-anchor="middle" font-size="10" fill="var(--chem-svg-text)">• 鍵結異構（NO₂⁻/ONO⁻）</text>
        <text x="108" y="198" text-anchor="middle" font-size="10" fill="var(--chem-svg-text)">• 配位圈異構（水合異構）</text>

        <rect x="272" y="136" width="160" height="28" rx="6" fill="var(--chem-svg-area-emerald)" stroke="#059669" />
        <text x="352" y="154" text-anchor="middle" font-size="11" font-weight="bold" fill="var(--chem-svg-emerald-text)">立體異構物</text>
        <text x="352" y="182" text-anchor="middle" font-size="10" fill="var(--chem-svg-text)">• 幾何異構（cis / trans）</text>
        <text x="352" y="198" text-anchor="middle" font-size="10" fill="var(--chem-svg-text)">• 光學異構（手性鏡像）</text>
      </svg>
    </div>
  </section>
</template>
