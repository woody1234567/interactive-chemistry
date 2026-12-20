<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  RATE_FACTOR_PRESETS,
  relativeCollisionRate,
  formatSci,
  type RateFactorPreset
} from '~/utils/ch14Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activePresetId = ref<string>('baseline')
const surfaceAreaFactor = ref<number>(1)
const concentrationFactor = ref<number>(1)
const tempC = ref<number>(25)
const hasCatalyst = ref<boolean>(false)

const activePreset = computed(
  () => RATE_FACTOR_PRESETS.find((p) => p.id === activePresetId.value) ?? RATE_FACTOR_PRESETS[0]!
)

function selectPreset(preset: RateFactorPreset) {
  activePresetId.value = preset.id
  surfaceAreaFactor.value = preset.input.surfaceAreaFactor
  concentrationFactor.value = preset.input.concentrationFactor
  tempC.value = preset.input.tempC
  hasCatalyst.value = preset.input.hasCatalyst
  emit('complete')
}

function onControlChange() {
  activePresetId.value = 'custom'
  emit('complete')
}

function resetDefaults() {
  selectPreset(RATE_FACTOR_PRESETS[0]!)
}

const result = computed(() =>
  relativeCollisionRate({
    surfaceAreaFactor: surfaceAreaFactor.value,
    concentrationFactor: concentrationFactor.value,
    tempC: tempC.value,
    eaKj: 55,
    hasCatalyst: hasCatalyst.value,
    catalystDeltaEaKj: 15
  })
)

// Deterministic solid chunk layout depending on surfaceAreaFactor (1..5)
const solidBlocks = computed(() => {
  const n = Math.round(surfaceAreaFactor.value)
  if (n === 1) return [{ x: 34, y: 120, w: 68, h: 68, rx: 8 }]
  if (n === 2) {
    return [
      { x: 26, y: 124, w: 38, h: 62, rx: 6 },
      { x: 70, y: 124, w: 38, h: 62, rx: 6 }
    ]
  }
  if (n === 3) {
    return [
      { x: 24, y: 132, w: 28, h: 52, rx: 5 },
      { x: 56, y: 118, w: 28, h: 66, rx: 5 },
      { x: 88, y: 132, w: 28, h: 52, rx: 5 }
    ]
  }
  if (n === 4) {
    const out = []
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) {
        out.push({ x: 24 + c * 31, y: 122 + r * 33, w: 26, h: 27, rx: 4 })
      }
    }
    return out
  }
  const out = []
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 4; c++) {
      out.push({ x: 22 + c * 24, y: 114 + r * 24, w: 18, h: 18, rx: 4 })
    }
  }
  return out
})

// Deterministic mobile reactant particles based on concentrationFactor (1..5)
const gasParticles = computed(() => {
  const count = Math.min(20, Math.round(concentrationFactor.value * 4))
  const arrowLen = 8 + (tempC.value / 80) * 16
  const baseCoords = [
    [42, 48], [88, 62], [134, 42], [168, 78], [56, 86],
    [118, 88], [156, 118], [184, 152], [142, 168], [108, 44],
    [28, 74], [190, 52], [194, 102], [136, 134], [74, 34],
    [174, 178], [158, 56], [36, 102], [122, 66], [196, 132]
  ]
  return baseCoords.slice(0, count).map(([cx, cy], idx) => {
    const angle = ((idx * 67) % 360) * (Math.PI / 180)
    return {
      cx: cx!,
      cy: cy!,
      x2: cx! + Math.cos(angle) * arrowLen,
      y2: cy! + Math.sin(angle) * arrowLen,
      effective: hasCatalyst.value ? idx % 2 === 0 : tempC.value >= 50 ? idx % 3 === 0 : idx % 5 === 0
    }
  })
})

const rateLogPct = computed(() => {
  // Map multiplier logarithmically from 0.05x .. 5000x to 4% .. 100%
  const val = Math.max(0.05, Math.min(5000, result.value.totalRateMultiplier))
  const minL = Math.log10(0.05)
  const maxL = Math.log10(5000)
  return Math.max(4, Math.min(100, ((Math.log10(val) - minL) / (maxL - minL)) * 100))
})

const freqLogPct = computed(() => {
  const val = Math.max(0.5, Math.min(30, result.value.collisionFreqFactor))
  return Math.max(6, Math.min(100, (Math.log10(val) - Math.log10(0.5)) / (Math.log10(30) - Math.log10(0.5)) * 100))
})

const energyLogPct = computed(() => {
  const val = Math.max(0.05, Math.min(1000, result.value.energyFactor))
  return Math.max(4, Math.min(100, (Math.log10(val) - Math.log10(0.05)) / (Math.log10(1000) - Math.log10(0.05)) * 100))
})
</script>

