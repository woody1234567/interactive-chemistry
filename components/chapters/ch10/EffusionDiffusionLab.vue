<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  diffusionMeetingPosition,
  grahamEffusionRatio,
  meanFreePathNm,
  unknownMolarMassFromEffusion,
  uraniumEnrichmentFraction
} from '~/utils/ch10Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeTab = ref<'graham' | 'tube' | 'mfp'>('graham')
const tabItems = [
  { label: '格雷姆逸散定律', value: 'graham' },
  { label: 'HCl / NH₃ 擴散煙環', value: 'tube' },
  { label: '平均自由徑與鈾濃縮', value: 'mfp' }
]

const gasChoices = [
  { id: 'h2', label: 'H₂ (2.02)', mm: 2.016 },
  { id: 'he', label: 'He (4.00)', mm: 4.003 },
  { id: 'ch4', label: 'CH₄ (16.04)', mm: 16.04 },
  { id: 'nh3', label: 'NH₃ (17.03)', mm: 17.03 },
  { id: 'n2', label: 'N₂ (28.01)', mm: 28.014 },
  { id: 'o2', label: 'O₂ (32.00)', mm: 31.998 },
  { id: 'ar', label: 'Ar (39.95)', mm: 39.948 },
  { id: 'cl2', label: 'Cl₂ (70.91)', mm: 70.906 }
]

const gas1Id = ref('he')
const gas2Id = ref('ar')

const gas1 = computed(() => gasChoices.find((g) => g.id === gas1Id.value) ?? gasChoices[1]!)
const gas2 = computed(() => gasChoices.find((g) => g.id === gas2Id.value) ?? gasChoices[6]!)
const rateRatio = computed(() => grahamEffusionRatio(gas1.value.mm, gas2.value.mm))

// Unknown gas identifier (Sample Exercise 10.14 style)
const relRateVsO2 = ref(0.355)
const unknownMM = computed(() => unknownMolarMassFromEffusion(32.0, Math.max(0.1, relRateVsO2.value)))

// Tab 2: HCl / NH3 diffusion glass tube (100 cm)
const tubeLengthCm = 100
const leftMM = ref(36.46) // HCl
const rightMM = ref(17.03) // NH3
const tubeRes = computed(() => diffusionMeetingPosition(tubeLengthCm, leftMM.value, rightMM.value))
const ringSvgX = computed(() => 48 + (tubeRes.value.distanceFromLeftCm / tubeLengthCm) * 264)

// Tab 3: Mean free path & Uranium enrichment
const mfpPressureKpa = ref(101.325)
const mfpNm = computed(() => meanFreePathNm(298, mfpPressureKpa.value, 0.37))
const enrichStages = ref(500)
const enrichedPct = computed(() => uraniumEnrichmentFraction(0.0072, enrichStages.value) * 100)

function resetDefaults() {
  activeTab.value = 'graham'
  gas1Id.value = 'he'
  gas2Id.value = 'ar'
  relRateVsO2.value = 0.355
  leftMM.value = 36.46
  rightMM.value = 17.03
  mfpPressureKpa.value = 101.325
  enrichStages.value = 500
}
</script>

