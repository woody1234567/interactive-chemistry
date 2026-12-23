<script setup lang="ts">
import {
  ALKANE_ISOMERS,
  STRAIGHT_CHAIN_ALKANES,
  calculateOctaneNumber,
  combustionHeatPerCH2,
  mapLinear
} from '~/utils/ch24Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const carbonCount = ref(5)
const selectedFormula = ref<'C₄H₁₀' | 'C₅H₁₂'>('C₅H₁₂')
const isooctanePct = ref(91)
const interacted = ref(false)

const currentAlkane = computed(
  () => STRAIGHT_CHAIN_ALKANES.find((a) => a.carbons === carbonCount.value) ?? STRAIGHT_CHAIN_ALKANES[0]!
)

const filteredIsomers = computed(() =>
  ALKANE_ISOMERS.filter((item) => item.formula === selectedFormula.value)
)

const octaneRating = computed(() => calculateOctaneNumber(isooctanePct.value))

const chartPts = computed(() =>
  STRAIGHT_CHAIN_ALKANES.map((a) => ({
    ...a,
    x: mapLinear(a.carbons, 1, 10, 48, 360),
    y: mapLinear(a.bpC, -180, 200, 178, 22)
  }))
)

const polylinePoints = computed(() => chartPts.value.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '))
const roomTempY = mapLinear(25, -180, 200, 178, 22)

const cycloData = [
  { name: '環丙烷 (C₃H₆)', angle: '60°', ch2Count: 3, totalKj: -2089, note: '高度角張力，反應性顯著高於丙烷' },
  { name: '環戊烷 (C₅H₁₀)', angle: '108°', ch2Count: 5, totalKj: -3317, note: '接近 109.5°，環張力極低' }
]

function markDone() {
  if (!interacted.value) {
    interacted.value = true
    emit('complete')
  }
}

function resetLab() {
  carbonCount.value = 5
  selectedFormula.value = 'C₅H₁₂'
  isooctanePct.value = 91
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex flex-wrap items-center gap-2">
          <UBadge color="primary" variant="subtle" size="xs">24-2 互動實驗</UBadge>
          <h2 class="text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
            烷類沸點曲線、結構異構物與辛烷值
          </h2>
        </div>
        <p class="mt-1 text-xs text-slate-600 sm:text-sm dark:text-stone-400">
          Alkane Boiling Points, Constitutional Isomers &amp; Octane Rating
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

    <div class="rounded-xl border-l-4 border-teal-400 bg-teal-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-teal-950/35 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
        背景故事 · 瓦斯、汽油與蠟燭其實是同一家族？
      </div>
      家用天然氣的主成分甲烷、露營瓦斯瓶的丙烷、打火機裡的丁烷，到加油站賣的辛烷，全都是只由碳與氫單鍵構成的「烷類」。為什麼碳數只差幾個，室溫狀態就從氣體變液體再變固體？而加油站標示的 91 或 95 辛烷值又是怎麼算出來的？
    </div>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <!-- Controls -->
      <div class="min-w-0 lg:col-span-5 space-y-4">
        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/50 space-y-3">
          <div class="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-stone-200">
            <span>直鏈烷類碳數（C<sub>n</sub>H<sub>2n+2</sub>）</span>
            <span class="text-teal-700 dark:text-teal-300">n = {{ carbonCount }}</span>
          </div>
          <USlider
            v-model="carbonCount"
            :min="1"
            :max="10"
            :step="1"
            color="primary"
            @update:model-value="markDone"
          />
          <div class="grid grid-cols-2 gap-2.5">
            <div class="rounded-lg border border-stone-200 bg-white p-2.5 dark:border-stone-700 dark:bg-stone-900">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">名稱 / 分子式</div>
              <div class="text-sm font-bold text-slate-900 dark:text-stone-100">
                {{ currentAlkane.nameZh }} {{ currentAlkane.formula }}
              </div>
              <div class="text-[11px] text-slate-500 dark:text-stone-400">{{ currentAlkane.nameEn }}</div>
            </div>
            <div class="rounded-lg border border-stone-200 bg-white p-2.5 dark:border-stone-700 dark:bg-stone-900">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">沸點 / 25°C 相態</div>
              <div class="text-lg font-extrabold text-amber-700 dark:text-amber-300">
                {{ currentAlkane.bpC }}°C
              </div>
              <UBadge :color="currentAlkane.stateAt25C === '氣體' ? 'info' : 'success'" variant="subtle" size="xs">
                {{ currentAlkane.stateAt25C }}
              </UBadge>
            </div>
          </div>
          <div class="rounded-lg bg-white px-3 py-2 text-xs text-slate-600 border border-stone-200 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300">
            凝結結構式：<strong class="font-mono">{{ currentAlkane.condensed }}</strong>
          </div>
        </div>

        <!-- Octane Blend Calculator -->
        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/50 space-y-3">
          <div class="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-stone-200">
            <span>辛烷值混配模擬器</span>
            <span class="text-amber-700 dark:text-amber-300">{{ octaneRating }} Octane</span>
          </div>
          <USlider
            v-model="isooctanePct"
            :min="0"
            :max="100"
            :step="1"
            color="secondary"
            @update:model-value="markDone"
          />
          <div class="flex justify-between text-xs text-slate-600 dark:text-stone-300">
            <span>異辛烷 (100)：<strong>{{ isooctanePct }}%</strong></span>
            <span>正庚烷 (0)：<strong>{{ 100 - isooctanePct }}%</strong></span>
          </div>
          <div class="text-xs text-slate-600 dark:text-stone-400">
            直餾汽油含大量直鏈烷（辛烷值僅約 50），須經<strong>重組（reforming）</strong>轉成支鏈或經<strong>裂解（cracking）</strong>提高芳香烴比例。
          </div>
        </div>
      </div>

      <!-- SVG Boiling Point Chart -->
      <div class="min-w-0 lg:col-span-7 space-y-4">
        <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 dark:border-stone-800 dark:bg-stone-800/40">
          <div class="mb-2 text-xs font-semibold text-slate-700 dark:text-stone-200">
            直鏈烷類沸點趨勢（分散力隨碳數增強）
          </div>
          <svg
            viewBox="0 0 385 210"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="直鏈烷類沸點與碳數關係圖"
          >
            <!-- Grid lines -->
            <line v-for="t in [-150, -100, -50, 0, 50, 100, 150]" :key="t" x1="48" :y1="mapLinear(t, -180, 200, 178, 22)" x2="366" :y2="mapLinear(t, -180, 200, 178, 22)" stroke="var(--chem-svg-grid)" stroke-width="1" />
            <!-- Room temp 25°C reference -->
            <line x1="48" :y1="roomTempY" x2="366" :y2="roomTempY" stroke="#0d9488" stroke-dasharray="5 3" stroke-width="1.3" />
            <text x="362" :y="roomTempY - 5" text-anchor="end" class="fill-teal-700 dark:fill-teal-300" font-size="10" font-weight="700">室溫 25°C</text>
            <!-- Axes -->
            <line x1="48" y1="22" x2="48" y2="178" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line x1="48" y1="178" x2="366" y2="178" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <!-- Y axis labels -->
            <text v-for="t in [-150, -50, 50, 150]" :key="`yl-${t}`" x="42" :y="mapLinear(t, -180, 200, 178, 22) + 4" text-anchor="end" class="fill-slate-600 dark:fill-stone-400" font-size="10">{{ t }}</text>
            <text x="14" y="102" text-anchor="middle" transform="rotate(-90 14 102)" class="fill-slate-600 dark:fill-stone-400" font-size="10">沸點 (°C)</text>
            <!-- X axis labels -->
            <text v-for="pt in chartPts" :key="`xl-${pt.carbons}`" :x="pt.x" y="193" text-anchor="middle" class="fill-slate-600 dark:fill-stone-400" font-size="10">{{ pt.carbons }}</text>
            <text x="206" y="207" text-anchor="middle" class="fill-slate-600 dark:fill-stone-400" font-size="10">碳原子數 (n)</text>
            <!-- Curve -->
            <polyline :points="polylinePoints" fill="none" stroke="#0d9488" stroke-width="2.5" stroke-linejoin="round" />
            <!-- Points -->
            <circle
              v-for="pt in chartPts"
              :key="`pt-${pt.carbons}`"
              :cx="pt.x"
              :cy="pt.y"
              :r="pt.carbons === carbonCount ? 6.5 : 4"
              :fill="pt.carbons === carbonCount ? '#d97706' : '#0d9488'"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="1.8"
              class="cursor-pointer"
              @click="carbonCount = pt.carbons; markDone()"
            />
          </svg>
        </div>

        <!-- Ring Strain Quick Comparison -->
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div
            v-for="c in cycloData"
            :key="c.name"
            class="rounded-xl border border-stone-200 bg-stone-50/70 p-3 dark:border-stone-800 dark:bg-stone-800/50"
          >
            <div class="text-xs font-bold text-slate-900 dark:text-stone-100">{{ c.name }}</div>
            <div class="mt-1 text-xs text-slate-600 dark:text-stone-300">
              C–C–C 鍵角：<strong>{{ c.angle }}</strong>
            </div>
            <div class="text-xs font-bold text-rose-700 dark:text-rose-300">
              每 CH₂ 放熱：{{ combustionHeatPerCH2(c.totalKj, c.ch2Count).toFixed(1) }} kJ/mol
            </div>
            <div class="mt-1 text-[11px] text-slate-500 dark:text-stone-400">{{ c.note }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Isomers Explorer -->
    <div class="space-y-3">
      <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
          結構異構物與支鏈效應比較（IUPAC 命名原則）
        </div>
        <div class="flex flex-wrap gap-2">
          <UButton
            size="xs"
            :color="selectedFormula === 'C₄H₁₀' ? 'primary' : 'neutral'"
            :variant="selectedFormula === 'C₄H₁₀' ? 'solid' : 'outline'"
            @click="selectedFormula = 'C₄H₁₀'; markDone()"
          >
            C₄H₁₀（2 種）
          </UButton>
          <UButton
            size="xs"
            :color="selectedFormula === 'C₅H₁₂' ? 'primary' : 'neutral'"
            :variant="selectedFormula === 'C₅H₁₂' ? 'solid' : 'outline'"
            @click="selectedFormula = 'C₅H₁₂'; markDone()"
          >
            C₅H₁₂（3 種）
          </UButton>
        </div>
      </div>

      <div class="w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
        <table class="w-full min-w-[520px] text-left text-xs sm:text-sm">
          <thead class="bg-stone-100 text-slate-700 dark:bg-stone-800 dark:text-stone-200">
            <tr>
              <th class="px-3 py-2 font-semibold">IUPAC 名稱（俗名）</th>
              <th class="px-3 py-2 font-semibold">凝結式</th>
              <th class="px-3 py-2 font-semibold">支鏈數</th>
              <th class="px-3 py-2 font-semibold">熔點 (°C)</th>
              <th class="px-3 py-2 font-semibold">沸點 (°C)</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-stone-200 dark:divide-stone-800">
            <tr v-for="iso in filteredIsomers" :key="iso.id" class="bg-white dark:bg-stone-900">
              <td class="px-3 py-2 font-bold text-slate-900 dark:text-stone-100">
                {{ iso.iupac }} <span class="font-normal text-slate-500 dark:text-stone-400">({{ iso.common }})</span>
              </td>
              <td class="px-3 py-2 font-mono text-xs">{{ iso.condensed }}</td>
              <td class="px-3 py-2">{{ iso.branches }}</td>
              <td class="px-3 py-2">{{ iso.mpC }}</td>
              <td class="px-3 py-2 font-bold text-teal-700 dark:text-teal-300">{{ iso.bpC }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>