<template>
  <section
    id="sec-reaction-factors"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="flex flex-wrap items-center gap-2">
          <UBadge color="warning" variant="subtle" size="xs">探索起點 · 反應快慢</UBadge>
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-1">
          影響反應速率的四大因素與分子碰撞
        </h2>
      </div>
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

    <div class="mt-3 rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 冬眠的北極地松鼠與瞬間充氣的安全氣囊
      </div>
      北極地松鼠在漫長寒冬能冬眠 7 到 8 個月，體溫甚至降到驚人的 3 °C，讓體內維持生命的新陳代謝反應慢了好幾個數量級；相反地，汽車安全氣囊在撞擊瞬間幾十毫秒內，疊氮化鈉就必須完成分解充氣。同樣都是化學反應，為什麼有些快如閃電、有些卻耗費數年？<strong>化學動力學（Chemical Kinetics）</strong>正是研究反應快慢與反應途徑的科學。
    </div>

    <!-- Preset buttons -->
    <div class="mt-4 flex flex-wrap gap-2">
      <UButton
        v-for="preset in RATE_FACTOR_PRESETS"
        :key="preset.id"
        size="xs"
        :color="activePresetId === preset.id ? 'primary' : 'neutral'"
        :variant="activePresetId === preset.id ? 'solid' : 'soft'"
        @click="selectPreset(preset)"
      >
        {{ preset.labelZh }}
      </UButton>
    </div>

    <div class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <!-- Controls -->
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-4">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm mb-1.5">
              <span class="font-medium text-slate-700 dark:text-stone-200">1. 固體表面積／粉碎度（Surface Area）</span>
              <UBadge color="primary" variant="subtle" size="xs">{{ surfaceAreaFactor.toFixed(0) }}×</UBadge>
            </div>
            <USlider
              v-model="surfaceAreaFactor"
              :min="1"
              :max="5"
              :step="1"
              color="primary"
              @update:model-value="onControlChange"
            />
            <div class="mt-1 flex justify-between text-xs text-slate-500 dark:text-stone-400">
              <span>整塊固體</span>
              <span>極細粉末</span>
            </div>
          </div>

          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm mb-1.5">
              <span class="font-medium text-slate-700 dark:text-stone-200">2. 反應物濃度（Concentration）</span>
              <UBadge color="primary" variant="subtle" size="xs">{{ concentrationFactor.toFixed(0) }}×</UBadge>
            </div>
            <USlider
              v-model="concentrationFactor"
              :min="1"
              :max="5"
              :step="1"
              color="primary"
              @update:model-value="onControlChange"
            />
            <div class="mt-1 flex justify-between text-xs text-slate-500 dark:text-stone-400">
              <span>空氣（20% O₂）</span>
              <span>純氧（100% O₂）</span>
            </div>
          </div>

          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm mb-1.5">
              <span class="font-medium text-slate-700 dark:text-stone-200">3. 反應溫度（Temperature）</span>
              <UBadge color="warning" variant="subtle" size="xs">{{ tempC }} °C ({{ result.tempK.toFixed(0) }} K)</UBadge>
            </div>
            <USlider
              v-model="tempC"
              :min="0"
              :max="80"
              :step="1"
              color="warning"
              @update:model-value="onControlChange"
            />
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-stone-200 dark:border-stone-700">
            <div>
              <div class="text-xs sm:text-sm font-medium text-slate-700 dark:text-stone-200">4. 加入催化劑（Catalyst）</div>
              <div class="text-xs text-slate-500 dark:text-stone-400">降低活化門檻 E<sub>a</sub> 達 15 kJ/mol（自身不消耗）</div>
            </div>
            <UButton
              size="xs"
              :color="hasCatalyst ? 'success' : 'neutral'"
              :variant="hasCatalyst ? 'solid' : 'outline'"
              :icon="hasCatalyst ? 'i-lucide-sparkles' : 'i-lucide-circle-dashed'"
              @click="hasCatalyst = !hasCatalyst; onControlChange()"
            >
              {{ hasCatalyst ? '已啟用催化' : '未加入催化劑' }}
            </UButton>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">總反應速率倍率</div>
            <div class="mt-0.5 text-lg sm:text-xl font-bold text-teal-700 dark:text-teal-400 tabular-nums">
              {{ formatSci(result.totalRateMultiplier, 3) }}×
            </div>
          </div>
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">有效活化門檻 E<sub>a</sub></div>
            <div class="mt-0.5 text-lg sm:text-xl font-bold text-amber-700 dark:text-amber-400 tabular-nums">
              {{ result.effectiveEaKj }} kJ/mol
            </div>
          </div>
        </div>
      </div>

      <!-- SVG Simulation -->
      <div class="lg:col-span-7 min-w-0 space-y-3">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg
            viewBox="0 0 420 240"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="分子碰撞與相對反應速率儀表圖"
          >
            <!-- Reaction chamber -->
            <rect
              x="12"
              y="18"
              width="202"
              height="186"
              rx="12"
              fill="var(--chem-svg-surface)"
              stroke="var(--chem-svg-axis)"
              stroke-width="1.5"
            />
            <text x="113" y="224" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
              反應容器微觀碰撞（異相系統）
            </text>

            <!-- Catalyst surface glow band -->
            <rect
              v-if="hasCatalyst"
              x="16"
              y="192"
              width="194"
              height="8"
              rx="4"
              fill="var(--chem-svg-area-emerald)"
              stroke="#10b981"
              stroke-width="1"
            />

            <!-- Solid reactant chunks -->
            <rect
              v-for="(block, i) in solidBlocks"
              :key="`solid-${i}`"
              :x="block.x"
              :y="block.y"
              :width="block.w"
              :height="block.h"
              :rx="block.rx"
              fill="var(--chem-svg-area-amber)"
              stroke="#d97706"
              stroke-width="1.4"
            />

            <!-- Mobile reactant particles + velocity vectors -->
            <g v-for="(p, i) in gasParticles" :key="`p-${i}`">
              <circle
                v-if="p.effective"
                :cx="p.cx"
                :cy="p.cy"
                r="9"
                fill="none"
                stroke="#10b981"
                stroke-width="1.2"
                stroke-dasharray="2 2"
              />
              <line
                :x1="p.cx"
                :y1="p.cy"
                :x2="p.x2"
                :y2="p.y2"
                stroke="var(--chem-svg-teal-text)"
                stroke-width="1.2"
                opacity="0.75"
              />
              <circle
                :cx="p.cx"
                :cy="p.cy"
                r="4.5"
                :fill="p.effective ? '#10b981' : '#0d9488'"
                stroke="var(--chem-svg-point-stroke)"
                stroke-width="1"
              />
            </g>

            <!-- Right panel: Relative rate breakdown bars (log scale) -->
            <text x="234" y="34" font-size="12" font-weight="700" fill="var(--chem-svg-text)">
              相對速率拆解（對數尺度）
            </text>

            <!-- Total Rate Bar -->
            <text x="234" y="64" font-size="11" fill="var(--chem-svg-muted)">總反應速率倍率</text>
            <text x="408" y="64" text-anchor="end" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">
              {{ formatSci(result.totalRateMultiplier, 2) }}×
            </text>
            <rect x="234" y="72" width="174" height="16" rx="8" fill="var(--chem-svg-grid)" />
            <rect
              x="234"
              y="72"
              :width="(rateLogPct / 100) * 174"
              height="16"
              rx="8"
              fill="#0d9488"
            />

            <!-- Collision Frequency Bar -->
            <text x="234" y="116" font-size="11" fill="var(--chem-svg-muted)">碰撞頻率因子（面積×濃度×√T）</text>
            <text x="408" y="116" text-anchor="end" font-size="11" font-weight="700" fill="var(--chem-svg-sky-text)">
              {{ result.collisionFreqFactor.toFixed(1) }}×
            </text>
            <rect x="234" y="124" width="174" height="14" rx="7" fill="var(--chem-svg-grid)" />
            <rect
              x="234"
              y="124"
              :width="(freqLogPct / 100) * 174"
              height="14"
              rx="7"
              fill="#0284c7"
            />

            <!-- Energy Barrier Factor Bar -->
            <text x="234" y="166" font-size="11" fill="var(--chem-svg-muted)">跨越能障比例倍率（T 與催化）</text>
            <text x="408" y="166" text-anchor="end" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">
              {{ formatSci(result.energyFactor, 2) }}×
            </text>
            <rect x="234" y="174" width="174" height="14" rx="7" fill="var(--chem-svg-grid)" />
            <rect
              x="234"
              y="174"
              :width="(energyLogPct / 100) * 174"
              height="14"
              rx="7"
              fill="#d97706"
            />

            <!-- Legend -->
            <circle cx="240" cy="212" r="4" fill="#10b981" />
            <text x="250" y="216" font-size="11" fill="var(--chem-svg-muted)">高能有效碰撞</text>
            <circle cx="332" cy="212" r="4" fill="#0d9488" />
            <text x="342" y="216" font-size="11" fill="var(--chem-svg-muted)">一般碰撞</text>
          </svg>
        </div>

        <UAlert
          color="primary"
          variant="subtle"
          icon="i-lucide-lightbulb"
          :title="activePresetId === 'custom' ? '自訂條件觀察' : activePreset.badgeZh"
          :description="activePresetId === 'custom'
            ? '試著比較「只提高濃度」與「加入催化劑或升溫 20 °C」：濃度只線性增加碰撞次數，但升溫與降低活化能會透過指數關係讓有效碰撞比例大幅飆升！'
            : activePreset.descriptionZh"
        />
      </div>
    </div>
  </section>
</template>
