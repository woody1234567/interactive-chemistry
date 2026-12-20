<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  predictPrecipitation,
  calcSelectivePrecipitationAgPb,
  QUAL_CATIONS,
  runQualitativeAnalysis,
  formatCh17Sci as formatSci
} from '~/utils/ch17Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('q-vs-ksp')
const tabs = [
  { label: 'Q vs Ksp 沉澱預測', value: 'q-vs-ksp' },
  { label: '選擇性沉澱視窗', value: 'selective' },
  { label: '五大群陽離子定性分析', value: 'qualitative' }
]

// Tab 1: Q vs Ksp (default: 0.10 L 8.0e-3 M Pb(NO3)2 + 0.40 L 5.0e-3 M Na2SO4 -> PbSO4 Ksp = 6.3e-7)
const pbConcMM = ref(8.0) // mM
const so4ConcMM = ref(5.0) // mM
const pbVolL = ref(0.10)
const so4VolL = ref(0.40)

const predRes = computed(() =>
  predictPrecipitation({
    vol1L: pbVolL.value,
    conc1M: pbConcMM.value * 1e-3,
    vol2L: so4VolL.value,
    conc2M: so4ConcMM.value * 1e-3,
    a: 1,
    b: 1,
    ksp: 6.3e-7
  })
)

// Tab 2: Selective precipitation Ag+ / Pb2+ with Cl-
const agInitM = ref(0.010)
const pbInitM = ref(0.020)
const logClAdded = ref(-5.0) // log10([Cl-]) from -10 to -0.5

const selWin = computed(() => calcSelectivePrecipitationAgPb(agInitM.value, pbInitM.value))
const currentClM = computed(() => Math.pow(10, logClAdded.value))
const agClPrecips = computed(() => currentClM.value > selWin.value.clThresholdAgCl)
const pbCl2Precips = computed(() => currentClM.value > selWin.value.clThresholdPbCl2)

const logClToX = (logVal: number) => 36 + ((Math.min(0, Math.max(-10, logVal)) + 10) / 10) * 348

// Tab 3: Qualitative Analysis Simulator
const selectedCations = ref<string[]>(['Ag+', 'Cu2+', 'Zn2+', 'Ca2+', 'K+'])
const qualSteps = computed(() => runQualitativeAnalysis(selectedCations.value))

function toggleCation(id: string) {
  if (selectedCations.value.includes(id)) {
    selectedCations.value = selectedCations.value.filter((c) => c !== id)
  } else {
    selectedCations.value = [...selectedCations.value, id]
  }
  emit('complete')
}

function resetDefaults() {
  pbConcMM.value = 8.0
  so4ConcMM.value = 5.0
  pbVolL.value = 0.10
  so4VolL.value = 0.40
  agInitM.value = 0.010
  pbInitM.value = 0.020
  logClAdded.value = -5.0
  selectedCations.value = ['Ag+', 'Cu2+', 'Zn2+', 'Ca2+', 'K+']
}
</script>

