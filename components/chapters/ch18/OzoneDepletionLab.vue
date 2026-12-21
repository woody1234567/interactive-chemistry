<script setup lang="ts">
import {
  OZONE_CL_K_298,
  calcOzoneDepletionRate,
  getOzoneConcentrationAtKm,
  getOzoneUvAbsorption
} from '~/utils/ch18Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const clLevel = ref(1.0) // × 10^-11 M
const o3Level = ref(5.0) // × 10^-9 M
const scenario = ref<'cfc' | 'hfc' | 'natural'>('cfc')

const depletionRate = computed(() =>
  calcOzoneDepletionRate(clLevel.value * 1e-11, o3Level.value * 1e-9)
)

const cyclesPerSecond = computed(() => {
  const o3M = o3Level.value * 1e-9
  return OZONE_CL_K_298 * o3M
})

function notify() {
  emit('complete')
}

function resetAll() {
  clLevel.value = 1.0
  o3Level.value = 5.0
  scenario.value = 'cfc'
}

// SVG: Ozone concentration vs altitude (0–70 km)
const ozoneAltToY = (km: number) => 175 - (km / 70) * 145
const ozoneConcToX = (val: number) => 48 + (Math.log10(Math.max(1e10, val)) - 10) / 3 * 130
const ozoneProfilePath = computed(() => {
  const pts: string[] = []
  for (let km = 0; km <= 70; km += 2) {
    const x = ozoneConcToX(getOzoneConcentrationAtKm(km))
    const y = ozoneAltToY(km)
    pts.push(`${km === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`)
  }
  return pts.join(' ')
})

// SVG: Ozone UV absorption cross section (200–300 nm)
const uvToX = (nm: number) => 225 + ((nm - 200) / 100) * 165
const uvAbsPath = computed(() => {
  const pts: string[] = []
  for (let nm = 200; nm <= 300; nm += 2) {
    const y = 175 - getOzoneUvAbsorption(nm) * 135
    pts.push(`${nm === 200 ? 'M' : 'L'} ${uvToX(nm).toFixed(1)} ${y.toFixed(1)}`)
  }
  return pts.join(' ')
})

const scenarioInfo = computed(() => {
  if (scenario.value === 'cfc') {
    return {
      title: '氟氯碳化物（CFCs，如 CF₂Cl₂）',
      badge: '高破壞風險',
      color: 'error' as const,
      desc: '化學性質穩定且難溶於水，無法被雨水沖刷，能長期漂升至平流層。遭 190–225 nm 紫外線斷裂較弱的 C–Cl 鍵後釋出 Cl 原子，催化分解大量 O₃。'
    }
  }
  if (scenario.value === 'hfc') {
    return {
      title: '氫氟碳化物（HFCs，如 CH₂FCF₃ / HFC-134a）',
      badge: '不破臭氧但具溫室效應',
      color: 'warning' as const,
      desc: '以 C–H 鍵取代 C–Cl 鍵，不含氯原子故不會催化破壞臭氧層，是《蒙特婁議定書》後的主流替代品；但缺點是屬於極強的溫室氣體。'
    }
  }
  return {
    title: '天然鹵素來源（如 CH₃Cl、CH₃Br）',
    badge: '占總量低於 1/3',
    color: 'neutral' as const,
    desc: '海洋會自然釋放少量溴甲烷與氯甲烷，但佔大氣中 Cl/Br 總量不到三分之一；火山噴出的 HCl 則易溶於水，大多在對流層就被雨水洗出。'
  }
})
</script>

