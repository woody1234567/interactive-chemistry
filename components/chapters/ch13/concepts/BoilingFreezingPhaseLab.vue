<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  SOLVENT_COLLIGATIVE_CONSTANTS,
  VANT_HOFF_DATA,
  calculateBoilingFreezingPoints
} from '~/utils/ch13Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeTab = ref<string>('phase')
const selectedSolventId = ref<string>('water')
const molality = ref<number>(5.37) // Default: 25% ethylene glycol antifreeze
const vantHoffI = ref<number>(1)

const solvent = computed(
  () => SOLVENT_COLLIGATIVE_CONSTANTS.find((s) => s.id === selectedSolventId.value) ?? SOLVENT_COLLIGATIVE_CONSTANTS[0]!
)

const bfResult = computed(() =>
  calculateBoilingFreezingPoints(solvent.value, molality.value, vantHoffI.value)
)

// Visual phase diagram shift (proportional to i * m, clamped cleanly)
const shiftPx = computed(() => Math.min(34, Math.max(4, molality.value * vantHoffI.value * 4.2)))

const tabItems = [
  { label: '相圖位移與沸點／凝固點', value: 'phase', icon: 'i-lucide-thermometer' },
  { label: '真實電解質與離子對效應', value: 'vanthoff', icon: 'i-lucide-atom' }
]

function loadAntifreeze() {
  selectedSolventId.value = 'water'
  molality.value = 5.37
  vantHoffI.value = 1
  emit('complete')
}

function loadRoadSalt() {
  selectedSolventId.value = 'water'
  molality.value = 2.0
  vantHoffI.value = 3
  emit('complete')
}
</script>

