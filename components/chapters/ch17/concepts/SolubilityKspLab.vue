<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  SLIGHTLY_SOLUBLE_SALTS,
  calcMolarSolubilityFromKsp,
  calcMassSolubilityFromMolar,
  formatCh17Sci as formatSci
} from '~/utils/ch17Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedSaltId = ref('caf2')

const currentSalt = computed(
  () => SLIGHTLY_SOLUBLE_SALTS.find((s) => s.id === selectedSaltId.value) ?? SLIGHTLY_SOLUBLE_SALTS[1]
)

const molarSolubility = computed(() =>
  calcMolarSolubilityFromKsp(currentSalt.value.ksp, currentSalt.value.a, currentSalt.value.b)
)
const massSolubility = computed(() =>
  calcMassSolubilityFromMolar(molarSolubility.value, currentSalt.value.molarMass)
)
const cationConc = computed(() => currentSalt.value.a * molarSolubility.value)
const anionConc = computed(() => currentSalt.value.b * molarSolubility.value)

const SUP_MAP: Record<number, string> = { 2: '²', 3: '³', 4: '⁴', 5: '⁵' }
const kspFormulaText = computed(() => {
  const { a, b, cationFormula, anionFormula } = currentSalt.value
  const supA = a > 1 ? (SUP_MAP[a] ?? `^${a}`) : ''
  const supB = b > 1 ? (SUP_MAP[b] ?? `^${b}`) : ''
  const coeff = Math.pow(a, a) * Math.pow(b, b)
  const power = a + b
  const supP = SUP_MAP[power] ?? `^${power}`
  return `Ksp = [${cationFormula}]${supA}[${anionFormula}]${supB} = ${coeff > 1 ? coeff : ''}s${supP}`
})

const comparisonRows = computed(() =>
  SLIGHTLY_SOLUBLE_SALTS.map((salt) => {
    const s = calcMolarSolubilityFromKsp(salt.ksp, salt.a, salt.b)
    return {
      ...salt,
      molarS: s,
      massS: calcMassSolubilityFromMolar(s, salt.molarMass)
    }
  })
)

function selectSalt(id: string) {
  selectedSaltId.value = id
  emit('complete')
}

function resetDefaults() {
  selectedSaltId.value = 'caf2'
}
</script>

