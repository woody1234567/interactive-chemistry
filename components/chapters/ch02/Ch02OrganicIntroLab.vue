<script setup lang="ts">
import { getAlkaneAndAlcohol } from '~/utils/ch02Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const carbonCount = ref(3)
const compoundType = ref<'alkane' | 'alcohol'>('alcohol')
const propanolIsomer = ref<'1-propanol' | '2-propanol'>('1-propanol')

const info = computed(() => getAlkaneAndAlcohol(carbonCount.value))

const currentFormula = computed(() =>
  compoundType.value === 'alkane' ? info.value.alkaneFormula : info.value.alcoholFormula
)
const currentNameEn = computed(() =>
  compoundType.value === 'alkane' ? info.value.alkaneNameEn : info.value.alcoholNameEn
)
const currentNameZh = computed(() =>
  compoundType.value === 'alkane' ? info.value.alkaneNameZh : info.value.alcoholNameZh
)
const currentState = computed(() =>
  compoundType.value === 'alkane' ? info.value.alkaneState : info.value.alcoholState
)

function resetLab() {
  carbonCount.value = 3
  compoundType.value = 'alcohol'
  propanolIsomer.value = '1-propanol'
}
</script>

<template>
  <section
    id="sec-organic"
    class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900"
  >
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          碳骨架構 · 有機化學入門
        </div>
        <h2 class="mt-0.5 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
          簡單有機化合物：烷類、醇類與異構物（Simple Organic Compounds）
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        class="self-start sm:self-auto"
        @click="resetLab"
      >
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-amber-950/30 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 為什麼 99% 以上的已知化合物都以「碳」為主角？
      </div>
      早期科學家以為有機物只能由生物體內製造，直到後來才發現也能從無機物合成。
      碳原子最特別之處在於每個碳都能接出 4 個共價鍵，還能像火車車廂般串成數萬個碳長的碳鏈（例如塑膠聚乙烯）！
      只要把烷類（Alkanes）的其中一個氫原子換成「官能基（Functional Group）」，就能瞬間改變物質的狀態與性質。
    </div>

    <div class="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
      <!-- Controls -->
      <div class="min-w-0 space-y-4 lg:col-span-5">
        <div>
          <div class="mb-1.5 text-xs font-semibold text-slate-700 dark:text-stone-300">選擇碳骨架類型</div>
          <div class="flex flex-wrap gap-2">
            <UButton
              size="xs"
              :variant="compoundType === 'alkane' ? 'solid' : 'soft'"
              :color="compoundType === 'alkane' ? 'primary' : 'neutral'"
              @click="compoundType = 'alkane'; emit('complete')"
            >
              烷類 Alkanes (-ane)
            </UButton>
            <UButton
              size="xs"
              :variant="compoundType === 'alcohol' ? 'solid' : 'soft'"
              :color="compoundType === 'alcohol' ? 'secondary' : 'neutral'"
              @click="compoundType = 'alcohol'; emit('complete')"
            >
              醇類 Alcohols (-ol，含 —OH)
            </UButton>
          </div>
        </div>

        <div>
          <div class="mb-1 flex items-center justify-between text-xs">
            <span class="font-semibold text-slate-700 dark:text-stone-300">碳鏈長度 (C 原子數)</span>
            <span class="font-mono font-bold text-teal-700 dark:text-teal-300">n = {{ carbonCount }}</span>
          </div>
          <input
            v-model.number="carbonCount"
            type="range"
            min="1"
            max="8"
            step="1"
            class="chem-slider"
            @input="emit('complete')"
          >
        </div>

        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/40">
          <div class="flex items-center justify-between gap-2">
            <span class="font-mono text-2xl font-extrabold text-slate-900 dark:text-stone-100">{{ currentFormula }}</span>
            <UBadge :color="currentState.includes('氣體') ? 'primary' : 'secondary'" variant="subtle" size="xs">
              常溫：{{ currentState }}
            </UBadge>
          </div>
          <div class="mt-1 text-base font-bold text-teal-700 dark:text-teal-300">
            {{ currentNameZh }} <span class="font-mono text-sm text-slate-500 dark:text-stone-400">({{ currentNameEn }})</span>
          </div>
          <p class="mt-2 text-xs leading-relaxed text-slate-600 dark:text-stone-400">
            <template v-if="compoundType === 'alkane'">
              碳氫化合物（Hydrocarbon）中的烷類，每個碳皆以單鍵接滿四個原子；隨著碳鏈變長，會從氣體（C₁–C₄）轉為液體（C₅–C₈）。
            </template>
            <template v-else>
              將烷類的一個 H 替換為羥基（—OH）即成為醇類；即使只有 1～3 個碳（甲醇、乙醇、丙醇），常溫下也已全部變成無色液體。
            </template>
          </p>
        </div>
      </div>

      <!-- Dynamic Structural SVG + Isomer Explorer -->
      <div class="min-w-0 space-y-4 lg:col-span-7">
        <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 dark:border-stone-800 dark:bg-stone-800/40">
          <div class="mb-1 text-xs font-bold text-slate-700 dark:text-stone-300">
            展開結構式示意（每個碳皆形成 4 個鍵）
          </div>
          <svg viewBox="0 0 420 130" class="h-auto w-full max-w-full select-none">
            <!-- Carbon backbone -->
            <g v-for="idx in carbonCount" :key="idx">
              <!-- C-C bond to next -->
              <line
                v-if="idx < carbonCount"
                :x1="40 + (idx - 1) * 44"
                y1="65"
                :x2="40 + idx * 44"
                y2="65"
                stroke="var(--chem-svg-axis)"
                stroke-width="2.2"
              />
              <!-- Top & Bottom H bonds -->
              <line :x1="40 + (idx - 1) * 44" y1="36" :x2="40 + (idx - 1) * 44" y2="94" stroke="var(--chem-svg-axis)" stroke-width="1.8" />
              <text :x="40 + (idx - 1) * 44" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-muted)">H</text>
              <text :x="40 + (idx - 1) * 44" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-muted)">H</text>

              <!-- Left H on first carbon -->
              <template v-if="idx === 1">
                <line x1="16" y1="65" x2="40" y2="65" stroke="var(--chem-svg-axis)" stroke-width="1.8" />
                <text x="10" y="69" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-muted)">H</text>
              </template>

              <!-- Right terminal group on last carbon -->
              <template v-if="idx === carbonCount">
                <line :x1="40 + (idx - 1) * 44" y1="65" :x2="66 + (idx - 1) * 44" y2="65" stroke="var(--chem-svg-axis)" stroke-width="1.8" />
                <text
                  :x="80 + (idx - 1) * 44"
                  y="69"
                  text-anchor="middle"
                  font-size="12"
                  font-weight="800"
                  :fill="compoundType === 'alcohol' ? 'var(--chem-svg-rose-text)' : 'var(--chem-svg-muted)'"
                >
                  {{ compoundType === 'alcohol' ? 'OH' : 'H' }}
                </text>
              </template>

              <!-- Carbon atom badge -->
              <circle :cx="40 + (idx - 1) * 44" cy="65" r="11" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
              <text :x="40 + (idx - 1) * 44" y="69" text-anchor="middle" font-size="12" font-weight="800" fill="var(--chem-svg-text)">C</text>
            </g>
          </svg>
        </div>

        <!-- Structural Isomers Box -->
        <div class="rounded-xl border border-stone-200 bg-stone-50/60 p-4 dark:border-stone-800 dark:bg-stone-800/30">
          <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
                結構異構物（Structural Isomers）：相同分子式 C₃H₇OH，不同接法
              </div>
            </div>
            <div class="flex gap-1.5">
              <UButton
                size="xs"
                :variant="propanolIsomer === '1-propanol' ? 'solid' : 'soft'"
                :color="propanolIsomer === '1-propanol' ? 'primary' : 'neutral'"
                @click="propanolIsomer = '1-propanol'; emit('complete')"
              >
                1-丙醇 (1-propanol)
              </UButton>
              <UButton
                size="xs"
                :variant="propanolIsomer === '2-propanol' ? 'solid' : 'soft'"
                :color="propanolIsomer === '2-propanol' ? 'secondary' : 'neutral'"
                @click="propanolIsomer = '2-propanol'; emit('complete')"
              >
                2-丙醇 (2-propanol)
              </UButton>
            </div>
          </div>
          <p class="mt-2 text-xs leading-relaxed text-slate-600 dark:text-stone-400">
            <template v-if="propanolIsomer === '1-propanol'">
              <strong>1-丙醇</strong> 的 —OH 官能基接在末端第 1 號碳上（CH₃–CH₂–CH₂–OH），與 2-丙醇擁有完全相同的分子式 C₃H₈O，但沸點與反應性不同。
            </template>
            <template v-else>
              <strong>2-丙醇</strong>（俗稱異丙醇，常用於外用消毒酒精）的 —OH 官能基接在中間第 2 號碳上（CH₃–CH(OH)–CH₃）。
            </template>
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
