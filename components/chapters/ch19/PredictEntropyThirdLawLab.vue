<script setup lang="ts">
const emit = defineEmits<{
  (e: 'complete'): void
}>()

const hasCompleted = ref(false)
function markDone() {
  if (!hasCompleted.value) {
    hasCompleted.value = true
    emit('complete')
  }
}

// 1. Qualitative ΔS Sign Prediction Challenge
interface DeltaSQuizItem {
  id: string
  equation: string
  hint: string
  answer: 'positive' | 'negative' | 'small'
  explanation: string
}

const quizItems: DeltaSQuizItem[] = [
  {
    id: 'evap',
    equation: 'H₂O(l) → H₂O(g)',
    hint: '液態水蒸發成水蒸氣',
    answer: 'positive',
    explanation: '1 mol 液態水僅約 18 mL，變成氣體後可擴展至約 22.4 L，分子運動自由度與微觀狀態劇增，ΔS > 0。'
  },
  {
    id: 'precip',
    equation: 'Ag⁺(aq) + Cl⁻(aq) → AgCl(s)',
    hint: '溶液中自由移動的離子形成固體沉澱',
    answer: 'negative',
    explanation: '原本在整杯水中自由遊走的離子被鎖進整齊晶格中，自由度大幅下降，ΔS < 0。'
  },
  {
    id: 'rust',
    equation: '4 Fe(s) + 3 O₂(g) → 2 Fe₂O₃(s)',
    hint: '氧氣被固定進固體鐵鏽中',
    answer: 'negative',
    explanation: '反應消耗了 3 mol 氣體並全部轉成固體，氣體分子數減少，ΔS < 0。'
  },
  {
    id: 'no-rxn',
    equation: 'N₂(g) + O₂(g) → 2 NO(g)',
    hint: '2 mol 雙原子氣體變成 2 mol 雙原子氣體',
    answer: 'small',
    explanation: '反應前後氣體莫耳數相同（2 → 2），單憑直覺難以斷定正負，但可預測 ΔS 非常接近零（實際為 +24.7 J/K）。'
  },
  {
    id: 'no2-rxn',
    equation: '2 NO(g) + O₂(g) → 2 NO₂(g)',
    hint: '3 mol 氣體結合成 2 mol 氣體',
    answer: 'negative',
    explanation: '形成新化學鍵使獨立氣體分子由 3 減為 2，平動自由度與微觀狀態變少，ΔS < 0。'
  },
  {
    id: 'subl',
    equation: 'CO₂(s) → CO₂(g)',
    hint: '乾冰在室溫昇華成氣體',
    answer: 'positive',
    explanation: '固體直接轉變為氣體，體積與運動自由度大幅增加，ΔS > 0。'
  }
]

const userChoices = ref<Record<string, 'positive' | 'negative' | 'small'>>({})
function pickChoice(id: string, val: 'positive' | 'negative' | 'small') {
  userChoices.value = { ...userChoices.value, [id]: val }
  markDone()
}

// 2. Phase / Dissolution visual toggle
type PhaseView = 'ice' | 'liquid' | 'vapor' | 'salt-dissolve'
const phaseView = ref<PhaseView>('ice')

const phaseCaption = computed(() => {
  switch (phaseView.value) {
    case 'ice':
      return { title: '冰（固態）· 熵最低', desc: '氫鍵將水分子鎖在剛性晶格內，只能在原地振動，微觀狀態最少。' }
    case 'liquid':
      return { title: '液態水 · 熵中等', desc: '分子打破剛性排列，能彼此滑動（平動）並翻轉（轉動），微觀狀態顯著增加。' }
    case 'vapor':
      return { title: '水蒸氣（氣態）· 熵最高', desc: '分子彼此幾乎獨立、佔據龐大體積，擁有完整的平動、轉動與振動自由度。' }
    default:
      return { title: '離子固體溶於水 · 雙重效應拔河', desc: '晶格離子散開進入溶液使熵增加（混亂化），但包圍離子的水合層水分子變整齊使熵減少（有序化）；多數鹽類溶解時前者占上風，總 ΔS > 0。' }
  }
})

function resetLab() {
  userChoices.value = {}
  phaseView.value = 'ice'
}
</script>

