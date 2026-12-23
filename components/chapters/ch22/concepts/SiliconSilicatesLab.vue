<script setup lang="ts">
import { SILICATE_GEOMETRIES } from '~/utils/ch22Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const sharedVertices = ref(2) // default single chain SiO3^2-
const zoneProgress = ref(35)

const activeSilicate = computed(
  () => SILICATE_GEOMETRIES.find((g) => g.sharedVertices === sharedVertices.value) ?? SILICATE_GEOMETRIES[2]!
)

const glassTypes = [
  { name: '石英玻璃', additive: '純 SiO₂', feature: '高熔點（約 1600 °C）、極低熱膨脹，透紫外光。' },
  { name: '鈉鈣玻璃', additive: 'Na₂O + CaO', feature: '降低熔點、成本低廉，日常窗戶與玻璃瓶。' },
  { name: '硼矽酸鹽玻璃', additive: '加入 B₂O₃', feature: '耐劇烈冷熱溫差（Pyrex），實驗燒杯與咖啡壺。' },
  { name: '鉛水晶玻璃', additive: '以 PbO 取代 CaO', feature: '高密度、高折射率，光澤璀璨的裝飾酒杯。' },
  { name: '鈷藍色玻璃', additive: '少量 CoO', feature: '呈現深邃藍色的光學與裝飾玻璃。' }
]

function setShared(v: number) {
  sharedVertices.value = v
  emit('complete')
}

