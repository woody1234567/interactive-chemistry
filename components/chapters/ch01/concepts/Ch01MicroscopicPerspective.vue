<script setup lang="ts">
import { MOLECULE_PROFILES, type AtomElement } from '~/utils/ch01Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedMoleculeId = ref('ethanol')
const selectedMethodStage = ref(0)

const activeMolecule = computed(
  () => MOLECULE_PROFILES.find((m) => m.id === selectedMoleculeId.value) ?? MOLECULE_PROFILES[0]!
)

const methodStages = [
  {
    title: '1. 觀察現象（Observation）',
    desc: '記錄自然界或實驗室中的規律與異常，例如「某些植物樹皮煮水能止痛」或「金屬加熱後質量增加」。'
  },
  {
    title: '2. 提出假說（Hypothesis）',
    desc: '針對觀察結果提出可檢驗的暫時性解釋，必須能預測後續實驗結果。'
  },
  {
    title: '3. 實驗驗證（Experiment）',
    desc: '設計控制變因的實驗來測試假說；若結果不符，就必須修正或推翻假說。'
  },
  {
    title: '4. 理論與定律（Theory vs. Law）',
    desc: '科學定律（Law）總結「總是發生什麼」；理論（Theory）則解釋「為什麼會這樣發生」，並可預測未知現象。'
  }
]

const methodQuizOptions = [
  { id: 'law', label: '科學定律（Scientific Law）', desc: '精簡陳述「在各種條件下都會重複出現的現象」，例如質量守恆定律。' },
  { id: 'theory', label: '科學理論（Theory）', desc: '經過大量實驗驗證的模型，用來「解釋現象背後的微觀機制與原因」。' },
  { id: 'hypothesis', label: '假說（Hypothesis）', desc: '初步提出的待驗證推測，最容易隨著新證據出現而被修正。' }
]
const selectedMethodQuiz = ref<string | null>(null)

function selectMolecule(id: string) {
  selectedMoleculeId.value = id
  emit('complete')
}

function selectStage(idx: number) {
  selectedMethodStage.value = idx
  emit('complete')
}

function chooseMethodQuiz(id: string) {
  selectedMethodQuiz.value = id
  emit('complete')
}

function resetAll() {
  selectedMoleculeId.value = 'ethanol'
  selectedMethodStage.value = 0
  selectedMethodQuiz.value = null
}

function atomColor(el: AtomElement): string {
  if (el === 'O') return '#e11d48'
  if (el === 'C') return '#334155'
  if (el === 'N') return '#2563eb'
  if (el === 'Br') return '#92400e'
  return '#f8fafc'
}

function atomRadius(el: AtomElement): number {
  if (el === 'H') return 11
  if (el === 'C') return 17
  return 16
}
</script>

