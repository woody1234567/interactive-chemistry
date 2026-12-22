<script setup lang="ts">
import { computed, ref } from 'vue'
import { analyze1sMoSpecies } from '~/utils/ch09Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

interface Mo1sPreset {
  id: string
  formula: string
  nameZh: string
  electrons: number
  leftAtomLabel: string
  leftElectrons: number
  rightAtomLabel: string
  rightElectrons: number
  noteZh: string
}

const presets: Mo1sPreset[] = [
  {
    id: 'h2-plus',
    formula: 'H₂⁺',
    nameZh: '氫分子陽離子',
    electrons: 1,
    leftAtomLabel: 'H (1s¹)',
    leftElectrons: 1,
    rightAtomLabel: 'H⁺ (1s⁰)',
    rightElectrons: 0,
    noteZh: '僅有 1 顆成鍵電子，鍵級 0.5，雖然鍵較弱但仍比分離的 H 與 H⁺ 穩定！'
  },
  {
    id: 'h2',
    formula: 'H₂',
    nameZh: '氫氣分子',
    electrons: 2,
    leftAtomLabel: 'H (1s¹)',
    leftElectrons: 1,
    rightAtomLabel: 'H (1s¹)',
    rightElectrons: 1,
    noteZh: '兩顆電子成對填入較低能階的 σ₁ₛ 成鍵軌域，鍵級 1，形成穩定單鍵。'
  },
  {
    id: 'he2-plus',
    formula: 'He₂⁺',
    nameZh: '氦分子陽離子',
    electrons: 3,
    leftAtomLabel: 'He (1s²)',
    leftElectrons: 2,
    rightAtomLabel: 'He⁺ (1s¹)',
    rightElectrons: 1,
    noteZh: '2 顆成鍵電子減去 1 顆反鍵電子，鍵級 = ½(2−1) = 0.5 > 0，實驗室確實在氣相中測得它的存在！'
  },
  {
    id: 'he2',
    formula: 'He₂',
    nameZh: '雙氦（不存在）',
    electrons: 4,
    leftAtomLabel: 'He (1s²)',
    leftElectrons: 2,
    rightAtomLabel: 'He (1s²)',
    rightElectrons: 2,
    noteZh: '成鍵與反鍵軌域各有 2 顆電子，能量抵銷且反鍵略不利，鍵級為 0 → 氦氣以單原子存在。'
  }
]

const selectedPresetId = ref<string>('h2')
const interferenceMode = ref<'constructive' | 'destructive'>('constructive')

const currentPreset = computed(
  () => presets.find((p) => p.id === selectedPresetId.value) ?? presets[1]!
)

const analysis = computed(() => analyze1sMoSpecies(currentPreset.value.electrons))

function pickPreset(id: string) {
  selectedPresetId.value = id
  emit('complete')
}

function pickInterference(mode: 'constructive' | 'destructive') {
  interferenceMode.value = mode
  emit('complete')
}

function resetLab() {
  selectedPresetId.value = 'h2'
  interferenceMode.value = 'constructive'
}

function spinArrows(count: number): string {
  if (count === 0) return ''
  if (count === 1) return '↑'
  return '↑↓'
}
</script>

