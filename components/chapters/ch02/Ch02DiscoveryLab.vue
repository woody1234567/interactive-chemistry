<script setup lang="ts">
import {
  ELECTRON_CHARGE_TO_MASS_C_PER_G,
  ELEMENTARY_CHARGE_C,
  OIL_DROP_OBSERVATIONS,
  calcCathodeRayDeflection,
  calcElectronMassFromOilDrop,
  calcRutherfordScatterFraction,
  estimateElectronsOnOilDrop
} from '~/utils/ch02Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('cathode')
const tabItems = [
  { label: '陰極射線與荷質比', value: 'cathode' },
  { label: '密立坎油滴實驗', value: 'millikan' },
  { label: '放射線與金箔散射', value: 'rutherford' }
]

// Tab 1: Cathode Ray Tube
const electricField = ref(0.5)
const magneticField = ref(0.5)

const deflection = computed(() => calcCathodeRayDeflection(electricField.value, magneticField.value))
const beamEndY = computed(() => 100 - deflection.value.net * 55)

// Tab 2: Millikan Oil Drop
const plateVoltage = ref(50) // 0..100, 50 = balanced
const selectedDropIdx = ref(0)

const currentDrop = computed(() => OIL_DROP_OBSERVATIONS[selectedDropIdx.value] ?? OIL_DROP_OBSERVATIONS[0]!)
const dropElectrons = computed(() => estimateElectronsOnOilDrop(currentDrop.value.chargeC))
const calculatedMass = computed(() => calcElectronMassFromOilDrop(ELEMENTARY_CHARGE_C, ELECTRON_CHARGE_TO_MASS_C_PER_G))

const oilDropMotionText = computed(() => {
  if (plateVoltage.value > 54) return '向上加速飄升（電力 > 重力）'
  if (plateVoltage.value < 46) return '向下加速墜落（重力 > 電力）'
  return '靜止懸浮平衡（電力 = 重力）'
})

const oilDropY = computed(() => 105 - (plateVoltage.value - 50) * 0.9)

// Tab 3: Rutherford & Radiation
const modelMode = ref<'nuclear' | 'plum'>('nuclear')
const rutherfordFraction = computed(() => calcRutherfordScatterFraction(270, 1.0e-2, 2))

function onTabChange() {
  emit('complete')
}

function resetLab() {
  electricField.value = 0.5
  magneticField.value = 0.5
  plateVoltage.value = 50
  selectedDropIdx.value = 0
  modelMode.value = 'nuclear'
}
</script>

