<script setup lang="ts">
import { CONFIG_DIAGNOSTIC_CASES, KEY_ELEMENTS, getElementConfig } from '~/utils/ch06Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const mode = ref<'builder' | 'diagnose'>('builder')
const selectedZ = ref<number>(8) // Default Oxygen (Sample Exercise 6.7)
const activeDiagId = ref<string>(CONFIG_DIAGNOSTIC_CASES[0]!.id)

const builderElements = KEY_ELEMENTS.filter((e) =>
  [1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 15, 16, 17, 18, 19, 24, 25, 26, 29, 30, 34].includes(e.z)
)

const config = computed(() => getElementConfig(selectedZ.value))
const activeDiag = computed(
  () => CONFIG_DIAGNOSTIC_CASES.find((c) => c.id === activeDiagId.value) ?? CONFIG_DIAGNOSTIC_CASES[0]!
)

function selectElement(z: number) {
  selectedZ.value = z
  emit('complete')
}

function selectMode(m: 'builder' | 'diagnose') {
  mode.value = m
  emit('complete')
}

function selectDiag(id: string) {
  activeDiagId.value = id
  emit('complete')
}

function resetDefaults() {
  mode.value = 'builder'
  selectedZ.value = 8
  activeDiagId.value = CONFIG_DIAGNOSTIC_CASES[0]!.id
}
</script>

