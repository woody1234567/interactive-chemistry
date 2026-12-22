<script setup lang="ts">
import {
  PRECIPITATION_PRESETS,
  checkSolubility,
  type CommonAnion,
  type CommonCation
} from '~/utils/ch04Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedPresetId = ref<string>('pbi2')
const eqStep = ref<0 | 1 | 2>(2) // 0: molecular, 1: complete ionic, 2: net ionic
const selectedCation = ref<CommonCation>('Pb2+')
const selectedAnion = ref<CommonAnion>('SO4_2-')

const currentPreset = computed(
  () => PRECIPITATION_PRESETS.find((p) => p.id === selectedPresetId.value) ?? PRECIPITATION_PRESETS[0]!
)

const solubilityCheck = computed(() => checkSolubility(selectedCation.value, selectedAnion.value))

const cationChoices: { value: CommonCation; label: string }[] = [
  { value: 'Na+', label: 'Na⁺' },
  { value: 'K+', label: 'K⁺' },
  { value: 'NH4+', label: 'NH₄⁺' },
  { value: 'Ag+', label: 'Ag⁺' },
  { value: 'Pb2+', label: 'Pb²⁺' },
  { value: 'Ba2+', label: 'Ba²⁺' },
  { value: 'Ca2+', label: 'Ca²⁺' },
  { value: 'Mg2+', label: 'Mg²⁺' },
  { value: 'Cu2+', label: 'Cu²⁺' },
  { value: 'Fe3+', label: 'Fe³⁺' }
]

const anionChoices: { value: CommonAnion; label: string }[] = [
  { value: 'NO3-', label: 'NO₃⁻' },
  { value: 'CH3COO-', label: 'CH₃COO⁻' },
  { value: 'Cl-', label: 'Cl⁻' },
  { value: 'I-', label: 'I⁻' },
  { value: 'SO4_2-', label: 'SO₄²⁻' },
  { value: 'S_2-', label: 'S²⁻' },
  { value: 'CO3_2-', label: 'CO₃²⁻' },
  { value: 'PO4_3-', label: 'PO₄³⁻' },
  { value: 'OH-', label: 'OH⁻' }
]

const solubilitySummaryRows = [
  { group: '可溶規則', anions: 'NO₃⁻、CH₃COO⁻', exceptions: '無例外（全可溶）' },
  { group: '可溶規則', anions: 'Cl⁻、Br⁻、I⁻', exceptions: 'Ag⁺、Hg₂²⁺、Pb²⁺（不溶）' },
  { group: '可溶規則', anions: 'SO₄²⁻', exceptions: 'Sr²⁺、Ba²⁺、Hg₂²⁺、Pb²⁺（不溶）' },
  { group: '難溶規則', anions: 'S²⁻、OH⁻', exceptions: '第 1 族鹼金屬、NH₄⁺、Ca²⁺、Sr²⁺、Ba²⁺（可溶）' },
  { group: '難溶規則', anions: 'CO₃²⁻、PO₄³⁻', exceptions: '第 1 族鹼金屬、NH₄⁺（可溶）' }
]

function pickPreset(id: string) {
  selectedPresetId.value = id
  eqStep.value = 2
  emit('complete')
}

function setStep(step: 0 | 1 | 2) {
  eqStep.value = step
  emit('complete')
}

function pickCation(c: CommonCation) {
  selectedCation.value = c
  emit('complete')
}

function pickAnion(a: CommonAnion) {
  selectedAnion.value = a
  emit('complete')
}

function resetDefaults() {
  selectedPresetId.value = 'pbi2'
  eqStep.value = 2
  selectedCation.value = 'Pb2+'
  selectedAnion.value = 'SO4_2-'
}
</script>

