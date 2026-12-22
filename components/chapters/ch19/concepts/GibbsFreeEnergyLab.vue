<script setup lang="ts">
import {
  REACTION_PRESETS,
  calcEquilibriumExtent,
  calcFreeEnergyExtent,
  calcReactionStandardThermo,
  formatSigned
} from '~/utils/ch19Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const hasCompleted = ref(false)
function markDone() {
  if (!hasCompleted.value) {
    hasCompleted.value = true
    emit('complete')
  }
}

// 1. Interactive Free Energy Valley Curve (Extent ξ from 0.05 to 0.95)
// Schematic ΔG° = -3.0 kJ/mol gives an equilibrium valley around ξ ≈ 0.77 for crystal-clear visualization
const schematicDeltaG0 = -3.0
const eqExtent = calcEquilibriumExtent(schematicDeltaG0, 298)
const reactionExtent = ref(0.22)

const currentG = computed(() => calcFreeEnergyExtent(reactionExtent.value, schematicDeltaG0, 298))
const valleyStatus = computed(() => {
  if (Math.abs(reactionExtent.value - eqExtent) <= 0.04) {
    return {
      label: '抵達自由能谷底：平衡狀態（Q = K，ΔG = 0）',
      badgeColor: 'primary' as const,
      desc: '系統的吉布斯自由能已降至最低點，正逆反應速率相等，沒有淨方向推動力。'
    }
  }
  if (reactionExtent.value < eqExtent) {
    return {
      label: '左側下坡：正向自發生成產物（Q < K，ΔG < 0）',
      badgeColor: 'success' as const,
      desc: '反應物過多（例如 N₂ 與 H₂ 比例偏高），系統自動沿自由能斜坡向下滑向谷底，自發生成 NH₃。'
    }
  }
  return {
    label: '右側下坡：逆向自發分解（Q > K，ΔG > 0）',
    badgeColor: 'warning' as const,
    desc: '產物過多（例如純 NH₃），正向為非自發，反而是逆反應沿斜坡滑向谷底，自發分解回 N₂ 與 H₂！'
  }
})

function mapX(xi: number) {
  return 44 + xi * 308
}
function mapY(g: number) {
  // g ranges roughly from -4.8 to 0.2
  const minG = -5.0
  const maxG = 0.5
  return 168 - ((g - minG) / (maxG - minG)) * 136
}

const gCurvePoints = computed(() => {
  const pts: string[] = []
  for (let i = 2; i <= 98; i += 2) {
    const xi = i / 100
    pts.push(`${mapX(xi).toFixed(1)},${mapY(calcFreeEnergyExtent(xi, schematicDeltaG0, 298)).toFixed(1)}`)
  }
  return pts.join(' ')
})

// 2. ΔG° from ΔG°_f & Max Useful Work (-w_max)
const selectedRxnId = ref('pcl3-synthesis')
const isReversed = ref(false)

const activeRxn = computed(
  () => REACTION_PRESETS.find((r) => r.id === selectedRxnId.value) ?? REACTION_PRESETS[2]!
)
const baseThermo = computed(() => calcReactionStandardThermo(activeRxn.value))
const effectiveDeltaG0 = computed(() => (isReversed.value ? -baseThermo.value.deltaG0_kJ : baseThermo.value.deltaG0_kJ))
const effectiveDeltaH0 = computed(() => (isReversed.value ? -baseThermo.value.deltaH0_kJ : baseThermo.value.deltaH0_kJ))

function selectRxn(id: string) {
  selectedRxnId.value = id
  isReversed.value = false
  markDone()
}

function resetLab() {
  reactionExtent.value = 0.22
  selectedRxnId.value = 'pcl3-synthesis'
  isReversed.value = false
}
</script>

