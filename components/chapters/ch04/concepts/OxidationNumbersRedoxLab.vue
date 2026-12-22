<script setup lang="ts">
import {
  OXIDATION_NUMBER_CASES,
  solveOxidationNumber,
  type OxidationNumberCase
} from '~/utils/ch04Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeRedoxExample = ref<'ca-o2' | 'mg-hcl'>('mg-hcl')
const selectedCaseId = ref<string>('so4-2')
const showSteps = ref(true)

const currentCase = computed<OxidationNumberCase>(
  () => OXIDATION_NUMBER_CASES.find((c) => c.id === selectedCaseId.value) ?? OXIDATION_NUMBER_CASES[4]!
)

const solvedValue = computed(() =>
  solveOxidationNumber(
    currentCase.value.totalCharge,
    currentCase.value.knownContributions,
    currentCase.value.targetCount
  )
)

function formatOx(n: number): string {
  if (n > 0) return `+${n}`
  if (n < 0) return `−${Math.abs(n)}`
  return '0'
}

const algebraEquationText = computed(() => {
  const c = currentCase.value
  const parts: string[] = []
  parts.push(c.targetCount === 1 ? 'x' : `${c.targetCount}x`)
  for (const k of c.knownContributions) {
    parts.push(`${k.count}(${formatOx(k.oxNum)})`)
  }
  return `${parts.join(' + ')} = ${formatOx(c.totalCharge)}`
})

function selectRedox(id: 'ca-o2' | 'mg-hcl') {
  activeRedoxExample.value = id
  emit('complete')
}

function selectCase(id: string) {
  selectedCaseId.value = id
  showSteps.value = true
  emit('complete')
}

function resetDefaults() {
  activeRedoxExample.value = 'mg-hcl'
  selectedCaseId.value = 'so4-2'
  showSteps.value = true
}
</script>

