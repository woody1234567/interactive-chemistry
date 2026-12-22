<script setup lang="ts">
const emit = defineEmits<{ (e: 'complete'): void }>()

type ExceptionTab = 'odd' | 'deficient' | 'hypervalent'
const activeTab = ref<ExceptionTab>('deficient')
const showBf3Adduct = ref<boolean>(false)
const activeHyperId = ref<string>('icl4')

const tabs = [
  { label: '1. 奇數電子（自由基）', value: 'odd' },
  { label: '2. 少於八隅體（缺電子）', value: 'deficient' },
  { label: '3. 超過八隅體（超價）', value: 'hypervalent' }
]

const hyperExamples = [
  {
    id: 'pf5',
    formula: 'PF₅',
    central: 'P（第 3 週期）',
    totalValence: 40,
    centralElectrons: 10,
    bonds: 5,
    lonePairs: 0,
    noteZh: '中心磷形成 5 根 P–F 單鍵（10 個價電子）。相對地，第 2 週期的氮原子體積太小，無法容納 5 顆鹵素原子，因此 NCl₅ 與 NF₅ 不存在。'
  },
  {
    id: 'sf4',
    formula: 'SF₄',
    central: 'S（第 3 週期）',
    totalValence: 34,
    centralElectrons: 10,
    bonds: 4,
    lonePairs: 1,
    noteZh: '4 顆 F 補滿八隅體用掉 32 個電子，剩下 2 個電子（1 對孤對）放上中心硫，使 S 周圍共有 4 鍵 + 1 孤對 = 10 個電子。'
  },
  {
    id: 'icl4',
    formula: 'ICl₄⁻',
    central: 'I（第 5 週期）',
    totalValence: 36,
    centralElectrons: 12,
    bonds: 4,
    lonePairs: 2,
    noteZh: '總價電子 7 + 4×7 + 1 = 36；4 顆 Cl 用掉 32 個電子，剩餘 4 個電子（2 對孤對）放在尺寸龐大的中心碘上，使 I 周圍達 12 個價電子！'
  },
  {
    id: 'po4',
    formula: 'PO₄³⁻（模型之爭）',
    central: 'P（第 3 週期）',
    totalValence: 32,
    centralElectrons: 10,
    bonds: 5,
    lonePairs: 0,
    noteZh: '若嚴守八隅體（4 根單鍵），P 帶 +1、四個 O 各帶 −1；若改畫 1 根 P=O 雙鍵（中心 P 有 10 電子），P 的形式電荷降為 0、僅三個 O 帶 −1。量子化學與鍵長實驗至今仍在討論兩者的真實權重！'
  }
]

const activeHyper = computed(
  () => hyperExamples.find((h) => h.id === activeHyperId.value) ?? hyperExamples[2]!
)

function handleTabChange(val: string | number) {
  activeTab.value = val as ExceptionTab
  emit('complete')
}

function handleInteract() {
  emit('complete')
}

function resetDefaults() {
  activeTab.value = 'deficient'
  showBf3Adduct.value = false
  activeHyperId.value = 'icl4'
}
</script>

