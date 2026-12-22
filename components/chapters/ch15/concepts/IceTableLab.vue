<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  solveH2I2FromEqHI,
  solveH2I2Quadratic,
  solveWaterGasEquilibrium,
  formatK
} from '~/utils/ch15Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeTab = ref<string>('quadratic')
const tabItems = [
  { label: '由初始+單一平衡求 K', value: 'findK', icon: 'i-lucide-table' },
  { label: '已知 K 求平衡（二次方程）', value: 'quadratic', icon: 'i-lucide-trending-up' },
  { label: '異相 ICE 表（水煤氣）', value: 'watergas', icon: 'i-lucide-flame' }
]

// ── Tab 1: Find Kc from Initial + eq [HI] ──
const fInitH2 = ref<number>(1.0) // in 10^-3 M
const fInitI2 = ref<number>(2.0) // in 10^-3 M
const fEqHI = ref<number>(1.87) // in 10^-3 M

const fRes = computed(() =>
  solveH2I2FromEqHI(fInitH2.value * 1e-3, fInitI2.value * 1e-3, 0, Math.min(fEqHI.value, Math.min(fInitH2.value, fInitI2.value) * 2 - 0.02) * 1e-3)
)

// ── Tab 2: Quadratic Solver for H2 + I2 ⇌ 2 HI ──
const qInitH2 = ref<number>(1.0)
const qInitI2 = ref<number>(2.0)
const qKc = ref<number>(50.5)

const qRes = computed(() => solveH2I2Quadratic(qInitH2.value, qInitI2.value, 0, qKc.value))

// SVG Parabola f(x) = a x^2 + b x + c
const W = 400
const H = 220
const pad = { left: 46, right: 20, top: 22, bottom: 32 }
const pW = W - pad.left - pad.right
const pH = H - pad.top - pad.bottom

const parabolaGeom = computed(() => {
  const { a, b, c, validRoot, rejectedRoot, xMax } = qRes.value
  const xLow = Math.min(-0.2, validRoot - 0.35)
  const xHigh = Math.max(xMax + 0.5, Number.isFinite(rejectedRoot) ? rejectedRoot + 0.35 : 2.6)
  const samples: { x: number; y: number }[] = []
  let yMin = 0
  let yMax = 0
  for (let i = 0; i <= 80; i++) {
    const x = xLow + ((xHigh - xLow) * i) / 80
    const y = a * x * x + b * x + c
    samples.push({ x, y })
    if (i === 0 || y < yMin) yMin = y
    if (i === 0 || y > yMax) yMax = y
  }
  const margin = Math.max(5, (yMax - yMin) * 0.14)
  yMin = Math.min(yMin - margin, -margin)
  yMax = Math.max(yMax + margin, margin)

  const sx = (x: number) => pad.left + ((x - xLow) / (xHigh - xLow)) * pW
  const sy = (y: number) => pad.top + (1 - (y - yMin) / (yMax - yMin)) * pH
  const d = samples.map((p, i) => `${i === 0 ? 'M' : 'L'} ${sx(p.x).toFixed(1)} ${sy(p.y).toFixed(1)}`).join(' ')

  return {
    d,
    yZero: sy(0),
    validX: sx(validRoot),
    rejectedX: Number.isFinite(rejectedRoot) ? sx(rejectedRoot) : null,
    limitStart: sx(0),
    limitEnd: sx(xMax)
  }
})

// ── Tab 3: Water Gas Heterogeneous ICE Table ──
const wgH2O = ref<number>(0.1) // mol
const wgVol = ref<number>(1.0) // L
const wgRes = computed(() => solveWaterGasEquilibrium(wgH2O.value, wgVol.value, 1073, 14.3))

function resetDefaults() {
  fInitH2.value = 1.0
  fInitI2.value = 2.0
  fEqHI.value = 1.87
  qInitH2.value = 1.0
  qInitI2.value = 2.0
  qKc.value = 50.5
  wgH2O.value = 0.1
  wgVol.value = 1.0
}
</script>

