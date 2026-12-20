<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  HETEROGENEOUS_HYDROGENATION_STEPS,
  catalyticRateBoost,
  requiredDeltaEaForBoost,
  formatSci
} from '~/utils/ch14Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeTab = ref<string>('homo')
const tabItems = [
  { label: '均相催化與加速倍率', value: 'homo', icon: 'i-lucide-flask-conical' },
  { label: '異相表面催化與觸媒', value: 'hetero', icon: 'i-lucide-layers' },
  { label: '生物酵素鎖鑰模型', value: 'enzyme', icon: 'i-lucide-dna' }
]

// ── Tab 1: Homogeneous Catalysis & Boost Calculator ──
const h2o2Stage = ref<1 | 2 | 3>(1)
const eaUncat = ref<number>(95)
const eaCat = ref<number>(55)
const catTempC = ref<number>(25)

const boostFactor = computed(() => catalyticRateBoost(eaUncat.value, eaCat.value, catTempC.value + 273.15))
const reqDeltaEaBody = computed(() => requiredDeltaEaForBoost(1e5, 310.15))

// ── Tab 2: Heterogeneous Surface Stepper ──
const hetStep = ref<number>(1)
const currentHetStep = computed(() => HETEROGENEOUS_HYDROGENATION_STEPS[hetStep.value - 1]!)

// ── Tab 3: Enzyme Lock-and-Key ──
const enzymeMode = ref<'substrate' | 'complex' | 'product' | 'inhibited'>('substrate')

function resetDefaults() {
  h2o2Stage.value = 1
  eaUncat.value = 95
  eaCat.value = 55
  catTempC.value = 25
  hetStep.value = 1
  enzymeMode.value = 'substrate'
  emit('complete')
}
</script>