<template>
  <section
    id="sec-discovery"
    class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900"
  >
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          實驗探索 · 次原子結構的發現
        </div>
        <h2 class="mt-0.5 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
          原子並非實心球：電子與原子核的發現（Discovery of Atomic Structure）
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

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-teal-950/35 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
        背景故事 · 真空管裡的神祕綠光
      </div>
      道耳頓曾以為原子就像一顆堅硬不可再分的撞球。然而到了十九世紀末，科學家在幾乎抽成真空的玻璃管兩端加上高壓電時，
      竟然看見螢光幕發出一道能被磁鐵彎曲的神祕射線！這證明原子內部還藏著帶電的更小粒子（Subatomic Particles）。
      切換下方三個實驗分頁，親手重現改變人類對物質認知的關鍵實驗。
    </div>

    <UTabs
      v-model="activeTab"
      :items="tabItems"
      class="mt-5"
      @update:model-value="onTabChange"
    />

    <!-- Tab 1: Cathode Ray Tube -->
    <div v-if="activeTab === 'cathode'" class="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
      <div class="min-w-0 space-y-4 lg:col-span-5">
        <p class="text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-stone-400">
          湯姆森（J. J. Thomson）在陰極射線管外同時施加彼此垂直的<strong>電場</strong>與<strong>磁場</strong>。
          當兩者力量恰好抵銷時，帶負電的電子束會走直線抵達螢光幕，藉此測得電子的荷質比（Charge-to-mass ratio）為
          <span class="font-mono font-semibold text-slate-900 dark:text-stone-100">1.76 × 10⁸ C/g</span>。
        </p>

        <div>
          <div class="mb-1 flex items-center justify-between text-xs">
            <span class="font-semibold text-slate-700 dark:text-stone-300">電場強度（向上偏轉力）</span>
            <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ (electricField * 100).toFixed(0) }}%</span>
          </div>
          <input
            v-model.number="electricField"
            type="range"
            min="0"
            max="1"
            step="0.05"
            class="chem-slider"
            @input="emit('complete')"
          >
        </div>

        <div>
          <div class="mb-1 flex items-center justify-between text-xs">
            <span class="font-semibold text-slate-700 dark:text-stone-300">磁場強度（向下偏轉力）</span>
            <span class="font-mono font-bold text-amber-700 dark:text-amber-300">{{ (magneticField * 100).toFixed(0) }}%</span>
          </div>
          <input
            v-model.number="magneticField"
            type="range"
            min="0"
            max="1"
            step="0.05"
            class="chem-slider-amber"
            @input="emit('complete')"
          >
        </div>

        <UAlert
          :color="deflection.balanced ? 'success' : 'secondary'"
          variant="subtle"
          :icon="deflection.balanced ? 'i-lucide-check-circle-2' : 'i-lucide-move-vertical'"
          :title="deflection.balanced ? '電場與磁場力平衡！電子束沿直線前進' : deflection.direction === 'up' ? '電場較強：負電電子束向正極板（上方）偏轉' : '磁場較強：電子束被磁力向下偏轉'"
        />
      </div>

      <div class="min-w-0 rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 lg:col-span-7 dark:border-stone-800 dark:bg-stone-800/40">
        <svg viewBox="0 0 420 200" class="h-auto w-full max-w-full select-none">
          <!-- Vacuum tube outline -->
          <rect x="20" y="55" width="230" height="90" rx="14" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="2" />
          <polygon points="250,65 380,30 380,170 250,135" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="2" />
          <!-- Cathode & Anode -->
          <rect x="34" y="80" width="8" height="40" rx="2" fill="#e11d48" />
          <text x="38" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-rose-text)">陰極 (−)</text>
          <rect x="88" y="75" width="8" height="20" rx="2" fill="#0d9488" />
          <rect x="88" y="105" width="8" height="20" rx="2" fill="#0d9488" />
          <text x="92" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">陽極 (+)</text>

          <!-- Charged Plates -->
          <rect x="135" y="65" width="75" height="8" rx="3" fill="#0284c7" />
          <text x="172" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-sky-text)">正電板 (+)</text>
          <rect x="135" y="127" width="75" height="8" rx="3" fill="#e11d48" />
          <text x="172" y="162" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-rose-text)">負電板 (−)</text>

          <!-- Electron beam path -->
          <path
            :d="`M 42 100 L 135 100 Q 210 100 375 ${beamEndY}`"
            fill="none"
            stroke="#10b981"
            stroke-width="3.5"
            stroke-linecap="round"
          />
          <circle cx="375" :cy="beamEndY" r="6" fill="#10b981" />
          <text x="372" y="20" text-anchor="end" font-size="11" font-weight="700" fill="var(--chem-svg-text)">螢光幕</text>
        </svg>
      </div>
    </div>

    <!-- Tab 2: Millikan Oil Drop -->
    <div v-else-if="activeTab === 'millikan'" class="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
      <div class="min-w-0 space-y-4 lg:col-span-5">
        <p class="text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-stone-400">
          密立坎（Robert Millikan）透過 X 光使油滴帶負電，再調整極板電壓讓帶電油滴懸浮。他發現每顆油滴的電量永遠是
          <span class="font-mono font-semibold text-slate-900 dark:text-stone-100">1.602 × 10⁻¹⁹ C</span> 的整數倍，
          從而確定單一電子的電量，並推算出電子質量僅約 <span class="font-mono font-semibold">9.10 × 10⁻²⁸ g</span>（約氫原子的 1/2000）。
        </p>

        <div>
          <div class="mb-1 flex items-center justify-between text-xs">
            <span class="font-semibold text-slate-700 dark:text-stone-300">調整極板電壓</span>
            <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ oilDropMotionText }}</span>
          </div>
          <input
            v-model.number="plateVoltage"
            type="range"
            min="20"
            max="80"
            step="1"
            class="chem-slider"
            @input="emit('complete')"
          >
        </div>

        <div>
          <div class="mb-1.5 text-xs font-semibold text-slate-700 dark:text-stone-300">選擇實驗測得的油滴樣本：</div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="(drop, idx) in OIL_DROP_OBSERVATIONS"
              :key="drop.label"
              size="xs"
              :variant="selectedDropIdx === idx ? 'solid' : 'soft'"
              :color="selectedDropIdx === idx ? 'primary' : 'neutral'"
              @click="selectedDropIdx = idx; emit('complete')"
            >
              {{ drop.label }}
            </UButton>
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 bg-stone-50 p-3 text-xs dark:border-stone-700 dark:bg-stone-800/50">
          <div class="flex justify-between">
            <span class="text-slate-600 dark:text-stone-400">測得油滴總電荷：</span>
            <span class="font-mono font-bold text-slate-900 dark:text-stone-100">{{ currentDrop.chargeC.toExponential(2) }} C</span>
          </div>
          <div class="mt-1 flex justify-between">
            <span class="text-slate-600 dark:text-stone-400">推估附著電子數量：</span>
            <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ dropElectrons }} 個電子 (e⁻)</span>
          </div>
          <div class="mt-1 flex justify-between">
            <span class="text-slate-600 dark:text-stone-400">換算單一電子質量：</span>
            <span class="font-mono font-bold text-emerald-700 dark:text-emerald-300">{{ calculatedMass.toExponential(2) }} g</span>
          </div>
        </div>
      </div>

      <div class="min-w-0 rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 lg:col-span-7 dark:border-stone-800 dark:bg-stone-800/40">
        <svg viewBox="0 0 380 210" class="h-auto w-full max-w-full select-none">
          <!-- Chamber -->
          <rect x="40" y="20" width="300" height="170" rx="12" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
          <!-- Top (+) plate -->
          <rect x="65" y="42" width="250" height="12" rx="3" fill="#0284c7" />
          <text x="190" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-sky-text)">正極板 (+) — 向上吸引帶負電油滴</text>
          <!-- Bottom (-) plate -->
          <rect x="65" y="158" width="250" height="12" rx="3" fill="#e11d48" />
          <text x="190" y="184" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-rose-text)">負極板 (−)</text>

          <!-- Oil drop -->
          <circle cx="190" :cy="oilDropY" r="12" fill="#f59e0b" stroke="#b45309" stroke-width="2" />
          <text x="190" :cy="oilDropY" :y="oilDropY + 4" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">
            {{ dropElectrons }}e⁻
          </text>

          <!-- Force arrows -->
          <line x1="190" :y1="oilDropY - 14" x2="190" :y2="oilDropY - 14 - plateVoltage * 0.35" stroke="#0284c7" stroke-width="2.5" />
          <text x="210" :y="oilDropY - 22" font-size="11" font-weight="600" fill="var(--chem-svg-sky-text)">電力 (qE)</text>

          <line x1="190" :y1="oilDropY + 14" x2="190" :y2="oilDropY + 32" stroke="#e11d48" stroke-width="2.5" />
          <text x="210" :y="oilDropY + 30" font-size="11" font-weight="600" fill="var(--chem-svg-rose-text)">重力 (mg)</text>
        </svg>
      </div>
    </div>

    <!-- Tab 3: Rutherford Gold Foil & Radiation -->
    <div v-else class="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
      <div class="min-w-0 space-y-4 lg:col-span-5">
        <p class="text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-stone-400">
          拉塞福（Ernest Rutherford）用帶正電的 α 粒子轟擊極薄金箔。若原子真如「梅子布丁模型」均勻分布，粒子應全部幾乎直穿；
          但實驗卻發現約極少數粒子發生<strong>大角度反彈</strong>——證明所有正電荷與幾乎全部質量都集中在極微小的<strong>原子核（Nucleus）</strong>。
        </p>

        <div class="flex flex-wrap gap-2">
          <UButton
            size="xs"
            :variant="modelMode === 'nuclear' ? 'solid' : 'soft'"
            :color="modelMode === 'nuclear' ? 'primary' : 'neutral'"
            @click="modelMode = 'nuclear'; emit('complete')"
          >
            核原子模型（真實結果）
          </UButton>
          <UButton
            size="xs"
            :variant="modelMode === 'plum' ? 'solid' : 'soft'"
            :color="modelMode === 'plum' ? 'secondary' : 'neutral'"
            @click="modelMode = 'plum'; emit('complete')"
          >
            梅子布丁模型（舊假設）
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 bg-stone-50 p-3 text-xs space-y-1.5 dark:border-stone-700 dark:bg-stone-800/50">
          <div class="font-bold text-slate-800 dark:text-stone-200">三種放射性射線比較（電場中偏轉）</div>
          <div>• <strong class="text-amber-700 dark:text-amber-300">α 射線 (2+，質量約電子 7400 倍)</strong>：向負極小幅偏轉。</div>
          <div>• <strong class="text-teal-700 dark:text-teal-300">β 射線 (1−，高速電子)</strong>：質量極輕，向正極大幅偏轉。</div>
          <div>• <strong class="text-slate-700 dark:text-stone-300">γ 射線 (0 電荷，高能電磁波)</strong>：不受電場影響，直線前進。</div>
          <div class="pt-1 text-[11px] text-slate-500 dark:text-stone-400">
            金原子直徑約 270 pm、金原子核約 0.01 pm，雙層金箔大角度散射機率僅約 {{ rutherfordFraction.toExponential(2) }}！
          </div>
        </div>
      </div>

      <div class="min-w-0 rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 lg:col-span-7 dark:border-stone-800 dark:bg-stone-800/40">
        <svg viewBox="0 0 400 210" class="h-auto w-full max-w-full select-none">
          <rect x="10" y="10" width="380" height="190" rx="12" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid-slate)" stroke-width="1.5" />
          <!-- Gold atoms column -->
          <g v-for="cy in [55, 105, 155]" :key="cy">
            <circle cx="215" :cy="cy" r="22" fill="var(--chem-svg-area-amber)" stroke="#f59e0b" stroke-width="1" opacity="0.7" />
            <circle v-if="modelMode === 'nuclear'" cx="215" :cy="cy" r="4.5" fill="#e11d48" />
          </g>

          <!-- Alpha particle rays -->
          <!-- Top ray: straight -->
          <line x1="30" y1="42" x2="365" y2="42" stroke="#0d9488" stroke-width="2.2" />
          <!-- Middle-top ray: slight deflection in nuclear, straight in plum -->
          <path
            v-if="modelMode === 'nuclear'"
            d="M 30 92 L 205 92 Q 220 92 365 72"
            fill="none"
            stroke="#0d9488"
            stroke-width="2.2"
          />
          <line v-else x1="30" y1="92" x2="365" y2="92" stroke="#0d9488" stroke-width="2.2" />

          <!-- Direct hit ray: bounce back in nuclear, straight in plum -->
          <path
            v-if="modelMode === 'nuclear'"
            d="M 30 105 L 207 105 L 85 135"
            fill="none"
            stroke="#e11d48"
            stroke-width="2.8"
          />
          <line v-else x1="30" y1="105" x2="365" y2="105" stroke="#0d9488" stroke-width="2.2" />

          <!-- Bottom ray: straight -->
          <line x1="30" y1="168" x2="365" y2="168" stroke="#0d9488" stroke-width="2.2" />

          <text x="24" y="28" font-size="11" font-weight="700" fill="var(--chem-svg-text)">α 粒子束 (2+)</text>
          <text x="215" y="192" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">
            {{ modelMode === 'nuclear' ? '極少數撞近原子核而大角度反彈' : '假設正電荷均勻分散，粒子幾乎不偏轉' }}
          </text>
        </svg>
      </div>
    </div>
  </section>
</template>
