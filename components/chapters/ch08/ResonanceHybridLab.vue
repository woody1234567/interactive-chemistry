<script setup lang="ts">
import { RESONANCE_CASES, type ResonanceCase } from '~/utils/ch08Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeCaseId = ref<string>('o3')
const viewMode = ref<'hybrid' | 'contributors'>('hybrid')
const quizChoice = ref<'a' | 'b' | null>(null)

const currentCase = computed<ResonanceCase>(
  () => RESONANCE_CASES.find((r) => r.id === activeCaseId.value) ?? RESONANCE_CASES[0]!
)

// Normalized 0..100 position of measured bond length between double (0) and single (100)
const lengthGaugePct = computed(() => {
  const c = currentCase.value
  const span = Math.max(1, c.singleRefPm - c.doubleRefPm)
  return Math.max(5, Math.min(95, ((c.measuredBondLengthPm - c.doubleRefPm) / span) * 100))
})

function selectCase(id: string) {
  activeCaseId.value = id
  emit('complete')
}

function handleInteract() {
  emit('complete')
}

function resetDefaults() {
  activeCaseId.value = 'o3'
  viewMode.value = 'hybrid'
  quizChoice.value = null
}
</script>

<template>
  <section
    id="sec-resonance"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="primary" variant="subtle" size="sm" class="mb-1.5">
          電子離域 · 共振混成體
        </UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          共振結構、平均鍵級與苯環的特殊穩定性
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
        背景故事 · 藍色與黃色顏料調出的綠色，絕不是在藍黃之間快速閃爍
      </div>
      當畫家把等量的藍色與黃色顏料調成綠色時，綠色並不是「一半時間是藍色、一半時間是黃色」，而是擁有獨立身分的混色。臭氧（O₃）也是如此：單一路易斯結構會畫出一根短雙鍵與一根長單鍵，但實驗測出兩根 O—O 鍵竟然<strong>完全等長（127.8 pm）</strong>！我們用雙箭頭（↔）連接多個<strong>共振結構（Resonance Structures）</strong>，代表真實分子是它們均勻融合後的單一混成體。
    </div>

    <!-- Selector + Mode toggle -->
    <div class="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="r in RESONANCE_CASES"
          :key="r.id"
          size="xs"
          :color="activeCaseId === r.id ? 'primary' : 'neutral'"
          :variant="activeCaseId === r.id ? 'solid' : 'soft'"
          @click="selectCase(r.id)"
        >
          {{ r.formula }} · {{ r.nameZh }}
        </UButton>
      </div>

      <div class="flex flex-wrap gap-1.5">
        <UButton
          size="xs"
          :color="viewMode === 'hybrid' ? 'success' : 'neutral'"
          :variant="viewMode === 'hybrid' ? 'solid' : 'outline'"
          @click="viewMode = 'hybrid'; handleInteract()"
        >
          真實共振混成體
        </UButton>
        <UButton
          size="xs"
          :color="viewMode === 'contributors' ? 'secondary' : 'neutral'"
          :variant="viewMode === 'contributors' ? 'solid' : 'outline'"
          @click="viewMode = 'contributors'; handleInteract()"
        >
          個別共振貢獻式
        </UButton>
      </div>
    </div>

    <!-- Main SVG + Info -->
    <div class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
      <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
        <svg viewBox="0 0 380 205" class="w-full h-auto max-w-full select-none" aria-label="共振結構與混成體分子圖">
          <!-- O3 -->
          <g v-if="activeCaseId === 'o3'">
            <template v-if="viewMode === 'hybrid'">
              <text x="190" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-teal-text)">
                臭氧 O₃ 真實混成體（兩鍵等長 127.8 pm，鍵角 117°）
              </text>
              <!-- Solid + dashed delocalized bonds -->
              <line x1="190" y1="74" x2="112" y2="128" stroke="#0d9488" stroke-width="4" />
              <line x1="184" y1="66" x2="106" y2="120" stroke="#0d9488" stroke-width="2.5" stroke-dasharray="6 4" />
              <line x1="190" y1="74" x2="268" y2="128" stroke="#0d9488" stroke-width="4" />
              <line x1="196" y1="66" x2="274" y2="120" stroke="#0d9488" stroke-width="2.5" stroke-dasharray="6 4" />
              <circle cx="190" cy="74" r="22" fill="#ef4444" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
              <circle cx="112" cy="128" r="22" fill="#ef4444" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
              <circle cx="268" cy="128" r="22" fill="#ef4444" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
              <text x="190" y="79" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">O</text>
              <text x="112" y="133" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">O</text>
              <text x="268" y="133" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">O</text>
              <text x="128" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">127.8 pm</text>
              <text x="252" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">127.8 pm</text>
              <text x="190" y="178" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
                平均鍵級 = 1.5（虛線表示離域 π 電子均分於兩側）
              </text>
            </template>
            <template v-else>
              <text x="190" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-amber-text)">
                O₃ 兩個等價共振貢獻式（以雙箭頭 ↔ 連接）
              </text>
              <!-- Left contributor: O=O-O -->
              <line x1="88" y1="84" x2="46" y2="120" stroke="#d97706" stroke-width="3" />
              <line x1="94" y1="91" x2="52" y2="127" stroke="#d97706" stroke-width="3" />
              <line x1="90" y1="88" x2="132" y2="124" stroke="var(--chem-svg-axis)" stroke-width="3" />
              <circle cx="90" cy="88" r="15" fill="#ef4444" /><text x="90" y="93" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">O</text>
              <circle cx="48" cy="124" r="15" fill="#ef4444" /><text x="48" y="129" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">O</text>
              <circle cx="132" cy="124" r="15" fill="#ef4444" /><text x="132" y="129" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">O</text>

              <text x="190" y="114" text-anchor="middle" font-size="22" font-weight="700" fill="var(--chem-svg-text)">↔</text>

              <!-- Right contributor: O-O=O -->
              <line x1="290" y1="88" x2="248" y2="124" stroke="var(--chem-svg-axis)" stroke-width="3" />
              <line x1="292" y1="84" x2="334" y2="120" stroke="#d97706" stroke-width="3" />
              <line x1="286" y1="91" x2="328" y2="127" stroke="#d97706" stroke-width="3" />
              <circle cx="290" cy="88" r="15" fill="#ef4444" /><text x="290" y="93" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">O</text>
              <circle cx="248" cy="124" r="15" fill="#ef4444" /><text x="248" y="129" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">O</text>
              <circle cx="332" cy="124" r="15" fill="#ef4444" /><text x="332" y="129" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">O</text>
              <text x="190" y="178" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
                原子位置完全不動，僅雙鍵與孤對電子位置不同
              </text>
            </template>
          </g>

          <!-- NO3- or SO3 -->
          <g v-else-if="activeCaseId === 'no3' || activeCaseId === 'so3'">
            <text x="190" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-teal-text)">
              {{ activeCaseId === 'no3' ? '硝酸根 NO₃⁻（三根 N—O 鍵完全等長，鍵級 1.33）' : '三氧化硫 SO₃（三根 S—O 鍵等長 142 pm，短於 SO₃²⁻ 的 151 pm）' }}
            </text>
            <!-- 3 bonds at 120 deg -->
            <line x1="190" y1="108" x2="190" y2="48" stroke="#0d9488" stroke-width="4" />
            <line x1="190" y1="108" x2="138" y2="138" stroke="#0d9488" stroke-width="4" />
            <line x1="190" y1="108" x2="242" y2="138" stroke="#0d9488" stroke-width="4" />
            <template v-if="viewMode === 'hybrid'">
              <line x1="198" y1="104" x2="198" y2="52" stroke="#0d9488" stroke-width="2" stroke-dasharray="5 4" />
              <line x1="184" y1="115" x2="144" y2="144" stroke="#0d9488" stroke-width="2" stroke-dasharray="5 4" />
              <line x1="196" y1="115" x2="236" y2="144" stroke="#0d9488" stroke-width="2" stroke-dasharray="5 4" />
            </template>
            <template v-else>
              <line x1="198" y1="104" x2="198" y2="52" stroke="#d97706" stroke-width="3.5" />
            </template>
            <circle cx="190" cy="108" r="20" :fill="activeCaseId === 'no3' ? '#2563eb' : '#eab308'" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
            <text x="190" y="113" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff">
              {{ activeCaseId === 'no3' ? 'N' : 'S' }}
            </text>
            <circle cx="190" cy="48" r="16" fill="#ef4444" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
            <text x="190" y="53" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">O</text>
            <circle cx="138" cy="138" r="16" fill="#ef4444" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
            <text x="138" y="143" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">O</text>
            <circle cx="242" cy="138" r="16" fill="#ef4444" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
            <text x="242" y="143" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">O</text>
            <text x="190" y="182" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
              {{ viewMode === 'hybrid' ? '1 根雙鍵的電子均勻分散於 3 根鍵（每鍵多 1/3 雙鍵性）' : '其中 1 個共振式（另外 2 個將雙鍵輪流放在左下與右下）' }}
            </text>
          </g>

          <!-- Benzene C6H6 -->
          <g v-else>
            <text x="190" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-teal-text)">
              苯環 C₆H₆（六根 C—C 鍵完全等長 140 pm，芳香族穩定性）
            </text>
            <template v-if="viewMode === 'hybrid'">
              <polygon
                points="190,46 242,76 242,134 190,164 138,134 138,76"
                fill="var(--chem-svg-area-teal)"
                fill-opacity="0.35"
                stroke="#0d9488"
                stroke-width="3.5"
              />
              <circle cx="190" cy="105" r="34" fill="none" stroke="#0d9488" stroke-width="3" stroke-dasharray="7 4" />
              <text x="190" y="109" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-teal-text)">
                離域 π 環
              </text>
              <text x="190" y="190" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
                所有 C—C 鍵皆為 140 pm（介於 154 pm 單鍵與 134 pm 雙鍵之間）
              </text>
            </template>
            <template v-else>
              <!-- Left Kekule -->
              <polygon points="105,56 144,78 144,122 105,144 66,122 66,78" fill="none" stroke="var(--chem-svg-text)" stroke-width="2.5" />
              <line x1="105" y1="64" x2="137" y2="82" stroke="#d97706" stroke-width="3" />
              <line x1="137" y1="118" x2="105" y2="136" stroke="#d97706" stroke-width="3" />
              <line x1="73" y1="118" x2="73" y2="82" stroke="#d97706" stroke-width="3" />
              <text x="190" y="106" text-anchor="middle" font-size="22" font-weight="700" fill="var(--chem-svg-text)">↔</text>
              <!-- Right Kekule -->
              <polygon points="275,56 314,78 314,122 275,144 236,122 236,78" fill="none" stroke="var(--chem-svg-text)" stroke-width="2.5" />
              <line x1="275" y1="64" x2="243" y2="82" stroke="#d97706" stroke-width="3" />
              <line x1="307" y1="82" x2="307" y2="118" stroke="#d97706" stroke-width="3" />
              <line x1="243" y1="118" x2="275" y2="136" stroke="#d97706" stroke-width="3" />
              <text x="190" y="190" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
                兩個等價凱庫勒共振式：交替單雙鍵混合成均勻六角環
              </text>
            </template>
          </g>
        </svg>
      </div>

      <div class="lg:col-span-6 min-w-0 space-y-3">
        <div class="grid grid-cols-2 gap-2.5">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-3">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">等價共振式數量 / 平均鍵級</div>
            <div class="text-base font-bold text-teal-700 dark:text-teal-300 mt-0.5">
              {{ currentCase.contributingCount }} 組 · 鍵級 {{ currentCase.averageBondOrder }}
            </div>
          </div>
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-3">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">實測 {{ currentCase.bondLabel }} 鍵長</div>
            <div class="text-base font-bold text-slate-900 dark:text-stone-100 mt-0.5">
              {{ currentCase.measuredBondLengthPm }} pm
            </div>
          </div>
        </div>

        <!-- Bond length position gauge -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3.5">
          <div class="flex justify-between text-[11px] font-semibold text-slate-600 dark:text-stone-400 mb-1.5">
            <span>純雙鍵參考（{{ currentCase.doubleRefPm }} pm）</span>
            <span>純單鍵參考（{{ currentCase.singleRefPm }} pm）</span>
          </div>
          <div class="relative h-3 rounded-full bg-gradient-to-r from-teal-500 via-amber-400 to-rose-400">
            <div
              class="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-slate-900 dark:bg-white border-2 border-white dark:border-stone-900 shadow"
              :style="{ left: `${lengthGaugePct}%` }"
            />
          </div>
          <div class="text-center text-xs font-bold text-teal-700 dark:text-teal-300 mt-2">
            實測值 {{ currentCase.measuredBondLengthPm }} pm 精準落在單鍵與雙鍵之間！
          </div>
        </div>

        <p class="text-xs sm:text-sm text-slate-700 dark:text-stone-300 leading-relaxed">
          {{ currentCase.summaryZh }}
        </p>
      </div>
    </div>

    <!-- Quick diagnostic: Is it resonance? -->
    <div class="mt-5 pt-4 border-t border-stone-200 dark:border-stone-800">
      <div class="text-xs sm:text-sm font-bold text-slate-800 dark:text-stone-200 mb-2">
        觀念快篩：哪一組才是真正的共振結構？（共振只能移動電子，絕不可移動原子！）
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          class="rounded-xl border p-3 text-left text-xs sm:text-sm transition-all cursor-pointer"
          :class="quizChoice === 'a'
            ? 'border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/35'
            : 'border-stone-200 dark:border-stone-700 bg-stone-50/60 dark:bg-stone-800/40 hover:border-teal-400'"
          @click="quizChoice = 'a'; handleInteract()"
        >
          <div class="font-bold text-slate-900 dark:text-stone-100">選項 A：甲酸根離子 [HCO₂]⁻</div>
          <div class="font-mono text-xs text-slate-600 dark:text-stone-400 mt-1">
            [H–C(=O)–O]⁻ ↔ [H–C(–O)=O]⁻
          </div>
        </button>
        <button
          type="button"
          class="rounded-xl border p-3 text-left text-xs sm:text-sm transition-all cursor-pointer"
          :class="quizChoice === 'b'
            ? 'border-rose-500 bg-rose-50/60 dark:bg-rose-950/35'
            : 'border-stone-200 dark:border-stone-700 bg-stone-50/60 dark:bg-stone-800/40 hover:border-teal-400'"
          @click="quizChoice = 'b'; handleInteract()"
        >
          <div class="font-bold text-slate-900 dark:text-stone-100">選項 B：氫原子搬家</div>
          <div class="font-mono text-xs text-slate-600 dark:text-stone-400 mt-1">
            H₂C=O ⇄ H–C(=O)–H（H 從 C 搬到 O 上）
          </div>
        </button>
      </div>
      <UAlert
        v-if="quizChoice"
        class="mt-3"
        :color="quizChoice === 'a' ? 'success' : 'error'"
        variant="subtle"
        :title="quizChoice === 'a' ? '答對了！只有選項 A 是共振結構' : '再想一下！選項 B 移動了原子位置'"
        :description="quizChoice === 'a'
          ? '甲酸根 [HCO₂]⁻ 中 H、C 與兩顆 O 的連接骨架完全不動，只有 C=O 雙鍵與孤對電子重新分配。'
          : '只要原子（如 H）的連接位置發生改變，兩者就是不同的「異構物（Isomers）」，而非共振結構！'"
      />
    </div>
  </section>
</template>
