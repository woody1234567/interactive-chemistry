<script setup lang="ts">
import {
  BORN_HABER_PRESETS,
  analyzeBornHaberCycle,
  type BornHaberPreset
} from '~/utils/ch08Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activePresetId = ref<string>('nacl')
const visibleStepCount = ref<number>(5)

const preset = computed<BornHaberPreset>(
  () => BORN_HABER_PRESETS.find((p) => p.id === activePresetId.value) ?? BORN_HABER_PRESETS[0]!
)

const analysis = computed(() => analyzeBornHaberCycle(preset.value.steps))

// Scale cumulative energy levels into SVG y coordinates (top=36, bottom=240)
const svgLevels = computed(() => {
  const levels = analysis.value.cumulativeLevels
  const minVal = Math.min(...levels, 0)
  const maxVal = Math.max(...levels, 100)
  const span = Math.max(200, maxVal - minVal)
  const toY = (val: number) => 235 - ((val - minVal) / span) * 192
  return {
    zeroY: toY(0),
    points: levels.map((v) => ({ val: v, y: toY(v) }))
  }
})

function selectPreset(id: string) {
  activePresetId.value = id
  visibleStepCount.value = 5
  emit('complete')
}

function handleStepChange() {
  emit('complete')
}

function resetDefaults() {
  activePresetId.value = 'nacl'
  visibleStepCount.value = 5
}
</script>