function resetLab() {
  sharedVertices.value = 2
  zoneProgress.value = 35
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 sm:p-6 shadow-sm space-y-5 dark:border-stone-800 dark:bg-stone-900">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="success" variant="subtle" size="xs">22-10 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">Silicon, Silicates &amp; Glass</span>
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          矽酸鹽共用頂點聚合模擬器 &amp; 區域熔融提純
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
        背景故事 · 滑嫩爽身粉與堅硬石英竟共用同一塊積木！
      </div>
      地殼超過 90% 由矽與氧組成，而 Si–O 鍵遠強於 Si–Si 鍵（386 vs 226 kJ/mol），因此矽的礦物世界幾乎都由同一塊積木——<strong>SiO₄⁴⁻ 四面體</strong>——拼成。決定它是柔軟滑順的爽身粉（片狀）還是堅硬無比的石英（三維網），只看每顆四面體<strong>與鄰居共用幾個氧原子頂點</strong>！
    </div>

    <!-- Vertex Sharing Explorer -->
    <div class="space-y-3">
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="g in SILICATE_GEOMETRIES"
          :key="g.sharedVertices"
          size="xs"
          :color="sharedVertices === g.sharedVertices ? 'success' : 'neutral'"
          :variant="sharedVertices === g.sharedVertices ? 'solid' : 'soft'"
          @click="setShared(g.sharedVertices)"
        >
          共用 {{ g.sharedVertices }} 頂點 · {{ g.formulaUnit }}
        </UButton>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
        <div class="lg:col-span-6 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4 min-w-0">
          <svg viewBox="0 0 360 190" class="w-full h-auto max-w-full select-none" role="img" :aria-label="activeSilicate.structureZh">
            <!-- Visual tetrahedron representation depending on shared vertices -->
            <g v-if="sharedVertices === 0">
              <polygon points="180,35 120,130 240,130" fill="var(--chem-svg-area-emerald)" stroke="#059669" stroke-width="2" />
              <circle cx="180" cy="95" r="14" fill="#b45309" />
              <text x="180" y="99" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Si</text>
              <circle cx="180" cy="35" r="9" fill="#e11d48" />
              <circle cx="120" cy="130" r="9" fill="#e11d48" />
              <circle cx="240" cy="130" r="9" fill="#e11d48" />
              <circle cx="180" cy="146" r="9" fill="#e11d48" />
              <text x="180" y="176" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">孤立 SiO₄⁴⁻：0 個共用氧，4 個未共用氧</text>
            </g>
            <g v-else-if="sharedVertices === 1">
              <polygon points="115,45 65,130 165,130" fill="var(--chem-svg-area-emerald)" stroke="#059669" stroke-width="2" />
              <polygon points="245,45 195,130 295,130" fill="var(--chem-svg-area-emerald)" stroke="#059669" stroke-width="2" />
              <circle cx="115" cy="98" r="13" fill="#b45309" />
              <text x="115" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Si</text>
              <circle cx="245" cy="98" r="13" fill="#b45309" />
              <text x="245" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Si</text>
              <circle cx="180" cy="130" r="11" fill="#0d9488" />
              <text x="180" y="134" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">橋</text>
              <text x="180" y="176" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">雙四面體 Si₂O₇⁶⁻：共用 1 個橋接氧</text>
            </g>
            <g v-else-if="sharedVertices === 2">
              <g v-for="i in 3" :key="i">
                <polygon :points="`${75 + (i-1)*105},50 ${30 + (i-1)*105},125 ${120 + (i-1)*105},125`" fill="var(--chem-svg-area-emerald)" stroke="#059669" stroke-width="2" />
                <circle :cx="75 + (i-1)*105" :cy="98" r="12" fill="#b45309" />
                <text :x="75 + (i-1)*105" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Si</text>
              </g>
              <circle cx="127" cy="125" r="10" fill="#0d9488" />
              <circle cx="232" cy="125" r="10" fill="#0d9488" />
              <text x="180" y="176" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">無限單鏈 SiO₃²⁻：2 + 2×(½) = 3 個 O / Si</text>
            </g>
            <g v-else-if="sharedVertices === 3">
              <g v-for="r in 2" :key="`r-${r}`">
                <g v-for="c in 3" :key="`c-${c}`">
                  <polygon
                    :points="`${80 + (c-1)*90},${28 + (r-1)*58} ${42 + (c-1)*90},${76 + (r-1)*58} ${118 + (c-1)*90},${76 + (r-1)*58}`"
                    fill="var(--chem-svg-area-emerald)"
                    stroke="#059669"
                    stroke-width="1.8"
                  />
                  <circle :cx="80 + (c-1)*90" :cy="60 + (r-1)*58" r="9" fill="#b45309" />
                </g>
              </g>
              <text x="180" y="176" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">片狀層 Si₂O₅²⁻：1 + 3×(½) = 2.5 個 O / Si（層間易滑動）</text>
            </g>
            <g v-else>
              <rect x="65" y="25" width="230" height="125" rx="14" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="2.5" stroke-dasharray="6 3" />
              <g v-for="(pt, i) in [[115,65],[180,55],[245,65],[140,115],[220,115]]" :key="i">
                <line v-if="i < 4" :x1="pt[0]" :y1="pt[1]" x2="180" y2="90" stroke="var(--chem-svg-axis)" stroke-width="2" />
                <circle :cx="pt[0]" :cy="pt[1]" r="12" fill="#b45309" />
                <text :x="pt[0]" :y="pt[1]! + 4" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Si</text>
              </g>
              <circle cx="180" cy="90" r="9" fill="#0d9488" />
              <text x="180" y="176" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">三維網狀石英 SiO₂：4×(½) = 2 個 O / Si（零電荷超硬）</text>
            </g>
          </svg>
        </div>

        <div class="lg:col-span-6 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-3 min-w-0">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="text-xs text-slate-500 dark:text-stone-400">{{ activeSilicate.structureEn }}</div>
              <div class="text-base font-extrabold text-slate-900 dark:text-stone-100">{{ activeSilicate.structureZh }}</div>
            </div>
            <UBadge color="success" variant="subtle" size="sm">{{ activeSilicate.formulaUnit }}</UBadge>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center text-xs">
            <div class="rounded bg-white dark:bg-stone-900 p-2 border border-stone-200 dark:border-stone-700">
              <div class="text-slate-500 dark:text-stone-400">O / Si 比值</div>
              <div class="font-bold text-teal-700 dark:text-teal-300">{{ activeSilicate.oPerSi }}</div>
            </div>
            <div class="rounded bg-white dark:bg-stone-900 p-2 border border-stone-200 dark:border-stone-700">
              <div class="text-slate-500 dark:text-stone-400">共用 / 獨立</div>
              <div class="font-bold text-slate-900 dark:text-stone-100">{{ activeSilicate.sharedO }} / {{ activeSilicate.unsharedO }}</div>
            </div>
            <div class="rounded bg-white dark:bg-stone-900 p-2 border border-stone-200 dark:border-stone-700">
              <div class="text-slate-500 dark:text-stone-400">單位淨電荷</div>
              <div class="font-bold text-amber-700 dark:text-amber-300">{{ activeSilicate.chargePerUnit }}</div>
            </div>
          </div>

          <div class="text-xs text-slate-700 dark:text-stone-300 space-y-1">
            <div><strong>代表礦物：</strong>{{ activeSilicate.mineralExampleZh }}</div>
            <p class="leading-relaxed">{{ activeSilicate.propertyNoteZh }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Zone Refining + Glass Additives -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <div class="lg:col-span-5 rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-3 min-w-0">
        <div class="flex justify-between text-xs font-bold text-slate-800 dark:text-stone-200">
          <span>區域熔融提純矽棒（掃描進度）</span>
          <span class="text-amber-700 dark:text-amber-300">{{ zoneProgress }}%</span>
        </div>
        <USlider v-model="zoneProgress" :min="10" :max="90" :step="5" color="warning" @update:model-value="emit('complete')" />
        <div class="relative h-10 rounded-lg border border-stone-300 dark:border-stone-700 overflow-hidden bg-slate-200 dark:bg-stone-800 flex items-center">
          <div class="h-full bg-emerald-500/80 transition-all" :style="{ width: `${Math.max(0, zoneProgress - 10)}%` }" />
          <div class="h-full w-8 bg-amber-500/90 shrink-0 flex items-center justify-center text-[10px] font-bold text-white">熔</div>
          <div class="h-full flex-1 bg-slate-400/50 dark:bg-stone-700" />
        </div>
        <p class="text-[11px] sm:text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
          左側已再結晶為 <strong>99.999999999%</strong> 超純半導體矽；雜質偏好留在液相熔融帶，隨加熱線圈一路被推向右端切除。
        </p>
      </div>

      <div class="lg:col-span-7 rounded-xl border border-stone-200 dark:border-stone-800 p-3.5 space-y-2 min-w-0">
        <div class="text-xs font-bold text-slate-800 dark:text-stone-200">玻璃添加劑如何改變性質？</div>
        <div class="w-full overflow-x-auto">
          <table class="w-full text-xs text-left border-collapse">
            <thead>
              <tr class="border-b border-stone-200 dark:border-stone-700 text-slate-500 dark:text-stone-400">
                <th class="py-1.5 pr-2">玻璃種類</th>
                <th class="py-1.5 px-2">主要添加物</th>
                <th class="py-1.5 pl-2">特性與用途</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-100 dark:divide-stone-800 text-slate-700 dark:text-stone-200">
              <tr v-for="gl in glassTypes" :key="gl.name">
                <td class="py-1.5 pr-2 font-bold">{{ gl.name }}</td>
                <td class="py-1.5 px-2 font-mono">{{ gl.additive }}</td>
                <td class="py-1.5 pl-2 text-slate-600 dark:text-stone-400">{{ gl.feature }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
</template>
