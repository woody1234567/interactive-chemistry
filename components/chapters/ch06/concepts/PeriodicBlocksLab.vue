<script setup lang="ts">
import { KEY_ELEMENTS, getElementConfig } from '~/utils/ch06Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedBlock = ref<'all' | 's' | 'p' | 'd' | 'f'>('all')
const selectedZ = ref<number>(34) // Default Selenium (Se) walkthrough

const config = computed(() => getElementConfig(selectedZ.value))

const spotlightElements = [
  { z: 11, tag: 's 區 · 鹼金屬 Na' },
  { z: 24, tag: 'd 區反常 · 鉻 Cr' },
  { z: 29, tag: 'd 區反常 · 銅 Cu' },
  { z: 34, tag: 'p 區典型 · 硒 Se' },
  { z: 47, tag: 'd 區反常 · 銀 Ag' },
  { z: 64, tag: 'f 區鑭系 · 釓 Gd' },
  { z: 79, tag: 'd 區重金屬 · 金 Au' },
  { z: 83, tag: 'p 區重元素 · 鉍 Bi' }
]

const blockCards = [
  {
    id: 's' as const,
    title: 's 區（2 欄）',
    sub: '鹼金屬與鹼土金屬（Group 1–2）',
    rule: '填寫 ns¹–ns²；與 p 區合稱「主族元素（Representative Elements）」。',
    badgeColor: 'primary' as const
  },
  {
    id: 'p' as const,
    title: 'p 區（6 欄）',
    sub: 'Group 13–18（含鹵素與鈍氣）',
    rule: '填寫 np¹–np⁶；已填滿的 (n−1)d¹⁰ 或 (n−2)f¹⁴ 不參與成鍵，不計入價電子。',
    badgeColor: 'error' as const
  },
  {
    id: 'd' as const,
    title: 'd 區（10 欄）',
    sub: '過渡金屬（Transition Metals）',
    rule: '填寫 (n−1)d¹–(n−1)d¹⁰；主量子數比同列 s 區少 1（例如第 4 列填 3d）。',
    badgeColor: 'secondary' as const
  },
  {
    id: 'f' as const,
    title: 'f 區（14 欄）',
    sub: '鑭系（4f）與錒系（5f）',
    rule: '填寫 (n−2)f¹–(n−2)f¹⁴；主量子數比同列 s 區少 2（第 6 列填 4f，第 7 列填 5f）。',
    badgeColor: 'success' as const
  }
]

const filteredElements = computed(() =>
  selectedBlock.value === 'all'
    ? KEY_ELEMENTS
    : KEY_ELEMENTS.filter((e) => e.block === selectedBlock.value)
)

function selectBlock(block: 'all' | 's' | 'p' | 'd' | 'f') {
  selectedBlock.value = block
  emit('complete')
}

function selectZ(z: number) {
  selectedZ.value = z
  emit('complete')
}

function resetDefaults() {
  selectedBlock.value = 'all'
  selectedZ.value = 34
}
</script>

