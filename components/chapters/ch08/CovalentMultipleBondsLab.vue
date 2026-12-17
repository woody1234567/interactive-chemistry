<script setup lang="ts">
const emit = defineEmits<{ (e: 'complete'): void }>()

const h2DistancePm = ref<number>(74)

const h2State = computed(() => {
  const d = h2DistancePm.value
  if (d < 55) {
    return {
      label: '距離過近：原子核正電排斥急劇上升',
      color: 'error' as const,
      cloudOpacity: 0.45,
      note: '兩個帶正電的氫原子核靠得太近，核–核排斥力壓過電子雲吸引力，分子不穩定。'
    }
  }
  if (d <= 95) {
    return {
      label: '最佳鍵長（約 74 pm）：電子雲集中於兩核之間',
      color: 'success' as const,
      cloudOpacity: 0.92,
      note: '電子密度高度集中在兩個原子核中間，像「靜電膠水」同時拉住兩顆正電原子核，能量達最低、最穩定！'
    }
  }
  return {
    label: '距離過遠：電子雲重疊減弱、鍵結斷裂',
    color: 'warning' as const,
    cloudOpacity: 0.2,
    note: '兩顆原子核拉開後，核間電子雲密度大幅稀釋，吸引力趨近於零，退回兩顆獨立氫原子。'
  }
})

interface CovalentPreset {
  id: string
  formula: string
  nameZh: string
  bondTypeLabel: string
  bondingPairs: number
  lonePairs: number
  bondLengthInfo: string
  formulaDiagram: string
  noteZh: string
}

const covalentPresets: CovalentPreset[] = [
  {
    id: 'cl2',
    formula: 'Cl₂',
    nameZh: '氯氣（單鍵）',
    bondTypeLabel: '1 根單鍵',
    bondingPairs: 1,
    lonePairs: 6,
    bondLengthInfo: 'Cl–Cl 單鍵（199 pm）',
    formulaDiagram: ':::Cl — Cl:::',
    noteZh: '每顆氯（第 17 族）各有 7 個價電子，各拿出 1 個共用後，兩者皆達 8 電子八隅體，並各保留 3 對孤對電子。'
  },
  {
    id: 'nh3',
    formula: 'NH₃',
    nameZh: '氨氣（三根單鍵）',
    bondTypeLabel: '3 根單鍵',
    bondingPairs: 3,
    lonePairs: 1,
    bondLengthInfo: 'N–H 單鍵（101 pm）',
    formulaDiagram: 'H — N(:) — H（另接 1 顆 H）',
    noteZh: '氮（第 15 族）有 5 個價電子，與 3 顆氫共用 3 對電子達八隅體，剩餘 1 對為孤對電子。'
  },
  {
    id: 'co2',
    formula: 'CO₂',
    nameZh: '二氧化碳（雙鍵）',
    bondTypeLabel: '2 根雙鍵',
    bondingPairs: 4,
    lonePairs: 4,
    bondLengthInfo: 'C=O 雙鍵（123 pm，短於 C–O 單鍵 143 pm）',
    formulaDiagram: '::O = C = O::',
    noteZh: '碳有 4 個價電子、氧有 6 個；碳與兩側氧各共用兩對電子（雙鍵），三顆原子全數滿足八隅體。'
  },
  {
    id: 'n2',
    formula: 'N₂',
    nameZh: '氮氣（參鍵）',
    bondTypeLabel: '1 根參鍵',
    bondingPairs: 3,
    lonePairs: 2,
    bondLengthInfo: 'N≡N 參鍵僅 110 pm（遠短於 N–N 單鍵 147 pm）',
    formulaDiagram: ':N ≡ N:',
    noteZh: '兩顆氮必須共用三對電子形成極強參鍵才能達成八隅體，使氮氣成為極不活潑的氣體。'
  },
  {
    id: 'c2h2',
    formula: 'C₂H₂',
    nameZh: '乙炔（碳碳參鍵）',
    bondTypeLabel: '1 根參鍵 + 2 根單鍵',
    bondingPairs: 5,
    lonePairs: 0,
    bondLengthInfo: 'C≡C 參鍵 120 pm（短於 C=C 134 pm 與 C–C 154 pm）',
    formulaDiagram: 'H — C ≡ C — H',
    noteZh: '每顆碳形成 1 根 C–H 單鍵與 1 根 C≡C 參鍵（共 4 鍵、8 個電子），全分子無孤對電子。'
  }
]