<template>
  <section
    id="sec-orbital-diagram"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          互動實驗 · 洪德定則與軌域圖
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          洪德定則與電子組態填寫實驗室（Electron Configurations & Hund's Rule）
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
        背景故事 · 煙火色彩背後的「電子座位表」
      </div>
      跨年煙火中不同金屬鹽綻放出的紅、黃、綠、藍光，全都源於原子獨特的<strong>電子組態（Electron Configuration）</strong>。決定基態原子如何「入座」只需三條黃金法則：① 由最低能量副殼層依序填入；② 每個軌域最多 2 顆且自旋相反（包立不相容原理）；③ 面對能量相同的簡併軌域（如三個 <span class="font-mono">2p</span> 或五個 <span class="font-mono">3d</span>），電子就像搭公車的乘客——會先以<strong>平行自旋</strong>各自佔據空位，直到沒空位才開始配對，這就是<strong>洪德定則（Hund's Rule）</strong>！
    </div>

    <!-- Mode switcher -->
    <div class="mt-4 flex flex-wrap gap-2">
      <UButton
        size="xs"
        :color="mode === 'builder' ? 'primary' : 'neutral'"
        :variant="mode === 'builder' ? 'solid' : 'soft'"
        icon="i-lucide-layout-grid"
        @click="selectMode('builder')"
      >
        元素軌域圖建構器（H → Se）
      </UButton>
      <UButton
        size="xs"
        :color="mode === 'diagnose' ? 'secondary' : 'neutral'"
        :variant="mode === 'diagnose' ? 'solid' : 'soft'"
        icon="i-lucide-stethoscope"
        @click="selectMode('diagnose')"
      >
        錯誤組態診斷室（包立 vs. 洪德 vs. 激發態）
      </UButton>
    </div>

    <!-- Mode 1: Element Builder -->
    <div v-if="mode === 'builder'" class="mt-4 space-y-4">
      <div class="flex flex-wrap gap-1.5">
        <UButton
          v-for="el in builderElements"
          :key="el.z"
          size="xs"
          :color="selectedZ === el.z ? 'primary' : 'neutral'"
          :variant="selectedZ === el.z ? 'solid' : 'outline'"
          @click="selectElement(el.z)"
        >
          {{ el.z }} {{ el.symbol }}
        </UButton>
      </div>

      <!-- Summary cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-3">
          <div class="text-[11px] text-slate-500 dark:text-stone-400">選定元素</div>
          <div class="mt-1 text-base font-bold text-slate-900 dark:text-stone-100">
            {{ config.meta?.nameZh }} {{ config.meta?.symbol }} (Z = {{ config.z }})
          </div>
          <div class="text-[11px] text-slate-500 dark:text-stone-400">{{ config.meta?.nameEn }}</div>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-3">
          <div class="text-[11px] text-slate-500 dark:text-stone-400">簡寫組態（Condensed）</div>
          <div class="mt-1 text-sm font-bold font-mono text-teal-700 dark:text-teal-300 break-all">
            {{ config.condensedConfig }}
          </div>
          <div class="text-[11px] font-mono text-slate-500 dark:text-stone-400 truncate" :title="config.fullConfig">
            完整：{{ config.fullConfig }}
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-3">
          <div class="text-[11px] text-slate-500 dark:text-stone-400">核心電子 / 價電子</div>
          <div class="mt-1 text-sm font-bold font-mono text-slate-900 dark:text-stone-100">
            核心 {{ config.coreElectrons }} · 價電子 {{ config.valenceElectrons }}
          </div>
          <div class="text-[11px] text-slate-500 dark:text-stone-400">
            鈍氣核心：{{ config.nobleGasCore ?? '無（第一週期）' }}
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-3">
          <div class="text-[11px] text-slate-500 dark:text-stone-400">未成對電子數（Unpaired）</div>
          <div class="mt-1 text-base font-bold font-mono text-amber-700 dark:text-amber-300">
            {{ config.unpairedElectrons }} 顆
          </div>
          <div class="text-[11px] text-slate-500 dark:text-stone-400">
            {{ config.unpairedElectrons > 0 ? '具順磁性（受磁場吸引）' : '全數成對（反磁性）' }}
          </div>
        </div>
      </div>

      <!-- Orbital Diagram Boxes -->
      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span class="text-xs font-bold text-slate-800 dark:text-stone-200">
            軌域盒圖（Orbital Diagram）— 每格代表一個軌域，↑/↓ 代表自旋方向
          </span>
          <UBadge v-if="config.isAnomalous" color="secondary" variant="subtle">
            反常穩定組態
          </UBadge>
        </div>

        <div class="flex flex-wrap gap-4 items-end">
          <div
            v-for="sub in config.subshells"
            :key="sub.label"
            class="flex flex-col items-center gap-1"
          >
            <div class="flex gap-1">
              <div
                v-for="(box, bIdx) in sub.boxes"
                :key="`${sub.label}-${bIdx}`"
                class="w-9 h-9 rounded-lg border-2 flex items-center justify-center font-bold text-base bg-white dark:bg-stone-900 transition-colors"
                :class="
                  box.up && !box.down
                    ? 'border-amber-400 text-amber-600 dark:text-amber-300'
                    : box.up && box.down
                      ? 'border-teal-500 text-teal-700 dark:text-teal-300'
                      : 'border-stone-300 dark:border-stone-700 text-stone-400'
                "
              >
                <span v-if="box.up">↑</span>
                <span v-if="box.down" class="text-rose-500 dark:text-rose-400">↓</span>
              </div>
            </div>
            <span class="text-xs font-mono font-bold text-slate-600 dark:text-stone-300">
              {{ sub.label }}
            </span>
          </div>
        </div>

        <UAlert
          v-if="config.anomalyNote"
          class="mt-4"
          color="secondary"
          variant="subtle"
          icon="i-lucide-sparkles"
          title="反常電子組態提示"
          :description="config.anomalyNote"
        />
      </div>
    </div>

    <!-- Mode 2: Diagnostic Room -->
    <div v-else class="mt-4 space-y-4">
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="c in CONFIG_DIAGNOSTIC_CASES"
          :key="c.id"
          size="xs"
          :color="activeDiagId === c.id ? 'secondary' : 'neutral'"
          :variant="activeDiagId === c.id ? 'solid' : 'outline'"
          @click="selectDiag(c.id)"
        >
          {{ c.elementLabel }}
        </UButton>
      </div>

      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-4">
        <div class="text-xs font-semibold text-slate-700 dark:text-stone-200">
          待檢驗構型：{{ activeDiag.configText }}
        </div>

        <div class="flex flex-wrap gap-4 items-end">
          <div
            v-for="sub in activeDiag.subshells"
            :key="sub.label"
            class="flex flex-col items-center gap-1"
          >
            <div class="flex gap-1">
              <div
                v-for="(state, idx) in sub.boxes"
                :key="`${sub.label}-${idx}`"
                class="w-10 h-10 rounded-lg border-2 flex items-center justify-center font-bold text-base bg-white dark:bg-stone-900"
                :class="
                  state === 'up-up'
                    ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-600'
                    : 'border-stone-300 dark:border-stone-700 text-teal-700 dark:text-teal-300'
                "
              >
                <template v-if="state === 'pair'">↑<span class="text-rose-500">↓</span></template>
                <template v-else-if="state === 'up'">↑</template>
                <template v-else-if="state === 'down'">↓</template>
                <template v-else-if="state === 'up-up'">↑↑</template>
              </div>
            </div>
            <span class="text-xs font-mono font-bold text-slate-600 dark:text-stone-300">
              {{ sub.label }}
            </span>
          </div>
        </div>

        <UAlert
          :color="activeDiag.status === 'valid-ground' ? 'success' : activeDiag.status === 'violates-pauli' ? 'error' : 'secondary'"
          variant="subtle"
          :icon="activeDiag.status === 'valid-ground' ? 'i-lucide-check-circle-2' : 'i-lucide-alert-triangle'"
          :title="`診斷結果：${activeDiag.verdictZh}`"
          :description="activeDiag.explanation"
        />
      </div>
    </div>
  </section>
</template>
