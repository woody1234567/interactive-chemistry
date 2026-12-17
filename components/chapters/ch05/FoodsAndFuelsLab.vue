<script setup lang="ts">
import { computed, ref } from 'vue'
import { COMMON_FUELS, FOOD_PRESETS, calcFoodFuelValue } from '~/utils/ch05Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('foods')
const tabs = [
  { label: '食物熱值與運動消耗', value: 'foods', icon: 'i-lucide-apple' },
  { label: '燃料組成與能量密度', value: 'fuels', icon: 'i-lucide-flame' }
]

// Tab 1: Foods
const selectedFoodId = ref(FOOD_PRESETS[0]!.id)
const carbG = ref(FOOD_PRESETS[0]!.carbG)
const proteinG = ref(FOOD_PRESETS[0]!.proteinG)
const fatG = ref(FOOD_PRESETS[0]!.fatG)

function applyFoodPreset(id: string) {
  const f = FOOD_PRESETS.find((item) => item.id === id)
  if (!f) return
  selectedFoodId.value = f.id
  carbG.value = f.carbG
  proteinG.value = f.proteinG
  fatG.value = f.fatG
  emit('complete')
}

const foodResult = computed(() => calcFoodFuelValue(carbG.value, proteinG.value, fatG.value))

// Tab 2: Fuels
const selectedFuelId = ref('gasoline')
const selectedFuel = computed(
  () => COMMON_FUELS.find((f) => f.id === selectedFuelId.value) ?? COMMON_FUELS[0]!
)

function resetDefaults() {
  applyFoodPreset(FOOD_PRESETS[0]!.id)
  selectedFuelId.value = 'gasoline'
  emit('complete')
}
</script>