<template>
  <section
    id="sec-microscopic"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div class="space-y-1">
        <UBadge variant="subtle" color="primary" size="sm">
          核心視角 · 微觀結構與科學方法
        </UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          微觀視角與科學思維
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

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 雙胞胎分子的生死之別
      </div>
      乙醇（酒類成分）與乙二醇（汽車水箱抗凍劑）在室溫下都是無色液體，甚至都含有兩個碳原子；然而前者可適量飲用，後者誤食幾口就可能致命。為什麼微小的原子種類與排列差異，會讓巨觀世界的性質截然不同？化學正是透過「巨觀觀察、微觀原子排列、符號表示」三個層次來解開這個謎題。
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <!-- Molecule Explorer -->
      <div class="lg:col-span-7 min-w-0 space-y-4">
        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="mol in MOLECULE_PROFILES"
            :key="mol.id"
            size="xs"
            :color="selectedMoleculeId === mol.id ? 'primary' : 'neutral'"
            :variant="selectedMoleculeId === mol.id ? 'solid' : 'outline'"
            @click="selectMolecule(mol.id)"
          >
            {{ mol.nameZh }} ({{ mol.formula }})
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg
            viewBox="0 0 280 175"
            class="w-full h-auto max-w-full select-none"
            role="img"
            :aria-label="`${activeMolecule.nameZh} 分子模型`"
          >
            <rect
              x="4"
              y="4"
              width="272"
              height="167"
              rx="12"
              fill="var(--chem-svg-surface)"
              stroke="var(--chem-svg-grid)"
              stroke-width="1"
            />
            <!-- Bonds -->
            <g v-for="(bond, idx) in activeMolecule.bonds" :key="idx">
              <template v-if="activeMolecule.atoms.find(a => a.id === bond.from) && activeMolecule.atoms.find(a => a.id === bond.to)">
                <line
                  :x1="activeMolecule.atoms.find(a => a.id === bond.from)!.x"
                  :y1="activeMolecule.atoms.find(a => a.id === bond.from)!.y"
                  :x2="activeMolecule.atoms.find(a => a.id === bond.to)!.x"
                  :y2="activeMolecule.atoms.find(a => a.id === bond.to)!.y"
                  stroke="var(--chem-svg-axis)"
                  :stroke-width="bond.order === 2 ? 6 : 3.5"
                  stroke-linecap="round"
                />
                <line
                  v-if="bond.order === 2"
                  :x1="activeMolecule.atoms.find(a => a.id === bond.from)!.x"
                  :y1="activeMolecule.atoms.find(a => a.id === bond.from)!.y"
                  :x2="activeMolecule.atoms.find(a => a.id === bond.to)!.x"
                  :y2="activeMolecule.atoms.find(a => a.id === bond.to)!.y"
                  stroke="var(--chem-svg-surface)"
                  stroke-width="2"
                />
              </template>
            </g>
            <!-- Atoms -->
            <g v-for="atom in activeMolecule.atoms" :key="atom.id">
              <circle
                :cx="atom.x"
                :cy="atom.y"
                :r="atomRadius(atom.element)"
                :fill="atomColor(atom.element)"
                stroke="var(--chem-svg-axis)"
                stroke-width="1.5"
              />
              <text
                :x="atom.x"
                :y="atom.y + 4"
                text-anchor="middle"
                font-size="11"
                font-weight="700"
                :fill="atom.element === 'H' ? '#1e293b' : '#ffffff'"
              >
                {{ atom.element }}
              </text>
            </g>
            <!-- Legend -->
            <text x="16" y="160" font-size="11" fill="var(--chem-svg-muted)">
              白: H 氫 ｜ 黑: C 碳 ｜ 紅: O 氧
            </text>
          </svg>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-800/50 p-3.5 space-y-2 text-xs sm:text-sm">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="font-bold text-slate-900 dark:text-stone-100">
              {{ activeMolecule.nameZh }}（{{ activeMolecule.nameEn }}）
            </span>
            <UBadge color="secondary" variant="soft" size="sm">
              沸點 {{ activeMolecule.boilingPointC }} °C · {{ activeMolecule.stateAtRoom }}
            </UBadge>
          </div>
          <p class="text-slate-600 dark:text-stone-400">
            <strong class="text-slate-800 dark:text-stone-200">微觀組成與結構：</strong>{{ activeMolecule.structureNoteZh }}
          </p>
          <p class="text-slate-600 dark:text-stone-400">
            <strong class="text-slate-800 dark:text-stone-200">生活角色：</strong>{{ activeMolecule.roleZh }}
          </p>
        </div>
      </div>

      <!-- Scientific Method Stepper -->
      <div class="lg:col-span-5 min-w-0 flex flex-col justify-between space-y-4">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">
            科學方法（Scientific Method）推演
          </div>
          <div class="space-y-2">
            <button
              v-for="(stage, idx) in methodStages"
              :key="stage.title"
              type="button"
              class="w-full text-left rounded-lg border px-3 py-2.5 transition-colors"
              :class="
                selectedMethodStage === idx
                  ? 'border-teal-500 bg-teal-50/70 dark:bg-teal-950/40 text-slate-900 dark:text-stone-100'
                  : 'border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-slate-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
              "
              @click="selectStage(idx)"
            >
              <div class="text-xs sm:text-sm font-semibold">
                {{ stage.title }}
              </div>
              <p v-if="selectedMethodStage === idx" class="mt-1 text-xs leading-relaxed text-slate-600 dark:text-stone-300">
                {{ stage.desc }}
              </p>
            </button>
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-2.5">
          <div class="text-xs sm:text-sm font-semibold text-slate-800 dark:text-stone-200">
            觀念辨析：若新實驗發現某定律出現例外，最先需要修正的是？
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="opt in methodQuizOptions"
              :key="opt.id"
              size="xs"
              :color="selectedMethodQuiz === opt.id ? (opt.id === 'theory' ? 'success' : 'error') : 'neutral'"
              :variant="selectedMethodQuiz === opt.id ? 'solid' : 'outline'"
              @click="chooseMethodQuiz(opt.id)"
            >
              {{ opt.label }}
            </UButton>
          </div>
          <p v-if="selectedMethodQuiz" class="text-xs leading-relaxed text-slate-600 dark:text-stone-400">
            <span v-if="selectedMethodQuiz === 'theory'" class="font-semibold text-emerald-700 dark:text-emerald-300">答對了！</span>
            <span v-else class="font-semibold text-rose-700 dark:text-rose-300">再想想看：</span>
            定律描述「發生了什麼」，若實驗發現定律失效，代表支撐該定律背後機制的「科學理論（Theory）」必定有不完備之處，需要修正或更新模型。
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