const activePresetId = ref<string>('co2')
const activePreset = computed(
  () => covalentPresets.find((p) => p.id === activePresetId.value) ?? covalentPresets[2]!
)

function handleInteract() {
  emit('complete')
}

function resetDefaults() {
  h2DistancePm.value = 74
  activePresetId.value = 'co2'
}
</script>

<template>
  <section
    id="sec-covalent-bonds"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="primary" variant="subtle" size="sm" class="mb-1.5">
          核心概念 · 共用電子與多重鍵
        </UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          共價鍵、電子雲膠水與單／雙／參鍵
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

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 當兩顆勢均力敵的原子相遇
      </div>
      我們呼吸的空氣（N₂、O₂）、喝的水（H₂O）與構成人體的分子，絕大多數都不是離子化合物。當兩顆一模一樣的氫原子或氮原子靠近時，雙方對電子的吸引力完全相同，誰也不肯交出電子。於是它們選擇「共用電子對」，讓帶負電的電子雲集中在兩顆正電原子核之間，充當黏住原子的<strong>共價鍵（Covalent Bond）</strong>！
    </div>

    <!-- Part 1: H2 Electron Cloud Glue -->
    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
      <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span class="text-xs sm:text-sm font-bold text-slate-800 dark:text-stone-200">
            H₂ 分子核間距離模擬
          </span>
          <span class="text-xs font-bold text-teal-700 dark:text-teal-300">
            d = {{ h2DistancePm }} pm
          </span>
        </div>
        <input
          v-model.number="h2DistancePm"
          type="range"
          min="40"
          max="150"
          step="2"
          class="chem-slider mb-3"
          @input="handleInteract"
        >

        <svg viewBox="0 0 360 165" class="w-full h-auto max-w-full select-none" aria-label="氫分子共價鍵電子雲分布">
          <!-- Outer electron clouds -->
          <circle
            :cx="180 - h2DistancePm * 0.65"
            cy="78"
            r="46"
            fill="var(--chem-svg-area-teal)"
            fill-opacity="0.55"
          />
          <circle
            :cx="180 + h2DistancePm * 0.65"
            cy="78"
            r="46"
            fill="var(--chem-svg-area-teal)"
            fill-opacity="0.55"
          />
          <!-- Concentrated glue cloud between nuclei -->
          <ellipse
            cx="180"
            cy="78"
            :rx="Math.max(16, 42 - Math.abs(h2DistancePm - 74) * 0.35)"
            ry="26"
            fill="#0d9488"
            :fill-opacity="h2State.cloudOpacity * 0.55"
          />
          <!-- Two H nuclei -->
          <circle
            :cx="180 - h2DistancePm * 0.65"
            cy="78"
            r="14"
            fill="#e11d48"
            stroke="var(--chem-svg-point-stroke)"
            stroke-width="2"
          />
          <text :x="180 - h2DistancePm * 0.65" y="83" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">+</text>
          <circle
            :cx="180 + h2DistancePm * 0.65"
            cy="78"
            r="14"
            fill="#e11d48"
            stroke="var(--chem-svg-point-stroke)"
            stroke-width="2"
          />
          <text :x="180 + h2DistancePm * 0.65" y="83" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">+</text>

          <!-- Shared electrons -->
          <circle cx="174" cy="64" r="4.5" fill="#0f766e" stroke="#ffffff" stroke-width="1" />
          <circle cx="186" cy="92" r="4.5" fill="#0f766e" stroke="#ffffff" stroke-width="1" />

          <!-- Distance ruler -->
          <line
            :x1="180 - h2DistancePm * 0.65"
            y1="138"
            :x2="180 + h2DistancePm * 0.65"
            y2="138"
            stroke="var(--chem-svg-axis)"
            stroke-width="1.5"
          />
          <text x="180" y="155" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
            核間距離 {{ h2DistancePm }} pm（平衡鍵長 ≈ 74 pm）
          </text>
        </svg>

        <UAlert
          class="mt-3"
          :color="h2State.color"
          variant="subtle"
          :title="h2State.label"
          :description="h2State.note"
        />
      </div>

      <!-- Part 2: Multiple Bonds Explorer -->
      <div class="lg:col-span-6 min-w-0 space-y-3">
        <h3 class="text-sm sm:text-base font-bold text-slate-800 dark:text-stone-200">
          單鍵、雙鍵、參鍵與孤對電子對照
        </h3>
        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="p in covalentPresets"
            :key="p.id"
            size="xs"
            :color="activePresetId === p.id ? 'primary' : 'neutral'"
            :variant="activePresetId === p.id ? 'solid' : 'soft'"
            @click="activePresetId = p.id; handleInteract()"
          >
            {{ p.formula }}
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-base font-bold text-slate-900 dark:text-stone-100">
              {{ activePreset.nameZh }}（{{ activePreset.formula }}）
            </span>
            <UBadge color="primary" variant="soft" size="sm">
              {{ activePreset.bondTypeLabel }}
            </UBadge>
          </div>

          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 py-3 px-4 text-center font-mono text-base sm:text-lg font-bold tracking-wider text-teal-700 dark:text-teal-300">
            {{ activePreset.formulaDiagram }}
          </div>

          <div class="grid grid-cols-2 gap-2.5 text-xs">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="text-slate-500 dark:text-stone-400">鍵結電子對（線段）</div>
              <div class="text-base font-bold text-slate-900 dark:text-stone-100">
                {{ activePreset.bondingPairs }} 對（{{ activePreset.bondingPairs * 2 }} e⁻）
              </div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="text-slate-500 dark:text-stone-400">孤對電子（圓點對）</div>
              <div class="text-base font-bold text-amber-700 dark:text-amber-300">
                {{ activePreset.lonePairs }} 對（{{ activePreset.lonePairs * 2 }} e⁻）
              </div>
            </div>
          </div>

          <div class="text-xs font-medium text-teal-800 dark:text-teal-300">
            鍵長觀察：{{ activePreset.bondLengthInfo }}
          </div>
          <p class="text-xs sm:text-sm text-slate-700 dark:text-stone-300 leading-relaxed">
            {{ activePreset.noteZh }}
          </p>
        </div>

        <!-- N-N bond order comparison bar -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3">
          <div class="text-xs font-bold text-slate-700 dark:text-stone-300 mb-2">
            多重鍵縮短鍵長規律（以氮–氮鍵為例）
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center text-xs">
            <div class="rounded-lg bg-stone-50 dark:bg-stone-800/70 p-2">
              <div class="font-mono font-bold text-slate-900 dark:text-stone-100">N—N（單鍵）</div>
              <div class="text-slate-500 dark:text-stone-400 mt-0.5">147 pm</div>
            </div>
            <div class="rounded-lg bg-stone-50 dark:bg-stone-800/70 p-2">
              <div class="font-mono font-bold text-teal-700 dark:text-teal-300">N=N（雙鍵）</div>
              <div class="text-slate-500 dark:text-stone-400 mt-0.5">124 pm</div>
            </div>
            <div class="rounded-lg bg-teal-50/70 dark:bg-teal-950/40 p-2 border border-teal-200 dark:border-teal-800">
              <div class="font-mono font-bold text-teal-800 dark:text-teal-200">N≡N（參鍵）</div>
              <div class="text-teal-700 dark:text-teal-300 font-semibold mt-0.5">110 pm（最短最強）</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
