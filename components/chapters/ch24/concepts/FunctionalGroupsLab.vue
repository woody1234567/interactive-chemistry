<script setup lang="ts">
import {
  CARBON_OXIDATION_LADDER,
  FUNCTIONAL_GROUPS
} from '~/utils/ch24Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeCategory = ref<'all' | 'hydrocarbon' | 'oxygen-single' | 'carbonyl' | 'nitrogen' | 'halogen'>('all')
const oxLevel = ref(1)
const interacted = ref(false)

const filteredGroups = computed(() =>
  activeCategory.value === 'all'
    ? FUNCTIONAL_GROUPS
    : FUNCTIONAL_GROUPS.filter((g) => g.category === activeCategory.value)
)

const currentOx = computed(() => CARBON_OXIDATION_LADDER[oxLevel.value] ?? CARBON_OXIDATION_LADDER[0]!)

const catButtons = [
  { id: 'all', label: '全部（11）' },
  { id: 'hydrocarbon', label: '烯／炔' },
  { id: 'oxygen-single', label: '含氧單鍵' },
  { id: 'carbonyl', label: '羰基家族' },
  { id: 'nitrogen', label: '含氮鹼' },
  { id: 'halogen', label: '鹵烷' }
] as const

const bpComparison = [
  { name: '丁烷 (Butane)', group: '烷類', bp: -0.5, force: '僅分散力' },
  { name: '乙醚 (Diethyl ether)', group: '醚類', bp: 35, force: '偶極力（無氫鍵供體）' },
  { name: '1-氯丁烷', group: '鹵烷', bp: 77, force: '較強偶極–偶極力' },
  { name: '乙二醇', group: '二元醇', bp: 195, force: '雙 –OH 強氫鍵網路' }
]

function markDone() {
  if (!interacted.value) {
    interacted.value = true
    emit('complete')
  }
}

