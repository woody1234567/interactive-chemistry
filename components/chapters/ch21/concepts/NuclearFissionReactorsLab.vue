<script setup lang="ts">
import {
  estimateReactorPowerState,
  simulateChainReactionGenerations,
  wasteStorageYears,
  type ModeratorType
} from '~/utils/ch21Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeTab = ref<'reactor' | 'criticality'>('reactor')
const controlRodPct = ref<number>(50)
const moderator = ref<ModeratorType>('h2o')
const criticalityKEff = ref<number>(1.0)

const reactorState = computed(() => estimateReactorPowerState(controlRodPct.value, moderator.value))
const chainSim = computed(() => simulateChainReactionGenerations(criticalityKEff.value, 4))

const sr90StorageYr = wasteStorageYears(28.8, 10)
const pu239StorageYr = wasteStorageYears(24000, 10)

const moderatorOptions: { id: ModeratorType; label: string }[] = [
  { id: 'h2o', label: '輕水 H₂O（壓水式 PWR）' },
  { id: 'd2o', label: '重水 D₂O（重水爐）' },
  { id: 'graphite', label: '石墨 Graphite（氣冷爐）' }
]

function setCriticalityPreset(k: number) {
  criticalityKEff.value = k
  emit('complete')
}

function resetLab() {
  activeTab.value = 'reactor'
  controlRodPct.value = 50
  moderator.value = 'h2o'
  criticalityKEff.value = 1.0
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <!-- Header -->
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="success" variant="subtle" size="xs">21-7 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">
            Nuclear Fission Chain Reaction &amp; Pressurized Water Reactor
          </span>
        </div>
        <h2 class="mt-1 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
          核分裂臨界模擬器與壓水式反應爐（PWR）控制台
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

    <!-- Self-contained Story -->
    <div class="rounded-xl border-l-4 border-emerald-500 bg-emerald-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-emerald-950/35 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold tracking-wider text-emerald-800 uppercase dark:text-emerald-300">
        背景故事 · 如何把一顆中子引發的骨牌效應穩穩關進發電廠？
      </div>
      當一顆慢中子被 ²³⁵U 捕獲，重核會分裂成兩個中等原子核，並平均釋放出 <strong>2.4 顆新中子</strong>與巨量熱能。若這股<strong>鏈鎖反應（Chain Reaction）</strong>不受控制會瞬間失控；商業核電廠的精髓，就在於利用<strong>減速劑</strong>把高速中子放慢、再用含硼或鎘的<strong>控制棒</strong>吸收多餘中子，讓每次分裂恰有 1 顆中子接力（臨界狀態），穩定燒開水推動渦輪發電！
    </div>

    <!-- Mode Tabs -->
    <div class="flex flex-wrap gap-2">
      <UButton
        size="xs"
        :color="activeTab === 'reactor' ? 'primary' : 'neutral'"
        :variant="activeTab === 'reactor' ? 'solid' : 'outline'"
        icon="i-lucide-sliders-horizontal"
        @click="activeTab = 'reactor'; emit('complete')"
      >
        模式一：壓水式反應爐（PWR）控制模擬
      </UButton>
      <UButton
        size="xs"
        :color="activeTab === 'criticality' ? 'primary' : 'neutral'"
        :variant="activeTab === 'criticality' ? 'solid' : 'outline'"
        icon="i-lucide-git-fork"
        @click="activeTab = 'criticality'; emit('complete')"
      >
        模式二：次臨界／臨界／超臨界世代倍增
      </UButton>
    </div>

    <!-- TAB 1: PWR Control -->
    <div v-if="activeTab === 'reactor'" class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <div class="min-w-0 space-y-4 lg:col-span-5">
        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-3">
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="font-bold text-slate-700 dark:text-stone-200">控制棒插入深度（¹⁰B / Ag-In-Cd）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ controlRodPct }}%</span>
            </div>
            <input
              v-model.number="controlRodPct"
              type="range"
              min="0"
              max="100"
              step="5"
              class="chem-slider-emerald"
              @input="emit('complete')"
            >
            <p class="text-[11px] text-slate-500 dark:text-stone-400">
              插入越深 → 吸收越多中子 → 反應減緩；拔出越多 → 有效增殖因數 k 上升。
            </p>
          </div>

          <div class="space-y-1.5 pt-2 border-t border-stone-200 dark:border-stone-700">
            <div class="text-xs font-bold text-slate-700 dark:text-stone-200">選擇減速劑（Moderator）</div>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                v-for="m in moderatorOptions"
                :key="m.id"
                size="xs"
                :color="moderator === m.id ? 'primary' : 'neutral'"
                :variant="moderator === m.id ? 'solid' : 'soft'"
                @click="moderator = m.id; emit('complete')"
              >
                {{ m.label }}
              </UButton>
            </div>
            <p class="text-xs text-slate-600 dark:text-stone-400">
              {{ reactorState.enrichmentNeededZh }}
            </p>
          </div>

          <div class="grid grid-cols-2 gap-2 pt-2 border-t border-stone-200 dark:border-stone-700">
            <div class="rounded-lg bg-white p-2.5 dark:bg-stone-900 border border-stone-200 dark:border-stone-700">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">有效中子增殖因數 k</div>
              <div class="font-mono text-lg font-extrabold text-teal-700 dark:text-teal-300">
                {{ reactorState.kEff.toFixed(2) }}
              </div>
            </div>
            <div class="rounded-lg bg-white p-2.5 dark:bg-stone-900 border border-stone-200 dark:border-stone-700">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">相對熱功率輸出</div>
              <div class="font-mono text-lg font-extrabold text-amber-700 dark:text-amber-300">
                {{ reactorState.thermalOutputPct }}%
              </div>
            </div>
          </div>
        </div>

        <UAlert
          :color="reactorState.criticality === 'critical' ? 'success' : reactorState.criticality === 'subcritical' ? 'primary' : 'error'"
          variant="soft"
          icon="i-lucide-gauge"
          :title="reactorState.statusLabelZh"
          description="商業反應爐燃料僅含 3–5% ²³⁵U，不會像原子彈般發生核爆，但仍須維持冷卻系統正常以防爐心過熱熔毀。"
        />
      </div>

      <!-- Right: PWR Core & Dual Loop SVG -->
      <div class="min-w-0 space-y-3 lg:col-span-7">
        <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 dark:border-stone-800 dark:bg-stone-800/40">
          <svg viewBox="0 0 420 220" class="h-auto w-full max-w-full select-none" role="img" aria-label="Pressurized water reactor core and heat exchanger schematic">
            <!-- Containment Shell -->
            <rect x="14" y="16" width="228" height="186" rx="16" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="2" stroke-dasharray="6 3" />
            <text x="128" y="32" text-anchor="middle" class="fill-slate-600 dark:fill-stone-400 text-[10px] font-bold">鋼筋混凝土圍阻體（Containment Shell）</text>

            <!-- Reactor Pressure Vessel -->
            <rect x="34" y="52" width="84" height="126" rx="18" fill="var(--chem-svg-area-teal)" opacity="0.5" stroke="#0f766e" stroke-width="2" />
            <!-- Fuel Rods -->
            <rect x="48" y="96" width="8" height="68" rx="2" fill="#d97706" />
            <rect x="72" y="96" width="8" height="68" rx="2" fill="#d97706" />
            <rect x="96" y="96" width="8" height="68" rx="2" fill="#d97706" />
            <!-- Control Rods (dynamic y based on insertion %) -->
            <rect x="60" :y="48 + (controlRodPct / 100) * 48" width="7" height="64" rx="2" fill="#334155" />
            <rect x="84" :y="48 + (controlRodPct / 100) * 48" width="7" height="64" rx="2" fill="#334155" />
            <text x="76" y="192" text-anchor="middle" class="fill-slate-700 dark:fill-stone-300 text-[11px] font-bold">爐心（燃料 + 控制棒）</text>

            <!-- Primary Loop Pipes -->
            <path d="M 118 82 L 164 82 L 164 148 L 118 148" fill="none" stroke="#e11d48" stroke-width="4" />
            <!-- Heat Exchanger -->
            <rect x="156" y="64" width="66" height="106" rx="10" fill="var(--chem-svg-area-amber)" opacity="0.6" stroke="#d97706" stroke-width="1.8" />
            <text x="189" y="114" text-anchor="middle" class="fill-amber-900 dark:fill-amber-200 text-[11px] font-bold">熱交換器</text>
            <text x="189" y="130" text-anchor="middle" class="fill-amber-800 dark:fill-amber-300 text-[10px]">產生高壓蒸氣</text>

            <!-- Secondary Loop to Turbine -->
            <path d="M 222 86 L 280 86" stroke="#0284c7" stroke-width="3.5" />
            <path d="M 280 144 L 222 144" stroke="#0284c7" stroke-width="3.5" stroke-dasharray="4 3" />

            <!-- Turbine & Generator -->
            <rect x="280" y="62" width="122" height="48" rx="8" fill="var(--chem-svg-area-emerald)" stroke="#059669" stroke-width="1.8" />
            <text x="341" y="84" text-anchor="middle" class="fill-emerald-900 dark:fill-emerald-200 text-[11px] font-bold">蒸氣渦輪 + 發電機</text>
            <text x="341" y="99" text-anchor="middle" class="fill-emerald-800 dark:fill-emerald-300 text-[10px]">二次側封閉隔離</text>

            <!-- Condenser -->
            <rect x="280" y="128" width="122" height="44" rx="8" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <text x="341" y="148" text-anchor="middle" class="fill-slate-800 dark:fill-stone-100 text-[11px] font-bold">冷凝器（外部水源）</text>
            <text x="341" y="163" text-anchor="middle" class="fill-slate-500 dark:fill-stone-400 text-[10px]">冷卻蒸氣回流循環</text>
          </svg>
        </div>

        <!-- Nuclear Waste 10 Half-lives Info -->
        <div class="rounded-xl border border-stone-200 bg-stone-50/60 p-3.5 text-xs text-slate-700 dark:border-stone-800 dark:bg-stone-800/40 dark:text-stone-300">
          <strong>核廢料存放挑戰（10 個半衰期法則）：</strong>
          用過核燃料須存放約 10 個半衰期才降至生物可接受水準：⁹⁰Sr（t₁/₂ = 28.8 年）約需 <strong class="font-mono text-amber-700 dark:text-amber-300">{{ sr90StorageYr.toFixed(0) }} 年</strong>；若未分離回收 ²³⁹Pu（t₁/₂ = 24,000 年），則需高達 <strong class="font-mono text-rose-700 dark:text-rose-300">{{ pu239StorageYr.toLocaleString() }} 年</strong>。
        </div>
      </div>
    </div>

    <!-- TAB 2: Criticality Generations -->
    <div v-else class="space-y-4">
      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="criticalityKEff < 0.95 ? 'primary' : 'neutral'" :variant="criticalityKEff < 0.95 ? 'solid' : 'outline'" @click="setCriticalityPreset(0.6)">
          次臨界（k = 0.6）
        </UButton>
        <UButton size="xs" :color="criticalityKEff >= 0.95 && criticalityKEff <= 1.05 ? 'success' : 'neutral'" :variant="criticalityKEff >= 0.95 && criticalityKEff <= 1.05 ? 'solid' : 'outline'" @click="setCriticalityPreset(1.0)">
          臨界（k = 1.0，約 50 kg 裸球 ²³⁵U）
        </UButton>
        <UButton size="xs" :color="criticalityKEff > 1.05 ? 'error' : 'neutral'" :variant="criticalityKEff > 1.05 ? 'solid' : 'outline'" @click="setCriticalityPreset(2.0)">
          超臨界（k = 2.0，指數倍增）
        </UButton>
      </div>

      <UAlert
        :color="chainSim.state === 'critical' ? 'success' : chainSim.state === 'subcritical' ? 'primary' : 'error'"
        variant="soft"
        icon="i-lucide-activity"
        :title="chainSim.stateZh"
      />

      <div class="grid grid-cols-1 gap-2 sm:grid-cols-5">
        <div
          v-for="(count, idx) in chainSim.generations"
          :key="idx"
          class="rounded-xl border border-stone-200 bg-stone-50/70 p-3 text-center dark:border-stone-800 dark:bg-stone-800/40"
        >
          <div class="text-[11px] font-semibold text-slate-500 dark:text-stone-400">第 {{ idx }} 代中子</div>
          <div class="mt-1 font-mono text-lg font-extrabold text-teal-700 dark:text-teal-300">
            {{ count }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
