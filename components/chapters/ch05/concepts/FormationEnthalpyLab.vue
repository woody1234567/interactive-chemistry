<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  STANDARD_FORMATION_TABLE,
  calcReactionEnthalpyFromFormation,
  solveUnknownReactantFormationEnthalpy
} from '~/utils/ch05Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

interface FormationReactionPreset {
  id: string
  nameZh: string
  equation: string
  reactants: Array<{ formula: string; coeff: number; deltaHf: number }>
  products: Array<{ formula: string; coeff: number; deltaHf: number }>
  elementsLabel: string
  noteZh: string
}

const PRESETS: FormationReactionPreset[] = [
  {
    id: 'propane',
    nameZh: '丙烷燃燒（C₃H₈）',
    equation: 'C₃H₈(g) + 5 O₂(g) → 3 CO₂(g) + 4 H₂O(l)',
    reactants: [
      { formula: 'C₃H₈(g)', coeff: 1, deltaHf: -103.85 },
      { formula: 'O₂(g)', coeff: 5, deltaHf: 0 }
    ],
    products: [
      { formula: 'CO₂(g)', coeff: 3, deltaHf: -393.5 },
      { formula: 'H₂O(l)', coeff: 4, deltaHf: -285.8 }
    ],
    elementsLabel: '3 C(石墨) + 4 H₂(g) + 5 O₂(g)',
    noteZh: '先將 1 mol 丙烷拆成標準態元素（+103.85 kJ），再組合成 3 mol CO₂ 與 4 mol H₂O(l)（−2323.7 kJ），淨放熱 −2220 kJ。'
  },
  {
    id: 'benzene',
    nameZh: '液態苯燃燒（C₆H₆）',
    equation: 'C₆H₆(l) + 15/2 O₂(g) → 6 CO₂(g) + 3 H₂O(l)',
    reactants: [
      { formula: 'C₆H₆(l)', coeff: 1, deltaHf: 49.0 },
      { formula: 'O₂(g)', coeff: 7.5, deltaHf: 0 }
    ],
    products: [
      { formula: 'CO₂(g)', coeff: 6, deltaHf: -393.5 },
      { formula: 'H₂O(l)', coeff: 3, deltaHf: -285.8 }
    ],
    elementsLabel: '6 C(石墨) + 3 H₂(g) + 15/2 O₂(g)',
    noteZh: '苯本身的 ΔHf° 為正值（+49.0 kJ/mol），代表其內含比組成元素更高的焓，燃燒時會釋放 −3267 kJ。'
  },
  {
    id: 'thermite',
    nameZh: '鋁熱反應（焊接鐵軌）',
    equation: '2 Al(s) + Fe₂O₃(s) → Al₂O₃(s) + 2 Fe(s)',
    reactants: [
      { formula: 'Al(s)', coeff: 2, deltaHf: 0 },
      { formula: 'Fe₂O₃(s)', coeff: 1, deltaHf: -824.2 }
    ],
    products: [
      { formula: 'Al₂O₃(s)', coeff: 1, deltaHf: -1675.7 },
      { formula: 'Fe(s)', coeff: 2, deltaHf: 0 }
    ],
    elementsLabel: '2 Al(s) + 2 Fe(s) + 3/2 O₂(g)',
    noteZh: 'Al(s) 與 Fe(s) 皆為最穩定標準態元素（ΔHf° = 0），Al₂O₃ 極低的生成焓使反應劇烈放熱 −851.5 kJ。'
  },
  {
    id: 'caco3',
    nameZh: '石灰石熱分解（吸熱）',
    equation: 'CaCO₃(s) → CaO(s) + CO₂(g)',
    reactants: [
      { formula: 'CaCO₃(s)', coeff: 1, deltaHf: -1207.1 }
    ],
    products: [
      { formula: 'CaO(s)', coeff: 1, deltaHf: -635.5 },
      { formula: 'CO₂(g)', coeff: 1, deltaHf: -393.5 }
    ],
    elementsLabel: 'Ca(s) + C(石墨) + 3/2 O₂(g)',
    noteZh: '若已知 ΔH°rxn = +178.1 kJ、CaO 與 CO₂ 的生成焓，也能反推 CaCO₃ 的 ΔHf° = −1207.1 kJ/mol。'
  }
]

