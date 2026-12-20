<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  N2O4_EXPERIMENTS_100C,
  calculateKcFromN2O4,
  KC_KP_PRESETS,
  convertKcToKp,
  getGasConstant,
  formatK,
  type EqPressureUnit
} from '~/utils/ch15Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeTab = ref<string>('approach')
const tabItems = [
  { label: '雙向抵達與實驗驗證', value: 'approach', icon: 'i-lucide-git-merge' },
  { label: '運算式建構與活性', value: 'expr', icon: 'i-lucide-function-square' },
  { label: 'Kc 與 Kp 換算', value: 'kckp', icon: 'i-lucide-arrow-left-right' }
]

// ── Tab 1: Bidirectional Haber curve SVG paths ──
const W = 380
const H = 190
const pad = { left: 40, right: 16, top: 18, bottom: 28 }
const pW = W - pad.left - pad.right
const pH = H - pad.top - pad.bottom

function makeCurve(start: number, end: number, tau: number) {
  const pts: string[] = []
  for (let i = 0; i <= 50; i++) {
    const t = i / 50
    const y = end + (start - end) * Math.exp(-t / tau)
    pts.push(`${i === 0 ? 'M' : 'L'} ${(pad.left + t * pW).toFixed(1)} ${(pad.top + (1 - y) * pH).toFixed(1)}`)
  }
  return pts.join(' ')
}

// Normalized concentrations starting from reactants vs products
const leftH2 = makeCurve(0.92, 0.36, 0.22)
const leftN2 = makeCurve(0.32, 0.13, 0.22)
const leftNH3 = makeCurve(0.02, 0.40, 0.22)

const rightH2 = makeCurve(0.02, 0.36, 0.22)
const rightN2 = makeCurve(0.02, 0.13, 0.22)
const rightNH3 = makeCurve(0.76, 0.40, 0.22)

// ── Tab 2: Interactive Equilibrium Expression Builder ──
const builderChoices = [
  { id: 'c', label: '[SO₃]² / ([SO₂]²[O₂])', correct: true },
  { id: 'a', label: '([SO₂]²[O₂]) / [SO₃]²', correct: false },
  { id: 'b', label: '(2[SO₂][O₂]) / (2[SO₃])', correct: false },
  { id: 'd', label: '(2[SO₃]) / (2[SO₂][O₂])', correct: false }
]
const selectedExpr = ref<string | null>(null)

function pickExpr(id: string) {
  selectedExpr.value = id
  emit('complete')
}

// ── Tab 3: Kc ↔ Kp Converter ──
const selectedPresetId = ref<string>('haber')
const tempK = ref<number>(573)
const kcInput = ref<number>(9.6)
const pressureUnit = ref<EqPressureUnit>('bar')

const preset = computed(() => KC_KP_PRESETS.find((p) => p.id === selectedPresetId.value) ?? KC_KP_PRESETS[0]!)
const rVal = computed(() => getGasConstant(pressureUnit.value))
const kpResult = computed(() => convertKcToKp(kcInput.value, tempK.value, preset.value.deltaN, pressureUnit.value))
const rtFactor = computed(() => Math.pow(rVal.value * tempK.value, preset.value.deltaN))

function selectPreset(id: string) {
  selectedPresetId.value = id
  const found = KC_KP_PRESETS.find((p) => p.id === id)
  if (found) {
    kcInput.value = found.defaultKc
    tempK.value = found.defaultTempK
  }
  emit('complete')
}

function resetDefaults() {
  selectPreset('haber')
  pressureUnit.value = 'bar'
  selectedExpr.value = null
}
</script>