<template>
  <section
    id="sec-periodic-blocks"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 週期表區塊與反常組態
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          用週期表直接讀出電子組態（Electron Configurations & the Periodic Table）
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

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 週期表本身就是最棒的「軌域填入地圖」
      </div>
      為什麼週期表由上而下每一列恰好分別有 2、8、18、32 個元素，而且正好分成寬度為 <strong>2、10、6、14</strong> 欄的四大區塊？因為這正好對應 <span class="font-mono">s</span>（2 顆）、<span class="font-mono">d</span>（10 顆）、<span class="font-mono">p</span>（6 顆）、<span class="font-mono">f</span>（14 顆）副殼層的最大電子容量！只要熟悉這張地圖，不需要死背填入順序，看著元素在週期表的位置就能一步一步讀出它的簡寫電子組態；此外，也能理解為何鉻（Cr）與銅（Cu）為了達成半滿（<span class="font-mono">3d⁵</span>）或全滿（<span class="font-mono">3d¹⁰</span>）而出現迷人的<strong>反常電子組態</strong>。
    </div>

    <!-- 4-Block Map SVG -->
    <div class="mt-4 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
        <span class="text-xs font-bold text-slate-800 dark:text-stone-200">
          週期表 s / p / d / f 四大區塊總覽（點擊區塊篩選元素）
        </span>
        <UButton
          v-if="selectedBlock !== 'all'"
          size="xs"
          variant="ghost"
          color="neutral"
          @click="selectBlock('all')"
        >
          顯示全部區塊
        </UButton>
      </div>

      <svg viewBox="0 0 460 170" class="w-full h-auto max-w-full select-none" role="img" aria-label="週期表四大區塊分佈圖">
        <!-- s-block -->
        <rect
          x="16"
          y="16"
          width="48"
          height="104"
          rx="6"
          fill="var(--chem-svg-area-teal)"
          stroke="#0d9488"
          :stroke-width="selectedBlock === 's' ? 3 : 1.5"
          class="cursor-pointer"
          @click="selectBlock('s')"
        />
        <text x="40" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="var(--chem-svg-teal-text)" class="pointer-events-none">s 區</text>
        <text x="40" y="82" text-anchor="middle" font-size="11" fill="var(--chem-svg-teal-text)" class="pointer-events-none">2 欄 (ns)</text>

        <!-- He corner -->
        <rect
          x="420"
          y="16"
          width="24"
          height="16"
          rx="3"
          fill="var(--chem-svg-area-teal)"
          stroke="#0d9488"
          stroke-width="1.3"
        />
        <text x="432" y="28" text-anchor="middle" font-size="10" font-weight="700" fill="var(--chem-svg-teal-text)">He</text>

        <!-- d-block -->
        <rect
          x="72"
          y="60"
          width="224"
          height="60"
          rx="6"
          fill="var(--chem-svg-area-amber)"
          stroke="#d97706"
          :stroke-width="selectedBlock === 'd' ? 3 : 1.5"
          class="cursor-pointer"
          @click="selectBlock('d')"
        />
        <text x="184" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="var(--chem-svg-amber-text)" class="pointer-events-none">
          d 區 · 過渡金屬（10 欄）
        </text>
        <text x="184" y="104" text-anchor="middle" font-size="11" fill="var(--chem-svg-amber-text)" class="pointer-events-none">
          3d, 4d, 5d, 6d → (n − 1)d
        </text>

        <!-- p-block -->
        <rect
          x="304"
          y="36"
          width="140"
          height="84"
          rx="6"
          fill="var(--chem-svg-area-rose)"
          stroke="#e11d48"
          :stroke-width="selectedBlock === 'p' ? 3 : 1.5"
          class="cursor-pointer"
          @click="selectBlock('p')"
        />
        <text x="374" y="74" text-anchor="middle" font-size="13" font-weight="700" fill="var(--chem-svg-rose-text)" class="pointer-events-none">
          p 區（6 欄）
        </text>
        <text x="374" y="92" text-anchor="middle" font-size="11" fill="var(--chem-svg-rose-text)" class="pointer-events-none">
          2p – 7p (np)
        </text>

        <!-- f-block -->
        <rect
          x="72"
          y="130"
          width="312"
          height="32"
          rx="6"
          fill="var(--chem-svg-area-emerald)"
          stroke="#059669"
          :stroke-width="selectedBlock === 'f' ? 3 : 1.5"
          class="cursor-pointer"
          @click="selectBlock('f')"
        />
        <text x="228" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-emerald-text)" class="pointer-events-none">
          f 區 · 鑭系 4f 與 錒系 5f（14 欄）→ (n − 2)f
        </text>
      </svg>

      <!-- 4-block legend cards -->
      <div class="mt-3 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2.5">
        <button
          v-for="card in blockCards"
          :key="card.id"
          type="button"
          class="text-left rounded-xl border p-3 transition-colors cursor-pointer bg-white dark:bg-stone-900"
          :class="
            selectedBlock === card.id
              ? 'border-teal-500 ring-1 ring-teal-500'
              : 'border-stone-200 dark:border-stone-800 hover:bg-stone-50 dark:hover:bg-stone-800/60'
          "
          @click="selectBlock(card.id)"
        >
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-bold text-slate-900 dark:text-stone-100">{{ card.title }}</span>
            <UBadge :color="card.badgeColor" variant="subtle" size="xs">{{ card.id }}-block</UBadge>
          </div>
          <div class="mt-1 text-[11px] font-semibold text-slate-600 dark:text-stone-400">{{ card.sub }}</div>
          <p class="mt-1 text-[11px] text-slate-600 dark:text-stone-300 leading-relaxed">{{ card.rule }}</p>
        </button>
      </div>
    </div>

    <!-- Spotlight walkthrough & element inspector -->
    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <div class="lg:col-span-6 space-y-3 min-w-0">
        <div class="text-xs font-bold text-slate-700 dark:text-stone-200">
          精選代表元素與反常組態剖析：
        </div>
        <div class="flex flex-wrap gap-1.5">
          <UButton
            v-for="sp in spotlightElements"
            :key="sp.z"
            size="xs"
            :color="selectedZ === sp.z ? 'primary' : 'neutral'"
            :variant="selectedZ === sp.z ? 'solid' : 'soft'"
            @click="selectZ(sp.z)"
          >
            {{ sp.tag }}
          </UButton>
        </div>

        <div class="text-xs font-semibold text-slate-500 dark:text-stone-400 pt-1">
          或從目前篩選區塊選擇元素（共 {{ filteredElements.length }} 個）：
        </div>
        <div class="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto p-2 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/30">
          <UButton
            v-for="el in filteredElements"
            :key="`f-${el.z}`"
            size="xs"
            :color="selectedZ === el.z ? 'secondary' : 'neutral'"
            :variant="selectedZ === el.z ? 'solid' : 'outline'"
            @click="selectZ(el.z)"
          >
            {{ el.z }} {{ el.symbol }}
          </UButton>
        </div>
      </div>

      <!-- Path & Config breakdown -->
      <div class="lg:col-span-6 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/40 p-4 space-y-3 min-w-0">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="text-xs text-slate-500 dark:text-stone-400">
              第 {{ config.meta?.period }} 週期 · 第 {{ config.meta?.group }} 族 · {{ config.meta?.block }} 區
            </div>
            <h3 class="text-base font-bold text-slate-900 dark:text-stone-100">
              {{ config.meta?.nameZh }} {{ config.meta?.symbol }}（{{ config.meta?.nameEn }}, Z = {{ config.z }}）
            </h3>
          </div>
          <UBadge :color="config.isAnomalous ? 'secondary' : 'primary'" variant="subtle">
            {{ config.isAnomalous ? '反常組態例外' : '標準週期表路徑' }}
          </UBadge>
        </div>

        <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3">
          <div class="text-[11px] text-slate-500 dark:text-stone-400">簡寫電子組態（沿週期表填寫順序）</div>
          <div class="mt-1 text-lg font-bold font-mono text-teal-700 dark:text-teal-300 break-all">
            {{ config.condensedConfig }}
          </div>
        </div>

        <div class="text-xs text-slate-700 dark:text-stone-300 space-y-1.5">
          <div>
            <strong>步驟 1 · 鈍氣核心：</strong>往前找最近的鈍氣 → <span class="font-mono font-bold">{{ config.nobleGasCore ?? '無' }}</span>
          </div>
          <div>
            <strong>步驟 2 · 外層副殼層路徑：</strong>
            <span class="font-mono">
              {{ config.outerSubshells.map((s) => `${s.label}(${s.electrons}e⁻)`).join(' → ') }}
            </span>
          </div>
          <div>
            <strong>步驟 3 · 驗算與未成對電子：</strong>
            總電子數 = {{ config.z }}，價電子 = {{ config.valenceElectrons }} 顆，未成對電子 = <strong class="text-amber-700 dark:text-amber-300">{{ config.unpairedElectrons }} 顆</strong>。
          </div>
        </div>

        <UAlert
          v-if="config.anomalyNote"
          color="secondary"
          variant="subtle"
          icon="i-lucide-sparkles"
          title="為什麼這個元素出現反常組態？"
          :description="config.anomalyNote"
        />
      </div>
    </div>
  </section>
</template>