<template>
  <section
    id="sec-predict-entropy-third-law"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <span class="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
          定性判斷與絕對零度 · 熱力學第三定律
        </span>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          定性預測 ΔS 正負號與熱力學第三定律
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

    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
        背景故事 · 什麼情況下系統會「更亂」？冷到極限又會怎樣？
      </div>
      不需要查表，我們通常只需看三個線索就能預測系統熵變 ΔS 的正負號：<strong>(1) 由固態或液態生成氣體</strong>、<strong>(2) 固體熔化或溶解</strong>、<strong>(3) 反應中氣體分子數增加</strong>，這三者都會讓 ΔS &gt; 0。反過來，如果持續降溫直到絕對零度（0 K），所有熱運動停擺，純粹完美的晶體只剩下唯一一種排列方式（W = 1），這就是<strong>熱力學第三定律：S(0 K) = k ln 1 = 0</strong>。
    </div>

    <!-- Part 1: Phase & Dissolution Micro-Box SVG -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/30 p-4">
      <div class="lg:col-span-5 min-w-0 space-y-3">
        <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
          微觀自由度對照箱
        </h3>
        <div class="flex flex-wrap gap-1.5">
          <UButton size="xs" :variant="phaseView === 'ice' ? 'solid' : 'outline'" color="primary" @click="phaseView = 'ice'; markDone()">固態冰</UButton>
          <UButton size="xs" :variant="phaseView === 'liquid' ? 'solid' : 'outline'" color="primary" @click="phaseView = 'liquid'; markDone()">液態水</UButton>
          <UButton size="xs" :variant="phaseView === 'vapor' ? 'solid' : 'outline'" color="primary" @click="phaseView = 'vapor'; markDone()">水蒸氣</UButton>
          <UButton size="xs" :variant="phaseView === 'salt-dissolve' ? 'solid' : 'outline'" color="secondary" @click="phaseView = 'salt-dissolve'; markDone()">食鹽溶解</UButton>
        </div>
        <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 space-y-1">
          <div class="text-xs font-bold text-teal-700 dark:text-teal-300">
            {{ phaseCaption.title }}
          </div>
          <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
            {{ phaseCaption.desc }}
          </p>
        </div>
      </div>

      <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3">
        <svg viewBox="0 0 360 145" class="w-full h-auto max-w-full select-none" role="img" aria-label="三態與離子溶解的微觀粒子熵對照圖">
          <rect x="20" y="14" width="320" height="106" rx="8" fill="var(--chem-svg-surface-alt)" stroke="var(--chem-svg-axis)" stroke-width="1.8" />

          <!-- Solid Ice -->
          <g v-if="phaseView === 'ice'">
            <g v-for="r in 3" :key="r">
              <g v-for="c in 6" :key="c">
                <circle :cx="66 + (c - 1) * 44" :cy="38 + (r - 1) * 30" r="8" fill="#0ea5e9" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
                <line v-if="c < 6" :x1="74 + (c - 1) * 44" :y1="38 + (r - 1) * 30" :x2="102 + (c - 1) * 44" :y2="38 + (r - 1) * 30" stroke="var(--chem-svg-grid-slate)" stroke-width="1.5" stroke-dasharray="3 2" />
              </g>
            </g>
            <text x="180" y="136" text-anchor="middle" font-size="11" fill="var(--chem-svg-sky-text)" font-weight="600">剛性晶格（僅原地振動 · W 最小）</text>
          </g>

          <!-- Liquid Water -->
          <g v-else-if="phaseView === 'liquid'">
            <circle
              v-for="(pt, idx) in [[62,56],[98,74],[130,48],[162,82],[196,60],[228,88],[260,54],[294,76],[82,96],[148,100],[212,102],[278,98],[114,68],[242,72]]"
              :key="idx"
              :cx="pt[0]"
              :cy="pt[1]"
              r="8.5"
              fill="#0d9488"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="1.5"
            />
            <text x="180" y="136" text-anchor="middle" font-size="11" fill="var(--chem-svg-teal-text)" font-weight="600">緊密但可滑動翻轉（平動＋轉動＋振動 · W 較大）</text>
          </g>

          <!-- Water Vapor -->
          <g v-else-if="phaseView === 'vapor'">
            <g v-for="(pt, idx) in [[70,42,18,-10],[152,86,-16,-14],[228,46,20,12],[288,92,-18,-10],[112,94,14,-16]]" :key="idx">
              <line :x1="pt[0]" :y1="pt[1]" :x2="pt[0]! + pt[2]!" :y2="pt[1]! + pt[3]!" stroke="#d97706" stroke-width="2" />
              <circle :cx="pt[0]" :cy="pt[1]" r="8" fill="#f59e0b" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
            </g>
            <text x="180" y="136" text-anchor="middle" font-size="11" fill="var(--chem-svg-amber-text)" font-weight="600">分子彼此獨立高速飛行（自由度最高 · W 最大）</text>
          </g>

          <!-- Salt Dissolution -->
          <g v-else>
            <!-- Bottom crystal -->
            <g v-for="c in 6" :key="c">
              <circle :cx="105 + (c - 1) * 28" cy="102" r="7.5" :fill="c % 2 === 0 ? '#059669' : '#6366f1'" />
            </g>
            <!-- Dispersed hydrated ions -->
            <g v-for="(ion, idx) in [[90,48,'+','#6366f1'],[185,42,'-','#059669'],[272,56,'+','#6366f1']]" :key="idx">
              <circle :cx="Number(ion[0])" :cy="Number(ion[1])" r="18" fill="none" stroke="#0ea5e9" stroke-width="1.5" stroke-dasharray="3 2" />
              <circle :cx="Number(ion[0])" :cy="Number(ion[1])" r="9" :fill="String(ion[3])" />
              <text :x="Number(ion[0])" :y="Number(ion[1]) + 4" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="700">{{ ion[2] }}</text>
            </g>
            <text x="180" y="136" text-anchor="middle" font-size="11" fill="var(--chem-svg-indigo-text)" font-weight="600">離子散開（熵增）vs 虛線水合層束縛水分子（熵減）</text>
          </g>
        </svg>
      </div>
    </div>

    <!-- Part 2: Qualitative ΔS Sign Prediction Grid -->
    <div class="space-y-3">
      <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
        互動挑戰 · 預測下列反應或相變的 ΔS 正負號
      </h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <div
          v-for="item in quizItems"
          :key="item.id"
          class="min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/30 p-3.5 space-y-2"
        >
          <div class="font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-stone-100">
            {{ item.equation }}
          </div>
          <div class="text-[11px] text-slate-500 dark:text-stone-400">
            {{ item.hint }}
          </div>
          <div class="flex flex-wrap gap-1.5 pt-0.5">
            <UButton
              size="xs"
              :color="userChoices[item.id] === 'positive' ? (item.answer === 'positive' ? 'success' : 'error') : 'neutral'"
              :variant="userChoices[item.id] === 'positive' ? 'solid' : 'outline'"
              @click="pickChoice(item.id, 'positive')"
            >
              ΔS &gt; 0
            </UButton>
            <UButton
              size="xs"
              :color="userChoices[item.id] === 'negative' ? (item.answer === 'negative' ? 'success' : 'error') : 'neutral'"
              :variant="userChoices[item.id] === 'negative' ? 'solid' : 'outline'"
              @click="pickChoice(item.id, 'negative')"
            >
              ΔS &lt; 0
            </UButton>
            <UButton
              size="xs"
              :color="userChoices[item.id] === 'small' ? (item.answer === 'small' ? 'success' : 'error') : 'neutral'"
              :variant="userChoices[item.id] === 'small' ? 'solid' : 'outline'"
              @click="pickChoice(item.id, 'small')"
            >
              接近 0
            </UButton>
          </div>
          <p
            v-if="userChoices[item.id]"
            class="text-xs leading-relaxed rounded-lg p-2"
            :class="userChoices[item.id] === item.answer
              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
              : 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300'"
          >
            {{ item.explanation }}
          </p>
        </div>
      </div>
    </div>

    <!-- Part 3: Third Law & Life Box -->
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
      <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/35 p-3.5 space-y-1">
        <div class="font-bold text-teal-800 dark:text-teal-300">熱力學第三定律（Third Law）</div>
        <p class="text-slate-700 dark:text-stone-300 leading-relaxed">
          純物質完美晶體在絕對零度（0 K）時的熵為零：<strong>S(0 K) = 0</strong>。這賦予了熵一個明確的「絕對零點」，使我們不像焓（只能測差值 ΔH）一樣受限，而能測定各物質的<strong>絕對標準莫耳熵 S°</strong>。
        </p>
      </div>
      <div class="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/50 dark:bg-amber-950/30 p-3.5 space-y-1">
        <div class="font-bold text-amber-800 dark:text-amber-300">生命與人類文明違反第二定律嗎？</div>
        <p class="text-slate-700 dark:text-stone-300 leading-relaxed">
          沒有！細胞組裝 DNA 與蛋白質、人類製造高度有序的晶片時，雖然局部系統的熵降低了，但背後透過食物代謝或燃料燃燒向環境釋放了大量熱與 CO₂、H₂O，使<strong>宇宙總熵仍大幅增加</strong>。
        </p>
      </div>
    </div>
  </section>
</template>