<template>
  <section
    id="sec-eq-expression"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="primary" variant="subtle" size="xs">質量作用定律 · Kc 與 Kp</UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-1">
          平衡常數表達式、活性與壓力換算
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 無論從哪一端出發，都會抵達同一個比例密碼
      </div>
      化學工程師在合成氨（N<sub>2</sub> + 3 H<sub>2</sub> ⇌ 2 NH<sub>3</sub>）的密閉反應槽裡發現一件令人驚豔的事：不管一開始只注入氮氣與氫氣，還是反過來只注入氨氣，只要溫度固定，最終達平衡時所有氣體的濃度都會滿足同一個固定比值。這就是<strong>質量作用定律（Law of Mass Action）</strong>：對一般反應 <span class="font-mono">a A + b B ⇌ d D + e E</span>，平衡常數 <strong>K<sub>c</sub> = ([D]ᵈ[E]ᵉ) / ([A]ᵃ[B]ᵇ)</strong> 只取決於<strong>平衡方程式的計量係數與溫度</strong>，與反應機構或起始投料量無關！
    </div>

    <div class="mt-4">
      <UTabs v-model="activeTab" :items="tabItems" color="primary" @update:model-value="emit('complete')" />
    </div>

    <!-- Tab 1: Bidirectional Approach & Empirical Table -->
    <div v-if="activeTab === 'approach'" class="mt-4 space-y-4">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4 min-w-0">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-100 mb-2">
            僅從反應物出發（N₂ + H₂ → 達平衡）
          </div>
          <svg :viewBox="`0 0 ${W} ${H}`" class="w-full h-auto max-w-full select-none">
            <line :x1="pad.left" :y1="pad.top" :x2="pad.left" :y2="H - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line :x1="pad.left" :y1="H - pad.bottom" :x2="W - pad.right" :y2="H - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line :x1="pad.left + pW * 0.62" :y1="pad.top" :x2="pad.left + pW * 0.62" :y2="H - pad.bottom" stroke="var(--chem-svg-muted)" stroke-dasharray="4 3" />
            <path :d="leftH2" fill="none" stroke="#0d9488" stroke-width="2.4" />
            <path :d="leftN2" fill="none" stroke="#2563eb" stroke-width="2.4" />
            <path :d="leftNH3" fill="none" stroke="#d97706" stroke-width="2.4" />
            <text :x="W - pad.right - 2" :y="pad.top + (1 - 0.36) * pH + 14" text-anchor="end" fill="var(--chem-svg-teal-text)" font-size="11" font-weight="600">H₂</text>
            <text :x="W - pad.right - 2" :y="pad.top + (1 - 0.13) * pH - 5" text-anchor="end" fill="var(--chem-svg-sky-text)" font-size="11" font-weight="600">N₂</text>
            <text :x="W - pad.right - 2" :y="pad.top + (1 - 0.40) * pH - 6" text-anchor="end" fill="var(--chem-svg-amber-text)" font-size="11" font-weight="600">NH₃</text>
            <text :x="pad.left + pW * 0.62" :y="pad.top - 4" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11">達平衡</text>
            <text :x="pad.left + pW / 2" :y="H - 6" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11">時間 →</text>
          </svg>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4 min-w-0">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-100 mb-2">
            僅從產物出發（NH₃ → 達平衡）
          </div>
          <svg :viewBox="`0 0 ${W} ${H}`" class="w-full h-auto max-w-full select-none">
            <line :x1="pad.left" :y1="pad.top" :x2="pad.left" :y2="H - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line :x1="pad.left" :y1="H - pad.bottom" :x2="W - pad.right" :y2="H - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line :x1="pad.left + pW * 0.62" :y1="pad.top" :x2="pad.left + pW * 0.62" :y2="H - pad.bottom" stroke="var(--chem-svg-muted)" stroke-dasharray="4 3" />
            <path :d="rightH2" fill="none" stroke="#0d9488" stroke-width="2.4" />
            <path :d="rightN2" fill="none" stroke="#2563eb" stroke-width="2.4" />
            <path :d="rightNH3" fill="none" stroke="#d97706" stroke-width="2.4" />
            <text :x="W - pad.right - 2" :y="pad.top + (1 - 0.36) * pH + 14" text-anchor="end" fill="var(--chem-svg-teal-text)" font-size="11" font-weight="600">H₂</text>
            <text :x="W - pad.right - 2" :y="pad.top + (1 - 0.13) * pH - 5" text-anchor="end" fill="var(--chem-svg-sky-text)" font-size="11" font-weight="600">N₂</text>
            <text :x="W - pad.right - 2" :y="pad.top + (1 - 0.40) * pH - 6" text-anchor="end" fill="var(--chem-svg-amber-text)" font-size="11" font-weight="600">NH₃</text>
            <text :x="pad.left + pW * 0.62" :y="pad.top - 4" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11">達平衡</text>
            <text :x="pad.left + pW / 2" :y="H - 6" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11">時間 →</text>
          </svg>
        </div>
      </div>

      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4">
        <div class="text-xs font-bold text-slate-800 dark:text-stone-100 mb-2">
          實測驗證：N₂O₄(g) ⇌ 2 NO₂(g) 在 100 °C 下，4 組不同初始濃度的平衡結果
        </div>
        <div class="w-full overflow-x-auto">
          <table class="w-full text-xs text-left border-collapse">
            <thead>
              <tr class="border-b border-stone-300 dark:border-stone-700 text-slate-600 dark:text-stone-400">
                <th class="py-2 pr-3">實驗組</th>
                <th class="py-2 px-3">初始 [N₂O₄] (M)</th>
                <th class="py-2 px-3">初始 [NO₂] (M)</th>
                <th class="py-2 px-3">平衡 [N₂O₄] (M)</th>
                <th class="py-2 px-3">平衡 [NO₂] (M)</th>
                <th class="py-2 pl-3 text-teal-700 dark:text-teal-300">K<sub>c</sub> = [NO₂]²/[N₂O₄]</th>
              </tr>
            </thead>
            <tbody class="font-mono">
              <tr
                v-for="row in N2O4_EXPERIMENTS_100C"
                :key="row.id"
                class="border-b border-stone-200 dark:border-stone-800 last:border-b-0"
              >
                <td class="py-2 pr-3 font-sans font-semibold">實驗 {{ row.id }}</td>
                <td class="py-2 px-3">{{ row.initN2O4.toFixed(4) }}</td>
                <td class="py-2 px-3">{{ row.initNO2.toFixed(4) }}</td>
                <td class="py-2 px-3">{{ row.eqN2O4.toFixed(5) }}</td>
                <td class="py-2 px-3">{{ row.eqNO2.toFixed(4) }}</td>
                <td class="py-2 pl-3 font-bold text-teal-700 dark:text-teal-300">
                  {{ calculateKcFromN2O4(row.eqN2O4, row.eqNO2).toFixed(3) }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="mt-2 text-xs text-slate-600 dark:text-stone-400">
          實驗 3（純 NO₂ 0.0400 M）與實驗 4（純 N₂O₄ 0.0200 M）擁有相同的總原子數，最後得到一模一樣的平衡混合物，且四組 K<sub>c</sub> 皆收斂至 <strong>0.212</strong>！
        </p>
      </div>
    </div>

    <!-- Tab 2: Expression Builder & Activity -->
    <div v-else-if="activeTab === 'expr'" class="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3 min-w-0">
        <div class="text-xs font-bold text-slate-800 dark:text-stone-100">
          隨堂組裝挑戰 · 寫出 2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g) 的平衡常數表達式
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <UButton
            v-for="item in builderChoices"
            :key="item.id"
            size="sm"
            :color="selectedExpr === item.id ? (item.correct ? 'success' : 'error') : 'neutral'"
            :variant="selectedExpr === item.id ? 'solid' : 'outline'"
            class="font-mono justify-center"
            @click="pickExpr(item.id)"
          >
            {{ item.label }}
          </UButton>
        </div>
        <div v-if="selectedExpr" class="text-xs leading-relaxed pt-1">
          <p v-if="selectedExpr === 'c'" class="text-emerald-700 dark:text-emerald-300 font-semibold">
            完全正確！產物 SO₃ 放在分子並取平方（係數為 2）；反應物 SO₂（平方）與 O₂（一次方）放在分母，係數是作為「次方」而非乘數！
          </p>
          <p v-else class="text-rose-700 dark:text-rose-300 font-semibold">
            記得兩個口訣：「<strong>產物在上、反應物在下</strong>」，且方程式係數要寫成濃度的<strong>次方</strong>，不是乘在前面的倍數。
          </p>
        </div>
      </div>

      <div class="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/50 dark:bg-amber-950/30 p-4 space-y-2.5 min-w-0">
        <div class="text-xs font-bold text-amber-800 dark:text-amber-300">
          為什麼平衡常數 K 寫起來都「沒有單位」？
        </div>
        <p class="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
          熱力學上，代入平衡表達式的其實是<strong>活性（Activity, a）</strong>，也就是「物質濃度（或分壓）相對於標準狀態的無單位比值」：
        </p>
        <div class="rounded-lg bg-white dark:bg-stone-900 border border-amber-200 dark:border-amber-800/60 p-3 text-xs font-mono space-y-1 text-slate-800 dark:text-stone-200">
          <div>溶液/氣體濃度：a = [X] / 1 M  (例如 0.010 M / 1 M = 0.010)</div>
          <div>氣體分壓：a = P<sub>X</sub> / 1 bar (1 bar = 100 kPa)</div>
          <div>純固體與純液體：a = 1 (無單位，因此不出現在 K 式中)</div>
        </div>
        <p class="text-xs text-slate-600 dark:text-stone-400">
          單位在除以標準狀態時已經完全抵銷，所以 <strong>K<sub>c</sub> 與 K<sub>p</sub> 皆視為無單位的純數值</strong>！
        </p>
      </div>
    </div>

    <!-- Tab 3: Kc ↔ Kp Converter -->
    <div v-else class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-4">
          <div class="text-xs font-bold text-slate-700 dark:text-stone-200">選擇氣相反應</div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="p in KC_KP_PRESETS"
              :key="p.id"
              size="xs"
              :color="selectedPresetId === p.id ? 'primary' : 'neutral'"
              :variant="selectedPresetId === p.id ? 'solid' : 'soft'"
              @click="selectPreset(p.id)"
            >
              {{ p.label }}
            </UButton>
          </div>

          <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-stone-200 dark:border-stone-700">
            <span class="text-xs font-medium text-slate-600 dark:text-stone-400">壓力單位：</span>
            <UButton
              v-for="u in (['bar', 'atm', 'kPa'] as EqPressureUnit[])"
              :key="u"
              size="xs"
              :color="pressureUnit === u ? 'secondary' : 'neutral'"
              :variant="pressureUnit === u ? 'solid' : 'outline'"
              @click="pressureUnit = u; emit('complete')"
            >
              {{ u }}
            </UButton>
          </div>

          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs mb-1">
              <span class="font-medium text-teal-700 dark:text-teal-400">絕對溫度 T</span>
              <span class="font-mono font-bold">{{ tempK }} K ({{ Math.round(tempK - 273.15) }} °C)</span>
            </div>
            <USlider v-model="tempK" :min="273" :max="1273" :step="10" color="primary" @update:model-value="emit('complete')" />
          </div>

          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs mb-1">
              <span class="font-medium text-amber-700 dark:text-amber-400">給定 K<sub>c</sub></span>
              <span class="font-mono font-bold">{{ kcInput.toFixed(3) }}</span>
            </div>
            <USlider v-model="kcInput" :min="0.001" :max="20" :step="0.01" color="warning" @update:model-value="emit('complete')" />
          </div>
        </div>
      </div>

      <div class="lg:col-span-7 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="text-sm sm:text-base font-mono font-bold text-slate-900 dark:text-stone-100">
            {{ preset.equation }}
          </div>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-stone-400">
            {{ preset.note }}
          </p>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 text-center">
              <div class="text-xs text-slate-500 dark:text-stone-400">氣體莫耳數變化 Δn</div>
              <div class="font-mono text-lg font-bold text-slate-900 dark:text-stone-100">
                {{ preset.gasProducts }} − {{ preset.gasReactants }} = {{ preset.deltaN > 0 ? `+${preset.deltaN}` : preset.deltaN }}
              </div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 text-center">
              <div class="text-xs text-slate-500 dark:text-stone-400">修正因子 (RT)<sup>Δn</sup></div>
              <div class="font-mono text-lg font-bold text-amber-700 dark:text-amber-300">
                {{ formatK(rtFactor) }}
              </div>
            </div>
            <div class="rounded-lg bg-teal-50/70 dark:bg-teal-950/40 border border-teal-300 dark:border-teal-700 p-3 text-center">
              <div class="text-xs text-teal-800 dark:text-teal-300">換算結果 K<sub>p</sub></div>
              <div class="font-mono text-lg font-bold text-teal-700 dark:text-teal-200">
                {{ formatK(kpResult) }}
              </div>
            </div>
          </div>

          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 font-mono text-xs text-slate-700 dark:text-stone-300">
            K<sub>p</sub> = K<sub>c</sub> (R·T)<sup>Δn</sup> = ({{ kcInput.toFixed(3) }}) × ({{ rVal }} × {{ tempK }})<sup>{{ preset.deltaN }}</sup> = <strong>{{ formatK(kpResult) }}</strong>
          </div>

          <UAlert
            color="info"
            variant="subtle"
            icon="i-lucide-info"
            :description="pressureUnit === 'kPa'
              ? '使用 kPa 數值直接代入時 R = 8.314 L·kPa/(mol·K)；若要轉換回 IUPAC 無單位標準（1 bar = 100 kPa），每項分壓需除以 100 kPa，即與 bar 模式一致。'
              : `目前使用 IUPAC 常見標準：R = ${rVal} L·${pressureUnit}/(mol·K)。注意 K_p 與 K_c 僅在 Δn = 0 時數值相等！`"
          />
        </div>
      </div>
    </div>
  </section>
</template>