<template>
  <section
    id="sec-solubility-ksp"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          核心概念 · 溶解度平衡與溶度積常數（Solubility-Product Constant, Ksp）
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          為什麼劇毒的鋇離子能當胃部 X 光顯影劑？解析 K<sub>sp</sub> 與溶解度換算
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
        背景故事 · 喝下「鋇餐」卻不會中毒的秘密
      </div>
      游離的鋇離子（Ba²⁺）對人體有劇毒，但醫院照消化道 X 光時，卻讓病人喝下白色糊狀的<strong>硫酸鋇（BaSO₄）</strong>懸浮液！原因在於固體與飽和溶液之間的異相平衡 <code>BaSO₄(s) ⇌ Ba²⁺(aq) + SO₄²⁻(aq)</code> 的<strong>溶度積常數（K<sub>sp</sub>）</strong>只有 1.1 × 10⁻¹⁰，每公升水溶出的 Ba²⁺ 僅約 10⁻⁵ mol，遠低於致毒劑量。請特別區分：<strong>溶解度（Solubility）</strong>會隨外加離子或 pH 改變，但 <strong>K<sub>sp</sub></strong> 在固定溫度下是唯一常數！
    </div>

    <div class="mt-4 flex flex-wrap gap-2">
      <UButton
        v-for="salt in SLIGHTLY_SOLUBLE_SALTS"
        :key="salt.id"
        size="xs"
        :color="selectedSaltId === salt.id ? 'primary' : 'neutral'"
        :variant="selectedSaltId === salt.id ? 'solid' : 'soft'"
        @click="selectSalt(salt.id)"
      >
        {{ salt.formula }} ({{ salt.nameZh }})
      </UButton>
    </div>

    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <!-- Bidirectional flow diagram SVG -->
      <div class="lg:col-span-7 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-300 mb-2">
            {{ currentSalt.nameZh }}（{{ currentSalt.formula }}）四步雙向換算路徑
          </div>
          <svg
            viewBox="0 0 420 205"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="質量溶解度、莫耳溶解度、離子濃度與Ksp雙向換算圖"
          >
            <!-- Top-left box: Mass solubility -->
            <rect x="14" y="16" width="165" height="62" rx="10" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="1.5" />
            <text x="96" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">質量溶解度 (g/L)</text>
            <text x="96" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-text)">
              {{ formatSci(massSolubility, 2) }} g/L
            </text>

            <!-- Bottom-left box: Molar solubility -->
            <rect x="14" y="124" width="165" height="62" rx="10" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="1.5" />
            <text x="96" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">莫耳溶解度 s (mol/L)</text>
            <text x="96" y="166" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-text)">
              {{ formatSci(molarSolubility, 2) }} M
            </text>

            <!-- Bottom-right box: Ion concentrations -->
            <rect x="240" y="124" width="166" height="62" rx="10" fill="var(--chem-svg-area-emerald)" stroke="#059669" stroke-width="1.5" />
            <text x="323" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-emerald-text)">平衡離子濃度</text>
            <text x="323" y="159" text-anchor="middle" font-size="10.5" fill="var(--chem-svg-text)">
              [{{ currentSalt.cationFormula }}] = {{ formatSci(cationConc, 2) }}
            </text>
            <text x="323" y="175" text-anchor="middle" font-size="10.5" fill="var(--chem-svg-text)">
              [{{ currentSalt.anionFormula }}] = {{ formatSci(anionConc, 2) }}
            </text>

            <!-- Top-right box: Ksp -->
            <rect x="240" y="16" width="166" height="62" rx="10" fill="var(--chem-svg-area-indigo)" stroke="#4f46e5" stroke-width="1.5" />
            <text x="323" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-indigo-text)">溶度積常數 Ksp</text>
            <text x="323" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-text)">
              {{ formatSci(currentSalt.ksp, 2) }}
            </text>

            <!-- Connecting arrows -->
            <line x1="96" y1="78" x2="96" y2="124" stroke="var(--chem-svg-axis)" stroke-width="1.8" />
            <text x="104" y="104" font-size="10.5" fill="var(--chem-svg-muted)">÷ / × 莫耳質量</text>

            <line x1="179" y1="155" x2="240" y2="155" stroke="var(--chem-svg-axis)" stroke-width="1.8" />
            <text x="209" y="147" text-anchor="middle" font-size="10.5" fill="var(--chem-svg-muted)">{{ currentSalt.a }}:{{ currentSalt.b }}</text>

            <line x1="323" y1="124" x2="323" y2="78" stroke="var(--chem-svg-axis)" stroke-width="1.8" />
            <text x="330" y="104" font-size="10.5" fill="var(--chem-svg-muted)">平衡式</text>
          </svg>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 text-xs space-y-1.5">
          <div class="font-mono font-bold text-slate-900 dark:text-stone-100">
            {{ currentSalt.formula }}(s) ⇌ {{ currentSalt.a > 1 ? currentSalt.a + ' ' : '' }}{{ currentSalt.cationFormula }}(aq) + {{ currentSalt.b > 1 ? currentSalt.b + ' ' : '' }}{{ currentSalt.anionFormula }}(aq)
          </div>
          <div class="font-mono text-teal-700 dark:text-teal-300">{{ kspFormulaText }}</div>
          <div class="text-slate-600 dark:text-stone-400">{{ currentSalt.noteZh }}（莫耳質量 = {{ currentSalt.molarMass }} g/mol）</div>
        </div>
      </div>

      <!-- Comparison table + Misconception alert -->
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <UAlert
          color="warning"
          variant="subtle"
          icon="i-lucide-alert-triangle"
          title="常見迷思：Ksp 越小，溶解度就一定越小嗎？"
          description="不一定！比較下表的 AgCl（1:1，Ksp = 1.8×10⁻¹⁰）與 CaF₂（1:2，Ksp = 3.9×10⁻¹¹）：CaF₂ 的 Ksp 較小，但因為它是 4s³ 開立方根，莫耳溶解度（2.1×10⁻⁴ M）反而比 AgCl（1.3×10⁻⁵ M）高出 16 倍！只有「相同離子計量比」的鹽才能直接比 Ksp。"
        />

        <div class="w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
          <table class="w-full text-left text-xs">
            <thead class="bg-stone-100 dark:bg-stone-800 text-slate-700 dark:text-stone-300">
              <tr>
                <th class="px-3 py-2 font-semibold">難溶鹽</th>
                <th class="px-3 py-2 font-semibold">計量比</th>
                <th class="px-3 py-2 font-semibold">Ksp</th>
                <th class="px-3 py-2 font-semibold">莫耳溶解度 (M)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-200 dark:divide-stone-800 bg-white dark:bg-stone-900 text-slate-700 dark:text-stone-300">
              <tr
                v-for="row in comparisonRows"
                :key="row.id"
                :class="row.id === selectedSaltId ? 'bg-teal-50/70 dark:bg-teal-950/35 font-semibold' : ''"
              >
                <td class="px-3 py-2 font-mono whitespace-nowrap">{{ row.formula }}</td>
                <td class="px-3 py-2 whitespace-nowrap">{{ row.a }}:{{ row.b }}</td>
                <td class="px-3 py-2 font-mono whitespace-nowrap">{{ formatSci(row.ksp, 1) }}</td>
                <td class="px-3 py-2 font-mono whitespace-nowrap text-teal-700 dark:text-teal-300">{{ formatSci(row.molarS, 2) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
</template>