<template>
  <section
    id="sec-effusion-diffusion"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 分子傳輸現象
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          逸散、擴散、格雷姆定律與平均自由徑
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
        背景故事 · 分子每秒飛 500 公尺，為何香水味卻要幾分鐘才飄到對面？
      </div>
      無色無味的天然氣必須加入微量惡臭的乙硫醇（C₂H₅SH）才能讓人聞到漏氣。氣體透過微小針孔逃逸稱為<strong>逸散（Effusion）</strong>，而在另一種氣體中散開則稱為<strong>擴散（Diffusion）</strong>。雖然室溫下分子移動極快，但在大氣中每秒會與周遭分子碰撞高達 10¹⁰ 次，走走停停的「折線隨機漫步」大幅拖慢了氣味擴散的速度！
    </div>

    <div class="mt-5">
      <UTabs
        v-model="activeTab"
        :items="tabItems"
        @update:model-value="emit('complete')"
      />
    </div>

    <!-- Tab 1: Graham's Law -->
    <div v-if="activeTab === 'graham'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-6 min-w-0 space-y-4">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
            雙氣體針孔逸散競賽（r₁ / r₂ = √(ℳ₂ / ℳ₁)）
          </div>
          <div>
            <div class="text-xs text-slate-600 dark:text-stone-400 mb-1.5">氣體 1（分子 1）：</div>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                v-for="g in gasChoices"
                :key="g.id"
                size="xs"
                :color="gas1Id === g.id ? 'primary' : 'neutral'"
                :variant="gas1Id === g.id ? 'solid' : 'soft'"
                @click="gas1Id = g.id; emit('complete')"
              >
                {{ g.label }}
              </UButton>
            </div>
          </div>
          <div>
            <div class="text-xs text-slate-600 dark:text-stone-400 mb-1.5">氣體 2（分子 2）：</div>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                v-for="g in gasChoices"
                :key="g.id"
                size="xs"
                :color="gas2Id === g.id ? 'secondary' : 'neutral'"
                :variant="gas2Id === g.id ? 'solid' : 'soft'"
                @click="gas2Id = g.id; emit('complete')"
              >
                {{ g.label }}
              </UButton>
            </div>
          </div>
        </div>

        <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/30 p-4">
          <div class="text-xs text-teal-800 dark:text-teal-300">
            逸散速率比（r₁ / r₂）
          </div>
          <div class="mt-1 font-mono text-2xl font-bold text-teal-900 dark:text-teal-200">
            {{ rateRatio.toFixed(2) }} 倍
          </div>
          <p class="mt-1.5 text-xs text-slate-600 dark:text-stone-400">
            {{ rateRatio >= 1
              ? `${gas1.label} 的逸散速率是 ${gas2.label} 的 ${rateRatio.toFixed(2)} 倍（較輕者漏氣更快！）`
              : `${gas2.label} 較輕，其逸散速率是 ${gas1.label} 的 ${(1 / rateRatio).toFixed(2)} 倍。` }}
          </p>
        </div>
      </div>

      <!-- Unknown gas molar mass finder -->
      <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 flex flex-col justify-between gap-3">
        <div class="space-y-3">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
            未知氣體反推器（相對於 O₂ = 32.0 g/mol）
          </div>
          <div>
            <div class="flex justify-between text-xs sm:text-sm">
              <span>未知氣體逸散速率比（r<sub>x</sub> / r<sub>O₂</sub>）</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-300">{{ relRateVsO2.toFixed(3) }}</span>
            </div>
            <input
              v-model.number="relRateVsO2"
              type="range"
              min="0.25"
              max="4.0"
              step="0.005"
              class="chem-slider-amber mt-1.5"
              @input="emit('complete')"
            >
          </div>
        </div>

        <div class="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/60 dark:bg-amber-950/30 p-4">
          <div class="text-xs text-amber-800 dark:text-amber-300">
            推算未知氣體莫耳質量（ℳ<sub>x</sub> = 32.0 / (r<sub>x</sub> / r<sub>O₂</sub>)²）
          </div>
          <div class="mt-1 font-mono text-2xl font-bold text-amber-900 dark:text-amber-200">
            {{ unknownMM.toFixed(1) }} g/mol
          </div>
          <div class="mt-1 text-xs text-slate-600 dark:text-stone-400">
            提示：當 r<sub>x</sub> / r<sub>O₂</sub> = 0.355 時，算得 ℳ<sub>x</sub> ≈ 254 g/mol，對應雙原子碘蒸氣 I₂（2 × 126.9）！
          </div>
        </div>
      </div>
    </div>

    <!-- Tab 2: HCl / NH3 White Ring Experiment -->
    <div v-else-if="activeTab === 'tube'" class="mt-4 space-y-4">
      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
        <svg viewBox="0 0 360 140" class="w-full h-auto max-w-full select-none" role="img" aria-label="HCl與NH3玻璃管擴散生成白色氯化銨煙環示意圖">
          <!-- Glass tube -->
          <rect x="44" y="42" width="272" height="36" rx="6" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="2.2" />
          <!-- Left cotton plug (HCl) -->
          <rect x="34" y="46" width="14" height="28" rx="4" fill="#d97706" />
          <!-- Right cotton plug (NH3) -->
          <rect x="312" y="46" width="14" height="28" rx="4" fill="#0d9488" />
          <!-- Midpoint dashed line -->
          <line x1="180" y1="36" x2="180" y2="86" stroke="var(--chem-svg-muted-slate)" stroke-dasharray="3 3" />
          <text x="180" y="99" text-anchor="middle" font-size="10.5" fill="var(--chem-svg-muted)">中點 (50 cm)</text>

          <!-- White NH4Cl smoke ring -->
          <rect :x="ringSvgX - 5" y="44" width="10" height="32" rx="3" fill="#0284c7" opacity="0.85" />
          <text :x="ringSvgX" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-sky-text)">
            NH₄Cl(s) 白色煙環 ({{ tubeRes.distanceFromLeftCm.toFixed(1) }} cm)
          </text>

          <text x="40" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">
            左端：{{ leftMM.toFixed(1) }} g/mol
          </text>
          <text x="318" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">
            右端：{{ rightMM.toFixed(1) }} g/mol
          </text>
        </svg>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4">
        <div>
          <div class="flex justify-between text-xs sm:text-sm">
            <span>左端氣體莫耳質量（預設 HCl = 36.46）</span>
            <span class="font-mono font-bold text-amber-700 dark:text-amber-300">{{ leftMM.toFixed(1) }} g/mol</span>
          </div>
          <input v-model.number="leftMM" type="range" min="10" max="100" step="0.5" class="chem-slider-amber mt-1.5" @input="emit('complete')">
        </div>
        <div>
          <div class="flex justify-between text-xs sm:text-sm">
            <span>右端氣體莫耳質量（預設 NH₃ = 17.03）</span>
            <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ rightMM.toFixed(1) }} g/mol</span>
          </div>
          <input v-model.number="rightMM" type="range" min="10" max="100" step="0.5" class="chem-slider mt-1.5" @input="emit('complete')">
        </div>
      </div>

      <p class="text-xs sm:text-sm text-slate-600 dark:text-stone-300 leading-relaxed">
        因為 NH₃（17.03 g/mol）比 HCl（36.46 g/mol）輕得多，擴散速率約為 HCl 的 1.46 倍，兩者會在距離 HCl 端約 <strong>40.6 cm</strong> 處（明顯偏向較重的 HCl 一側）相遇，反應生成白色固體煙環：NH₃(g) + HCl(g) → NH₄Cl(s)。
      </p>
    </div>

    <!-- Tab 3: Mean Free Path & Uranium Enrichment -->
    <div v-else class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
        <div class="text-sm font-bold text-slate-900 dark:text-stone-100">
          平均自由徑（Mean Free Path）與氣壓
        </div>
        <div>
          <div class="flex justify-between text-xs sm:text-sm">
            <span>環境壓力 P</span>
            <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ mfpPressureKpa.toFixed(1) }} kPa</span>
          </div>
          <input v-model.number="mfpPressureKpa" type="range" min="1" max="300" step="1" class="chem-slider mt-1.5" @input="emit('complete')">
        </div>
        <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3">
          <div class="text-xs text-slate-500 dark:text-stone-400">空氣分子平均自由徑 λ（25 °C）</div>
          <div class="mt-1 font-mono text-2xl font-bold text-teal-700 dark:text-teal-300">
            {{ mfpNm < 1000 ? `${mfpNm.toFixed(1)} nm` : `${(mfpNm / 1000).toFixed(2)} μm` }}
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
          海平面（101.3 kPa）下分子走約 60–70 nm 就會撞到鄰居；但在海拔 100 km 的稀薄高空，平均自由徑暴增超過一百萬倍、可達約 10 cm！
        </p>
      </div>

      <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
        <div class="text-sm font-bold text-slate-900 dark:text-stone-100">
          工程應用：氣體擴散法濃縮鈾（²³⁵UF₆ vs ²³⁸UF₆）
        </div>
        <div>
          <div class="flex justify-between text-xs sm:text-sm">
            <span>多孔薄膜級聯次數（單級分離因子 α = 1.0043）</span>
            <span class="font-mono font-bold text-amber-700 dark:text-amber-300">{{ enrichStages }} 級</span>
          </div>
          <input v-model.number="enrichStages" type="range" min="0" max="1500" step="25" class="chem-slider-amber mt-1.5" @input="emit('complete')">
        </div>
        <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3">
          <div class="text-xs text-slate-500 dark:text-stone-400">濃縮後 ²³⁵U 同位素比例（天然僅 0.72%）</div>
          <div class="mt-1 font-mono text-2xl font-bold text-amber-700 dark:text-amber-300">
            {{ enrichedPct.toFixed(2) }}%
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
          由於 ²³⁵UF₆（349.03）與 ²³⁸UF₆（352.04）質量差異極小，單次穿透僅濃縮 1.0043 倍，因此需要重複數百至上千級，現代則多改用更省電的離心機分離。
        </p>
      </div>
    </div>
  </section>
</template>
