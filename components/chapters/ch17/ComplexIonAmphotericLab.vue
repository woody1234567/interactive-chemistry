<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  COMPLEX_IONS,
  calcFreeMetalWithComplex,
  calcAgClSolubilityInNH3,
  calcAlOH3AmphotericSolubility,
  formatCh17Sci as formatSci
} from '~/utils/ch17Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('complex')
const tabs = [
  { label: '錯離子助溶與 Kf 平衡', value: 'complex' },
  { label: '兩性氫氧化物 U 型曲線', value: 'amphoteric' }
]

// Tab 1: Complex ion AgCl + NH3 & free Ag+ calculation
const nh3Conc = ref(0.20)
const initialAgM = ref(0.010)

const freeAgRes = computed(() =>
  calcFreeMetalWithComplex(initialAgM.value, nh3Conc.value, 1.7e7, 2)
)
const agclSolRes = computed(() => calcAgClSolubilityInNH3(nh3Conc.value))

// Tab 2: Amphoteric Al(OH)3 U-shaped solubility vs pH
const amphoPH = ref(7.0)
const alState = computed(() => calcAlOH3AmphotericSolubility(amphoPH.value))

const phToX = (ph: number) => 52 + (ph / 14) * 342
const logSolToY = (s: number) => {
  const logS = Math.log10(Math.max(s, 1e-10))
  const clamped = Math.min(1, Math.max(-10, logS))
  return 190 - ((clamped + 10) / 11) * 165
}

const alCurvePath = computed(() => {
  const pts: number[] = []
  for (let p = 1; p <= 13.5; p += 0.25) pts.push(p)
  return pts
    .map((p, i) => {
      const s = calcAlOH3AmphotericSolubility(p).totalSolubility
      return `${i === 0 ? 'M' : 'L'} ${phToX(p).toFixed(1)} ${logSolToY(s).toFixed(1)}`
    })
    .join(' ')
})

function resetDefaults() {
  nh3Conc.value = 0.20
  initialAgM.value = 0.010
  amphoPH.value = 7.0
}
</script>

