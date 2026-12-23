<script setup lang="ts">
import {
  HALOGEN_PROPERTIES,
  computeNh4ClO4ThermalGasVolume,
  evaluateHalogenDisplacement,
  type HalogenSymbol
} from '~/utils/ch22Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const addedHalogen = ref<HalogenSymbol>('Cl')
const targetHalide = ref<HalogenSymbol>('Br')
const rocketMassKg = ref(1)

const displacement = computed(() =>
  evaluateHalogenDisplacement(addedHalogen.value, targetHalide.value)
)

const rocketGas = computed(() =>
  computeNh4ClO4ThermalGasVolume(rocketMassKg.value * 1000)
)

const oxyacids = [
  { state: '+1', formula: 'HClO', name: '次氯酸', strength: '極弱酸', use: '漂白水與游泳池殺菌（ClO⁻）' },
  { state: '+3', formula: 'HClO₂', name: '亞氯酸', strength: '弱酸', use: '紙漿漂白（僅氯較穩定）' },
  { state: '+5', formula: 'HClO₃', name: '氯酸', strength: '強酸', use: '氯酸鉀用於火柴與煙火' },
  { state: '+7', formula: 'HClO₄', name: '過氯酸', strength: '超強酸', use: 'NH₄ClO₄ 固態火箭助推劑氧化劑' }
]

const symbols: HalogenSymbol[] = ['F', 'Cl', 'Br', 'I']

function pickHalogen(sym: HalogenSymbol) {
  addedHalogen.value = sym
  emit('complete')
}

function pickHalide(sym: HalogenSymbol) {
  targetHalide.value = sym
  emit('complete')
}

