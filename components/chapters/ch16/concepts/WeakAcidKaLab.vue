<script setup lang="ts">
import {
  WEAK_ACIDS,
  buildPercentIonizationCurve,
  formatCh16Sci,
  solveWeakAcidEquilibrium
} from '~/utils/ch16Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedAcidId = ref('hf')
const initialConc = ref(0.10)
const hasInteracted = ref(false)

function markInteracted() {
  if (!hasInteracted.value) {
    hasInteracted.value = true
    emit('complete')
  }
}

const currentAcid = computed(() => WEAK_ACIDS.find(a => a.id === selectedAcidId.value) ?? WEAK_ACIDS[5]!)
const eqResult = computed(() => solveWeakAcidEquilibrium(currentAcid.value.ka, initialConc.value))
const strongRefPh = computed(() => -Math.log10(initialConc.value))

// SVG plot for Percent Ionization vs Concentration (0 to 0.25 M)
const maxPlotConc = 0.25
const curvePoints = computed(() => buildPercentIonizationCurve(currentAcid.value.ka, maxPlotConc, 40))
const maxPlotPct = computed(() => {
  const peak = Math.max(...curvePoints.value.map(p => p.pct), eqResult.value.pctExact, 10)
  return Math.min(100, Math.ceil(peak / 10) * 10)
})

function mapX(conc: number): number {
  return 54 + (Math.min(conc, maxPlotConc) / maxPlotConc) * 290
}

function mapY(pct: number): number {
  return 186 - (Math.min(pct, maxPlotPct.value) / maxPlotPct.value) * 150
}