<template>
  <section
    id="sec-mo-basics"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="primary" variant="subtle" size="sm">分子軌域理論 · 波函數與鍵級</UBadge>
        <h2 class="mt-2 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          分子軌域（MO）理論基礎與波函數相位
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        @click="resetLab"
      >
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 兩片海洋交會處的海浪，正像電子波的相加與抵銷
      </div>
      在丹麥最北端的格雷嫩海灘（Grenen），北海與波羅的海的海浪迎面相遇，有時波峰疊加得更高，有時波峰與波谷互相抵銷。<strong>分子軌域理論（Molecular Orbital Theory, MO）</strong>把原子軌域視為具有正負<strong>相位（Phase）</strong>的電子波：兩個 1s 原子軌域相疊時，會同時產生 1 個能量較低的<strong>成鍵分子軌域（σ₁ₛ）</strong>與 1 個能量較高、核間出現<strong>節面（Nodal Plane）</strong>的<strong>反鍵分子軌域（σ*₁ₛ）</strong>！
    </div>

    <!-- Part 1: Constructive vs Destructive Wave Interference -->
    <div class="mt-5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div class="text-xs sm:text-sm font-bold text-slate-900 dark:text-stone-100">
          波函數相位組合：成鍵 MO vs 反鍵 MO
        </div>
        <div class="flex flex-wrap gap-2">
          <UButton
            size="xs"
            :color="interferenceMode === 'constructive' ? 'primary' : 'neutral'"
            :variant="interferenceMode === 'constructive' ? 'solid' : 'outline'"
            @click="pickInterference('constructive')"
          >
            建設性組合（σ₁ₛ 成鍵）
          </UButton>
          <UButton
            size="xs"
            :color="interferenceMode === 'destructive' ? 'error' : 'neutral'"
            :variant="interferenceMode === 'destructive' ? 'solid' : 'outline'"
            @click="pickInterference('destructive')"
          >
            破壞性組合（σ*₁ₛ 反鍵）
          </UButton>
        </div>
      </div>

      <svg viewBox="0 0 420 120" class="w-full h-auto max-w-full select-none" role="img" aria-label="成鍵與反鍵分子軌域波形示意圖">
        <!-- Left 1s AO (+) -->
        <circle cx="52" cy="56" r="24" fill="#0d9488" opacity="0.32" stroke="#0f766e" stroke-width="1.8" />
        <circle cx="52" cy="56" r="3.5" fill="var(--chem-svg-axis)" />
        <text x="52" y="96" text-anchor="middle" class="fill-slate-600 dark:fill-stone-400 text-[11px]">1s（+ 相位）</text>

        <text x="102" y="61" text-anchor="middle" class="fill-slate-700 dark:fill-stone-200 text-[16px] font-bold">
          {{ interferenceMode === 'constructive' ? '+' : '−' }}
        </text>

        <!-- Right 1s AO (+ or -) -->
        <circle
          cx="152"
          cy="56"
          r="24"
          :fill="interferenceMode === 'constructive' ? '#0d9488' : '#e11d48'"
          opacity="0.32"
          :stroke="interferenceMode === 'constructive' ? '#0f766e' : '#be123c'"
          stroke-width="1.8"
        />
        <circle cx="152" cy="56" r="3.5" fill="var(--chem-svg-axis)" />
        <text x="152" y="96" text-anchor="middle" class="fill-slate-600 dark:fill-stone-400 text-[11px]">
          {{ interferenceMode === 'constructive' ? '1s（+ 相位）' : '1s（− 相位）' }}
        </text>

        <text x="206" y="61" text-anchor="middle" class="fill-slate-700 dark:fill-stone-200 text-[16px] font-bold">→</text>

        <!-- Resulting MO -->
        <g v-if="interferenceMode === 'constructive'">
          <rect x="242" y="30" width="144" height="52" rx="26" fill="#0d9488" opacity="0.38" stroke="#0f766e" stroke-width="2" />
          <circle cx="288" cy="56" r="4" fill="var(--chem-svg-axis)" />
          <circle cx="340" cy="56" r="4" fill="var(--chem-svg-axis)" />
          <text x="314" y="100" text-anchor="middle" class="fill-teal-700 dark:fill-teal-300 text-[11px] font-bold">
            σ₁ₛ 成鍵軌域：核間電子密度增強（能量降低）
          </text>
        </g>
        <g v-else>
          <ellipse cx="272" cy="56" rx="28" ry="24" fill="#0d9488" opacity="0.32" stroke="#0f766e" stroke-width="1.8" />
          <ellipse cx="356" cy="56" rx="28" ry="24" fill="#e11d48" opacity="0.32" stroke="#be123c" stroke-width="1.8" />
          <circle cx="280" cy="56" r="4" fill="var(--chem-svg-axis)" />
          <circle cx="348" cy="56" r="4" fill="var(--chem-svg-axis)" />
          <line x1="314" y1="18" x2="314" y2="88" stroke="#e11d48" stroke-dasharray="4 3" stroke-width="2" />
          <text x="314" y="14" text-anchor="middle" class="fill-rose-600 dark:fill-rose-400 text-[11px] font-bold">
            節面（ψ² = 0）
          </text>
          <text x="314" y="106" text-anchor="middle" class="fill-rose-700 dark:fill-rose-300 text-[11px] font-bold">
            σ*₁ₛ 反鍵軌域：核間電子被排空（能量升高）
          </text>
        </g>
      </svg>
    </div>

    <!-- Part 2: 1s MO Energy Diagram & Bond Order Lab -->
    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 min-w-0 space-y-4">
        <div class="text-xs font-semibold text-slate-600 dark:text-stone-400">
          選擇分子或離子填入 1s 分子軌域能階圖
        </div>
        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="p in presets"
            :key="p.id"
            size="sm"
            :color="selectedPresetId === p.id ? 'primary' : 'neutral'"
            :variant="selectedPresetId === p.id ? 'solid' : 'outline'"
            @click="pickPreset(p.id)"
          >
            {{ p.formula }}（{{ p.electrons }} e⁻）
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-sm font-bold text-slate-900 dark:text-stone-100">
              {{ currentPreset.formula }} · {{ currentPreset.nameZh }}
            </span>
            <UBadge :color="analysis.isStable ? 'success' : 'error'" variant="solid" size="sm">
              {{ analysis.isStable ? '預期可穩定存在' : '鍵級 0 · 無法成鍵' }}
            </UBadge>
          </div>

          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 text-xs space-y-1.5">
            <div class="text-slate-500 dark:text-stone-400">鍵級公式（Bond Order）</div>
            <div class="font-mono text-sm font-bold text-teal-700 dark:text-teal-300">
              BO = ½ × ({{ analysis.bondingElectrons }} − {{ analysis.antibondingElectrons }}) = {{ analysis.bondOrder }}
            </div>
            <div class="text-slate-600 dark:text-stone-300">
              電子組態：<strong>{{ analysis.configurationLabel }}</strong> ·
              磁性：<strong>{{ analysis.magneticBehavior === 'paramagnetic' ? '順磁性（具未成對電子）' : '逆磁性（電子全成對）' }}</strong>
            </div>
          </div>

          <p class="text-xs leading-relaxed text-slate-700 dark:text-stone-300">
            {{ currentPreset.noteZh }}
          </p>
        </div>
      </div>

      <!-- 1s MO Energy-Level Diagram SVG -->
      <div class="lg:col-span-7 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 380 220" class="w-full h-auto max-w-full select-none" role="img" aria-label="1s 分子軌域能階圖">
            <!-- Energy arrow -->
            <line x1="28" y1="196" x2="28" y2="26" stroke="var(--chem-svg-axis)" stroke-width="1.6" />
            <polygon points="28,18 23,30 33,30" fill="var(--chem-svg-axis)" />
            <text x="16" y="112" transform="rotate(-90 16 112)" text-anchor="middle" class="fill-slate-600 dark:fill-stone-400 text-[11px] font-semibold">
              能量 Energy
            </text>

            <!-- Connecting dashed lines -->
            <line x1="112" y1="112" x2="174" y2="54" stroke="var(--chem-svg-grid-slate)" stroke-dasharray="4 3" stroke-width="1.3" />
            <line x1="288" y1="112" x2="226" y2="54" stroke="var(--chem-svg-grid-slate)" stroke-dasharray="4 3" stroke-width="1.3" />
            <line x1="112" y1="112" x2="174" y2="170" stroke="var(--chem-svg-grid-slate)" stroke-dasharray="4 3" stroke-width="1.3" />
            <line x1="288" y1="112" x2="226" y2="170" stroke="var(--chem-svg-grid-slate)" stroke-dasharray="4 3" stroke-width="1.3" />

            <!-- Left AO -->
            <rect x="74" y="96" width="38" height="32" rx="5" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="1.8" />
            <text x="93" y="118" text-anchor="middle" class="fill-amber-900 dark:fill-amber-200 text-[15px] font-bold">
              {{ spinArrows(currentPreset.leftElectrons) }}
            </text>
            <text x="93" y="146" text-anchor="middle" class="fill-slate-600 dark:fill-stone-300 text-[11px] font-semibold">
              {{ currentPreset.leftAtomLabel }}
            </text>

            <!-- Right AO -->
            <rect x="288" y="96" width="38" height="32" rx="5" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="1.8" />
            <text x="307" y="118" text-anchor="middle" class="fill-amber-900 dark:fill-amber-200 text-[15px] font-bold">
              {{ spinArrows(currentPreset.rightElectrons) }}
            </text>
            <text x="307" y="146" text-anchor="middle" class="fill-slate-600 dark:fill-stone-300 text-[11px] font-semibold">
              {{ currentPreset.rightAtomLabel }}
            </text>

            <!-- sigma*1s antibonding MO -->
            <rect x="174" y="38" width="52" height="32" rx="5" fill="var(--chem-svg-area-rose)" stroke="#e11d48" stroke-width="2" />
            <text x="200" y="60" text-anchor="middle" class="fill-rose-800 dark:fill-rose-200 text-[15px] font-bold">
              {{ spinArrows(analysis.sigmaStar1sElectrons) }}
            </text>
            <text x="236" y="58" class="fill-rose-700 dark:fill-rose-300 text-[12px] font-bold">σ*₁ₛ（反鍵）</text>

            <!-- sigma1s bonding MO -->
            <rect x="174" y="154" width="52" height="32" rx="5" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="2" />
            <text x="200" y="176" text-anchor="middle" class="fill-teal-900 dark:fill-teal-100 text-[15px] font-bold">
              {{ spinArrows(analysis.sigma1sElectrons) }}
            </text>
            <text x="236" y="174" class="fill-teal-700 dark:fill-teal-300 text-[12px] font-bold">σ₁ₛ（成鍵）</text>

            <text x="200" y="210" text-anchor="middle" class="fill-slate-700 dark:fill-stone-300 text-[12px] font-bold">
              {{ currentPreset.formula }} 分子軌域能階圖
            </text>
          </svg>
        </div>
      </div>
    </div>
  </section>
</template>
