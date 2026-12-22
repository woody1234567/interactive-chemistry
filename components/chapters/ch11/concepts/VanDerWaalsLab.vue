<script setup lang="ts">
import { computed, ref } from 'vue'
import { HALOGEN_NOBLE_GAS_BP, POLARITY_SERIES } from '~/utils/ch11Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('dispersion')
const londonStep = ref<0 | 1 | 2>(0)
const selectedPentane = ref<'linear' | 'spherical'>('linear')

const tabItems = [
  { label: '瞬時偶極與極化率', value: 'dispersion' },
  { label: '分子量與形狀效應', value: 'size-shape' },
  { label: '偶極–偶極作用力', value: 'dipole' }
]

const londonDescriptions = [
  {
    title: '瞬間 A：對稱電子雲（無極性）',
    desc: '平均而言，兩個非極性原子（例如氦 He）的電子雲呈球形對稱分布，沒有永久偶極矩。'
  },
  {
    title: '瞬間 B：電子偏斜形成「瞬時偶極」',
    desc: '電子不停高速運動；在某一瞬間，右側原子的電子剛好偏向右側，產生短暫的局部正端（δ+）與負端（δ−）。'
  },
  {
    title: '瞬間 C：誘導鄰居並產生「倫敦分散力」',
    desc: '右側原子的瞬時偶極會排斥／吸引左側原子的電子雲，誘發出「誘導偶極」，使兩顆中性原子彼此相吸！'
  }
]

function setStep(step: 0 | 1 | 2) {
  londonStep.value = step
  emit('complete')
}

function selectShape(shape: 'linear' | 'spherical') {
  selectedPentane.value = shape
  emit('complete')
}

const maxBp = 500
const barWidth = (bp: number) => Math.round((bp / maxBp) * 210)

const activePolarity = ref(POLARITY_SERIES[3]!.id)
const selectedPolarityItem = computed(
  () => POLARITY_SERIES.find((p) => p.id === activePolarity.value) ?? POLARITY_SERIES[3]!
)

function resetDefaults() {
  activeTab.value = 'dispersion'
  londonStep.value = 0
  selectedPentane.value = 'linear'
  activePolarity.value = POLARITY_SERIES[3]!.id
}
</script>

