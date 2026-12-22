<script setup lang="ts">
import {
  CONDUCTIVITY_SOLUTIONS,
  ION_RATIO_CHALLENGES,
  type ConductivitySolutionPreset
} from '~/utils/ch04Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedId = ref<string>('nacl')
const challengeIdx = ref(0)
const selectedOption = ref<string | null>(null)

const currentSolution = computed<ConductivitySolutionPreset>(
  () => CONDUCTIVITY_SOLUTIONS.find((s) => s.id === selectedId.value) ?? CONDUCTIVITY_SOLUTIONS[4]!
)

const currentChallenge = computed(() => ION_RATIO_CHALLENGES[challengeIdx.value] ?? ION_RATIO_CHALLENGES[0]!)

const isChallengeCorrect = computed(() => selectedOption.value === currentChallenge.value.formula)

function selectSolution(id: string) {
  selectedId.value = id
  emit('complete')
}

function answerChallenge(opt: string) {
  selectedOption.value = opt
  emit('complete')
}

function selectChallenge(idx: number) {
  challengeIdx.value = idx
  selectedOption.value = null
  emit('complete')
}

function resetDefaults() {
  selectedId.value = 'nacl'
  challengeIdx.value = 0
  selectedOption.value = null
}

// Deterministic particle coordinates inside the microscopic ion-ratio box
const ionParticles = computed(() => {
  const c = currentChallenge.value
  const list: { x: number; y: number; kind: 'cation' | 'anion'; label: string }[] = []
  const total = c.cationCount + c.anionCount
  const cols = 4
  for (let i = 0; i < total; i++) {
    const isCation = i < c.cationCount
    const col = i % cols
    const row = Math.floor(i / cols)
    const jitterX = ((i * 37) % 18) - 9
    const jitterY = ((i * 23) % 14) - 7
    list.push({
      x: 52 + col * 72 + jitterX,
      y: 42 + row * 50 + jitterY,
      kind: isCation ? 'cation' : 'anion',
      label: isCation ? `+${c.cationCharge === 1 ? '' : c.cationCharge}` : `${Math.abs(c.anionCharge) === 1 ? '' : Math.abs(c.anionCharge)}−`
    })
  }
  return list
})

const bulbGlowOpacity = computed(() => {
  if (currentSolution.value.conductivityLevel >= 0.9) return 0.95
  if (currentSolution.value.conductivityLevel >= 0.2) return 0.4
  return 0
})

const categoryBadgeColor = computed<'success' | 'warning' | 'neutral'>(() => {
  if (currentSolution.value.category === 'strong') return 'success'
  if (currentSolution.value.category === 'weak') return 'warning'
  return 'neutral'
})
</script>

