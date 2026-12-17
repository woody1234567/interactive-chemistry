<script setup lang="ts">
import { computed, ref } from 'vue'
import { OXIDE_EXPERIMENTS } from '~/utils/ch07Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedOxideId = ref('co2')
const reagentMode = ref<'water' | 'neutralize'>('water')

const selectedOxide = computed(() =>
  OXIDE_EXPERIMENTS.find((o) => o.id === selectedOxideId.value) ?? OXIDE_EXPERIMENTS[3]!
)

const beakerLiquidColor = computed(() => {
  if (reagentMode.value === 'neutralize') {
    if (selectedOxide.value.id === 'nio') return '#10b981' // Green Ni(NO3)2 solution
    return '#38bdf8' // Clear/neutralized salt solution
  }
  return selectedOxide.value.btbWaterHex
})

const beakerStatusLabel = computed(() => {
  if (reagentMode.value === 'neutralize') {
    return selectedOxide.value.category === 'metal-basic'
      ? '與酸中和 → 溶解生成鹽類 + 水'
      : '與鹼中和 → 生成鹽類 + 水'
  }
  if (!selectedOxide.value.waterSoluble) return '不溶於純水（底部沉積固體）'
  return selectedOxide.value.category === 'metal-basic'
    ? '生成鹼性溶液（指示劑呈深藍）'
    : '生成酸性溶液（指示劑轉黃）'
})

function selectOxide(id: string) {
  selectedOxideId.value = id
  emit('complete')
}

function setReagent(mode: 'water' | 'neutralize') {
  reagentMode.value = mode
  emit('complete')
}

function resetDefaults() {
  selectedOxideId.value = 'co2'
  reagentMode.value = 'water'
}
</script>

