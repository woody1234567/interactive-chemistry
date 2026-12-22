<script setup lang="ts">
import {
  SI_PREFIXES,
  SUBSTANCE_DENSITIES,
  celsiusToFahrenheit,
  celsiusToKelvin,
  computeBuoyancyInThreeLayers,
  computeDensity
} from '~/utils/ch01Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedPrefixIdx = ref(5) // Centi default
const tempC = ref(25)
const massG = ref(25.0)
const volumeCm3 = ref(25.0)
const selectedSubstanceId = ref('oak')

const activePrefix = computed(() => SI_PREFIXES[selectedPrefixIdx.value] ?? SI_PREFIXES[0]!)
const tempK = computed(() => celsiusToKelvin(tempC.value))
const tempF = computed(() => celsiusToFahrenheit(tempC.value))

const customDensity = computed(() => computeDensity(massG.value, volumeCm3.value))
const activeSubstance = computed(
  () => SUBSTANCE_DENSITIES.find((s) => s.id === selectedSubstanceId.value) ?? SUBSTANCE_DENSITIES[0]!
)
const buoyancy = computed(() => computeBuoyancyInThreeLayers(activeSubstance.value.densityGcm3))

function selectSubstance(id: string) {
  selectedSubstanceId.value = id
  const sub = SUBSTANCE_DENSITIES.find((s) => s.id === id)
  if (sub) {
    volumeCm3.value = 10
    massG.value = Number((sub.densityGcm3 * 10).toFixed(2))
  }
  emit('complete')
}

function resetAll() {
  selectedPrefixIdx.value = 5
  tempC.value = 25
  massG.value = 25.0
  volumeCm3.value = 25.0
  selectedSubstanceId.value = 'oak'
}
</script>