<template>
  <section
    id="sec-catalysis"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="success" variant="subtle" size="xs">反應加速器 · 均相／異相／酵素</UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-1">
          催化劑、表面吸附與生物酵素
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
        背景故事 · 體溫固定 37 °C 的人體，如何讓百萬倍速度的反應發生？
      </div>
      人體不能靠加熱到 200 °C 來加速消化與解毒，否則蛋白質早已變性！生命與現代化工共同的秘密武器就是<strong>催化劑（Catalyst）</strong>——它透過提供一條<strong>活化能更低的替代途徑</strong>來大幅加快反應速率，但<strong>本身不會被消耗、也不改變總反應焓變 ΔH 或最終產率</strong>。
    </div>

    <div class="mt-4">
      <UTabs v-model="activeTab" :items="tabItems" color="success" @update:model-value="emit('complete')" />
    </div>

    <!-- Tab 1: Homogeneous Catalysis -->
    <div v-if="activeTab === 'homo'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-6 min-w-0 space-y-3">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 440 220" class="w-full h-auto max-w-full select-none" role="img" aria-label="雙氧水未催化與Br離子催化能量剖面比較圖">
            <line x1="44" y1="188" x2="418" y2="188" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line x1="44" y1="20" x2="44" y2="188" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <text x="230" y="208" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">反應進程</text>
            <text x="15" y="104" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)" transform="rotate(-90 15 104)">位能</text>

            <!-- Uncatalyzed single high barrier (rose) -->
            <path d="M 60 118 C 145 118, 175 26, 232 26 C 288 26, 305 166, 396 166" fill="none" stroke="#e11d48" stroke-width="2.4" stroke-dasharray="6 4" />
            <text x="232" y="19" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-rose-text)">未催化（單一步驟高能障）</text>

            <!-- Catalyzed two-step low barrier (teal) -->
            <path d="M 60 118 C 108 118, 128 70, 162 70 C 194 70, 210 108, 232 108 C 254 108, 270 76, 302 76 C 335 76, 345 166, 396 166" fill="none" stroke="#0d9488" stroke-width="2.8" />
            <text x="162" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">催化步驟 1</text>
            <text x="302" y="67" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">催化步驟 2</text>
            <text x="232" y="125" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-amber-text)">Br₂ 中間產物</text>

            <text x="64" y="109" font-size="11" fill="var(--chem-svg-text)">2 H₂O₂</text>
            <text x="394" y="157" text-anchor="end" font-size="11" fill="var(--chem-svg-text)">2 H₂O + O₂</text>
          </svg>
        </div>

        <!-- Color stage stepper -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3.5 space-y-2">
          <div class="text-xs font-bold text-slate-700 dark:text-stone-200">試管變色實驗：Br⁻(aq) 催化雙氧水分解</div>
          <div class="flex flex-wrap gap-2">
            <UButton size="xs" :variant="h2o2Stage === 1 ? 'solid' : 'soft'" color="neutral" @click="h2o2Stage = 1; emit('complete')">1. 加入前（無色）</UButton>
            <UButton size="xs" :variant="h2o2Stage === 2 ? 'solid' : 'soft'" color="warning" @click="h2o2Stage = 2; emit('complete')">2. 反應中（棕黃色 Br₂）</UButton>
            <UButton size="xs" :variant="h2o2Stage === 3 ? 'solid' : 'soft'" color="success" @click="h2o2Stage = 3; emit('complete')">3. 結束後（再生 Br⁻）</UButton>
          </div>
          <div class="flex items-center gap-3 pt-1">
            <div
              class="h-10 w-10 rounded-full shrink-0 border-2 border-stone-300 dark:border-stone-600 transition-colors duration-300"
              :class="h2o2Stage === 1 ? 'bg-stone-100 dark:bg-stone-800' : h2o2Stage === 2 ? 'bg-amber-600/85' : 'bg-emerald-100/70 dark:bg-emerald-950/50'"
            />
            <p class="text-xs text-slate-600 dark:text-stone-300 leading-relaxed">
              <template v-if="h2o2Stage === 1">酸性 H₂O₂ 水溶液極穩定、幾乎無氣泡；準備加入催化劑 Br⁻。</template>
              <template v-else-if="h2o2Stage === 2">步驟 1：2 Br⁻ + H₂O₂ + 2 H⁺ → <strong>Br₂（棕黃色中間產物）</strong> + 2 H₂O。</template>
              <template v-else>步驟 2：Br₂ + H₂O₂ → <strong>2 Br⁻（催化劑完全再生）</strong> + 2 H⁺ + O₂↑，溶液恢復無色。</template>
            </p>
          </div>
        </div>
      </div>

      <div class="lg:col-span-6 min-w-0 space-y-3">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="text-xs sm:text-sm font-bold text-slate-800 dark:text-stone-100">催化降能障加速倍率計算機</div>
          <div>
            <div class="flex justify-between text-xs mb-1">
              <span>未催化活化能 E<sub>a,uncat</sub></span>
              <span class="font-mono font-bold">{{ eaUncat }} kJ/mol</span>
            </div>
            <USlider v-model="eaUncat" :min="50" :max="140" :step="5" color="error" @update:model-value="emit('complete')" />
          </div>
          <div>
            <div class="flex justify-between text-xs mb-1">
              <span>催化後活化能 E<sub>a,cat</sub></span>
              <span class="font-mono font-bold">{{ eaCat }} kJ/mol</span>
            </div>
            <USlider v-model="eaCat" :min="20" :max="100" :step="5" color="success" @update:model-value="emit('complete')" />
          </div>
          <div>
            <div class="flex justify-between text-xs mb-1">
              <span>反應溫度 T</span>
              <span class="font-mono font-bold">{{ catTempC }} °C</span>
            </div>
            <USlider v-model="catTempC" :min="0" :max="150" :step="5" color="warning" @update:model-value="emit('complete')" />
          </div>

          <div class="rounded-lg bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/70 p-3">
            <div class="text-xs text-slate-600 dark:text-stone-300">降低 ΔE<sub>a</sub> = {{ eaUncat - eaCat }} kJ/mol 時的理論加速倍率：</div>
            <div class="mt-0.5 text-xl font-bold text-emerald-700 dark:text-emerald-400 font-mono">
              {{ formatSci(boostFactor, 3) }}×
            </div>
            <div class="mt-1 text-xs text-slate-500 dark:text-stone-400">
              參考：在人體 37 °C 下，酵素只要將 E<sub>a</sub> 降低 <strong>{{ reqDeltaEaBody.toFixed(1) }} kJ/mol</strong>，就能讓反應暴增 10<sup>5</sup> 倍！
            </div>
          </div>
        </div>

        <UAlert
          color="warning"
          variant="subtle"
          icon="i-lucide-alert-circle"
          title="催化劑 vs. 中間產物（必考分辨）"
          description="催化劑在「起點加入、終點再生」；中間產物則在「途中生成、隨後消耗」。此外，催化劑永遠不會增加平衡產率，只會更快達成平衡！"
        />
      </div>
    </div>

    <!-- Tab 2: Heterogeneous Surface Catalysis -->
    <div v-else-if="activeTab === 'hetero'" class="mt-4 space-y-4">
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="s in HETEROGENEOUS_HYDROGENATION_STEPS"
          :key="s.step"
          size="xs"
          :color="hetStep === s.step ? 'primary' : 'neutral'"
          :variant="hetStep === s.step ? 'solid' : 'soft'"
          @click="hetStep = s.step; emit('complete')"
        >
          步驟 {{ s.step }}
        </UButton>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
        <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 440 190" class="w-full h-auto max-w-full select-none" role="img" aria-label="乙烯在金屬表面異相催化氫化五步驟示意圖">
            <!-- Metal lattice surface -->
            <rect x="20" y="132" width="400" height="36" rx="8" fill="var(--chem-svg-area-indigo)" stroke="#6366f1" stroke-width="1.5" />
            <circle v-for="i in 9" :key="`m-${i}`" :cx="44 + (i - 1) * 44" cy="150" r="9" fill="#818cf8" opacity="0.7" />
            <text x="220" y="184" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">金屬催化劑表面（Pt / Pd / Ni）</text>

            <!-- Ethene / Ethyl / Ethane carbons -->
            <g :transform="hetStep === 5 ? 'translate(0, -68)' : 'translate(0, -24)'">
              <line x1="196" y1="120" x2="244" y2="120" stroke="var(--chem-svg-text)" :stroke-width="hetStep <= 2 ? 5 : 2.5" />
              <circle cx="196" cy="120" r="14" fill="#334155" />
              <circle cx="244" cy="120" r="14" fill="#334155" />
              <text x="196" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">C</text>
              <text x="244" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">C</text>
            </g>

            <!-- Step-dependent H atoms -->
            <g v-if="hetStep === 1">
              <line x1="98" y1="108" x2="122" y2="108" stroke="#64748b" stroke-width="3" />
              <circle cx="98" cy="108" r="8" fill="#0d9488" />
              <circle cx="122" cy="108" r="8" fill="#0d9488" />
            </g>
            <g v-else-if="hetStep === 2">
              <circle cx="132" cy="120" r="8" fill="#0d9488" />
              <circle cx="310" cy="120" r="8" fill="#0d9488" />
              <text x="132" y="106" text-anchor="middle" font-size="11" fill="var(--chem-svg-teal-text)">H→</text>
              <text x="310" y="106" text-anchor="middle" font-size="11" fill="var(--chem-svg-teal-text)">←H</text>
            </g>
            <g v-else-if="hetStep === 3">
              <circle cx="196" cy="70" r="8" fill="#0d9488" />
              <line x1="196" y1="78" x2="196" y2="86" stroke="#0d9488" stroke-width="2" />
              <circle cx="300" cy="120" r="8" fill="#0d9488" />
            </g>
            <g v-else-if="hetStep === 4">
              <circle cx="196" cy="70" r="8" fill="#0d9488" />
              <circle cx="268" cy="106" r="8" fill="#0d9488" />
            </g>
            <g v-else>
              <circle cx="196" cy="26" r="8" fill="#0d9488" />
              <circle cx="244" cy="26" r="8" fill="#0d9488" />
              <text x="220" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-emerald-text)">↑ C₂H₆ 脫附回到氣相</text>
            </g>
          </svg>
        </div>

        <div class="lg:col-span-5 min-w-0 space-y-3">
          <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/35 p-4 space-y-1.5">
            <div class="text-xs font-bold text-teal-800 dark:text-teal-300">步驟 {{ currentHetStep.step }} · {{ currentHetStep.titleZh }}</div>
            <p class="text-xs sm:text-sm text-slate-700 dark:text-stone-300 leading-relaxed">{{ currentHetStep.detailZh }}</p>
          </div>
          <UAlert
            color="neutral"
            variant="subtle"
            icon="i-lucide-car"
            title="生活應用：汽車觸媒轉化器（Catalytic Converter）"
            description="排氣在蜂巢狀 Al₂O₃ 載體上僅停留 100–400 ms，卻能藉助 Pt／Pd 氧化 CO 與未燃碳氫化合物為 CO₂ + H₂O，並藉助 Rh 將有毒 NOₓ 還原為 N₂。但硫或鉛化合物可能「毒化」表面活性位使觸媒失效！"
          />
        </div>
      </div>
    </div>

    <!-- Tab 3: Enzymes Lock-and-Key -->
    <div v-else class="mt-4 space-y-4">
      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="enzymeMode === 'substrate' ? 'primary' : 'neutral'" :variant="enzymeMode === 'substrate' ? 'solid' : 'soft'" @click="enzymeMode = 'substrate'; emit('complete')">1. 受質接近</UButton>
        <UButton size="xs" :color="enzymeMode === 'complex' ? 'success' : 'neutral'" :variant="enzymeMode === 'complex' ? 'solid' : 'soft'" @click="enzymeMode = 'complex'; emit('complete')">2. 形成錯合物</UButton>
        <UButton size="xs" :color="enzymeMode === 'product' ? 'info' : 'neutral'" :variant="enzymeMode === 'product' ? 'solid' : 'soft'" @click="enzymeMode = 'product'; emit('complete')">3. 產物釋放</UButton>
        <UButton size="xs" :color="enzymeMode === 'inhibited' ? 'error' : 'neutral'" :variant="enzymeMode === 'inhibited' ? 'solid' : 'soft'" @click="enzymeMode = 'inhibited'; emit('complete')">4. 抑制劑阻塞</UButton>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
        <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3">
          <svg viewBox="0 0 360 180" class="w-full h-auto max-w-full select-none" role="img" aria-label="酵素鎖鑰模型與抑制劑作用示意圖">
            <!-- Enzyme body with active-site notch -->
            <path d="M 80 156 L 280 156 L 280 92 L 222 92 L 200 124 L 160 124 L 138 92 L 80 92 Z" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="2" />
            <text x="180" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">酵素活性位（Active Site）</text>

            <!-- Substrate approaching -->
            <polygon v-if="enzymeMode === 'substrate'" points="140,26 220,26 198,58 162,58" fill="#f59e0b" stroke="#b45309" stroke-width="1.5" />
            <text v-if="enzymeMode === 'substrate'" x="180" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">受質</text>

            <!-- Bound complex -->
            <polygon v-if="enzymeMode === 'complex'" points="140,91 220,91 198,123 162,123" fill="#10b981" stroke="#047857" stroke-width="1.5" />
            <text v-if="enzymeMode === 'complex'" x="180" y="111" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">活化中</text>

            <!-- Products leaving -->
            <g v-if="enzymeMode === 'product'">
              <circle cx="132" cy="48" r="18" fill="#0ea5e9" />
              <circle cx="228" cy="48" r="18" fill="#6366f1" />
              <text x="132" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">產物1</text>
              <text x="228" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">產物2</text>
            </g>

            <!-- Inhibitor blocking active site -->
            <g v-if="enzymeMode === 'inhibited'">
              <polygon points="140,91 220,91 198,123 162,123" fill="#e11d48" stroke="#9f1239" stroke-width="1.5" />
              <text x="180" y="111" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">抑制劑</text>
              <polygon points="140,22 220,22 198,54 162,54" fill="#f59e0b" opacity="0.55" stroke="#b45309" stroke-width="1.2" stroke-dasharray="3 2" />
              <text x="180" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">無法結合！</text>
            </g>
          </svg>
        </div>

        <div class="lg:col-span-6 min-w-0 space-y-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 text-xs sm:text-sm text-slate-700 dark:text-stone-300 space-y-2 leading-relaxed">
            <div>
              <strong>酵素（Enzymes）</strong>是大分子蛋白質生物催化劑，轉換數可達每秒 <strong>10<sup>3</sup>–10<sup>7</sup> 次</strong>。
              例如肝臟中的<strong>過氧化氫酶（Catalase）</strong>能瞬間將有毒的 H<sub>2</sub>O<sub>2</sub> 分解為無害的水與氧氣。
            </div>
            <div>
              <strong>固氮酶（Nitrogenase）與生命循環：</strong>豆科植物根瘤菌內的固氮酶核心含有 7 個 Fe 與 1 個 Mo 原子構成的 <strong>FeMo 輔因子</strong>，能在常溫常壓下打破極強的 N≡N 三鍵，將大氣中惰性的 N<sub>2</sub> 還原為植物能吸收的 NH<sub>3</sub>！
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
