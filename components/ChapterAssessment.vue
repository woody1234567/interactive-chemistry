<script setup lang="ts">
import type {
  AssessmentFlashcard,
  AssessmentProblem,
  AssessmentQuizQuestion
} from '~/data/assessments/types'

const props = withDefaults(
  defineProps<{
    chapterKey: string
    flashcards: AssessmentFlashcard[]
    quizQuestions: AssessmentQuizQuestion[]
    problems: AssessmentProblem[]
    sectionId?: string
    eyebrow?: string
    title?: string
  }>(),
  {
    sectionId: 'sec-assessment',
    eyebrow: '自我評量 · 綜合複習與應用',
    title: '關鍵字卡、隨堂測驗與應用習題'
  }
)

const emit = defineEmits<{ (e: 'complete'): void }>()

const { progress, saveQuizAnswer } = useLearningProgress(props.chapterKey)

// 1. Flashcards state
const flippedIds = ref<string[]>([])

function isCardFlipped(id: string): boolean {
  return flippedIds.value.includes(id)
}

function toggleCard(id: string) {
  if (flippedIds.value.includes(id)) {
    flippedIds.value = flippedIds.value.filter((item) => item !== id)
  } else {
    flippedIds.value = [...flippedIds.value, id]
  }
  emit('complete')
}

// 2. Quick Check Multiple Choice state
const answers = computed(() => progress.value.quizAnswers ?? {})

const answeredCount = computed(() =>
  props.quizQuestions.filter((q) => Boolean(answers.value[q.id])).length
)

const totalCorrect = computed(() =>
  props.quizQuestions.reduce((acc, q) => acc + (answers.value[q.id] === q.correctId ? 1 : 0), 0)
)

function chooseOption(qId: string, optId: string) {
  const nextAnswers = { ...answers.value, [qId]: optId }
  const nextScore = props.quizQuestions.reduce(
    (acc, q) => acc + (nextAnswers[q.id] === q.correctId ? 1 : 0),
    0
  )
  saveQuizAnswer(qId, optId, nextScore)
  emit('complete')
}

// 3. Problems & Applications accordion items
const accordionItems = computed(() =>
  props.problems.map((p) => ({
    label: p.label,
    value: p.id,
    question: p.question,
    solution: p.solution
  }))
)
</script>