<template>
  <section
    id="sec-oxidation-numbers"
    class="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm p-4 sm:p-6 space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 電子轉移與氧化態記帳
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          氧化還原反應與氧化數記帳系統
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

    <!-- Background Story -->
    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 自由女神的綠鏽、鐵橋腐蝕與電池背後的共通秘密
      </div>
      暴露在空氣中的銅雕像會披上一層綠繡（含 Cu²⁺）、鐵製橋梁會生成紅褐色鐵鏽（含 Fe³⁺）甚至危及結構安全、銀器會變黑（含 Ag⁺），唯獨黃金與白金歷久彌新。這些金屬腐蝕過程都有一個共通點：金屬原子<strong>失去電子（氧化，Oxidation）</strong>，而環境中的氧或酸則<strong>獲得電子（還原，Reduction）</strong>。氧化與還原永遠成對發生，合稱<strong>氧化還原反應（Redox Reactions）</strong>！為了追蹤看不見的電子流向，化學家發明了一套「電子記帳本」——<strong>氧化數（Oxidation Number）</strong>。
    </div>

    <!-- Part A: Electron Transfer Visual -->
    <div class="space-y-3">
      <div class="flex flex-wrap gap-2">
        <UButton
          size="sm"
          :color="activeRedoxExample === 'mg-hcl' ? 'primary' : 'neutral'"
          :variant="activeRedoxExample === 'mg-hcl' ? 'solid' : 'soft'"
          @click="selectRedox('mg-hcl')"
        >
          鎂帶投入鹽酸：Mg + 2 HCl → MgCl₂ + H₂
        </UButton>
        <UButton
          size="sm"
          :color="activeRedoxExample === 'ca-o2' ? 'primary' : 'neutral'"
          :variant="activeRedoxExample === 'ca-o2' ? 'solid' : 'soft'"
          @click="selectRedox('ca-o2')"
        >
          鈣金屬氧化：2 Ca + O₂ → 2 CaO
        </UButton>
      </div>

      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
        <svg
          viewBox="0 0 460 178"
          class="w-full h-auto max-w-full select-none"
          role="img"
          aria-label="氧化還原電子轉移與氧化數變化示意圖"
        >
          <g v-if="activeRedoxExample === 'mg-hcl'">
            <!-- Reactants -->
            <rect x="16" y="42" width="76" height="44" rx="10" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="1.6" />
            <text x="54" y="69" text-anchor="middle" font-size="13" font-weight="700" fill="var(--chem-svg-teal-text)">Mg(s)</text>
            <text x="54" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-teal-text)">0</text>

            <text x="108" y="69" text-anchor="middle" font-size="15" font-weight="700" fill="var(--chem-svg-muted)">+</text>

            <rect x="124" y="42" width="102" height="44" rx="10" fill="var(--chem-svg-area-rose)" stroke="#e11d48" stroke-width="1.6" />
            <text x="175" y="69" text-anchor="middle" font-size="13" font-weight="700" fill="var(--chem-svg-rose-text)">2 HCl(aq)</text>
            <text x="158" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-rose-text)">+1</text>
            <text x="196" y="106" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">−1</text>

            <text x="244" y="69" text-anchor="middle" font-size="18" font-weight="700" fill="var(--chem-svg-axis)">→</text>

            <!-- Products -->
            <rect x="262" y="42" width="100" height="44" rx="10" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="1.6" />
            <text x="312" y="69" text-anchor="middle" font-size="13" font-weight="700" fill="var(--chem-svg-teal-text)">MgCl₂(aq)</text>
            <text x="294" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-teal-text)">+2</text>
            <text x="334" y="106" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">−1</text>

            <text x="374" y="69" text-anchor="middle" font-size="15" font-weight="700" fill="var(--chem-svg-muted)">+</text>

            <rect x="386" y="42" width="60" height="44" rx="10" fill="var(--chem-svg-area-rose)" stroke="#e11d48" stroke-width="1.6" />
            <text x="416" y="69" text-anchor="middle" font-size="13" font-weight="700" fill="var(--chem-svg-rose-text)">H₂(g)</text>
            <text x="416" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-rose-text)">0</text>

            <!-- Oxidation arc (top) -->
            <path d="M 54 38 Q 174 4 294 38" fill="none" stroke="#0d9488" stroke-width="2" stroke-dasharray="4 3" />
            <text x="174" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">
              氧化 (Oxidation)：Mg 0 → +2（失去 2e⁻）
            </text>

            <!-- Reduction arc (bottom) -->
            <path d="M 158 114 Q 286 154 416 114" fill="none" stroke="#e11d48" stroke-width="2" stroke-dasharray="4 3" />
            <text x="286" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-rose-text)">
              還原 (Reduction)：H⁺ +1 → 0（獲得 e⁻）；Cl⁻ 保持 −1（旁觀離子）
            </text>
          </g>

          <g v-else>
            <rect x="28" y="42" width="90" height="44" rx="10" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="1.6" />
            <text x="73" y="69" text-anchor="middle" font-size="13" font-weight="700" fill="var(--chem-svg-teal-text)">2 Ca(s)</text>
            <text x="73" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-teal-text)">0</text>

            <text x="138" y="69" text-anchor="middle" font-size="15" font-weight="700" fill="var(--chem-svg-muted)">+</text>

            <rect x="158" y="42" width="84" height="44" rx="10" fill="var(--chem-svg-area-rose)" stroke="#e11d48" stroke-width="1.6" />
            <text x="200" y="69" text-anchor="middle" font-size="13" font-weight="700" fill="var(--chem-svg-rose-text)">O₂(g)</text>
            <text x="200" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-rose-text)">0</text>

            <text x="268" y="69" text-anchor="middle" font-size="18" font-weight="700" fill="var(--chem-svg-axis)">→</text>

            <rect x="296" y="42" width="132" height="44" rx="10" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="1.6" />
            <text x="362" y="69" text-anchor="middle" font-size="13" font-weight="700" fill="var(--chem-svg-amber-text)">2 CaO(s)</text>
            <text x="340" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-teal-text)">Ca: +2</text>
            <text x="394" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-rose-text)">O: −2</text>

            <path d="M 73 38 Q 206 4 340 38" fill="none" stroke="#0d9488" stroke-width="2" stroke-dasharray="4 3" />
            <text x="206" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">
              每個 Ca 原子失去 2e⁻（0 → +2，被氧化）
            </text>

            <path d="M 200 114 Q 297 154 394 114" fill="none" stroke="#e11d48" stroke-width="2" stroke-dasharray="4 3" />
            <text x="297" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-rose-text)">
              每個 O 原子獲得 2e⁻（0 → −2，被還原）
            </text>
          </g>
        </svg>
      </div>
    </div>

    <!-- Part B: Interactive Oxidation Number Rule Solver -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <div class="lg:col-span-5 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-2.5">
        <div class="text-xs font-bold text-teal-700 dark:text-teal-400">氧化數 4 大記帳規則</div>
        <ol class="list-decimal list-inside space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-stone-300">
          <li><strong>元素態恆為 0</strong>（如 H₂、S₈、P₄、Fe）。</li>
          <li><strong>單原子離子等於電荷</strong>：第 1 族 +1、第 2 族 +2、Al 為 +3（氧化數符號寫在數字前，如 +2）。</li>
          <li>
            <strong>非金屬常見值與例外</strong>：
            <ul class="list-disc list-inside pl-3 mt-1 space-y-0.5 text-slate-600 dark:text-stone-400">
              <li>氟（F）永遠為 <strong>−1</strong>。</li>
              <li>氧（O）通常為 <strong>−2</strong>（過氧化物如 H₂O₂ 例外為 <strong>−1</strong>）。</li>
              <li>氫（H）配非金屬為 <strong>+1</strong>；配金屬氫化物（如 NaH）為 <strong>−1</strong>。</li>
            </ul>
          </li>
          <li><strong>總和規則</strong>：中性分子總和為 0；多原子離子總和等於離子淨電荷。</li>
        </ol>
      </div>

      <div class="lg:col-span-7 min-w-0 space-y-3">
        <div class="text-xs font-semibold text-slate-600 dark:text-stone-400">
          點選化合物／離子，逐步演算目標元素的氧化數：
        </div>
        <div class="flex flex-wrap gap-1.5">
          <UButton
            v-for="c in OXIDATION_NUMBER_CASES"
            :key="c.id"
            size="xs"
            :color="selectedCaseId === c.id ? 'primary' : 'neutral'"
            :variant="selectedCaseId === c.id ? 'solid' : 'outline'"
            @click="selectCase(c.id)"
          >
            {{ c.formula }}（求 {{ c.targetElement }}）
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="font-mono text-lg font-bold text-slate-900 dark:text-stone-100">{{ currentCase.formula }}</span>
              <span class="text-xs text-slate-500 dark:text-stone-400 ml-2">{{ currentCase.nameZh }}</span>
            </div>
            <UBadge color="primary" variant="solid" size="md">
              {{ currentCase.targetElement }} 的氧化數 = {{ formatOx(solvedValue) }}
            </UBadge>
          </div>

          <div v-if="showSteps" class="space-y-2 text-xs text-slate-700 dark:text-stone-300">
            <div v-if="currentCase.knownContributions.length > 0" class="space-y-1">
              <div
                v-for="item in currentCase.knownContributions"
                :key="item.element"
                class="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 px-3 py-2"
              >
                <span class="font-semibold">{{ item.element }} × {{ item.count }}（每個 {{ formatOx(item.oxNum) }}）</span>
                <span class="text-slate-500 dark:text-stone-400">{{ item.ruleZh }}</span>
              </div>
            </div>
            <div class="rounded-lg bg-teal-50/70 dark:bg-teal-950/35 border border-teal-200 dark:border-teal-800 px-3 py-2.5 font-mono text-xs sm:text-sm font-bold text-teal-800 dark:text-teal-300">
              設 {{ currentCase.targetElement }} = x ： {{ algebraEquationText }} ⇒ x = {{ formatOx(solvedValue) }}
            </div>
            <p class="leading-relaxed text-slate-600 dark:text-stone-400">
              {{ currentCase.highlightNoteZh }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
