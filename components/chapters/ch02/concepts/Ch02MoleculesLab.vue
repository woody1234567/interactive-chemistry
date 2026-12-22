<script setup lang="ts">
import { DIATOMIC_ELEMENTS, calcEmpiricalFormula } from '~/utils/ch02Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

interface MoleculePreset {
  id: string
  nameZh: string
  nameEn: string
  counts: Record<string, number>
  noteZh: string
}

const moleculePresets: MoleculePreset[] = [
  {
    id: 'glucose',
    nameZh: '葡萄糖',
    nameEn: 'Glucose',
    counts: { C: 6, H: 12, O: 6 },
    noteZh: '最大公因數為 6，因此分子式 C₆H₁₂O₆ 化簡後的實驗式為 CH₂O。'
  },
  {
    id: 'peroxide',
    nameZh: '過氧化氫（雙氧水）',
    nameEn: 'Hydrogen peroxide',
    counts: { H: 2, O: 2 },
    noteZh: '實驗式 HO 僅表示 H 與 O 為 1:1，需額外實驗才能確定分子式為 H₂O₂。'
  },
  {
    id: 'ethene',
    nameZh: '乙烯',
    nameEn: 'Ethene',
    counts: { C: 2, H: 4 },
    noteZh: '塑膠聚乙烯的單體，實驗式為 CH₂。'
  },
  {
    id: 'water',
    nameZh: '水',
    nameEn: 'Water',
    counts: { H: 2, O: 1 },
    noteZh: '下標已是最簡整數比，因此分子式與實驗式皆為 H₂O。'
  },
  {
    id: 'benzene',
    nameZh: '苯',
    nameEn: 'Benzene',
    counts: { C: 6, H: 6 },
    noteZh: '苯 (C₆H₆) 與乙炔 (C₂H₂) 具有相同的實驗式 CH，但卻是性質完全不同的化合物。'
  }
]

const selectedMolId = ref('glucose')
const selectedMol = computed(() => moleculePresets.find((m) => m.id === selectedMolId.value) ?? moleculePresets[0]!)
const empiricalResult = computed(() => calcEmpiricalFormula(selectedMol.value.counts))

type ModelRep = 'formula' | 'structural' | 'perspective' | 'ballstick' | 'spacefill'
const activeModel = ref<ModelRep>('perspective')

const modelReps: { id: ModelRep; label: string; desc: string }[] = [
  { id: 'formula', label: '分子式', desc: '僅列出實際原子種類與數目（CH₄），不顯示原子如何連接或立體形狀。' },
  { id: 'structural', label: '結構式', desc: '以短線代表共價鍵，清楚顯示原子連接順序，但未標示 3D 鍵角。' },
  { id: 'perspective', label: '透視圖', desc: '用實線（紙面內）、實心楔形（朝向讀者）與虛線楔形（深入紙面）表達立體幾何。' },
  { id: 'ballstick', label: '球棍模型', desc: '以球代表原子、棍代表化學鍵，最能精準呈現原子間的鍵角。' },
  { id: 'spacefill', label: '空間填充模型', desc: '依原子真實相對大小放大繪製，最能反映分子的實際體積與堆積方式。' }
]

const currentModelInfo = computed(() => modelReps.find((r) => r.id === activeModel.value) ?? modelReps[0]!)

function selectMol(id: string) {
  selectedMolId.value = id
  emit('complete')
}

function selectModel(id: ModelRep) {
  activeModel.value = id
  emit('complete')
}

function resetLab() {
  selectedMolId.value = 'glucose'
  activeModel.value = 'perspective'
}
</script>