<template>
  <section
    id="sec-born-haber"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="secondary" variant="subtle" size="sm" class="mb-1.5">
          熱化學循環 · 黑斯定律應用
        </UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          波恩–哈伯循環（Born–Haber Cycle）與離子固體穩定性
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
        背景故事 · 帳面上明明虧本的能量，怎麼反賺回一大筆？
      </div>
      從氣態鈉原子拔出 1 個電子需要吸熱 <strong>+496 kJ/mol</strong>，而氣態氯原子接住這顆電子只放熱 <strong>−349 kJ/mol</strong>。也就是說，單純「電子轉移」其實還淨虧了 +147 kJ/mol！既然晶格能無法直接拿溫度計在實驗室量出來，德國化學家波恩與哈伯便利用<strong>黑斯定律（Hess's Law）</strong>，把形成晶體拆成五個能量階梯，揭開離子固體穩定存在的真正秘密。
    </div>

    <!-- Preset buttons -->
    <div class="mt-4 flex flex-wrap gap-2">
      <UButton
        v-for="p in BORN_HABER_PRESETS"
        :key="p.id"
        size="xs"
        :color="activePresetId === p.id ? (p.isHypothetical ? 'error' : 'primary') : 'neutral'"
        :variant="activePresetId === p.id ? 'solid' : 'soft'"
        @click="selectPreset(p.id)"
      >
        {{ p.formula }} · {{ p.nameZh }}
      </UButton>
    </div>

    <div class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <!-- Energy Ladder SVG -->
      <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span class="text-xs font-semibold text-slate-700 dark:text-stone-300">
            逐步展開熱化學路徑（第 1–{{ visibleStepCount }} 步）
          </span>
          <span class="text-xs font-bold text-teal-700 dark:text-teal-300">
            {{ visibleStepCount }} / 5 步
          </span>
        </div>
        <input
          v-model.number="visibleStepCount"
          type="range"
          min="1"
          max="5"
          step="1"
          class="chem-slider mb-3"
          @input="handleStepChange"
        >

        <svg viewBox="0 0 440 270" class="w-full h-auto max-w-full select-none" aria-label="波恩哈伯循環能階圖">
          <!-- Baseline elements = 0 kJ -->
          <line
            x1="44"
            :y1="svgLevels.zeroY"
            x2="424"
            :y2="svgLevels.zeroY"
            stroke="var(--chem-svg-axis)"
            stroke-width="1.2"
            stroke-dasharray="4 4"
          />
          <text x="40" :y="svgLevels.zeroY + 4" text-anchor="end" font-size="10" fill="var(--chem-svg-muted)">
            0 kJ
          </text>

          <!-- Step bars & arrows -->
          <g v-for="(step, idx) in preset.steps" :key="step.id">
            <g v-if="idx < visibleStepCount">
              <!-- Vertical arrow from level[idx] to level[idx+1] -->
              <line
                :x1="74 + idx * 66"
                :y1="svgLevels.points[idx]!.y"
                :x2="74 + idx * 66"
                :y2="svgLevels.points[idx + 1]!.y"
                :stroke="step.type === 'endothermic' ? '#e11d48' : '#0d9488'"
                stroke-width="3.5"
                stroke-linecap="round"
              />
              <!-- Level horizontal shelf -->
              <line
                :x1="56 + idx * 66"
                :y1="svgLevels.points[idx + 1]!.y"
                :x2="96 + idx * 66"
                :y2="svgLevels.points[idx + 1]!.y"
                stroke="var(--chem-svg-text)"
                stroke-width="2"
              />
              <!-- Arrowhead -->
              <circle
                :cx="74 + idx * 66"
                :cy="svgLevels.points[idx + 1]!.y"
                r="4"
                :fill="step.type === 'endothermic' ? '#e11d48' : '#0d9488'"
              />
              <!-- Value label -->
              <text
                :x="74 + idx * 66"
                :y="(svgLevels.points[idx]!.y + svgLevels.points[idx + 1]!.y) / 2"
                text-anchor="middle"
                font-size="11"
                font-weight="700"
                :fill="step.type === 'endothermic' ? 'var(--chem-svg-rose-text)' : 'var(--chem-svg-teal-text)'"
              >
                {{ step.deltaHKJ > 0 ? `+${step.deltaHKJ}` : step.deltaHKJ }}
              </text>
              <text
                :x="74 + idx * 66"
                y="260"
                text-anchor="middle"
                font-size="10"
                fill="var(--chem-svg-muted)"
              >
                步驟 {{ idx + 1 }}
              </text>
            </g>
          </g>

          <!-- Net ΔHf arrow when all 5 steps shown -->
          <g v-if="visibleStepCount === 5">
            <line
              x1="400"
              :y1="svgLevels.zeroY"
              x2="400"
              :y2="svgLevels.points[5]!.y"
              :stroke="analysis.netFormationKJ < 0 ? '#059669' : '#e11d48'"
              stroke-width="4"
              stroke-dasharray="5 3"
            />
            <circle
              cx="400"
              :cy="svgLevels.points[5]!.y"
              r="4.5"
              :fill="analysis.netFormationKJ < 0 ? '#059669' : '#e11d48'"
            />
            <text
              x="400"
              :y="svgLevels.points[5]!.y + (analysis.netFormationKJ < 0 ? 15 : -9)"
              text-anchor="middle"
              font-size="11"
              font-weight="800"
              :fill="analysis.netFormationKJ < 0 ? 'var(--chem-svg-emerald-text)' : 'var(--chem-svg-rose-text)'"
            >
              ΔH°f = {{ analysis.netFormationKJ > 0 ? `+${analysis.netFormationKJ}` : analysis.netFormationKJ }}
            </text>
          </g>
        </svg>
      </div>

      <!-- Step breakdown table + KPI -->
      <div class="lg:col-span-5 min-w-0 space-y-3">
        <div class="grid grid-cols-2 gap-2.5">
          <div class="rounded-xl border border-rose-200 dark:border-rose-800/70 bg-rose-50/50 dark:bg-rose-950/30 p-3">
            <div class="text-[11px] text-rose-700 dark:text-rose-300">吸熱步驟總計（向上）</div>
            <div class="text-base font-bold text-rose-800 dark:text-rose-200">
              +{{ analysis.totalEndothermicKJ }} kJ/mol
            </div>
          </div>
          <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/30 p-3">
            <div class="text-[11px] text-teal-700 dark:text-teal-300">放熱步驟總計（向下）</div>
            <div class="text-base font-bold text-teal-800 dark:text-teal-200">
              {{ analysis.totalExothermicKJ }} kJ/mol
            </div>
          </div>
        </div>

        <div class="w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
          <table class="w-full text-xs text-left">
            <thead class="bg-stone-100 dark:bg-stone-800 text-slate-700 dark:text-stone-300">
              <tr>
                <th class="px-3 py-2 font-semibold">步驟與反應式</th>
                <th class="px-3 py-2 font-semibold text-right">ΔH (kJ/mol)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-200 dark:divide-stone-800">
              <tr
                v-for="(s, idx) in preset.steps"
                :key="s.id"
                :class="idx < visibleStepCount ? 'opacity-100' : 'opacity-35'"
              >
                <td class="px-3 py-2">
                  <div class="font-semibold text-slate-800 dark:text-stone-200">{{ idx + 1 }}. {{ s.labelZh }}</div>
                  <div class="font-mono text-[11px] text-slate-500 dark:text-stone-400">{{ s.equation }}</div>
                </td>
                <td
                  class="px-3 py-2 text-right font-mono font-bold whitespace-nowrap"
                  :class="s.deltaHKJ > 0 ? 'text-rose-600 dark:text-rose-400' : 'text-teal-600 dark:text-teal-400'"
                >
                  {{ s.deltaHKJ > 0 ? `+${s.deltaHKJ}` : s.deltaHKJ }}
                </td>
              </tr>
              <tr class="bg-stone-50 dark:bg-stone-800/70 font-bold">
                <td class="px-3 py-2 text-slate-900 dark:text-stone-100">淨生成焓 ΔH°f</td>
                <td
                  class="px-3 py-2 text-right font-mono"
                  :class="analysis.netFormationKJ < 0 ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'"
                >
                  {{ analysis.netFormationKJ > 0 ? `+${analysis.netFormationKJ}` : analysis.netFormationKJ }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <UAlert
          :color="preset.isHypothetical ? 'error' : 'success'"
          variant="subtle"
          :icon="preset.isHypothetical ? 'i-lucide-alert-triangle' : 'i-lucide-check-circle-2'"
          :title="preset.isHypothetical ? '熱力學禁止：為何自然界沒有 NaCl₂？' : '晶格能是離子化合物穩定的最大功臣'"
          :description="preset.summaryZh"
        />
      </div>
    </div>
  </section>
</template>
