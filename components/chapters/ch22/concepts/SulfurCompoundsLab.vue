<script setup lang="ts">
import {
  GROUP16_PROPERTIES,
  computeFlueGasScrubbing,
  computeSulfuricAcidHeat
} from '~/utils/ch22Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeStep = ref(0)
const hairMode = ref<'curly' | 'broken' | 'straight'>('curly')
const coalMassKg = ref(1000)
const sulfurPct = ref(8.0)

const contactSteps = [
  { label: '1. 硫燃燒成 SO₂', eq: 'S(s) + O₂(g) → SO₂(g)', dh: '−296.8 kJ/mol', note: '生成具刺鼻味的有毒氣體，也是酸雨與食品防腐（亞硫酸鹽）的來源。' },
  { label: '2. 催化氧化成 SO₃', eq: 'SO₂(g) + ½ O₂(g) → SO₃(g)', dh: '−99.0 kJ/mol', note: '未催化時活化能過高，工業採用 V₂O₅ 或鉑催化劑加速轉化。' },
  { label: '3. 吸收成焦硫酸再加水', eq: 'SO₃ + H₂SO₄ → H₂S₂O₇；H₂S₂O₇ + H₂O → 2 H₂SO₄', dh: '−130.0 kJ/mol', note: '避免 SO₃ 直接入水產生大量酸霧，最後得 98% 商用濃硫酸。' }
]

const heatRes = computed(() => computeSulfuricAcidHeat(coalMassKg.value))
const scrubRes = computed(() => computeFlueGasScrubbing(coalMassKg.value, sulfurPct.value))

