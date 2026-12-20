<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  INITIAL_RATE_DATASETS,
  solveOrderFromPair,
  rateConstantUnit,
  computeRate,
  particleBoxRelativeRate,
  formatSci
} from '~/utils/ch14Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeDatasetId = ref<string>('nh4-no2')
const dataset = computed(
  () => INITIAL_RATE_DATASETS.find((d) => d.id === activeDatasetId.value) ?? INITIAL_RATE_DATASETS[0]!
)

const revealedA = ref(false)
const revealedB = ref(false)
const testConcA = ref(0.1)
const testConcB = ref(0.1)

function selectDataset(id: string) {
  activeDatasetId.value = id
  revealedA.value = false
  revealedB.value = false
  const ds = INITIAL_RATE_DATASETS.find((d) => d.id === id)!
  testConcA.value = ds.trials[0]!.cA
  testConcB.value = ds.trials[0]!.cB
  emit('complete')
}

const calcOrderA = computed(() => {
  const [i1, i2] = dataset.value.defaultPairA
  const t1 = dataset.value.trials[i1]!
  const t2 = dataset.value.trials[i2]!
  return Math.round(solveOrderFromPair(t1.cA, t2.cA, t1.rate, t2.rate))
})

const calcOrderB = computed(() => {
  const [i1, i2] = dataset.value.defaultPairB
  const t1 = dataset.value.trials[i1]!
  const t2 = dataset.value.trials[i2]!
  return Math.round(solveOrderFromPair(t1.cB, t2.cB, t1.rate, t2.rate))
})

const overallOrder = computed(() => dataset.value.orderA + dataset.value.orderB)
const kUnit = computed(() => rateConstantUnit(overallOrder.value))
const predictedRate = computed(() =>
  computeRate(dataset.value.k, testConcA.value, dataset.value.orderA, testConcB.value, dataset.value.orderB)
)

const rateLawString = computed(() => {
  const partA = dataset.value.orderA === 0 ? '' : `[${dataset.value.labelA}]${dataset.value.orderA === 1 ? '' : '²'}`
  const partB = dataset.value.orderB === 0 ? '' : `[${dataset.value.labelB}]${dataset.value.orderB === 1 ? '' : '²'}`
  return `Rate = k${partA}${partB}`
})

// ── Particle Box Ranking Interactive ──
const boxLaw = ref<'AB2' | 'A2B'>('AB2')
const boxes = [
  { id: 1, nA: 5, nB: 5 },
  { id: 2, nA: 7, nB: 3 },
  { id: 3, nA: 3, nB: 7 }
]

const boxResults = computed(() => {
  const oA = boxLaw.value === 'AB2' ? 1 : 2
  const oB = boxLaw.value === 'AB2' ? 2 : 1
  return boxes.map((b) => ({
    ...b,
    relRate: particleBoxRelativeRate(b.nA, b.nB, oA, oB)
  }))
})

const boxRankingText = computed(() =>
  [...boxResults.value]
    .sort((a, b) => a.relRate - b.relRate)
    .map((b) => `盒 ${b.id} (${b.relRate}k)`)
    .join(' < ')
)

function getSpherePositions(nA: number, nB: number) {
  const slots = [
    [22, 24], [48, 22], [74, 28], [32, 50], [60, 48],
    [82, 58], [20, 76], [46, 78], [72, 82], [36, 98]
  ]
  const out: { x: number; y: number; isA: boolean }[] = []
  for (let i = 0; i < nA + nB; i++) {
    const [x, y] = slots[i]!
    out.push({ x: x!, y: y!, isA: i < nA })
  }
  return out
}

function resetDefaults() {
  selectDataset('nh4-no2')
  boxLaw.value = 'AB2'
}
</script>

