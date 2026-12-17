<script setup lang="ts">
import { computed, ref } from 'vue'
import { calcBatteryDischargePaths, calcInternalEnergyChange } from '~/utils/ch05Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('bank')
const tabs = [
  { label: '內能銀行（ΔE = q + w）', value: 'bank', icon: 'i-lucide-wallet' },
  { label: '系統類型比較', value: 'systems', icon: 'i-lucide-box' },
  { label: '狀態函數 vs. 路徑函數', value: 'state', icon: 'i-lucide-battery-charging' }
]

// Tab 1: Energy bank account
const qJ = ref(-1150)
const wJ = ref(480)

const energyResult = computed(() => calcInternalEnergyChange(qJ.value, wJ.value))

function applyEnergyScenario(q: number, w: number) {
  qJ.value = q
  wJ.value = w
  emit('complete')
}

// Tab 2: Open / Closed / Isolated system
const selectedSystem = ref<'open' | 'closed' | 'isolated'>('closed')
const SYSTEM_CARDS = [
  {
    id: 'open' as const,
    name: '開放系統（Open System）',
    matter: true,
    energy: true,
    example: '沒有加蓋的沸水鍋：爐火加熱（能量進入），水蒸氣逸散到空氣中（物質離開）。'
  },
  {
    id: 'closed' as const,
    name: '封閉系統（Closed System）',
    matter: false,
    energy: true,
    example: '裝有活動活塞的密閉氣缸（內含 H₂ 與 O₂）：氣體反應成水，質量不變（無物質進出），但熱與活塞功可與外界交換。'
  },
  {
    id: 'isolated' as const,
    name: '孤立系統（Isolated System）',
    matter: false,
    energy: false,
    example: '理想真空保溫瓶：既不允許物質進出，也阻絕熱量與功的傳遞（現實中保溫瓶只是近似孤立）。'
  }
]

// Tab 3: Battery discharge state function vs path function
const motorEfficiency = ref(0.65)
const batteryPaths = computed(() => calcBatteryDischargePaths(-1000, motorEfficiency.value))

function resetDefaults() {
  qJ.value = -1150
  wJ.value = 480
  selectedSystem.value = 'closed'
  motorEfficiency.value = 0.65
  emit('complete')
}

// SVG bar heights for ΔE diagram
const initialY = 120
const finalY = computed(() => {
  const scaled = Math.max(-75, Math.min(75, (energyResult.value.deltaEJ / 1800) * 75))
  return initialY - scaled
})
</script>