function resetLab() {
  activeStep.value = 0
  hairMode.value = 'curly'
  coalMassKg.value = 1000
  sulfurPct.value = 8.0
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 sm:p-6 shadow-sm space-y-5 dark:border-stone-800 dark:bg-stone-900">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="warning" variant="subtle" size="xs">22-6 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">Sulfur, Sulfuric Acid &amp; Disulfides</span>
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          接觸法製硫酸、煙道氣除硫與雙硫鍵燙髮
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
        背景故事 · 從深海火山到美髮沙龍的「硫」
      </div>
      在陽光照射不到的深海熱泉旁，細菌靠 H₂S 撐起整座生態系；在工業世界裡，硫酸年年蟬聯全球產量第一的化學品；而在美髮沙龍中，燙髮劑改變捲直的秘密，竟然是切斷再重新接起蛋白質分子之間的<strong>雙硫鍵（–S–S–）</strong>！
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <!-- Contact Process Stepper -->
      <div class="lg:col-span-6 space-y-3 min-w-0">
        <div class="text-xs font-bold text-slate-800 dark:text-stone-200">接觸法製硫酸三步驟（點選查看放熱）</div>
        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="(st, idx) in contactSteps"
            :key="st.label"
            size="xs"
            :color="activeStep === idx ? 'warning' : 'neutral'"
            :variant="activeStep === idx ? 'solid' : 'soft'"
            @click="activeStep = idx; emit('complete')"
          >
            {{ st.label }}
          </UButton>
        </div>
        <div class="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/40 dark:bg-amber-950/30 p-4 space-y-2">
          <div class="flex items-center justify-between gap-2">
            <span class="font-bold text-sm text-slate-900 dark:text-stone-100">{{ contactSteps[activeStep]!.label }}</span>
            <UBadge color="error" variant="subtle" size="xs">ΔH = {{ contactSteps[activeStep]!.dh }}</UBadge>
          </div>
          <div class="font-mono text-xs sm:text-sm font-semibold text-amber-800 dark:text-amber-200 break-words">
            {{ contactSteps[activeStep]!.eq }}
          </div>
          <p class="text-xs text-slate-700 dark:text-stone-300 leading-relaxed">{{ contactSteps[activeStep]!.note }}</p>
        </div>

        <!-- Disulfide Hair Chemistry Toggle -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-bold text-slate-900 dark:text-stone-100">雙硫鍵（S–S）燙髮原理</span>
            <div class="flex flex-wrap gap-1.5">
              <UButton size="xs" :variant="hairMode === 'curly' ? 'solid' : 'soft'" color="primary" @click="hairMode = 'curly'; emit('complete')">原捲髮</UButton>
              <UButton size="xs" :variant="hairMode === 'broken' ? 'solid' : 'soft'" color="warning" @click="hairMode = 'broken'; emit('complete')">還原斷鍵</UButton>
              <UButton size="xs" :variant="hairMode === 'straight' ? 'solid' : 'soft'" color="success" @click="hairMode = 'straight'; emit('complete')">氧化重組</UButton>
            </div>
          </div>
          <svg viewBox="0 0 360 110" class="w-full h-auto max-w-full select-none">
            <path
              v-if="hairMode === 'curly'"
              d="M20 30 Q90 10 160 35 T300 30"
              fill="none"
              stroke="var(--chem-svg-axis)"
              stroke-width="3"
            />
            <path
              v-if="hairMode === 'curly'"
              d="M20 80 Q90 60 160 85 T300 80"
              fill="none"
              stroke="var(--chem-svg-axis)"
              stroke-width="3"
            />
            <path
              v-else
              d="M20 30 L320 30"
              fill="none"
              stroke="var(--chem-svg-axis)"
              stroke-width="3"
            />
            <path
              v-if="hairMode !== 'curly'"
              d="M20 80 L320 80"
              fill="none"
              stroke="var(--chem-svg-axis)"
              stroke-width="3"
            />
            <g v-if="hairMode === 'curly'">
              <line x1="95" y1="22" x2="115" y2="72" stroke="#d97706" stroke-width="2.5" />
              <line x1="215" y1="30" x2="235" y2="80" stroke="#d97706" stroke-width="2.5" />
              <text x="180" y="102" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">斜向 S–S 雙硫鍵鎖定捲曲形狀</text>
            </g>
            <g v-else-if="hairMode === 'broken'">
              <text x="105" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">–SH</text>
              <text x="125" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">–SH</text>
              <text x="225" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">–SH</text>
              <text x="245" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">–SH</text>
              <text x="180" y="102" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">第一劑還原劑打斷雙硫鍵成硫醇（–SH），可重新拉直或上捲</text>
            </g>
            <g v-else>
              <line x1="115" y1="30" x2="115" y2="80" stroke="#059669" stroke-width="2.5" />
              <line x1="235" y1="30" x2="235" y2="80" stroke="#059669" stroke-width="2.5" />
              <text x="180" y="102" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">第二劑氧化劑重新形成 S–S 鍵，定型全新直髮</text>
            </g>
          </svg>
        </div>
      </div>

      <!-- Flue gas scrubbing & heat calculator -->
      <div class="lg:col-span-6 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-4">
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">燃煤除硫與硫酸產熱計算器</h3>
          <div class="space-y-3">
            <div>
              <div class="flex justify-between text-xs font-semibold text-slate-700 dark:text-stone-200 mb-1">
                <span>煤質量（或製酸目標質量）</span>
                <span class="text-teal-700 dark:text-teal-300">{{ coalMassKg }} kg</span>
              </div>
              <USlider v-model="coalMassKg" :min="200" :max="5000" :step="100" color="primary" @update:model-value="emit('complete')" />
            </div>
            <div>
              <div class="flex justify-between text-xs font-semibold text-slate-700 dark:text-stone-200 mb-1">
                <span>燃煤含硫比例</span>
                <span class="text-amber-700 dark:text-amber-300">{{ sulfurPct.toFixed(1) }}%</span>
              </div>
              <USlider v-model="sulfurPct" :min="0.5" :max="10" :step="0.5" color="warning" @update:model-value="emit('complete')" />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">除硫需 CaCO₃ 質量</div>
              <div class="text-base font-bold text-teal-700 dark:text-teal-300">{{ scrubRes.caCO3MassKg.toFixed(1) }} kg</div>
              <div class="text-[11px] text-slate-500 dark:text-stone-400">產生 CO₂：{{ scrubRes.co2VolumeStpM3.toFixed(1) }} m³ (STP)</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">製備 {{ coalMassKg }} kg H₂SO₄ 放熱</div>
              <div class="text-base font-bold text-rose-700 dark:text-rose-300">{{ heatRes.totalHeatReleasedMj.toFixed(0) }} MJ</div>
              <div class="text-[11px] text-slate-500 dark:text-stone-400">每莫耳共 −525.8 kJ</div>
            </div>
          </div>
        </div>

        <!-- Group 16 Comparison -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-3.5">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200 mb-2">第 16 族性質趨勢</div>
          <div class="w-full overflow-x-auto">
            <table class="w-full text-xs text-left border-collapse">
              <thead>
                <tr class="border-b border-stone-200 dark:border-stone-700 text-slate-500 dark:text-stone-400">
                  <th class="py-1.5 pr-2">元素</th>
                  <th class="py-1.5 px-2">原子半徑</th>
                  <th class="py-1.5 px-2">電負度</th>
                  <th class="py-1.5 px-2">X–X 鍵焓</th>
                  <th class="py-1.5 pl-2">E° (→H₂X)</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-stone-100 dark:divide-stone-800 text-slate-700 dark:text-stone-200">
                <tr v-for="g in GROUP16_PROPERTIES" :key="g.symbol">
                  <td class="py-1.5 pr-2 font-bold">{{ g.symbol }}</td>
                  <td class="py-1.5 px-2">{{ g.atomicRadiusPm }} pm</td>
                  <td class="py-1.5 px-2">{{ g.electronegativity.toFixed(1) }}</td>
                  <td class="py-1.5 px-2">{{ g.bondEnthalpyKjMol }} kJ/mol</td>
                  <td class="py-1.5 pl-2 font-mono">{{ g.reductionPotentialV > 0 ? '+' : '' }}{{ g.reductionPotentialV.toFixed(2) }} V</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