<template>
  <section
    id="sec-van-der-waals"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          核心概念 · 凡得瓦力（Van der Waals Forces）
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          分散力、極化率與偶極–偶極作用力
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
        背景故事 · 荷葉自潔與非極性氣體的液化之謎
      </div>
      荷葉表面的微細蠟質凸起讓水珠滾落並帶走塵土，背後正是水分子內部的吸引力遠勝於它與非極性葉面的吸引力。同時，完全不帶電且無極性的氦氣、氬氣與氮氣，在降溫後竟也能被液化！把分子拉在一起的<strong>分子間作用力（Intermolecular Forces）</strong>遠弱於分子內部的共價鍵（例如把液態 HCl 汽化只需 <strong>16 kJ/mol</strong>，但打斷 H–Cl 共價鍵卻需要 <strong>431 kJ/mol</strong>），因此在沸騰或熔化時分子本身並不會斷裂。
    </div>

    <!-- Intramolecular vs Intermolecular Energy Strip -->
    <div class="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-3">
        <div class="text-xs font-semibold text-rose-700 dark:text-rose-300">
          分子內化學鍵（Intramolecular）· H—Cl 共價鍵
        </div>
        <div class="mt-1 text-lg font-bold font-mono text-slate-900 dark:text-stone-100">
          431 kJ/mol
        </div>
        <p class="text-xs text-slate-600 dark:text-stone-400">
          決定分子的化學穩定性；一般相變（熔化、沸騰）不會破壞此鍵。
        </p>
      </div>
      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-3">
        <div class="text-xs font-semibold text-teal-700 dark:text-teal-300">
          分子間作用力（Intermolecular）· HCl···HCl 吸引
        </div>
        <div class="mt-1 text-lg font-bold font-mono text-slate-900 dark:text-stone-100">
          16 kJ/mol
        </div>
        <p class="text-xs text-slate-600 dark:text-stone-400">
          決定沸點、熔點、黏度與表面張力等物理性質，能量僅約共價鍵的 4%。
        </p>
      </div>
    </div>

    <!-- Interactive Tabs -->
    <div class="mt-5">
      <UTabs
        v-model="activeTab"
        :items="tabItems"
        @update:model-value="emit('complete')"
      />

      <!-- Tab 1: London Dispersion Stepper -->
      <div v-if="activeTab === 'dispersion'" class="mt-4 space-y-4">
        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="(item, idx) in londonDescriptions"
            :key="idx"
            size="xs"
            :color="londonStep === idx ? 'primary' : 'neutral'"
            :variant="londonStep === idx ? 'solid' : 'outline'"
            @click="setStep(idx as 0 | 1 | 2)"
          >
            步驟 {{ idx + 1 }}：{{ idx === 0 ? '無極化' : idx === 1 ? '瞬時偶極' : '誘導偶極相吸' }}
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg
            viewBox="0 0 420 175"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="倫敦分散力瞬時偶極與誘導偶極示意圖"
          >
            <rect x="0" y="0" width="420" height="175" rx="8" fill="var(--chem-svg-surface)" />

            <!-- Atom A -->
            <g transform="translate(135, 86)">
              <ellipse
                :rx="londonStep === 2 ? 58 : 48"
                :ry="londonStep === 2 ? 42 : 48"
                :fill="londonStep === 2 ? 'var(--chem-svg-area-teal)' : 'var(--chem-svg-surface-alt)'"
                stroke="var(--chem-svg-axis)"
                stroke-width="1.5"
              />
              <circle cx="0" cy="0" r="6" fill="var(--chem-svg-axis)" />
              <text x="0" y="64" text-anchor="middle" font-size="12" font-weight="600" fill="var(--chem-svg-text)">
                原子 A
              </text>
              <!-- Electrons on A -->
              <circle
                :cx="londonStep === 2 ? -28 : -22"
                :cy="londonStep === 2 ? -10 : -16"
                r="5"
                fill="#0d9488"
              />
              <circle
                :cx="londonStep === 2 ? -22 : 24"
                :cy="londonStep === 2 ? 14 : 16"
                r="5"
                fill="#0d9488"
              />
              <text
                v-if="londonStep === 2"
                x="-36"
                y="-26"
                font-size="12"
                font-weight="700"
                fill="var(--chem-svg-teal-text)"
              >
                δ−
              </text>
              <text
                v-if="londonStep === 2"
                x="26"
                y="-26"
                font-size="12"
                font-weight="700"
                fill="var(--chem-svg-rose-text)"
              >
                δ+
              </text>
            </g>

            <!-- Attraction dashed line in step 2 -->
            <g v-if="londonStep === 2">
              <line
                x1="195"
                y1="86"
                x2="225"
                y2="86"
                stroke="var(--chem-svg-rose-text)"
                stroke-width="2.5"
                stroke-dasharray="4 3"
              />
              <text
                x="210"
                y="32"
                text-anchor="middle"
                font-size="11"
                font-weight="700"
                fill="var(--chem-svg-rose-text)"
              >
                靜電吸引力（分散力）
              </text>
            </g>

            <!-- Atom B -->
            <g transform="translate(285, 86)">
              <ellipse
                :rx="londonStep >= 1 ? 58 : 48"
                :ry="londonStep >= 1 ? 42 : 48"
                :fill="londonStep >= 1 ? 'var(--chem-svg-area-amber)' : 'var(--chem-svg-surface-alt)'"
                stroke="var(--chem-svg-axis)"
                stroke-width="1.5"
              />
              <circle cx="0" cy="0" r="6" fill="var(--chem-svg-axis)" />
              <text x="0" y="64" text-anchor="middle" font-size="12" font-weight="600" fill="var(--chem-svg-text)">
                原子 B
              </text>
              <!-- Electrons on B -->
              <circle
                :cx="londonStep >= 1 ? -28 : -20"
                :cy="londonStep >= 1 ? -12 : 18"
                r="5"
                fill="#d97706"
              />
              <circle
                :cx="londonStep >= 1 ? -20 : 22"
                :cy="londonStep >= 1 ? 12 : -18"
                r="5"
                fill="#d97706"
              />
              <text
                v-if="londonStep >= 1"
                x="-36"
                y="-26"
                font-size="12"
                font-weight="700"
                fill="var(--chem-svg-teal-text)"
              >
                δ−
              </text>
              <text
                v-if="londonStep >= 1"
                x="26"
                y="-26"
                font-size="12"
                font-weight="700"
                fill="var(--chem-svg-rose-text)"
              >
                δ+
              </text>
            </g>
          </svg>

          <div class="mt-3 rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-3">
            <div class="text-xs sm:text-sm font-bold text-slate-900 dark:text-stone-100">
              {{ londonDescriptions[londonStep]!.title }}
            </div>
            <p class="mt-1 text-xs sm:text-sm text-slate-600 dark:text-stone-400">
              {{ londonDescriptions[londonStep]!.desc }}
            </p>
            <p class="mt-1.5 text-xs text-teal-700 dark:text-teal-300">
              關鍵概念：電子雲越容易被扭曲變形的程度稱為<strong>極化率（Polarizability）</strong>。原子或分子的電子數越多、體積越大，電子雲越「鬆軟」，分散力就越強。
            </p>
          </div>
        </div>
      </div>

      <!-- Tab 2: Molecular Weight & Shape Effect -->
      <div v-else-if="activeTab === 'size-shape'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
        <!-- Halogens & Noble Gases Chart -->
        <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200 mb-2">
            分子量效應：鈍氣與鹵素沸點比較（僅具分散力）
          </div>
          <svg
            viewBox="0 0 360 225"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="鈍氣與鹵素沸點對照長條圖"
          >
            <rect x="0" y="0" width="360" height="225" rx="6" fill="var(--chem-svg-surface)" />
            <g v-for="(row, idx) in HALOGEN_NOBLE_GAS_BP" :key="row.period">
              <text
                x="14"
                :y="34 + idx * 48"
                font-size="11"
                font-weight="600"
                fill="var(--chem-svg-muted)"
              >
                第 {{ row.period }} 週期
              </text>
              <!-- Noble gas bar -->
              <rect
                x="72"
                :y="16 + idx * 48"
                :width="barWidth(row.nobleGasBpK)"
                height="15"
                rx="3"
                fill="#d97706"
              />
              <text
                :x="78 + barWidth(row.nobleGasBpK)"
                :y="28 + idx * 48"
                font-size="11"
                fill="var(--chem-svg-text)"
              >
                {{ row.nobleGasFormula }} ({{ row.nobleGasBpK }} K)
              </text>

              <!-- Halogen bar -->
              <rect
                x="72"
                :y="34 + idx * 48"
                :width="barWidth(row.halogenBpK)"
                height="15"
                rx="3"
                fill="#0d9488"
              />
              <text
                :x="78 + barWidth(row.halogenBpK)"
                :y="46 + idx * 48"
                font-size="11"
                font-weight="600"
                fill="var(--chem-svg-teal-text)"
              >
                {{ row.halogenFormula }} ({{ row.halogenBpK }} K)
              </text>
            </g>
            <text x="180" y="216" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
              沸點（K）— 隨週期往下分子量與電子數增加，分散力顯著增強
            </text>
          </svg>
        </div>

        <!-- Shape effect: n-pentane vs neopentane -->
        <div class="lg:col-span-5 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4 flex flex-col justify-between">
          <div>
            <div class="text-xs font-bold text-slate-800 dark:text-stone-200 mb-2">
              分子形狀效應：同為 C₅H₁₂（分子量相同）
            </div>
            <div class="flex flex-wrap gap-2 mb-3">
              <UButton
                size="xs"
                :color="selectedPentane === 'linear' ? 'primary' : 'neutral'"
                :variant="selectedPentane === 'linear' ? 'solid' : 'outline'"
                @click="selectShape('linear')"
              >
                正戊烷（長鏈）
              </UButton>
              <UButton
                size="xs"
                :color="selectedPentane === 'spherical' ? 'primary' : 'neutral'"
                :variant="selectedPentane === 'spherical' ? 'solid' : 'outline'"
                @click="selectShape('spherical')"
              >
                新戊烷（近球形）
              </UButton>
            </div>

            <svg
              viewBox="0 0 260 130"
              class="w-full h-auto max-w-[260px] mx-auto md:max-w-none select-none"
              role="img"
              aria-label="正戊烷與新戊烷接觸面積比較"
            >
              <rect x="0" y="0" width="260" height="130" rx="6" fill="var(--chem-svg-surface)" />
              <g v-if="selectedPentane === 'linear'">
                <!-- Two cylindrical molecules in broad contact -->
                <rect x="40" y="28" width="180" height="28" rx="14" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="2" />
                <rect x="40" y="74" width="180" height="28" rx="14" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="2" />
                <line v-for="x in [64, 96, 128, 160, 192]" :key="x" :x1="x" y1="58" :x2="x" y2="72" stroke="var(--chem-svg-rose-text)" stroke-width="2" stroke-dasharray="3 2" />
                <text x="130" y="120" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-teal-text)">
                  接觸面積大 · 多點分散力 · 沸點 309.4 K
                </text>
              </g>
              <g v-else>
                <!-- Two spherical molecules touching at one point -->
                <circle cx="88" cy="64" r="34" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="2" />
                <circle cx="172" cy="64" r="34" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="2" />
                <line x1="124" y1="64" x2="136" y2="64" stroke="var(--chem-svg-rose-text)" stroke-width="2.5" stroke-dasharray="3 2" />
                <text x="130" y="120" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-amber-text)">
                  接觸面積小 · 單點接觸 · 沸點 282.7 K
                </text>
              </g>
            </svg>
          </div>

          <p class="mt-2 text-xs leading-relaxed text-slate-600 dark:text-stone-400">
            {{
              selectedPentane === 'linear'
                ? '正戊烷（n-pentane）呈細長圓柱狀，相鄰分子可沿整個碳鏈緊密貼合，接觸表面積大，沸點高出新戊烷約 27 K。'
                : '新戊烷（2,2-二甲基丙烷）呈緊湊近球形，分子間僅能小面積點狀接觸，分散力較弱，因此較容易汽化。'
            }}
          </p>
        </div>
      </div>

      <!-- Tab 3: Dipole-Dipole Interactions -->
      <div v-else class="mt-4 space-y-4">
        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="item in POLARITY_SERIES"
            :key="item.id"
            size="xs"
            :color="activePolarity === item.id ? 'primary' : 'neutral'"
            :variant="activePolarity === item.id ? 'solid' : 'outline'"
            @click="activePolarity = item.id; emit('complete')"
          >
            {{ item.nameZh }} (μ = {{ item.dipoleD }} D)
          </UButton>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
            <div class="text-xs font-bold text-slate-800 dark:text-stone-200 mb-2">
              相近分子量（41–46 u）有機物：偶極矩（μ）越大，沸點越高
            </div>
            <svg
              viewBox="0 0 360 190"
              class="w-full h-auto max-w-full select-none"
              role="img"
              aria-label="偶極矩與沸點關係圖"
            >
              <rect x="0" y="0" width="360" height="190" rx="6" fill="var(--chem-svg-surface)" />
              <g v-for="(item, idx) in POLARITY_SERIES" :key="item.id">
                <text
                  x="10"
                  :y="36 + idx * 40"
                  font-size="11"
                  font-weight="600"
                  :fill="activePolarity === item.id ? 'var(--chem-svg-teal-text)' : 'var(--chem-svg-text)'"
                >
                  {{ item.nameZh }}
                </text>
                <rect
                  x="66"
                  :y="22 + idx * 40"
                  :width="Math.round((item.bpK / 400) * 210)"
                  height="20"
                  rx="4"
                  :fill="activePolarity === item.id ? '#0d9488' : '#94a3b8'"
                  class="cursor-pointer transition-all"
                  @click="activePolarity = item.id; emit('complete')"
                />
                <text
                  :x="72 + Math.round((item.bpK / 400) * 210)"
                  :y="36 + idx * 40"
                  font-size="11"
                  font-weight="600"
                  fill="var(--chem-svg-text)"
                >
                  {{ item.bpK }} K (μ={{ item.dipoleD }} D)
                </text>
              </g>
              <text x="180" y="182" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
                分子量相近時分散力接近，沸點差異主要由偶極–偶極力貢獻
              </text>
            </svg>
          </div>

          <div class="lg:col-span-5 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 space-y-2">
            <UBadge color="primary" variant="subtle">
              {{ selectedPolarityItem.nameZh }} · {{ selectedPolarityItem.formula }}
            </UBadge>
            <div class="grid grid-cols-2 gap-2 pt-1">
              <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 p-2.5">
                <div class="text-[11px] text-slate-500 dark:text-stone-400">分子量 / 偶極矩</div>
                <div class="text-sm font-bold font-mono text-slate-900 dark:text-stone-100">
                  {{ selectedPolarityItem.mw }} u · {{ selectedPolarityItem.dipoleD }} D
                </div>
              </div>
              <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 p-2.5">
                <div class="text-[11px] text-slate-500 dark:text-stone-400">正常沸點</div>
                <div class="text-sm font-bold font-mono text-teal-700 dark:text-teal-300">
                  {{ selectedPolarityItem.bpK }} K
                </div>
              </div>
            </div>
            <p class="text-xs leading-relaxed text-slate-600 dark:text-stone-400 pt-1">
              極性分子的正端（δ+）會自動傾向靠近鄰近分子的負端（δ−）。雖然液態中分子不斷翻滾同時存在吸引與排斥，但互相吸引的分子停留在一起的時間較長，整體呈現淨吸引力。
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
