<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  calcCaF2SolubilityWithCommonIon,
  calcHydroxideSolubilityAtPH,
  calcFluorideSaltSolubilityAtPH,
  formatCh17Sci as formatSci
} from '~/utils/ch17Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('common-ion')
const tabs = [
  { label: '同離子壓抑曲線 (CaF₂)', value: 'common-ion' },
  { label: 'pH 值對溶解度的影響', value: 'ph-effect' },
  { label: '三大生活與環境案例', value: 'real-world' }
]

// Tab 1: CaF2 common ion
const commonIonType = ref<'F-' | 'Ca2+'>('F-')
const commonIonConc = ref(0.01)

const caf2Res = computed(() =>
  calcCaF2SolubilityWithCommonIon(commonIonType.value, commonIonConc.value)
)

// Log-scale curve for CaF2 solubility vs common ion conc (0..0.20 M)
const cToX = (c: number) => 54 + (c / 0.20) * 340
const logSToY = (s: number) => {
  const logS = Math.log10(Math.max(s, 1e-10))
  // map logS from -9 to -3 -> y from 190 to 25
  const clamped = Math.min(-3, Math.max(-9, logS))
  return 190 - ((clamped + 9) / 6) * 165
}

const fCurvePath = computed(() => {
  const pts = [0, 0.002, 0.005, 0.01, 0.02, 0.04, 0.08, 0.12, 0.16, 0.20]
  return pts
    .map((c, i) => {
      const s = calcCaF2SolubilityWithCommonIon('F-', c).exactS
      return `${i === 0 ? 'M' : 'L'} ${cToX(c).toFixed(1)} ${logSToY(s).toFixed(1)}`
    })
    .join(' ')
})

const caCurvePath = computed(() => {
  const pts = [0, 0.002, 0.005, 0.01, 0.02, 0.04, 0.08, 0.12, 0.16, 0.20]
  return pts
    .map((c, i) => {
      const s = calcCaF2SolubilityWithCommonIon('Ca2+', c).exactS
      return `${i === 0 ? 'M' : 'L'} ${cToX(c).toFixed(1)} ${logSToY(s).toFixed(1)}`
    })
    .join(' ')
})

// Tab 2: pH effect on Mg(OH)2, PbF2, PbI2
const pHVal = ref(9.0)
const selectedPHSalt = ref<'mgoh2' | 'pbf2' | 'pbi2'>('mgoh2')

const phSaltResult = computed(() => {
  if (selectedPHSalt.value === 'mgoh2') {
    const s = Math.min(calcHydroxideSolubilityAtPH(1.8e-11, pHVal.value, 2), 5.0)
    return {
      formula: 'Mg(OH)₂',
      anionType: '強鹼性陰離子 OH⁻',
      affected: true,
      solubility: s,
      eq: 'Mg(OH)₂(s) + 2 H⁺(aq) ⇌ Mg²⁺(aq) + 2 H₂O(l)',
      desc: '降低 pH（增加 H⁺）會消耗 OH⁻ 生成水，使 Mg(OH)₂ 溶解度暴增！例如在 pH 9.0 時溶解度達 0.18 M（遠大於純水中的 1.7×10⁻⁴ M）。'
    }
  }
  if (selectedPHSalt.value === 'pbf2') {
    const s = calcFluorideSaltSolubilityAtPH(3.3e-8, pHVal.value)
    return {
      formula: 'PbF₂',
      anionType: '弱酸共軛鹼 F⁻（HF 的共軛鹼）',
      affected: true,
      solubility: s,
      eq: 'PbF₂(s) + 2 H⁺(aq) ⇌ Pb²⁺(aq) + 2 HF(aq)',
      desc: 'F⁻ 是弱酸 HF 的共軛鹼，加酸會把 F⁻ 質子化為 HF，推動溶解平衡向右，因此酸性越強溶解度越高。'
    }
  }
  return {
    formula: 'PbI₂',
    anionType: '強酸陰離子 I⁻（HI 的共軛鹼，鹼性可忽略）',
    affected: false,
    solubility: 1.3e-3,
    eq: 'PbI₂(s) ⇌ Pb²⁺(aq) + 2 I⁻(aq)（不與 H⁺ 反應）',
    desc: 'I⁻、Cl⁻、Br⁻、NO₃⁻ 來自強酸，幾乎不具鹼性，因此改變溶液 pH 不會顯著影響 PbI₂ 或 AgCl 的溶解度。'
  }
})