<template>
  <section
    id="sec-units-density"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div class="space-y-1">
        <UBadge variant="subtle" color="primary" size="sm">
          定量測量 · SI 單位、溫度尺度與密度
        </UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          SI 單位制、溫度與密度實驗室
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

    <div class="rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 為什麼「鐵比棉花重」其實不精確？
      </div>
      1 公斤的鐵與 1 公斤的棉花「質量」完全相同，但鐵佔據的「體積」小得多，這就是<strong>密度（Density = 質量 / 體積）</strong>的差異。為了讓世界各地的科學家能準確比較質量、長度、溫度與體積，國際間約定了統一的 SI 單位制與詞頭。
    </div>

    <!-- SI Prefix Explorer & Temperature Scales -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
      <!-- SI Prefixes -->
      <div class="min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-3">
        <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
          1. SI 詞頭尺度探索器
        </h3>
        <div class="space-y-1.5">
          <div class="flex justify-between text-xs">
            <span>數量級滑桿</span>
            <span class="font-mono font-bold text-teal-700 dark:text-teal-300">
              {{ activePrefix.prefix }} ({{ activePrefix.symbol }}) = {{ activePrefix.meaning }}
            </span>
          </div>
          <USlider
            v-model="selectedPrefixIdx"
            :min="0"
            :max="SI_PREFIXES.length - 1"
            :step="1"
            color="primary"
            @update:model-value="emit('complete')"
          />
        </div>
        <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 p-3 text-xs sm:text-sm space-y-1">
          <div class="font-semibold text-slate-800 dark:text-stone-200">
            詞頭：<span class="font-mono text-teal-700 dark:text-teal-300">{{ activePrefix.symbol }}</span>（{{ activePrefix.prefix }}，10 的 {{ activePrefix.exponent }} 次方）
          </div>
          <p class="text-slate-600 dark:text-stone-400">
            {{ activePrefix.exampleZh }}
          </p>
        </div>
        <div class="rounded-lg border border-stone-200 dark:border-stone-800 p-2.5 text-xs text-slate-600 dark:text-stone-400">
          體積衍生關係：<span class="font-mono font-semibold text-slate-800 dark:text-stone-200">1 m³ = 1000 dm³ = 1000 L</span>，且 <span class="font-mono font-semibold text-slate-800 dark:text-stone-200">1 cm³ = 1 mL</span>。
        </div>
      </div>

      <!-- Temperature Comparator -->
      <div class="min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
            2. 溫度尺度轉換（K = °C + 273.15）
          </h3>
          <div class="flex flex-wrap gap-1.5">
            <UButton size="xs" variant="soft" color="neutral" @click="tempC = -273.15; emit('complete')">絕對零度</UButton>
            <UButton size="xs" variant="soft" color="neutral" @click="tempC = 0; emit('complete')">水冰點</UButton>
            <UButton size="xs" variant="soft" color="neutral" @click="tempC = 37; emit('complete')">人體體溫</UButton>
            <UButton size="xs" variant="soft" color="neutral" @click="tempC = 100; emit('complete')">水沸點</UButton>
          </div>
        </div>

        <div class="space-y-1.5">
          <div class="flex justify-between text-xs">
            <span>攝氏溫度（°C）</span>
            <span class="font-mono font-bold text-amber-700 dark:text-amber-300">{{ tempC.toFixed(2) }} °C</span>
          </div>
          <USlider v-model="tempC" :min="-273.15" :max="150" :step="0.5" color="secondary" @update:model-value="emit('complete')" />
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <div class="rounded-lg bg-teal-50/70 dark:bg-teal-950/30 p-2.5 text-center">
            <div class="text-slate-500 dark:text-stone-400">克耳文 (SI)</div>
            <div class="font-mono text-sm font-bold text-teal-700 dark:text-teal-300">{{ tempK.toFixed(2) }} K</div>
          </div>
          <div class="rounded-lg bg-amber-50/70 dark:bg-amber-950/30 p-2.5 text-center">
            <div class="text-slate-500 dark:text-stone-400">攝氏 (°C)</div>
            <div class="font-mono text-sm font-bold text-amber-700 dark:text-amber-300">{{ tempC.toFixed(2) }} °C</div>
          </div>
          <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 p-2.5 text-center">
            <div class="text-slate-500 dark:text-stone-400">華氏 (°F)</div>
            <div class="font-mono text-sm font-bold text-slate-800 dark:text-stone-200">{{ tempF.toFixed(1) }} °F</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Density & Three-Layer Buoyancy Tank -->
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-4">
      <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
        3. 密度計算與三層液體浮沉槽
      </h3>

      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="sub in SUBSTANCE_DENSITIES.filter(s => s.state === 'solid')"
          :key="sub.id"
          size="xs"
          :color="selectedSubstanceId === sub.id ? 'primary' : 'neutral'"
          :variant="selectedSubstanceId === sub.id ? 'solid' : 'outline'"
          @click="selectSubstance(sub.id)"
        >
          {{ sub.nameZh }} ({{ sub.densityGcm3 }} g/cm³)
        </UButton>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div class="lg:col-span-5 min-w-0">
          <svg viewBox="0 0 240 205" class="w-full h-auto max-w-[240px] mx-auto md:max-w-none select-none" role="img" aria-label="三層液體密度浮沉實驗槽">
            <rect x="4" y="4" width="232" height="197" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" />
            <!-- Beaker -->
            <rect x="35" y="18" width="130" height="165" rx="6" fill="var(--chem-svg-surface-alt)" stroke="var(--chem-svg-axis)" stroke-width="2" />
            <!-- Layer 1: Hexane 0.659 -->
            <rect x="37" y="40" width="126" height="42" fill="#e0f2fe" opacity="0.85" />
            <!-- Layer 2: Water 1.00 -->
            <rect x="37" y="82" width="126" height="48" fill="#ccfbf1" opacity="0.85" />
            <!-- Layer 3: Diiodomethane 3.32 -->
            <rect x="37" y="130" width="126" height="51" fill="#fef3c7" opacity="0.9" />

            <!-- Object Sphere -->
            <circle
              cx="100"
              :cy="Math.round(28 + buoyancy.positionRatio * 145)"
              r="12"
              fill="#0f766e"
              stroke="#ffffff"
              stroke-width="2"
            />
            <text
              x="100"
              :y="Math.round(32 + buoyancy.positionRatio * 145)"
              text-anchor="middle"
              font-size="10"
              font-weight="700"
              fill="#ffffff"
            >
              {{ activeSubstance.nameZh.slice(0, 2) }}
            </text>

            <!-- Labels -->
            <text x="172" y="64" font-size="10" fill="var(--chem-svg-sky-text)">正己烷 0.66</text>
            <text x="172" y="108" font-size="10" fill="var(--chem-svg-teal-text)">水 1.00</text>
            <text x="172" y="158" font-size="10" fill="var(--chem-svg-amber-text)">二碘甲烷 3.32</text>
          </svg>
        </div>

        <div class="lg:col-span-7 min-w-0 space-y-3">
          <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 p-3 text-xs sm:text-sm">
            <div class="font-bold text-slate-900 dark:text-stone-100">
              {{ activeSubstance.nameZh }}（{{ activeSubstance.densityGcm3 }} g/cm³）
            </div>
            <p class="mt-1 text-teal-700 dark:text-teal-300 font-medium">
              {{ buoyancy.layerDescriptionZh }}
            </p>
          </div>

          <div class="space-y-2">
            <div>
              <div class="flex justify-between text-xs mb-1">
                <span>自訂質量 m（g）</span>
                <span class="font-mono font-semibold">{{ massG.toFixed(1) }} g</span>
              </div>
              <USlider v-model="massG" :min="1" :max="200" :step="0.5" color="primary" @update:model-value="emit('complete')" />
            </div>
            <div>
              <div class="flex justify-between text-xs mb-1">
                <span>自訂體積 V（cm³ 或 mL）</span>
                <span class="font-mono font-semibold">{{ volumeCm3.toFixed(1) }} cm³</span>
              </div>
              <USlider v-model="volumeCm3" :min="1" :max="100" :step="0.5" color="secondary" @update:model-value="emit('complete')" />
            </div>
            <div class="rounded-lg border border-stone-200 dark:border-stone-700 p-2.5 text-xs sm:text-sm flex flex-wrap items-center justify-between gap-2">
              <span class="text-slate-600 dark:text-stone-400">計算密度 d = m / V</span>
              <span class="font-mono font-bold text-slate-900 dark:text-stone-100">
                {{ customDensity.toFixed(2) }} g/cm³
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
