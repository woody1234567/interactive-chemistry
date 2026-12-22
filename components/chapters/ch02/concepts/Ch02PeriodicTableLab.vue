<script setup lang="ts">
import { PERIODIC_ELEMENTS, type PeriodicElement } from '~/utils/ch02Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

type FilterMode = 'all' | 'metal' | 'metalloid' | 'nonmetal' | 'alkali' | 'alkaline-earth' | 'halogen' | 'noble-gas' | 'life'

const filterMode = ref<FilterMode>('all')
const selectedZ = ref<number>(11) // Na default

const filterOptions: { id: FilterMode; label: string }[] = [
  { id: 'all', label: '全部顯示' },
  { id: 'metal', label: '金屬 (Metals)' },
  { id: 'metalloid', label: '類金屬 (Metalloids)' },
  { id: 'nonmetal', label: '非金屬 (Nonmetals)' },
  { id: 'alkali', label: '第1族 鹼金屬' },
  { id: 'alkaline-earth', label: '第2族 鹼土金屬' },
  { id: 'halogen', label: '第17族 鹵素' },
  { id: 'noble-gas', label: '第18族 鈍氣' },
  { id: 'life', label: '生命必需元素' }
]

const selectedElement = computed<PeriodicElement>(
  () => PERIODIC_ELEMENTS.find((e) => e.z === selectedZ.value) ?? PERIODIC_ELEMENTS[0]!
)

function matchesFilter(el: PeriodicElement): boolean {
  if (filterMode.value === 'all') return true
  if (filterMode.value === 'metal') return el.category === 'metal'
  if (filterMode.value === 'metalloid') return el.category === 'metalloid'
  if (filterMode.value === 'nonmetal') return el.category === 'nonmetal'
  if (filterMode.value === 'alkali') return el.family === 'alkali'
  if (filterMode.value === 'alkaline-earth') return el.family === 'alkaline-earth'
  if (filterMode.value === 'halogen') return el.family === 'halogen'
  if (filterMode.value === 'noble-gas') return el.family === 'noble-gas'
  if (filterMode.value === 'life') return Boolean(el.lifeRole)
  return true
}

function getBadgeColor(el: PeriodicElement): string {
  if (el.category === 'metal') return 'bg-amber-50 border-amber-300 text-amber-900 dark:bg-amber-950/40 dark:border-amber-800 dark:text-amber-200'
  if (el.category === 'metalloid') return 'bg-indigo-50 border-indigo-300 text-indigo-900 dark:bg-indigo-950/40 dark:border-indigo-800 dark:text-indigo-200'
  return 'bg-teal-50 border-teal-300 text-teal-900 dark:bg-teal-950/40 dark:border-teal-800 dark:text-teal-200'
}

const categoryLabel = (cat: PeriodicElement['category']) =>
  cat === 'metal' ? '金屬' : cat === 'metalloid' ? '類金屬' : '非金屬'

const stateLabel = (st: PeriodicElement['state']) =>
  st === 'gas' ? '氣體' : st === 'liquid' ? '液體' : '固體'

function selectElement(z: number) {
  selectedZ.value = z
  emit('complete')
}

function setFilter(mode: FilterMode) {
  filterMode.value = mode
  emit('complete')
}

function resetLab() {
  filterMode.value = 'all'
  selectedZ.value = 11
}
</script>