<template>
  <section
    id="sec-metals-oxides"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div class="space-y-1">
        <div class="flex flex-wrap items-center gap-2">
          <UBadge color="primary" variant="subtle" size="sm">巨觀性質分類</UBadge>
          <UBadge color="secondary" variant="soft" size="sm">金屬氧化物呈鹼性 · 非金屬氧化物呈酸性</UBadge>
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          7. 金屬、非金屬、類金屬與氧化物酸鹼反應台
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 同族不同命：從鑽石、電腦晶片到柔軟的鉛
      </div>
      看看第 14 族的元素：最上方的碳（C）能形成極硬的鑽石與構成生命的分子；中間的矽（Si）與鍺（Ge）是<strong>類金屬（Metalloids）</strong>，外觀像金屬卻脆而易碎，加入微量「摻雜劑（Dopants）」就能精準控制導電度，成為現代積體電路與晶片的心臟；再往下到錫（Sn）與鉛（Pb），則成了柔軟的金屬。元素表現金屬特性的傾向稱為<strong>金屬性（Metallic Character）</strong>，它在週期表上由左到右遞減、由上到下遞增——方向正好與第一游離能相反！
    </div>

    <!-- Interactive Oxide Beaker Lab -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <div class="lg:col-span-6 space-y-4 min-w-0">
        <div class="space-y-2">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-300">選擇要投入燒杯的氧化物：</div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="ox in OXIDE_EXPERIMENTS"
              :key="ox.id"
              size="xs"
              :color="selectedOxideId === ox.id ? (ox.category === 'metal-basic' ? 'primary' : 'secondary') : 'neutral'"
              :variant="selectedOxideId === ox.id ? 'solid' : 'soft'"
              @click="selectOxide(ox.id)"
            >
              {{ ox.formula }}（{{ ox.nameZh }}）
            </UButton>
          </div>
        </div>

        <div class="flex flex-wrap gap-2">
          <UButton
            size="xs"
            :color="reagentMode === 'water' ? 'primary' : 'neutral'"
            :variant="reagentMode === 'water' ? 'solid' : 'outline'"
            @click="setReagent('water')"
          >
            加入純水 + 溴瑞香草酚藍指示劑
          </UButton>
          <UButton
            size="xs"
            :color="reagentMode === 'neutralize' ? 'secondary' : 'neutral'"
            :variant="reagentMode === 'neutralize' ? 'solid' : 'outline'"
            @click="setReagent('neutralize')"
          >
            {{ selectedOxide.category === 'metal-basic' ? '加入強酸（HNO₃ / HCl）' : '加入強鹼（NaOH）' }}
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-2.5">
          <div class="flex flex-wrap items-center gap-2">
            <UBadge :color="selectedOxide.category === 'metal-basic' ? 'primary' : 'secondary'" variant="solid" size="sm">
              {{ selectedOxide.category === 'metal-basic' ? '金屬氧化物（鹼性）' : '非金屬氧化物（酸性）' }}
            </UBadge>
            <UBadge color="neutral" variant="soft" size="sm">{{ selectedOxide.stateAtRT }}</UBadge>
          </div>
          <div class="font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-stone-100 bg-white dark:bg-stone-900 rounded-lg px-3 py-2 border border-stone-200 dark:border-stone-700">
            {{ reagentMode === 'water' ? selectedOxide.waterEquation : selectedOxide.acidOrBaseEquation }}
          </div>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-stone-400 leading-relaxed">
            {{ selectedOxide.explanationZh }}
          </p>
        </div>
      </div>

      <!-- Beaker SVG -->
      <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4 flex flex-col items-center">
        <svg viewBox="0 0 320 205" class="w-full max-w-[300px] h-auto select-none">
          <!-- Beaker outline -->
          <path
            d="M 85 35 L 85 160 Q 85 175 100 175 L 220 175 Q 235 175 235 160 L 235 35"
            fill="none"
            stroke="var(--chem-svg-axis)"
            stroke-width="2.5"
          />
          <line x1="78" y1="35" x2="242" y2="35" stroke="var(--chem-svg-axis)" stroke-width="2.5" stroke-linecap="round" />

          <!-- Liquid fill -->
          <path
            d="M 88 86 L 88 159 Q 88 172 100 172 L 220 172 Q 232 172 232 159 L 232 86 Z"
            :fill="beakerLiquidColor"
            fill-opacity="0.42"
          />
          <line x1="88" y1="86" x2="232" y2="86" :stroke="beakerLiquidColor" stroke-width="2" />

          <!-- Insoluble NiO sediment when in water -->
          <g v-if="reagentMode === 'water' && !selectedOxide.waterSoluble">
            <ellipse cx="160" cy="166" rx="44" ry="7" fill="#15803d" opacity="0.85" />
            <text x="160" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">
              不溶固體 {{ selectedOxide.formula }}
            </text>
          </g>

          <!-- Dry ice CO2 bubbles / mist -->
          <g v-if="selectedOxide.id === 'co2'">
            <circle cx="135" cy="135" r="5" fill="#ffffff" fill-opacity="0.7" />
            <circle cx="165" cy="115" r="6" fill="#ffffff" fill-opacity="0.7" />
            <circle cx="185" cy="140" r="4" fill="#ffffff" fill-opacity="0.7" />
            <ellipse cx="160" cy="58" rx="46" ry="12" fill="var(--chem-svg-muted-slate)" fill-opacity="0.22" />
            <text x="160" y="62" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">CO₂ 昇華白霧</text>
          </g>

          <!-- Formula badge in beaker -->
          <text x="160" y="128" text-anchor="middle" font-size="15" font-weight="700" fill="var(--chem-svg-text)">
            {{ selectedOxide.formula }}
          </text>
          <text x="160" y="196" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">
            {{ beakerStatusLabel }}
          </text>
        </svg>
      </div>
    </div>

    <!-- Characteristic Comparison Table -->
    <div class="w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
      <table class="w-full text-left text-xs sm:text-sm border-collapse">
        <thead class="bg-stone-100/80 dark:bg-stone-800/80 text-slate-700 dark:text-stone-200">
          <tr>
            <th class="px-3 py-2 font-semibold">比較項目</th>
            <th class="px-3 py-2 font-semibold text-teal-800 dark:text-teal-300">金屬（Metals）</th>
            <th class="px-3 py-2 font-semibold text-amber-800 dark:text-amber-300">非金屬（Nonmetals）</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-stone-200 dark:divide-stone-800 text-slate-700 dark:text-stone-300">
          <tr>
            <td class="px-3 py-2 font-medium">外觀與機械性質</td>
            <td class="px-3 py-2">具金屬光澤，富延展性；除汞（Hg）外室溫皆為固態</td>
            <td class="px-3 py-2">無金屬光澤，固態多為脆性；涵蓋氣、液、固三態</td>
          </tr>
          <tr>
            <td class="px-3 py-2 font-medium">導電與導熱</td>
            <td class="px-3 py-2">優良導體（第一游離能低，電子易移動）</td>
            <td class="px-3 py-2">不良導體（絕緣體；類金屬如 Si 為半導體）</td>
          </tr>
          <tr>
            <td class="px-3 py-2 font-medium">水溶液中常見離子</td>
            <td class="px-3 py-2">易氧化失去電子形成陽離子（過渡金屬常有多種價數，如 Fe²⁺/Fe³⁺）</td>
            <td class="px-3 py-2">易獲得電子形成陰離子（Cl⁻、O²⁻）或含氧陰離子</td>
          </tr>
          <tr>
            <td class="px-3 py-2 font-medium">氧化物酸鹼性</td>
            <td class="px-3 py-2">多為離子固體，呈<strong>鹼性</strong>（與水生氫氧化物，或與酸中和）</td>
            <td class="px-3 py-2">多為分子化合物，呈<strong>酸性</strong>（與水生酸，或與鹼中和）</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
