<script setup lang="ts">
import { NITROGEN_OXIDATION_STATES, computeNO2Equilibrium } from '~/utils/ch22Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const selectedState = ref(0) // default N2
const tempC = ref(25)

const activeItem = computed(
  () => NITROGEN_OXIDATION_STATES.find((item) => item.state === selectedState.value) ?? NITROGEN_OXIDATION_STATES[3]!
)

const no2Eq = computed(() => computeNO2Equilibrium(tempC.value + 273.15))

const brownOpacity = computed(() => Math.min(0.92, Math.max(0.08, no2Eq.value.moleFracNO2 * 1.1)))

function pickState(st: number) {
  selectedState.value = st
  emit('complete')
}

function resetLab() {
  selectedState.value = 0
  tempC.value = 25
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 sm:p-6 shadow-sm space-y-5 dark:border-stone-800 dark:bg-stone-900">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="warning" variant="subtle" size="xs">22-7 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">Nitrogen Redox &amp; Equilibrium</span>
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          氮的九種氧化態譜系與 NO₂ ⇌ N₂O₄ 溫度平衡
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
        背景故事 · 炸藥與救命心臟藥竟是同一個分子？
      </div>
      19 世紀炸藥工廠的工人意外發現：平時飽受心絞痛折磨的症狀，竟在上班期間獲得舒緩！後來科學家才揭曉，微量<strong>硝化甘油</strong>在體內會轉化成氣體分子<strong>一氧化氮（NO）</strong>，能放鬆血管平滑肌。氮擁有從 −3 到 +5 高達 9 種氧化態，從化肥、笑氣、炸藥到生命訊號全都包辦。
    </div>

    <!-- Oxidation State Interactive Strip -->
    <div class="space-y-3">
      <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
        點選氧化態（−3 ～ +5）檢視氮的代表物種與角色：
      </div>
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="item in NITROGEN_OXIDATION_STATES"
          :key="item.state"
          size="xs"
          :color="selectedState === item.state ? 'warning' : item.state === 0 || item.state === -3 || item.state === 5 ? 'primary' : 'neutral'"
          :variant="selectedState === item.state ? 'solid' : 'soft'"
          @click="pickState(item.state)"
        >
          {{ item.label }} · {{ item.highlightSpecies }}
        </UButton>
      </div>

      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div class="space-y-1 min-w-0">
          <div class="flex items-center gap-2">
            <span class="text-lg font-extrabold text-amber-700 dark:text-amber-300">氧化態 {{ activeItem.label }}</span>
            <UBadge color="primary" variant="subtle" size="xs">{{ activeItem.stabilityTag }}</UBadge>
          </div>
          <div class="text-sm font-mono font-bold text-slate-900 dark:text-stone-100">{{ activeItem.examples }}</div>
          <p class="text-xs sm:text-sm text-slate-700 dark:text-stone-300 leading-relaxed">{{ activeItem.roleZh }}</p>
        </div>
      </div>
    </div>

    <!-- NO2 <-> N2O4 Equilibrium Simulator + Industrial Pathway -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <div class="lg:col-span-6 rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-4 min-w-0">
        <div>
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
            2 NO₂(g)（紅棕）⇌ N₂O₄(g)（無色）
          </h3>
          <div class="text-xs text-slate-500 dark:text-stone-400">ΔH° = −58.0 kJ（放熱反應），調整溫度觀察氣體顏色與莫耳分率：</div>
        </div>

        <div class="space-y-2">
          <div class="flex justify-between text-xs font-semibold text-slate-700 dark:text-stone-200">
            <span>溫度</span>
            <span class="text-amber-700 dark:text-amber-300">{{ tempC }} °C（{{ (tempC + 273.15).toFixed(0) }} K）</span>
          </div>
          <USlider
            v-model="tempC"
            :min="-10"
            :max="120"
            :step="5"
            color="warning"
            @update:model-value="emit('complete')"
          />
        </div>

        <div class="flex flex-col sm:flex-row items-center gap-4">
          <svg viewBox="0 0 180 120" class="w-40 h-auto shrink-0 select-none" role="img" aria-label="NO2 玻璃管顏色變化">
            <rect x="20" y="18" width="140" height="72" rx="34" fill="#9a3412" :fill-opacity="brownOpacity" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
            <text x="90" y="59" text-anchor="middle" font-size="12" font-weight="700" :fill="brownOpacity > 0.45 ? '#ffffff' : '#1c1917'">
              NO₂ {{ (no2Eq.moleFracNO2 * 100).toFixed(0) }}%
            </text>
            <text x="90" y="110" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">升溫向右→左移，顏色變深</text>
          </svg>
          <div class="grid grid-cols-2 gap-2 w-full text-xs">
            <div class="rounded-lg bg-stone-50 dark:bg-stone-800 p-2.5 border border-stone-200 dark:border-stone-700">
              <div class="text-slate-500 dark:text-stone-400">NO₂ 莫耳分率</div>
              <div class="text-base font-bold text-amber-700 dark:text-amber-300">{{ (no2Eq.moleFracNO2 * 100).toFixed(1) }}%</div>
            </div>
            <div class="rounded-lg bg-stone-50 dark:bg-stone-800 p-2.5 border border-stone-200 dark:border-stone-700">
              <div class="text-slate-500 dark:text-stone-400">N₂O₄ 莫耳分率</div>
              <div class="text-base font-bold text-teal-700 dark:text-teal-300">{{ (no2Eq.moleFracN2O4 * 100).toFixed(1) }}%</div>
            </div>
            <div class="col-span-2 rounded-lg bg-stone-50 dark:bg-stone-800 p-2.5 border border-stone-200 dark:border-stone-700 flex justify-between">
              <span class="text-slate-500 dark:text-stone-400">平衡常數 Kp（P = 1 atm）</span>
              <span class="font-mono font-bold text-slate-900 dark:text-stone-100">{{ no2Eq.kp < 0.1 ? no2Eq.kp.toExponential(2) : no2Eq.kp.toFixed(2) }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Industrial Fixation Flow -->
      <div class="lg:col-span-6 space-y-3 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-2.5">
          <div class="text-sm font-bold text-slate-900 dark:text-stone-100">工業固氮到硝酸：哈伯法 → 奧士瓦法</div>
          <ol class="space-y-2 text-xs text-slate-700 dark:text-stone-300 list-decimal list-inside">
            <li><span class="font-mono font-semibold">N₂ + 3 H₂ → 2 NH₃</span>（哈伯法：打斷 941 kJ/mol 的 N≡N 參鍵，約 75% 用於肥料）</li>
            <li><span class="font-mono font-semibold">4 NH₃ + 5 O₂ → 4 NO + 6 H₂O</span>（Pt 催化，850 °C）</li>
            <li><span class="font-mono font-semibold">2 NO + O₂ → 2 NO₂</span>（遇空氣立即氧化成紅棕色氣體）</li>
            <li><span class="font-mono font-semibold">3 NO₂ + H₂O → 2 H⁺ + 2 NO₃⁻ + NO</span>（歧化生成強酸兼強氧化劑 HNO₃）</li>
          </ol>
        </div>

        <UAlert
          color="error"
          variant="subtle"
          icon="i-lucide-triangle-alert"
          title="生活安全警示：漂白水不可混用氨水"
          description="次氯酸根（OCl⁻）與氨水（NH₃）反應生成聯氨的途中會產生劇毒且易揮發的氯胺（NH₂Cl），可能嚴重刺激呼吸道！"
        />
      </div>
    </div>
  </section>
</template>
