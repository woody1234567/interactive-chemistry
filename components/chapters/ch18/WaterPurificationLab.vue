<script setup lang="ts">
import {
  calcDistillationCostPerLiter,
  calcReverseOsmosisPressureAtm
} from '~/utils/ch18Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const feedPreset = ref<'brackish' | 'seawater'>('seawater')
const tempC = ref(24)
const appliedAtm = ref(30)
const selectedStep = ref(0)

const feedMolarity = computed(() => (feedPreset.value === 'seawater' ? 1.12 : 0.265))
const permeateMolarity = computed(() => (feedPreset.value === 'seawater' ? 0.02 : 0.015))
const minOsmoticAtm = computed(() =>
  calcReverseOsmosisPressureAtm(feedMolarity.value, permeateMolarity.value, tempC.value)
)
const roStatus = computed(() => {
  if (appliedAtm.value > minOsmoticAtm.value + 0.5) return 'reverse'
  if (appliedAtm.value < minOsmoticAtm.value - 0.5) return 'normal'
  return 'eq'
})

const distCost = computed(() => calcDistillationCostPerLiter(25, 0.085))

const treatmentSteps = [
  {
    num: 1,
    title: '粗濾與沉澱',
    short: '去除砂石雜物',
    detail: '原水先通過金屬濾網阻擋大型雜質，再靜置於沉澱池讓砂粒沉降；有時會加入少量生石灰（CaO）使水微呈鹼性。'
  },
  {
    num: 2,
    title: '混凝沉澱',
    short: 'Al(OH)₃ 絮凝',
    detail: '加入硫酸鋁 Al₂(SO₄)₃ 與 OH⁻ 反應形成海綿狀膠體 Al(OH)₃（Ksp = 1.3 × 10⁻³³），緩慢下沉時吸附微小懸浮物與多數細菌。'
  },
  {
    num: 3,
    title: '砂床過濾',
    short: '截留微粒',
    detail: '讓澄清後的水流經多層細砂濾床，進一步攔截殘留的微小絮體與顆粒。'
  },
  {
    num: 4,
    title: '曝氣處理',
    short: '氧化除異味',
    detail: '將水噴灑入空氣中以加速鐵、錳離子氧化沉澱，並揮發移除溶解的 H₂S、NH₃ 以及部分揮發性三鹵甲烷（THMs）。'
  },
  {
    num: 5,
    title: '化學消毒',
    short: 'Cl₂ 或 O₃ 殺菌',
    detail: '常用氯氣溶於水產生具殺菌力的次氯酸 HClO（Cl₂ + H₂O → HClO + H⁺ + Cl⁻）；臭氧殺菌更強但成本較高。'
  }
]

function notify() {
  emit('complete')
}

function selectPreset(p: 'brackish' | 'seawater') {
  feedPreset.value = p
  appliedAtm.value = p === 'seawater' ? 30 : 8
  notify()
}

function resetAll() {
  feedPreset.value = 'seawater'
  tempC.value = 24
  appliedAtm.value = 30
  selectedStep.value = 0
}
</script>