<template>
  <section
    id="sec-molecules"
    class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900"
  >
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          共價鍵結 · 分子與化學式
        </div>
        <h2 class="mt-0.5 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
          分子、化學式與立體模型（Molecules & Chemical Formulas）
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
        背景故事 · 同樣是氧原子，為什麼 O₂ 救命而 O₃ 有毒？
      </div>
      自然界中只有鈍氣常以單顆獨立原子存在；大多數物質都是由原子結合而成的「分子（Molecules）」。
      空氣中維持呼吸的氧氣（O₂）與高空阻擋紫外線的臭氧（O₃）都只含氧原子，但原子數不同就造成完全不同的氣味與毒性。
      一般而言，<strong>分子化合物（Molecular Compounds）主要由非金屬元素組成</strong>。
    </div>

    <!-- 7 Diatomic Elements -->
    <div class="mt-4 rounded-xl border border-stone-200 bg-stone-50/60 p-3.5 dark:border-stone-800 dark:bg-stone-800/30">
      <div class="text-xs font-bold text-slate-700 dark:text-stone-300">
        自然界常見的七種雙原子分子（Diatomic Molecules）
      </div>
      <div class="mt-2 flex flex-wrap gap-2">
        <UBadge
          v-for="d in DIATOMIC_ELEMENTS"
          :key="d.symbol"
          color="primary"
          variant="subtle"
          size="sm"
        >
          {{ d.symbol }} {{ d.nameZh }} ({{ d.state }})
        </UBadge>
      </div>
    </div>

    <!-- Molecular vs Empirical Formula + 5 Representations -->
    <div class="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
      <!-- Empirical vs Molecular -->
      <div class="min-w-0 space-y-3 rounded-xl border border-stone-200 bg-stone-50/40 p-4 lg:col-span-6 dark:border-stone-800 dark:bg-stone-800/30">
        <div class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-stone-400">
          分子式 vs. 實驗式（Molecular vs. Empirical Formula）
        </div>
        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="m in moleculePresets"
            :key="m.id"
            size="xs"
            :variant="selectedMolId === m.id ? 'solid' : 'soft'"
            :color="selectedMolId === m.id ? 'primary' : 'neutral'"
            @click="selectMol(m.id)"
          >
            {{ m.nameZh }}
          </UButton>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-stone-200 bg-white p-3 dark:border-stone-700 dark:bg-stone-900">
            <div class="text-[11px] font-semibold text-slate-500 dark:text-stone-400">分子式 (實際原子數)</div>
            <div class="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-stone-100">
              {{ empiricalResult.molecularFormula }}
            </div>
          </div>
          <div class="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 dark:border-emerald-800/70 dark:bg-emerald-950/30">
            <div class="text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">實驗式 (最簡整數比)</div>
            <div class="mt-1 font-mono text-2xl font-extrabold text-emerald-700 dark:text-emerald-300">
              {{ empiricalResult.empiricalFormula }}
            </div>
          </div>
        </div>

        <p class="text-xs leading-relaxed text-slate-600 dark:text-stone-400">
          {{ selectedMol.noteZh }}
        </p>
      </div>

      <!-- 5 Representations of Methane CH4 -->
      <div class="min-w-0 space-y-3 rounded-xl border border-stone-200 bg-stone-50/40 p-4 lg:col-span-6 dark:border-stone-800 dark:bg-stone-800/30">
        <div class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-stone-400">
          以甲烷（CH₄）比較五種分子表示法
        </div>
        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="rep in modelReps"
            :key="rep.id"
            size="xs"
            :variant="activeModel === rep.id ? 'solid' : 'soft'"
            :color="activeModel === rep.id ? 'secondary' : 'neutral'"
            @click="selectModel(rep.id)"
          >
            {{ rep.label }}
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 bg-white p-3 dark:border-stone-700 dark:bg-stone-900">
          <svg viewBox="0 0 320 150" class="mx-auto h-auto w-full max-w-[280px] select-none">
            <!-- Formula -->
            <g v-if="activeModel === 'formula'">
              <text x="160" y="88" text-anchor="middle" font-size="42" font-weight="800" fill="var(--chem-svg-text)">CH₄</text>
            </g>

            <!-- Structural -->
            <g v-else-if="activeModel === 'structural'">
              <line x1="160" y1="36" x2="160" y2="114" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
              <line x1="114" y1="75" x2="206" y2="75" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
              <circle cx="160" cy="75" r="14" fill="var(--chem-svg-surface)" />
              <text x="160" y="80" text-anchor="middle" font-size="16" font-weight="800" fill="var(--chem-svg-text)">C</text>
              <text x="160" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="var(--chem-svg-teal-text)">H</text>
              <text x="160" y="132" text-anchor="middle" font-size="14" font-weight="700" fill="var(--chem-svg-teal-text)">H</text>
              <text x="102" y="80" text-anchor="middle" font-size="14" font-weight="700" fill="var(--chem-svg-teal-text)">H</text>
              <text x="218" y="80" text-anchor="middle" font-size="14" font-weight="700" fill="var(--chem-svg-teal-text)">H</text>
            </g>

            <!-- Perspective -->
            <g v-else-if="activeModel === 'perspective'">
              <!-- In-plane bonds -->
              <line x1="160" y1="75" x2="160" y2="28" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
              <line x1="160" y1="75" x2="110" y2="105" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
              <!-- Solid wedge (out of page) -->
              <polygon points="160,75 196,118 206,108" fill="var(--chem-svg-axis)" />
              <!-- Dashed wedge (behind page) -->
              <line x1="160" y1="75" x2="210" y2="62" stroke="var(--chem-svg-axis)" stroke-width="4" stroke-dasharray="3 3" />
              <circle cx="160" cy="75" r="13" fill="var(--chem-svg-surface)" />
              <text x="160" y="80" text-anchor="middle" font-size="15" font-weight="800" fill="var(--chem-svg-text)">C</text>
              <text x="160" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--chem-svg-teal-text)">H (紙面)</text>
              <text x="92" y="114" text-anchor="middle" font-size="13" font-weight="700" fill="var(--chem-svg-teal-text)">H (紙面)</text>
              <text x="226" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-amber-text)">H (朝前)</text>
              <text x="236" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-muted)">H (朝後)</text>
            </g>

            <!-- Ball and stick -->
            <g v-else-if="activeModel === 'ballstick'">
              <line x1="160" y1="78" x2="160" y2="30" stroke="var(--chem-svg-axis)" stroke-width="5" />
              <line x1="160" y1="78" x2="112" y2="108" stroke="var(--chem-svg-axis)" stroke-width="5" />
              <line x1="160" y1="78" x2="205" y2="112" stroke="var(--chem-svg-axis)" stroke-width="5" />
              <line x1="160" y1="78" x2="206" y2="60" stroke="var(--chem-svg-axis)" stroke-width="4" opacity="0.6" />
              <circle cx="206" cy="60" r="11" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5" />
              <circle cx="160" cy="78" r="18" fill="#334155" />
              <circle cx="160" cy="30" r="12" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5" />
              <circle cx="112" cy="108" r="12" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5" />
              <circle cx="205" cy="112" r="13" fill="#f8fafc" stroke="#64748b" stroke-width="1.5" />
            </g>

            <!-- Space filling -->
            <g v-else>
              <circle cx="195" cy="62" r="21" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1.5" />
              <circle cx="160" cy="78" r="32" fill="#334155" />
              <circle cx="160" cy="38" r="22" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5" />
              <circle cx="122" cy="100" r="22" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5" />
              <circle cx="190" cy="104" r="23" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5" />
            </g>
          </svg>
        </div>

        <p class="text-xs leading-relaxed text-slate-600 dark:text-stone-400">
          {{ currentModelInfo.desc }}
        </p>
      </div>
    </div>
  </section>
</template>