<template>
  <section
    id="sec-complex-amphoteric"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 錯離子平衡（Kf）與兩性行為（Amphoterism）
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          讓難溶沉澱瞬間消失的魔法：錯離子助溶與兩性氫氧化物
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        @click="resetDefaults"
      >
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 濃氨水溶解氯化銀，與鋁土礦煉鋁的秘密
      </div>
      氯化銀（AgCl）幾乎不溶於水，連加酸都拿它沒轍；但只要滴入濃氨水（NH₃），白色沉澱竟瞬間化為澄清液體！因為金屬離子（路易斯酸）能與氨分子（路易斯鹼）結合，生成極穩定的水溶性<strong>錯離子（Complex Ion）Ag(NH₃)₂⁺</strong>，形成常數 <strong>K<sub>f</sub> = 1.7 × 10⁷</strong> 把游離 Ag⁺ 幾乎一掃而空。同理，氫氧化鋁 Al(OH)₃ 既能溶於強酸，也能與過量 OH⁻ 形成 Al(OH)₄⁻ 而溶於強鹼——這正是工業上分離鋁土礦中 Al₂O₃ 與紅鏽雜質 Fe₂O₃ 的核心原理！
    </div>

    <div class="mt-4">
      <UTabs
        :items="tabs"
        :model-value="activeTab"
        color="primary"
        @update:model-value="(v) => { activeTab = String(v); emit('complete') }"
      />
    </div>

    <!-- Tab 1: Complex Ion -->
    <div v-if="activeTab === 'complex'" class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/40 p-4 space-y-4">
          <div class="text-xs font-mono font-semibold text-slate-800 dark:text-stone-100 space-y-1">
            <div>AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)　(Ksp = 1.8 × 10⁻¹⁰)</div>
            <div>Ag⁺(aq) + 2 NH₃(aq) ⇌ Ag(NH₃)₂⁺(aq)　(Kf = 1.7 × 10⁷)</div>
            <div class="text-teal-700 dark:text-teal-300 pt-1 border-t border-stone-200 dark:border-stone-700">
              總反應 K = Ksp × Kf = {{ formatSci(agclSolRes.kOverall, 2) }}
            </div>
          </div>

          <div class="space-y-1.5">
            <div class="flex justify-between text-xs">
              <span class="font-medium text-slate-700 dark:text-stone-300">氨水濃度 [NH₃]</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ nh3Conc.toFixed(2) }} M</span>
            </div>
            <input
              v-model.number="nh3Conc"
              type="range"
              min="0.00"
              max="2.00"
              step="0.05"
              class="chem-slider"
              @input="emit('complete')"
            >
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/35 p-3">
            <div class="text-xs text-teal-800 dark:text-teal-300">AgCl 在此氨水中溶解度</div>
            <div class="mt-1 text-base font-bold font-mono text-teal-800 dark:text-teal-200">
              {{ formatSci(agclSolRes.molarSolubility, 2) }} M
            </div>
            <div class="text-xs text-teal-700 dark:text-teal-300 mt-0.5">
              比純水提升 {{ Math.round(agclSolRes.enhancementFactor) }} 倍
            </div>
          </div>

          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">0.010 M AgNO₃ 剩餘游離 [Ag⁺]</div>
            <div class="mt-1 text-base font-bold font-mono text-slate-900 dark:text-stone-100">
              {{ formatSci(freeAgRes.freeMetalM, 2) }} M
            </div>
            <div class="text-xs text-slate-500 dark:text-stone-400 mt-0.5">
              {{ (freeAgRes.fractionComplexed * 100).toFixed(4) }}% 已錯合
            </div>
          </div>
        </div>
      </div>

      <div class="lg:col-span-7 min-w-0">
        <div class="w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
          <table class="w-full text-left text-xs">
            <thead class="bg-stone-100 dark:bg-stone-800 text-slate-700 dark:text-stone-300">
              <tr>
                <th class="px-3 py-2 font-semibold">錯離子</th>
                <th class="px-3 py-2 font-semibold">形成常數 Kf (25 °C)</th>
                <th class="px-3 py-2 font-semibold">形成平衡方程式</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-200 dark:divide-stone-800 bg-white dark:bg-stone-900 text-slate-700 dark:text-stone-300">
              <tr v-for="c in COMPLEX_IONS" :key="c.id">
                <td class="px-3 py-2 font-mono font-bold text-teal-700 dark:text-teal-300 whitespace-nowrap">{{ c.formula }}</td>
                <td class="px-3 py-2 font-mono whitespace-nowrap">{{ formatSci(c.kf, 1) }}</td>
                <td class="px-3 py-2 font-mono whitespace-nowrap">{{ c.equation }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Tab 2: Amphoteric Al(OH)3 -->
    <div v-else class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="flex justify-between text-xs">
            <span class="font-medium text-slate-700 dark:text-stone-300">調整溶液 pH（觀察 Al(OH)₃ 兩性溶解）</span>
            <span class="font-mono font-bold text-teal-700 dark:text-teal-300">pH = {{ amphoPH.toFixed(1) }}</span>
          </div>
          <input
            v-model.number="amphoPH"
            type="range"
            min="1.0"
            max="13.5"
            step="0.5"
            class="chem-slider"
            @input="emit('complete')"
          >
          <div class="flex flex-wrap gap-1.5">
            <UButton size="xs" variant="soft" color="error" @click="amphoPH = 2.0; emit('complete')">強酸 (pH 2)</UButton>
            <UButton size="xs" variant="soft" color="neutral" @click="amphoPH = 7.0; emit('complete')">中性沉澱 (pH 7)</UButton>
            <UButton size="xs" variant="soft" color="primary" @click="amphoPH = 12.5; emit('complete')">強鹼錯合 (pH 12.5)</UButton>
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 space-y-2 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="font-bold text-slate-900 dark:text-stone-100">主要存在形態</span>
            <UBadge color="primary" variant="subtle">{{ alState.dominantForm }}</UBadge>
          </div>
          <div class="font-mono text-slate-700 dark:text-stone-300">
            總可溶鋁濃度 ≈ {{ formatSci(alState.totalSolubility, 2) }} M
          </div>
          <p class="text-slate-600 dark:text-stone-400 leading-relaxed">
            <strong>拜耳法（Bayer Process）精煉鋁土礦：</strong>將含雜質 Fe₂O₃ 的鋁土礦加入強鹼 NaOH，兩性的 Al₂O₃ 轉為可溶 <code>Al(OH)₄⁻</code>，而非兩性的 Fe₂O₃ 保持固體紅泥被過濾去除，最後再調酸析出高純度 Al(OH)₃！
          </p>
        </div>
      </div>

      <div class="lg:col-span-7 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-300 mb-2">
            兩性氫氧化物 Al(OH)₃ 的 U 型溶解度曲線（log S vs pH）
          </div>
          <svg
            viewBox="0 0 420 220"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="氫氧化鋁在酸鹼條件下的兩性U型溶解度曲線"
          >
            <!-- Precipitation zone highlight -->
            <rect :x="phToX(5)" y="25" :width="phToX(9.5) - phToX(5)" height="165" fill="var(--chem-svg-area-amber)" opacity="0.35" />
            <text :x="phToX(7.25)" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">沉澱區 Al(OH)₃(s)</text>

            <line x1="52" y1="25" x2="52" y2="190" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line x1="52" y1="190" x2="394" y2="190" stroke="var(--chem-svg-axis)" stroke-width="1.5" />

            <g v-for="p in [2, 4, 6, 8, 10, 12]" :key="p">
              <text :x="phToX(p)" y="206" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">{{ p }}</text>
            </g>
            <text x="224" y="219" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">溶液 pH</text>
            <text x="16" y="108" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)" transform="rotate(-90 16 108)">log(溶解度)</text>

            <path :d="alCurvePath" fill="none" stroke="#0d9488" stroke-width="2.6" />

            <text :x="phToX(2.5)" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-rose-text)">酸溶: Al³⁺</text>
            <text :x="phToX(12)" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">鹼溶: Al(OH)₄⁻</text>

            <circle
              :cx="phToX(amphoPH)"
              :cy="logSolToY(alState.totalSolubility)"
              r="6"
              fill="#0f766e"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="2"
            />
          </svg>
        </div>
      </div>
    </div>
  </section>
</template>
