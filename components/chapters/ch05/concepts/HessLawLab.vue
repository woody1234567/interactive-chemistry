<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { HESS_PUZZLES, evaluateHessSteps } from '~/utils/ch05Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedPuzzleId = ref(HESS_PUZZLES[0]!.id)

const currentPuzzle = computed(
  () => HESS_PUZZLES.find((p) => p.id === selectedPuzzleId.value) ?? HESS_PUZZLES[0]!
)

interface StepState {
  multiplier: number
  reversed: boolean
}

const stepStates = reactive<Record<string, StepState>>({})

function initPuzzleState(puzzleId: string) {
  const puzzle = HESS_PUZZLES.find((p) => p.id === puzzleId) ?? HESS_PUZZLES[0]!
  for (const s of puzzle.steps) {
    stepStates[s.id] = { multiplier: 1, reversed: false }
  }
}

initPuzzleState(selectedPuzzleId.value)

function selectPuzzle(id: string) {
  selectedPuzzleId.value = id
  initPuzzleState(id)
  emit('complete')
}

function toggleReverse(stepId: string) {
  if (!stepStates[stepId]) stepStates[stepId] = { multiplier: 1, reversed: false }
  stepStates[stepId]!.reversed = !stepStates[stepId]!.reversed
  emit('complete')
}

function setMultiplier(stepId: string, mult: number) {
  if (!stepStates[stepId]) stepStates[stepId] = { multiplier: 1, reversed: false }
  stepStates[stepId]!.multiplier = mult
  emit('complete')
}

function applySolution() {
  for (const s of currentPuzzle.value.steps) {
    stepStates[s.id] = { multiplier: s.targetMultiplier, reversed: s.targetReversed }
  }
  emit('complete')
}

function resetDefaults() {
  initPuzzleState(selectedPuzzleId.value)
  emit('complete')
}

const evaluated = computed(() =>
  evaluateHessSteps(
    currentPuzzle.value.steps.map((s) => {
      const st = stepStates[s.id] ?? { multiplier: 1, reversed: false }
      return {
        deltaHkJ: s.baseDeltaHkJ,
        multiplier: st.multiplier,
        reversed: st.reversed
      }
    })
  )
)

const isSolved = computed(() => {
  return currentPuzzle.value.steps.every((s) => {
    const st = stepStates[s.id]
    return st && st.multiplier === s.targetMultiplier && st.reversed === s.targetReversed
  })
})

// Compute cumulative energy levels for SVG path
const pathPoints = computed(() => {
  const values = [0]
  let acc = 0
  for (const v of evaluated.value.stepValues) {
    acc += v
    values.push(acc)
  }
  const minV = Math.min(...values, -100)
  const maxV = Math.max(...values, 100)
  const span = Math.max(maxV - minV, 200)
  return values.map((v, i) => {
    const x = 58 + (i / (values.length - 1)) * 270
    const y = 185 - ((v - minV) / span) * 145
    return { x, y, v }
  })
})
</script>

