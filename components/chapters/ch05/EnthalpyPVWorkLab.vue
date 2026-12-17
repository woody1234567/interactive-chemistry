<script setup lang="ts">
import { computed, ref } from 'vue'
import { calcEnthalpyAndInternalEnergy, calcPVWork } from '~/utils/ch05Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const mode = ref<'constant-pressure' | 'constant-volume'>('constant-pressure')
const pressureKPa = ref(136.8)
const initialVolL = ref(0.25)
const finalVolL = ref(0.98)
const heatInputJ = ref(490)

const pvWork = computed(() => calcPVWork(pressureKPa.value, initialVolL.value, finalVolL.value))
const thermo = computed(() =>
  calcEnthalpyAndInternalEnergy(
    heatInputJ.value,
    pressureKPa.value,
    initialVolL.value,
    finalVolL.value,
    mode.value
  )
)

function applyPreset(
  nextMode: 'constant-pressure' | 'constant-volume',
  p: number,
  v1: number,
  v2: number,
  q: number
) {
  mode.value = nextMode
  pressureKPa.value = p
  initialVolL.value = v1
  finalVolL.value = v2
  heatInputJ.value = q
  emit('complete')
}

function resetDefaults() {
  applyPreset('constant-pressure', 136.8, 0.25, 0.98, 490)
}

// Piston SVG Y coordinate (lower volume = lower piston = higher Y)
const pistonY = computed(() => {
  const effectiveV = mode.value === 'constant-volume' ? initialVolL.value : finalVolL.value
  const ratio = Math.min(Math.max(effectiveV / 2.0, 0.1), 0.95)
  return 185 - ratio * 115
})
</script>