const svgPath = computed(() =>
  curvePoints.value
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(p.conc).toFixed(1)} ${mapY(p.pct).toFixed(1)}`)
    .join(' ')
)

function resetDefaults() {
  selectedAcidId.value = 'hf'
  initialConc.value = 0.10
}
</script>

<template>
  <section
    id="sec-weak-acid"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="flex flex-wrap items-center gap-2 mb-1">
          <UBadge color="secondary" variant="subtle" size="sm">弱酸平衡 · ICE 表</UBadge>
          <UBadge color="neutral" variant="soft" size="sm">Ka &amp; 5% 檢驗</UBadge>
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          弱酸解離常數 Ka、ICE 表求解與稀釋解離率
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 同樣是 1 M 的酸，為何鹽酸冒泡劇烈、醋酸卻慢條斯理？
      </div>
      自然界與食物中絕大多數酸都是「弱酸」（如醋酸、檸檬酸、維生素 C），它們只會<strong>部分解離</strong>。在 1 M 醋酸裡，實際游離出的 [H⁺] 只有約 0.004 M，不到同濃度鹽酸的兩百分之一，因此與金屬反應產生氫氣泡的速度慢上許多。更有趣的是：當你把弱酸<strong>加水稀釋</strong>，總 [H⁺] 雖然下降，但依勒沙特列原理，平衡會向右移動以補償粒子數變稀，結果「解離百分率」反而上升！
    </div>

    <div class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <!-- Controls & ICE Table -->
      <div class="lg:col-span-6 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-300">選擇弱酸（按 Ka 由大到小排列）</div>
          <div class="flex flex-wrap gap-1.5">
            <UButton
              v-for="acid in WEAK_ACIDS"
              :key="acid.id"
              size="xs"
              :color="selectedAcidId === acid.id ? 'secondary' : 'neutral'"
              :variant="selectedAcidId === acid.id ? 'solid' : 'outline'"
              @click="selectedAcidId = acid.id; markInteracted()"
            >
              {{ acid.formula }}
            </UButton>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="font-semibold text-slate-800 dark:text-stone-200">
              {{ currentAcid.nameZh }}（{{ currentAcid.nameEn }}）
            </span>
            <UBadge color="secondary" variant="subtle" size="sm">
              Ka = {{ formatCh16Sci(currentAcid.ka, 1) }}
            </UBadge>
          </div>
          <p class="text-xs text-slate-600 dark:text-stone-400">{{ currentAcid.noteZh }}</p>

          <div class="pt-1 space-y-1.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <label class="text-xs sm:text-sm font-semibold text-slate-700 dark:text-stone-300">
                初始濃度 [HA]₀
              </label>
              <span class="font-mono text-sm font-bold text-amber-700 dark:text-amber-300">
                {{ initialConc.toFixed(3) }} M
              </span>
            </div>
            <input
              v-model.number="initialConc"
              type="range"
              min="0.005"
              max="0.25"
              step="0.005"
              class="chem-slider-amber"
              @input="markInteracted"
            />
          </div>
        </div>

        <!-- ICE Table -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3 sm:p-4">
          <div class="text-xs font-bold text-slate-700 dark:text-stone-300 mb-2">
            ICE 平衡計算表（單位：M）
          </div>
          <div class="w-full overflow-x-auto">
            <table class="w-full text-xs sm:text-sm border-collapse text-center">
              <thead>
                <tr class="border-b border-stone-200 dark:border-stone-700 text-slate-600 dark:text-stone-400">
                  <th class="py-1.5 px-2 text-left">階段</th>
                  <th class="py-1.5 px-2 font-mono">{{ currentAcid.formula }}</th>
                  <th class="py-1.5 px-2 font-mono">H⁺</th>
                  <th class="py-1.5 px-2 font-mono">{{ currentAcid.conjugateBase }}</th>
                </tr>
              </thead>
              <tbody class="font-mono text-slate-800 dark:text-stone-200">
                <tr class="border-b border-stone-100 dark:border-stone-800">
                  <td class="py-1.5 px-2 text-left font-sans text-slate-500 dark:text-stone-400">初始 (I)</td>
                  <td class="py-1.5 px-2">{{ initialConc.toFixed(3) }}</td>
                  <td class="py-1.5 px-2">0</td>
                  <td class="py-1.5 px-2">0</td>
                </tr>
                <tr class="border-b border-stone-100 dark:border-stone-800">
                  <td class="py-1.5 px-2 text-left font-sans text-slate-500 dark:text-stone-400">變化 (C)</td>
                  <td class="py-1.5 px-2 text-rose-600 dark:text-rose-400">−x</td>
                  <td class="py-1.5 px-2 text-teal-700 dark:text-teal-300">+x</td>
                  <td class="py-1.5 px-2 text-teal-700 dark:text-teal-300">+x</td>
                </tr>
                <tr class="bg-stone-50/70 dark:bg-stone-800/50 font-semibold">
                  <td class="py-1.5 px-2 text-left font-sans text-slate-700 dark:text-stone-300">平衡 (E)</td>
                  <td class="py-1.5 px-2">{{ eqResult.eqUndissociated.toFixed(4) }}</td>
                  <td class="py-1.5 px-2 text-teal-700 dark:text-teal-300">{{ formatCh16Sci(eqResult.xExact, 2) }}</td>
                  <td class="py-1.5 px-2">{{ formatCh16Sci(eqResult.xExact, 2) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- 5% Rule vs Quadratic Comparison -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div
            class="rounded-xl border p-3"
            :class="eqResult.approxValid
              ? 'border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/50 dark:bg-emerald-950/30'
              : 'border-rose-200 dark:border-rose-800/70 bg-rose-50/50 dark:bg-rose-950/30'"
          >
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold text-slate-800 dark:text-stone-200">5% 近似法 (x ≈ √Ka·C)</span>
              <UBadge :color="eqResult.approxValid ? 'success' : 'error'" variant="solid" size="xs">
                {{ eqResult.approxValid ? '適用 (≤ 5%)' : '失效 (> 5%)' }}
              </UBadge>
            </div>
            <div class="font-mono text-sm font-bold mt-1 text-slate-900 dark:text-stone-100">
              pH = {{ eqResult.pHApprox.toFixed(2) }}（{{ eqResult.pctApprox.toFixed(1) }}%）
            </div>
          </div>

          <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/35 p-3">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold text-teal-800 dark:text-teal-300">二次方程式精確解</span>
              <UBadge color="primary" variant="subtle" size="xs">精準</UBadge>
            </div>
            <div class="font-mono text-sm font-bold mt-1 text-slate-900 dark:text-stone-100">
              pH = {{ eqResult.pHExact.toFixed(2) }}（解離 {{ eqResult.pctExact.toFixed(2) }}%）
            </div>
          </div>
        </div>
      </div>

      <!-- SVG Percent Ionization Curve -->
      <div class="lg:col-span-6 min-w-0 space-y-3">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="text-xs font-semibold text-slate-600 dark:text-stone-400 mb-2">
            解離百分率 vs. 初始濃度曲線（越稀釋，解離比例越高！）
          </div>
          <svg viewBox="0 0 370 230" class="w-full h-auto max-w-full select-none" role="img" aria-label="弱酸解離百分率隨濃度變化曲線">
            <!-- Axes -->
            <line x1="54" y1="30" x2="54" y2="186" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line x1="54" y1="186" x2="348" y2="186" stroke="var(--chem-svg-axis)" stroke-width="1.5" />

            <!-- 5% threshold line if visible -->
            <template v-if="maxPlotPct >= 5">
              <line
                x1="54"
                :y1="mapY(5)"
                x2="348"
                :y2="mapY(5)"
                stroke="var(--chem-svg-amber-text)"
                stroke-dasharray="4 3"
                stroke-width="1.2"
              />
              <text x="346" :y="mapY(5) - 4" font-size="10" font-weight="700" fill="var(--chem-svg-amber-text)" text-anchor="end">
                5% 近似門檻
              </text>
            </template>

            <!-- Y ticks -->
            <text x="48" y="39" font-size="11" fill="var(--chem-svg-muted)" text-anchor="end">{{ maxPlotPct }}%</text>
            <text x="48" y="114" font-size="11" fill="var(--chem-svg-muted)" text-anchor="end">{{ Math.round(maxPlotPct / 2) }}%</text>
            <text x="48" y="190" font-size="11" fill="var(--chem-svg-muted)" text-anchor="end">0%</text>

            <!-- X ticks -->
            <text x="54" y="203" font-size="11" fill="var(--chem-svg-muted)" text-anchor="middle">0</text>
            <text x="170" y="203" font-size="11" fill="var(--chem-svg-muted)" text-anchor="middle">0.10 M</text>
            <text x="286" y="203" font-size="11" fill="var(--chem-svg-muted)" text-anchor="middle">0.20 M</text>
            <text x="200" y="222" font-size="11" font-weight="600" fill="var(--chem-svg-text)" text-anchor="middle">
              弱酸初始濃度 [HA]₀ (M)
            </text>

            <!-- Curve -->
            <path :d="svgPath" fill="none" stroke="#e11d48" stroke-width="2.5" stroke-linecap="round" />

            <!-- Current point -->
            <line
              :x1="mapX(initialConc)"
              :y1="mapY(eqResult.pctExact)"
              :x2="mapX(initialConc)"
              y2="186"
              stroke="var(--chem-svg-teal-text)"
              stroke-dasharray="3 2"
            />
            <circle
              :cx="mapX(initialConc)"
              :cy="mapY(eqResult.pctExact)"
              r="5.5"
              fill="#0d9488"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="2"
            />
            <text
              :x="Math.min(285, mapX(initialConc) + 8)"
              :y="Math.max(24, mapY(eqResult.pctExact) - 8)"
              font-size="11"
              font-weight="700"
              fill="var(--chem-svg-teal-text)"
            >
              {{ eqResult.pctExact.toFixed(1) }}%
            </text>
          </svg>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-3.5 text-xs sm:text-sm text-slate-700 dark:text-stone-300">
          <strong>同濃度強弱酸對比</strong>：相同濃度（{{ initialConc.toFixed(3) }} M）下，強酸 HCl 的 pH 為
          <span class="font-mono font-bold text-rose-600 dark:text-rose-400">{{ strongRefPh.toFixed(2) }}</span>，而弱酸 {{ currentAcid.formula }} 的 pH 高達
          <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ eqResult.pHExact.toFixed(2) }}</span>（pH 越高代表酸性越弱）。
        </div>
      </div>
    </div>
  </section>
</template>