<template>
  <section
    id="sec-periodic-table"
    class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900"
  >
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          規律地圖 · 週期表的誕生與分類
        </div>
        <h2 class="mt-0.5 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
          互動式週期表與元素性質探索（The Periodic Table）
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

    <div class="mt-3 rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-amber-950/30 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 還沒發現電子之前，化學家就畫出了元素地圖
      </div>
      把元素依照原子序（質子數）由小到大排成一列，會出現一個驚人的規律：每當遇到完全不反應的鈍氣（He, Ne, Ar），
      緊接在後的下一個元素（Li, Na, K）竟然全都是質地柔軟、遇水劇烈反應的金屬！
      1869 年化學家將性質相似的元素排進同一「族（Group，直行）」，橫向成為「週期（Period，橫列）」，誕生了化學界最強大的預測工具。
    </div>

    <!-- Filter buttons -->
    <div class="mt-4 flex flex-wrap gap-2">
      <UButton
        v-for="opt in filterOptions"
        :key="opt.id"
        size="xs"
        :variant="filterMode === opt.id ? 'solid' : 'soft'"
        :color="filterMode === opt.id ? 'primary' : 'neutral'"
        @click="setFilter(opt.id)"
      >
        {{ opt.label }}
      </UButton>
    </div>

    <div class="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
      <!-- Periodic Elements Grid (Scrollable on narrow mobile) -->
      <div class="min-w-0 lg:col-span-8">
        <div class="grid grid-cols-4 gap-1.5 sm:grid-cols-6 md:grid-cols-9">
          <button
            v-for="el in PERIODIC_ELEMENTS"
            :key="el.z"
            type="button"
            class="cursor-pointer rounded-lg border p-2 text-left transition-all"
            :class="[
              getBadgeColor(el),
              selectedZ === el.z ? 'ring-2 ring-teal-600 dark:ring-teal-400 scale-[1.03]' : '',
              matchesFilter(el) ? 'opacity-100' : 'opacity-25'
            ]"
            @click="selectElement(el.z)"
          >
            <div class="flex items-center justify-between text-[10px] font-mono opacity-80">
              <span>{{ el.z }}</span>
              <span>G{{ el.group }}</span>
            </div>
            <div class="mt-0.5 text-base font-extrabold leading-tight">{{ el.symbol }}</div>
            <div class="truncate text-[11px] font-medium">{{ el.nameZh }}</div>
          </button>
        </div>
      </div>

      <!-- Selected Element Inspector Card -->
      <div class="min-w-0 lg:col-span-4">
        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/40">
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="font-mono text-xs font-bold text-slate-500 dark:text-stone-400">
                原子序 {{ selectedElement.z }} · 第 {{ selectedElement.period }} 週期 / 第 {{ selectedElement.group }} 族
              </div>
              <div class="mt-1 flex items-baseline gap-2">
                <span class="text-3xl font-extrabold text-slate-900 dark:text-stone-100">{{ selectedElement.symbol }}</span>
                <span class="text-lg font-bold text-teal-700 dark:text-teal-300">{{ selectedElement.nameZh }}</span>
                <span class="text-xs text-slate-500 dark:text-stone-400">{{ selectedElement.nameEn }}</span>
              </div>
            </div>
            <UBadge color="primary" variant="subtle" size="xs">
              {{ categoryLabel(selectedElement.category) }}
            </UBadge>
          </div>

          <div class="mt-3 grid grid-cols-2 gap-2 text-xs">
            <div class="rounded-lg bg-white p-2.5 dark:bg-stone-900">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">平均原子量</div>
              <div class="font-mono font-bold text-slate-900 dark:text-stone-100">{{ selectedElement.mass }} u</div>
            </div>
            <div class="rounded-lg bg-white p-2.5 dark:bg-stone-900">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">常溫狀態</div>
              <div class="font-bold text-slate-900 dark:text-stone-100">{{ stateLabel(selectedElement.state) }}</div>
            </div>
          </div>

          <div v-if="selectedElement.typicalIon" class="mt-2 rounded-lg bg-white p-2.5 text-xs dark:bg-stone-900">
            <span class="text-slate-500 dark:text-stone-400">常見離子形式：</span>
            <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ selectedElement.typicalIon }}</span>
          </div>

          <p class="mt-3 text-xs leading-relaxed text-slate-700 dark:text-stone-300">
            {{ selectedElement.noteZh }}
          </p>

          <div v-if="selectedElement.lifeRole" class="mt-3">
            <UBadge color="success" variant="soft" size="xs">
              {{
                selectedElement.lifeRole === 'major'
                  ? '生物體六大核心構成元素'
                  : selectedElement.lifeRole === 'ion'
                    ? '所有生物必需離子'
                    : '人體必需微量元素'
              }}
            </UBadge>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