<template>
  <section
    id="sec-first-law"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <span class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          核心定律 · 能量守恆與正負號約定
        </span>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          熱力學第一定律、系統與狀態函數（First Law of Thermodynamics）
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

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/60 dark:bg-teal-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 從太陽能到短跑選手的衝刺
      </div>
      植物行光合作用把太陽能儲存在葡萄糖化學鍵裡，運動員吃下食物後，又將化學能轉為肌肉收縮的動能與維持體溫的熱能。<strong>熱力學第一定律</strong>告訴我們：能量只能在不同形式間轉換，絕不會憑空產生或消失。為了記帳，我們把研究的化學物質稱為<strong>系統（System）</strong>，其餘整個宇宙都稱為<strong>環境（Surroundings）</strong>。
    </div>

    <div class="mt-4">
      <UTabs
        v-model="activeTab"
        :items="tabs"
        color="primary"
        @update:model-value="emit('complete')"
      />
    </div>

    <!-- Tab 1: Energy Bank Account -->
    <div v-if="activeTab === 'bank'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <div class="lg:col-span-6 min-w-0 space-y-4">
        <div class="flex flex-wrap gap-2">
          <UButton size="xs" variant="soft" color="neutral" @click="applyEnergyScenario(-1150, 480)">
            放熱＋被壓縮（q=-1150, w=+480）
          </UButton>
          <UButton size="xs" variant="soft" color="neutral" @click="applyEnergyScenario(800, -300)">
            吸熱＋膨脹做功（q=+800, w=-300）
          </UButton>
          <UButton size="xs" variant="soft" color="neutral" @click="applyEnergyScenario(-600, -400)">
            雙重提款（q=-600, w=-400）
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-4">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-stone-200 mb-1">
              <span>熱量交換 q（+ 系統吸熱 / − 系統放熱）</span>
              <span
                class="font-mono font-bold"
                :class="qJ >= 0 ? 'text-teal-700 dark:text-teal-300' : 'text-rose-700 dark:text-rose-400'"
              >
                {{ qJ > 0 ? `+${qJ}` : qJ }} J
              </span>
            </div>
            <input
              v-model.number="qJ"
              type="range"
              min="-1500"
              max="1500"
              step="10"
              class="chem-slider"
              @input="emit('complete')"
            >
          </div>

          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-stone-200 mb-1">
              <span>功 w（+ 外界對系統做功 / − 系統對外界做功）</span>
              <span
                class="font-mono font-bold"
                :class="wJ >= 0 ? 'text-teal-700 dark:text-teal-300' : 'text-amber-700 dark:text-amber-300'"
              >
                {{ wJ > 0 ? `+${wJ}` : wJ }} J
              </span>
            </div>
            <input
              v-model.number="wJ"
              type="range"
              min="-1000"
              max="1000"
              step="10"
              class="chem-slider-amber"
              @input="emit('complete')"
            >
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">內能變化 ΔE = q + w</div>
            <div
              class="mt-1 font-mono text-lg font-bold"
              :class="energyResult.deltaEJ >= 0 ? 'text-teal-700 dark:text-teal-300' : 'text-rose-700 dark:text-rose-400'"
            >
              {{ energyResult.deltaEJ > 0 ? `+${energyResult.deltaEJ}` : energyResult.deltaEJ }} J
            </div>
          </div>
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">熱過程分類</div>
            <div class="mt-1 text-sm font-bold text-slate-900 dark:text-stone-100">
              {{
                energyResult.heatDirection === 'endothermic'
                  ? '吸熱（Endothermic, q > 0）'
                  : energyResult.heatDirection === 'exothermic'
                    ? '放熱（Exothermic, q < 0）'
                    : '絕熱（q = 0）'
              }}
            </div>
          </div>
        </div>
      </div>

      <!-- SVG Internal Energy Level Diagram -->
      <div class="lg:col-span-6 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 380 230" class="w-full h-auto max-w-full select-none">
            <!-- Y axis -->
            <line x1="48" y1="20" x2="48" y2="210" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <text x="16" y="120" fill="var(--chem-svg-text)" font-size="11" font-weight="600" transform="rotate(-90 16 120)" text-anchor="middle">
              內能 Internal Energy (E)
            </text>

            <!-- Initial State -->
            <line x1="72" :y1="initialY" x2="180" :y2="initialY" stroke="var(--chem-svg-axis)" stroke-width="3" />
            <text x="126" :y="initialY - 8" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11" font-weight="600">
              初態 E_initial
            </text>

            <!-- Final State -->
            <line
              x1="210"
              :y1="finalY"
              x2="340"
              :y2="finalY"
              :stroke="energyResult.deltaEJ >= 0 ? '#0d9488' : '#e11d48'"
              stroke-width="3"
            />
            <text
              x="275"
              :y="finalY - 8"
              text-anchor="middle"
              :fill="energyResult.deltaEJ >= 0 ? 'var(--chem-svg-teal-text)' : 'var(--chem-svg-rose-text)'"
              font-size="11"
              font-weight="700"
            >
              末態 E_final
            </text>

            <!-- Transition Arrow -->
            <line
              x1="195"
              :y1="initialY"
              x2="195"
              :y2="finalY"
              :stroke="energyResult.deltaEJ >= 0 ? '#0d9488' : '#e11d48'"
              stroke-width="2.5"
            />
            <polygon
              v-if="energyResult.deltaEJ > 0"
              :points="`195,${finalY - 2} 189,${finalY + 9} 201,${finalY + 9}`"
              fill="#0d9488"
            />
            <polygon
              v-else-if="energyResult.deltaEJ < 0"
              :points="`195,${finalY + 2} 189,${finalY - 9} 201,${finalY - 9}`"
              fill="#e11d48"
            />

            <text
              x="275"
              :y="(initialY + finalY) / 2 + 4"
              text-anchor="middle"
              fill="var(--chem-svg-text)"
              font-size="12"
              font-weight="700"
            >
              ΔE = {{ energyResult.deltaEJ > 0 ? `+${energyResult.deltaEJ}` : energyResult.deltaEJ }} J
            </text>
            <text x="195" y="218" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11">
              凡進入系統的能量（吸熱或被做功）皆為正號（存款）
            </text>
          </svg>
        </div>
      </div>
    </div>

    <!-- Tab 2: Open / Closed / Isolated -->
    <div v-else-if="activeTab === 'systems'" class="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
      <button
        v-for="sys in SYSTEM_CARDS"
        :key="sys.id"
        type="button"
        class="text-left rounded-xl border p-4 transition-all cursor-pointer"
        :class="
          selectedSystem === sys.id
            ? 'border-teal-500 bg-teal-50/50 dark:bg-teal-950/35 ring-1 ring-teal-500'
            : 'border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 hover:border-stone-300 dark:hover:border-stone-700'
        "
        @click="selectedSystem = sys.id; emit('complete')"
      >
        <div class="font-bold text-sm text-slate-900 dark:text-stone-100">{{ sys.name }}</div>
        <div class="mt-2 flex flex-wrap gap-1.5">
          <UBadge :color="sys.matter ? 'primary' : 'neutral'" variant="soft" size="xs">
            物質交換：{{ sys.matter ? '可' : '否' }}
          </UBadge>
          <UBadge :color="sys.energy ? 'secondary' : 'neutral'" variant="soft" size="xs">
            能量交換：{{ sys.energy ? '可' : '否' }}
          </UBadge>
        </div>
        <p class="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-stone-400">
          {{ sys.example }}
        </p>
      </button>
    </div>

    <!-- Tab 3: State Function vs Path Function -->
    <div v-else class="mt-4 space-y-4">
      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-stone-200 mb-1.5">
          <span>馬達轉換為機械功的效率（路徑 B）</span>
          <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ Math.round(motorEfficiency * 100) }}%</span>
        </div>
        <input
          v-model.number="motorEfficiency"
          type="range"
          min="0.1"
          max="0.9"
          step="0.05"
          class="chem-slider"
          @input="emit('complete')"
        >
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4">
          <div class="text-sm font-bold text-rose-700 dark:text-rose-400">路徑 A：銅線直接短路電池</div>
          <p class="mt-1 text-xs text-slate-600 dark:text-stone-400">未推動任何物體，電池損失的能量 100% 以熱量散失。</p>
          <div class="mt-3 space-y-1.5 font-mono text-xs sm:text-sm">
            <div class="flex justify-between"><span>熱量 q：</span><span class="font-bold text-rose-600 dark:text-rose-400">{{ batteryPaths.shortCircuit.qJ.toFixed(0) }} J</span></div>
            <div class="flex justify-between"><span>做功 w：</span><span class="font-bold text-slate-600 dark:text-stone-300">0 J</span></div>
            <div class="flex justify-between border-t border-stone-200 dark:border-stone-700 pt-1.5">
              <span>總內能變化 ΔE：</span><span class="font-bold text-slate-900 dark:text-stone-100">{{ batteryPaths.shortCircuit.deltaEJ }} J</span>
            </div>
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4">
          <div class="text-sm font-bold text-teal-700 dark:text-teal-300">路徑 B：電池驅動電扇馬達</div>
          <p class="mt-1 text-xs text-slate-600 dark:text-stone-400">部分能量轉為轉動扇葉的功，其餘才以熱散失。</p>
          <div class="mt-3 space-y-1.5 font-mono text-xs sm:text-sm">
            <div class="flex justify-between"><span>熱量 q：</span><span class="font-bold text-rose-600 dark:text-rose-400">{{ batteryPaths.motor.qJ.toFixed(0) }} J</span></div>
            <div class="flex justify-between"><span>做功 w：</span><span class="font-bold text-amber-600 dark:text-amber-300">{{ batteryPaths.motor.wJ.toFixed(0) }} J</span></div>
            <div class="flex justify-between border-t border-stone-200 dark:border-stone-700 pt-1.5">
              <span>總內能變化 ΔE：</span><span class="font-bold text-slate-900 dark:text-stone-100">{{ batteryPaths.motor.deltaEJ }} J</span>
            </div>
          </div>
        </div>
      </div>

      <UAlert
        color="secondary"
        variant="soft"
        icon="i-lucide-mountain"
        title="海拔高度 vs. 步行距離的類比"
        description="就像爬山時「海拔變化」只取決於起點與終點（狀態函數 State Function），而「走過的路程」取決於選哪條山路（路徑函數）；內能 E 是狀態函數，但熱 q 與功 w 都是路徑函數！"
      />
    </div>
  </section>
</template>
