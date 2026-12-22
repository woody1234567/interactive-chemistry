<script setup lang="ts">
import type { AssessmentQuizQuestion } from '~/data/assessments/types'
import { countAnsweredQuizQuestions, countCorrectQuizAnswers } from '~/utils/chapterConcepts'

const props = withDefaults(
  defineProps<{
    chapterKey: string
    questions: AssessmentQuizQuestion[]
    title?: string
    subtitle?: string
  }>(),
  {
    title: '隨堂檢核測驗',
    subtitle: '作答紀錄將自動保存，全部作答後即可標記本單元完成。'
  }
)

const emit = defineEmits<{
  (e: 'answer', payload: { questionId: string; optionId: string }): void
  (e: 'complete'): void
}>()

const { progress, saveQuizAnswer } = useLearningProgress(props.chapterKey)

const answers = computed(() => progress.value.quizAnswers ?? {})

const answeredCount = computed(() => countAnsweredQuizQuestions(props.questions, answers.value))

const totalCorrect = computed(() => countCorrectQuizAnswers(props.questions, answers.value))

const isAllAnswered = computed(
  () => props.questions.length > 0 && answeredCount.value === props.questions.length
)

function chooseOption(qId: string, optId: string) {
  const nextAnswers = { ...answers.value, [qId]: optId }
  const nextScore = countCorrectQuizAnswers(props.questions, nextAnswers)
  saveQuizAnswer(qId, optId, nextScore)
  emit('answer', { questionId: qId, optionId: optId })

  if (
    props.questions.length > 0 &&
    countAnsweredQuizQuestions(props.questions, nextAnswers) === props.questions.length
  ) {
    emit('complete')
  }
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-4">
    <div class="flex flex-wrap items-start justify-between gap-2">
      <div>
        <h3 class="text-sm font-bold text-slate-900 sm:text-base dark:text-stone-100">
          {{ title }}
        </h3>
        <p class="mt-0.5 text-xs text-slate-500 dark:text-stone-400">
          {{ subtitle }}
        </p>
      </div>
      <UBadge
        :color="isAllAnswered && totalCorrect === questions.length ? 'success' : 'primary'"
        variant="subtle"
        size="sm"
      >
        作答進度：{{ answeredCount }} / {{ questions.length }} · 答對 {{ totalCorrect }} 題
      </UBadge>
    </div>

    <div class="space-y-3">
      <div
        v-for="(q, qIdx) in questions"
        :key="q.id"
        class="space-y-3 rounded-xl border border-stone-200 bg-stone-50/40 p-4 dark:border-stone-800 dark:bg-stone-800/30"
      >
        <div class="text-xs font-semibold leading-relaxed text-slate-900 sm:text-sm dark:text-stone-100">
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
  </section>
</template>
