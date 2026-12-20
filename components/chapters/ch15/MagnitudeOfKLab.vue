<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  particleBoxCountsFromLogK,
  classifyMagnitudeOfK,
  formatKParts
} from '~/utils/ch15Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const logK = ref<number>(0)
const quizAnswer = ref<string | null>(null)

const kValue = computed(() => Math.pow(10, logK.value))
const kParts = computed(() => formatKParts(kValue.value))
const box = computed(() => particleBoxCountsFromLogK(logK.value, 24))
const cls = computed(() => classifyMagnitudeOfK(kValue.value))

// Balance beam tilt angle based on logK (-18 deg to +18 deg)
const tiltDeg = computed(() => Math.max(-18, Math.min(18, logK.value * 4.5)))

// Deterministic particle coordinates inside a 260×170 box
const particles = computed(() => {
  const cols = 6
  const list: { x: number; y: number; isProduct: boolean }[] = []
  for (let i = 0; i < 24; i++) {
    const col = i % cols
    const row = Math.floor(i / cols)
    const jx = ((i * 37) % 11) - 5
    const jy = ((i * 23) % 9) - 4
    list.push({
      x: 34 + col * 38 + jx,
      y: 30 + row * 36 + jy,
      isProduct: i < box.value.products
    })
  }
  return list
})

const realReactions = [
  { eq: 'CO(g) + Cl₂(g) ⇌ COCl₂(g)', label: '光氣合成 (100 °C)', kText: '4.56 × 10⁹', log: 5.5, side: '幾乎全為產物' },
  { eq: 'H₂(g) + I₂(g) ⇌ 2 HI(g)', label: '碘化氫形成 (448 °C)', kText: '50.5', log: 1.7, side: '產物明顯較多' },
  { eq: 'N₂O₄(g) ⇌ 2 NO₂(g)', label: 'N₂O₄ 解離 (100 °C)', kText: '0.212', log: -0.67, side: '兩者共存' },
  { eq: '½ N₂(g) + ½ O₂(g) ⇌ NO(g)', label: '空氣中生成 NO (300 K)', kText: '≈ 1 × 10⁻¹⁵', log: -5.5, side: '幾乎全為反應物' }
]

const miniBoxes = [
  { id: 'i', label: '容器 (i)', reactants: 4, products: 6, kc: 1.5 },
  { id: 'ii', label: '容器 (ii)', reactants: 9, products: 1, kc: 0.11 },
  { id: 'iii', label: '容器 (iii)', reactants: 2, products: 8, kc: 4.0 }
]

function pickRank(id: string) {
  quizAnswer.value = id
  emit('complete')
}

function resetDefaults() {
  logK.value = 0
  quizAnswer.value = null
}
</script>