// Tab 3: Real-world case selector
const realCase = ref<'coral' | 'teeth' | 'lead'>('coral')

function resetDefaults() {
  commonIonType.value = 'F-'
  commonIonConc.value = 0.01
  pHVal.value = 9.0
  selectedPHSalt.value = 'mgoh2'
  realCase.value = 'coral'
}
</script>

<template>
  <section
    id="sec-solubility-factors"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 溶解度的三大調控因子
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          同離子效應、酸鹼 pH 與真實世界危機：珊瑚礁、蛀牙與鉛管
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

    <div class="mt-3 rounded-xl border-l-4 border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
        背景故事 · 為什麼海洋變酸會威脅大堡礁？
      </div>
      石珊瑚利用海水中溶解的 Ca²⁺ 與 CO₃²⁻ 沉澱出碳酸鈣（CaCO₃）外骨骼。但隨著大氣 CO₂ 濃度升高，更多 CO₂ 溶入海水使 pH 下降，H⁺ 會與鹼性陰離子 CO₃²⁻ 結合，降低 CO₃²⁻ 濃度並提高 CaCO₃ 的溶解傾向！除了溫度之外，<strong>同離子（Common Ion）</strong>與<strong>溶液 pH</strong> 都是能讓難溶鹽溶解度相差數千倍的強大開關。
    </div>

    <div class="mt-4">
      <UTabs
        :items="tabs"
        :model-value="activeTab"
        color="primary"
        @update:model-value="(v) => { activeTab = String(v); emit('complete') }"
      />
    </div>

    <!-- Tab 1: Common Ion on CaF2 -->
    <div v-if="activeTab === 'common-ion'" class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/40 p-4 space-y-4">
          <div class="text-xs font-mono font-semibold text-slate-800 dark:text-stone-100">
            CaF₂(s) ⇌ Ca²⁺(aq) + 2 F⁻(aq)　(Ksp = 3.9 × 10⁻¹¹)
          </div>

          <div class="flex flex-wrap gap-2">
            <UButton
              size="xs"
              :color="commonIonType === 'F-' ? 'primary' : 'neutral'"
              :variant="commonIonType === 'F-' ? 'solid' : 'soft'"
              @click="commonIonType = 'F-'; emit('complete')"
            >
              加入 NaF（提供 F⁻）
            </UButton>
            <UButton
              size="xs"
              :color="commonIonType === 'Ca2+' ? 'secondary' : 'neutral'"
              :variant="commonIonType === 'Ca2+' ? 'solid' : 'soft'"
              @click="commonIonType = 'Ca2+'; emit('complete')"
            >
              加入 Ca(NO₃)₂（提供 Ca²⁺）
            </UButton>
          </div>

          <div class="space-y-1.5">
            <div class="flex justify-between text-xs">
              <span class="font-medium text-slate-700 dark:text-stone-300">外加同離子 [{{ commonIonType }}]</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ commonIonConc.toFixed(3) }} M</span>
            </div>
            <input
              v-model.number="commonIonConc"
              type="range"
              min="0.000"
              max="0.200"
              step="0.005"
              class="chem-slider"
              @input="emit('complete')"
            >
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">純水中溶解度</div>
            <div class="mt-1 text-base font-bold font-mono text-slate-900 dark:text-stone-100">
              {{ formatSci(caf2Res.pureWaterS, 2) }} M
            </div>
          </div>
          <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/35 p-3">
            <div class="text-xs text-teal-800 dark:text-teal-300">加入 {{ commonIonType }} 後溶解度</div>
            <div class="mt-1 text-base font-bold font-mono text-teal-800 dark:text-teal-200">
              {{ formatSci(caf2Res.exactS, 2) }} M
            </div>
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3 text-xs leading-relaxed text-slate-700 dark:text-stone-300">
          <strong>為何加 F⁻ 的壓抑效果比同濃度 Ca²⁺ 劇烈得多？</strong><br>
          因為在 <code>Ksp = [Ca²⁺][F⁻]²</code> 中，[F⁻] 帶有<strong>二次方</strong>！在 0.010 M Ca²⁺ 中溶解度降為 3.1 × 10⁻⁵ M，但在 0.010 M F⁻ 中會暴跌至 3.9 × 10⁻⁷ M（差距近 80 倍）。
        </div>
      </div>

      <div class="lg:col-span-7 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-300 mb-2">
            CaF₂ 莫耳溶解度 vs 外加同離子濃度（縱軸為對數尺度）
          </div>
          <svg
            viewBox="0 0 420 225"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="CaF2在同離子存在下的對數溶解度下降曲線"
          >
            <g v-for="exp in [-9, -8, -7, -6, -5, -4, -3]" :key="exp">
              <line x1="54" :y1="logSToY(Math.pow(10, exp))" x2="394" :y2="logSToY(Math.pow(10, exp))" stroke="var(--chem-svg-grid)" />
              <text x="48" :y="logSToY(Math.pow(10, exp)) + 4" text-anchor="end" font-size="10.5" fill="var(--chem-svg-muted)">10^{{ exp }}</text>
            </g>
            <g v-for="c in [0, 0.05, 0.10, 0.15, 0.20]" :key="c">
              <text :x="cToX(c)" y="206" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">{{ c.toFixed(2) }}</text>
            </g>
            <line x1="54" y1="22" x2="54" y2="190" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line x1="54" y1="190" x2="394" y2="190" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <text x="224" y="222" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">外加同離子濃度 (mol/L)</text>

            <path :d="caCurvePath" fill="none" stroke="#d97706" stroke-width="2.2" stroke-dasharray="5 3" />
            <text x="390" :y="logSToY(calcCaF2SolubilityWithCommonIon('Ca2+', 0.2).exactS) - 6" text-anchor="end" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">加 Ca²⁺</text>

            <path :d="fCurvePath" fill="none" stroke="#0d9488" stroke-width="2.6" />
            <text x="390" :y="logSToY(calcCaF2SolubilityWithCommonIon('F-', 0.2).exactS) - 6" text-anchor="end" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">加 F⁻ (平方壓抑)</text>

            <circle
              :cx="cToX(commonIonConc)"
              :cy="logSToY(caf2Res.exactS)"
              r="6"
              :fill="commonIonType === 'F-' ? '#0d9488' : '#d97706'"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="2"
            />
          </svg>
        </div>
      </div>
    </div>

    <!-- Tab 2: pH Effect -->
    <div v-else-if="activeTab === 'ph-effect'" class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="flex flex-wrap gap-2">
          <UButton size="xs" :color="selectedPHSalt === 'mgoh2' ? 'primary' : 'neutral'" :variant="selectedPHSalt === 'mgoh2' ? 'solid' : 'soft'" @click="selectedPHSalt = 'mgoh2'; emit('complete')">
            Mg(OH)₂（氫氧化物）
          </UButton>
          <UButton size="xs" :color="selectedPHSalt === 'pbf2' ? 'primary' : 'neutral'" :variant="selectedPHSalt === 'pbf2' ? 'solid' : 'soft'" @click="selectedPHSalt = 'pbf2'; emit('complete')">
            PbF₂（弱酸陰離子）
          </UButton>
          <UButton size="xs" :color="selectedPHSalt === 'pbi2' ? 'secondary' : 'neutral'" :variant="selectedPHSalt === 'pbi2' ? 'solid' : 'soft'" @click="selectedPHSalt = 'pbi2'; emit('complete')">
            PbI₂（強酸陰離子）
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="flex justify-between text-xs">
            <span class="font-medium text-slate-700 dark:text-stone-300">調整緩衝溶液 pH</span>
            <span class="font-mono font-bold text-teal-700 dark:text-teal-300">pH = {{ pHVal.toFixed(1) }}</span>
          </div>
          <input
            v-model.number="pHVal"
            type="range"
            min="2.0"
            max="12.0"
            step="0.5"
            class="chem-slider"
            @input="emit('complete')"
          >
          <div class="text-xs font-mono text-slate-800 dark:text-stone-200 bg-white dark:bg-stone-900 p-2.5 rounded-lg border border-stone-200 dark:border-stone-700">
            {{ phSaltResult.eq }}
          </div>
        </div>
      </div>

      <div class="lg:col-span-7 space-y-3 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-sm font-bold text-slate-900 dark:text-stone-100">{{ phSaltResult.formula }} — {{ phSaltResult.anionType }}</span>
            <UBadge :color="phSaltResult.affected ? 'success' : 'neutral'" variant="subtle">
              {{ phSaltResult.affected ? '加酸可顯著提高溶解度' : '不受 pH 影響' }}
            </UBadge>
          </div>
          <div class="text-lg font-mono font-bold text-teal-700 dark:text-teal-300">
            目前估算莫耳溶解度：{{ phSaltResult.solubility >= 5 ? '> 5.0 M（完全溶解）' : formatSci(phSaltResult.solubility, 2) + ' M' }}
          </div>
          <p class="text-xs leading-relaxed text-slate-700 dark:text-stone-300">{{ phSaltResult.desc }}</p>
        </div>
      </div>
    </div>

    <!-- Tab 3: Three Real-World Cases -->
    <div v-else class="mt-5 space-y-4">
      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="realCase === 'coral' ? 'primary' : 'neutral'" :variant="realCase === 'coral' ? 'solid' : 'soft'" @click="realCase = 'coral'; emit('complete')">
          珊瑚礁與海洋酸化
        </UButton>
        <UButton size="xs" :color="realCase === 'teeth' ? 'primary' : 'neutral'" :variant="realCase === 'teeth' ? 'solid' : 'soft'" @click="realCase = 'teeth'; emit('complete')">
          蛀牙與氟化物防蛀
        </UButton>
        <UButton size="xs" :color="realCase === 'lead' ? 'error' : 'neutral'" :variant="realCase === 'lead' ? 'solid' : 'soft'" @click="realCase = 'lead'; emit('complete')">
          自來水鉛管腐蝕危機
        </UButton>
      </div>

      <div v-if="realCase === 'coral'" class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 text-xs sm:text-sm space-y-2 text-slate-700 dark:text-stone-300">
        <div class="font-bold text-teal-800 dark:text-teal-300">海洋酸化如何削弱珊瑚礁的 CaCO₃ 外骨骼</div>
        <p>大氣 CO₂ 溶入海水形成 H₂CO₃ 並釋放 H⁺，促使 <code>CO₃²⁻ + H⁺ ⇌ HCO₃⁻</code>。海水 [CO₃²⁻] 下降後，石珊瑚更難讓 CaCO₃ 維持沉澱平衡，造成骨骼變薄甚至溶解。</p>
      </div>

      <div v-else-if="realCase === 'teeth'" class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 text-xs sm:text-sm space-y-2 text-slate-700 dark:text-stone-300">
        <div class="font-bold text-emerald-800 dark:text-emerald-300">牙齒琺瑯質（羥基磷灰石）如何靠氟離子升級抗酸力</div>
        <div class="font-mono text-xs bg-white dark:bg-stone-900 p-2.5 rounded-lg border border-stone-200 dark:border-stone-700">
          Ca₁₀(PO₄)₆(OH)₂(s) + 8 H⁺(aq) → 10 Ca²⁺(aq) + 6 HPO₄²⁻(aq) + 2 H₂O(l)
        </div>
        <p>口腔細菌分解糖分產酸，會溶解含強鹼性 OH⁻ 的羥基磷灰石（Hydroxyapatite）。含氟牙膏或飲水中的 F⁻ 會將 OH⁻ 置換成<strong>氟磷灰石（Fluoroapatite, Ca₁₀(PO₄)₆F₂）</strong>；因為 F⁻ 的鹼性比 OH⁻ 弱得多且溶解度更低，抗酸蛀能力大幅提升！</p>
      </div>

      <div v-else class="rounded-xl border border-rose-200 dark:border-rose-800/70 bg-rose-50/40 dark:bg-rose-950/25 p-4 text-xs sm:text-sm space-y-2 text-slate-700 dark:text-stone-300">
        <div class="font-bold text-rose-800 dark:text-rose-300">飲用水鉛管污染事件的三重溶解度失控</div>
        <ul class="list-disc pl-5 space-y-1 text-xs leading-relaxed">
          <li><strong>缺乏磷酸鹽（PO₄³⁻）抑制劑：</strong>正常自來水廠會添加微量磷酸鹽，在老舊鉛管內壁形成極難溶的磷酸鉛鈍化保護層；停加後保護層脫落，金屬鉛直接暴露於溶氧與次氯酸根。</li>
          <li><strong>水質 pH 下降（8.0 → 7.3）：</strong>保護層中的 Pb₃(PO₄)₂ 與 PbCO₃ 含弱鹼性陰離子，水質偏酸會加速保護層溶解。</li>
          <li><strong>高濃度氯離子（Cl⁻）：</strong>雖然 PbCl₂ 難溶，但過量 Cl⁻ 會與 Pb²⁺ 形成可溶性錯離子 PbCl₃⁻ 與 PbCl₄²⁻，把更多鉛拉進飲用水中。</li>
        </ul>
      </div>
    </div>
  </section>
</template>