<template>
  <section
    id="sec-ice-table"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="primary" variant="subtle" size="xs">定量計算核心 · ICE 表</UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-1">
          ICE 表實戰：從初始條件推導平衡濃度
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 像記帳一樣追蹤每一分濃度變化
      </div>
      在化學合成或工業生產裡，我們往往只知道「一開始放了多少原料（<strong>I</strong>nitial）」以及「反應的平衡常數 K」，卻想知道最後到底能產出多少東西（<strong>E</strong>quilibrium）。<strong>ICE 表</strong>就像一張分子記帳表，用化學計量係數把「變化量（<strong>C</strong>hange）」串起來；遇到一元二次方程式時，記得檢查哪一個解會導致<strong>負濃度</strong>並果斷捨棄！
    </div>

    <div class="mt-4">
      <UTabs v-model="activeTab" :items="tabItems" color="primary" @update:model-value="emit('complete')" />
    </div>

    <!-- Tab 1: Find K from Initial + one Equilibrium value -->
    <div v-if="activeTab === 'findK'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-4">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-100">H₂(g) + I₂(g) ⇌ 2 HI(g)（448 °C）</div>
          <div>
            <div class="flex justify-between text-xs mb-1">
              <span>初始 [H₂]₀ (×10⁻³ M)</span>
              <span class="font-mono font-bold">{{ fInitH2.toFixed(2) }}</span>
            </div>
            <USlider v-model="fInitH2" :min="0.5" :max="2.5" :step="0.05" color="primary" @update:model-value="emit('complete')" />
          </div>
          <div>
            <div class="flex justify-between text-xs mb-1">
              <span>初始 [I₂]₀ (×10⁻³ M)</span>
              <span class="font-mono font-bold">{{ fInitI2.toFixed(2) }}</span>
            </div>
            <USlider v-model="fInitI2" :min="1.0" :max="3.0" :step="0.05" color="primary" @update:model-value="emit('complete')" />
          </div>
          <div>
            <div class="flex justify-between text-xs mb-1">
              <span class="text-amber-700 dark:text-amber-400">實測平衡 [HI] (×10⁻³ M)</span>
              <span class="font-mono font-bold">{{ (fRes.eqHI * 1e3).toFixed(2) }}</span>
            </div>
            <USlider v-model="fEqHI" :min="0.2" :max="Math.max(0.4, Math.min(fInitH2, fInitI2) * 2 - 0.05)" :step="0.01" color="warning" @update:model-value="emit('complete')" />
          </div>
        </div>
      </div>

      <div class="lg:col-span-7 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="w-full overflow-x-auto">
            <table class="w-full text-xs text-center border-collapse">
              <thead>
                <tr class="border-b border-stone-300 dark:border-stone-700 text-slate-600 dark:text-stone-400">
                  <th class="py-2 px-2 text-left">單位：10⁻³ M</th>
                  <th class="py-2 px-2">H₂(g)</th>
                  <th class="py-2 px-2">I₂(g)</th>
                  <th class="py-2 px-2">2 HI(g)</th>
                </tr>
              </thead>
              <tbody class="font-mono">
                <tr class="border-b border-stone-200 dark:border-stone-800">
                  <td class="py-2 px-2 text-left font-sans font-semibold">I（初始）</td>
                  <td class="py-2 px-2">{{ fInitH2.toFixed(3) }}</td>
                  <td class="py-2 px-2">{{ fInitI2.toFixed(3) }}</td>
                  <td class="py-2 px-2">0.000</td>
                </tr>
                <tr class="border-b border-stone-200 dark:border-stone-800 text-amber-700 dark:text-amber-300">
                  <td class="py-2 px-2 text-left font-sans font-semibold">C（變化）</td>
                  <td class="py-2 px-2">{{ (fRes.changeH2 * 1e3).toFixed(3) }}</td>
                  <td class="py-2 px-2">{{ (fRes.changeI2 * 1e3).toFixed(3) }}</td>
                  <td class="py-2 px-2">+{{ (fRes.changeHI * 1e3).toFixed(3) }}</td>
                </tr>
                <tr class="font-bold text-teal-700 dark:text-teal-300">
                  <td class="py-2 px-2 text-left font-sans">E（平衡）</td>
                  <td class="py-2 px-2">{{ (fRes.eqH2 * 1e3).toFixed(3) }}</td>
                  <td class="py-2 px-2">{{ (fRes.eqI2 * 1e3).toFixed(3) }}</td>
                  <td class="py-2 px-2">{{ (fRes.eqHI * 1e3).toFixed(3) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="rounded-lg bg-teal-50/70 dark:bg-teal-950/40 border border-teal-300 dark:border-teal-700 p-3 text-center">
            <div class="text-xs text-teal-800 dark:text-teal-300">求得平衡常數 K<sub>c</sub> = [HI]² / ([H₂][I₂])</div>
            <div class="font-mono text-2xl font-bold text-teal-700 dark:text-teal-200">
              {{ Number.isFinite(fRes.kc) ? formatK(fRes.kc) : '—' }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Tab 2: Quadratic Solver -->
    <div v-else-if="activeTab === 'quadratic'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-4">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-100">H₂(g) + I₂(g) ⇌ 2 HI(g)（求解未知 x）</div>
          <div>
            <div class="flex justify-between text-xs mb-1">
              <span>初始 [H₂]₀ (M)</span>
              <span class="font-mono font-bold">{{ qInitH2.toFixed(2) }} M</span>
            </div>
            <USlider v-model="qInitH2" :min="0.5" :max="2.5" :step="0.1" color="primary" @update:model-value="emit('complete')" />
          </div>
          <div>
            <div class="flex justify-between text-xs mb-1">
              <span>初始 [I₂]₀ (M)</span>
              <span class="font-mono font-bold">{{ qInitI2.toFixed(2) }} M</span>
            </div>
            <USlider v-model="qInitI2" :min="0.5" :max="3.0" :step="0.1" color="primary" @update:model-value="emit('complete')" />
          </div>
          <div>
            <div class="flex justify-between text-xs mb-1">
              <span class="text-amber-700 dark:text-amber-400">給定 K<sub>c</sub></span>
              <span class="font-mono font-bold">{{ qKc.toFixed(1) }}</span>
            </div>
            <USlider v-model="qKc" :min="5" :max="100" :step="0.5" color="warning" @update:model-value="emit('complete')" />
          </div>

          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 text-xs font-mono space-y-1">
            <div class="text-slate-500 dark:text-stone-400 font-sans">展開二次方程式：</div>
            <div class="font-bold text-slate-800 dark:text-stone-100">
              {{ qRes.a.toFixed(1) }}x² {{ qRes.b >= 0 ? '+' : '−' }} {{ Math.abs(qRes.b).toFixed(1) }}x {{ qRes.c >= 0 ? '+' : '−' }} {{ Math.abs(qRes.c).toFixed(1) }} = 0
            </div>
            <div class="text-emerald-700 dark:text-emerald-300 font-bold">
              ✓ 採納合理解：x = {{ qRes.validRoot.toFixed(3) }} M
            </div>
            <div v-if="Number.isFinite(qRes.rejectedRoot)" class="text-rose-700 dark:text-rose-300">
              ✕ 捨棄（產生負濃度）：x = {{ qRes.rejectedRoot.toFixed(3) }} M
            </div>
          </div>
        </div>
      </div>

      <div class="lg:col-span-7 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-100 mb-2">
            二次函數與物理可行區間（綠區：0 ≤ x ≤ {{ qRes.xMax.toFixed(2) }}）
          </div>
          <svg :viewBox="`0 0 ${W} ${H}`" class="w-full h-auto max-w-full select-none">
            <!-- Feasible band -->
            <rect
              :x="parabolaGeom.limitStart"
              :y="pad.top"
              :width="Math.max(0, parabolaGeom.limitEnd - parabolaGeom.limitStart)"
              :height="pH"
              fill="var(--chem-svg-area-emerald)"
              opacity="0.45"
            />
            <!-- x-axis (y = 0) -->
            <line :x1="pad.left" :y1="parabolaGeom.yZero" :x2="W - pad.right" :y2="parabolaGeom.yZero" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <!-- Parabola path -->
            <path :d="parabolaGeom.d" fill="none" stroke="#0d9488" stroke-width="2.5" />
            <!-- Valid root -->
            <circle :cx="parabolaGeom.validX" :cy="parabolaGeom.yZero" r="6" fill="#10b981" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
            <text :x="parabolaGeom.validX" :y="parabolaGeom.yZero - 12" text-anchor="middle" fill="var(--chem-svg-emerald-text)" font-size="11" font-weight="700">
              x={{ qRes.validRoot.toFixed(2) }} ✓
            </text>
            <!-- Rejected root -->
            <g v-if="parabolaGeom.rejectedX !== null">
              <circle :cx="parabolaGeom.rejectedX" :cy="parabolaGeom.yZero" r="6" fill="#e11d48" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
              <text :x="parabolaGeom.rejectedX" :y="parabolaGeom.yZero + 20" text-anchor="middle" fill="var(--chem-svg-rose-text)" font-size="11" font-weight="700">
                x={{ qRes.rejectedRoot.toFixed(2) }} ✕
              </text>
            </g>
            <text :x="pad.left + pW / 2" :y="H - 8" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11">
              變化量 x (M)
            </text>
          </svg>
        </div>

        <div class="w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3">
          <table class="w-full text-xs text-center border-collapse">
            <thead>
              <tr class="border-b border-stone-300 dark:border-stone-700 text-slate-600 dark:text-stone-400">
                <th class="py-1.5 px-2 text-left">物種 (M)</th>
                <th class="py-1.5 px-2">H₂(g)</th>
                <th class="py-1.5 px-2">I₂(g)</th>
                <th class="py-1.5 px-2">2 HI(g)</th>
              </tr>
            </thead>
            <tbody class="font-mono">
              <tr class="border-b border-stone-200 dark:border-stone-800">
                <td class="py-1.5 px-2 text-left font-sans font-semibold">I</td>
                <td>{{ qInitH2.toFixed(3) }}</td>
                <td>{{ qInitI2.toFixed(3) }}</td>
                <td>0.000</td>
              </tr>
              <tr class="border-b border-stone-200 dark:border-stone-800 text-amber-700 dark:text-amber-300">
                <td class="py-1.5 px-2 text-left font-sans font-semibold">C</td>
                <td>−x</td>
                <td>−x</td>
                <td>+2x</td>
              </tr>
              <tr class="font-bold text-teal-700 dark:text-teal-300">
                <td class="py-1.5 px-2 text-left font-sans">E（驗算 K={{ qRes.checkK.toFixed(1) }}）</td>
                <td>{{ qRes.eqH2.toFixed(3) }}</td>
                <td>{{ qRes.eqI2.toFixed(3) }}</td>
                <td>{{ qRes.eqHI.toFixed(3) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Tab 3: Water Gas Heterogeneous ICE Table -->
    <div v-else class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-4">
          <div class="font-mono text-sm font-bold text-slate-900 dark:text-stone-100">
            C(s) + H₂O(g) ⇌ CO(g) + H₂(g)
          </div>
          <div class="text-xs text-slate-600 dark:text-stone-400">
            800 °C (1073 K) 下 K<sub>p</sub> = 14.3（工業水煤氣反應）
          </div>
          <div>
            <div class="flex justify-between text-xs mb-1">
              <span>初始水蒸氣莫耳數 n(H₂O)</span>
              <span class="font-mono font-bold">{{ wgH2O.toFixed(3) }} mol</span>
            </div>
            <USlider v-model="wgH2O" :min="0.02" :max="0.3" :step="0.01" color="primary" @update:model-value="emit('complete')" />
          </div>
          <div>
            <div class="flex justify-between text-xs mb-1">
              <span>反應器體積 V</span>
              <span class="font-mono font-bold">{{ wgVol.toFixed(2) }} L</span>
            </div>
            <USlider v-model="wgVol" :min="0.5" :max="3.0" :step="0.1" color="warning" @update:model-value="emit('complete')" />
          </div>
        </div>
      </div>

      <div class="lg:col-span-7 space-y-4 min-w-0">
        <div class="w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4">
          <table class="w-full text-xs text-center border-collapse">
            <thead>
              <tr class="border-b border-stone-300 dark:border-stone-700 text-slate-600 dark:text-stone-400">
                <th class="py-2 px-2 text-left">壓力 (bar)</th>
                <th class="py-2 px-2">C(s)</th>
                <th class="py-2 px-2">H₂O(g)</th>
                <th class="py-2 px-2">CO(g)</th>
                <th class="py-2 px-2">H₂(g)</th>
              </tr>
            </thead>
            <tbody class="font-mono">
              <tr class="border-b border-stone-200 dark:border-stone-800">
                <td class="py-2 px-2 text-left font-sans font-semibold">I</td>
                <td class="text-slate-400">— (固體省略)</td>
                <td>{{ wgRes.pH2OInit.toFixed(2) }}</td>
                <td>0.00</td>
                <td>0.00</td>
              </tr>
              <tr class="border-b border-stone-200 dark:border-stone-800 text-amber-700 dark:text-amber-300">
                <td class="py-2 px-2 text-left font-sans font-semibold">C</td>
                <td class="text-slate-400">—</td>
                <td>−{{ wgRes.validX.toFixed(2) }}</td>
                <td>+{{ wgRes.validX.toFixed(2) }}</td>
                <td>+{{ wgRes.validX.toFixed(2) }}</td>
              </tr>
              <tr class="font-bold text-teal-700 dark:text-teal-300">
                <td class="py-2 px-2 text-left font-sans">E</td>
                <td class="text-slate-400">—</td>
                <td>{{ wgRes.pH2OEq.toFixed(2) }}</td>
                <td>{{ wgRes.pCO.toFixed(2) }}</td>
                <td>{{ wgRes.pH2.toFixed(2) }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 text-center">
            <div class="text-xs text-slate-500 dark:text-stone-400">平衡總壓 P<sub>total</sub></div>
            <div class="font-mono text-xl font-bold text-teal-700 dark:text-teal-300">{{ wgRes.pTotal.toFixed(2) }} bar</div>
          </div>
          <div class="rounded-lg bg-amber-50/70 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 p-3 text-center">
            <div class="text-xs text-amber-800 dark:text-amber-300">最少所需碳固體質量</div>
            <div class="font-mono text-xl font-bold text-amber-700 dark:text-amber-200">
              {{ wgRes.minMassC.toFixed(3) }} g
            </div>
            <div class="text-xs text-slate-500 dark:text-stone-400">({{ wgRes.minMolesC.toFixed(4) }} mol C)</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
