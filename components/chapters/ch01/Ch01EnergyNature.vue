<script setup lang="ts">
import {
  computeElectrostaticEnergyRelative,
  computeKineticEnergy,
  computePropaneEnergyAndWaterLift,
  convertEnergy,
  type EnergyUnit
} from '~/utils/ch01Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const massKg = ref(2.0)
const velocityMs = ref(3.0)
const charge1 = ref(1)
const charge2 = ref(-1)
const chargeDist = ref(1.0)
const energyInput = ref(21)
const energyFromUnit = ref<EnergyUnit>('kJ')
const propaneMassKg = ref(9.0)

const kineticJ = computed(() => computeKineticEnergy(massKg.value, velocityMs.value))
const electrostaticRel = computed(() =>
  computeElectrostaticEnergyRelative(charge1.value, charge2.value, chargeDist.value)
)
const propaneStats = computed(() => computePropaneEnergyAndWaterLift(propaneMassKg.value))

const convertedEnergies = computed(() => ({
  J: convertEnergy(energyInput.value, energyFromUnit.value, 'J'),
  kJ: convertEnergy(energyInput.value, energyFromUnit.value, 'kJ'),
  cal: convertEnergy(energyInput.value, energyFromUnit.value, 'cal'),
  Cal: convertEnergy(energyInput.value, energyFromUnit.value, 'Cal')
}))

function resetAll() {
  massKg.value = 2.0
  velocityMs.value = 3.0
  charge1.value = 1
  charge2.value = -1
  chargeDist.value = 1.0
  energyInput.value = 21
  energyFromUnit.value = 'kJ'
  propaneMassKg.value = 9.0
}
</script>