<template>
  <section
    id="sec-precipitation-analysis"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 沉澱預測、選擇性沉澱與定性分析
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          會不會沉澱？誰先沉澱？以及五群陽離子定性分析工作站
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
        背景故事 · 淨水廠的沉澱魔法與重金屬「逐一篩網」
      </div>
      淨水廠會先加入鋁鹽或鐵鹽，讓水中的雜質隨氫氧化物沉澱凝聚；而分析化學家更進一步：當一杯廢水同時混有 Ag⁺、Pb²⁺、Cu²⁺ 與 Zn²⁺ 等多種金屬離子時，只要善用各鹽類 <strong>K<sub>sp</sub> 的巨大差異</strong>，比較<strong>離子積 Q 與 K<sub>sp</sub></strong>，就能設計出像「化學篩網」般的<strong>選擇性沉澱（Selective Precipitation）</strong>流程，一次只抓出特定一群金屬離子！
    </div>

    <div class="mt-4">
      <UTabs
        :items="tabs"
        :model-value="activeTab"
        color="primary"
        @update:model-value="(v) => { activeTab = String(v); emit('complete') }"
      />
    </div>

    <!-- Tab 1: Q vs Ksp -->
    <div v-if="activeTab === 'q-vs-ksp'" class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="text-xs font-mono font-semibold text-slate-800 dark:text-stone-100">
            Pb²⁺(aq) + SO₄²⁻(aq) ⇌ PbSO₄(s)　(Ksp = 6.3 × 10⁻⁷)
          </div>

          <div class="space-y-1">
            <div class="flex justify-between text-xs">
              <span>0.10 L Pb(NO₃)₂ 濃度</span>
              <span class="font-mono font-semibold text-teal-700 dark:text-teal-300">{{ pbConcMM.toFixed(1) }} mM</span>
            </div>
            <input v-model.number="pbConcMM" type="range" min="0.2" max="15.0" step="0.2" class="chem-slider" @input="emit('complete')">
          </div>

          <div class="space-y-1">
            <div class="flex justify-between text-xs">
              <span>0.40 L Na₂SO₄ 濃度</span>
              <span class="font-mono font-semibold text-amber-700 dark:text-amber-300">{{ so4ConcMM.toFixed(1) }} mM</span>
            </div>
            <input v-model.number="so4ConcMM" type="range" min="0.2" max="15.0" step="0.2" class="chem-slider-amber" @input="emit('complete')">
          </div>
        </div>

        <UAlert
          :color="predRes.status === 'precipitates' ? 'error' : predRes.status === 'saturated' ? 'warning' : 'success'"
          variant="subtle"
          :icon="predRes.status === 'precipitates' ? 'i-lucide-layers' : 'i-lucide-droplets'"
          :title="predRes.statusZh"
          :description="`混合後總體積 = ${predRes.totalVolL.toFixed(2)} L，稀釋後 [Pb²⁺] = ${formatSci(predRes.cationConc, 2)} M、[SO₄²⁻] = ${formatSci(predRes.anionConc, 2)} M，故 Q = ${formatSci(predRes.qValue, 2)}（對照 Ksp = 6.3 × 10⁻⁷）。`"
        />
      </div>

      <div class="lg:col-span-7 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 space-y-3">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200">混合稀釋與 Q vs K<sub>sp</sub> 判定步驟</div>
          <ol class="list-decimal pl-5 space-y-2 text-xs text-slate-700 dark:text-stone-300 leading-relaxed">
            <li>
              <strong>先算混合稀釋濃度（切勿忘記體積相加！）：</strong><br>
              <span class="font-mono">V<sub>total</sub> = {{ pbVolL.toFixed(2) }} + {{ so4VolL.toFixed(2) }} = {{ predRes.totalVolL.toFixed(2) }} L</span>
            </li>
            <li>
              <strong>計算反應商（離子積）Q：</strong><br>
              <span class="font-mono">Q = [Pb²⁺][SO₄²⁻] = ({{ formatSci(predRes.cationConc, 2) }})({{ formatSci(predRes.anionConc, 2) }}) = {{ formatSci(predRes.qValue, 2) }}</span>
            </li>
            <li>
              <strong>比對 K<sub>sp</sub> 判斷方向：</strong><br>
              Q &lt; K<sub>sp</sub>（未飽和，不沉澱）；Q = K<sub>sp</sub>（剛好飽和）；Q &gt; K<sub>sp</sub>（反應向左，產生白色 PbSO₄ 沉澱）。
            </li>
          </ol>
        </div>
      </div>
    </div>

    <!-- Tab 2: Selective Precipitation -->
    <div v-else-if="activeTab === 'selective'" class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="text-xs text-slate-700 dark:text-stone-300">
            混合溶液含 <strong>0.010 M Ag⁺</strong> 與 <strong>0.020 M Pb²⁺</strong>，緩慢滴加 Cl⁻ 分離兩者：
          </div>
          <div class="space-y-1.5">
            <div class="flex justify-between text-xs">
              <span class="font-medium text-slate-700 dark:text-stone-300">目前溶液 [Cl⁻]（對數滑桿）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ formatSci(currentClM, 2) }} M</span>
            </div>
            <input
              v-model.number="logClAdded"
              type="range"
              min="-9.5"
              max="-0.5"
              step="0.1"
              class="chem-slider"
              @input="emit('complete')"
            >
          </div>
          <div class="grid grid-cols-2 gap-2 text-xs">
            <div class="rounded-lg p-2.5 border" :class="agClPrecips ? 'border-teal-300 bg-teal-50/60 dark:border-teal-800 dark:bg-teal-950/40' : 'border-stone-200 bg-white dark:border-stone-700 dark:bg-stone-900'">
              <div class="font-bold">AgCl 狀態</div>
              <div class="mt-0.5">{{ agClPrecips ? '已開始沉澱' : '尚未沉澱' }}</div>
              <div class="font-mono text-slate-500 dark:text-stone-400">門檻 {{ formatSci(selWin.clThresholdAgCl, 1) }} M</div>
            </div>
            <div class="rounded-lg p-2.5 border" :class="pbCl2Precips ? 'border-rose-300 bg-rose-50/60 dark:border-rose-800 dark:bg-rose-950/40' : 'border-stone-200 bg-white dark:border-stone-700 dark:bg-stone-900'">
              <div class="font-bold">PbCl₂ 狀態</div>
              <div class="mt-0.5">{{ pbCl2Precips ? '已共同沉澱！' : '仍留於溶液中' }}</div>
              <div class="font-mono text-slate-500 dark:text-stone-400">門檻 {{ formatSci(selWin.clThresholdPbCl2, 1) }} M</div>
            </div>
          </div>
        </div>
      </div>

      <div class="lg:col-span-7 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-300 mb-2">
            [Cl⁻] 選擇性分離視窗（log₁₀[Cl⁻] 數線）
          </div>
          <svg
            viewBox="0 0 420 140"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="AgCl與PbCl2選擇性沉澱氯離子濃度視窗圖"
          >
            <!-- Separation window band -->
            <rect
              :x="logClToX(Math.log10(selWin.clThresholdAgCl))"
              y="38"
              :width="logClToX(Math.log10(selWin.clThresholdPbCl2)) - logClToX(Math.log10(selWin.clThresholdAgCl))"
              height="36"
              rx="6"
              fill="var(--chem-svg-area-emerald)"
              stroke="#10b981"
              stroke-width="1.5"
            />
            <text
              :x="(logClToX(Math.log10(selWin.clThresholdAgCl)) + logClToX(Math.log10(selWin.clThresholdPbCl2))) / 2"
              y="60"
              text-anchor="middle"
              font-size="11"
              font-weight="700"
              fill="var(--chem-svg-emerald-text)"
            >
              安全分離視窗（僅 AgCl 沉澱）
            </text>

            <line x1="36" y1="90" x2="384" y2="90" stroke="var(--chem-svg-axis)" stroke-width="2" />
            <g v-for="exp in [-10, -8, -6, -4, -2, 0]" :key="exp">
              <line :x1="logClToX(exp)" y1="84" :x2="logClToX(exp)" y2="96" stroke="var(--chem-svg-axis)" />
              <text :x="logClToX(exp)" y="114" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">10^{{ exp }}</text>
            </g>
            <text x="210" y="132" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">[Cl⁻] (M)</text>

            <!-- Current marker -->
            <circle :cx="logClToX(logClAdded)" cy="90" r="6.5" fill="#0f766e" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
          </svg>
          <p class="mt-2 text-xs text-slate-600 dark:text-stone-400">
            當 PbCl₂ 剛要開始沉澱時（[Cl⁻] = {{ formatSci(selWin.clThresholdPbCl2, 2) }} M），溶液中已有 <strong>{{ selWin.percentAgRemoved.toFixed(3) }}%</strong> 的 Ag⁺ 成功沉澱移除，分離效果極佳！
          </p>
        </div>
      </div>
    </div>

    <!-- Tab 3: 5-Group Qualitative Analysis -->
    <div v-else class="mt-5 space-y-4">
      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/40 p-4 space-y-2">
        <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
          點選要放入待測混合液的金屬陽離子（觀察它們在五步驟流程中各自在哪一群被「抓出」）：
        </div>
        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="cat in QUAL_CATIONS"
            :key="cat.id"
            size="xs"
            :color="selectedCations.includes(cat.id) ? 'primary' : 'neutral'"
            :variant="selectedCations.includes(cat.id) ? 'solid' : 'outline'"
            @click="toggleCation(cat.id)"
          >
            {{ cat.formula }} ({{ cat.nameZh }})
          </UButton>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div
          v-for="step in qualSteps"
          :key="step.group"
          class="rounded-xl border p-3.5 space-y-2 transition-colors"
          :class="
            step.precipitated.length > 0
              ? 'border-teal-300 dark:border-teal-800 bg-teal-50/50 dark:bg-teal-950/30'
              : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 opacity-75'
          "
        >
          <div class="text-xs font-bold text-teal-800 dark:text-teal-300">{{ step.groupNameZh }}</div>
          <div class="text-xs text-slate-600 dark:text-stone-400">{{ step.reagent }}</div>
          <div class="pt-1 border-t border-stone-200 dark:border-stone-700 space-y-1">
            <div v-if="step.precipitated.length === 0" class="text-xs text-slate-400 dark:text-stone-500">
              無沉澱產生
            </div>
            <div
              v-for="p in step.precipitated"
              :key="p.id"
              class="rounded-md bg-white dark:bg-stone-900 border border-teal-200 dark:border-teal-800/70 px-2 py-1 text-xs"
            >
              <span class="font-mono font-bold text-slate-900 dark:text-stone-100">{{ p.precipitateFormula }}</span>
              <span class="block text-slate-500 dark:text-stone-400">{{ p.precipitateColorZh }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
