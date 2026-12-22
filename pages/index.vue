<script setup lang="ts">
import { CHAPTERS } from '~/data/chapters'

const availableChapters = computed(() =>
  CHAPTERS.filter((ch) => ch.status === 'available')
)

const firstAvailableChapter = computed(() => availableChapters.value[0] ?? null)

// Track local progress for each available chapter
const progressMap: Record<number, ReturnType<typeof useLearningProgress>> = {}
for (const ch of CHAPTERS) {
  if (ch.status === 'available') {
    const key = `ch${String(ch.number).padStart(2, '0')}`
    progressMap[ch.number] = useLearningProgress(key)
  }
}

function getCompletionRate(chNumber: number, totalSections = 6) {
  const entry = progressMap[chNumber]
  if (!entry) return 0
  return Math.min(
    100,
    Math.round(
      (entry.progress.value.completedSections.length / totalSections) * 100
    )
  )
}
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section
      class="relative overflow-hidden border-b border-stone-200 dark:border-stone-800 bg-gradient-to-br from-teal-950 via-slate-900 to-teal-900 text-white"
    >
      <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div class="max-w-3xl">
          <UBadge
            color="primary"
            variant="subtle"
            size="md"
            icon="i-lucide-sparkles"
            class="rounded-full bg-teal-500/20 text-teal-200 ring-1 ring-teal-400/30"
          >
            普通化學互動式學習平台
          </UBadge>
          <h1 class="mt-4 sm:mt-5 text-2xl font-extrabold tracking-tight sm:text-5xl leading-tight">
            把靜態化學課本，<br class="hidden sm:inline" />
            變成可親手操縱的動態實驗室
          </h1>
          <p
            class="mt-3 sm:mt-4 text-sm leading-relaxed text-teal-100/90 sm:text-lg"
          >
            不再只是死背化學式與反應方程式。透過互動式分子計量、動態平衡移動、酸鹼滴定曲線與熱力學模擬器，親眼看見微觀粒子與化學原理如何運作。
          </p>
          <div class="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <UButton
              v-if="firstAvailableChapter"
              :to="`/chapters/${firstAvailableChapter.number}`"
              color="secondary"
              size="lg"
              trailing-icon="i-lucide-arrow-right"
              class="justify-center rounded-xl font-bold text-slate-950 shadow-lg shadow-amber-500/20"
            >
              從 Chapter {{ firstAvailableChapter.number }} 開始學習
            </UButton>
            <UButton
              to="#chapter-roadmap"
              variant="subtle"
              color="neutral"
              size="lg"
              class="justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/20"
            >
              瀏覽 24 章學習藍圖
            </UButton>
          </div>
        </div>
      </div>
    </section>

    <!-- Chapter Roadmap -->
    <section
      id="chapter-roadmap"
      class="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8"
    >
      <div class="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end sm:gap-4">
        <div>
          <h2 class="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-stone-100">
            章節互動地圖
          </h2>
          <p class="mt-1 text-xs sm:text-sm text-slate-600 dark:text-stone-400">
            依循《Chemistry: The Central Science》架構逐步建置，目標擴充至全書 24 章互動教學。
          </p>
        </div>
        <UBadge color="primary" variant="soft" size="md" class="shrink-0">
          目前開放：{{ availableChapters.length }} / {{ CHAPTERS.length }} 章
        </UBadge>
      </div>

      <div class="mt-6 sm:mt-8 grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="ch in CHAPTERS"
          :key="ch.number"
          class="relative flex flex-col justify-between rounded-2xl border p-4 sm:p-6 transition-all"
          :class="
            ch.status === 'available'
              ? 'border-teal-200 bg-white shadow-md shadow-teal-900/5 hover:border-teal-400 hover:shadow-lg dark:border-teal-900/60 dark:bg-stone-900 dark:shadow-none dark:hover:border-teal-500'
              : 'border-stone-200 bg-stone-100/60 dark:border-stone-800 dark:bg-stone-900/40 opacity-80'
          "
        >
          <div>
            <div class="flex items-center justify-between gap-2">
              <UBadge
                :color="ch.status === 'available' ? 'primary' : 'neutral'"
                :variant="ch.status === 'available' ? 'solid' : 'soft'"
                size="sm"
                class="font-bold"
              >
                Chapter {{ ch.number }}
              </UBadge>
              <UBadge
                v-if="ch.status === 'available'"
                color="success"
                variant="subtle"
                size="xs"
                icon="i-lucide-check-circle-2"
              >
                已開放
              </UBadge>
              <UBadge
                v-else
                color="neutral"
                variant="soft"
                size="xs"
                icon="i-lucide-clock"
              >
                規劃建置中
              </UBadge>
            </div>

            <div class="mt-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-stone-500">
              {{ ch.part }}
            </div>
            <h3 class="mt-1 text-lg font-bold text-slate-900 dark:text-stone-100">
              {{ ch.titleZh }}
            </h3>
            <div class="text-xs font-medium text-slate-500 dark:text-stone-400">
              {{ ch.titleEn }}
            </div>
            <p class="mt-3 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-stone-400">
              {{ ch.description }}
            </p>
          </div>

          <div class="mt-5 pt-4 border-t border-stone-100 dark:border-stone-800">
            <template v-if="ch.status === 'available'">
              <div class="flex items-center justify-between text-xs text-slate-500 dark:text-stone-400 mb-2">
                <span>
                  {{ ch.interactiveCount ?? 6 }} 個互動實驗 · 約 {{ ch.estimatedMinutes ?? 35 }} 分鐘
                </span>
                <span class="font-mono font-semibold text-teal-700 dark:text-teal-300">
                  {{ getCompletionRate(ch.number, ch.totalProgressUnits ?? ch.interactiveCount ?? 6) }}%
                </span>
              </div>
              <UProgress
                :model-value="getCompletionRate(ch.number, ch.totalProgressUnits ?? ch.interactiveCount ?? 6)"
                color="primary"
                size="xs"
                class="mb-3"
              />
              <UButton
                :to="`/chapters/${ch.number}`"
                color="primary"
                variant="solid"
                block
                size="sm"
                trailing-icon="i-lucide-arrow-right"
              >
                進入章節實驗室
              </UButton>
            </template>
            <template v-else>
              <div class="text-xs text-slate-400 dark:text-stone-500 flex items-center gap-1.5">
                <UIcon name="i-lucide-flask-conical" class="h-3.5 w-3.5" />
                <span>可使用 <code class="font-mono text-[11px]">interactive-chem-chapter-builder</code> 建置本章</span>
              </div>
            </template>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