const selectedId = ref(PRESETS[0]!.id)
const preset = computed(() => PRESETS.find((p) => p.id === selectedId.value) ?? PRESETS[0]!)

const calc = computed(() =>
  calcReactionEnthalpyFromFormation(preset.value.products, preset.value.reactants)
)

// Standard-state quick check quiz
interface CheckItem {
  id: string
  eq: string
  isValid: boolean
  reason: string
}

const CHECK_ITEMS: CheckItem[] = [
  {
    id: 'c1',
    eq: '2 Na(s) + ½ O₂(g) → Na₂O(s)',
    isValid: true,
    reason: '正確！反應物皆為 25 °C 下最穩定的元素標準態，且生成恰好 1 mol 化合物。'
  },
  {
    id: 'c2',
    eq: '2 K(l) + Cl₂(g) → 2 KCl(s)',
    isValid: false,
    reason: '不符合！兩處錯誤：(1) 鉀在 25 °C 標準態應為固態 K(s)；(2) 產物係數必須為 1 mol KCl(s)。'
  },
  {
    id: 'c3',
    eq: '6 C(diamond) + 6 H₂(g) + 3 O₂(g) → C₆H₁₂O₆(s)',
    isValid: false,
    reason: '不符合！碳在 25 °C、100 kPa 下最穩定的標準態是石墨 C(graphite)，不是鑽石（ΔHf° = +1.88 kJ/mol）。'
  }
]

const revealedChecks = ref<Record<string, boolean>>({})

function toggleCheck(id: string) {
  revealedChecks.value = { ...revealedChecks.value, [id]: !revealedChecks.value[id] }
  emit('complete')
}

// Reverse solve demo value for CaCO3
const reverseCaCO3 = computed(() =>
  solveUnknownReactantFormationEnthalpy(
    178.1,
    [
      { coeff: 1, deltaHf: -635.5 },
      { coeff: 1, deltaHf: -393.5 }
    ],
    [],
    1
  )
)

function resetDefaults() {
  selectedId.value = PRESETS[0]!.id
  revealedChecks.value = {}
  emit('complete')
}
</script>