<template>
  <section
    id="sec-gibbs-free-energy"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <span class="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
          核心函數 · 系統專屬的自發性判準
        </span>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          吉布斯自由能（Gibbs Free Energy, ΔG）與平衡谷底
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        @click="resetLab"
      >
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 只看「系統本身」，怎麼一次兼顧焓與熵？
      </div>
      美國物理化學家吉布斯（J. Willard Gibbs）將焓 H 與熵 S 結合成新的狀態函數：<strong>G = H − TS</strong>。在定溫定壓下，<strong>ΔG = ΔH − TΔS = −TΔS<sub>univ</sub></strong>！因為少了查詢環境熵變的麻煩，只要看系統本身的 ΔG 就能立刻判定方向：<strong>ΔG &lt; 0 正向自發</strong>、<strong>ΔG = 0 平衡</strong>、<strong>ΔG &gt; 0 逆向自發</strong>。同時，ΔG 也是自發反應能對外界輸出的<strong>最大有用功（ΔG = −w<sub>max</sub>）</strong>。
    </div>

    <!-- Part 1: Free Energy Valley Curve (Boulder Analogy) -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
      <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3 sm:p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
            反應自由能谷底圖（以 N₂ + 3 H₂ ⇌ 2 NH₃ 類比）
          </h3>
          <UBadge :color="valleyStatus.badgeColor" variant="soft" size="xs">
            {{ reactionExtent < eqExtent - 0.04 ? 'Q < K' : reactionExtent > eqExtent + 0.04 ? 'Q > K' : 'Q = K' }}
          </UBadge>
        </div>

        <svg viewBox="0 0 380 205" class="w-full h-auto max-w-full select-none" role="img" aria-label="吉布斯自由能隨反應進度下降至平衡谷底的曲線圖">
          <!-- Axes -->
          <line x1="44" y1="22" x2="44" y2="172" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
          <line x1="44" y1="172" x2="362" y2="172" stroke="var(--chem-svg-axis)" stroke-width="1.5" />

          <!-- Equilibrium vertical dashed line -->
          <line
            :x1="mapX(eqExtent)"
            y1="26"
            :x2="mapX(eqExtent)"
            y2="172"
            stroke="#059669"
            stroke-width="1.4"
            stroke-dasharray="4 3"
          />
          <text :x="mapX(eqExtent)" y="18" text-anchor="middle" font-size="10" fill="var(--chem-svg-emerald-text)" font-weight="700">
            平衡混合物 (Q = K, ΔG = 0)
          </text>

          <!-- Free energy curve -->
          <polyline :points="gCurvePoints" fill="none" stroke="#e11d48" stroke-width="2.8" />

          <!-- Downhill labels -->
          <text :x="mapX(0.32)" y="62" text-anchor="middle" font-size="11" fill="var(--chem-svg-teal-text)" font-weight="600">
            ↘ 正向自發 (Q &lt; K)
          </text>
          <text :x="mapX(0.89)" y="86" text-anchor="middle" font-size="10" fill="var(--chem-svg-amber-text)" font-weight="600">
            ↙ 逆向自發
          </text>

          <!-- Rolling ball (current system state) -->
          <circle
            :cx="mapX(reactionExtent)"
            :cy="mapY(currentG)"
            r="7.5"
            fill="#0d9488"
            stroke="var(--chem-svg-point-stroke)"
            stroke-width="2"
          />

          <!-- Axis captions -->
          <text x="54" y="188" text-anchor="start" font-size="10" fill="var(--chem-svg-muted)">純反應物 (N₂ + H₂)</text>
          <text x="356" y="188" text-anchor="end" font-size="10" fill="var(--chem-svg-muted)">純產物 (NH₃)</text>
          <text x="200" y="201" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)">反應進度（Progress of Reaction）</text>
          <text x="16" y="98" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)" transform="rotate(-90 16 98)">自由能 G</text>
        </svg>

        <div class="space-y-1.5">
          <div class="flex justify-between text-xs text-slate-600 dark:text-stone-400">
            <span>拖曳滑桿改變系統組成（就像把球放在山谷不同位置）</span>
            <span class="font-mono font-semibold text-slate-800 dark:text-stone-200">{{ Math.round(reactionExtent * 100) }}% 產物</span>
          </div>
          <input
            v-model.number="reactionExtent"
            type="range"
            min="0.06"
            max="0.94"
            step="0.02"
            class="chem-slider"
            @input="markDone"
          >
          <div class="flex flex-wrap gap-1.5 pt-1">
            <UButton size="xs" variant="outline" color="primary" @click="reactionExtent = 0.14; markDone()">反應物過多 (Q &lt; K)</UButton>
            <UButton size="xs" variant="outline" color="success" @click="reactionExtent = Number(eqExtent.toFixed(2)); markDone()">谷底平衡 (Q = K)</UButton>
            <UButton size="xs" variant="outline" color="warning" @click="reactionExtent = 0.92; markDone()">產物過多 (Q &gt; K)</UButton>
          </div>
        </div>
      </div>

      <div class="lg:col-span-5 min-w-0 space-y-3">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-2">
          <div class="text-xs font-bold text-teal-700 dark:text-teal-300">
            {{ valleyStatus.label }}
          </div>
          <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
            {{ valleyStatus.desc }}
          </p>
        </div>

        <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/35 p-4 space-y-1.5 text-xs">
          <div class="font-bold text-teal-800 dark:text-teal-300">
            自由能裡的「自由（Free）」是什麼意思？
          </div>
          <p class="text-slate-700 dark:text-stone-300 leading-relaxed">
            <strong>ΔG = −w<sub>max</sub></strong> 表示自發反應釋出的能量中，<strong>最多能拿來做有用功（Free to do work）</strong>的上限，其餘能量則以熱的形式散入環境。以傳統汽油車內燃機為例，超過 60% 的潛在有用功在引擎中轉成廢熱散失，加上風阻與煞車耗損，最終僅約 <strong>15%</strong> 真正用來推動車輪前進。
          </p>
        </div>
      </div>
    </div>

    <!-- Part 2: Standard Free Energy of Formation Calculator -->
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/30 p-4 space-y-3.5">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
            標準生成自由能計算器：ΔG° = ΣnΔG°<sub>f</sub>(產物) − ΣmΔG°<sub>f</sub>(反應物)
          </h3>
          <p class="text-xs text-slate-600 dark:text-stone-400 mt-0.5">
            標準狀態（298 K、氣體 100 kPa、溶液 1 M）下，純元素最穩定形態的 ΔG°<sub>f</sub> = 0。試著翻轉反應方向！
          </p>
        </div>
        <UButton
          size="xs"
          :color="isReversed ? 'warning' : 'neutral'"
          :variant="isReversed ? 'solid' : 'outline'"
          icon="i-lucide-arrow-left-right"
          @click="isReversed = !isReversed; markDone()"
        >
          {{ isReversed ? '已翻轉為逆反應' : '翻轉反應方向' }}
        </UButton>
      </div>

      <div class="flex flex-wrap gap-1.5">
        <UButton
          v-for="rxn in REACTION_PRESETS"
          :key="rxn.id"
          size="xs"
          :variant="selectedRxnId === rxn.id ? 'solid' : 'outline'"
          color="primary"
          @click="selectRxn(rxn.id)"
        >
          {{ rxn.nameZh }}
        </UButton>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3">
          <div class="text-[11px] text-slate-500 dark:text-stone-400">標準反應焓 ΔH°</div>
          <div class="font-mono text-base font-bold text-amber-600 dark:text-amber-400 mt-0.5">
            {{ formatSigned(effectiveDeltaH0, 1) }} kJ
          </div>
        </div>
        <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3">
          <div class="text-[11px] text-slate-500 dark:text-stone-400">標準自由能變 ΔG° (298 K)</div>
          <div
            class="font-mono text-base font-bold mt-0.5"
            :class="effectiveDeltaG0 < 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'"
          >
            {{ formatSigned(effectiveDeltaG0, 1) }} kJ
          </div>
        </div>
        <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3">
          <div class="text-[11px] text-slate-500 dark:text-stone-400">理論最大有用功 |w<sub>max</sub>|</div>
          <div class="font-mono text-base font-bold text-teal-600 dark:text-teal-400 mt-0.5">
            {{ effectiveDeltaG0 < 0 ? `${Math.abs(effectiveDeltaG0).toFixed(1)} kJ（可對外做功）` : '需外界輸入 ≥ ' + effectiveDeltaG0.toFixed(1) + ' kJ' }}
          </div>
        </div>
      </div>

      <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
        <strong>方向規則：</strong>將反應方程式逆寫，ΔG° 變號（+ ↔ −）；將係數乘以 k 倍，ΔG° 也跟著乘以 k 倍。{{ activeRxn.noteZh }}
      </p>
    </div>
  </section>
</template>
