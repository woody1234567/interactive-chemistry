<script setup lang="ts">
import { computeChromatographyPositions } from '~/utils/ch01Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('filtration')
const distillationTemp = ref(80)
const solventProgress = ref(0.75)
const affinityBlue = ref(0.75)
const affinityRed = ref(0.25)

const separationTabs = [
  { label: '過濾 Filtration', value: 'filtration' },
  { label: '蒸餾 Distillation', value: 'distillation' },
  { label: '層析 Chromatography', value: 'chromatography' }
]

const chromo = computed(() =>
  computeChromatographyPositions(solventProgress.value, affinityBlue.value, affinityRed.value)
)

const changeQuizItems = [
  {
    id: 'boil',
    prompt: '水在鍋中沸騰冒出氣泡',
    answer: 'physical',
    explain: '沸騰只是水由液態轉為氣態，分子本身仍是 H₂O，屬於物理變化。'
  },
  {
    id: 'burn',
    prompt: '蠟燭燃燒產生二氧化碳與水蒸氣',
    answer: 'chemical',
    explain: '蠟與氧氣反應生成全新物質（CO₂ 與 H₂O），屬於化學變化；相對地，蠟燭熔化與凝固則是物理變化。'
  },
  {
    id: 'copper',
    prompt: '銅幣投入濃硝酸產生紅棕色 NO₂ 氣體與藍綠色溶液',
    answer: 'chemical',
    explain: '銅與硝酸發生劇烈化學反應，生成新的化合物與氣體。'
  },
  {
    id: 'density',
    prompt: '測量兩塊大小不同的純鋁塊，密度皆為 2.70 g/cm³',
    answer: 'intensive',
    explain: '密度不隨樣品多寡改變，屬於可用來鑑別物質的「內含性質（Intensive Property）」。'
  }
]
const selectedChangeId = ref(changeQuizItems[0]!.id)
const userChoice = ref<string | null>(null)

const activeChangeItem = computed(
  () => changeQuizItems.find((i) => i.id === selectedChangeId.value) ?? changeQuizItems[0]!
)

function pickChangeItem(id: string) {
  selectedChangeId.value = id
  userChoice.value = null
  emit('complete')
}

function submitChoice(ans: string) {
  userChoice.value = ans
  emit('complete')
}

function resetAll() {
  activeTab.value = 'filtration'
  distillationTemp.value = 80
  solventProgress.value = 0.75
  affinityBlue.value = 0.75
  affinityRed.value = 0.25
  selectedChangeId.value = changeQuizItems[0]!.id
  userChoice.value = null
}
</script>