<template>
  <section
    id="sec-electrolytes"
    class="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm p-4 sm:p-6 space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 水溶液與解離機制
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          水溶液、水合作用與強弱電解質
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
    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 為什麼洗澡時不能把吹風機帶進浴缸，但純水卻幾乎不導電？
      </div>
      地球表面有近三分之二被水覆蓋，人體內絕大多數維持生命的化學反應也在水溶液（Aqueous Solution）中進行。我們從小就被告誡「水會導電、電器不可靠近浴缸」，但其實<strong>純水本身是極差的導體</strong>！真正讓日常自來水與沐浴水導電的，是溶解在其中的礦物質離子。在溶液中，含量最多的成分稱為<strong>溶劑（Solvent）</strong>，被溶解的物質稱為<strong>溶質（Solute）</strong>。究竟哪些溶質入水後能讓燈泡大亮？水分子又是如何拆解固體晶體的？
    </div>

    <!-- Solution selector buttons -->
    <div class="space-y-2">
      <div class="text-xs font-semibold text-slate-600 dark:text-stone-400">
        選擇要測試導電性的水溶液：
      </div>
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="sol in CONDUCTIVITY_SOLUTIONS"
          :key="sol.id"
          size="sm"
          :color="selectedId === sol.id ? 'primary' : 'neutral'"
          :variant="selectedId === sol.id ? 'solid' : 'soft'"
          @click="selectSolution(sol.id)"
        >
          {{ sol.nameZh }} ({{ sol.formula }})
        </UButton>
      </div>
    </div>

    <!-- Split Lab: Conductivity Apparatus + Microscopic Solvation -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <!-- Left: Interactive SVG Conductivity Tester + Solvation View -->
      <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-bold text-slate-700 dark:text-stone-200">
            導電測試裝置與微觀粒子放大鏡
          </span>
          <UBadge :color="categoryBadgeColor" variant="subtle" size="sm">
            {{ currentSolution.categoryZh }}
          </UBadge>
        </div>

        <svg
          viewBox="0 0 440 250"
          class="w-full h-auto max-w-full select-none"
          role="img"
          :aria-label="`${currentSolution.nameZh} 導電性測試與微觀解離示意圖`"
        >
          <defs>
            <radialGradient id="ch04BulbGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#fde047" :stop-opacity="bulbGlowOpacity" />
              <stop offset="65%" stop-color="#f59e0b" :stop-opacity="bulbGlowOpacity * 0.45" />
              <stop offset="100%" stop-color="#f59e0b" stop-opacity="0" />
            </radialGradient>
          </defs>

          <!-- Circuit Wires -->
          <path
            d="M 48 64 L 48 34 L 112 34 M 156 34 L 198 34 L 198 118 M 48 94 L 48 118 L 100 118 L 100 175 M 198 118 L 154 118 L 154 175"
            fill="none"
            stroke="var(--chem-svg-axis)"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />

          <!-- Battery -->
          <rect x="28" y="64" width="40" height="30" rx="5" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="2" />
          <text x="48" y="83" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">電源</text>

          <!-- Light Bulb Glow -->
          <circle cx="134" cy="40" r="36" fill="url(#ch04BulbGlow)" />
          <!-- Light Bulb Glass -->
          <circle
            cx="134"
            cy="36"
            r="18"
            :fill="currentSolution.conductivityLevel > 0.8 ? '#fef08a' : currentSolution.conductivityLevel > 0.2 ? '#fef9c3' : 'var(--chem-svg-surface)'"
            stroke="var(--chem-svg-axis)"
            stroke-width="2"
          />
          <path d="M 127 42 Q 134 26 141 42" fill="none" stroke="#b45309" stroke-width="1.8" />
          <rect x="126" y="52" width="16" height="8" rx="2" fill="var(--chem-svg-muted)" />
          <text x="134" y="75" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">
            {{ currentSolution.conductivityLevel >= 0.9 ? '大亮' : currentSolution.conductivityLevel > 0.1 ? '微亮' : '不亮' }}
          </text>

          <!-- Beaker -->
          <path
            d="M 68 125 L 68 212 Q 68 220 76 220 L 180 220 Q 188 220 188 212 L 188 125"
            fill="none"
            stroke="var(--chem-svg-axis)"
            stroke-width="2.5"
          />
          <!-- Liquid inside beaker -->
          <rect
            x="70"
            y="145"
            width="116"
            height="73"
            rx="4"
            fill="var(--chem-svg-area-teal)"
            fill-opacity="0.55"
          />
          <!-- Electrodes -->
          <rect x="96" y="132" width="8" height="62" rx="2" fill="#475569" />
          <rect x="150" y="132" width="8" height="62" rx="2" fill="#475569" />
          <text x="128" y="238" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-text)">
            {{ currentSolution.formula }}
          </text>

          <!-- Right Panel: Microscopic View Box -->
          <rect
            x="224"
            y="18"
            width="202"
            height="214"
            rx="12"
            fill="var(--chem-svg-surface)"
            stroke="var(--chem-svg-grid-slate)"
            stroke-width="2"
          />
          <text x="325" y="38" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-teal-text)">
            微觀粒子視角（水合與解離）
          </text>

          <!-- Case 1: Strong electrolyte (NaCl or HCl) -->
          <g v-if="currentSolution.category === 'strong'">
            <!-- Solvated Cation with H2O oxygen (red) pointing inward -->
            <circle cx="282" cy="105" r="16" fill="#0d9488" />
            <text x="282" y="109" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">
              {{ currentSolution.id === 'hcl' ? 'H⁺' : 'Na⁺' }}
            </text>
            <!-- Surrounding H2O dipoles around cation (O faces cation) -->
            <g v-for="(ang, idx) in [0, 90, 180, 270]" :key="'c-w-' + idx" :transform="`translate(${282 + Math.cos(ang * Math.PI / 180) * 32}, ${105 + Math.sin(ang * Math.PI / 180) * 32})`">
              <circle cx="0" cy="0" r="6" fill="#e11d48" />
              <circle :cx="Math.cos(ang * Math.PI / 180) * 7 + Math.sin(ang * Math.PI / 180) * 4" :cy="Math.sin(ang * Math.PI / 180) * 7 - Math.cos(ang * Math.PI / 180) * 4" r="3.5" fill="#cbd5e1" stroke="#64748b" stroke-width="0.7" />
              <circle :cx="Math.cos(ang * Math.PI / 180) * 7 - Math.sin(ang * Math.PI / 180) * 4" :cy="Math.sin(ang * Math.PI / 180) * 7 + Math.cos(ang * Math.PI / 180) * 4" r="3.5" fill="#cbd5e1" stroke="#64748b" stroke-width="0.7" />
            </g>

            <!-- Solvated Anion Cl- with H2O hydrogens (white) pointing inward -->
            <circle cx="372" cy="158" r="17" fill="#d97706" />
            <text x="372" y="162" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Cl⁻</text>
            <g v-for="(ang, idx) in [30, 150, 270]" :key="'a-w-' + idx" :transform="`translate(${372 + Math.cos(ang * Math.PI / 180) * 33}, ${158 + Math.sin(ang * Math.PI / 180) * 33})`">
              <circle cx="0" cy="0" r="6" fill="#e11d48" />
              <circle :cx="-Math.cos(ang * Math.PI / 180) * 7 + Math.sin(ang * Math.PI / 180) * 4" :cy="-Math.sin(ang * Math.PI / 180) * 7 - Math.cos(ang * Math.PI / 180) * 4" r="3.5" fill="#cbd5e1" stroke="#64748b" stroke-width="0.7" />
              <circle :cx="-Math.cos(ang * Math.PI / 180) * 7 - Math.sin(ang * Math.PI / 180) * 4" :cy="-Math.sin(ang * Math.PI / 180) * 7 + Math.cos(ang * Math.PI / 180) * 4" r="3.5" fill="#cbd5e1" stroke="#64748b" stroke-width="0.7" />
            </g>

            <text x="325" y="218" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
              紅球 O(δ⁻) 吸陽離子 · 白球 H(δ⁺) 吸陰離子
            </text>
          </g>

          <!-- Case 2: Weak electrolyte (CH3COOH) -->
          <g v-else-if="currentSolution.category === 'weak'">
            <!-- Mostly intact neutral molecules -->
            <g v-for="(pt, idx) in [{ x: 266, y: 84 }, { x: 334, y: 78 }, { x: 386, y: 112 }, { x: 268, y: 156 }, { x: 326, y: 174 }]" :key="'wk-' + idx">
              <rect :x="pt.x - 24" :y="pt.y - 12" width="48" height="24" rx="12" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="1.5" />
              <text :x="pt.x" :y="pt.y + 4" text-anchor="middle" font-size="10" font-weight="600" fill="var(--chem-svg-amber-text)">HA 分子</text>
            </g>
            <!-- Only 1 dissociated pair -->
            <circle cx="382" cy="170" r="11" fill="#0d9488" />
            <text x="382" y="174" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">H⁺</text>
            <circle cx="330" cy="126" r="14" fill="#e11d48" />
            <text x="330" y="130" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">A⁻</text>
            <text x="325" y="218" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
              多數為完整中性分子，僅約 1% 解離
            </text>
          </g>

          <!-- Case 3: Nonelectrolyte / Pure water -->
          <g v-else>
            <g v-for="(pt, idx) in [{ x: 274, y: 92 }, { x: 344, y: 84 }, { x: 384, y: 140 }, { x: 304, y: 152 }, { x: 260, y: 174 }]" :key="'ne-' + idx">
              <circle :cx="pt.x" :cy="pt.y" r="16" fill="var(--chem-svg-surface-alt)" stroke="var(--chem-svg-axis)" stroke-width="1.6" />
              <text :x="pt.x" :y="pt.y + 4" text-anchor="middle" font-size="10" font-weight="600" fill="var(--chem-svg-text)">
                {{ currentSolution.id === 'h2o' ? 'H₂O' : '中性分子' }}
              </text>
            </g>
            <text x="325" y="218" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
              無自由移動離子，電荷為 0
            </text>
          </g>
        </svg>
      </div>

      <!-- Right: Quantitative & Conceptual Explanation -->
      <div class="lg:col-span-5 min-w-0 space-y-3">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-4 space-y-2.5">
          <div class="text-xs font-semibold text-slate-500 dark:text-stone-400">解離／溶解方程式</div>
          <div class="font-mono text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100 break-words">
            {{ currentSolution.equation }}
          </div>
          <div class="grid grid-cols-2 gap-2 pt-1">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">預估解離比例</div>
              <div class="text-base font-bold text-teal-700 dark:text-teal-400">
                {{ currentSolution.ionizationPercent }}%
              </div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">反應箭頭意義</div>
              <div class="text-xs font-bold text-slate-800 dark:text-stone-200 mt-1">
                {{ currentSolution.arrowType === 'reversible' ? '⇌ 動態平衡' : currentSolution.arrowType === 'forward' ? '→ 完全進行' : '無解離' }}
              </div>
            </div>
          </div>
        </div>

        <UAlert
          color="primary"
          variant="soft"
          icon="i-lucide-zap"
          :title="currentSolution.bulbDescription"
          :description="`${currentSolution.speciesSummary}。${currentSolution.solvationNote}`"
        />

        <div class="rounded-xl border border-rose-200 dark:border-rose-800/70 bg-rose-50/50 dark:bg-rose-950/30 p-3.5 text-xs leading-relaxed text-slate-700 dark:text-stone-300">
          <strong class="text-rose-700 dark:text-rose-300">常見迷思提醒（溶解度 ≠ 電解質強弱）：</strong>
          醋酸（CH₃COOH）與水可無限互溶，但僅約 1% 解離，是<strong>弱電解質</strong>；相反地，氫氧化鈣 Ca(OH)₂ 在水中溶解度很低，但只要溶進水中的部分就幾乎完全解離，因此屬於<strong>強電解質</strong>！
        </div>
      </div>
    </div>

    <!-- Mini Interactive Challenge: Particle Box Ion Ratio -->
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <div class="text-xs font-bold text-teal-700 dark:text-teal-400">微觀讀圖挑戰 · 由離子比例反推化學式</div>
          <p class="text-xs text-slate-600 dark:text-stone-400 mt-0.5">
            下圖省略了水分子，請數一數陽離子（藍綠色）與陰離子（琥珀色）的數量與電荷，判斷它代表哪一種離子化合物的水溶液：
          </p>
        </div>
        <div class="flex flex-wrap gap-1.5">
          <UButton
            v-for="(ch, idx) in ION_RATIO_CHALLENGES"
            :key="ch.id"
            size="xs"
            :color="challengeIdx === idx ? 'primary' : 'neutral'"
            :variant="challengeIdx === idx ? 'solid' : 'outline'"
            @click="selectChallenge(idx)"
          >
            題目 {{ idx + 1 }}
          </UButton>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div class="md:col-span-6 min-w-0">
          <svg
            viewBox="0 0 340 185"
            class="w-full h-auto max-w-[300px] mx-auto md:max-w-none select-none rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900"
            role="img"
            aria-label="水溶液陰陽離子比例示意圖"
          >
            <g v-for="(p, idx) in ionParticles" :key="idx">
              <circle
                :cx="p.x"
                :cy="p.y"
                :r="p.kind === 'cation' ? 14 : 16"
                :fill="p.kind === 'cation' ? '#0d9488' : '#d97706'"
                fill-opacity="0.92"
                stroke="var(--chem-svg-point-stroke)"
                stroke-width="1.5"
              />
              <text
                :x="p.x"
                :y="p.y + 4"
                text-anchor="middle"
                font-size="11"
                font-weight="700"
                fill="#ffffff"
              >
                {{ p.label }}
              </text>
            </g>
          </svg>
        </div>

        <div class="md:col-span-6 min-w-0 space-y-3">
          <div class="text-xs text-slate-600 dark:text-stone-400">
            提示：溶液必須保持<strong>電中性（總正電荷 = 總負電荷）</strong>。
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="opt in currentChallenge.options"
              :key="opt"
              size="sm"
              :color="selectedOption === opt ? (isChallengeCorrect ? 'success' : 'error') : 'neutral'"
              :variant="selectedOption === opt ? 'solid' : 'outline'"
              @click="answerChallenge(opt)"
            >
              {{ opt }}
            </UButton>
          </div>
          <div
            v-if="selectedOption"
            class="rounded-lg p-3 text-xs leading-relaxed"
            :class="isChallengeCorrect
              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
              : 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800'"
          >
            <strong>{{ isChallengeCorrect ? '答對了！' : '再數一次看看！' }}</strong>
            {{ currentChallenge.explanationZh }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
