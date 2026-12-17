<script setup lang="ts">
import {
  FORMAL_CHARGE_CASES,
  evaluateFormalCharges
} from '~/utils/ch08Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

interface LewisWalkthrough {
  id: string
  formula: string
  nameZh: string
  steps: Array<{
    title: string
    detail: string
    visual: string
  }>
}

const walkthroughs: LewisWalkthrough[] = [
  {
    id: 'pcl3',
    formula: 'PCl₃',
    nameZh: '三氯化磷（標準單鍵）',
    steps: [
      { title: '步驟 1 · 加總價電子（含電荷）', detail: 'P（第 15 族）有 5 個、3 顆 Cl（第 17 族）各 7 個 → 5 + 3×7 = 26 個價電子。', visual: '總價電子 = 26 e⁻' },
      { title: '步驟 2 · 建立骨架並以單鍵相連', detail: '電負度較低的 P 居中央，接上 3 顆 Cl（消耗 3×2 = 6 個電子，剩 20 個）。', visual: 'Cl — P — Cl（下方再接 Cl）' },
      { title: '步驟 3 · 補齊外圍原子的八隅體', detail: '3 顆 Cl 各補 3 對孤對電子（消耗 3×6 = 18 個電子，累計 24 個，剩 2 個）。', visual: ':::Cl — P — Cl:::（下方 :::Cl）' },
      { title: '步驟 4 · 剩餘電子放上中心原子', detail: '將最後 2 個電子（1 對孤對）放上中心 P，此時 P 與 Cl 全數達成 8 電子八隅體！', visual: ':::Cl — P(:) — Cl:::（下方 :::Cl）' },
      { title: '步驟 5 · 檢查是否需要多重鍵', detail: '中心原子 P 已有 3 根單鍵 + 1 對孤對 = 8 個電子，無需形成多重鍵，完成！', visual: '完成：全體滿足八隅體（26 e⁻）' }
    ]
  },
  {
    id: 'hcn',
    formula: 'HCN',
    nameZh: '氰化氫（需要參鍵）',
    steps: [
      { title: '步驟 1 · 加總價電子', detail: 'H（1）+ C（4）+ N（5）= 10 個價電子。', visual: '總價電子 = 10 e⁻' },
      { title: '步驟 2 · 建立骨架並以單鍵相連', detail: 'H 只能接 1 鍵，電負度 C < N，故骨架為 H—C—N（消耗 4 個電子，剩 6 個）。', visual: 'H — C — N' },
      { title: '步驟 3 · 補齊外圍原子電子', detail: 'H 已滿 2 電子；將剩餘 6 個電子放上外圍 N，使 N 達八隅體。', visual: 'H — C — N:::（C 僅 4 e⁻！）' },
      { title: '步驟 4 · 檢查剩餘電子', detail: '10 個電子已全數用完，中心 C 僅有 4 個電子，嚴重不足八隅體。', visual: '需要借用 N 的孤對電子成多重鍵' },
      { title: '步驟 5 · 形成雙鍵→參鍵補齊八隅體', detail: '將 N 的 2 對孤對轉為鍵結對，形成 C≡N 參鍵，H（2）、C（8）、N（8）全數滿足！', visual: 'H — C ≡ N:' }
    ]
  },
  {
    id: 'bro3',
    formula: 'BrO₃⁻',
    nameZh: '溴酸根（多原子陰離子）',
    steps: [
      { title: '步驟 1 · 加總價電子（陰離子需加電子）', detail: 'Br（7）+ 3×O（18）+ 1（代表 1− 電荷）= 26 個價電子。', visual: '總價電子 = 26 e⁻' },
      { title: '步驟 2 · 建立骨架並以單鍵相連', detail: '含氧陰離子以中心非金屬 Br 居中，接上 3 顆 O（用掉 6 個電子）。', visual: 'O — Br — O（下方接 O）' },
      { title: '步驟 3 · 補齊外圍 O 的八隅體', detail: '3 顆 O 各補 6 個非鍵結電子（用掉 18 個，累計 24 個，剩 2 個）。', visual: ':::O — Br — O:::（下方 :::O）' },
      { title: '步驟 4 · 剩餘 2 電子放上中心 Br', detail: '中心 Br 獲得 1 對孤對電子，達成 8 電子八隅體。', visual: '[ :::O — Br(:) — O::: ]⁻' },
      { title: '步驟 5 · 加上中括號與外標電荷', detail: '多原子離子的路易斯結構須以中括號包覆，並於右上角標註總電荷 1−。', visual: '完成：[BrO₃]⁻（26 e⁻）' }
    ]
  }
]

