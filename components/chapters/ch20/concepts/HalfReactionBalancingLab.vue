<script setup lang="ts">
import { HALF_REACTION_PRESETS } from '~/utils/ch20Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedPresetId = ref(HALF_REACTION_PRESETS[0]!.id)
const currentStepIndex = ref(0)
const interacted = ref(false)

const preset = computed(
  () => HALF_REACTION_PRESETS.find((p) => p.id === selectedPresetId.value) ?? HALF_REACTION_PRESETS[0]!
)

const activeStep = computed(() => preset.value.steps[currentStepIndex.value] ?? preset.value.steps[0]!)
const isLastStep = computed(() => currentStepIndex.value === preset.value.steps.length - 1)

function selectPreset(id: string) {
  selectedPresetId.value = id
  currentStepIndex.value = 0
  markInteracted()
}

function goStep(index: number) {
  currentStepIndex.value = Math.max(0, Math.min(preset.value.steps.length - 1, index))
  markInteracted()
}

function markInteracted() {
  if (!interacted.value) {
    interacted.value = true
    emit('complete')
  }
}

function resetDefaults() {
  selectedPresetId.value = HALF_REACTION_PRESETS[0]!.id
  currentStepIndex.value = 0
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <!-- Header -->
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="primary" variant="subtle" size="xs">20-2 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">Method of Half-Reactions</span>
        </div>
        <h2 class="mt-1 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
          半反應法平衡步驟精靈（酸性／鹼性）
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
    <div class="rounded-xl border-l-4 border-teal-500 bg-teal-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-teal-950/35 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
        背景故事 · 紫色過錳酸鉀滴定為什麼一定要「分兩半」配平？
      </div>
      將深紫色的過錳酸鉀（MnO₄⁻）滴入酸化的草酸鈉溶液中，紫色瞬間褪成淡粉紅色的 Mn²⁺ 並冒出 CO₂ 氣泡。在複雜的水溶液反應裡，水（H₂O）、氫離子（H⁺）或氫氧根（OH⁻）往往會默默參與反應，單靠觀察係數極易漏算電子與電荷。<strong>半反應法（Method of Half-Reactions）</strong>將氧化與還原拆開各自配平，確保「原子守恆」與「電子得失相等」同時達標！
    </div>

    <!-- Preset Buttons -->
    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="item in HALF_REACTION_PRESETS"
        :key="item.id"
        size="xs"
        :color="selectedPresetId === item.id ? 'primary' : 'neutral'"
        :variant="selectedPresetId === item.id ? 'solid' : 'outline'"
        @click="selectPreset(item.id)"
      >
        {{ item.titleZh }}
      </UButton>
    </div>

    <!-- Skeleton Equation Banner -->
    <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/40">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs font-semibold text-slate-500 dark:text-stone-400">未平衡骨架離子式（Skeleton Equation）</span>
        <UBadge :color="preset.medium === 'acidic' ? 'error' : 'primary'" variant="subtle" size="xs">
          {{ preset.medium === 'acidic' ? '酸性水溶液（使用 H⁺ 與 H₂O）' : '鹼性水溶液（中和 H⁺ 為 OH⁻）' }}
        </UBadge>
      </div>
      <div class="mt-2 font-mono text-sm font-bold text-slate-900 sm:text-base dark:text-stone-100">
        {{ preset.skeletonEquation }}
      </div>
    </div>

    <!-- Stepper Strip -->
    <div class="flex flex-wrap items-center gap-2">
      <UButton
        v-for="(s, idx) in preset.steps"
        :key="s.stepNumber"
        size="xs"
        :color="currentStepIndex === idx ? 'primary' : idx < currentStepIndex ? 'success' : 'neutral'"
        :variant="currentStepIndex === idx ? 'solid' : 'soft'"
        @click="goStep(idx)"
      >
        步驟 {{ s.stepNumber }}
      </UButton>
    </div>

    <!-- Step Details & Flowchart SVG -->
    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <div class="min-w-0 space-y-4 lg:col-span-8">
        <div class="rounded-xl border border-teal-200 bg-white p-4 dark:border-teal-900/60 dark:bg-stone-900 space-y-3">
          <div class="flex items-center justify-between gap-2">
            <h3 class="text-sm font-bold text-teal-800 sm:text-base dark:text-teal-300">
              步驟 {{ activeStep.stepNumber }}：{{ activeStep.titleZh }}
            </h3>
            <span class="text-xs font-mono text-slate-500 dark:text-stone-400">
              {{ currentStepIndex + 1 }} / {{ preset.steps.length }}
            </span>
          </div>

          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div class="rounded-lg border border-amber-200 bg-amber-50/50 p-3 dark:border-amber-900/50 dark:bg-amber-950/25">
              <div class="text-xs font-bold text-amber-800 dark:text-amber-300">氧化半反應（Oxidation）</div>
              <div class="mt-1.5 break-words font-mono text-xs font-semibold text-slate-900 sm:text-sm dark:text-stone-100">
                {{ activeStep.oxidationHalf }}
              </div>
            </div>
            <div class="rounded-lg border border-teal-200 bg-teal-50/50 p-3 dark:border-teal-900/50 dark:bg-teal-950/25">
              <div class="text-xs font-bold text-teal-800 dark:text-teal-300">還原半反應（Reduction）</div>
              <div class="mt-1.5 break-words font-mono text-xs font-semibold text-slate-900 sm:text-sm dark:text-stone-100">
                {{ activeStep.reductionHalf }}
              </div>
            </div>
          </div>

          <div
            v-if="activeStep.combined"
            class="rounded-xl border border-emerald-300 bg-emerald-50/70 p-3.5 dark:border-emerald-800 dark:bg-emerald-950/35"
          >
            <div class="text-xs font-bold text-emerald-800 dark:text-emerald-300">
              最終平衡總反應式（轉移 {{ preset.electronsBalanced }} e⁻）
            </div>
            <div class="mt-1.5 break-words font-mono text-sm font-extrabold text-slate-900 dark:text-stone-100">
              {{ activeStep.combined }}
            </div>
            <div class="mt-2 flex flex-wrap gap-3 text-xs text-emerald-900 dark:text-emerald-200">
              <span>✓ {{ preset.atomSummary }}</span>
              <span>✓ {{ preset.chargeSummary }}</span>
            </div>
          </div>

          <p class="text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-stone-300">
            {{ activeStep.noteZh }}
          </p>

          <div class="flex items-center justify-between pt-1">
            <UButton
              size="xs"
              variant="outline"
              color="neutral"
              icon="i-lucide-chevron-left"
              :disabled="currentStepIndex === 0"
              @click="goStep(currentStepIndex - 1)"
            >
              上一步
            </UButton>
            <UButton
              size="xs"
              color="primary"
              :variant="isLastStep ? 'soft' : 'solid'"
              trailing-icon="i-lucide-chevron-right"
              :disabled="isLastStep"
              @click="goStep(currentStepIndex + 1)"
            >
              {{ isLastStep ? '已完成全部步驟' : '下一步' }}
            </UButton>
          </div>
        </div>
      </div>

      <!-- Right: Golden Balancing Order SVG -->
      <div class="min-w-0 rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 lg:col-span-4 dark:border-stone-800 dark:bg-stone-800/40">
        <div class="mb-2 text-xs font-bold text-slate-700 dark:text-stone-200">
          半反應平衡黃金順序
        </div>
        <svg viewBox="0 0 240 230" class="mx-auto h-auto w-full max-w-[240px] select-none md:max-w-none">
          <g v-for="(label, idx) in ['1. 其他原子（非 H、O）', '2. 補 H₂O 平衡 O', '3. 補 H⁺ 平衡 H', '4. 鹼性則兩側加 OH⁻', '5. 補 e⁻ 平衡淨電荷']" :key="label">
            <rect
              x="16"
              :y="12 + idx * 43"
              width="208"
              height="30"
              rx="8"
              :fill="idx === currentStepIndex ? 'var(--chem-svg-area-teal)' : 'var(--chem-svg-surface)'"
              :stroke="idx === currentStepIndex ? '#0d9488' : 'var(--chem-svg-grid-slate)'"
              stroke-width="1.5"
            />
            <text
              x="120"
              :y="31 + idx * 43"
              text-anchor="middle"
              font-size="11"
              font-weight="600"
              :fill="idx === currentStepIndex ? 'var(--chem-svg-teal-text)' : 'var(--chem-svg-text)'"
            >
              {{ label }}
            </text>
            <line
              v-if="idx < 4"
              x1="120"
              :y1="42 + idx * 43"
              x2="120"
              :y2="55 + idx * 43"
              stroke="var(--chem-svg-axis)"
              stroke-width="1.5"
            />
          </g>
        </svg>
      </div>
    </div>
  </section>
</template>
