<script setup lang="ts">
import {
  SALT_SOLUBILITY_CASES,
  calcEquilibriumConstant,
  calcHaberQ,
  calcNonstandardDeltaG,
  formatScientific,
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

// Part 1: Nonstandard ΔG = ΔG° + RT ln Q (Haber Process at 298 K, ΔG° = -33.3 kJ/mol)
const haberDeltaG0 = -33.3
const pN2 = ref(1.0)
const pH2 = ref(3.0)
const pNH3 = ref(0.5)

const haberQ = computed(() => calcHaberQ(pN2.value, pH2.value, pNH3.value))
const rtLnQ = computed(() => (8.314 * 298 * Math.log(haberQ.value)) / 1000)
const haberDeltaG = computed(() => calcNonstandardDeltaG(haberDeltaG0, 298, haberQ.value))
const haberK = calcEquilibriumConstant(haberDeltaG0, 298)

// Part 2: ΔG° = -RT ln K interactive slider (298 K)
const probeDeltaG0 = ref(-33.3)
const probeK = computed(() => calcEquilibriumConstant(probeDeltaG0.value, 298))
const probeLog10K = computed(() => (-probeDeltaG0.value * 1000) / (8.314 * 298 * Math.LN10))

// SVG mapping for ΔG° (-60..+60 kJ/mol) vs log10(K) (+10.5..-10.5)
function mapGX(dg: number) {
  return 46 + ((dg + 60) / 120) * 308
}
function mapLogKY(logK: number) {
  const clamped = Math.max(-11, Math.min(11, logK))
  return 100 - (clamped / 11) * 74
}

function setStandardHaber() {
  pN2.value = 1.0
  pH2.value = 1.0
  pNH3.value = 1.0
  markDone()
}

function setExampleHaber() {
  pN2.value = 1.0
  pH2.value = 3.0
  pNH3.value = 0.5
  markDone()
}

function setHighNH3Haber() {
  pN2.value = 0.1
  pH2.value = 0.2
  pNH3.value = 8.0
  markDone()
}

function resetLab() {
  pN2.value = 1.0
  pH2.value = 3.0
  pNH3.value = 0.5
  probeDeltaG0.value = -33.3
}
</script>

<template>
  <section
    id="sec-free-energy-equilibrium"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <span class="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
          非標準狀態與平衡常數 · 熱力學與化學平衡的橋梁
        </span>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          非標準條件下的 ΔG 與平衡常數 K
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

    <div class="rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 工廠反應槽不會剛好是 1 atm、1 M，那 ΔG 怎麼算？
      </div>
      標準自由能變 ΔG° 只適用於所有氣體 100 kPa（約 1 atm）、溶液 1 M 的標準條件（此時反應商 Q = 1）。現實中的反應條件隨時在變，因此必須加上濃度／壓力修正項：<strong>ΔG = ΔG° + RT ln Q</strong>。當系統走到平衡時（ΔG = 0 且 Q = K），立刻得到熱力學最核心的橋梁公式：<strong>ΔG° = −RT ln K</strong>（或 <strong>K = e<sup>−ΔG°/RT</sup></strong>）。
    </div>

    <!-- Part 1: Nonstandard Haber Process Simulator -->
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
            互動實驗 · 哈伯法非標準壓力模擬器（N₂ + 3 H₂ ⇌ 2 NH₃，298 K）
          </h3>
          <p class="text-xs text-slate-600 dark:text-stone-400 mt-0.5">
            已知 ΔG° = −33.3 kJ/mol（K ≈ {{ formatScientific(haberK, 2) }}）；調整各氣體分壓（atm），觀察 Q 與 ΔG 如何隨勒沙特列直覺移動！
          </p>
        </div>
        <div class="flex flex-wrap gap-1.5">
          <UButton size="xs" variant="outline" color="neutral" @click="setStandardHaber">標準狀態 (Q=1)</UButton>
          <UButton size="xs" variant="outline" color="primary" @click="setExampleHaber">高壓氫氣情境</UButton>
          <UButton size="xs" variant="outline" color="warning" @click="setHighNH3Haber">高壓氨氣情境</UButton>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div class="lg:col-span-6 min-w-0 space-y-2.5">
          <div class="space-y-1">
            <div class="flex justify-between text-xs">
              <span class="text-slate-600 dark:text-stone-400">P(N₂)</span>
              <span class="font-mono font-semibold text-slate-900 dark:text-stone-100">{{ pN2.toFixed(2) }} atm</span>
            </div>
            <input v-model.number="pN2" type="range" min="0.1" max="5.0" step="0.1" class="chem-slider" @input="markDone">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs">
              <span class="text-slate-600 dark:text-stone-400">P(H₂)（在 Q 中為三次方！）</span>
              <span class="font-mono font-semibold text-slate-900 dark:text-stone-100">{{ pH2.toFixed(2) }} atm</span>
            </div>
            <input v-model.number="pH2" type="range" min="0.1" max="5.0" step="0.1" class="chem-slider-emerald" @input="markDone">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs">
              <span class="text-slate-600 dark:text-stone-400">P(NH₃)（在 Q 中為二次方）</span>
              <span class="font-mono font-semibold text-slate-900 dark:text-stone-100">{{ pNH3.toFixed(2) }} atm</span>
            </div>
            <input v-model.number="pNH3" type="range" min="0.1" max="10.0" step="0.1" class="chem-slider-amber" @input="markDone">
          </div>
        </div>

        <div class="lg:col-span-6 min-w-0 grid grid-cols-2 gap-2.5">
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">反應商 Q = P<sub>NH₃</sub>² / (P<sub>N₂</sub>·P<sub>H₂</sub>³)</div>
            <div class="font-mono text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100 mt-1">
              {{ formatScientific(haberQ, 3) }}
            </div>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">修正項 RT ln Q</div>
            <div class="font-mono text-sm sm:text-base font-bold text-amber-600 dark:text-amber-400 mt-1">
              {{ formatSigned(rtLnQ, 1) }} kJ/mol
            </div>
          </div>
          <div class="col-span-2 rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="text-[11px] text-slate-500 dark:text-stone-400">非標準自由能變 ΔG = ΔG° + RT ln Q</div>
              <div
                class="font-mono text-lg font-bold"
                :class="haberDeltaG < 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'"
              >
                {{ formatSigned(haberDeltaG, 1) }} kJ/mol
              </div>
            </div>
            <UBadge :color="haberDeltaG < 0 ? 'success' : 'error'" variant="soft" size="sm">
              {{ haberDeltaG < 0 ? '正向自發生成 NH₃' : '逆向自發分解 NH₃' }}
            </UBadge>
          </div>
        </div>
      </div>
    </div>

    <!-- Part 2: ΔG° vs K Logarithmic Relationship + NaCl/AgCl Comparison -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3 sm:p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
            ΔG° 與平衡常數 K 的指數關係（298 K）
          </h3>
          <UBadge :color="probeDeltaG0 < 0 ? 'success' : probeDeltaG0 > 0 ? 'error' : 'primary'" variant="soft" size="xs">
            K = {{ formatScientific(probeK, 2) }}
          </UBadge>
        </div>

        <svg viewBox="0 0 380 198" class="w-full h-auto max-w-full select-none" role="img" aria-label="標準自由能變與平衡常數對數值之線性關係圖">
          <!-- Quadrants -->
          <rect x="46" y="24" width="154" height="76" fill="var(--chem-svg-area-emerald)" opacity="0.35" />
          <rect x="200" y="100" width="154" height="74" fill="var(--chem-svg-area-rose)" opacity="0.28" />

          <!-- Zero crosshairs -->
          <line x1="200" y1="24" x2="200" y2="174" stroke="var(--chem-svg-axis)" stroke-width="1.3" stroke-dasharray="4 3" />
          <line x1="46" y1="100" x2="354" y2="100" stroke="var(--chem-svg-axis)" stroke-width="1.3" stroke-dasharray="4 3" />

          <!-- Line log10 K = -ΔG° / 5.708 -->
          <line :x1="mapGX(-60)" :y1="mapLogKY(10.51)" :x2="mapGX(60)" :y2="mapLogKY(-10.51)" stroke="#0d9488" stroke-width="2.8" />

          <!-- Probe marker -->
          <circle
            :cx="mapGX(probeDeltaG0)"
            :cy="mapLogKY(probeLog10K)"
            r="6.5"
            fill="#d97706"
            stroke="var(--chem-svg-point-stroke)"
            stroke-width="2"
          />

          <text x="54" y="40" font-size="10" fill="var(--chem-svg-emerald-text)" font-weight="600">ΔG° &lt; 0 ⇒ K &gt; 1（產物占優）</text>
          <text x="348" y="166" text-anchor="end" font-size="10" fill="var(--chem-svg-rose-text)" font-weight="600">ΔG° &gt; 0 ⇒ K &lt; 1（反應物占優）</text>

          <text x="46" y="186" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">−60</text>
          <text x="200" y="186" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">0 kJ/mol</text>
          <text x="354" y="186" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">+60</text>
          <text x="15" y="100" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)" transform="rotate(-90 15 100)">log₁₀(K)</text>
        </svg>

        <div class="space-y-1">
          <div class="flex justify-between text-xs text-slate-600 dark:text-stone-400">
            <span>調整 ΔG° (298 K)：每差 5.7 kJ/mol，K 就相差 10 倍！</span>
            <span class="font-mono font-bold text-slate-900 dark:text-stone-100">{{ formatSigned(probeDeltaG0, 1) }} kJ/mol</span>
          </div>
          <input v-model.number="probeDeltaG0" type="range" min="-60" max="60" step="0.5" class="chem-slider" @input="markDone">
        </div>
      </div>

      <!-- Integrative Case: NaCl vs AgCl Solubility -->
      <div class="lg:col-span-5 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/30 p-4 space-y-3">
        <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
          綜合應用 · 為什麼 NaCl 易溶而 AgCl 難溶？
        </h3>
        <div
          v-for="salt in SALT_SOLUBILITY_CASES"
          :key="salt.id"
          class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 space-y-1.5 text-xs"
        >
          <div class="flex items-center justify-between gap-2">
            <span class="font-bold text-slate-900 dark:text-stone-100">{{ salt.nameZh }}</span>
            <UBadge :color="salt.deltaG_kJ < 0 ? 'success' : 'error'" variant="soft" size="xs">
              K<sub>sp</sub> ≈ {{ formatScientific(salt.kspAt298, 2) }}
            </UBadge>
          </div>
          <div class="font-mono text-[11px] text-slate-600 dark:text-stone-400">
            ΔH° = {{ formatSigned(salt.deltaH_kJ, 1) }} kJ · ΔS° = {{ formatSigned(salt.deltaS_JPerK, 1) }} J/K · <strong>ΔG° = {{ formatSigned(salt.deltaG_kJ, 1) }} kJ</strong>
          </div>
          <p class="text-slate-600 dark:text-stone-400 leading-relaxed">
            {{ salt.solubilityNoteZh }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