<template>
  <section
    id="sec-foods-fuels"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <span class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          生活與能源應用 · 熱值分析
        </span>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          食物熱值、燃料能量密度與永續能源（Foods and Fuels）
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

    <div class="mt-3 rounded-xl border-l-4 border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
        背景故事 · 營養標示的大卡與全球能源轉型
      </div>
      無論是超商鮮奶盒上的熱量標示，還是發電廠與汽車燃燒的燃料，背後比較的都是同一件事：<strong>熱值（Fuel Value，每燃燒 1 克物質所釋放的能量，kJ/g）</strong>。為什麼脂肪每克熱量（38 kJ/g）是碳水化合物與蛋白質（17 kJ/g）的兩倍以上？為什麼氫氣每克熱值高達 142 kJ/g？透過下方互動計算器一探究竟！
    </div>

    <div class="mt-4">
      <UTabs
        v-model="activeTab"
        :items="tabs"
        color="primary"
        @update:model-value="emit('complete')"
      />
    </div>

    <!-- Tab 1: Foods -->
    <div v-if="activeTab === 'foods'" class="mt-4 space-y-4">
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="f in FOOD_PRESETS"
          :key="f.id"
          size="xs"
          :variant="selectedFoodId === f.id ? 'solid' : 'soft'"
          :color="selectedFoodId === f.id ? 'primary' : 'neutral'"
          @click="applyFoodPreset(f.id)"
        >
          {{ f.nameZh }}
        </UButton>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
        <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3.5">
          <div>
            <div class="flex justify-between text-xs sm:text-sm font-medium mb-1">
              <span>碳水化合物（17 kJ/g）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ carbG }} g → {{ foodResult.carbkJ.toFixed(0) }} kJ</span>
            </div>
            <input v-model.number="carbG" type="range" min="0" max="80" step="1" class="chem-slider" @input="emit('complete')">
          </div>
          <div>
            <div class="flex justify-between text-xs sm:text-sm font-medium mb-1">
              <span>蛋白質（17 kJ/g）</span>
              <span class="font-mono font-bold text-emerald-700 dark:text-emerald-300">{{ proteinG }} g → {{ foodResult.proteinkJ.toFixed(0) }} kJ</span>
            </div>
            <input v-model.number="proteinG" type="range" min="0" max="60" step="1" class="chem-slider-emerald" @input="emit('complete')">
          </div>
          <div>
            <div class="flex justify-between text-xs sm:text-sm font-medium mb-1">
              <span>脂肪（38 kJ/g，能量密度最高）</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-300">{{ fatG }} g → {{ foodResult.fatkJ.toFixed(0) }} kJ</span>
            </div>
            <input v-model.number="fatG" type="range" min="0" max="50" step="0.5" class="chem-slider-amber" @input="emit('complete')">
          </div>
        </div>

        <div class="lg:col-span-6 min-w-0 space-y-3">
          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-3">
              <div class="text-xs text-slate-500 dark:text-stone-400">總熱值（kJ / 大卡 Cal）</div>
              <div class="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-stone-100">
                {{ foodResult.totalkJ.toFixed(0) }} kJ
              </div>
              <div class="text-xs font-mono text-teal-700 dark:text-teal-300">
                ≈ {{ foodResult.totalDietaryCal.toFixed(0) }} Cal（kcal）
              </div>
            </div>
            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-3">
              <div class="text-xs text-slate-500 dark:text-stone-400">脂肪熱量占比</div>
              <div class="mt-1 font-mono text-lg font-bold text-amber-700 dark:text-amber-300">
                {{ foodResult.fatPercent.toFixed(1) }}%
              </div>
              <div class="text-xs text-slate-500 dark:text-stone-400">不溶於水，利於體內儲存</div>
            </div>
          </div>

          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 space-y-2 text-xs sm:text-sm">
            <div class="font-bold text-slate-900 dark:text-stone-100">換算成日常運動與活動消耗</div>
            <div class="flex justify-between text-slate-700 dark:text-stone-300">
              <span>慢跑距離（約 420 kJ/km）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ foodResult.runningKm.toFixed(2) }} km</span>
            </div>
            <div class="flex justify-between text-slate-700 dark:text-stone-300">
              <span>靜態閱讀／看書時間（約 7 kJ/min）</span>
              <span class="font-mono font-bold text-emerald-700 dark:text-emerald-300">{{ foodResult.lightActivityMin.toFixed(0) }} 分鐘</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Tab 2: Fuels & Renewable Energy -->
    <div v-else class="mt-4 space-y-4">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
        <div class="lg:col-span-7 min-w-0 space-y-2">
          <button
            v-for="fuel in COMMON_FUELS"
            :key="fuel.id"
            type="button"
            class="w-full text-left rounded-xl border p-3 transition cursor-pointer"
            :class="
              selectedFuelId === fuel.id
                ? 'border-teal-500 bg-teal-50/50 dark:bg-teal-950/35'
                : 'border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 hover:border-stone-300 dark:hover:border-stone-700'
            "
            @click="selectedFuelId = fuel.id; emit('complete')"
          >
            <div class="flex items-center justify-between gap-2 text-xs sm:text-sm">
              <span class="font-bold text-slate-900 dark:text-stone-100">{{ fuel.nameZh }}</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-300">{{ fuel.fuelValuekJPerG }} kJ/g</span>
            </div>
            <div class="mt-1.5 h-2 w-full rounded-full bg-stone-200 dark:bg-stone-700 overflow-hidden">
              <div
                class="h-full rounded-full transition-all"
                :class="fuel.category === 'clean' ? 'bg-teal-500' : fuel.category === 'fossil' ? 'bg-amber-500' : 'bg-emerald-500'"
                :style="{ width: `${(fuel.fuelValuekJPerG / 145) * 100}%` }"
              />
            </div>
            <div class="mt-1 flex flex-wrap gap-3 text-xs text-slate-500 dark:text-stone-400 font-mono">
              <span>C: {{ fuel.cPercent }}%</span>
              <span>H: {{ fuel.hPercent }}%</span>
              <span>O: {{ fuel.oPercent }}%</span>
            </div>
          </button>
        </div>

        <div class="lg:col-span-5 min-w-0 space-y-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-2">
            <div class="text-sm font-bold text-slate-900 dark:text-stone-100">
              {{ selectedFuel.nameZh }} 的化學解讀
            </div>
            <p class="text-xs leading-relaxed text-slate-600 dark:text-stone-400">
              燃料中 <strong>C 與 H 比例越高、O 比例越低</strong>（尚未被部分氧化），完全燃燒生成 CO₂ 與 H₂O 時釋放的能量就越多。例如松木含高達 44% 氧，熱值僅 18 kJ/g；天然氣含 23% 氫且幾乎不含氧，熱值達 49 kJ/g；純氫氣更高達 142 kJ/g！
            </p>
          </div>

          <UAlert
            color="primary"
            variant="soft"
            icon="i-lucide-sun"
            title="生質燃料與太陽能化學儲能"
            description="玉米製成的生質酒精每投入 1 J 能量約回收 1.34 J（且與糧食競爭），而巴西甘蔗製成的生質酒精可達 8.0 J 回報！未來更可利用太陽能驅動吸熱反應（CH₄ + H₂O + 熱 → CO + 3 H₂）將陽光存成化學燃料。"
          />
        </div>
      </div>
    </div>
  </section>
</template>
