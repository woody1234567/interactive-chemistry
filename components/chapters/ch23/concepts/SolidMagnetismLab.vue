<script setup lang="ts">
import {
  MAGNETISM_TYPES,
  getMagneticSpinGrid,
  type MagnetismType
} from '~/utils/ch23Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const magType = ref<MagnetismType>('ferromagnetic')
const fieldOn = ref(false)
const tempC = ref(25)

const typeList: MagnetismType[] = [
  'diamagnetic',
  'paramagnetic',
  'ferromagnetic',
  'antiferromagnetic',
  'ferrimagnetic'
]

const info = computed(() => MAGNETISM_TYPES[magType.value])
const grid = computed(() => getMagneticSpinGrid(magType.value, fieldOn.value, tempC.value))

function chooseType(t: MagnetismType) {
  magType.value = t
  if (t === 'antiferromagnetic') tempC.value = -200
  else tempC.value = 25
  emit('complete')
}

function toggleField() {
  fieldOn.value = !fieldOn.value
  emit('complete')
}

function onTempInput(val: string | number) {
  tempC.value = Number(val)
  emit('complete')
}

function resetLab() {
  magType.value = 'ferromagnetic'
  fieldOn.value = false
  tempC.value = 25
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="primary" variant="subtle" size="xs">23-2</UBadge>
          <h2 class="text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
            固體磁性與居禮溫度模擬器
          </h2>
        </div>
        <p class="mt-1 text-xs text-slate-500 sm:text-sm dark:text-stone-400">
          Magnetism in Transition Metals &amp; Curie / Néel Temperature
        </p>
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

    <div class="rounded-xl border-l-4 border-teal-400 bg-teal-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-teal-950/35 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
        背景故事 · 遇到打火機就掉落的鎳迴紋針
      </div>
      把兩支鎳製迴紋針吸在永久磁鐵底下，接著用打火機加熱其中一支超過 354 °C，它竟然瞬間掙脫磁鐵掉落下來！原來這不是金屬融化，而是高溫打亂了電子自旋的團隊排列。試著切換五種磁性材料並調整溫度與外加磁場觀察微觀自旋。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="t in typeList"
        :key="t"
        size="xs"
        :color="magType === t ? 'primary' : 'neutral'"
        :variant="magType === t ? 'solid' : 'outline'"
        @click="chooseType(t)"
      >
        {{ MAGNETISM_TYPES[t].labelZh }}
      </UButton>
    </div>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <!-- Spin Lattice SVG -->
      <div class="min-w-0 rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 lg:col-span-7 dark:border-stone-800 dark:bg-stone-800/40">
        <div class="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span class="font-bold text-slate-800 dark:text-stone-200">
            微觀自旋陣列：{{ grid.effectivePhaseZh }}
          </span>
          <UBadge :color="fieldOn ? 'secondary' : 'neutral'" variant="soft" size="xs">
            外加磁場 B：{{ fieldOn ? '開啟（↑）' : '關閉' }}
          </UBadge>
        </div>

        <svg viewBox="0 0 400 220" class="h-auto w-full max-w-full select-none" role="img" aria-label="五種固體磁性微觀自旋排列示意圖">
          <!-- External field indicator -->
          <g v-if="fieldOn">
            <rect x="8" y="8" width="384" height="204" rx="14" fill="var(--chem-svg-area-amber)" fill-opacity="0.22" stroke="#d97706" stroke-dasharray="6 4" />
            <text x="200" y="24" text-anchor="middle" font-size="11" font-weight="bold" fill="var(--chem-svg-amber-text)">
              ↑↑↑ 外加磁場方向（B field） ↑↑↑
            </text>
          </g>

          <g v-for="cell in grid.cells" :key="`${cell.row}-${cell.col}`">
            <circle
              :cx="74 + cell.col * 84"
              :cy="58 + cell.row * 58"
              r="22"
              fill="var(--chem-svg-surface)"
              :stroke="grid.isAboveCritical ? '#d97706' : (cell.paired ? '#64748b' : '#0d9488')"
              stroke-width="1.8"
            />
            <!-- Paired electrons for diamagnetic -->
            <g v-if="cell.paired">
              <text
                :x="74 + cell.col * 84"
                :y="63 + cell.row * 58"
                text-anchor="middle"
                font-size="15"
                font-weight="bold"
                fill="var(--chem-svg-muted)"
              >
                ↑↓
              </text>
            </g>
            <!-- Single spin arrow -->
            <g v-else :transform="`translate(${74 + cell.col * 84}, ${58 + cell.row * 58}) rotate(${cell.angleDeg})`">
              <line
                x1="0"
                :y1="14 * cell.magnitude"
                x2="0"
                :y2="-12 * cell.magnitude"
                :stroke="cell.angleDeg === 180 ? '#e11d48' : (grid.isAboveCritical ? '#d97706' : '#0d9488')"
                stroke-width="3"
                stroke-linecap="round"
              />
              <polygon
                :points="`0,${-17 * cell.magnitude} -5,${-8 * cell.magnitude} 5,${-8 * cell.magnitude}`"
                :fill="cell.angleDeg === 180 ? '#e11d48' : (grid.isAboveCritical ? '#d97706' : '#0d9488')"
              />
            </g>
          </g>
        </svg>
      </div>

      <!-- Controls & Metrics -->
      <div class="min-w-0 space-y-4 lg:col-span-5">
        <div class="rounded-xl border border-stone-200 bg-stone-50/60 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-3">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-bold text-slate-800 dark:text-stone-200">實驗控制</span>
            <UButton
              size="xs"
              :color="fieldOn ? 'secondary' : 'primary'"
              :variant="fieldOn ? 'solid' : 'outline'"
              :icon="fieldOn ? 'i-lucide-magnet' : 'i-lucide-circle-off'"
              @click="toggleField"
            >
              {{ fieldOn ? '關閉外加磁場' : '開啟外加磁場' }}
            </UButton>
          </div>

          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="text-slate-600 dark:text-stone-400">樣品溫度（Temperature）</span>
              <span class="font-mono font-bold text-slate-900 dark:text-stone-100">{{ tempC }} °C</span>
            </div>
            <input
              type="range"
              class="chem-slider-amber"
              :min="-220"
              :max="700"
              :step="5"
              :value="tempC"
              @input="onTempInput(($event.target as HTMLInputElement).value)"
            >
            <div class="flex justify-between text-[11px] text-slate-500 dark:text-stone-400">
              <span>−220 °C</span>
              <span>25 °C</span>
              <span>700 °C</span>
            </div>
            <div v-if="info.criticalLabel" class="rounded-lg bg-amber-50 p-2 text-xs text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
              臨界轉變點：<strong>{{ info.criticalLabel }}</strong>
              <span v-if="grid.isAboveCritical" class="ml-1 font-bold text-rose-600 dark:text-rose-400">（已超過！）</span>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3 text-xs">
          <div class="rounded-xl border border-stone-200 bg-white p-3 dark:border-stone-800 dark:bg-stone-900">
            <div class="text-slate-500 dark:text-stone-400">淨磁矩相對強度</div>
            <div class="mt-1 text-lg font-extrabold text-teal-700 dark:text-teal-300">
              {{ grid.netMomentPercent }}%
            </div>
          </div>
          <div class="rounded-xl border border-stone-200 bg-white p-3 dark:border-stone-800 dark:bg-stone-900">
            <div class="text-slate-500 dark:text-stone-400">磁場響應</div>
            <div class="mt-1 font-bold leading-snug text-slate-800 dark:text-stone-200">
              {{ info.fieldResponse }}
            </div>
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 bg-stone-50/60 p-3.5 text-xs leading-relaxed text-slate-700 dark:border-stone-800 dark:bg-stone-800/40 dark:text-stone-300 space-y-1.5">
          <div><strong>原理：</strong>{{ info.summaryZh }}</div>
          <div><strong>代表物質：</strong>{{ info.examples }}</div>
        </div>
      </div>
    </div>
  </section>
</template>