<template>
  <section
    id="sec-formation-enthalpy"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <span class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          熱化學資料庫 · 標準生成焓
        </span>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          標準生成焓與反應焓計算（Enthalpies of Formation）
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

    <div class="mt-3 rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 只查一張表，就能算出上萬種反應熱！
      </div>
      如果每個化學反應都要找步驟拼湊黑斯定律，依然太耗時。化學家因此建立了一套「熱化學海平面」：規定在標準狀態（298 K、100 kPa）下，<strong>最穩定元素的標準生成焓 ΔH<sub>f</sub>° = 0</strong>。只要知道每個物質由元素生成 1 mol 所需的 ΔH<sub>f</sub>°，任何反應都能用 <strong>ΔH°<sub>rxn</sub> = ΣnΔH<sub>f</sub>°(產物) − ΣmΔH<sub>f</sub>°(反應物)</strong> 一秒算出來！
    </div>

    <!-- Reaction selector -->
    <div class="mt-4 flex flex-wrap gap-2">
      <UButton
        v-for="p in PRESETS"
        :key="p.id"
        size="xs"
        :variant="selectedId === p.id ? 'solid' : 'soft'"
        :color="selectedId === p.id ? 'primary' : 'neutral'"
        @click="selectedId = p.id; emit('complete')"
      >
        {{ p.nameZh }}
      </UButton>
    </div>

    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <!-- Breakdown & Formula -->
      <div class="lg:col-span-7 min-w-0 space-y-4">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3">
          <div class="font-mono text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
            {{ preset.equation }}
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3">
              <div class="font-bold text-slate-700 dark:text-stone-200 mb-1.5">反應物 ΣmΔH<sub>f</sub>°</div>
              <div v-for="r in preset.reactants" :key="r.formula" class="font-mono text-slate-600 dark:text-stone-300">
                {{ r.coeff }} × {{ r.formula }} ({{ r.deltaHf }}) = {{ (r.coeff * r.deltaHf).toFixed(1) }}
              </div>
              <div class="mt-1.5 border-t border-stone-200 dark:border-stone-700 pt-1 font-mono font-bold text-slate-900 dark:text-stone-100">
                合計：{{ calc.sumReactants.toFixed(1) }} kJ
              </div>
            </div>

            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3">
              <div class="font-bold text-teal-700 dark:text-teal-300 mb-1.5">產物 ΣnΔH<sub>f</sub>°</div>
              <div v-for="pr in preset.products" :key="pr.formula" class="font-mono text-slate-600 dark:text-stone-300">
                {{ pr.coeff }} × {{ pr.formula }} ({{ pr.deltaHf }}) = {{ (pr.coeff * pr.deltaHf).toFixed(1) }}
              </div>
              <div class="mt-1.5 border-t border-stone-200 dark:border-stone-700 pt-1 font-mono font-bold text-teal-700 dark:text-teal-300">
                合計：{{ calc.sumProducts.toFixed(1) }} kJ
              </div>
            </div>
          </div>

          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 font-mono text-xs sm:text-sm">
            ΔH°<sub>rxn</sub> = ({{ calc.sumProducts.toFixed(1) }}) − ({{ calc.sumReactants.toFixed(1) }}) =
            <strong :class="calc.deltaHRxn < 0 ? 'text-rose-700 dark:text-rose-400' : 'text-teal-700 dark:text-teal-300'">
              {{ calc.deltaHRxn > 0 ? `+${calc.deltaHRxn.toFixed(1)}` : calc.deltaHRxn.toFixed(1) }} kJ
            </strong>
          </div>

          <p class="text-xs leading-relaxed text-slate-600 dark:text-stone-400">
            {{ preset.noteZh }}
            <span v-if="preset.id === 'caco3'" class="font-mono">（反推驗證：{{ reverseCaCO3.toFixed(1) }} kJ/mol）</span>
          </p>
        </div>

        <!-- Standard state quick check -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 space-y-2.5">
          <div class="text-sm font-bold text-slate-900 dark:text-stone-100">
            快篩挑戰：下列方程式是否代表「標準生成焓 ΔH<sub>f</sub>°」？（點擊看解析）
          </div>
          <div class="space-y-2">
            <button
              v-for="item in CHECK_ITEMS"
              :key="item.id"
              type="button"
              class="w-full text-left rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50/60 dark:bg-stone-800/50 p-3 transition hover:border-teal-400 cursor-pointer"
              @click="toggleCheck(item.id)"
            >
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-stone-100">
                  {{ item.eq }}
                </span>
                <UBadge
                  v-if="revealedChecks[item.id]"
                  :color="item.isValid ? 'success' : 'error'"
                  variant="soft"
                  size="xs"
                >
                  {{ item.isValid ? '符合標準生成焓' : '不符合' }}
                </UBadge>
                <span v-else class="text-xs text-teal-700 dark:text-teal-400">點擊揭曉</span>
              </div>
              <p v-if="revealedChecks[item.id]" class="mt-1.5 text-xs text-slate-600 dark:text-stone-400">
                {{ item.reason }}
              </p>
            </button>
          </div>
        </div>
      </div>

      <!-- SVG Decomposition-to-Elements Diagram + Reference Table -->
      <div class="lg:col-span-5 min-w-0 space-y-4">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 340 230" class="w-full h-auto max-w-full select-none">
            <!-- Top level: Elements in standard state (H = 0) -->
            <line x1="40" y1="36" x2="310" y2="36" stroke="var(--chem-svg-axis)" stroke-width="2" stroke-dasharray="4 3" />
            <text x="175" y="24" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11" font-weight="700">
              標準態元素（ΔHf° = 0）
            </text>
            <text x="175" y="50" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11">
              {{ preset.elementsLabel }}
            </text>

            <!-- Reactants level -->
            <line x1="48" y1="108" x2="152" y2="108" stroke="#d97706" stroke-width="3" />
            <text x="100" y="100" text-anchor="middle" fill="var(--chem-svg-amber-text)" font-size="11" font-weight="700">
              反應物（{{ calc.sumReactants.toFixed(0) }} kJ）
            </text>

            <!-- Step 1 arrow: Reactants -> Elements -->
            <line x1="100" y1="108" x2="100" y2="42" stroke="#d97706" stroke-width="2" />
            <polygon points="100,38 95,48 105,48" fill="#d97706" />
            <text x="58" y="78" fill="var(--chem-svg-amber-text)" font-size="11" font-weight="600">
              ① 拆元素
            </text>

            <!-- Products level -->
            <line
              x1="188"
              :y1="calc.deltaHRxn < 0 ? 186 : 82"
              x2="305"
              :y2="calc.deltaHRxn < 0 ? 186 : 82"
              stroke="#0d9488"
              stroke-width="3"
            />
            <text
              x="246"
              :y="calc.deltaHRxn < 0 ? 204 : 74"
              text-anchor="middle"
              fill="var(--chem-svg-teal-text)"
              font-size="11"
              font-weight="700"
            >
              產物（{{ calc.sumProducts.toFixed(0) }} kJ）
            </text>

            <!-- Step 2 arrow: Elements -> Products -->
            <line
              x1="246"
              y1="38"
              x2="246"
              :y2="calc.deltaHRxn < 0 ? 180 : 80"
              stroke="#0d9488"
              stroke-width="2"
            />
            <polygon
              :points="calc.deltaHRxn < 0 ? '246,184 241,174 251,174' : '246,82 241,72 251,72'"
              fill="#0d9488"
            />
            <text x="256" y="128" fill="var(--chem-svg-teal-text)" font-size="11" font-weight="600">
              ② 組產物
            </text>

            <!-- Net arrow -->
            <line
              x1="168"
              y1="108"
              x2="168"
              :y2="calc.deltaHRxn < 0 ? 184 : 84"
              stroke="#e11d48"
              stroke-width="2.5"
            />
            <text x="168" y="222" text-anchor="middle" fill="var(--chem-svg-rose-text)" font-size="12" font-weight="700">
              淨 ΔH°rxn = {{ calc.deltaHRxn > 0 ? `+${calc.deltaHRxn.toFixed(1)}` : calc.deltaHRxn.toFixed(1) }} kJ
            </text>
          </svg>
        </div>

        <!-- Compact Reference Table -->
        <div class="w-full overflow-x-auto max-h-56 rounded-xl border border-stone-200 dark:border-stone-800">
          <table class="w-full text-left text-xs">
            <thead class="sticky top-0 bg-stone-50 dark:bg-stone-800 text-slate-600 dark:text-stone-300">
              <tr>
                <th class="px-3 py-2 font-semibold">物質</th>
                <th class="px-3 py-2 font-semibold">化學式</th>
                <th class="px-3 py-2 font-semibold text-right">ΔH<sub>f</sub>° (kJ/mol)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-200 dark:divide-stone-800">
              <tr v-for="row in STANDARD_FORMATION_TABLE.slice(0, 14)" :key="row.formula" class="bg-white dark:bg-stone-900">
                <td class="px-3 py-1.5 text-slate-800 dark:text-stone-200">{{ row.nameZh }}</td>
                <td class="px-3 py-1.5 font-mono text-slate-600 dark:text-stone-400">{{ row.formula }}</td>
                <td class="px-3 py-1.5 font-mono text-right font-semibold">{{ row.deltaHf }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
</template>