<template>
  <section
    :id="sectionId"
    class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-6"
  >
    <div>
      <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
        {{ eyebrow }}
      </div>
      <h2 class="mt-0.5 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
        {{ title }}
      </h2>
    </div>

    <!-- 1. Flashcards -->
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-sm font-bold text-slate-800 sm:text-base dark:text-stone-100">
          一、核心概念字卡（點擊翻面檢視定義與實例）
        </h3>
        <UBadge color="primary" variant="subtle" size="xs">
          已翻閱 {{ flippedIds.length }} / {{ flashcards.length }} 張
        </UBadge>
      </div>

      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
        <button
          v-for="card in flashcards"
          :key="card.id"
          type="button"
          class="flex min-h-[136px] cursor-pointer flex-col justify-between rounded-xl border p-4 text-left transition-all focus:outline-none focus:ring-2 focus:ring-teal-500"
          :class="
            isCardFlipped(card.id)
              ? 'border-teal-300 bg-teal-50/60 dark:border-teal-700 dark:bg-teal-950/35'
              : 'border-stone-200 bg-stone-50/60 hover:border-teal-300 dark:border-stone-800 dark:bg-stone-800/50 dark:hover:border-teal-700'
          "
          @click="toggleCard(card.id)"
        >
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0">
              <div class="text-sm font-bold text-slate-900 dark:text-stone-100">
                {{ card.termZh }}
              </div>
              <div class="text-[11px] font-medium text-teal-700 dark:text-teal-400">
                {{ card.termEn }}
              </div>
            </div>
            <UIcon
              :name="isCardFlipped(card.id) ? 'i-lucide-eye-off' : 'i-lucide-repeat-2'"
              class="mt-0.5 h-4 w-4 shrink-0 text-slate-400 dark:text-stone-500"
            />
          </div>

          <div
            v-if="isCardFlipped(card.id)"
            class="mt-3 space-y-1.5 border-t border-teal-200/70 pt-2.5 text-xs leading-relaxed dark:border-teal-800/70"
          >
            <p class="text-slate-700 dark:text-stone-200">
              {{ card.definition }}
            </p>
            <p class="font-medium text-teal-800 dark:text-teal-300">
              例：{{ card.example }}
            </p>
          </div>
          <div
            v-else
            class="mt-3 flex items-center gap-1 text-[11px] font-medium text-slate-400 dark:text-stone-500"
          >
            <span>點擊卡片查看定義與實例 →</span>
          </div>
        </button>
      </div>
    </div>

    <!-- 2. Quick Check Multiple Choice -->
    <div class="space-y-4 border-t border-stone-200 pt-5 dark:border-stone-800">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-sm font-bold text-slate-800 sm:text-base dark:text-stone-100">
          二、隨堂檢核測驗（作答紀錄將自動保存）
        </h3>
        <UBadge
          :color="totalCorrect === quizQuestions.length && quizQuestions.length > 0 ? 'success' : 'primary'"
          variant="subtle"
          size="sm"
        >
          作答進度：{{ answeredCount }} / {{ quizQuestions.length }} · 答對 {{ totalCorrect }} 題
        </UBadge>
      </div>

      <div class="space-y-3">
        <div
          v-for="(q, qIdx) in quizQuestions"
          :key="q.id"
          class="space-y-3 rounded-xl border border-stone-200 bg-stone-50/40 p-4 dark:border-stone-800 dark:bg-stone-800/30"
        >
          <div class="text-xs font-semibold text-slate-900 sm:text-sm dark:text-stone-100">
            {{ qIdx + 1 }}. {{ q.question }}
          </div>

          <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <UButton
              v-for="opt in q.options"
              :key="opt.id"
              size="sm"
              class="h-auto justify-start py-2 px-3 text-left whitespace-normal"
              :color="
                answers[q.id] === opt.id
                  ? opt.id === q.correctId
                    ? 'success'
                    : 'error'
                  : 'neutral'
              "
              :variant="answers[q.id] === opt.id ? 'solid' : 'outline'"
              @click="chooseOption(q.id, opt.id)"
            >
              <span class="mr-1.5 font-mono font-bold uppercase">({{ opt.id }})</span>
              <span>{{ opt.text }}</span>
            </UButton>
          </div>

          <div
            v-if="answers[q.id]"
            class="rounded-lg border p-3 text-xs leading-relaxed"
            :class="
              answers[q.id] === q.correctId
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                : 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300'
            "
          >
            <strong>
              {{ answers[q.id] === q.correctId ? '答對了！' : `再檢視一下（正確答案為 (${q.correctId.toUpperCase()})）：` }}
            </strong>
            {{ q.explanation }}
          </div>
        </div>
      </div>
    </div>

    <!-- 3. Problems & Applications Accordion -->
    <div class="space-y-3 border-t border-stone-200 pt-5 dark:border-stone-800">
      <h3 class="text-sm font-bold text-slate-800 sm:text-base dark:text-stone-100">
        三、進階計算與實驗設計習題（展開觀看步驟詳解）
      </h3>
      <UAccordion :items="accordionItems" type="multiple">
        <template #body="{ item }">
          <div class="space-y-3 pb-2 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-stone-300">
            <p class="font-medium text-slate-900 dark:text-stone-100">
              {{ item.question }}
            </p>
            <div class="space-y-1.5 rounded-xl border border-teal-200 bg-teal-50/50 p-3.5 dark:border-teal-800/70 dark:bg-teal-950/30">
              <div class="text-xs font-bold text-teal-800 dark:text-teal-300">
                分步解析
              </div>
              <p
                v-for="(line, i) in item.solution"
                :key="i"
                class="whitespace-pre-line text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-stone-300"
              >
                {{ line }}
              </p>
            </div>
          </div>
        </template>
      </UAccordion>
    </div>
  </section>
</template>
