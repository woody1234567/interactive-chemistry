<script setup lang="ts">
import {
  SALT_ANIONS,
  SALT_CATIONS,
  evaluateSaltSolution,
  formatCh16Sci
} from '~/utils/ch16Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedCationId = ref('al3')
const selectedAnionId = ref('no3')
const hasInteracted = ref(false)

function markInteracted() {
  if (!hasInteracted.value) {
    hasInteracted.value = true
    emit('complete')
  }
}

const evaluation = computed(() => evaluateSaltSolution(selectedCationId.value, selectedAnionId.value, 0.10))

const resultBadgeColor = computed(() => {
  if (evaluation.value.result === 'acidic') return 'error'
  if (evaluation.value.result === 'basic') return 'primary'
  return 'success'
})

const resultLabelZh = computed(() => {
  if (evaluation.value.result === 'acidic') return '酸性溶液 (pH < 7)'
  if (evaluation.value.result === 'basic') return '鹼性溶液 (pH > 7)'
  return '中性溶液 (pH ≈ 7)'
})

function applyQuickSalt(catId: string, anId: string) {
  selectedCationId.value = catId
  selectedAnionId.value = anId
  markInteracted()
}

function resetDefaults() {
  selectedCationId.value = 'al3'
  selectedAnionId.value = 'no3'
}
</script>

