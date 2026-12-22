<script setup lang="ts">
import {
  ANTACID_AGENTS,
  calculateAntacidNeutralizedMoles
} from '~/utils/ch04Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeScenario = ref<'strong-strong' | 'weak-strong' | 'insoluble-base' | 'gas-carbonate' | 'gas-sulfide'>('insoluble-base')
const antacidDoseG = ref(1.0)

const scenarios = [
  {
    id: 'strong-strong' as const,
    label: '強酸＋強鹼',
    title: '鹽酸與氫氧化鈉中和（生成水與食鹽）',
    molecularEq: 'HCl(aq) + NaOH(aq) → H₂O(l) + NaCl(aq)',
    netIonicEq: 'H⁺(aq) + OH⁻(aq) → H₂O(l)',
    visualType: 'clear' as const,
    gasFormula: '',
    explanation: '所有「可溶強酸＋可溶強鹼」的中和反應，消去旁觀離子後，淨離子方程式都是最純粹的 H⁺(aq) + OH⁻(aq) → H₂O(l)。產物中的離子化合物（陽離子來自鹼、陰離子來自酸）統稱為「鹽（Salt）」。'
  },
  {
    id: 'weak-strong' as const,
    label: '弱酸＋強鹼',
    title: '醋酸與氫氧化鋇中和（弱酸不可拆成離子）',
    molecularEq: '2 CH₃COOH(aq) + Ba(OH)₂(aq) → 2 H₂O(l) + Ba(CH₃COO)₂(aq)',
    netIonicEq: 'CH₃COOH(aq) + OH⁻(aq) → H₂O(l) + CH₃COO⁻(aq)',
    visualType: 'clear' as const,
    gasFormula: '',
    explanation: '寫淨離子方程式時，弱酸（CH₃COOH）主要以分子存在，必須保留完整分子式，不可拆成 H⁺ 與 CH₃COO⁻！僅消去旁觀離子 Ba²⁺ 並約分係數。'
  },
  {
    id: 'insoluble-base' as const,
    label: '難溶鹼制酸劑',
    title: '鎂乳 Mg(OH)₂(s) 中和胃酸（由白濁變澄清）',
    molecularEq: 'Mg(OH)₂(s) + 2 HCl(aq) → MgCl₂(aq) + 2 H₂O(l)',
    netIonicEq: 'Mg(OH)₂(s) + 2 H⁺(aq) → Mg²⁺(aq) + 2 H₂O(l)',
    visualType: 'dissolve' as const,
    gasFormula: '',
    explanation: '鎂乳原本是白色不溶的 Mg(OH)₂(s) 懸浮液；加入胃酸 HCl 後，H⁺ 與固體中的 OH⁻ 結合生成水，原本渾濁的乳白色固體瞬間溶解成澄清溶液！'
  },
  {
    id: 'gas-carbonate' as const,
    label: '碳酸鹽產氣',
    title: '小蘇打中和酸液（劇烈冒出 CO₂ 氣泡）',
    molecularEq: 'HCl(aq) + NaHCO₃(aq) → NaCl(aq) + H₂O(l) + CO₂(g)',
    netIonicEq: 'H⁺(aq) + HCO₃⁻(aq) → H₂O(l) + CO₂(g)',
    visualType: 'gas' as const,
    gasFormula: 'CO₂(g)',
    explanation: 'HCO₃⁻ 或 CO₃²⁻ 遇酸會先生成不穩定的碳酸（H₂CO₃），隨即分解為 H₂O(l) 與 CO₂(g) 氣體逸出。實驗室打翻強酸時常撒上 NaHCO₃ 粉末，直到不再冒泡即代表中和完成！'
  },
  {
    id: 'gas-sulfide' as const,
    label: '硫化物產氣',
    title: '硫化鈉遇鹽酸（產生臭雞蛋味 H₂S 氣體）',
    molecularEq: '2 HCl(aq) + Na₂S(aq) → H₂S(g) + 2 NaCl(aq)',
    netIonicEq: '2 H⁺(aq) + S²⁻(aq) → H₂S(g)',
    visualType: 'gas' as const,
    gasFormula: 'H₂S(g)',
    explanation: '硫離子（S²⁻）亦屬於能接收 H⁺ 的鹼，遇酸生成水溶解度極低的硫化氫氣體 H₂S(g)（臭雞蛋氣味，具毒性，實驗須於抽氣櫃操作）。'
  }
]