<template>
  <section
    id="sec-water-purification"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 8 · 海水淡化與淨水工程
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          逆滲透（RO）淡化、自來水五步驟與消毒副產物
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        label="重設預設值"
        @click="resetAll"
      />
    </div>

    <div class="rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 怎麼把 3.5% 的海水變成安全飲用水，又避開消毒副產物？
      </div>
      多數國家的飲用水含鹽標準不得超過 <strong>0.05%</strong>（約 500 ppm）。若直接把海水拿去蒸餾，光把 1 L 水從 25 °C 燒成水蒸氣就需要高達 <strong>2,571 kJ</strong> 的能量！現代淡化廠改用<strong>逆滲透（Reverse Osmosis, RO）</strong>，只需施加超過滲透壓（<code>π = ΔMRT</code>）的外壓，就能把水分子擠過半透膜；而在自來水廠中，加氯殺菌雖拯救了無數生命，卻也可能與水中殘留有機物生成<strong>三鹵甲烷（THMs）</strong>，考驗風險與效益的權衡。
    </div>

    <!-- Reverse Osmosis Simulator -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
        <svg viewBox="0 0 380 175" class="w-full h-auto max-w-full select-none" aria-label="逆滲透半透膜示意圖">
          <!-- Container -->
          <rect x="20" y="32" width="340" height="110" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="1.8" />
          <!-- Left salty water -->
          <rect x="22" y="34" width="166" height="106" rx="8" fill="var(--chem-svg-area-amber)" opacity="0.45" />
          <!-- Right fresh water -->
          <rect x="192" y="34" width="166" height="106" rx="8" fill="var(--chem-svg-area-teal)" opacity="0.4" />
          <!-- Semipermeable membrane -->
          <line x1="190" y1="32" x2="190" y2="142" stroke="#0f766e" stroke-width="4" stroke-dasharray="6 4" />

          <!-- Salt ions on left -->
          <g fill="#d97706">
            <circle cx="58" cy="60" r="6" />
            <circle cx="96" cy="112" r="6" />
            <circle cx="132" cy="70" r="6" />
            <circle cx="72" cy="100" r="5" />
            <circle cx="150" cy="118" r="6" />
            <circle cx="115" cy="90" r="5" />
          </g>
          <!-- Pure water droplets on right -->
          <g fill="#0284c7">
            <circle cx="240" cy="70" r="4" />
            <circle cx="280" cy="110" r="4" />
            <circle cx="315" cy="75" r="4" />
            <circle cx="260" cy="122" r="4" />
          </g>

          <!-- Flow arrow -->
          <g v-if="roStatus === 'reverse'">
            <line x1="150" y1="86" x2="230" y2="86" stroke="#059669" stroke-width="4" />
            <polygon points="236,86 222,78 222,94" fill="#059669" />
            <text x="190" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-emerald-text)">逆滲透：水分子淨向右流出淡化！</text>
          </g>
          <g v-else-if="roStatus === 'normal'">
            <line x1="230" y1="86" x2="150" y2="86" stroke="#e11d48" stroke-width="4" />
            <polygon points="144,86 158,78 158,94" fill="#e11d48" />
            <text x="190" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-rose-text)">壓力不足：發生自然正向滲透</text>
          </g>
          <g v-else>
            <text x="190" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">滲透平衡（P ≈ π）</text>
          </g>

          <text x="105" y="162" text-anchor="middle" font-size="10.5" fill="var(--chem-svg-text)">高鹽進水 ({{ feedMolarity }} M)</text>
          <text x="275" y="162" text-anchor="middle" font-size="10.5" fill="var(--chem-svg-text)">淡化出水 ({{ permeateMolarity }} M)</text>
        </svg>
      </div>

      <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
        <div class="flex flex-wrap gap-2">
          <UButton size="xs" :variant="feedPreset === 'seawater' ? 'solid' : 'soft'" color="primary" label="海水 (1.12 M 離子)" @click="selectPreset('seawater')" />
          <UButton size="xs" :variant="feedPreset === 'brackish' ? 'solid' : 'soft'" color="secondary" label="半鹹水 (0.265 M)" @click="selectPreset('brackish')" />
        </div>
        <div class="space-y-1">
          <div class="flex justify-between text-xs font-medium"><span>外加泵壓 P</span><span class="font-mono text-teal-700 dark:text-teal-400">{{ appliedAtm }} atm</span></div>
          <USlider v-model="appliedAtm" :min="0" :max="45" :step="0.5" color="primary" @update:model-value="notify" />
        </div>
        <div class="space-y-1">
          <div class="flex justify-between text-xs font-medium"><span>水溫 T</span><span class="font-mono">{{ tempC }} °C</span></div>
          <USlider v-model="tempC" :min="5" :max="40" :step="1" color="neutral" @update:model-value="notify" />
        </div>
        <div class="grid grid-cols-2 gap-2 text-xs">
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-2.5">
            <div class="text-slate-500 dark:text-stone-400">最低所需滲透壓 π</div>
            <div class="text-base font-bold font-mono text-amber-700 dark:text-amber-400">{{ minOsmoticAtm.toFixed(1) }} atm</div>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-2.5">
            <div class="text-slate-500 dark:text-stone-400">蒸餾 1 L 耗能</div>
            <div class="text-base font-bold font-mono text-rose-700 dark:text-rose-400">{{ distCost.totalKj.toFixed(0) }} kJ</div>
            <div class="text-xs text-slate-500 dark:text-stone-400">電費 ≈ \${{ distCost.costUsd.toFixed(3) }}/L</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 5-Step Municipal Water Treatment -->
    <div class="space-y-3">
      <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">自來水廠五步驟淨化流程（點擊檢視化學原理）</h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
        <button
          v-for="(st, idx) in treatmentSteps"
          :key="st.num"
          type="button"
          class="text-left rounded-xl border p-3 transition-colors cursor-pointer"
          :class="selectedStep === idx
            ? 'border-teal-500 bg-teal-50/70 dark:bg-teal-950/40'
            : 'border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/30 hover:bg-stone-100 dark:hover:bg-stone-800'"
          @click="selectedStep = idx; notify()"
        >
          <div class="text-xs font-bold text-teal-700 dark:text-teal-400">步驟 {{ st.num }}</div>
          <div class="text-xs sm:text-sm font-bold text-slate-900 dark:text-stone-100 mt-0.5">{{ st.title }}</div>
          <div class="text-xs text-slate-500 dark:text-stone-400 mt-0.5">{{ st.short }}</div>
        </button>
      </div>
      <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/40 dark:bg-teal-950/25 p-4 text-xs sm:text-sm text-slate-700 dark:text-stone-300">
        <strong>步驟 {{ treatmentSteps[selectedStep]!.num }} · {{ treatmentSteps[selectedStep]!.title }}：</strong>
        {{ treatmentSteps[selectedStep]!.detail }}
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
      <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-1.5 bg-white dark:bg-stone-900">
        <div class="font-bold text-slate-900 dark:text-stone-100">消毒副產物風險與權衡</div>
        <p class="text-slate-600 dark:text-stone-400 leading-relaxed">
          氯氣生成的 <code>HClO</code> 與水中溴離子反應產生 <code>HBrO</code>，與有機物反應形成<strong>三鹵甲烷（THMs：CHCl₃、CHCl₂Br、CHClBr₂、CHBr₃）</strong>，WHO 建議上限為 <strong>80 μg/L (80 ppb)</strong>。改用臭氧雖可減少 THMs，卻可能將 Br⁻ 氧化為具致癌風險的溴酸根（BrO₃⁻）。但相較霍亂與傷寒等水媒疾病，適度消毒的效益仍遠大於風險。
        </p>
      </div>
      <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-1.5 bg-white dark:bg-stone-900">
        <div class="font-bold text-slate-900 dark:text-stone-100">災區即時飲水：攜帶型濾水器（LifeStraw）</div>
        <p class="text-slate-600 dark:text-stone-400 leading-relaxed">
          四道物理＋化學關卡：<strong>100 μm 濾網</strong>攔除雜質 → <strong>15 μm 濾網</strong>濾除較大細菌團 → <strong>碘珠層</strong>殺滅細菌、病毒與寄生蟲 → <strong>活性碳層</strong>吸附碘味與殘餘寄生蟲。
        </p>
      </div>
    </div>
  </section>
</template>