<template>
  <section
    id="sec-salt-hydrolysis"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="flex flex-wrap items-center gap-2 mb-1">
          <UBadge color="secondary" variant="subtle" size="sm">鹽類水解 · 離子互動</UBadge>
          <UBadge color="neutral" variant="soft" size="sm">Salt Hydrolysis</UBadge>
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          鹽類水溶液的水解與酸鹼性預測
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 為什麼施加硫酸鋁能讓繡球花從粉紅變成夢幻藍色？
      </div>
      繡球花（Hydrangea）是天然的土壤 pH 指示劑：在偏酸土壤（pH ≈ 5.5）會開出藍色花朵，在鹼性土壤則開出粉紅花朵。花農如果想種出藍花，常在根部施加「硫酸鋁」等鹽類！鹽類明明不是酸也不是鹼，為何溶於水後會改變 pH？關鍵在於<strong>水解（Hydrolysis）</strong>：鹽類完全解離成陽離子與陰離子後，弱鹼的共軛酸（如 NH₄⁺）、高價小金屬離子（如 Al³⁺、Fe³⁺）或弱酸的共軛鹼（如 CH₃COO⁻、CO₃²⁻）會與水反應釋放 H₃O⁺ 或 OH⁻！
    </div>

    <div class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <!-- Ion Combiner -->
      <div class="lg:col-span-7 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-300">1. 選擇陽離子（Cation）</div>
          <div class="flex flex-wrap gap-1.5">
            <UButton
              v-for="cat in SALT_CATIONS"
              :key="cat.id"
              size="xs"
              :color="selectedCationId === cat.id ? (cat.role === 'acidic' ? 'error' : 'neutral') : 'neutral'"
              :variant="selectedCationId === cat.id ? 'solid' : 'outline'"
              @click="selectedCationId = cat.id; markInteracted()"
            >
              {{ cat.formula }}
            </UButton>
          </div>

          <div class="text-xs font-semibold text-slate-700 dark:text-stone-300 pt-1">2. 選擇陰離子（Anion）</div>
          <div class="flex flex-wrap gap-1.5">
            <UButton
              v-for="an in SALT_ANIONS"
              :key="an.id"
              size="xs"
              :color="selectedAnionId === an.id ? (an.role === 'basic' ? 'primary' : an.role === 'amphiprotic' ? 'secondary' : 'neutral') : 'neutral'"
              :variant="selectedAnionId === an.id ? 'solid' : 'outline'"
              @click="selectedAnionId = an.id; markInteracted()"
            >
              {{ an.formula }}
            </UButton>
          </div>

          <div class="pt-1">
            <div class="text-xs text-slate-500 dark:text-stone-400 mb-1.5">經典鹽類快速測試：</div>
            <div class="flex flex-wrap gap-1.5">
              <UButton size="xs" variant="soft" color="neutral" @click="applyQuickSalt('na', 'cl')">NaCl（中性）</UButton>
              <UButton size="xs" variant="soft" color="primary" @click="applyQuickSalt('ca', 'ch3coo')">Ca(CH₃COO)₂（鹼性）</UButton>
              <UButton size="xs" variant="soft" color="error" @click="applyQuickSalt('al3', 'no3')">Al(NO₃)₃（高價金屬酸）</UButton>
              <UButton size="xs" variant="soft" color="secondary" @click="applyQuickSalt('na', 'hpo4')">Na₂HPO₄（兩性偏鹼）</UButton>
              <UButton size="xs" variant="soft" color="secondary" @click="applyQuickSalt('na', 'h2po4')">NaH₂PO₄（兩性偏酸）</UButton>
              <UButton size="xs" variant="soft" color="neutral" @click="applyQuickSalt('nh4', 'ch3coo')">NH₄CH₃COO（雙水解）</UButton>
            </div>
          </div>
        </div>

        <!-- Evaluation Output -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
              {{ evaluation.cation.formula }} + {{ evaluation.anion.formula }}（0.10 M 水溶液）
            </div>
            <div class="flex items-center gap-2">
              <UBadge :color="resultBadgeColor" variant="solid" size="sm">{{ resultLabelZh }}</UBadge>
              <UBadge color="neutral" variant="soft" size="sm">估計 pH ≈ {{ evaluation.approxPh.toFixed(2) }}</UBadge>
            </div>
          </div>

          <p class="text-xs sm:text-sm text-slate-700 dark:text-stone-300 leading-relaxed">
            {{ evaluation.summaryZh }}
          </p>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 p-2.5 border border-stone-200 dark:border-stone-700">
              <div class="font-bold text-slate-800 dark:text-stone-200 mb-0.5">
                陽離子：{{ evaluation.cation.nameZh }}
              </div>
              <div class="font-mono text-slate-600 dark:text-stone-400 break-words">
                {{ evaluation.cation.hydrolysisEq }}
              </div>
            </div>
            <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 p-2.5 border border-stone-200 dark:border-stone-700">
              <div class="font-bold text-slate-800 dark:text-stone-200 mb-0.5">
                陰離子：{{ evaluation.anion.nameZh }}
              </div>
              <div class="font-mono text-slate-600 dark:text-stone-400 break-words">
                {{ evaluation.anion.hydrolysisEq }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- SVG Hydrated Fe3+ / Al3+ Mechanism -->
      <div class="lg:col-span-5 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4 space-y-2.5">
          <div class="text-xs font-semibold text-slate-600 dark:text-stone-400">
            高價金屬離子為何呈酸性？水合錯合物極化機制
          </div>
          <svg viewBox="0 0 360 220" class="w-full h-auto max-w-full select-none" role="img" aria-label="Fe3+ 水合錯合物釋放質子形成 H3O+ 的機制圖">
            <!-- Central Fe3+ -->
            <circle cx="98" cy="105" r="24" fill="#d97706" />
            <text x="98" y="109" font-size="12" font-weight="700" fill="#ffffff" text-anchor="middle">M³⁺</text>

            <!-- Bound water molecules (4 simplified in plane) -->
            <line x1="98" y1="81" x2="98" y2="54" stroke="var(--chem-svg-axis)" stroke-width="2" />
            <circle cx="98" cy="44" r="11" fill="#0ea5e9" />
            <text x="98" y="48" font-size="10" font-weight="700" fill="#ffffff" text-anchor="middle">OH₂</text>

            <line x1="98" y1="129" x2="98" y2="156" stroke="var(--chem-svg-axis)" stroke-width="2" />
            <circle cx="98" cy="166" r="11" fill="#0ea5e9" />
            <text x="98" y="170" font-size="10" font-weight="700" fill="#ffffff" text-anchor="middle">OH₂</text>

            <line x1="74" y1="105" x2="46" y2="105" stroke="var(--chem-svg-axis)" stroke-width="2" />
            <circle cx="35" cy="105" r="11" fill="#0ea5e9" />
            <text x="35" y="109" font-size="10" font-weight="700" fill="#ffffff" text-anchor="middle">OH₂</text>

            <!-- Polarized right water losing H+ -->
            <line x1="122" y1="105" x2="154" y2="105" stroke="#e11d48" stroke-width="2.5" />
            <circle cx="166" cy="105" r="12" fill="#0ea5e9" />
            <text x="166" y="109" font-size="10" font-weight="700" fill="#ffffff" text-anchor="middle">O</text>
            <line x1="176" y1="97" x2="192" y2="85" stroke="var(--chem-svg-axis)" stroke-width="1.8" />
            <circle cx="197" cy="81" r="7" fill="#e2e8f0" stroke="#64748b" />
            <!-- Detaching H+ -->
            <line x1="178" y1="109" x2="212" y2="115" stroke="#e11d48" stroke-width="2" stroke-dasharray="3 2" />
            <circle cx="222" cy="117" r="9" fill="#e11d48" />
            <text x="222" y="121" font-size="10" font-weight="700" fill="#ffffff" text-anchor="middle">H⁺</text>

            <!-- Arrow to free H2O -> H3O+ -->
            <path d="M 234 117 Q 258 117 272 117" fill="none" stroke="#e11d48" stroke-width="2" />
            <polygon points="278,117 269,112 269,122" fill="#e11d48" />

            <!-- Resulting H3O+ -->
            <circle cx="312" cy="117" r="24" fill="var(--chem-svg-area-rose)" stroke="#e11d48" stroke-width="1.8" />
            <text x="312" y="121" font-size="12" font-weight="700" fill="var(--chem-svg-rose-text)" text-anchor="middle">H₃O⁺</text>

            <!-- Labels -->
            <text x="180" y="20" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)" text-anchor="middle">
              3+ 高正電荷強力拉走 O 的電子密度 → 削弱 O–H 鍵
            </text>
            <text x="180" y="205" font-size="11" fill="var(--chem-svg-text)" text-anchor="middle">
              [M(H₂O)₆]³⁺ + H₂O ⇌ [M(H₂O)₅(OH)]²⁺ + H₃O⁺
            </text>
          </svg>
          <div class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
            <strong>電荷越高，酸性越強</strong>：例如 Fe²⁺ 的 Ka 僅 {{ formatCh16Sci(3.2e-10, 1) }}，而電荷更高的 Fe³⁺ 其 Ka 高達 {{ formatCh16Sci(6.3e-3, 1) }}，酸性暴增超過一千萬倍！
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