<template>
  <section
    id="sec-octet-exceptions"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="secondary" variant="subtle" size="sm" class="mb-1.5">
          模型邊界 · 八隅體三大例外
        </UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          八隅體規則的三大例外：自由基、缺電子與超價分子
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

    <div class="mt-3 rounded-xl border-l-4 border-rose-400 bg-rose-50/50 dark:bg-rose-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300 mb-1">
        背景故事 · 每個科學規則都有它的適用邊界
      </div>
      八隅體規則能準確解釋數百萬種有機與無機分子，但自然界裡依然存在三類打破「8 電子」框架的重要分子：大氣層中極活潑的奇數電子<strong>自由基</strong>（如 NO、NO₂、ClO）、極度渴望電子對的<strong>缺電子路易斯酸</strong>（如 BF₃），以及中心原子體積夠大、能一次拉住 5–6 顆配體的<strong>超價分子（Hypervalent Molecules）</strong>。
    </div>

    <div class="mt-4">
      <UTabs
        :model-value="activeTab"
        :items="tabs"
        :content="false"
        size="sm"
        @update:model-value="handleTabChange"
      />
    </div>

    <!-- Tab 1: Odd Electron -->
    <div v-if="activeTab === 'odd'" class="mt-4 space-y-4">
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4">
          <div class="flex items-center justify-between">
            <span class="text-base font-bold text-slate-900 dark:text-stone-100">NO（一氧化氮）</span>
            <UBadge color="error" variant="subtle" size="xs">11 e⁻</UBadge>
          </div>
          <div class="my-2.5 rounded-lg bg-white dark:bg-stone-900 py-2 text-center font-mono font-bold text-teal-700 dark:text-teal-300">
            ·:N = O::
          </div>
          <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
            N（5）+ O（6）= 11 個價電子（奇數），無論怎麼排都必有 1 顆未成對電子；N 周圍僅 7 個電子、形式電荷為 0。
          </p>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4">
          <div class="flex items-center justify-between">
            <span class="text-base font-bold text-slate-900 dark:text-stone-100">NO₂（二氧化氮）</span>
            <UBadge color="error" variant="subtle" size="xs">17 e⁻</UBadge>
          </div>
          <div class="my-2.5 rounded-lg bg-white dark:bg-stone-900 py-2 text-center font-mono font-bold text-amber-700 dark:text-amber-300">
            ::O = N(·) — O:::
          </div>
          <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
            光化學煙霧的紅棕色氣體，具 17 個價電子；因帶有未成對電子，低溫時兩分子極易結合形成無色的 N₂O₄。
          </p>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4">
          <div class="flex items-center justify-between">
            <span class="text-base font-bold text-slate-900 dark:text-stone-100">ClO（一氧化氯）</span>
            <UBadge color="error" variant="subtle" size="xs">13 e⁻</UBadge>
          </div>
          <div class="my-2.5 rounded-lg bg-white dark:bg-stone-900 py-2 text-center font-mono font-bold text-rose-700 dark:text-rose-300">
            :::Cl — O::·
          </div>
          <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
            平流層破壞臭氧層的關鍵自由基，總價電子 7 + 6 = 13，反應活性極高。
          </p>
        </div>
      </div>
    </div>

    <!-- Tab 2: Less Than an Octet -->
    <div v-else-if="activeTab === 'deficient'" class="mt-4 space-y-4">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="flex items-center justify-between gap-2">
            <span class="text-sm font-bold text-slate-900 dark:text-stone-100">
              為何 BF₃ 寧可讓硼只有 6 個電子，也不畫 B=F 雙鍵？
            </span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <div class="rounded-lg border border-emerald-400 dark:border-emerald-700 bg-emerald-50/50 dark:bg-emerald-950/30 p-3">
              <div class="font-bold text-emerald-800 dark:text-emerald-300">主導結構（6 電子於 B）</div>
              <div class="font-mono text-sm font-bold my-1.5">B 接 3 根單鍵 F</div>
              <div>形式電荷：B = 0、所有 F = 0</div>
              <div class="text-emerald-700 dark:text-emerald-400 mt-1">所有形式電荷歸零，最合理！</div>
            </div>
            <div class="rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50/40 dark:bg-rose-950/25 p-3">
              <div class="font-bold text-rose-800 dark:text-rose-300">強行雙鍵（不合理）</div>
              <div class="font-mono text-sm font-bold my-1.5">F₂B=F</div>
              <div>形式電荷：B = −1、雙鍵 F = +1</div>
              <div class="text-rose-700 dark:text-rose-400 mt-1">電負度最高的 F（4.0）竟帶正電荷，極不利！</div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-sm font-bold text-slate-900 dark:text-stone-100">
              互動反應：BF₃ 遇上氨氣 NH₃ 瞬間補齊八隅體
            </span>
            <UButton
              size="xs"
              :color="showBf3Adduct ? 'success' : 'primary'"
              variant="solid"
              @click="showBf3Adduct = !showBf3Adduct; handleInteract()"
            >
              {{ showBf3Adduct ? '拆回反應物' : '讓 NH₃ 提供孤對電子！' }}
            </UButton>
          </div>

          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-4 text-center">
            <div v-if="!showBf3Adduct" class="space-y-1">
              <div class="font-mono text-base font-bold text-slate-900 dark:text-stone-100">
                H₃N<span class="text-teal-600 dark:text-teal-400">:</span>  +  BF₃
              </div>
              <div class="text-xs text-slate-500 dark:text-stone-400">
                氨的氮原子擁有一對孤對電子；硼原子僅 6 個價電子、急缺一對電子
              </div>
            </div>
            <div v-else class="space-y-1">
              <div class="font-mono text-base font-bold text-emerald-700 dark:text-emerald-300">
                H₃N — BF₃（穩定加合物）
              </div>
              <div class="text-xs text-emerald-700 dark:text-emerald-400">
                氮將整對孤對電子共用給硼形成 N—B 鍵，硼立刻達成 8 電子八隅體！
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Tab 3: Hypervalent -->
    <div v-else class="mt-4 space-y-4">
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="h in hyperExamples"
          :key="h.id"
          size="xs"
          :color="activeHyperId === h.id ? 'primary' : 'neutral'"
          :variant="activeHyperId === h.id ? 'solid' : 'soft'"
          @click="activeHyperId = h.id; handleInteract()"
        >
          {{ h.formula }}（{{ h.centralElectrons }} e⁻）
        </UButton>
      </div>

      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3">
        <div class="flex flex-wrap items-center gap-2">
          <span class="text-base font-bold text-slate-900 dark:text-stone-100">{{ activeHyper.formula }}</span>
          <UBadge color="primary" variant="soft" size="sm">中心原子：{{ activeHyper.central }}</UBadge>
          <UBadge color="secondary" variant="soft" size="sm">總價電子 {{ activeHyper.totalValence }} e⁻</UBadge>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
            <div class="text-slate-500 dark:text-stone-400">中心原子周圍電子數</div>
            <div class="text-base font-bold text-teal-700 dark:text-teal-300">{{ activeHyper.centralElectrons }} 個（超過 8）</div>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
            <div class="text-slate-500 dark:text-stone-400">中心鍵數</div>
            <div class="text-base font-bold text-slate-900 dark:text-stone-100">{{ activeHyper.bonds }} 鍵</div>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
            <div class="text-slate-500 dark:text-stone-400">中心孤對電子</div>
            <div class="text-base font-bold text-amber-700 dark:text-amber-300">{{ activeHyper.lonePairs }} 對</div>
          </div>
        </div>

        <p class="text-xs sm:text-sm text-slate-700 dark:text-stone-300 leading-relaxed">
          {{ activeHyper.noteZh }}
        </p>
      </div>

      <UAlert
        color="warning"
        variant="subtle"
        icon="i-lucide-maximize-2"
        title="現代化學解釋：為何只有第 3 週期以下元素能形成超價分子？"
        description="主要原因在於「原子尺寸」而非單純有無空的 d 軌域：第 3 週期以下中心原子（如 P、S、I、Xe）體積夠大，能容納 5 或 6 顆小而高電負度的配體（F、Cl、O）而不致過度擁擠；第 2 週期的 N、O、F 體積太小，故 NCl₅、OF₄、F₃⁻ 均不存在。"
      />
    </div>
  </section>
</template>
