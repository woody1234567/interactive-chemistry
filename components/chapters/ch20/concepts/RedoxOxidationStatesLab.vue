<script setup lang="ts">
import {
  REDOX_REACTION_EXAMPLES,
  classifyOxidationChange,
  formatOxidationNumber
} from '~/utils/ch20Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedId = ref(REDOX_REACTION_EXAMPLES[0]!.id)
const initialState = ref(0)
const finalState = ref(2)
const interacted = ref(false)

const currentReaction = computed(
  () => REDOX_REACTION_EXAMPLES.find((r) => r.id === selectedId.value) ?? REDOX_REACTION_EXAMPLES[0]!
)

const customClassification = computed(() =>
  classifyOxidationChange(initialState.value, finalState.value)
)

function selectReaction(id: string) {
  selectedId.value = id
  const found = REDOX_REACTION_EXAMPLES.find((r) => r.id === id)
  if (found) {
    initialState.value = found.oxidationChange.from
    finalState.value = found.oxidationChange.to
  }
  markInteracted()
}

function markInteracted() {
  if (!interacted.value) {
    interacted.value = true
    emit('complete')
  }
}

function resetDefaults() {
  selectedId.value = REDOX_REACTION_EXAMPLES[0]!.id
  initialState.value = 0
  finalState.value = 2
}

const numberLineTicks = [-4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7]

