<script setup lang="ts">
import { computePhosphoricCondensation } from '~/utils/ch22Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const nCondense = ref(2)
const selectedAcid = ref<'H3PO4' | 'H3PO3' | 'H3PO2'>('H3PO4')

const condensed = computed(() => computePhosphoricCondensation(nCondense.value))

const acidInfo = {
  H3PO4: {
    name: '正磷酸（Phosphoric acid）',
    oxState: '+5',
    protons: '3 質子弱酸',
    ohCount: 3,
    phCount: 0,
    note: '三個氫皆鍵結在氧原子上（O–H），皆可解離出 H⁺。'
  },
  H3PO3: {
    name: '亞磷酸（Phosphorous acid）',
    oxState: '+3',
    protons: '2 質子弱酸',
    ohCount: 2,
    phCount: 1,
    note: '分子有三個 H，但其中一個直接鍵結在磷上（P–H 非極性鍵），不具酸性！'
  },
  H3PO2: {
    name: '次磷酸（Hypophosphorous acid）',
    oxState: '+1',
    protons: '1 質子弱酸',
    ohCount: 1,
    phCount: 2,
    note: '兩個 H 直接接在磷上，僅唯一一個 O–H 的氫能游離。'
  }
}

const currentAcid = computed(() => acidInfo[selectedAcid.value])

function pickAcid(k: 'H3PO4' | 'H3PO3' | 'H3PO2') {
  selectedAcid.value = k
  emit('complete')
}

function resetLab() {
  nCondense.value = 2
  selectedAcid.value = 'H3PO4'
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 sm:p-6 shadow-sm space-y-5 dark:border-stone-800 dark:bg-stone-900">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="warning" variant="subtle" size="xs">22-8 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">Phosphorus &amp; Oxyacids</span>
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          白磷 60° 環張力、含氧酸質子數與脫水縮合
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

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 為什麼白磷會自燃，紅磷卻乖乖待在火柴盒上？
      </div>
      兩種固體裡面 100% 都是磷原子！但白磷（P₄）的四個磷被迫擠在 <strong>60°</strong> 的銳角四面體裡，像拉滿的弓一樣充滿鍵角張力，一遇空氣就劇烈燃燒；加熱轉成鏈狀聚合的紅磷後，張力釋放、安全性大幅提高。另外，你體內的能量貨幣 <strong>ATP</strong> 也是靠磷–氧–磷鍵結運作的！
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <!-- Condensation Simulator -->
      <div class="lg:col-span-6 rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-4 min-w-0">
        <div>
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">磷酸脫水縮合模擬器（P–O–P 橋鍵生成）</h3>
          <p class="text-xs text-slate-500 dark:text-stone-400 mt-0.5">拖曳調整參與縮合的 H₃PO₄ 分子數：</p>
        </div>

        <div class="space-y-2">
          <div class="flex justify-between text-xs font-semibold text-slate-700 dark:text-stone-200">
            <span>縮合單體數 n</span>
            <span class="text-amber-700 dark:text-amber-300">{{ nCondense }} 個 H₃PO₄</span>
          </div>
          <USlider v-model="nCondense" :min="1" :max="4" :step="1" color="warning" @update:model-value="emit('complete')" />
        </div>

        <div class="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/40 dark:bg-amber-950/30 p-3.5 space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-sm font-bold text-slate-900 dark:text-stone-100">{{ condensed.nameZh }}</span>
            <UBadge color="warning" variant="subtle" size="xs">脫去 {{ condensed.waterMoles }} H₂O</UBadge>
          </div>
          <div class="font-mono text-xs sm:text-sm font-bold text-amber-800 dark:text-amber-200 break-words">
            {{ condensed.equation }}
          </div>
        </div>

        <svg viewBox="0 0 380 100" class="w-full h-auto max-w-full select-none" role="img" aria-label="磷酸縮合鏈示意圖">
          <g v-for="i in nCondense" :key="i">
            <line
              v-if="i < nCondense"
              :x1="48 + (i - 1) * 90 + 18"
              y1="50"
              :x2="48 + i * 90 - 18"
              y2="50"
              stroke="var(--chem-svg-axis)"
              stroke-width="3"
            />
            <circle v-if="i < nCondense" :cx="48 + (i - 1) * 90 + 45" cy="50" r="12" fill="#e11d48" />
            <text v-if="i < nCondense" :x="48 + (i - 1) * 90 + 45" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">O</text>

            <circle :cx="48 + (i - 1) * 90" cy="50" r="18" fill="#d97706" />
            <text :x="48 + (i - 1) * 90" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">P</text>
          </g>
          <text x="190" y="92" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
            共 {{ Math.max(0, nCondense - 1) }} 條 P–O–P 橋鍵（ATP 也是透過切斷這類鍵釋放能量！）
          </text>
        </svg>
      </div>

      <!-- Acidic Protons Inspector -->
      <div class="lg:col-span-6 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="text-sm font-bold text-slate-900 dark:text-stone-100">為什麼 H₃PO₃ 只有 2 個酸性氫？</div>
          <div class="flex flex-wrap gap-2">
            <UButton size="xs" :color="selectedAcid === 'H3PO4' ? 'primary' : 'neutral'" :variant="selectedAcid === 'H3PO4' ? 'solid' : 'soft'" @click="pickAcid('H3PO4')">H₃PO₄</UButton>
            <UButton size="xs" :color="selectedAcid === 'H3PO3' ? 'primary' : 'neutral'" :variant="selectedAcid === 'H3PO3' ? 'solid' : 'soft'" @click="pickAcid('H3PO3')">H₃PO₃</UButton>
            <UButton size="xs" :color="selectedAcid === 'H3PO2' ? 'primary' : 'neutral'" :variant="selectedAcid === 'H3PO2' ? 'solid' : 'soft'" @click="pickAcid('H3PO2')">H₃PO₂</UButton>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3.5 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="font-bold text-sm text-slate-900 dark:text-stone-100">{{ currentAcid.name }}</span>
              <UBadge color="primary" variant="subtle" size="xs">{{ currentAcid.protons }}</UBadge>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center text-xs">
              <div class="rounded bg-stone-50 dark:bg-stone-800 p-2">
                <div class="text-slate-500 dark:text-stone-400">P 氧化態</div>
                <div class="font-bold text-slate-900 dark:text-stone-100">{{ currentAcid.oxState }}</div>
              </div>
              <div class="rounded bg-emerald-50 dark:bg-emerald-950/50 p-2">
                <div class="text-emerald-700 dark:text-emerald-300">酸性 O–H</div>
                <div class="font-bold text-emerald-800 dark:text-emerald-200">{{ currentAcid.ohCount }}</div>
              </div>
              <div class="rounded bg-rose-50 dark:bg-rose-950/50 p-2">
                <div class="text-rose-700 dark:text-rose-300">非酸性 P–H</div>
                <div class="font-bold text-rose-800 dark:text-rose-200">{{ currentAcid.phCount }}</div>
              </div>
            </div>
            <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">{{ currentAcid.note }}</p>
          </div>
        </div>

        <UAlert
          color="warning"
          variant="subtle"
          icon="i-lucide-droplets"
          title="生物能 ATP 與飲用水除砷"
          description="細胞內 ATP 水解成 ADP 的 ΔG 約 −57 kJ/mol（每人每天代謝約等同體重質量的 ATP）。同族的砷在水中若以 As(III) 存在較難移除，需先預氧化為 As(V) 再以 Fe³⁺ 沉澱成 FeAsO₄ 過濾。"
        />
      </div>
    </div>
  </section>
</template>