function resetLab() {
  addedHalogen.value = 'Cl'
  targetHalide.value = 'Br'
  rocketMassKg.value = 1
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 sm:p-6 shadow-sm space-y-5 dark:border-stone-800 dark:bg-stone-900">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="primary" variant="subtle" size="xs">22-4 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">Halogens &amp; Oxyacids</span>
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          鹵素氧化力雙層試管模擬與含氧酸強度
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

    <div class="rounded-xl border-l-4 border-teal-400 bg-teal-50/60 dark:bg-teal-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 試管底層為什麼變出棕褐色與紫色？
      </div>
      把無色的氯水分別倒進裝有 NaF、NaBr、NaI 的雙層試管（上層水、下層四氯化碳 CCl₄）：NaF 毫無動靜，NaBr 底層立刻浮現<strong>棕褐色</strong>，NaI 底層則染上迷人的<strong>紫紅色</strong>！這是因為誰越渴望搶走電子（標準還原電位越高），就能將排在下方的鹵離子「酸化置換」出來。
    </div>

    <!-- Interactive Test Tube Displacement -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <div class="lg:col-span-7 space-y-4 min-w-0">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-3.5 space-y-2">
            <div class="text-xs font-bold text-slate-700 dark:text-stone-200">滴入的鹵素單質（氧化劑候選）</div>
            <div class="flex flex-wrap gap-2">
              <UButton
                v-for="sym in symbols"
                :key="`ox-${sym}`"
                size="xs"
                :color="addedHalogen === sym ? 'primary' : 'neutral'"
                :variant="addedHalogen === sym ? 'solid' : 'soft'"
                @click="pickHalogen(sym)"
              >
                {{ sym }}₂(aq)
              </UButton>
            </div>
          </div>

          <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-3.5 space-y-2">
            <div class="text-xs font-bold text-slate-700 dark:text-stone-200">原本試管中的鹵離子</div>
            <div class="flex flex-wrap gap-2">
              <UButton
                v-for="sym in symbols"
                :key="`red-${sym}`"
                size="xs"
                :color="targetHalide === sym ? 'warning' : 'neutral'"
                :variant="targetHalide === sym ? 'solid' : 'soft'"
                @click="pickHalide(sym)"
              >
                Na{{ sym }}(aq)
              </UButton>
            </div>
          </div>
        </div>

        <div class="rounded-xl border p-4 space-y-2.5" :class="displacement.waterConflict ? 'border-rose-300 bg-rose-50/50 dark:border-rose-800 dark:bg-rose-950/30' : displacement.spontaneous ? 'border-emerald-300 bg-emerald-50/50 dark:border-emerald-800 dark:bg-emerald-950/30' : 'border-stone-200 bg-stone-50/60 dark:border-stone-800 dark:bg-stone-800/40'">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <UBadge :color="displacement.waterConflict ? 'error' : displacement.spontaneous ? 'success' : 'neutral'" variant="subtle" size="xs">
              {{ displacement.waterConflict ? '優先氧化水分子' : displacement.spontaneous ? '自發置換反應' : '無淨反應' }}
            </UBadge>
            <span class="text-xs font-mono font-bold text-slate-700 dark:text-stone-200">
              E°cell = {{ displacement.eCellV >= 0 ? '+' : '' }}{{ displacement.eCellV.toFixed(2) }} V
            </span>
          </div>
          <div class="font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-stone-100 break-words">
            {{ displacement.equation }}
          </div>
          <p class="text-xs text-slate-700 dark:text-stone-300 leading-relaxed">{{ displacement.explanationZh }}</p>
        </div>

        <!-- Oxyacid Trend Table -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-3.5 space-y-2">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200">氯含氧酸家族：隨氧化態升高，酸性越來越強</div>
          <div class="w-full overflow-x-auto">
            <table class="w-full text-xs text-left border-collapse">
              <thead>
                <tr class="border-b border-stone-200 dark:border-stone-700 text-slate-500 dark:text-stone-400">
                  <th class="py-1.5 pr-2">化學式</th>
                  <th class="py-1.5 px-2">Cl 氧化態</th>
                  <th class="py-1.5 px-2">酸性</th>
                  <th class="py-1.5 pl-2">常見用途</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-stone-100 dark:divide-stone-800 text-slate-700 dark:text-stone-200">
                <tr v-for="oa in oxyacids" :key="oa.formula">
                  <td class="py-1.5 pr-2 font-bold">{{ oa.formula }}（{{ oa.name }}）</td>
                  <td class="py-1.5 px-2 font-mono">{{ oa.state }}</td>
                  <td class="py-1.5 px-2">{{ oa.strength }}</td>
                  <td class="py-1.5 pl-2 text-slate-600 dark:text-stone-400">{{ oa.use }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Dual-layer SVG Vial + Rocket Calc -->
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4 flex flex-col items-center">
          <svg viewBox="0 0 260 220" class="w-full max-w-[240px] h-auto select-none" role="img" aria-label="雙層萃取試管示意圖">
            <!-- Vial outline -->
            <rect x="85" y="20" width="90" height="175" rx="20" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
            <!-- Top aqueous layer -->
            <path d="M87 65 H173 V115 H87 Z" fill="#e0f2fe" opacity="0.65" />
            <text x="130" y="94" text-anchor="middle" font-size="11" font-weight="600" fill="#0369a1">水層 (H₂O)</text>
            <!-- Bottom CCl4 layer -->
            <path d="M87 115 H173 V175 A18 18 0 0 1 155 193 H105 A18 18 0 0 1 87 175 Z" :fill="displacement.ccl4ColorHex" opacity="0.88" />
            <line x1="87" y1="115" x2="173" y2="115" stroke="var(--chem-svg-axis)" stroke-dasharray="4 2" stroke-width="1.2" />
            <text x="130" y="156" text-anchor="middle" font-size="11" font-weight="700" :fill="displacement.ccl4ColorHex === '#f8fafc' || displacement.ccl4ColorHex === '#e2e8f0' ? '#334155' : '#ffffff'">
              CCl₄ 層
            </text>
            <text x="130" y="213" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">非極性鹵素分子較易溶於下層 CCl₄</text>
          </svg>
        </div>

        <div class="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/40 dark:bg-amber-950/30 p-3.5 space-y-2.5">
          <div class="flex items-center justify-between text-xs font-bold text-amber-900 dark:text-amber-200">
            <span>固態火箭助推劑 NH₄ClO₄ 產氣量</span>
            <span>{{ rocketMassKg }} kg</span>
          </div>
          <USlider
            v-model="rocketMassKg"
            :min="0.5"
            :max="10"
            :step="0.5"
            color="warning"
            @update:model-value="emit('complete')"
          />
          <div class="grid grid-cols-2 gap-2 text-xs">
            <div class="rounded-lg bg-white dark:bg-stone-900 p-2 border border-amber-100 dark:border-amber-900/50">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">總氣體莫耳數</div>
              <div class="font-bold text-amber-700 dark:text-amber-300">{{ rocketGas.totalGasMoles.toFixed(1) }} mol</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 p-2 border border-amber-100 dark:border-amber-900/50">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">STP 氣體體積</div>
              <div class="font-bold text-teal-700 dark:text-teal-300">{{ rocketGas.totalGasVolumeStpL.toFixed(0) }} L</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Halogen Properties Compact Table -->
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-3.5 space-y-2">
      <div class="text-xs font-bold text-slate-800 dark:text-stone-200">第 17 族鹵素週期數據總覽</div>
      <div class="w-full overflow-x-auto">
        <table class="w-full text-xs text-left border-collapse">
          <thead>
            <tr class="border-b border-stone-200 dark:border-stone-700 text-slate-500 dark:text-stone-400">
              <th class="py-1.5 pr-2">元素</th>
              <th class="py-1.5 px-2">室溫狀態</th>
              <th class="py-1.5 px-2">原子半徑 (pm)</th>
              <th class="py-1.5 px-2">電負度</th>
              <th class="py-1.5 px-2">X–X 鍵焓 (kJ/mol)</th>
              <th class="py-1.5 pl-2">E° (V)</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-stone-100 dark:divide-stone-800 text-slate-700 dark:text-stone-200">
            <tr v-for="h in HALOGEN_PROPERTIES" :key="h.symbol">
              <td class="py-1.5 pr-2 font-bold">{{ h.symbol }}（{{ h.nameZh }}）</td>
              <td class="py-1.5 px-2">{{ h.roomTempStateZh }}</td>
              <td class="py-1.5 px-2">{{ h.atomicRadiusPm }}</td>
              <td class="py-1.5 px-2">{{ h.electronegativity.toFixed(1) }}</td>
              <td class="py-1.5 px-2">{{ h.bondEnthalpyKjMol }}</td>
              <td class="py-1.5 pl-2 font-mono font-bold text-teal-700 dark:text-teal-300">+{{ h.reductionPotentialV.toFixed(2) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>