<template>
  <section
    id="sec-magnitude-k"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="secondary" variant="subtle" size="xs">數量級直覺 · 產物傾向</UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-1">
          解讀平衡常數 K 的大小與粒子世界
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 不用動筆計算，一眼看穿反應到底「成不成功」
      </div>
      當你看到天氣預報說 40 °C，不必查公式就知道明天一定很熱；同樣地，化學家對平衡常數 <strong>K</strong> 也有一種「數量感」。如果 K = 4.56 × 10⁹（將近 50 億），代表分子比值中<strong>產物遠遠壓倒反應物</strong>（平衡向右偏移）；相反地，如果 K = 10⁻¹⁵，則表示室溫下的空氣幾乎不會自己反應變成有毒的一氧化氮！
    </div>

    <div class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-4">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs mb-1">
              <span class="font-medium text-slate-700 dark:text-stone-300">對數尺度 log₁₀(K)</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">
                K = {{ kParts.mantissa }}<template v-if="kParts.exp !== null"> × 10<sup>{{ kParts.exp }}</sup></template>
              </span>
            </div>
            <USlider v-model="logK" :min="-6" :max="6" :step="0.2" color="primary" @update:model-value="emit('complete')" />
            <div class="flex justify-between text-xs text-slate-500 dark:text-stone-400 font-mono mt-1">
              <span>10⁻⁶</span>
              <span>10⁰ (=1)</span>
              <span>10⁶</span>
            </div>
          </div>

          <div
            class="rounded-xl p-3 border text-xs leading-relaxed"
            :class="cls.position === 'right'
              ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50/60 dark:bg-emerald-950/35 text-emerald-800 dark:text-emerald-200'
              : cls.position === 'left'
                ? 'border-rose-300 dark:border-rose-700 bg-rose-50/60 dark:bg-rose-950/35 text-rose-800 dark:text-rose-200'
                : 'border-amber-300 dark:border-amber-700 bg-amber-50/60 dark:bg-amber-950/35 text-amber-800 dark:text-amber-200'"
          >
            <div class="font-bold mb-0.5">{{ cls.label }}</div>
            <div>{{ cls.description }}</div>
          </div>

          <div class="space-y-1.5 pt-2 border-t border-stone-200 dark:border-stone-700">
            <div class="text-xs font-bold text-slate-700 dark:text-stone-200">一鍵套用真實反應</div>
            <div class="flex flex-col gap-1.5">
              <UButton
                v-for="r in realReactions"
                :key="r.eq"
                size="xs"
                variant="soft"
                color="neutral"
                class="justify-between"
                @click="logK = Math.max(-6, Math.min(6, r.log)); emit('complete')"
              >
                <span class="truncate">{{ r.label }}</span>
                <span class="font-mono text-teal-700 dark:text-teal-300 shrink-0 ml-2">K = {{ r.kText }}</span>
              </UButton>
            </div>
          </div>
        </div>
      </div>

      <div class="lg:col-span-7 space-y-4 min-w-0">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- Equilibrium Seesaw SVG -->
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4 flex flex-col items-center justify-center">
            <div class="text-xs font-bold text-slate-800 dark:text-stone-100 mb-2">平衡偏向示意</div>
            <svg viewBox="0 0 280 170" class="w-full h-auto max-w-[260px] select-none">
              <!-- Base triangle -->
              <polygon points="140,108 118,146 162,146" fill="var(--chem-svg-grid-slate)" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
              <g :transform="`rotate(${tiltDeg} 140 108)`" style="transition: transform 0.3s ease;">
                <rect x="28" y="102" width="224" height="10" rx="5" fill="var(--chem-svg-axis)" />
                <!-- Left pan: Reactants -->
                <rect x="34" y="64" width="66" height="36" rx="6" fill="var(--chem-svg-area-rose)" stroke="#e11d48" stroke-width="1.5" />
                <text x="67" y="80" text-anchor="middle" fill="var(--chem-svg-rose-text)" font-size="11" font-weight="700">反應物</text>
                <text x="67" y="94" text-anchor="middle" fill="var(--chem-svg-rose-text)" font-size="11" font-family="monospace">{{ box.reactants }} 顆</text>
                <!-- Right pan: Products -->
                <rect x="180" y="64" width="66" height="36" rx="6" fill="var(--chem-svg-area-emerald)" stroke="#059669" stroke-width="1.5" />
                <text x="213" y="80" text-anchor="middle" fill="var(--chem-svg-emerald-text)" font-size="11" font-weight="700">產物</text>
                <text x="213" y="94" text-anchor="middle" fill="var(--chem-svg-emerald-text)" font-size="11" font-family="monospace">{{ box.products }} 顆</text>
              </g>
              <text x="140" y="164" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11">
                A(紅) ⇌ B(綠) · K = [B]/[A]
              </text>
            </svg>
          </div>

          <!-- Particle Box SVG -->
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4 flex flex-col items-center justify-center">
            <div class="text-xs font-bold text-slate-800 dark:text-stone-100 mb-2">24 顆分子的平衡粒子盒</div>
            <svg viewBox="0 0 260 170" class="w-full h-auto max-w-[260px] select-none">
              <rect x="10" y="10" width="240" height="150" rx="12" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="2" />
              <circle
                v-for="(pt, idx) in particles"
                :key="idx"
                :cx="pt.x"
                :cy="pt.y"
                r="10"
                :fill="pt.isProduct ? '#10b981' : '#f43f5e'"
                stroke="var(--chem-svg-point-stroke)"
                stroke-width="1.5"
                style="transition: fill 0.25s ease;"
              />
            </svg>
          </div>
        </div>

        <!-- Sample Particle-Box Ranking Challenge -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-100">
            看圖秒判挑戰 · 下列三個 1.0 L 容器（每顆球代表 0.10 mol，A 紅 ⇌ B 綠）中，<strong>由小到大</strong>的 K<sub>c</sub> 順序為何？
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div
              v-for="mb in miniBoxes"
              :key="mb.id"
              class="rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-2.5 text-center"
            >
              <div class="text-xs font-semibold mb-1">{{ mb.label }}</div>
              <svg viewBox="0 0 130 62" class="w-full h-auto max-w-[140px] mx-auto select-none">
                <rect x="4" y="4" width="122" height="54" rx="6" fill="var(--chem-svg-surface-alt)" stroke="var(--chem-svg-axis)" stroke-width="1.2" />
                <circle
                  v-for="i in 10"
                  :key="i"
                  :cx="20 + ((i - 1) % 5) * 22"
                  :cy="20 + Math.floor((i - 1) / 5) * 22"
                  r="7"
                  :fill="i <= mb.products ? '#10b981' : '#f43f5e'"
                />
              </svg>
              <div v-if="quizAnswer" class="text-xs font-mono text-teal-700 dark:text-teal-300 mt-1">
                K<sub>c</sub> = {{ mb.products }}/{{ mb.reactants }} = {{ mb.kc.toFixed(2) }}
              </div>
            </div>
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="opt in [
                { id: 'wrong1', label: '(i) < (ii) < (iii)' },
                { id: 'correct', label: '(ii) < (i) < (iii)' },
                { id: 'wrong2', label: '(iii) < (i) < (ii)' }
              ]"
              :key="opt.id"
              size="xs"
              :color="quizAnswer === opt.id ? (opt.id === 'correct' ? 'success' : 'error') : 'neutral'"
              :variant="quizAnswer === opt.id ? 'solid' : 'outline'"
              @click="pickRank(opt.id)"
            >
              {{ opt.label }}
            </UButton>
          </div>
          <p v-if="quizAnswer" class="text-xs font-semibold" :class="quizAnswer === 'correct' ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'">
            {{ quizAnswer === 'correct'
              ? '完全正確！產物（綠球）比例越多，K_c 越大：ii (0.11) < i (1.5) < iii (4.0)。'
              : '數數看每個容器裡綠球（產物）對紅球（反應物）的比值，綠球最少的是容器 (ii)！' }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