function resetLab() {
  activeCategory.value = 'all'
  oxLevel.value = 1
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex flex-wrap items-center gap-2">
          <UBadge color="secondary" variant="subtle" size="xs">24-5 互動實驗</UBadge>
          <h2 class="text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
            有機官能基圖鑑與碳氧化階梯
          </h2>
        </div>
        <p class="mt-1 text-xs text-slate-600 sm:text-sm dark:text-stone-400">
          Common Functional Groups &amp; Organic Oxidation States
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

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-amber-950/30 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 紅酒開瓶放久為何會變酸？
      </div>
      香草精與肉桂是醛類，指甲油去光水是酮類，食醋是羧酸，而消毒酒精則是醇類。雖然分子千變萬化，但只要抓住「關鍵原子團（官能基）」，就能預測它的酸鹼、氣味、沸點與反應。而且每多接一個 C–O 鍵，碳原子就往氧化階梯再爬高一格！
    </div>

    <!-- Carbon Oxidation Ladder -->
    <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/50 space-y-4">
      <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
          一、碳氧化階梯滑桿（C–O 鍵數遞增）
        </div>
        <UBadge color="secondary" variant="subtle" size="xs">
          碳氧化數：{{ currentOx.carbonOxidationState >= 0 ? '+' : '' }}{{ currentOx.carbonOxidationState }}
        </UBadge>
      </div>
      <USlider
        v-model="oxLevel"
        :min="0"
        :max="4"
        :step="1"
        color="secondary"
        @update:model-value="markDone"
      />
      <div class="grid grid-cols-1 gap-2 sm:grid-cols-5">
        <button
          v-for="step in CARBON_OXIDATION_LADDER"
          :key="step.level"
          type="button"
          class="rounded-xl border p-2.5 text-left transition cursor-pointer"
          :class="
            oxLevel === step.level
              ? 'border-amber-500 bg-amber-50 dark:border-amber-400 dark:bg-amber-950/50'
              : 'border-stone-200 bg-white hover:border-amber-300 dark:border-stone-700 dark:bg-stone-900'
          "
          @click="oxLevel = step.level; markDone()"
        >
          <div class="text-[11px] font-semibold text-amber-700 dark:text-amber-300">{{ step.coBonds }} 個 C–O 鍵</div>
          <div class="text-sm font-extrabold text-slate-900 dark:text-stone-100">{{ step.formula }}</div>
          <div class="text-[11px] text-slate-600 dark:text-stone-400">{{ step.nameZh }}</div>
        </button>
      </div>
      <div class="rounded-lg border border-stone-200 bg-white p-3 text-xs text-slate-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300">
        目前階梯：<strong>{{ currentOx.nameZh }}（{{ currentOx.nameEn }}）</strong> — 屬於 <strong>{{ currentOx.familyZh }}</strong>，含 <strong>{{ currentOx.coBonds }}</strong> 個 C–O 鍵（雙鍵計 2），碳原子氧化數為 <strong>{{ currentOx.carbonOxidationState >= 0 ? '+' : '' }}{{ currentOx.carbonOxidationState }}</strong>。
      </div>
    </div>

    <!-- Functional Groups Filter -->
    <div class="space-y-3">
      <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
          二、11 大常見官能基圖鑑（依類別篩選）
        </div>
        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="b in catButtons"
            :key="b.id"
            size="xs"
            :color="activeCategory === b.id ? 'secondary' : 'neutral'"
            :variant="activeCategory === b.id ? 'solid' : 'outline'"
            @click="activeCategory = b.id; markDone()"
          >
            {{ b.label }}
          </UButton>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="fg in filteredGroups"
          :key="fg.id"
          class="rounded-xl border border-stone-200 bg-stone-50/50 p-3.5 dark:border-stone-800 dark:bg-stone-800/40 space-y-1.5"
        >
          <div class="flex items-center justify-between gap-2">
            <div class="text-sm font-bold text-slate-900 dark:text-stone-100">
              {{ fg.nameZh }} <span class="text-xs font-normal text-slate-500 dark:text-stone-400">{{ fg.nameEn }}</span>
            </div>
            <UBadge color="secondary" variant="subtle" size="xs">{{ fg.suffix }}</UBadge>
          </div>
          <div class="font-mono text-xs font-bold text-amber-700 dark:text-amber-300">{{ fg.pattern }}</div>
          <div class="text-[11px] text-slate-500 dark:text-stone-400">代表：{{ fg.exampleZh }}（{{ fg.exampleEn }}）</div>
          <div class="flex flex-wrap gap-1.5 pt-0.5">
            <UBadge :color="fg.hBondDonor ? 'success' : 'neutral'" variant="soft" size="xs">
              {{ fg.hBondDonor ? '可當氫鍵供體' : '無氫鍵供體' }}
            </UBadge>
          </div>
          <p class="text-xs leading-relaxed text-slate-600 dark:text-stone-300">{{ fg.boilingNoteZh }}</p>
        </div>
      </div>
    </div>

    <!-- Boiling Point Quick Comparison -->
    <div class="space-y-2">
      <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
        官能基與沸點對照（分子量相近分子）
      </div>
      <div class="w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
        <table class="w-full min-w-[460px] text-left text-xs sm:text-sm">
          <thead class="bg-stone-100 text-slate-700 dark:bg-stone-800 dark:text-stone-200">
            <tr>
              <th class="px-3 py-2 font-semibold">化合物</th>
              <th class="px-3 py-2 font-semibold">官能基家族</th>
              <th class="px-3 py-2 font-semibold">沸點 (°C)</th>
              <th class="px-3 py-2 font-semibold">主要分子間作用力</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-stone-200 dark:divide-stone-800">
            <tr v-for="row in bpComparison" :key="row.name" class="bg-white dark:bg-stone-900">
              <td class="px-3 py-2 font-bold text-slate-900 dark:text-stone-100">{{ row.name }}</td>
              <td class="px-3 py-2">{{ row.group }}</td>
              <td class="px-3 py-2 font-bold text-amber-700 dark:text-amber-300">{{ row.bp }}°C</td>
              <td class="px-3 py-2 text-slate-600 dark:text-stone-300">{{ row.force }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>