const currentScenario = computed(
  () => scenarios.find((s) => s.id === activeScenario.value) ?? scenarios[2]!
)

const antacidComparison = computed(() =>
  ANTACID_AGENTS.map((agent) => ({
    ...agent,
    mmolHPlus: calculateAntacidNeutralizedMoles(agent, antacidDoseG.value) * 1000
  }))
)

function selectScenario(id: typeof activeScenario.value) {
  activeScenario.value = id
  emit('complete')
}

function onDoseChange() {
  emit('complete')
}

function resetDefaults() {
  activeScenario.value = 'insoluble-base'
  antacidDoseG.value = 1.0
}
</script>

<template>
  <section
    id="sec-neutralization"
    class="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm p-4 sm:p-6 space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 中和、產氣與醫藥應用
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          酸鹼中和、氣體生成與胃藥制酸劑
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

    <!-- Background Story -->
    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
        背景故事 · 胃食道逆流時，為什麼吞一顆胃藥或喝一口鎂乳就能舒緩？
      </div>
      人類胃部每天分泌濃度約 0.1 M 的鹽酸（HCl）來消化食物。當胃酸過多或逆流至食道時，會造成灼熱刺痛。市售的<strong>制酸劑（Antacids）</strong>正是利用「酸鹼中和反應（Neutralization Reaction）」來消耗多餘的 H⁺！不過，有些胃藥吃了會讓人打嗝（產生氣體），有些則能把白色懸浮液瞬間化為澄清液體——差別就在於它們使用的鹼性成分不同。
    </div>

    <!-- Scenario Switcher -->
    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="sc in scenarios"
        :key="sc.id"
        size="sm"
        :color="activeScenario === sc.id ? 'primary' : 'neutral'"
        :variant="activeScenario === sc.id ? 'solid' : 'soft'"
        @click="selectScenario(sc.id)"
      >
        {{ sc.label }}
      </UButton>
    </div>

    <!-- Split Lab -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <div class="lg:col-span-5 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
        <svg
          viewBox="0 0 340 210"
          class="w-full h-auto max-w-full select-none"
          role="img"
          :aria-label="currentScenario.title"
        >
          <!-- Before Beaker -->
          <path d="M 32 70 L 32 162 Q 32 170 40 170 L 122 170 Q 130 170 130 162 L 130 70" fill="none" stroke="var(--chem-svg-axis)" stroke-width="2.2" />
          <rect
            x="35"
            y="96"
            width="92"
            height="71"
            rx="3"
            :fill="currentScenario.visualType === 'dissolve' ? '#e2e8f0' : 'var(--chem-svg-area-rose)'"
            fill-opacity="0.7"
          />
          <g v-if="currentScenario.visualType === 'dissolve'">
            <circle v-for="i in 8" :key="'milky-' + i" :cx="48 + (i % 4) * 20" :cy="126 + Math.floor((i - 1) / 4) * 22" r="5" fill="#ffffff" stroke="#94a3b8" stroke-width="1" />
          </g>
          <text x="81" y="190" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">
            {{ currentScenario.visualType === 'dissolve' ? '白濁 Mg(OH)₂ 懸浮液' : '反應前（酸＋鹼）' }}
          </text>

          <!-- Arrow -->
          <text x="170" y="128" text-anchor="middle" font-size="22" font-weight="700" fill="var(--chem-svg-teal-text)">→</text>

          <!-- After Beaker -->
          <path d="M 210 70 L 210 162 Q 210 170 218 170 L 300 170 Q 308 170 308 162 L 308 70" fill="none" stroke="var(--chem-svg-axis)" stroke-width="2.2" />
          <rect x="213" y="96" width="92" height="71" rx="3" fill="var(--chem-svg-area-teal)" fill-opacity="0.55" />

          <!-- Rising Gas Bubbles if gas scenario -->
          <g v-if="currentScenario.visualType === 'gas'">
            <circle cx="242" cy="142" r="4.5" fill="var(--chem-svg-surface)" stroke="#0d9488" stroke-width="1.3" />
            <circle cx="264" cy="126" r="5.5" fill="var(--chem-svg-surface)" stroke="#0d9488" stroke-width="1.3" />
            <circle cx="278" cy="108" r="5" fill="var(--chem-svg-surface)" stroke="#0d9488" stroke-width="1.3" />
            <circle cx="256" cy="74" r="6" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="1.4" />
            <circle cx="276" cy="54" r="7" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="1.4" />
            <text x="259" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-amber-text)">
              ↑ 逸出 {{ currentScenario.gasFormula }}
            </text>
          </g>
          <g v-else>
            <text x="259" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-teal-text)">
              澄清鹽類溶液
            </text>
          </g>
          <text x="259" y="190" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">
            {{ currentScenario.visualType === 'gas' ? '中和並釋放氣體' : '中和完成（水＋鹽）' }}
          </text>
        </svg>
      </div>

      <div class="lg:col-span-7 min-w-0 space-y-3">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-4 space-y-3">
          <div class="text-sm font-bold text-slate-900 dark:text-stone-100">{{ currentScenario.title }}</div>
          <div>
            <div class="text-xs text-slate-500 dark:text-stone-400">平衡分子方程式</div>
            <div class="font-mono text-xs sm:text-sm font-semibold text-slate-800 dark:text-stone-200 mt-0.5 break-words">
              {{ currentScenario.molecularEq }}
            </div>
          </div>
          <div class="pt-2 border-t border-stone-200 dark:border-stone-700">
            <div class="text-xs font-semibold text-teal-700 dark:text-teal-400">淨離子方程式（Net Ionic Equation）</div>
            <div class="font-mono text-sm sm:text-base font-bold text-teal-800 dark:text-teal-300 mt-0.5 break-words">
              {{ currentScenario.netIonicEq }}
            </div>
          </div>
        </div>

        <UAlert
          color="success"
          variant="soft"
          icon="i-lucide-sparkles"
          title="機制重點"
          :description="currentScenario.explanation"
        />
      </div>
    </div>

    <!-- Antacid Capacity Interactive Comparison -->
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4 space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <div class="text-xs font-bold text-teal-700 dark:text-teal-400">
            醫藥化學 · 常見制酸劑中和胃酸能力比較
          </div>
          <p class="text-xs text-slate-600 dark:text-stone-400 mt-0.5">
            調整服用有效成分劑量，比較四種常見制酸劑能中和多少毫莫耳（mmol）胃酸 H⁺：
          </p>
        </div>
        <div class="text-xs font-bold text-teal-700 dark:text-teal-400">
          有效成分質量：{{ antacidDoseG.toFixed(1) }} g
        </div>
      </div>

      <input
        v-model.number="antacidDoseG"
        type="range"
        min="0.5"
        max="3.0"
        step="0.5"
        class="chem-slider"
        aria-label="制酸劑有效成分質量（公克）"
        @input="onDoseChange"
      >

      <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        <div
          v-for="item in antacidComparison"
          :key="item.id"
          class="rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3.5 space-y-2"
        >
          <div class="flex items-center justify-between gap-2">
            <span class="font-mono text-sm font-bold text-slate-900 dark:text-stone-100">{{ item.formula }}</span>
            <UBadge :color="item.producesCO2 ? 'warning' : 'success'" variant="subtle" size="xs">
              {{ item.producesCO2 ? '產生 CO₂' : '不產氣' }}
            </UBadge>
          </div>
          <div class="text-xs font-medium text-slate-600 dark:text-stone-400">{{ item.nameZh }}</div>
          <div class="text-lg font-bold text-teal-700 dark:text-teal-400">
            {{ item.mmolHPlus.toFixed(1) }} <span class="text-xs font-normal text-slate-500 dark:text-stone-400">mmol H⁺</span>
          </div>
          <div class="font-mono text-[11px] text-slate-700 dark:text-stone-300 break-words">
            {{ item.netIonicEq }}
          </div>
          <p class="text-[11px] leading-relaxed text-slate-500 dark:text-stone-400">
            {{ item.noteZh }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