<template>
  <section
    id="sec-hess-law"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <span class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          路徑無關性 · 黑斯定律拼圖
        </span>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          黑斯定律與反應路徑組合（Hess's Law）
        </h2>
      </div>
      <div class="flex flex-wrap gap-2">
        <UButton
          icon="i-lucide-wand-sparkles"
          variant="soft"
          color="primary"
          size="xs"
          @click="applySolution"
        >
          一鍵套用正解
        </UButton>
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
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
        背景故事 · 魚梯與「量不出來」的碳燃燒反應
      </div>
      河川築起水壩後，魚群可以沿著「魚梯」一階階游上同樣的高度差。在化學中，我們無法直接測出「碳不完全燃燒成一氧化碳 CO」的反應熱（因為總會混雜 CO₂）；但因為<strong>焓是狀態函數</strong>，<strong>黑斯定律（Hess's Law）</strong>允許我們把已知步驟透過「反轉變號」與「倍率縮放」拼湊出目標反應，再把各步 ΔH 相加即可！
    </div>

    <div class="mt-4 flex flex-wrap gap-2">
      <UButton
        v-for="puzzle in HESS_PUZZLES"
        :key="puzzle.id"
        size="xs"
        :variant="selectedPuzzleId === puzzle.id ? 'solid' : 'soft'"
        :color="selectedPuzzleId === puzzle.id ? 'primary' : 'neutral'"
        @click="selectPuzzle(puzzle.id)"
      >
        {{ puzzle.titleZh }}
      </UButton>
    </div>

    <!-- Target Equation Banner -->
    <div class="mt-4 rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/30 p-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
      <div>
        <div class="text-xs font-semibold text-teal-800 dark:text-teal-300">目標方程式（Target Reaction）</div>
        <div class="mt-0.5 font-mono text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
          {{ currentPuzzle.targetEquation }}
        </div>
      </div>
      <UBadge :color="isSolved ? 'success' : 'secondary'" variant="solid" size="md">
        {{ isSolved ? `拼湊成功！ΔH = ${evaluated.totalDeltaHkJ.toFixed(1)} kJ` : `目前總和：${evaluated.totalDeltaHkJ.toFixed(1)} kJ` }}
      </UBadge>
    </div>

    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <!-- Equation manipulation cards -->
      <div class="lg:col-span-7 min-w-0 space-y-3">
        <div
          v-for="(step, idx) in currentPuzzle.steps"
          :key="step.id"
          class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-3.5 space-y-2.5"
        >
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-semibold text-slate-500 dark:text-stone-400">
              步驟 {{ idx + 1 }}
            </span>
            <span class="font-mono text-xs sm:text-sm font-bold text-teal-700 dark:text-teal-300">
              ΔH = {{ evaluated.stepValues[idx]! > 0 ? `+${evaluated.stepValues[idx]!.toFixed(1)}` : evaluated.stepValues[idx]!.toFixed(1) }} kJ
            </span>
          </div>

          <div class="font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-stone-100 break-words">
            <span v-if="(stepStates[step.id]?.multiplier ?? 1) !== 1" class="text-amber-700 dark:text-amber-300">
              {{ stepStates[step.id]?.multiplier }} × (
            </span>
            {{ stepStates[step.id]?.reversed ? step.products : step.reactants }}
            →
            {{ stepStates[step.id]?.reversed ? step.reactants : step.products }}
            <span v-if="(stepStates[step.id]?.multiplier ?? 1) !== 1" class="text-amber-700 dark:text-amber-300">)</span>
          </div>

          <div class="flex flex-wrap gap-1.5">
            <UButton
              size="xs"
              :variant="stepStates[step.id]?.reversed ? 'solid' : 'outline'"
              color="secondary"
              icon="i-lucide-arrow-left-right"
              @click="toggleReverse(step.id)"
            >
              {{ stepStates[step.id]?.reversed ? '已反轉' : '反轉' }}
            </UButton>
            <UButton
              v-for="m in [0.5, 1, 2]"
              :key="m"
              size="xs"
              :variant="(stepStates[step.id]?.multiplier ?? 1) === m ? 'solid' : 'outline'"
              color="primary"
              @click="setMultiplier(step.id, m)"
            >
              ×{{ m }}
            </UButton>
          </div>
        </div>

        <UAlert
          :color="isSolved ? 'success' : 'neutral'"
          variant="soft"
          :icon="isSolved ? 'i-lucide-check-circle-2' : 'i-lucide-lightbulb'"
          :title="isSolved ? `成功抵銷中間物：${currentPuzzle.cancelledSpecies.join('、')}` : '解題策略提示'"
          :description="currentPuzzle.hintZh"
        />
      </div>

      <!-- SVG Multi-step Enthalpy Path -->
      <div class="lg:col-span-5 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 360 220" class="w-full h-auto max-w-full select-none">
            <line x1="36" y1="18" x2="36" y2="196" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <text x="14" y="108" fill="var(--chem-svg-text)" font-size="11" font-weight="600" transform="rotate(-90 14 108)" text-anchor="middle">
              相對焓 H (kJ)
            </text>

            <!-- Direct overall dashed arrow -->
            <line
              v-if="pathPoints.length >= 2"
              :x1="pathPoints[0]!.x"
              :y1="pathPoints[0]!.y"
              :x2="pathPoints[pathPoints.length - 1]!.x"
              :y2="pathPoints[pathPoints.length - 1]!.y"
              stroke="#0d9488"
              stroke-width="2"
              stroke-dasharray="5 4"
            />

            <!-- Step segments -->
            <template v-for="(pt, i) in pathPoints" :key="i">
              <line
                v-if="i < pathPoints.length - 1"
                :x1="pt.x"
                :y1="pt.y"
                :x2="pathPoints[i + 1]!.x"
                :y2="pathPoints[i + 1]!.y"
                :stroke="evaluated.stepValues[i]! < 0 ? '#e11d48' : '#d97706'"
                stroke-width="3"
              />
              <circle
                :cx="pt.x"
                :cy="pt.y"
                r="5"
                :fill="i === 0 ? 'var(--chem-svg-axis)' : i === pathPoints.length - 1 ? '#0d9488' : '#d97706'"
                stroke="var(--chem-svg-point-stroke)"
                stroke-width="1.5"
              />
              <text
                :x="pt.x"
                :y="pt.y - 10"
                text-anchor="middle"
                fill="var(--chem-svg-text)"
                font-size="11"
                font-weight="600"
              >
                {{ i === 0 ? '起點' : i === pathPoints.length - 1 ? `${pt.v.toFixed(0)} kJ` : `步${i}` }}
              </text>
            </template>

            <text x="190" y="212" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11">
              實線為分步路徑，虛線為淨總焓變 ΔH_總 = ΣΔH_各步
            </text>
          </svg>
        </div>
      </div>
    </div>
  </section>
</template>