<template>
  <section
    id="sec-precipitation"
    class="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm p-4 sm:p-6 space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 複分解與離子篩選
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          沉澱反應、溶解度規則與淨離子方程式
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

    <!-- Self-contained Background Story -->
    <div class="rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 浴室頑固白垢與「兩杯透明水倒在一起竟變出黃金雨」
      </div>
      你是否看過浴室水龍頭周圍白白的一層皂垢？那是因為「硬水」中的鈣離子（Ca²⁺）與鎂離子（Mg²⁺）遇到肥皂分子後，結合生成不溶於水的固體。在化學實驗室裡，當兩杯清澈無色的溶液混合，只要陰陽離子交換夥伴（<strong>交換／複分解反應，Metathesis Reaction</strong>）後出現溶解度低於 0.01 mol/L 的組合，就會立刻析出固體——這就是<strong>沉澱反應（Precipitation Reaction）</strong>！
    </div>

    <!-- Preset Mixer Buttons -->
    <div class="space-y-2">
      <div class="text-xs font-semibold text-slate-600 dark:text-stone-400">
        選擇要混合的兩杯水溶液：
      </div>
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="preset in PRECIPITATION_PRESETS"
          :key="preset.id"
          size="sm"
          :color="selectedPresetId === preset.id ? 'primary' : 'neutral'"
          :variant="selectedPresetId === preset.id ? 'solid' : 'soft'"
          @click="pickPreset(preset.id)"
        >
          {{ preset.titleZh }}
        </UButton>
      </div>
    </div>

    <!-- Split Lab: SVG Beaker Mixing + 3-Step Equation Builder -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <!-- Left: Beaker Mixing SVG -->
      <div class="lg:col-span-5 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
        <div class="flex items-center justify-between gap-2 mb-2">
          <span class="text-xs font-bold text-slate-700 dark:text-stone-200">燒杯混合結果</span>
          <UBadge :color="currentPreset.precipitateFormula ? 'warning' : 'neutral'" variant="subtle" size="sm">
            {{ currentPreset.precipitateFormula ? `沉澱：${currentPreset.precipitateFormula}` : '無沉澱 (NR)' }}
          </UBadge>
        </div>

        <svg
          viewBox="0 0 340 230"
          class="w-full h-auto max-w-full select-none"
          role="img"
          :aria-label="`${currentPreset.titleZh} 混合燒杯示意圖`"
        >
          <!-- Two pouring badges at top -->
          <rect x="20" y="12" width="128" height="32" rx="8" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
          <text x="84" y="32" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">
            {{ currentPreset.reactantA }}
          </text>
          <text x="170" y="33" text-anchor="middle" font-size="14" font-weight="700" fill="var(--chem-svg-muted)">+</text>
          <rect x="192" y="12" width="128" height="32" rx="8" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
          <text x="256" y="32" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">
            {{ currentPreset.reactantB }}
          </text>

          <!-- Pour arrows -->
          <path d="M 110 48 L 146 78" stroke="var(--chem-svg-axis)" stroke-width="2" stroke-dasharray="4 3" />
          <path d="M 230 48 L 194 78" stroke="var(--chem-svg-axis)" stroke-width="2" stroke-dasharray="4 3" />

          <!-- Reaction Beaker -->
          <path
            d="M 96 86 L 96 188 Q 96 198 106 198 L 234 198 Q 244 198 244 188 L 244 86"
            fill="none"
            stroke="var(--chem-svg-axis)"
            stroke-width="2.5"
          />
          <!-- Liquid fill -->
          <rect
            x="99"
            y="108"
            width="142"
            height="87"
            rx="4"
            :fill="currentPreset.solutionColorHex"
            fill-opacity="0.55"
          />

          <!-- Spectator ions floating in solution -->
          <g v-for="(ion, idx) in currentPreset.spectatorIons.slice(0, 4)" :key="'sp-' + idx">
            <circle
              :cx="124 + (idx % 2) * 86"
              :cy="126 + Math.floor(idx / 2) * 26"
              r="11"
              fill="var(--chem-svg-surface)"
              stroke="#0d9488"
              stroke-width="1.5"
            />
            <text
              :x="124 + (idx % 2) * 86"
              :y="130 + Math.floor(idx / 2) * 26"
              text-anchor="middle"
              font-size="9.5"
              font-weight="700"
              fill="var(--chem-svg-teal-text)"
            >
              {{ ion.replace('(aq)', '') }}
            </text>
          </g>

          <!-- Precipitate pile at bottom if present -->
          <g v-if="currentPreset.precipitateFormula">
            <path
              d="M 106 195 Q 140 162 172 176 Q 204 162 234 195 Z"
              :fill="currentPreset.precipitateColorHex"
              stroke="var(--chem-svg-axis)"
              stroke-width="1.4"
            />
            <text x="170" y="190" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">
              {{ currentPreset.precipitateFormula }}
            </text>
          </g>

          <text x="170" y="218" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-muted)">
            {{ currentPreset.precipitateNameZh }}
          </text>
        </svg>
      </div>

      <!-- Right: 3-Step Equation Decomposer -->
      <div class="lg:col-span-7 min-w-0 space-y-3">
        <div class="flex flex-wrap gap-2">
          <UButton
            size="xs"
            :color="eqStep === 0 ? 'primary' : 'neutral'"
            :variant="eqStep === 0 ? 'solid' : 'soft'"
            @click="setStep(0)"
          >
            1. 分子方程式
          </UButton>
          <UButton
            size="xs"
            :color="eqStep === 1 ? 'primary' : 'neutral'"
            :variant="eqStep === 1 ? 'solid' : 'soft'"
            @click="setStep(1)"
          >
            2. 完全離子方程式
          </UButton>
          <UButton
            size="xs"
            :color="eqStep === 2 ? 'primary' : 'neutral'"
            :variant="eqStep === 2 ? 'solid' : 'soft'"
            @click="setStep(2)"
          >
            3. 淨離子方程式
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-4 space-y-3">
          <div v-if="eqStep >= 0">
            <div class="text-xs font-semibold text-slate-500 dark:text-stone-400">
              步驟 1 · 分子方程式（Molecular Equation）
            </div>
            <div class="font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-stone-100 mt-1 break-words">
              {{ currentPreset.molecularEq }}
            </div>
          </div>

          <div v-if="eqStep >= 1" class="pt-2 border-t border-stone-200 dark:border-stone-700">
            <div class="text-xs font-semibold text-slate-500 dark:text-stone-400">
              步驟 2 · 完全離子方程式（僅將可溶強電解質拆成離子，沉澱維持固體式）
            </div>
            <div class="font-mono text-xs sm:text-sm text-slate-800 dark:text-stone-200 mt-1 break-words">
              {{ currentPreset.completeIonicEq }}
            </div>
            <div class="flex flex-wrap items-center gap-1.5 mt-2">
              <span class="text-xs text-slate-500 dark:text-stone-400">旁觀離子（兩側相同，可消去）：</span>
              <UBadge
                v-for="ion in currentPreset.spectatorIons"
                :key="ion"
                color="neutral"
                variant="outline"
                size="xs"
              >
                <span class="line-through">{{ ion }}</span>
              </UBadge>
            </div>
          </div>

          <div v-if="eqStep >= 2" class="pt-2 border-t border-stone-200 dark:border-stone-700">
            <div class="text-xs font-semibold text-teal-700 dark:text-teal-400">
              步驟 3 · 淨離子方程式（Net Ionic Equation）
            </div>
            <div class="font-mono text-sm sm:text-base font-bold text-teal-800 dark:text-teal-300 mt-1 break-words">
              {{ currentPreset.netIonicEq }}
            </div>
          </div>
        </div>

        <UAlert
          :color="currentPreset.precipitateFormula ? 'warning' : 'neutral'"
          variant="soft"
          icon="i-lucide-flask-conical"
          title="化學原理解析"
          :description="currentPreset.explanationZh"
        />
      </div>
    </div>

    <!-- Interactive Solubility Checker + Rules Table -->
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4 space-y-4">
      <div class="text-xs font-bold text-teal-700 dark:text-teal-400">
        互動溶解度檢測器 · 任選陽離子與陰離子組合
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div class="lg:col-span-7 min-w-0 space-y-3">
          <div>
            <div class="text-xs text-slate-500 dark:text-stone-400 mb-1.5">選擇陽離子（Cation）：</div>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                v-for="c in cationChoices"
                :key="c.value"
                size="xs"
                :color="selectedCation === c.value ? 'primary' : 'neutral'"
                :variant="selectedCation === c.value ? 'solid' : 'outline'"
                @click="pickCation(c.value)"
              >
                {{ c.label }}
              </UButton>
            </div>
          </div>
          <div>
            <div class="text-xs text-slate-500 dark:text-stone-400 mb-1.5">選擇陰離子（Anion）：</div>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                v-for="a in anionChoices"
                :key="a.value"
                size="xs"
                :color="selectedAnion === a.value ? 'secondary' : 'neutral'"
                :variant="selectedAnion === a.value ? 'solid' : 'outline'"
                @click="pickAnion(a.value)"
              >
                {{ a.label }}
              </UButton>
            </div>
          </div>
        </div>

        <div class="lg:col-span-5 min-w-0">
          <div
            class="rounded-xl p-4 border space-y-2"
            :class="solubilityCheck.soluble
              ? 'bg-emerald-50/70 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-800'
              : 'bg-amber-50/70 dark:bg-amber-950/35 border-amber-200 dark:border-amber-800'"
          >
            <div class="flex items-center justify-between gap-2">
              <span class="text-sm font-bold text-slate-900 dark:text-stone-100">
                {{ cationChoices.find((c) => c.value === selectedCation)?.label }} + {{ anionChoices.find((a) => a.value === selectedAnion)?.label }}
              </span>
              <UBadge :color="solubilityCheck.soluble ? 'success' : 'warning'" variant="solid" size="sm">
                {{ solubilityCheck.soluble ? '可溶 (aq)' : '難溶 · 沉澱 (s)' }}
              </UBadge>
            </div>
            <p class="text-xs leading-relaxed text-slate-700 dark:text-stone-300">
              {{ solubilityCheck.ruleSummaryZh }}
            </p>
          </div>
        </div>
      </div>

      <div class="w-full overflow-x-auto">
        <table class="w-full text-xs text-left border-collapse">
          <thead>
            <tr class="border-b border-stone-200 dark:border-stone-700 text-slate-600 dark:text-stone-300">
              <th class="py-2 pr-3 font-semibold">類別</th>
              <th class="py-2 pr-3 font-semibold">常見陰離子</th>
              <th class="py-2 font-semibold">重要例外</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-stone-200/70 dark:divide-stone-800 text-slate-700 dark:text-stone-300">
            <tr v-for="row in solubilitySummaryRows" :key="row.anions">
              <td class="py-2 pr-3 whitespace-nowrap font-semibold">
                <UBadge :color="row.group === '可溶規則' ? 'success' : 'warning'" variant="subtle" size="xs">
                  {{ row.group }}
                </UBadge>
              </td>
              <td class="py-2 pr-3 font-mono font-semibold whitespace-nowrap">{{ row.anions }}</td>
              <td class="py-2">{{ row.exceptions }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>