<template>
  <section
    id="sec-ozone-depletion"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400">
          互動實驗 3 · 平流層臭氧層
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          臭氧循環與氯自由基催化破壞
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

    <div class="rounded-xl border-l-4 border-rose-400 bg-rose-50/50 dark:bg-rose-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300 mb-1">
        背景故事 · 為什麼「最安全的冷媒」反而害慘了南極上空的臭氧層？
      </div>
      臭氧（O₃）在 25 km 高空形成生命盾牌，專職攔截 240–310 nm 的有害紫外線。早期冷媒與噴霧劑大量採用氟氯碳化物（CFCs），正是看上它無毒、不燃、不反應的優點；卻沒想到這份「極致穩定」反而讓它逃過雨水沖刷，一路飄上平流層。一旦遇到高能紫外線，它釋出的單一氯原子（Cl）就像不知疲倦的剪刀，在催化循環中不斷剪碎 O₃！
    </div>

    <!-- Dual SVG: Ozone altitude profile + UV absorption -->
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
      <svg viewBox="0 0 420 205" class="w-full h-auto max-w-full select-none" aria-label="平流層臭氧高度分布與紫外線吸收光譜">
        <!-- Left panel: Altitude vs O3 -->
        <rect x="48" :y="ozoneAltToY(50)" width="130" :height="ozoneAltToY(10) - ozoneAltToY(50)" fill="var(--chem-svg-area-teal)" opacity="0.4" />
        <line x1="48" y1="30" x2="48" y2="175" stroke="var(--chem-svg-axis)" stroke-width="1.4" />
        <line x1="48" y1="175" x2="178" y2="175" stroke="var(--chem-svg-axis)" stroke-width="1.4" />
        <line x1="48" :y1="ozoneAltToY(25)" x2="178" :y2="ozoneAltToY(25)" stroke="var(--chem-svg-grid-slate)" stroke-dasharray="3 2" />
        <text x="113" y="18" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--chem-svg-text)">臭氧垂直分布</text>
        <text x="14" y="103" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)" transform="rotate(-90 14 103)">高度 (km)</text>
        <g v-for="km in [0, 25, 50, 70]" :key="km">
          <text x="43" :y="ozoneAltToY(km) + 3" text-anchor="end" font-size="10" fill="var(--chem-svg-muted)">{{ km }}</text>
        </g>
        <text x="113" y="191" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">濃度 (log₁₀ 分子/cm³)</text>
        <path :d="ozoneProfilePath" fill="none" stroke="#e11d48" stroke-width="2.4" />
        <text x="122" :y="ozoneAltToY(27)" font-size="10" font-weight="600" fill="var(--chem-svg-rose-text)">峰值 ~25 km</text>

        <!-- Right panel: UV absorption -->
        <rect x="225" y="30" width="165" height="145" fill="var(--chem-svg-area-amber)" opacity="0.25" />
        <line x1="225" y1="30" x2="225" y2="175" stroke="var(--chem-svg-axis)" stroke-width="1.4" />
        <line x1="225" y1="175" x2="390" y2="175" stroke="var(--chem-svg-axis)" stroke-width="1.4" />
        <text x="308" y="18" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--chem-svg-text)">O₃ 紫外線吸收光譜</text>
        <g v-for="nm in [200, 250, 300]" :key="nm">
          <text :x="uvToX(nm)" y="189" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">{{ nm }} nm</text>
        </g>
        <path :d="uvAbsPath" fill="var(--chem-svg-area-rose)" fill-opacity="0.45" stroke="#be123c" stroke-width="2.2" />
        <text :x="uvToX(254)" y="58" text-anchor="middle" font-size="10" font-weight="600" fill="var(--chem-svg-rose-text)">最強吸收 ~254 nm</text>
      </svg>
    </div>

    <!-- Cl Catalytic Kinetics Simulator -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
        <div class="text-sm font-bold text-slate-900 dark:text-stone-100">
          二級反應速率模擬：<code>Cl + O₃ → ClO + O₂</code>
        </div>
        <div class="text-xs text-slate-600 dark:text-stone-400">
          速率定律：<code>Rate = k[Cl][O₃]</code>，在 298 K 時 <code>k = 7.2 × 10⁹ M⁻¹ s⁻¹</code>
        </div>
        <div class="space-y-1.5">
          <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-stone-300">
            <span>自由氯濃度 [Cl] (× 10⁻¹¹ M)</span>
            <span class="font-mono text-rose-600 dark:text-rose-400">{{ clLevel.toFixed(1) }}</span>
          </div>
          <USlider v-model="clLevel" :min="0.1" :max="5.0" :step="0.1" color="error" @update:model-value="notify" />
        </div>
        <div class="space-y-1.5">
          <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-stone-300">
            <span>臭氧濃度 [O₃] (× 10⁻⁹ M)</span>
            <span class="font-mono text-teal-700 dark:text-teal-400">{{ o3Level.toFixed(1) }}</span>
          </div>
          <USlider v-model="o3Level" :min="0.5" :max="10.0" :step="0.5" color="primary" @update:model-value="notify" />
        </div>
        <div class="grid grid-cols-2 gap-3 pt-1">
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-2.5">
            <div class="text-xs text-slate-500 dark:text-stone-400">臭氧破壞速率</div>
            <div class="text-sm font-bold font-mono text-rose-700 dark:text-rose-400 mt-0.5">
              {{ depletionRate.toExponential(2) }} M/s
            </div>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-2.5">
            <div class="text-xs text-slate-500 dark:text-stone-400">單一 Cl 催化效率</div>
            <div class="text-sm font-bold font-mono text-amber-700 dark:text-amber-400 mt-0.5">
              ~{{ cyclesPerSecond.toFixed(1) }} 次/秒
            </div>
          </div>
        </div>
      </div>

      <!-- Catalytic cycle equations -->
      <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-2.5 bg-white dark:bg-stone-900">
        <div class="text-sm font-bold text-slate-900 dark:text-stone-100">氯原子催化循環淨反應</div>
        <div class="space-y-1.5 text-xs sm:text-sm font-mono bg-stone-50 dark:bg-stone-800/60 rounded-lg p-3 text-slate-800 dark:text-stone-200">
          <div>1) CF₂Cl₂ + hν → CF₂Cl + <span class="text-rose-600 dark:text-rose-400 font-bold">Cl</span></div>
          <div>2) 2 <span class="text-rose-600 dark:text-rose-400 font-bold">Cl</span> + 2 O₃ → 2 ClO + 2 O₂</div>
          <div>3) 2 ClO + hν → 2 <span class="text-rose-600 dark:text-rose-400 font-bold">Cl</span> + 2 O</div>
          <div>4) O + O → O₂</div>
          <div class="border-t border-stone-300 dark:border-stone-700 pt-1.5 font-bold text-teal-700 dark:text-teal-400">
            淨反應：2 O₃(g) —(Cl 催化)→ 3 O₂(g)
          </div>
        </div>
        <div class="text-xs text-slate-600 dark:text-stone-400">
          《蒙特婁議定書》（1987 簽署、1996 全面禁用多數 CFCs）讓臭氧破洞停止惡化，但由於舊排放分子擴散緩慢，科學家預估仍需數十年才能完全恢復。
        </div>
      </div>
    </div>

    <!-- CFC vs HFC vs Natural Switcher -->
    <div class="space-y-3">
      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :variant="scenario === 'cfc' ? 'solid' : 'soft'" color="error" label="CFCs（氟氯碳化物）" @click="scenario = 'cfc'; notify()" />
        <UButton size="xs" :variant="scenario === 'hfc' ? 'solid' : 'soft'" color="warning" label="HFCs（氫氟碳化物）" @click="scenario = 'hfc'; notify()" />
        <UButton size="xs" :variant="scenario === 'natural' ? 'solid' : 'soft'" color="neutral" label="天然鹵素來源" @click="scenario = 'natural'; notify()" />
      </div>
      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 flex flex-col sm:flex-row sm:items-start gap-3">
        <UBadge :color="scenarioInfo.color" variant="subtle" size="sm" class="shrink-0 self-start">
          {{ scenarioInfo.badge }}
        </UBadge>
        <div class="min-w-0">
          <div class="text-sm font-bold text-slate-900 dark:text-stone-100">{{ scenarioInfo.title }}</div>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-stone-400 mt-1">{{ scenarioInfo.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
