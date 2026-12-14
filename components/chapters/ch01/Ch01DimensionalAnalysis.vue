<script setup lang="ts">
import {
  DIMENSIONAL_CHALLENGES,
  computeUnitConversionChain,
  roundToSigFigs
} from '~/utils/ch01Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedChallengeId = ref(DIMENSIONAL_CHALLENGES[0]!.id)
const revealedSteps = ref(1)
const showBallpark = ref(false)

const activeChallenge = computed(
  () => DIMENSIONAL_CHALLENGES.find((c) => c.id === selectedChallengeId.value) ?? DIMENSIONAL_CHALLENGES[0]!
)

const activeSteps = computed(() => activeChallenge.value.steps.slice(0, revealedSteps.value))

const currentCalculated = computed(() =>
  computeUnitConversionChain(activeChallenge.value.initialValue, activeSteps.value)
)

const finalFormatted = computed(() =>
  roundToSigFigs(currentCalculated.value, activeChallenge.value.sigFigs)
)

function selectChallenge(id: string) {
  selectedChallengeId.value = id
  revealedSteps.value = 1
  showBallpark.value = false
  emit('complete')
}

function addNextStep() {
  if (revealedSteps.value < activeChallenge.value.steps.length) {
    revealedSteps.value++
  }
  emit('complete')
}

function resetAll() {
  selectedChallengeId.value = DIMENSIONAL_CHALLENGES[0]!.id
  revealedSteps.value = 1
  showBallpark.value = false
}
</script>

<template>
  <section
    id="sec-dimensional"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div class="space-y-1">
        <UBadge variant="subtle" color="primary" size="sm">
          解題核心 · 因次分析與單位消去
        </UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          因次分析與單位換算建構器
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        class="self-start sm:self-auto"
        @click="resetAll"
      >
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 讓單位自己帶你找到正確公式
      </div>
      在計算複雜的速率轉換或體積密度問題時，最容易犯的錯就是「該乘還是該除？」<strong>因次分析（Dimensional Analysis）</strong>的秘訣在於把單位當作代數來相乘與約分：只要把「欲消去的單位」放在分母、「目標單位」放在分子，一旦最後約分剩下的單位正確，計算過程就幾乎不會出錯！
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="ch in DIMENSIONAL_CHALLENGES"
        :key="ch.id"
        size="xs"
        :color="selectedChallengeId === ch.id ? 'primary' : 'neutral'"
        :variant="selectedChallengeId === ch.id ? 'solid' : 'outline'"
        @click="selectChallenge(ch.id)"
      >
        {{ ch.titleZh }}
      </UButton>
    </div>

    <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-4">
      <p class="text-xs sm:text-sm font-semibold text-slate-800 dark:text-stone-200">
        {{ activeChallenge.promptZh }}
      </p>

      <!-- Conversion Factor Rail -->
      <div class="flex flex-wrap items-center gap-2 sm:gap-3 rounded-xl bg-stone-50 dark:bg-stone-800/60 p-3 sm:p-4">
        <div class="rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 px-3 py-2 text-center font-mono text-xs sm:text-sm font-bold">
          {{ activeChallenge.initialValue }}
          <span
            class="ml-1"
            :class="revealedSteps > 0 ? 'line-through text-rose-500' : 'text-teal-700 dark:text-teal-300'"
          >
            {{ activeChallenge.initialUnit }}
          </span>
        </div>

        <template v-for="(step, idx) in activeSteps" :key="step.id">
          <span class="font-bold text-slate-400">×</span>
          <div class="rounded-lg border border-teal-300 dark:border-teal-800 bg-white dark:bg-stone-900 px-3 py-1.5 text-center font-mono text-xs">
            <div class="border-b border-stone-300 dark:border-stone-700 pb-0.5 font-semibold text-teal-700 dark:text-teal-300">
              {{ step.numeratorLabel }}
            </div>
            <div
              class="pt-0.5"
              :class="idx < activeSteps.length ? 'line-through text-rose-500' : 'text-slate-600 dark:text-stone-400'"
            >
              {{ step.denominatorLabel }}
            </div>
          </div>
        </template>

        <span class="font-bold text-slate-400">=</span>
        <div class="rounded-lg border border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/40 px-3 py-2 font-mono text-xs sm:text-sm font-bold text-emerald-800 dark:text-emerald-200">
          {{
            revealedSteps === activeChallenge.steps.length
              ? `${finalFormatted.formatted} ${activeChallenge.targetUnit}`
              : `${currentCalculated.toPrecision(4)} ${activeSteps[activeSteps.length - 1]?.producesUnit ?? activeChallenge.initialUnit}`
          }}
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-2">
          <UButton
            size="xs"
            color="primary"
            :disabled="revealedSteps >= activeChallenge.steps.length"
            @click="addNextStep"
          >
            {{
              revealedSteps >= activeChallenge.steps.length
                ? '已完成所有換算步驟'
                : `加入下一個換算因子 (${revealedSteps}/${activeChallenge.steps.length})`
            }}
          </UButton>
          <UButton
            size="xs"
            variant="soft"
            color="secondary"
            @click="showBallpark = !showBallpark; emit('complete')"
          >
            {{ showBallpark ? '隱藏概算檢查' : '顯示概算合理性檢查' }}
          </UButton>
        </div>

        <span class="text-xs text-slate-500 dark:text-stone-400">
          科學記號（{{ activeChallenge.sigFigs }} 位有效數字）：<strong class="font-mono text-slate-800 dark:text-stone-200">{{ finalFormatted.scientific }}</strong>
        </span>
      </div>

      <UAlert
        v-if="showBallpark"
        color="secondary"
        variant="soft"
        icon="i-lucide-lightbulb"
        title="概算（Ballpark Estimate）合理性驗證"
        :description="activeChallenge.ballparkZh"
      />
    </div>
  </section>
</template>