const activeWalkthroughId = ref<string>('hcn')
const currentStepIdx = ref<number>(4)
const activeFcCaseId = ref<string>('ncs')

const walkthrough = computed(
  () => walkthroughs.find((w) => w.id === activeWalkthroughId.value) ?? walkthroughs[1]!
)
const activeFcCase = computed(
  () => FORMAL_CHARGE_CASES.find((c) => c.id === activeFcCaseId.value) ?? FORMAL_CHARGE_CASES[1]!
)

function selectWalkthrough(id: string) {
  activeWalkthroughId.value = id
  currentStepIdx.value = 0
  emit('complete')
}

function handleInteract() {
  emit('complete')
}

function resetDefaults() {
  activeWalkthroughId.value = 'hcn'
  currentStepIdx.value = 4
  activeFcCaseId.value = 'ncs'
}
</script>

<template>
  <section
    id="sec-lewis-formal-charge"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="primary" variant="subtle" size="sm" class="mb-1.5">
          結構繪製 · 形式電荷記帳
        </UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          路易斯結構五步驟與形式電荷判定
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

    <div class="mt-3 rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 當同一個分子能畫出好幾張「都符合八隅體」的藍圖
      </div>
      學會畫路易斯結構後，很快會遇到一個難題：像二氧化碳（CO₂）或硫氰酸根（NCS⁻），可以畫出不只一種每個原子都滿 8 顆電子的畫法！究竟哪一張藍圖最貼近真實世界？化學家發明了一套簡潔的電子記帳法——<strong>形式電荷（Formal Charge）</strong>，幫我們快速篩選出最主要的主導結構（Dominant Structure）。
    </div>

    <!-- Part 1: 5-Step Lewis Structure Stepper -->
    <div class="mt-5">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h3 class="text-sm sm:text-base font-bold text-slate-800 dark:text-stone-200">
          1. 五步驟畫出路易斯結構（點選分子逐步演練）
        </h3>
        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="w in walkthroughs"
            :key="w.id"
            size="xs"
            :color="activeWalkthroughId === w.id ? 'primary' : 'neutral'"
            :variant="activeWalkthroughId === w.id ? 'solid' : 'soft'"
            @click="selectWalkthrough(w.id)"
          >
            {{ w.formula }} · {{ w.nameZh }}
          </UButton>
        </div>
      </div>

      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4">
        <div class="flex flex-wrap gap-1.5 mb-3">
          <UButton
            v-for="(st, idx) in walkthrough.steps"
            :key="idx"
            size="xs"
            :color="currentStepIdx === idx ? 'primary' : 'neutral'"
            :variant="currentStepIdx === idx ? 'solid' : 'outline'"
            @click="currentStepIdx = idx; handleInteract()"
          >
            步驟 {{ idx + 1 }}
          </UButton>
        </div>

        <div class="rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-4 space-y-2.5">
          <div class="text-sm font-bold text-teal-800 dark:text-teal-300">
            {{ walkthrough.steps[currentStepIdx]!.title }}
          </div>
          <p class="text-xs sm:text-sm text-slate-700 dark:text-stone-300 leading-relaxed">
            {{ walkthrough.steps[currentStepIdx]!.detail }}
          </p>
          <div class="rounded-lg bg-stone-100 dark:bg-stone-800 px-4 py-3 text-center font-mono text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
            {{ walkthrough.steps[currentStepIdx]!.visual }}
          </div>
        </div>
      </div>
    </div>

    <!-- Part 2: Formal Charge Comparator -->
    <div class="mt-6 pt-5 border-t border-stone-200 dark:border-stone-800">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
        <h3 class="text-sm sm:text-base font-bold text-slate-800 dark:text-stone-200">
          2. 形式電荷計算器與主導結構篩選
        </h3>
        <UBadge color="secondary" variant="subtle" size="sm">
          FC = 價電子數 − ½(鍵結電子數) − 非鍵結電子數
        </UBadge>
      </div>

      <div class="flex flex-wrap gap-2 mb-3">
        <UButton
          v-for="fcCase in FORMAL_CHARGE_CASES"
          :key="fcCase.id"
          size="xs"
          :color="activeFcCaseId === fcCase.id ? 'primary' : 'neutral'"
          :variant="activeFcCaseId === fcCase.id ? 'solid' : 'soft'"
          @click="activeFcCaseId = fcCase.id; handleInteract()"
        >
          {{ fcCase.formula }}（{{ fcCase.nameZh }}）
        </UButton>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        <div
          v-for="cand in activeFcCase.candidates"
          :key="cand.id"
          class="rounded-xl border p-4 transition-all"
          :class="cand.isDominant
            ? 'border-emerald-400 dark:border-emerald-700 bg-emerald-50/40 dark:bg-emerald-950/25 ring-1 ring-emerald-400/40'
            : 'border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40'"
        >
          <div class="flex items-center justify-between gap-2 mb-2">
            <span class="font-mono text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
              {{ cand.notation }}
            </span>
            <UBadge
              :color="cand.isDominant ? 'success' : 'neutral'"
              variant="soft"
              size="xs"
            >
              {{ cand.isDominant ? '主導結構' : '次要貢獻' }}
            </UBadge>
          </div>
          <div class="text-xs text-slate-600 dark:text-stone-400 mb-3">
            {{ cand.descriptionZh }}
          </div>

          <div class="w-full overflow-x-auto">
            <table class="w-full text-xs text-center border-collapse">
              <thead>
                <tr class="border-b border-stone-200 dark:border-stone-700 text-slate-500 dark:text-stone-400">
                  <th class="py-1 px-1.5 text-left">原子</th>
                  <th class="py-1 px-1.5">V</th>
                  <th class="py-1 px-1.5">½B+N</th>
                  <th class="py-1 px-1.5">FC</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-stone-200/70 dark:divide-stone-700/70">
                <tr v-for="(atom, aIdx) in cand.atoms" :key="aIdx">
                  <td class="py-1.5 px-1.5 text-left font-bold text-slate-800 dark:text-stone-200">
                    {{ atom.symbol }} <span class="text-[10px] font-normal text-slate-400">(EN {{ atom.en }})</span>
                  </td>
                  <td class="py-1.5 px-1.5 font-mono">{{ atom.valenceElectrons }}</td>
                  <td class="py-1.5 px-1.5 font-mono">{{ atom.bondingElectrons / 2 + atom.nonbondingElectrons }}</td>
                  <td
                    class="py-1.5 px-1.5 font-mono font-bold"
                    :class="evaluateFormalCharges(cand.atoms).charges[aIdx] === 0
                      ? 'text-emerald-700 dark:text-emerald-300'
                      : Math.abs(evaluateFormalCharges(cand.atoms).charges[aIdx]!) >= 2
                        ? 'text-rose-600 dark:text-rose-400'
                        : 'text-amber-700 dark:text-amber-300'"
                  >
                    {{ evaluateFormalCharges(cand.atoms).charges[aIdx]! > 0 ? `+${evaluateFormalCharges(cand.atoms).charges[aIdx]}` : evaluateFormalCharges(cand.atoms).charges[aIdx] }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="mt-2.5 text-[11px] text-slate-600 dark:text-stone-400 flex justify-between">
            <span>形式電荷總和：{{ evaluateFormalCharges(cand.atoms).totalCharge }}</span>
            <span>|FC| 總和：{{ evaluateFormalCharges(cand.atoms).sumAbsCharge }}</span>
          </div>
        </div>
      </div>

      <UAlert
        class="mt-3"
        color="success"
        variant="subtle"
        icon="i-lucide-award"
        title="主導結構判別準則：(1) 形式電荷愈接近 0 愈佳；(2) 負形式電荷應落在電負度較高的原子上"
        :description="activeFcCase.reasonZh"
      />

      <!-- Oxidation Number vs Formal Charge vs Actual Partial Charge -->
      <div class="mt-4 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4">
        <div class="text-xs sm:text-sm font-bold text-slate-800 dark:text-stone-200 mb-2">
          觀念辨析：以 HCl 比較「氧化數」、「形式電荷」與「實際部分電荷」
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3">
            <div class="font-bold text-rose-700 dark:text-rose-300">氧化數（高估電負度）</div>
            <div class="font-mono text-sm font-bold mt-1">H = +1，Cl = −1</div>
            <p class="text-slate-600 dark:text-stone-400 mt-1">把共用電子全部歸給電負度較高的 Cl（視同 100% 離子鍵）。</p>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3">
            <div class="font-bold text-amber-700 dark:text-amber-300">形式電荷（忽略電負度）</div>
            <div class="font-mono text-sm font-bold mt-1">H = 0，Cl = 0</div>
            <p class="text-slate-600 dark:text-stone-400 mt-1">假設共用電子完全平分（視同 100% 非極性共價鍵），僅作結構記帳。</p>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-teal-200 dark:border-teal-800 p-3">
            <div class="font-bold text-teal-700 dark:text-teal-300">實際部分電荷（真實分布）</div>
            <div class="font-mono text-sm font-bold mt-1">H = 0.178+，Cl = 0.178−</div>
            <p class="text-slate-600 dark:text-stone-400 mt-1">由實測偶極矩 1.08 D 推得，真實介於前兩者極端之間。</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