<template>
  <section
    id="sec-boiling-freezing"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          依數性質（二）· 沸點上升、凝固點下降與凡特荷夫因子
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          相圖位移、防凍除冰與離子對（Ion Pair）效應
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        @click="loadAntifreeze"
      >
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 為什麼汽車水箱要加防凍液，冬天結冰路面要撒氯化鈣？
      </div>
      純水在 0 °C 結冰、100 °C 沸騰，但在酷寒冬季水箱結冰膨脹會撐裂引擎，盛夏又可能過熱沸騰。加入乙二醇（非揮發性溶質）使溶液蒸氣壓曲線整體向下移動——不僅把凝固點往下拉（<strong>ΔT<sub>f</sub> = −iK<sub>f</sub>m</strong>），也同時把正常沸點往上推（<strong>ΔT<sub>b</sub> = iK<sub>b</sub>m</strong>），讓液態工作區間大幅變寬！而氯化鈣（CaCl<sub>2</sub>）每莫耳可解離出 3 莫耳離子（i ≈ 3），除冰效率更勝一般食鹽。
    </div>

    <div class="mt-4">
      <UTabs
        v-model="activeTab"
        :items="tabItems"
        color="primary"
        @update:model-value="emit('complete')"
      />
    </div>

    <!-- Tab 1: Phase Diagram Shift & Boiling/Freezing Calculator -->
    <div v-if="activeTab === 'phase'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="flex flex-wrap gap-2">
          <UButton size="xs" variant="soft" color="primary" @click="loadAntifreeze">
            25% 乙二醇防凍液（m=5.37, i=1）
          </UButton>
          <UButton size="xs" variant="soft" color="warning" @click="loadRoadSalt">
            除冰鹽 CaCl₂（m=2.0, i=3）
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3">
          <div>
            <div class="text-xs font-semibold text-slate-600 dark:text-stone-400 mb-1.5">選擇溶劑（含不同 K<sub>b</sub> 與 K<sub>f</sub> 常數）</div>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                v-for="s in SOLVENT_COLLIGATIVE_CONSTANTS"
                :key="s.id"
                size="xs"
                :variant="selectedSolventId === s.id ? 'solid' : 'soft'"
                :color="selectedSolventId === s.id ? 'primary' : 'neutral'"
                @click="selectedSolventId = s.id; emit('complete')"
              >
                {{ s.nameZh }} ({{ s.formula }})
              </UButton>
            </div>
          </div>

          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-700 dark:text-stone-300 mb-1">
              <span>重量莫耳濃度 m（mol/kg 溶劑）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-400">{{ molality.toFixed(2) }} m</span>
            </div>
            <input
              v-model.number="molality"
              type="range"
              min="0"
              max="6"
              step="0.1"
              class="chem-slider"
              @input="emit('complete')"
            >
          </div>

          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-700 dark:text-stone-300 mb-1">
              <span>理想凡特荷夫因子 i（解離粒子數）</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-400">i = {{ vantHoffI }}</span>
            </div>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                size="xs"
                :variant="vantHoffI === 1 ? 'solid' : 'soft'"
                :color="vantHoffI === 1 ? 'primary' : 'neutral'"
                @click="vantHoffI = 1; emit('complete')"
              >
                i = 1（非電解質）
              </UButton>
              <UButton
                size="xs"
                :variant="vantHoffI === 2 ? 'solid' : 'soft'"
                :color="vantHoffI === 2 ? 'primary' : 'neutral'"
                @click="vantHoffI = 2; emit('complete')"
              >
                i = 2（NaCl）
              </UButton>
              <UButton
                size="xs"
                :variant="vantHoffI === 3 ? 'solid' : 'soft'"
                :color="vantHoffI === 3 ? 'primary' : 'neutral'"
                @click="vantHoffI = 3; emit('complete')"
              >
                i = 3（CaCl₂）
              </UButton>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-sky-200 dark:border-sky-800/70 bg-sky-50/50 dark:bg-sky-950/30 p-3">
            <div class="text-xs text-sky-800 dark:text-sky-300">溶液凝固點 T<sub>f</sub></div>
            <div class="font-mono text-lg font-bold text-sky-700 dark:text-sky-300 mt-0.5">
              {{ bfResult.tfSolutionC.toFixed(1) }} °C
            </div>
            <div class="text-xs text-slate-500 dark:text-stone-400">
              ΔT<sub>f</sub> = {{ bfResult.deltaTfC.toFixed(2) }} °C（K<sub>f</sub>={{ solvent.kfCPerM }}）
            </div>
          </div>
          <div class="rounded-xl border border-rose-200 dark:border-rose-800/70 bg-rose-50/50 dark:bg-rose-950/30 p-3">
            <div class="text-xs text-rose-800 dark:text-rose-300">溶液沸點 T<sub>b</sub></div>
            <div class="font-mono text-lg font-bold text-rose-700 dark:text-rose-300 mt-0.5">
              {{ bfResult.tbSolutionC.toFixed(1) }} °C
            </div>
            <div class="text-xs text-slate-500 dark:text-stone-400">
              ΔT<sub>b</sub> = +{{ bfResult.deltaTbC.toFixed(2) }} °C（K<sub>b</sub>={{ solvent.kbCPerM }}）
            </div>
          </div>
        </div>
      </div>

      <!-- SVG Phase Diagram Shift -->
      <div class="lg:col-span-7 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-300 mb-2">
            純溶劑（灰虛線）vs. 溶液（藍實線）相圖邊界位移示意圖
          </div>
          <svg viewBox="0 0 420 245" class="w-full h-auto max-w-full select-none" role="img" aria-label="溶液相圖沸點上升與凝固點下降示意圖">
            <!-- Axes -->
            <line x1="46" y1="210" x2="396" y2="210" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line x1="46" y1="20" x2="46" y2="210" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <text x="220" y="236" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">
              溫度 Temperature (T)
            </text>
            <text x="16" y="115" transform="rotate(-90 16 115)" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">
              壓力 Pressure (P)
            </text>

            <!-- 101.3 kPa (1 atm) reference line -->
            <line x1="46" y1="74" x2="390" y2="74" stroke="var(--chem-svg-muted)" stroke-width="1.2" stroke-dasharray="4 3" />
            <text x="52" y="68" font-size="10" font-weight="600" fill="var(--chem-svg-muted)">101.3 kPa (1 atm)</text>

            <!-- Phase labels -->
            <text x="86" y="112" font-size="12" font-weight="700" fill="var(--chem-svg-muted)">固相 Solid</text>
            <text x="206" y="54" font-size="12" font-weight="700" fill="var(--chem-svg-teal-text)">液相 Liquid（區間擴大）</text>
            <text x="320" y="176" font-size="12" font-weight="700" fill="var(--chem-svg-amber-text)">氣相 Gas</text>

            <!-- Pure solvent curves (dashed) -->
            <!-- Sublimation curve -->
            <path d="M 60 198 Q 112 178 154 152" fill="none" stroke="var(--chem-svg-axis)" stroke-width="2" />
            <!-- Pure solid-liquid line -->
            <line x1="154" y1="152" x2="150" y2="28" stroke="var(--chem-svg-axis)" stroke-width="1.8" stroke-dasharray="5 3" />
            <!-- Pure liquid-gas curve -->
            <path d="M 154 152 Q 248 134 316 32" fill="none" stroke="var(--chem-svg-axis)" stroke-width="1.8" stroke-dasharray="5 3" />

            <!-- Solution curves (shifted downward/leftward for Tf, rightward for Tb) -->
            <!-- Solution triple point moved along sublimation curve -->
            <line
              :x1="154 - shiftPx * 0.85"
              :y1="152 + shiftPx * 0.45"
              :x2="150 - shiftPx * 0.85"
              y2="28"
              stroke="#0284c7"
              stroke-width="2.6"
            />
            <path
              :d="`M ${(154 - shiftPx * 0.85).toFixed(1)} ${(152 + shiftPx * 0.45).toFixed(1)} Q ${(260 + shiftPx * 0.3).toFixed(1)} ${(146 + shiftPx * 0.35).toFixed(1)} ${(336 + shiftPx * 0.7).toFixed(1)} 32`"
              fill="none"
              stroke="#0d9488"
              stroke-width="2.6"
            />

            <!-- ΔTf indicator at 101.3 kPa -->
            <line :x1="152 - shiftPx * 0.85" y1="74" :x2="152 - shiftPx * 0.85" y2="210" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="3 2" />
            <line x1="152" y1="74" x2="152" y2="210" stroke="var(--chem-svg-muted)" stroke-width="1" stroke-dasharray="3 2" />
            <text :x="148 - shiftPx * 0.45" y="203" text-anchor="middle" font-size="10" font-weight="700" fill="var(--chem-svg-sky-text)">
              ←ΔTf
            </text>

            <!-- ΔTb indicator at 101.3 kPa -->
            <line x1="286" y1="74" x2="286" y2="210" stroke="var(--chem-svg-muted)" stroke-width="1" stroke-dasharray="3 2" />
            <line :x1="286 + shiftPx * 0.75" y1="74" :x2="286 + shiftPx * 0.75" y2="210" stroke="#e11d48" stroke-width="1.2" stroke-dasharray="3 2" />
            <text :x="292 + shiftPx * 0.38" y="203" text-anchor="middle" font-size="10" font-weight="700" fill="var(--chem-svg-rose-text)">
              ΔTb→
            </text>
          </svg>
          <div class="mt-2 text-xs text-slate-600 dark:text-stone-400">
            液態溫度寬度由純溶劑的 <strong>{{ bfResult.liquidRangePureC.toFixed(1) }} °C</strong> 擴大為溶液的 <strong class="text-teal-700 dark:text-teal-400">{{ bfResult.liquidRangeSolutionC.toFixed(1) }} °C</strong>。
          </div>
        </div>
      </div>
    </div>

    <!-- Tab 2: Real Electrolytes & Ion Pairing -->
    <div v-else class="mt-4 space-y-4">
      <div class="w-full overflow-x-auto">
        <table class="w-full text-left text-xs border-collapse">
          <thead>
            <tr class="border-b border-stone-200 dark:border-stone-700 text-slate-500 dark:text-stone-400">
              <th class="py-2 pr-3 font-semibold">溶質</th>
              <th class="py-2 px-2 font-semibold">離子電荷</th>
              <th class="py-2 px-2 font-semibold font-mono">0.100 m 實測 i</th>
              <th class="py-2 px-2 font-semibold font-mono">0.0100 m 實測 i</th>
              <th class="py-2 px-2 font-semibold font-mono">0.00100 m 實測 i</th>
              <th class="py-2 pl-2 font-semibold font-mono">理想極限值 i</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="row in VANT_HOFF_DATA"
              :key="row.id"
              class="border-b border-stone-100 dark:border-stone-800 hover:bg-stone-50 dark:hover:bg-stone-800/50"
            >
              <td class="py-2.5 pr-3 font-medium text-slate-900 dark:text-stone-100 whitespace-nowrap">
                {{ row.nameZh }} <span class="font-mono text-slate-500 dark:text-stone-400">{{ row.formula }}</span>
              </td>
              <td class="py-2.5 px-2 text-slate-600 dark:text-stone-400 whitespace-nowrap">{{ row.ionCharges }}</td>
              <td class="py-2.5 px-2 font-mono font-bold text-amber-700 dark:text-amber-400">{{ row.i0100.toFixed(2) }}</td>
              <td class="py-2.5 px-2 font-mono text-slate-800 dark:text-stone-200">{{ row.i0010.toFixed(2) }}</td>
              <td class="py-2.5 px-2 font-mono text-teal-700 dark:text-teal-400">{{ row.i0001.toFixed(2) }}</td>
              <td class="py-2.5 pl-2 font-mono font-bold text-slate-900 dark:text-stone-100">{{ row.iExpected.toFixed(2) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <UAlert
        color="warning"
        variant="soft"
        icon="i-lucide-magnet"
        title="為什麼強電解質實測的 i 值總是略小於理想值？"
        description="帶異性電荷的離子在溶液中運動時，會因靜電吸引短暫黏在一起形成『離子對（Ion Pair）』，使獨立粒子總數略減。規律有二：(1) 溶液越稀釋，離子相距越遠，i 越接近理想值；(2) 離子電荷越高（如 Mg²⁺/SO₄²⁻），靜電吸引越強，偏離理想值越嚴重！"
      />
    </div>
  </section>
</template>
