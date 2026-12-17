<script setup lang="ts">
import { computed, ref } from 'vue'
import { ALKALI_METALS_DATA, ALKALINE_EARTH_DATA } from '~/utils/ch07Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeGroup = ref<'1' | '2'>('1')
const selectedSymbol = ref('Na')

const currentList = computed(() =>
  activeGroup.value === '1' ? ALKALI_METALS_DATA : ALKALINE_EARTH_DATA
)

const selectedMetal = computed(() =>
  currentList.value.find((m) => m.symbol === selectedSymbol.value) ?? currentList.value[0]!
)

function switchGroup(g: '1' | '2') {
  activeGroup.value = g
  selectedSymbol.value = g === '1' ? 'Na' : 'Ca'
  emit('complete')
}

function selectMetal(sym: string) {
  selectedSymbol.value = sym
  emit('complete')
}

function resetDefaults() {
  activeGroup.value = '1'
  selectedSymbol.value = 'Na'
}
</script>

<template>
  <section
    id="sec-group-1-2"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div class="space-y-1">
        <div class="flex flex-wrap items-center gap-2">
          <UBadge color="primary" variant="subtle" size="sm">活性金屬家族</UBadge>
          <UBadge color="warning" variant="soft" size="sm">焰色光譜與氧化物驚奇</UBadge>
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          8. 第 1 族鹼金屬與第 2 族鹼土金屬趨勢
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 劇院聚光燈（Limelight）與像奶油一樣軟的鈉
      </div>
      1820 年代人們發現用氫氧焰炙烤氧化鈣（CaO，生石灰）會發出耀眼白光，成為當時劇院的照明主角，「in the limelight（成為焦點）」這句英文成語就此誕生。而隔壁第 1 族的鹼金屬鈉（Na）更奇特：它軟得能用小刀輕鬆切開，卻因為第一游離能極低，一旦碰水就會劇烈起火，平常必須泡在礦物油或煤油裡保存！
    </div>

    <!-- Group Switcher + Element Buttons -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="flex flex-wrap gap-2">
        <UButton
          size="xs"
          :color="activeGroup === '1' ? 'primary' : 'neutral'"
          :variant="activeGroup === '1' ? 'solid' : 'soft'"
          @click="switchGroup('1')"
        >
          第 1 族：鹼金屬（ns¹ → M⁺）
        </UButton>
        <UButton
          size="xs"
          :color="activeGroup === '2' ? 'secondary' : 'neutral'"
          :variant="activeGroup === '2' ? 'solid' : 'soft'"
          @click="switchGroup('2')"
        >
          第 2 族：鹼土金屬（ns² → M²⁺）
        </UButton>
      </div>
      <div class="flex flex-wrap gap-1.5">
        <UButton
          v-for="m in currentList"
          :key="m.symbol"
          size="xs"
          :color="selectedMetal.symbol === m.symbol ? 'primary' : 'neutral'"
          :variant="selectedMetal.symbol === m.symbol ? 'solid' : 'outline'"
          @click="selectMetal(m.symbol)"
        >
          {{ m.symbol }}（{{ m.nameZh }}）
        </UButton>
      </div>
    </div>

    <!-- Reaction & Flame Test Lab -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <div class="lg:col-span-7 space-y-3 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="text-base font-bold text-slate-900 dark:text-stone-100">
              {{ selectedMetal.symbol }}（{{ selectedMetal.nameZh }}）· {{ selectedMetal.config }}
            </div>
            <UBadge :color="selectedMetal.waterReactivityLevel >= 4 ? 'error' : selectedMetal.waterReactivityLevel >= 2 ? 'warning' : 'neutral'" variant="subtle">
              遇水反應強度：{{ '🔥'.repeat(Math.max(1, selectedMetal.waterReactivityLevel)) }}{{ selectedMetal.waterReactivityLevel === 0 ? '（無反應）' : '' }}
            </UBadge>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
            <div class="rounded-lg bg-white dark:bg-stone-900 p-2 border border-stone-200 dark:border-stone-700">
              <div class="text-slate-500 dark:text-stone-400">熔點</div>
              <div class="font-bold text-slate-900 dark:text-stone-100">{{ selectedMetal.meltingPointC }} °C</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 p-2 border border-stone-200 dark:border-stone-700">
              <div class="text-slate-500 dark:text-stone-400">密度</div>
              <div class="font-bold text-slate-900 dark:text-stone-100">{{ selectedMetal.densityGCm3 }} g/cm³</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 p-2 border border-stone-200 dark:border-stone-700">
              <div class="text-slate-500 dark:text-stone-400">原子半徑</div>
              <div class="font-bold text-slate-900 dark:text-stone-100">{{ selectedMetal.radiusPm }} pm</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 p-2 border border-stone-200 dark:border-stone-700">
              <div class="text-slate-500 dark:text-stone-400">第一游離能</div>
              <div class="font-bold text-teal-700 dark:text-teal-300">{{ selectedMetal.i1KjMol }} kJ/mol</div>
            </div>
          </div>

          <div class="space-y-2 text-xs sm:text-sm">
            <div class="font-mono rounded-lg bg-white dark:bg-stone-900 px-3 py-2 border border-stone-200 dark:border-stone-700 text-slate-800 dark:text-stone-200">
              <span class="text-teal-700 dark:text-teal-300 font-sans font-bold mr-1">遇水：</span>{{ selectedMetal.waterEquation }}
            </div>
            <p class="text-xs text-slate-600 dark:text-stone-400">{{ selectedMetal.waterReactionZh }}</p>

            <div class="font-mono rounded-lg bg-white dark:bg-stone-900 px-3 py-2 border border-stone-200 dark:border-stone-700 text-slate-800 dark:text-stone-200">
              <span class="text-amber-700 dark:text-amber-300 font-sans font-bold mr-1">遇氧：</span>{{ selectedMetal.oxygenEquation }}
            </div>
            <p v-if="selectedMetal.oxygenProductNameZh" class="text-xs text-amber-800 dark:text-amber-300">
              <strong>氧氣產物重點：</strong>{{ selectedMetal.oxygenProductNameZh }}
            </p>
          </div>
        </div>
      </div>

      <!-- Flame Test SVG Burner -->
      <div class="lg:col-span-5 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-900 p-4 text-center space-y-2">
        <div class="text-xs font-semibold text-stone-300">
          焰色試驗模擬（Flame Test）與電子躍遷發光
        </div>
        <svg viewBox="0 0 260 185" class="w-full max-w-[240px] mx-auto h-auto select-none">
          <!-- Burner tube -->
          <rect x="115" y="135" width="30" height="42" rx="3" fill="#64748b" />
          <rect x="98" y="172" width="64" height="8" rx="3" fill="#475569" />

          <!-- Outer characteristic flame -->
          <path
            d="M 130 22 Q 168 78 152 135 L 108 135 Q 92 78 130 22 Z"
            :fill="selectedMetal.flameColorHex ?? '#38bdf8'"
            fill-opacity="0.88"
          />
          <!-- Inner hot cone -->
          <path
            d="M 130 68 Q 146 105 140 135 L 120 135 Q 114 105 130 68 Z"
            fill="#e0f2fe"
            fill-opacity="0.85"
          />
          <text x="130" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#f8fafc">
            {{ selectedMetal.flameColorZh ?? '無明顯可見焰色（Be / Mg 偏向紫外線）' }}
          </text>
        </svg>
        <p class="text-xs text-stone-400 leading-relaxed">
          高溫將價電子激發到高能階，當電子跌回基態時釋放特定波長的可見光——例如鈉路燈正是 3p → 3s 躍遷發出的 589 nm 黃光！
        </p>
      </div>
    </div>

    <UAlert
      color="primary"
      variant="soft"
      icon="i-lucide-heart-pulse"
      title="化學與生活：從早期汽水到躁鬱症良藥的鋰離子（Li⁺）"
      description="雖然 Na⁺ 與 K⁺ 是人體血液與細胞內液的重要電解質，Li⁺ 卻非人體必需；然而 1940 年代醫師意外發現 Li₂CO₃ 中的 Li⁺ 能有效平穩躁鬱症患者的劇烈情緒波動，至今仍是約 70% 患者最有效的藥物，關鍵就在於 Li⁺ 與 Na⁺ 帶相同電荷卻擁有更小的離子半徑！"
    />
  </section>
</template>
