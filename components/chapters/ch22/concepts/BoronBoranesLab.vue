<script setup lang="ts">
import { FIVE_HALIDE_SAMPLES, computeBoronOxidationStateInHydride } from '~/utils/ch22Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const viewMode = ref<'compare' | 'boric' | 'detective'>('compare')
const selectedSample = ref(0)

const b2h6Info = computeBoronOxidationStateInHydride('B2H6')
const bh3Info = computeBoronOxidationStateInHydride('BH3')
const nabh4Info = computeBoronOxidationStateInHydride('NaBH4')

const activeSample = computed(() => FIVE_HALIDE_SAMPLES[selectedSample.value] ?? FIVE_HALIDE_SAMPLES[0]!)

function setView(m: 'compare' | 'boric' | 'detective') {
  viewMode.value = m
  emit('complete')
}

function pickSample(idx: number) {
  selectedSample.value = idx
  emit('complete')
}

function resetLab() {
  viewMode.value = 'compare'
  selectedSample.value = 0
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 sm:p-6 shadow-sm space-y-5 dark:border-stone-800 dark:bg-stone-900">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="success" variant="subtle" size="xs">22-11 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">Boron, Boranes &amp; Unknown Halides</span>
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          缺電子的乙硼烷橋鍵、硼酸縮合與五物鑑定推理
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

    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 dark:bg-emerald-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
        背景故事 · 兩顆氫原子竟然「跨在兩個硼中間當橋樑」？
      </div>
      乙烷（C₂H₆）有 14 個價電子，兩顆碳手牽手形成標準 C–C 單鍵；但第 13 族唯一非金屬「硼」少一個電子，組成的<strong>乙硼烷（B₂H₆）</strong>只有 12 個價電子！於是兩顆氫原子挺身而出同時抱住兩個硼，形成奇特的「橋接氫（三中心二電子鍵）」。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="xs" :variant="viewMode === 'compare' ? 'solid' : 'outline'" color="success" @click="setView('compare')">
        1. C₂H₆ vs B₂H₆ 結構對照
      </UButton>
      <UButton size="xs" :variant="viewMode === 'boric' ? 'solid' : 'outline'" color="success" @click="setView('boric')">
        2. 硼酸縮合與 NaBH₄
      </UButton>
      <UButton size="xs" :variant="viewMode === 'detective' ? 'solid' : 'outline'" color="success" @click="setView('detective')">
        3. 五種氮磷鹵化物推理
      </UButton>
    </div>

    <!-- Mode 1: Ethane vs Diborane -->
    <div v-if="viewMode === 'compare'" class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4 space-y-2.5 min-w-0">
        <div class="flex items-center justify-between">
          <h3 class="font-bold text-sm text-slate-900 dark:text-stone-100">乙烷（C₂H₆）</h3>
          <UBadge color="primary" variant="subtle" size="xs">14 價電子 · 滿足八隅體</UBadge>
        </div>
        <svg viewBox="0 0 300 150" class="w-full h-auto max-w-full select-none">
          <line x1="100" y1="75" x2="200" y2="75" stroke="var(--chem-svg-axis)" stroke-width="3" />
          <line x1="100" y1="75" x2="55" y2="40" stroke="var(--chem-svg-axis)" stroke-width="2" />
          <line x1="100" y1="75" x2="55" y2="110" stroke="var(--chem-svg-axis)" stroke-width="2" />
          <line x1="100" y1="75" x2="100" y2="25" stroke="var(--chem-svg-axis)" stroke-width="2" />
          <line x1="200" y1="75" x2="245" y2="40" stroke="var(--chem-svg-axis)" stroke-width="2" />
          <line x1="200" y1="75" x2="245" y2="110" stroke="var(--chem-svg-axis)" stroke-width="2" />
          <line x1="200" y1="75" x2="200" y2="25" stroke="var(--chem-svg-axis)" stroke-width="2" />
          <circle cx="100" cy="75" r="16" fill="#0f766e" />
          <text x="100" y="79" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">C</text>
          <circle cx="200" cy="75" r="16" fill="#0f766e" />
          <text x="200" y="79" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">C</text>
          <g v-for="(p, i) in [[55,40],[55,110],[100,25],[245,40],[245,110],[200,25]]" :key="i">
            <circle :cx="p[0]" :cy="p[1]" r="10" fill="#64748b" />
            <text :x="p[0]" :y="p[1]! + 4" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">H</text>
          </g>
          <text x="150" y="138" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">標準 C–C 單鍵（2 中心 2 電子），室溫穩定</text>
        </svg>
      </div>

      <div class="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/30 p-4 space-y-2.5 min-w-0">
        <div class="flex items-center justify-between">
          <h3 class="font-bold text-sm text-slate-900 dark:text-stone-100">乙硼烷（B₂H₆）</h3>
          <UBadge color="warning" variant="subtle" size="xs">12 價電子 · 缺電子橋鍵</UBadge>
        </div>
        <svg viewBox="0 0 300 150" class="w-full h-auto max-w-full select-none">
          <!-- Bridge bonds -->
          <line x1="100" y1="75" x2="150" y2="35" stroke="#d97706" stroke-width="2.5" stroke-dasharray="4 2" />
          <line x1="150" y1="35" x2="200" y2="75" stroke="#d97706" stroke-width="2.5" stroke-dasharray="4 2" />
          <line x1="100" y1="75" x2="150" y2="115" stroke="#d97706" stroke-width="2.5" stroke-dasharray="4 2" />
          <line x1="150" y1="115" x2="200" y2="75" stroke="#d97706" stroke-width="2.5" stroke-dasharray="4 2" />
          <!-- Terminal bonds -->
          <line x1="100" y1="75" x2="52" y2="45" stroke="var(--chem-svg-axis)" stroke-width="2" />
          <line x1="100" y1="75" x2="52" y2="105" stroke="var(--chem-svg-axis)" stroke-width="2" />
          <line x1="200" y1="75" x2="248" y2="45" stroke="var(--chem-svg-axis)" stroke-width="2" />
          <line x1="200" y1="75" x2="248" y2="105" stroke="var(--chem-svg-axis)" stroke-width="2" />
          <circle cx="100" cy="75" r="16" fill="#047857" />
          <text x="100" y="79" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">B</text>
          <circle cx="200" cy="75" r="16" fill="#047857" />
          <text x="200" y="79" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">B</text>
          <g v-for="(p, i) in [[150,35],[150,115]]" :key="`br-${i}`">
            <circle :cx="p[0]" :cy="p[1]" r="11" fill="#d97706" />
            <text :x="p[0]" :y="p[1]! + 4" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">H</text>
          </g>
          <g v-for="(p, i) in [[52,45],[52,105],[248,45],[248,105]]" :key="`t-${i}`">
            <circle :cx="p[0]" :cy="p[1]" r="10" fill="#64748b" />
            <text :x="p[0]" :y="p[1]! + 4" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">H</text>
          </g>
          <text x="150" y="142" text-anchor="middle" font-size="11" fill="var(--chem-svg-amber-text)">橘色虛線：兩組「三中心二電子」B–H–B 橋鍵</text>
        </svg>
      </div>
    </div>

    <!-- Mode 2: Boric Acid Condensation & Borohydride -->
    <div v-else-if="viewMode === 'boric'" class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-2.5">
        <div class="font-bold text-sm text-slate-900 dark:text-stone-100">硼氫化合物三兄弟</div>
        <div class="space-y-2 text-xs">
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
            <span class="font-bold text-emerald-700 dark:text-emerald-300">BH₃（{{ bh3Info.totalValenceElectrons }} e⁻）</span>：{{ bh3Info.noteZh }}
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
            <span class="font-bold text-amber-700 dark:text-amber-300">B₂H₆（{{ b2h6Info.totalValenceElectrons }} e⁻）</span>：{{ b2h6Info.noteZh }}
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
            <span class="font-bold text-teal-700 dark:text-teal-300">NaBH₄（B: +{{ nabh4Info.bOx }}，H: {{ nabh4Info.hOx }}）</span>：{{ nabh4Info.noteZh }}
          </div>
        </div>
      </div>

      <div class="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/30 p-4 space-y-3">
        <div class="font-bold text-sm text-slate-900 dark:text-stone-100">硼酸（H₃BO₃）與硼砂脫水縮合</div>
        <div class="font-mono text-xs sm:text-sm font-bold text-emerald-900 dark:text-emerald-200">
          4 H₃BO₃(s) → H₂B₄O₇(s) + 5 H₂O(g)
        </div>
        <ul class="text-xs text-slate-700 dark:text-stone-300 space-y-1.5 list-disc list-inside leading-relaxed">
          <li><strong>硼酸（H₃BO₃ / B(OH)₃）：</strong>極弱酸（Ka = 5.8 × 10⁻¹⁰），稀溶液溫和到可用作洗眼液。</li>
          <li><strong>硼砂（Na₂B₄O₇·10H₂O）：</strong>四硼酸的含水鈉鹽，常見於潔劑與清潔用品。</li>
          <li><strong>乙硼烷燃燒：</strong>B₂H₆(g) + 3 O₂(g) → B₂O₃(s) + 3 H₂O(g)，ΔH° = −2030 kJ（極度放熱）。</li>
        </ul>
      </div>
    </div>

    <!-- Mode 3: 5 Unknown Halides Detective -->
    <div v-else class="space-y-3">
      <p class="text-xs sm:text-sm text-slate-600 dark:text-stone-400">
        點選桌上的五種未知氮／磷鹵化物，查看常溫狀態、幾何形狀與水解實驗線索：
      </p>
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="(s, idx) in FIVE_HALIDE_SAMPLES"
          :key="s.formula"
          size="xs"
          :color="s.canExpandOctet ? 'primary' : 'warning'"
          :variant="selectedSample === idx ? 'solid' : 'soft'"
          @click="pickSample(idx)"
        >
          {{ s.formula }}
        </UButton>
      </div>
      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        <div>
          <div class="text-slate-500 dark:text-stone-400">樣品分子</div>
          <div class="text-base font-extrabold text-slate-900 dark:text-stone-100">{{ activeSample.formula }}</div>
        </div>
        <div>
          <div class="text-slate-500 dark:text-stone-400">室溫狀態</div>
          <div class="font-bold text-teal-700 dark:text-teal-300">{{ activeSample.roomTempStateZh }}</div>
        </div>
        <div>
          <div class="text-slate-500 dark:text-stone-400">幾何結構</div>
          <div class="font-bold text-slate-800 dark:text-stone-100">{{ activeSample.geometryZh }}</div>
        </div>
        <div>
          <div class="text-slate-500 dark:text-stone-400">可否擴張八隅體</div>
          <UBadge :color="activeSample.canExpandOctet ? 'success' : 'error'" variant="subtle" size="xs">
            {{ activeSample.canExpandOctet ? '可以（第 3 週期 P）' : '不行（第 2 週期 N）' }}
          </UBadge>
        </div>
        <div class="sm:col-span-2 lg:col-span-4 border-t border-stone-200 dark:border-stone-700 pt-2 text-slate-700 dark:text-stone-300">
          <strong>加水反應特徵：</strong>{{ activeSample.reactsWithWaterZh }}
        </div>
      </div>
    </div>
  </section>
</template>
