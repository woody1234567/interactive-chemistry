<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { EQUATION_PRESETS, evaluateEquationBalance } from '~/utils/ch03Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedId = ref(EQUATION_PRESETS[0]!.id)
const reactantCoeffs = ref<number[]>([1, 1])
const productCoeffs = ref<number[]>([1])
const showSubscriptDemo = ref<'2h2o' | 'h2o2'>('2h2o')

const currentPreset = computed(
  () => EQUATION_PRESETS.find((p) => p.id === selectedId.value) ?? EQUATION_PRESETS[0]!
)

watch(
  currentPreset,
  (preset) => {
    reactantCoeffs.value = preset.reactants.map(() => 1)
    productCoeffs.value = preset.products.map(() => 1)
  },
  { immediate: true }
)

const evaluation = computed(() =>
  evaluateEquationBalance(currentPreset.value, reactantCoeffs.value, productCoeffs.value)
)

const maxAtomCount = computed(() => {
  const counts = evaluation.value.inventory.flatMap((item) => [item.left, item.right])
  return Math.max(4, ...counts)
})

function selectPreset(id: string) {
  selectedId.value = id
  emit('complete')
}

function adjustCoeff(side: 'reactant' | 'product', index: number, delta: number) {
  const arr = side === 'reactant' ? [...reactantCoeffs.value] : [...productCoeffs.value]
  const next = Math.min(8, Math.max(1, (arr[index] ?? 1) + delta))
  arr[index] = next
  if (side === 'reactant') {
    reactantCoeffs.value = arr
  } else {
    productCoeffs.value = arr
  }
  emit('complete')
}

function autoBalance() {
  reactantCoeffs.value = currentPreset.value.reactants.map((r) => r.expectedCoeff)
  productCoeffs.value = currentPreset.value.products.map((p) => p.expectedCoeff)
  emit('complete')
}

function resetDefaults() {
  selectedId.value = EQUATION_PRESETS[0]!.id
  reactantCoeffs.value = [1, 1]
  productCoeffs.value = [1]
  showSubscriptDemo.value = '2h2o'
}
</script>