<template>
  <section
    id="sec-properties"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div class="space-y-1">
        <UBadge variant="subtle" color="primary" size="sm">
          性質與分離 · 物理變化、化學反應與純化
        </UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          物質的性質、變化與分離技術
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

    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
        背景故事 · 如何把海水變成飲用水？
      </div>
      荒島求生時，眼前只有混濁的泥水或鹹澀的海水。我們不需要發生化學反應，只要善用「顆粒大小不同」、「沸點高低不同」或「對固體表面附著力不同」等物理性質差異，就能設計出過濾、蒸餾與層析等分離技術，把混合物中的純物質精準取出來。
    </div>

    <!-- Separation Lab -->
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-4">
      <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
        混合物分離實驗室
      </h3>

      <UTabs
        v-model="activeTab"
        :items="separationTabs"
        @update:model-value="emit('complete')"
      />

      <!-- Filtration -->
      <div v-if="activeTab === 'filtration'" class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div class="lg:col-span-5 min-w-0">
          <svg viewBox="0 0 240 190" class="w-full h-auto max-w-[240px] mx-auto md:max-w-none select-none" role="img" aria-label="過濾裝置示意圖">
            <rect x="4" y="4" width="232" height="182" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" />
            <!-- Funnel -->
            <polygon points="75,30 165,30 130,90 110,90" fill="var(--chem-svg-area-amber)" stroke="var(--chem-svg-axis)" stroke-width="2" />
            <rect x="115" y="90" width="10" height="32" fill="var(--chem-svg-surface-alt)" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <!-- Solid residue on filter paper -->
            <path d="M92,62 Q120,72 148,62 L130,88 L110,88 Z" fill="#f59e0b" opacity="0.85" />
            <!-- Beaker below -->
            <rect x="85" y="132" width="70" height="44" rx="4" fill="var(--chem-svg-surface-alt)" stroke="var(--chem-svg-axis)" stroke-width="2" />
            <rect x="87" y="148" width="66" height="26" fill="var(--chem-svg-area-teal)" opacity="0.7" />
            <circle cx="120" cy="134" r="3" fill="#0d9488" />
            <text x="120" y="22" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)">固液混合物</text>
            <text x="190" y="72" text-anchor="middle" font-size="11" fill="var(--chem-svg-amber-text)">固體截留</text>
            <text x="190" y="162" text-anchor="middle" font-size="11" fill="var(--chem-svg-teal-text)">濾液通過</text>
          </svg>
        </div>
        <div class="lg:col-span-7 min-w-0 space-y-2 text-xs sm:text-sm text-slate-600 dark:text-stone-400 leading-relaxed">
          <div class="font-bold text-slate-900 dark:text-stone-100">過濾（Filtration）：顆粒大小的篩選</div>
          <p>將不溶性固體與液體的混合物倒入鋪有濾紙的漏斗中。液體分子可穿透濾紙孔隙成為濾液，而較大的固體顆粒則被截留在濾紙上。</p>
          <p class="text-xs text-teal-700 dark:text-teal-300">生活應用：手沖咖啡濾紙將咖啡渣與咖啡液分離、沙漏淨水。</p>
        </div>
      </div>

      <!-- Distillation -->
      <div v-else-if="activeTab === 'distillation'" class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div class="lg:col-span-6 min-w-0">
          <svg viewBox="0 0 280 180" class="w-full h-auto max-w-full select-none" role="img" aria-label="蒸餾裝置示意圖">
            <rect x="4" y="4" width="272" height="172" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" />
            <!-- Boiling flask -->
            <circle cx="70" cy="116" r="34" fill="var(--chem-svg-surface-alt)" stroke="var(--chem-svg-axis)" stroke-width="2" />
            <path d="M40,122 A34,34 0 0,0 100,122 Z" fill="var(--chem-svg-area-teal)" />
            <rect x="62" y="54" width="16" height="32" fill="var(--chem-svg-surface-alt)" stroke="var(--chem-svg-axis)" stroke-width="2" />
            <!-- Condenser tube -->
            <line x1="78" y1="62" x2="205" y2="108" stroke="var(--chem-svg-axis)" stroke-width="10" stroke-linecap="round" opacity="0.25" />
            <line x1="78" y1="62" x2="205" y2="108" stroke="var(--chem-svg-axis)" stroke-width="2" />
            <!-- Receiving flask -->
            <circle cx="220" cy="132" r="24" fill="var(--chem-svg-surface-alt)" stroke="var(--chem-svg-axis)" stroke-width="2" />
            <path
              v-if="distillationTemp >= 100"
              d="M198,136 A24,24 0 0,0 242,136 Z"
              fill="var(--chem-svg-area-teal)"
            />
            <!-- Vapor dots if >= 100 -->
            <g v-if="distillationTemp >= 100">
              <circle cx="70" cy="70" r="3" fill="#0d9488" />
              <circle cx="120" cy="78" r="3" fill="#0d9488" />
              <circle cx="165" cy="94" r="3" fill="#0d9488" />
            </g>
            <text x="70" y="164" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)">
              食鹽水 {{ distillationTemp }}°C
            </text>
            <text x="145" y="64" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">冷凝管</text>
            <text x="220" y="168" text-anchor="middle" font-size="11" fill="var(--chem-svg-teal-text)">
              {{ distillationTemp >= 100 ? '收集純水' : '尚未沸騰' }}
            </text>
          </svg>
        </div>
        <div class="lg:col-span-6 min-w-0 space-y-3">
          <div class="font-bold text-sm text-slate-900 dark:text-stone-100">蒸餾（Distillation）：沸點差異的分離</div>
          <div class="space-y-1.5">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span class="text-slate-700 dark:text-stone-300">加熱溫度</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-300">{{ distillationTemp }} °C</span>
            </div>
            <USlider v-model="distillationTemp" :min="25" :max="120" :step="5" color="secondary" @update:model-value="emit('complete')" />
          </div>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-stone-400 leading-relaxed">
            {{
              distillationTemp >= 100
                ? '溫度已達水沸點（100 °C）！水蒸氣進入冷凝管冷卻凝結為純水，食鹽則留在原燒瓶中。'
                : '目前低於水的沸點（100 °C），水尚未劇烈汽化，試著將溫度調升至 100 °C 以上。'
            }}
          </p>
        </div>
      </div>

      <!-- Chromatography -->
      <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div class="lg:col-span-5 min-w-0">
          <svg viewBox="0 0 220 200" class="w-full h-auto max-w-[220px] mx-auto md:max-w-none select-none" role="img" aria-label="層析分離示意圖">
            <rect x="4" y="4" width="212" height="192" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" />
            <!-- Paper strip -->
            <rect x="65" y="18" width="90" height="164" fill="var(--chem-svg-surface-alt)" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <!-- Solvent front -->
            <line
              x1="65"
              :y1="chromo.solventFrontY"
              x2="155"
              :y2="chromo.solventFrontY"
              stroke="#0284c7"
              stroke-width="2"
              stroke-dasharray="4 3"
            />
            <!-- Origin line -->
            <line x1="65" y1="176" x2="155" y2="176" stroke="var(--chem-svg-muted)" stroke-width="1" stroke-dasharray="2 2" />
            <!-- Red dye -->
            <ellipse cx="95" :cy="chromo.redY" rx="14" ry="7" fill="#e11d48" opacity="0.85" />
            <!-- Blue dye -->
            <ellipse cx="125" :cy="chromo.blueY" rx="14" ry="7" fill="#2563eb" opacity="0.85" />
            <text x="110" y="193" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
              色點間距: {{ chromo.separationGap }} px
            </text>
          </svg>
        </div>
        <div class="lg:col-span-7 min-w-0 space-y-3">
          <div class="font-bold text-sm text-slate-900 dark:text-stone-100">層析（Chromatography）：附著力差異的賽跑</div>
          <div class="space-y-2">
            <div>
              <div class="flex justify-between text-xs mb-1">
                <span>溶劑展開進度</span>
                <span class="font-mono font-semibold">{{ Math.round(solventProgress * 100) }}%</span>
              </div>
              <USlider v-model="solventProgress" :min="0.1" :max="1" :step="0.05" color="primary" @update:model-value="emit('complete')" />
            </div>
            <div>
              <div class="flex justify-between text-xs mb-1">
                <span class="text-blue-700 dark:text-blue-300">藍色素對固定相附著力</span>
                <span class="font-mono">{{ affinityBlue.toFixed(2) }}</span>
              </div>
              <USlider v-model="affinityBlue" :min="0.1" :max="0.9" :step="0.05" color="primary" @update:model-value="emit('complete')" />
            </div>
            <div>
              <div class="flex justify-between text-xs mb-1">
                <span class="text-rose-700 dark:text-rose-300">紅色素對固定相附著力</span>
                <span class="font-mono">{{ affinityRed.toFixed(2) }}</span>
              </div>
              <USlider v-model="affinityRed" :min="0.1" :max="0.9" :step="0.05" color="error" @update:model-value="emit('complete')" />
            </div>
          </div>
          <p class="text-xs text-slate-600 dark:text-stone-400">
            對固定相附著力越弱的分子，越容易被流動相溶劑帶往上方，藉此將混合色素拆解分離。
          </p>
        </div>
      </div>
    </div>

    <!-- Physical vs Chemical & Intensive vs Extensive Quick Sorter -->
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-3">
      <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
        物理／化學變化與內含／外延性質辨識
      </h3>
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="item in changeQuizItems"
          :key="item.id"
          size="xs"
          :color="selectedChangeId === item.id ? 'primary' : 'neutral'"
          :variant="selectedChangeId === item.id ? 'solid' : 'outline'"
          @click="pickChangeItem(item.id)"
        >
          {{ item.prompt }}
        </UButton>
      </div>
      <div class="flex flex-wrap gap-2 pt-1">
        <UButton
          v-for="opt in [
            { id: 'physical', label: '物理變化（組成不變）' },
            { id: 'chemical', label: '化學變化（產生新物質）' },
            { id: 'intensive', label: '內含性質（與樣品量無關）' },
            { id: 'extensive', label: '外延性質（隨樣品量改變）' }
          ]"
          :key="opt.id"
          size="xs"
          :color="userChoice === opt.id ? (opt.id === activeChangeItem.answer ? 'success' : 'error') : 'neutral'"
          :variant="userChoice === opt.id ? 'solid' : 'soft'"
          @click="submitChoice(opt.id)"
        >
          {{ opt.label }}
        </UButton>
      </div>
      <p v-if="userChoice" class="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-stone-300">
        <span class="font-bold" :class="userChoice === activeChangeItem.answer ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'">
          {{ userChoice === activeChangeItem.answer ? '正確！' : '不太對喔：' }}
        </span>
        {{ activeChangeItem.explain }}
      </p>
    </div>
  </section>
</template>
