<script setup lang="ts">
import { VOLTAIC_CELL_PRESETS } from '~/utils/ch20Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedCellId = ref(VOLTAIC_CELL_PRESETS[0]!.id)
const switchClosed = ref(true)
const saltBridgeInserted = ref(true)
const interacted = ref(false)

const cell = computed(
  () => VOLTAIC_CELL_PRESETS.find((c) => c.id === selectedCellId.value) ?? VOLTAIC_CELL_PRESETS[0]!
)

const isOperating = computed(() => switchClosed.value && saltBridgeInserted.value)
const displayedVoltage = computed(() => (isOperating.value ? cell.value.standardE0.toFixed(2) : '0.00'))

function selectCell(id: string) {
  selectedCellId.value = id
  markInteracted()
}

function toggleSwitch() {
  switchClosed.value = !switchClosed.value
  markInteracted()
}

function toggleSaltBridge() {
  saltBridgeInserted.value = !saltBridgeInserted.value
  markInteracted()
}

function markInteracted() {
  if (!interacted.value) {
    interacted.value = true
    emit('complete')
  }
}

function resetDefaults() {
  selectedCellId.value = VOLTAIC_CELL_PRESETS[0]!.id
  switchClosed.value = true
  saltBridgeInserted.value = true
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <!-- Header -->
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="primary" variant="subtle" size="xs">20-3 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">Voltaic (Galvanic) Cell</span>
        </div>
        <h2 class="mt-1 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
          伏打電池構造與鹽橋離子遷移模擬器
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        class="self-start sm:self-auto"
        @click="resetDefaults"
      >
        重設預設值
      </UButton>
    </div>

    <!-- Self-contained Background Story -->
    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-amber-950/30 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 為什麼把鋅片直接丟進硫酸銅裡卻點不亮燈泡？
      </div>
      如果直接把鋅片浸入藍色的 CuSO₄ 溶液，電子會在金屬表面直接跳到 Cu²⁺ 上，所有能量都變成熱量白白散失。<strong>伏打電池（Voltaic Cell）</strong>的巧思是將「氧化半反應（陽極）」與「還原半反應（陰極）」分開放在兩個燒杯中，逼迫電子必須繞道通過外電路作功；同時再用<strong>鹽橋（Salt Bridge）</strong>讓離子遷移維持溶液電中性，電流才能源源不絕！
    </div>

    <!-- Cell Selector & Controls -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="item in VOLTAIC_CELL_PRESETS"
          :key="item.id"
          size="xs"
          :color="selectedCellId === item.id ? 'primary' : 'neutral'"
          :variant="selectedCellId === item.id ? 'solid' : 'outline'"
          @click="selectCell(item.id)"
        >
          {{ item.nameZh }}
        </UButton>
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton
          size="xs"
          :color="switchClosed ? 'success' : 'neutral'"
          :variant="switchClosed ? 'soft' : 'outline'"
          :icon="switchClosed ? 'i-lucide-zap' : 'i-lucide-zap-off'"
          @click="toggleSwitch"
        >
          外電路：{{ switchClosed ? '接通' : '斷路' }}
        </UButton>
        <UButton
          size="xs"
          :color="saltBridgeInserted ? 'primary' : 'error'"
          :variant="saltBridgeInserted ? 'soft' : 'outline'"
          :icon="saltBridgeInserted ? 'i-lucide-git-compare' : 'i-lucide-alert-triangle'"
          @click="toggleSaltBridge"
        >
          鹽橋：{{ saltBridgeInserted ? '已插入' : '已拔除' }}
        </UButton>
      </div>
    </div>

    <!-- Split Layout: SVG + Telemetry -->
    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <!-- Interactive Voltaic Cell SVG -->
      <div class="min-w-0 rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 lg:col-span-7 dark:border-stone-800 dark:bg-stone-800/40">
        <svg
          viewBox="0 0 420 265"
          class="h-auto w-full max-w-full select-none"
          role="img"
          aria-label="伏打電池與鹽橋離子遷移互動示意圖"
        >
          <!-- External wire -->
          <polyline
            points="92,110 92,38 170,38"
            fill="none"
            :stroke="isOperating ? '#0d9488' : 'var(--chem-svg-muted)'"
            stroke-width="2.5"
          />
          <polyline
            points="250,38 328,38 328,110"
            fill="none"
            :stroke="isOperating ? '#0d9488' : 'var(--chem-svg-muted)'"
            stroke-width="2.5"
          />

          <!-- Voltmeter -->
          <rect
            x="170"
            y="18"
            width="80"
            height="40"
            rx="8"
            fill="var(--chem-svg-surface)"
            :stroke="isOperating ? '#0d9488' : 'var(--chem-svg-axis)'"
            stroke-width="2"
          />
          <text x="210" y="34" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">伏特計</text>
          <text
            x="210"
            y="50"
            text-anchor="middle"
            font-size="13"
            font-weight="800"
            :fill="isOperating ? 'var(--chem-svg-teal-text)' : 'var(--chem-svg-rose-text)'"
          >
            {{ displayedVoltage }} V
          </text>

          <!-- Electron flow arrows -->
          <g v-if="isOperating">
            <text x="132" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">e⁻ →</text>
            <text x="288" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">e⁻ →</text>
          </g>
          <text v-else x="210" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-rose-text)">
            {{ !saltBridgeInserted ? '鹽橋已拔除：電荷無法中和，電流歸零！' : '外電路斷開：無電子流動' }}
          </text>

          <!-- Left Beaker (Anode) -->
          <rect x="38" y="138" width="128" height="92" rx="8" :fill="cell.anodeColorHex" fill-opacity="0.35" stroke="var(--chem-svg-axis)" stroke-width="2" />
          <!-- Anode Electrode -->
          <rect x="80" y="106" width="24" height="96" rx="4" fill="#94a3b8" stroke="#475569" stroke-width="1.5" />
          <text x="92" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">陽極 (−)</text>
          <text x="102" y="248" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">
            {{ cell.anodeMaterial }} / {{ cell.anodeSolution }}
          </text>

          <!-- Right Beaker (Cathode) -->
          <rect x="254" y="138" width="128" height="92" rx="8" :fill="cell.cathodeColorHex" fill-opacity="0.35" stroke="var(--chem-svg-axis)" stroke-width="2" />
          <!-- Cathode Electrode -->
          <rect x="316" y="106" width="24" height="96" rx="4" fill="#d97706" stroke="#92400e" stroke-width="1.5" />
          <text x="328" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">陰極 (+)</text>
          <text x="318" y="248" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">
            {{ cell.cathodeMaterial }} / {{ cell.cathodeSolution }}
          </text>

          <!-- Salt Bridge -->
          <g v-if="saltBridgeInserted">
            <path
              d="M 142 182 L 142 114 Q 142 96 160 96 L 260 96 Q 278 96 278 114 L 278 182"
              fill="none"
              stroke="var(--chem-svg-axis)"
              stroke-width="18"
              stroke-linecap="round"
            />
            <path
              d="M 142 182 L 142 114 Q 142 96 160 96 L 260 96 Q 278 96 278 114 L 278 182"
              fill="none"
              stroke="var(--chem-svg-surface-alt)"
              stroke-width="14"
              stroke-linecap="round"
            />
            <text x="210" y="90" text-anchor="middle" font-size="10" font-weight="700" fill="var(--chem-svg-muted)">鹽橋（NaNO₃ 凝膠）</text>
            <g v-if="isOperating">
              <text x="176" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="var(--chem-svg-rose-text)">← NO₃⁻</text>
              <text x="244" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="var(--chem-svg-sky-text)">Na⁺ →</text>
            </g>
          </g>
        </svg>
      </div>

      <!-- Right: Half-Reactions & Cell Notation -->
      <div class="min-w-0 space-y-3 lg:col-span-5">
        <div class="rounded-xl border border-amber-200 bg-amber-50/50 p-3 dark:border-amber-900/60 dark:bg-amber-950/25">
          <div class="flex items-center justify-between text-xs font-bold text-amber-800 dark:text-amber-300">
            <span>陽極（Anode · 負極 − · 氧化）</span>
            <UBadge size="xs" color="warning" variant="soft">
              {{ cell.anodeMassTrend === 'decreases' ? '電極質量減少' : '惰性電極質量不變' }}
            </UBadge>
          </div>
          <div class="mt-1.5 font-mono text-xs font-bold text-slate-900 sm:text-sm dark:text-stone-100">
            {{ cell.anodeHalfReaction }}
          </div>
        </div>

        <div class="rounded-xl border border-teal-200 bg-teal-50/50 p-3 dark:border-teal-900/60 dark:bg-teal-950/25">
          <div class="flex items-center justify-between text-xs font-bold text-teal-800 dark:text-teal-300">
            <span>陰極（Cathode · 正極 + · 還原）</span>
            <UBadge size="xs" color="primary" variant="soft">
              {{ cell.cathodeMassTrend === 'increases' ? '電極質量增加' : '惰性電極質量不變' }}
            </UBadge>
          </div>
          <div class="mt-1.5 font-mono text-xs font-bold text-slate-900 sm:text-sm dark:text-stone-100">
            {{ cell.cathodeHalfReaction }}
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 bg-stone-50/60 p-3 dark:border-stone-800 dark:bg-stone-800/40 space-y-2">
          <div>
            <div class="text-xs font-semibold text-slate-500 dark:text-stone-400">總反應式（n = {{ cell.electrons }} e⁻）</div>
            <div class="mt-0.5 font-mono text-xs font-bold text-slate-900 dark:text-stone-100">
              {{ cell.overallReaction }}
            </div>
          </div>
          <div>
            <div class="text-xs font-semibold text-slate-500 dark:text-stone-400">電池簡記法（Cell Notation）</div>
            <div class="mt-0.5 break-words font-mono text-xs font-semibold text-teal-700 dark:text-teal-300">
              {{ cell.cellNotation }}
            </div>
          </div>
        </div>

        <UAlert
          :color="isOperating ? 'success' : 'error'"
          variant="soft"
          :icon="isOperating ? 'i-lucide-check-circle-2' : 'i-lucide-alert-circle'"
          :title="isOperating ? '電池正常供電中' : '電池停止供電'"
          :description="
            isOperating
              ? cell.noteZh
              : '伏打電池必須同時具備外電路電子通路與鹽橋離子通路（陰離子移向陽極、陽離子移向陰極），缺一不可。'
          "
        />
      </div>
    </div>
  </section>
</template>
