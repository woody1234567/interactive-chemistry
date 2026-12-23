<script setup lang="ts">
import { CHROMIUM_OXIDES_SERIES, computeKO2BreathingMetrics } from '~/utils/ch22Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const crIdx = ref(0)
const ko2Grams = ref(284)

const activeCr = computed(() => CHROMIUM_OXIDES_SERIES[crIdx.value] ?? CHROMIUM_OXIDES_SERIES[0]!)
const breathing = computed(() => computeKO2BreathingMetrics(ko2Grams.value))

const oxygenForms = [
  { name: '氧化物（O²⁻）', state: '−2', example: 'H₂O、BaO、SO₂', note: '最常見氧化態。可溶金屬氧化物為鹼酐；多數非金屬氧化物為酸酐。' },
  { name: '過氧化物（O₂²⁻）', state: '−1', example: 'H₂O₂、Na₂O₂、BaO₂', note: '含 O–O 單鍵。H₂O₂ 分解屬歧化反應：2 H₂O₂ → 2 H₂O + O₂（ΔH° = −196.1 kJ）。' },
  { name: '超氧化物（O₂⁻）', state: '−1/2', example: 'KO₂、RbO₂、CsO₂', note: '活潑鹼金屬與氧反應產物，遇水氣可產生 O₂ 並生成 OH⁻ 吸收 CO₂。' },
  { name: '臭氧（O₃）', state: '0', example: 'O₃（淡藍色氣體）', note: '比 O₂ 更強的氧化劑；平流層可吸收紫外線，地表則是光化學煙霧汙染物。' }
]

function selectCr(idx: number) {
  crIdx.value = idx
  emit('complete')
}

function resetLab() {
  crIdx.value = 0
  ko2Grams.value = 284
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 sm:p-6 shadow-sm space-y-5 dark:border-stone-800 dark:bg-stone-900">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="warning" variant="subtle" size="xs">22-5 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">Oxygen, Oxides &amp; Superoxides</span>
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          氧化態決定酸鹼光譜 &amp; KO₂ 救難呼吸面罩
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

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 靠自己「呼氣」就能無限供氧的裝置？
      </div>
      救難人員深入濃煙密布的火場時，有一種密閉呼吸面罩裡面裝的不是沉重氧氣瓶，而是黃色的<strong>超氧化鉀（KO₂）</strong>粉末！當你呼出含水氣與 CO₂ 的氣體，KO₂ 會自動把水氣換成新鮮 O₂，順便把 CO₂ 鎖進碳酸根裡。同時我們也來看看同一個金屬元素的氧化物，為何氧化態越高反而從「鹼性」變成「酸性」？
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <!-- Chromium Oxide Acid-Base Spectrum -->
      <div class="lg:col-span-6 rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-4 min-w-0">
        <div>
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">鉻氧化物酸鹼光譜（切換氧化態）</h3>
          <p class="text-xs text-slate-500 dark:text-stone-400 mt-0.5">同元素隨氧化態升高，共價性上升、酸性增強：</p>
        </div>

        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="(item, idx) in CHROMIUM_OXIDES_SERIES"
            :key="item.formula"
            size="sm"
            :color="item.nature === 'basic' ? 'primary' : item.nature === 'amphoteric' ? 'success' : 'error'"
            :variant="crIdx === idx ? 'solid' : 'soft'"
            @click="selectCr(idx)"
          >
            {{ item.formula }}（Cr +{{ item.oxidationState }}）
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 flex items-center gap-4">
          <svg viewBox="0 0 110 110" class="w-24 h-24 shrink-0 select-none" role="img" :aria-label="`${activeCr.formula} 指示劑顏色`">
            <rect x="20" y="12" width="70" height="86" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="2" />
            <rect x="22" y="42" width="66" height="54" rx="8" :fill="activeCr.indicatorColorHex" opacity="0.82" />
            <text x="55" y="74" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">+{{ activeCr.oxidationState }}</text>
          </svg>
          <div class="space-y-1.5 min-w-0">
            <div class="text-base font-extrabold text-slate-900 dark:text-stone-100">{{ activeCr.formula }}</div>
            <UBadge :color="activeCr.nature === 'basic' ? 'primary' : activeCr.nature === 'amphoteric' ? 'success' : 'error'" variant="subtle" size="xs">
              {{ activeCr.natureZh }}
            </UBadge>
            <p class="text-xs text-slate-700 dark:text-stone-300 leading-relaxed">{{ activeCr.reactionWithWaterZh }}</p>
          </div>
        </div>
      </div>

      <!-- KO2 Breathing Apparatus Calculator -->
      <div class="lg:col-span-6 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-4 min-w-0">
        <div>
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">KO₂ 自給式呼吸面罩循環模擬</h3>
          <div class="text-[11px] font-mono text-slate-600 dark:text-stone-400 mt-1 space-y-0.5">
            <div>4 KO₂(s) + 2 H₂O(l) → 4 K⁺ + 4 OH⁻ + 3 O₂(g)</div>
            <div>2 OH⁻(aq) + CO₂(g) → H₂O(l) + CO₃²⁻(aq)</div>
          </div>
        </div>

        <div class="space-y-2">
          <div class="flex justify-between text-xs font-semibold text-slate-700 dark:text-stone-200">
            <span>呼吸罐 KO₂ 質量</span>
            <span class="text-amber-700 dark:text-amber-300">{{ ko2Grams }} g（{{ breathing.molesKO2.toFixed(2) }} mol）</span>
          </div>
          <USlider
            v-model="ko2Grams"
            :min="50"
            :max="1000"
            :step="10"
            color="warning"
            @update:model-value="emit('complete')"
          />
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-emerald-200 dark:border-emerald-800 p-3">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">可生成新鮮 O₂（STP）</div>
            <div class="text-lg font-extrabold text-emerald-700 dark:text-emerald-300">{{ breathing.volumeO2StpL.toFixed(1) }} L</div>
            <div class="text-[11px] text-slate-500 dark:text-stone-400">{{ breathing.molesO2Produced.toFixed(2) }} mol</div>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-teal-200 dark:border-teal-800 p-3">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">可吸收呼出 CO₂（STP）</div>
            <div class="text-lg font-extrabold text-teal-700 dark:text-teal-300">{{ breathing.volumeCO2StpL.toFixed(1) }} L</div>
            <div class="text-[11px] text-slate-500 dark:text-stone-400">{{ breathing.molesCO2Absorbed.toFixed(2) }} mol</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Oxygen Forms Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <div
        v-for="of in oxygenForms"
        :key="of.name"
        class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/30 p-3.5 space-y-1.5"
      >
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs font-bold text-slate-900 dark:text-stone-100">{{ of.name }}</span>
          <UBadge color="warning" variant="subtle" size="xs">{{ of.state }}</UBadge>
        </div>
        <div class="text-[11px] font-mono font-semibold text-teal-700 dark:text-teal-300">{{ of.example }}</div>
        <p class="text-[11px] sm:text-xs text-slate-600 dark:text-stone-400 leading-relaxed">{{ of.note }}</p>
      </div>
    </div>
  </section>
</template>