<template>
  <section
    id="sec-energy"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div class="space-y-1">
        <UBadge variant="subtle" color="secondary" size="sm">
          能量轉換 · 動能、位能與化學能
        </UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          能量的本質：動能、位能與化學能
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        class="self-start sm:self-auto"
        @click="resetAll"
      >
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 露營瓦斯桶裡藏了多少能量？
      </div>
      高山冰湖與滾燙熱水都是由水分子構成，差別只在於「熱水分子的運動動能比較高」。而在露營時，一桶 9 公斤的丙烷瓦斯燃燒時能煮沸無數壺水，這些熱能原本以「化學位能」的形式儲存在原子鍵結之中。
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
      <!-- Kinetic Energy Simulator -->
      <div class="min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
            1. 動能模擬器（Eₖ = ½ mv²）
          </h3>
          <UBadge color="secondary" variant="soft" size="sm">
            {{ kineticJ.toFixed(1) }} J
          </UBadge>
        </div>

        <div class="space-y-2.5">
          <div>
            <div class="flex justify-between text-xs mb-1">
              <span>質量 m（kg）</span>
              <span class="font-mono font-semibold">{{ massKg.toFixed(1) }} kg</span>
            </div>
            <USlider v-model="massKg" :min="0.5" :max="10" :step="0.5" color="primary" @update:model-value="emit('complete')" />
          </div>
          <div>
            <div class="flex justify-between text-xs mb-1">
              <span>速率 v（m/s）</span>
              <span class="font-mono font-semibold">{{ velocityMs.toFixed(1) }} m/s</span>
            </div>
            <USlider v-model="velocityMs" :min="0" :max="12" :step="0.5" color="secondary" @update:model-value="emit('complete')" />
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3">
          <svg viewBox="0 0 280 95" class="w-full h-auto max-w-full select-none" role="img" aria-label="動能與速度質量關係圖">
            <rect x="4" y="4" width="272" height="87" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" />
            <!-- Energy bar -->
            <rect x="20" y="22" width="240" height="18" rx="6" fill="var(--chem-svg-grid)" />
            <rect
              x="20"
              y="22"
              :width="Math.min(240, Math.round((kineticJ / 720) * 240))"
              height="18"
              rx="6"
              fill="#d97706"
            />
            <text x="140" y="58" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">
              Eₖ = 0.5 × {{ massKg.toFixed(1) }} × ({{ velocityMs.toFixed(1) }})² = {{ kineticJ.toFixed(1) }} J
            </text>
            <text x="140" y="76" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
              速率加倍時，動能變為原來的 4 倍！
            </text>
          </svg>
        </div>
      </div>

      <!-- Electrostatic Potential Energy -->
      <div class="min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
            2. 靜電位能（化學鍵結基礎）
          </h3>
          <UBadge :color="electrostaticRel < 0 ? 'primary' : 'error'" variant="soft" size="sm">
            {{ electrostaticRel < 0 ? '異性相吸（較穩定）' : '同性相斥（高位能）' }}
          </UBadge>
        </div>

        <div class="flex flex-wrap gap-2">
          <UButton
            size="xs"
            :color="charge1 * charge2 < 0 ? 'primary' : 'neutral'"
            :variant="charge1 * charge2 < 0 ? 'solid' : 'outline'"
            @click="charge1 = 1; charge2 = -1; emit('complete')"
          >
            異性電荷（+1, −1）
          </UButton>
          <UButton
            size="xs"
            :color="charge1 * charge2 > 0 ? 'error' : 'neutral'"
            :variant="charge1 * charge2 > 0 ? 'solid' : 'outline'"
            @click="charge1 = 1; charge2 = 1; emit('complete')"
          >
            同性電荷（+1, +1）
          </UButton>
        </div>

        <div class="space-y-1.5">
          <div class="flex justify-between text-xs">
            <span>電荷間距 r（nm）</span>
            <span class="font-mono font-semibold">{{ chargeDist.toFixed(2) }} nm</span>
          </div>
          <USlider v-model="chargeDist" :min="0.3" :max="2.5" :step="0.1" color="primary" @update:model-value="emit('complete')" />
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3">
          <svg viewBox="0 0 280 95" class="w-full h-auto max-w-full select-none" role="img" aria-label="靜電位能示意圖">
            <rect x="4" y="4" width="272" height="87" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" />
            <circle :cx="140 - chargeDist * 40" cy="40" r="14" fill="#e11d48" />
            <text :x="140 - chargeDist * 40" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">+</text>
            <circle :cx="140 + chargeDist * 40" cy="40" r="14" :fill="charge2 < 0 ? '#2563eb' : '#e11d48'" />
            <text :x="140 + chargeDist * 40" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">
              {{ charge2 < 0 ? '−' : '+' }}
            </text>
            <text x="140" y="76" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)">
              相對靜電位能 ∝ {{ electrostaticRel.toFixed(2) }}（距離越近交互作用越強）
            </text>
          </svg>
        </div>
      </div>
    </div>

    <!-- Energy Units & Chemical Fuel -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
      <div class="min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-3">
        <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
          3. 能量單位即時換算（1 cal = 4.184 J）
        </h3>
        <div class="flex flex-wrap items-center gap-2">
          <UInput
            v-model.number="energyInput"
            type="number"
            size="sm"
            class="w-28"
            @update:model-value="emit('complete')"
          />
          <UButton
            v-for="u in (['J', 'kJ', 'cal', 'Cal'] as EnergyUnit[])"
            :key="u"
            size="xs"
            :color="energyFromUnit === u ? 'primary' : 'neutral'"
            :variant="energyFromUnit === u ? 'solid' : 'outline'"
            @click="energyFromUnit = u; emit('complete')"
          >
            {{ u === 'Cal' ? 'Cal (kcal)' : u }}
          </UButton>
        </div>
        <div class="grid grid-cols-2 gap-2 text-xs">
          <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 p-2.5">
            <div class="text-slate-500 dark:text-stone-400">焦耳 (J)</div>
            <div class="font-mono font-bold text-slate-800 dark:text-stone-100">{{ convertedEnergies.J.toExponential(3) }}</div>
          </div>
          <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 p-2.5">
            <div class="text-slate-500 dark:text-stone-400">千焦 (kJ)</div>
            <div class="font-mono font-bold text-slate-800 dark:text-stone-100">{{ convertedEnergies.kJ.toFixed(3) }}</div>
          </div>
          <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 p-2.5">
            <div class="text-slate-500 dark:text-stone-400">卡 (cal)</div>
            <div class="font-mono font-bold text-slate-800 dark:text-stone-100">{{ convertedEnergies.cal.toFixed(1) }}</div>
          </div>
          <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 p-2.5">
            <div class="text-slate-500 dark:text-stone-400">食品大卡 (Cal / kcal)</div>
            <div class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ convertedEnergies.Cal.toFixed(3) }}</div>
          </div>
        </div>
      </div>

      <div class="min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-3">
        <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
          4. 化學能的威力：丙烷燃燒 vs. 重力位能
        </h3>
        <div class="space-y-1.5">
          <div class="flex justify-between text-xs">
            <span>丙烷（C₃H₈）質量（46 kJ/g）</span>
            <span class="font-mono font-semibold text-amber-700 dark:text-amber-300">{{ propaneMassKg.toFixed(1) }} kg</span>
          </div>
          <USlider v-model="propaneMassKg" :min="1" :max="15" :step="0.5" color="secondary" @update:model-value="emit('complete')" />
        </div>
        <div class="rounded-lg bg-amber-50/60 dark:bg-amber-950/30 p-3 text-xs sm:text-sm space-y-1 text-slate-700 dark:text-stone-300">
          <div>
            釋放總熱能：<span class="font-mono font-bold text-amber-800 dark:text-amber-300">{{ propaneStats.energyKJ.toExponential(2) }} kJ</span>
          </div>
          <div>
            相當於將 <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ propaneStats.waterMassKg.toExponential(2) }} kg</span> 的水抽高至 75 公尺（w = m·g·d）！
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