<template>
  <section
    id="sec-rate-laws"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="primary" variant="subtle" size="xs">核心定律 · 濃度與級數</UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-1">
          速率定律、反應級數與初速率法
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

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 酸雨侵蝕與「係數不等於次方」的真相
      </div>
      工業排放的硫氧化物與氮氧化物形成酸雨，加速侵蝕戶外石灰岩雕像。我們直覺知道酸越濃、侵蝕越快；但是把反應物濃度加倍時，速率一定會跟著加倍嗎？其實<strong>不一定</strong>——速率可能是 1 倍（零級）、2 倍（一級）甚至 4 倍（二級），且<strong>平衡方程式的係數絕不能直接抄來當次方</strong>，必須透過控制變因的初速率實驗逐一測定！
    </div>

    <!-- Dataset selector -->
    <div class="mt-4 flex flex-wrap gap-2">
      <UButton
        v-for="ds in INITIAL_RATE_DATASETS"
        :key="ds.id"
        size="xs"
        :color="activeDatasetId === ds.id ? 'primary' : 'neutral'"
        :variant="activeDatasetId === ds.id ? 'solid' : 'soft'"
        @click="selectDataset(ds.id)"
      >
        {{ ds.titleZh }}
      </UButton>
    </div>

    <div class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <!-- Left: Table -->
      <div class="lg:col-span-7 min-w-0 space-y-3">
        <div class="text-sm font-bold text-slate-900 dark:text-stone-100">{{ dataset.equation }}</div>
        <div class="w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
          <table class="w-full text-xs sm:text-sm text-left border-collapse">
            <thead class="bg-stone-100 dark:bg-stone-800 text-slate-700 dark:text-stone-200">
              <tr>
                <th class="px-3 py-2 font-semibold whitespace-nowrap">實驗編號</th>
                <th class="px-3 py-2 font-semibold whitespace-nowrap">[{{ dataset.labelA }}] (M)</th>
                <th class="px-3 py-2 font-semibold whitespace-nowrap">[{{ dataset.labelB }}] (M)</th>
                <th class="px-3 py-2 font-semibold whitespace-nowrap">初速率 (M/s)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-200 dark:divide-stone-800 bg-white dark:bg-stone-900">
              <tr
                v-for="(tr, idx) in dataset.trials"
                :key="tr.trial"
                :class="[
                  revealedA && dataset.defaultPairA.includes(idx) ? 'bg-teal-50/70 dark:bg-teal-950/40' : '',
                  revealedB && dataset.defaultPairB.includes(idx) ? 'bg-amber-50/70 dark:bg-amber-950/40' : ''
                ]"
              >
                <td class="px-3 py-2 font-medium text-slate-800 dark:text-stone-200">{{ tr.trial }}</td>
                <td class="px-3 py-2 font-mono text-slate-700 dark:text-stone-300">{{ tr.cA }}</td>
                <td class="px-3 py-2 font-mono text-slate-700 dark:text-stone-300">{{ tr.cB }}</td>
                <td class="px-3 py-2 font-mono font-semibold text-slate-900 dark:text-stone-100 whitespace-nowrap">{{ formatSci(tr.rate, 3) }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="flex flex-wrap gap-2">
          <UButton
            size="xs"
            color="primary"
            :variant="revealedA ? 'solid' : 'soft'"
            icon="i-lucide-search"
            @click="revealedA = true; emit('complete')"
          >
            比較實驗 {{ dataset.defaultPairA[0] + 1 }} &amp; {{ dataset.defaultPairA[1] + 1 }}（求 {{ dataset.labelA }} 級數）
          </UButton>
          <UButton
            size="xs"
            color="warning"
            :variant="revealedB ? 'solid' : 'soft'"
            icon="i-lucide-search"
            @click="revealedB = true; emit('complete')"
          >
            比較實驗 {{ dataset.defaultPairB[0] + 1 }} &amp; {{ dataset.defaultPairB[1] + 1 }}（求 {{ dataset.labelB }} 級數）
          </UButton>
        </div>
      </div>

      <!-- Right: Deduced Law & Predictor -->
      <div class="lg:col-span-5 min-w-0 space-y-3">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-stone-400">推導結果</div>
          <div class="grid grid-cols-2 gap-2 text-xs sm:text-sm">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-2.5">
              <div class="text-xs text-slate-500 dark:text-stone-400">{{ dataset.labelA }} 級數 (m)</div>
              <div class="text-lg font-bold text-teal-700 dark:text-teal-400">
                {{ revealedA ? `${calcOrderA} 級` : '？' }}
              </div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-2.5">
              <div class="text-xs text-slate-500 dark:text-stone-400">{{ dataset.labelB }} 級數 (n)</div>
              <div class="text-lg font-bold text-amber-700 dark:text-amber-400">
                {{ revealedB ? `${calcOrderB} 級` : '？' }}
              </div>
            </div>
          </div>

          <div v-if="revealedA && revealedB" class="rounded-lg bg-teal-50/70 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/70 p-3 space-y-1">
            <div class="text-sm font-bold text-teal-900 dark:text-teal-200 font-mono">{{ rateLawString }}</div>
            <div class="text-xs text-slate-700 dark:text-stone-300">
              總反應級數：<strong>{{ overallOrder }} 級</strong>｜
              速率常數 k = <strong>{{ formatSci(dataset.k, 3) }} {{ kUnit }}</strong>
            </div>
            <div class="text-xs text-slate-600 dark:text-stone-400 pt-1">{{ dataset.insightZh }}</div>
          </div>
          <div v-else class="text-xs text-slate-500 dark:text-stone-400">
            點擊左側兩個比較按鈕，觀察固定另一個反應物濃度時，速率如何隨濃度倍率變化。
          </div>
        </div>

        <!-- Predictor -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3 sm:p-4 space-y-3">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-200">代入任意濃度預測反應速率</div>
          <div>
            <div class="flex justify-between text-xs mb-1">
              <span class="text-slate-600 dark:text-stone-400">[{{ dataset.labelA }}]</span>
              <span class="font-mono font-semibold text-slate-800 dark:text-stone-100">{{ testConcA.toFixed(3) }} M</span>
            </div>
            <USlider v-model="testConcA" :min="0.01" :max="0.25" :step="0.01" color="primary" @update:model-value="emit('complete')" />
          </div>
          <div>
            <div class="flex justify-between text-xs mb-1">
              <span class="text-slate-600 dark:text-stone-400">[{{ dataset.labelB }}]</span>
              <span class="font-mono font-semibold text-slate-800 dark:text-stone-100">{{ testConcB.toFixed(3) }} M</span>
            </div>
            <USlider v-model="testConcB" :min="0.01" :max="0.25" :step="0.01" color="warning" @update:model-value="emit('complete')" />
          </div>
          <div class="text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400">
            預測速率：{{ formatSci(predictedRate, 2) }} M/s
          </div>
        </div>
      </div>
    </div>

    <!-- Particle Box Rate Comparison -->
    <div class="mt-6 pt-5 border-t border-stone-200 dark:border-stone-800">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
        <div>
          <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
            微觀粒子盒挑戰：哪一盒反應最快？（總數皆為 10 顆）
          </h3>
          <p class="text-xs text-slate-500 dark:text-stone-400">紅球代表 A、紫球代表 B；等體積下球數即代表相對濃度。</p>
        </div>
        <div class="flex flex-wrap gap-2">
          <UButton
            size="xs"
            :color="boxLaw === 'AB2' ? 'primary' : 'neutral'"
            :variant="boxLaw === 'AB2' ? 'solid' : 'soft'"
            @click="boxLaw = 'AB2'; emit('complete')"
          >
            Rate = k[A][B]²
          </UButton>
          <UButton
            size="xs"
            :color="boxLaw === 'A2B' ? 'primary' : 'neutral'"
            :variant="boxLaw === 'A2B' ? 'solid' : 'soft'"
            @click="boxLaw = 'A2B'; emit('complete')"
          >
            Rate = k[A]²[B]
          </UButton>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div
          v-for="b in boxResults"
          :key="b.id"
          class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 flex flex-col items-center"
        >
          <div class="text-xs font-bold text-slate-700 dark:text-stone-200 mb-1">
            盒子 {{ b.id }}（{{ b.nA }} A, {{ b.nB }} B）
          </div>
          <svg viewBox="0 0 104 114" class="w-full h-auto max-w-[140px] mx-auto select-none">
            <rect
              x="6"
              y="6"
              width="92"
              height="102"
              rx="8"
              fill="var(--chem-svg-surface)"
              stroke="var(--chem-svg-axis)"
              stroke-width="1.5"
            />
            <circle
              v-for="(s, idx) in getSpherePositions(b.nA, b.nB)"
              :key="idx"
              :cx="s.x"
              :cy="s.y"
              r="7.5"
              :fill="s.isA ? '#e11d48' : '#7c3aed'"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="1.2"
            />
          </svg>
          <div class="mt-2 text-sm font-bold text-teal-700 dark:text-teal-400 font-mono">
            {{ b.relRate }}k
          </div>
        </div>
      </div>

      <div class="mt-3 text-center text-xs sm:text-sm font-semibold text-slate-700 dark:text-stone-200">
        由慢到快排序：<span class="text-teal-700 dark:text-teal-400">{{ boxRankingText }}</span>
      </div>
    </div>
  </section>
</template>