<template>
  <section
    id="sec-enthalpy-pv"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <span class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          定壓熱力學 · 焓與氣體膨脹功
        </span>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          焓（Enthalpy）與壓力–體積功（P–V Work）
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
        背景故事 · 鐵軌焊接的鋁熱反應與敞口燒杯
      </div>
      無論是焊接鐵軌的鋁熱反應（2 Al + Fe₂O₃ → Al₂O₃ + 2 Fe）、湖水蒸發，還是燒杯裡鋅片與鹽酸產生氫氣，幾乎所有日常化學變化都在<strong>固定大氣壓</strong>下進行。當氣體膨脹推開大氣時，系統會做<strong>壓力–體積功（w = −PΔV）</strong>。為了直接追蹤定壓下的熱量流動，化學家定義了新的狀態函數——<strong>焓（H = E + PV）</strong>，在定壓下 <strong>ΔH = q<sub>P</sub></strong>！
    </div>

    <div class="mt-4 flex flex-wrap gap-2">
      <UButton
        size="xs"
        :variant="mode === 'constant-pressure' ? 'solid' : 'soft'"
        color="primary"
        @click="mode = 'constant-pressure'; emit('complete')"
      >
        可動活塞（定壓：ΔH = q_P）
      </UButton>
      <UButton
        size="xs"
        :variant="mode === 'constant-volume' ? 'solid' : 'soft'"
        color="secondary"
        @click="mode = 'constant-volume'; emit('complete')"
      >
        鎖定活塞（定容：ΔE = q_V）
      </UButton>
      <UButton
        size="xs"
        variant="soft"
        color="neutral"
        @click="applyPreset('constant-pressure', 136.8, 0.25, 0.98, 490)"
      >
        膨脹範例（0.25 → 0.98 L）
      </UButton>
      <UButton
        size="xs"
        variant="soft"
        color="neutral"
        @click="applyPreset('constant-pressure', 99.8, 1.55, 0.85, -300)"
      >
        壓縮範例（1.55 → 0.85 L）
      </UButton>
    </div>

    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <!-- Controls -->
      <div class="lg:col-span-6 min-w-0 space-y-4">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3.5">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-stone-200 mb-1">
              <span>外界壓力 P</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ pressureKPa.toFixed(1) }} kPa</span>
            </div>
            <input
              v-model.number="pressureKPa"
              type="range"
              min="50"
              max="200"
              step="0.2"
              class="chem-slider"
              @input="emit('complete')"
            >
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <div class="flex items-center justify-between text-xs font-medium text-slate-700 dark:text-stone-200 mb-1">
                <span>初體積 V₁</span>
                <span class="font-mono font-bold">{{ initialVolL.toFixed(2) }} L</span>
              </div>
              <input
                v-model.number="initialVolL"
                type="range"
                min="0.2"
                max="1.8"
                step="0.01"
                class="chem-slider"
                @input="emit('complete')"
              >
            </div>
            <div>
              <div class="flex items-center justify-between text-xs font-medium text-slate-700 dark:text-stone-200 mb-1">
                <span>末體積 V₂</span>
                <span class="font-mono font-bold">{{ (mode === 'constant-volume' ? initialVolL : finalVolL).toFixed(2) }} L</span>
              </div>
              <input
                v-model.number="finalVolL"
                type="range"
                min="0.2"
                max="1.8"
                step="0.01"
                :disabled="mode === 'constant-volume'"
                class="chem-slider-amber disabled:opacity-40"
                @input="emit('complete')"
              >
            </div>
          </div>

          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-stone-200 mb-1">
              <span>傳入系統的熱量 q</span>
              <span class="font-mono font-bold" :class="heatInputJ >= 0 ? 'text-teal-700 dark:text-teal-300' : 'text-rose-700 dark:text-rose-400'">
                {{ heatInputJ > 0 ? `+${heatInputJ}` : heatInputJ }} J
              </span>
            </div>
            <input
              v-model.number="heatInputJ"
              type="range"
              min="-1000"
              max="1000"
              step="10"
              class="chem-slider"
              @input="emit('complete')"
            >
          </div>
        </div>

        <!-- Calculated KPIs -->
        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">體積功 w = −PΔV</div>
            <div class="mt-1 font-mono text-base font-bold text-amber-700 dark:text-amber-300">
              {{ thermo.wJ > 0 ? `+${thermo.wJ.toFixed(1)}` : thermo.wJ.toFixed(1) }} J
            </div>
            <div class="text-xs text-slate-500 dark:text-stone-400">1 L·kPa = 1 J</div>
          </div>
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">ΔE 與 ΔH 對照</div>
            <div class="mt-1 font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-stone-100">
              ΔE = {{ thermo.deltaEJ.toFixed(1) }} J
            </div>
            <div class="font-mono text-xs sm:text-sm font-bold text-teal-700 dark:text-teal-300">
              ΔH = {{ thermo.deltaHJ.toFixed(1) }} J
            </div>
          </div>
        </div>
      </div>

      <!-- Cylinder Piston SVG -->
      <div class="lg:col-span-6 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 360 230" class="w-full h-auto max-w-full select-none">
            <!-- Cylinder Walls -->
            <rect x="105" y="40" width="150" height="160" fill="none" stroke="var(--chem-svg-axis)" stroke-width="3" />
            <!-- Gas region -->
            <rect
              x="107"
              :y="pistonY + 14"
              width="146"
              :height="Math.max(8, 198 - (pistonY + 14))"
              fill="var(--chem-svg-area-teal)"
              opacity="0.7"
            />
            <!-- Piston head -->
            <rect
              x="107"
              :y="pistonY"
              width="146"
              height="14"
              rx="2"
              fill="var(--chem-svg-axis)"
            />
            <!-- Piston rod -->
            <rect
              x="174"
              y="18"
              width="12"
              :height="Math.max(10, pistonY - 18)"
              fill="var(--chem-svg-muted-slate)"
            />

            <!-- Lock pins if constant-volume -->
            <g v-if="mode === 'constant-volume'">
              <rect x="92" :y="pistonY + 3" width="15" height="8" rx="2" fill="#d97706" />
              <rect x="253" :y="pistonY + 3" width="15" height="8" rx="2" fill="#d97706" />
              <text x="276" :y="pistonY + 11" fill="var(--chem-svg-amber-text)" font-size="11" font-weight="700">
                插銷鎖定
              </text>
            </g>

            <!-- Labels -->
            <text x="180" :y="Math.min(186, pistonY + 46)" text-anchor="middle" fill="var(--chem-svg-teal-text)" font-size="12" font-weight="700">
              V = {{ (mode === 'constant-volume' ? initialVolL : finalVolL).toFixed(2) }} L
            </text>
            <text x="180" y="218" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11" font-weight="600">
              {{
                mode === 'constant-volume'
                  ? '定容（ΔV = 0）：沒有體積功，所有熱量都改變內能 ΔE = q_V'
                  : pvWork.direction === 'expansion'
                    ? '氣體膨脹（ΔV > 0）：系統對外做功（w < 0）'
                    : pvWork.direction === 'compression'
                      ? '氣體壓縮（ΔV < 0）：外界對系統做功（w > 0）'
                      : '體積未變（ΔV = 0）：w = 0'
              }}
            </text>
          </svg>
        </div>
      </div>
    </div>
  </section>
</template>