<template>
  <section
    id="sec-balancing"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 1 · 質量守恆與方程式平衡
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          化學方程式平衡與原子清點實驗室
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

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 消失的燃料去哪了？
      </div>
      每天行駛在路上的汽車燃燒汽油後，油箱裡的液體似乎「消失」了，但其實原子從未憑空產生或消滅——它們只是重新排列組合，變成二氧化碳（CO₂）與水蒸氣（H₂O）排出排氣管。這就是<strong>質量守恆定律（Law of Conservation of Mass）</strong>與<strong>化學計量（Stoichiometry）</strong>的起點：反應前後每一種原子的總數必須完全相等。
    </div>

    <!-- Coefficient vs Subscript Interactive Comparison -->
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-3">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
            黃金守則：只改「係數（Coefficient）」，絕不改「下標（Subscript）」
          </h3>
          <p class="text-xs text-slate-600 dark:text-stone-400 mt-0.5">
            改變下標會徹底改變物質的化學身分與性質；改變係數只會改變分子的數量。
          </p>
        </div>
        <div class="flex flex-wrap gap-2">
          <UButton
            size="xs"
            :color="showSubscriptDemo === '2h2o' ? 'primary' : 'neutral'"
            :variant="showSubscriptDemo === '2h2o' ? 'solid' : 'outline'"
            @click="showSubscriptDemo = '2h2o'; emit('complete')"
          >
            改係數：2 H₂O（兩分子水）
          </UButton>
          <UButton
            size="xs"
            :color="showSubscriptDemo === 'h2o2' ? 'error' : 'neutral'"
            :variant="showSubscriptDemo === 'h2o2' ? 'solid' : 'outline'"
            @click="showSubscriptDemo = 'h2o2'; emit('complete')"
          >
            改下標：H₂O₂（雙氧水！）
          </UButton>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div class="md:col-span-5 rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-3">
          <svg
            viewBox="0 0 280 110"
            class="w-full h-auto max-w-full select-none max-w-[260px] mx-auto md:max-w-none"
            role="img"
            aria-label="係數與下標分子結構對比"
          >
            <text x="12" y="20" font-size="11" font-weight="600" fill="var(--chem-svg-muted)">
              {{ showSubscriptDemo === '2h2o' ? '2 H₂O（安全飲用的水 × 2）' : 'H₂O₂（腐蝕性的過氧化氫）' }}
            </text>
            <g v-if="showSubscriptDemo === '2h2o'">
              <!-- Molecule 1 -->
              <circle cx="72" cy="65" r="16" fill="#e11d48" />
              <circle cx="52" cy="80" r="10" fill="#e2e8f0" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
              <circle cx="92" cy="80" r="10" fill="#e2e8f0" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
              <!-- Molecule 2 -->
              <circle cx="192" cy="65" r="16" fill="#e11d48" />
              <circle cx="172" cy="80" r="10" fill="#e2e8f0" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
              <circle cx="212" cy="80" r="10" fill="#e2e8f0" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
              <text x="132" y="70" font-size="14" font-weight="700" fill="var(--chem-svg-muted)">+</text>
            </g>
            <g v-else>
              <!-- H2O2 single connected molecule -->
              <line x1="115" y1="66" x2="155" y2="66" stroke="var(--chem-svg-axis)" stroke-width="4" />
              <circle cx="115" cy="66" r="16" fill="#e11d48" />
              <circle cx="155" cy="66" r="16" fill="#e11d48" />
              <circle cx="92" cy="52" r="10" fill="#e2e8f0" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
              <circle cx="178" cy="80" r="10" fill="#e2e8f0" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            </g>
          </svg>
        </div>
        <div class="md:col-span-7 text-xs sm:text-sm text-slate-700 dark:text-stone-300 space-y-1.5 min-w-0">
          <div class="font-semibold text-slate-900 dark:text-stone-100">
            {{
              showSubscriptDemo === '2h2o'
                ? '目前狀態：2 個獨立的水分子（共 4 H、2 O）'
                : '警告！變成 1 個過氧化氫分子（共 2 H、2 O）'
            }}
          </div>
          <p class="leading-relaxed text-slate-600 dark:text-stone-400">
            {{
              showSubscriptDemo === '2h2o'
                ? '前方係數 2 代表有兩組完整的 H₂O 分子，物質依然是水，性質完全不變。'
                : '把 O 的下標從 1 改成 2 後，兩個氧原子直接鍵結在一起，變成具有強氧化力與漂白性的雙氧水，原本的反應方程式就不再代表同一個化學變化了！'
            }}
          </p>
        </div>
      </div>
    </div>

    <!-- Preset selector -->
    <div class="space-y-2">
      <div class="text-xs font-semibold text-slate-600 dark:text-stone-400">選擇反應方程式：</div>
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="preset in EQUATION_PRESETS"
          :key="preset.id"
          size="xs"
          :color="selectedId === preset.id ? 'primary' : 'neutral'"
          :variant="selectedId === preset.id ? 'solid' : 'outline'"
          @click="selectPreset(preset.id)"
        >
          {{ preset.titleZh }}
        </UButton>
      </div>
    </div>

    <!-- Interactive Equation Builder + Atom Inventory -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <!-- Left: Coefficient Steppers -->
      <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-bold text-slate-700 dark:text-stone-300">調整各物質係數</span>
          <div class="flex items-center gap-2">
            <UBadge
              :color="evaluation.isBalanced ? (evaluation.isSmallestWholeNumbers ? 'success' : 'warning') : 'error'"
              variant="soft"
              size="sm"
            >
              {{
                evaluation.isBalanced
                  ? evaluation.isSmallestWholeNumbers
                    ? '已平衡（最小整數比）'
                    : '原子已平衡，但係數可再約分'
                  : '尚未平衡'
              }}
            </UBadge>
            <UButton size="xs" color="primary" variant="soft" @click="autoBalance">
              自動平衡示範
            </UButton>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2 sm:gap-3 p-3 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700">
          <template v-for="(sp, idx) in currentPreset.reactants" :key="`r-${sp.formula}`">
            <span v-if="idx > 0" class="text-base font-bold text-slate-400 dark:text-stone-500">+</span>
            <div class="flex items-center gap-1.5 rounded-lg border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/30 px-2 py-1.5">
              <div class="flex items-center gap-1">
                <UButton
                  icon="i-lucide-minus"
                  size="xs"
                  color="neutral"
                  variant="ghost"
                  :disabled="(reactantCoeffs[idx] ?? 1) <= 1"
                  @click="adjustCoeff('reactant', idx, -1)"
                />
                <span class="w-5 text-center font-mono text-sm font-bold text-teal-700 dark:text-teal-300">
                  {{ reactantCoeffs[idx] ?? 1 }}
                </span>
                <UButton
                  icon="i-lucide-plus"
                  size="xs"
                  color="neutral"
                  variant="ghost"
                  :disabled="(reactantCoeffs[idx] ?? 1) >= 8"
                  @click="adjustCoeff('reactant', idx, 1)"
                />
              </div>
              <span class="text-sm sm:text-base font-semibold text-slate-900 dark:text-stone-100">
                <span v-html="sp.displayHtml" />
                <span v-if="sp.state" class="text-xs text-slate-500 dark:text-stone-400">({{ sp.state }})</span>
              </span>
            </div>
          </template>

          <span class="text-lg font-bold text-slate-600 dark:text-stone-300 px-1">→</span>

          <template v-for="(sp, idx) in currentPreset.products" :key="`p-${sp.formula}`">
            <span v-if="idx > 0" class="text-base font-bold text-slate-400 dark:text-stone-500">+</span>
            <div class="flex items-center gap-1.5 rounded-lg border border-amber-200 dark:border-amber-800/70 bg-amber-50/50 dark:bg-amber-950/30 px-2 py-1.5">
              <div class="flex items-center gap-1">
                <UButton
                  icon="i-lucide-minus"
                  size="xs"
                  color="neutral"
                  variant="ghost"
                  :disabled="(productCoeffs[idx] ?? 1) <= 1"
                  @click="adjustCoeff('product', idx, -1)"
                />
                <span class="w-5 text-center font-mono text-sm font-bold text-amber-700 dark:text-amber-300">
                  {{ productCoeffs[idx] ?? 1 }}
                </span>
                <UButton
                  icon="i-lucide-plus"
                  size="xs"
                  color="neutral"
                  variant="ghost"
                  :disabled="(productCoeffs[idx] ?? 1) >= 8"
                  @click="adjustCoeff('product', idx, 1)"
                />
              </div>
              <span class="text-sm sm:text-base font-semibold text-slate-900 dark:text-stone-100">
                <span v-html="sp.displayHtml" />
                <span v-if="sp.state" class="text-xs text-slate-500 dark:text-stone-400">({{ sp.state }})</span>
              </span>
            </div>
          </template>
        </div>

        <UAlert
          color="neutral"
          variant="soft"
          icon="i-lucide-lightbulb"
          title="平衡策略提示"
          :description="currentPreset.hintZh"
        />

        <div class="text-xs text-slate-600 dark:text-stone-400 flex flex-wrap gap-x-4 gap-y-1">
          <span><strong>(g)</strong> 氣態 gas</span>
          <span><strong>(l)</strong> 液態 liquid</span>
          <span><strong>(s)</strong> 固態 solid</span>
          <span><strong>(aq)</strong> 水溶液 aqueous</span>
          <span><strong>Δ</strong> 箭頭上方代表加熱</span>
        </div>
      </div>

      <!-- Right: SVG Atom Inventory Bars -->
      <div class="lg:col-span-5 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4 space-y-2">
        <div class="text-xs font-bold text-slate-700 dark:text-stone-300">
          左右兩側原子清點（Atom Inventory）
        </div>
        <svg
          :viewBox="`0 0 340 ${Math.max(150, evaluation.inventory.length * 52 + 30)}`"
          class="w-full h-auto max-w-full select-none"
          role="img"
          aria-label="反應物與產物原子數量清點圖"
        >
          <text x="12" y="18" font-size="11" font-weight="600" fill="var(--chem-svg-teal-text)">
            左：反應物 (Reactants)
          </text>
          <text x="200" y="18" font-size="11" font-weight="600" fill="var(--chem-svg-amber-text)">
            右：產物 (Products)
          </text>

          <g v-for="(item, idx) in evaluation.inventory" :key="item.element">
            <text
              x="12"
              :y="46 + idx * 52"
              font-size="12"
              font-weight="700"
              fill="var(--chem-svg-text)"
            >
              {{ item.element }} ({{ item.nameZh }})
            </text>
            <text
              x="328"
              :y="46 + idx * 52"
              text-anchor="end"
              font-size="11"
              font-weight="700"
              :fill="item.balanced ? 'var(--chem-svg-emerald-text)' : 'var(--chem-svg-rose-text)'"
            >
              {{ item.balanced ? '✓ 相等' : '✗ 不等' }}
            </text>

            <!-- Left bar -->
            <rect
              x="12"
              :y="54 + idx * 52"
              width="140"
              height="14"
              rx="4"
              fill="var(--chem-svg-grid)"
            />
            <rect
              x="12"
              :y="54 + idx * 52"
              :width="Math.min(140, (item.left / maxAtomCount) * 140)"
              height="14"
              rx="4"
              fill="#0d9488"
            />
            <text
              x="158"
              :y="65 + idx * 52"
              font-size="11"
              font-weight="700"
              fill="var(--chem-svg-text)"
            >
              {{ item.left }}
            </text>

            <!-- Right bar -->
            <rect
              x="184"
              :y="54 + idx * 52"
              width="125"
              height="14"
              rx="4"
              fill="var(--chem-svg-grid)"
            />
            <rect
              x="184"
              :y="54 + idx * 52"
              :width="Math.min(125, (item.right / maxAtomCount) * 125)"
              height="14"
              rx="4"
              fill="#d97706"
            />
            <text
              x="315"
              :y="65 + idx * 52"
              font-size="11"
              font-weight="700"
              fill="var(--chem-svg-text)"
            >
              {{ item.right }}
            </text>
          </g>
        </svg>
      </div>
    </div>
  </section>
</template>