function oxToSvgX(ox: number): number {
  return 34 + ((ox + 4) / 11) * 332
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <!-- Header -->
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="primary" variant="subtle" size="xs">20-1 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">Oxidation States &amp; Electron Transfer</span>
        </div>
        <h2 class="mt-1 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
          氧化數追蹤與氧化還原辨識器
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        class="self-start sm:self-auto"
        @click="resetDefaults"
      >
        重設預設值
      </UButton>
    </div>

    <!-- Self-contained Background Story -->
    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-amber-950/30 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 為什麼電能需要靠化學反應來「打包」？
      </div>
      電線裡的電流一產生就必須立刻消耗，沒辦法直接裝進瓶子裡帶出門。從鋅片投入鹽酸劇烈冒出氫氣、切開的蘋果變褐，到手機電池供電，這些現象的核心都是<strong>氧化還原反應（Redox Reaction）</strong>——電子從某個原子轉移到另一個原子。只要學會用<strong>氧化數（Oxidation Number）</strong>記帳，就能一眼看出誰失去電子（氧化，擔任<strong>還原劑</strong>）、誰得到電子（還原，擔任<strong>氧化劑</strong>）。
    </div>

    <!-- Reaction Selector -->
    <div class="space-y-2">
      <p class="text-xs font-semibold text-slate-600 dark:text-stone-400">
        選擇反應案例觀察電子流向：
      </p>
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="rxn in REDOX_REACTION_EXAMPLES"
          :key="rxn.id"
          size="xs"
          :color="selectedId === rxn.id ? 'primary' : 'neutral'"
          :variant="selectedId === rxn.id ? 'solid' : 'outline'"
          @click="selectReaction(rxn.id)"
        >
          {{ rxn.titleZh }}
        </UButton>
      </div>
    </div>

    <!-- Main Split Panel -->
    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <!-- Left: Reaction Card & SVG Oxidation Diagram -->
      <div class="min-w-0 space-y-4 lg:col-span-7">
        <div class="rounded-xl border border-stone-200 bg-stone-50/60 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-3">
          <p class="text-xs text-slate-600 dark:text-stone-400">{{ currentReaction.contextZh }}</p>
          <div class="rounded-lg bg-white px-3 py-2.5 text-center font-mono text-sm font-bold text-slate-900 shadow-xs sm:text-base dark:bg-stone-900 dark:text-stone-100">
            {{ currentReaction.equation }}
          </div>

          <!-- Interactive SVG Electron Transfer Diagram -->
          <div class="rounded-xl border border-stone-200 bg-white p-3 dark:border-stone-700 dark:bg-stone-900">
            <svg
              viewBox="0 0 400 175"
              class="h-auto w-full max-w-full select-none"
              role="img"
              aria-label="氧化數變化與電子轉移示意圖"
            >
              <!-- Oxidation arc (top) -->
              <path
                d="M 88 70 Q 200 16 312 70"
                fill="none"
                stroke="#d97706"
                stroke-width="2.5"
                stroke-dasharray="5 3"
              />
              <polygon points="312,70 302,62 305,73" fill="#d97706" />
              <rect x="134" y="14" width="132" height="24" rx="12" fill="var(--chem-svg-area-amber)" />
              <text
                x="200"
                y="30"
                text-anchor="middle"
                font-size="11"
                font-weight="700"
                fill="var(--chem-svg-amber-text)"
              >
                氧化：失 {{ currentReaction.electronsTransferred }} e⁻
              </text>

              <!-- Reduction arc (bottom) -->
              <path
                d="M 148 112 Q 240 162 332 112"
                fill="none"
                stroke="#0d9488"
                stroke-width="2.5"
              />
              <polygon points="332,112 321,111 326,121" fill="#0d9488" />
              <rect x="174" y="140" width="132" height="24" rx="12" fill="var(--chem-svg-area-teal)" />
              <text
                x="240"
                y="156"
                text-anchor="middle"
                font-size="11"
                font-weight="700"
                fill="var(--chem-svg-teal-text)"
              >
                還原：得 {{ currentReaction.electronsTransferred }} e⁻
              </text>

              <!-- 4 Species Nodes -->
              <g>
                <rect x="36" y="72" width="102" height="36" rx="8" fill="var(--chem-svg-surface-alt)" stroke="#d97706" stroke-width="1.5" />
                <text x="87" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">
                  {{ currentReaction.oxidizedElement }} ({{ formatOxidationNumber(currentReaction.oxidationChange.from) }})
                </text>
                <text x="87" y="102" text-anchor="middle" font-size="10" fill="var(--chem-svg-amber-text)">
                  還原劑
                </text>
              </g>

              <g>
                <rect x="148" y="72" width="102" height="36" rx="8" fill="var(--chem-svg-surface-alt)" stroke="#0d9488" stroke-width="1.5" />
                <text x="199" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">
                  {{ currentReaction.reducedElement }} ({{ formatOxidationNumber(currentReaction.reductionChange.from) }})
                </text>
                <text x="199" y="102" text-anchor="middle" font-size="10" fill="var(--chem-svg-teal-text)">
                  氧化劑
                </text>
              </g>

              <text x="262" y="94" text-anchor="middle" font-size="14" font-weight="700" fill="var(--chem-svg-muted)">→</text>

              <g>
                <rect x="274" y="72" width="112" height="36" rx="8" fill="var(--chem-svg-surface-alt)" stroke="var(--chem-svg-axis)" stroke-width="1.2" />
                <text x="330" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">
                  {{ currentReaction.oxidizedElement }}({{ formatOxidationNumber(currentReaction.oxidationChange.to) }}) · {{ currentReaction.reducedElement }}({{ formatOxidationNumber(currentReaction.reductionChange.to) }})
                </text>
                <text x="330" y="102" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">
                  反應產物
                </text>
              </g>
            </svg>
          </div>
        </div>

        <!-- Role KPI Summary -->
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div class="rounded-xl border border-amber-200 bg-amber-50/50 p-3 dark:border-amber-900/60 dark:bg-amber-950/25">
            <div class="text-xs font-bold text-amber-800 dark:text-amber-300">還原劑（Reducing Agent）</div>
            <div class="mt-1 font-mono text-base font-extrabold text-slate-900 dark:text-stone-100">
              {{ currentReaction.reducingAgent }}
            </div>
            <p class="mt-1 text-xs text-slate-600 dark:text-stone-400">
              {{ currentReaction.oxidizedElement }}：{{ formatOxidationNumber(currentReaction.oxidationChange.from) }} → {{ formatOxidationNumber(currentReaction.oxidationChange.to) }}（自身被氧化）
            </p>
          </div>
          <div class="rounded-xl border border-teal-200 bg-teal-50/50 p-3 dark:border-teal-900/60 dark:bg-teal-950/25">
            <div class="text-xs font-bold text-teal-800 dark:text-teal-300">氧化劑（Oxidizing Agent）</div>
            <div class="mt-1 font-mono text-base font-extrabold text-slate-900 dark:text-stone-100">
              {{ currentReaction.oxidizingAgent }}
            </div>
            <p class="mt-1 text-xs text-slate-600 dark:text-stone-400">
              {{ currentReaction.reducedElement }}：{{ formatOxidationNumber(currentReaction.reductionChange.from) }} → {{ formatOxidationNumber(currentReaction.reductionChange.to) }}（自身被還原）
            </p>
          </div>
        </div>

        <UAlert
          color="primary"
          variant="soft"
          icon="i-lucide-lightbulb"
          title="口訣提示：LEO the lion says GER"
          :description="currentReaction.explanationZh"
        />
      </div>

      <!-- Right: Interactive Oxidation Number Line Sandbox -->
      <div class="min-w-0 space-y-4 rounded-xl border border-stone-200 bg-stone-50/40 p-4 lg:col-span-5 dark:border-stone-800 dark:bg-stone-800/30">
        <div>
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
            氧化數升降沙盒（自訂測試）
          </h3>
          <p class="mt-0.5 text-xs text-slate-500 dark:text-stone-400">
            拖曳滑桿觀察氧化數變化方向與電子得失的對應關係。
          </p>
        </div>

        <div class="space-y-3">
          <div>
            <div class="mb-1 flex items-center justify-between text-xs font-medium">
              <span class="text-slate-700 dark:text-stone-300">反應前氧化數</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ formatOxidationNumber(initialState) }}</span>
            </div>
            <input
              v-model.number="initialState"
              type="range"
              min="-4"
              max="7"
              step="1"
              class="chem-slider"
              @input="markInteracted"
            >
          </div>

          <div>
            <div class="mb-1 flex items-center justify-between text-xs font-medium">
              <span class="text-slate-700 dark:text-stone-300">反應後氧化數</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-300">{{ formatOxidationNumber(finalState) }}</span>
            </div>
            <input
              v-model.number="finalState"
              type="range"
              min="-4"
              max="7"
              step="1"
              class="chem-slider-amber"
              @input="markInteracted"
            >
          </div>
        </div>

        <!-- Number Line SVG -->
        <div class="rounded-xl border border-stone-200 bg-white p-3 dark:border-stone-700 dark:bg-stone-900">
          <svg viewBox="0 0 400 100" class="h-auto w-full max-w-full select-none">
            <line x1="24" y1="62" x2="376" y2="62" stroke="var(--chem-svg-axis)" stroke-width="2" />
            <g v-for="tick in numberLineTicks" :key="tick">
              <line
                :x1="oxToSvgX(tick)"
                y1="56"
                :x2="oxToSvgX(tick)"
                y2="68"
                stroke="var(--chem-svg-axis)"
                stroke-width="1.5"
              />
              <text
                :x="oxToSvgX(tick)"
                y="84"
                text-anchor="middle"
                font-size="10"
                fill="var(--chem-svg-muted)"
              >
                {{ tick > 0 ? `+${tick}` : tick }}
              </text>
            </g>

            <!-- Arrow from initial to final -->
            <line
              v-if="initialState !== finalState"
              :x1="oxToSvgX(initialState)"
              y1="32"
              :x2="oxToSvgX(finalState)"
              y2="32"
              :stroke="finalState > initialState ? '#d97706' : '#0d9488'"
              stroke-width="3"
            />
            <circle
              :cx="oxToSvgX(initialState)"
              cy="62"
              r="6"
              fill="#0d9488"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="2"
            />
            <circle
              :cx="oxToSvgX(finalState)"
              cy="62"
              r="6"
              fill="#d97706"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="2"
            />
            <text
              x="200"
              y="20"
              text-anchor="middle"
              font-size="11"
              font-weight="700"
              :fill="finalState > initialState ? 'var(--chem-svg-amber-text)' : finalState < initialState ? 'var(--chem-svg-teal-text)' : 'var(--chem-svg-muted)'"
            >
              {{ customClassification.labelZh }}
            </text>
          </svg>
        </div>

        <div class="rounded-lg border border-stone-200 bg-white p-3 text-xs leading-relaxed text-slate-600 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300">
          <div class="font-bold text-slate-800 dark:text-stone-100">常見氧化數速查規則：</div>
          <ul class="mt-1 list-disc space-y-1 pl-4">
            <li>元素單質（如 Zn、O₂、Cl₂）氧化數皆為 <strong>0</strong>。</li>
            <li>氧在一般化合物為 <strong>−2</strong>，但在過氧化物（如 H₂O₂）為 <strong>−1</strong>。</li>
            <li>氫與非金屬鍵結為 <strong>+1</strong>，與金屬形成氫化物時為 <strong>−1</strong>。</li>
            <li>中性分子各原子氧化數總和為 0；多原子離子總和等於離子電荷。</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
