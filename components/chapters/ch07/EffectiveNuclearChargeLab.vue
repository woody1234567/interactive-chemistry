<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  PERIOD_2_3_ZEFF_DATA,
  calcSimpleZeff,
  calcSlaterZeff,
  generateRadialProbabilityCurves
} from '~/utils/ch07Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedZ = ref(11) // Default: Na (Z=11)
const activeView = ref('zeff')

const viewTabs = [
  { label: '有效核電荷與燈罩類比', value: 'zeff', icon: 'i-lucide-sun' },
  { label: '2s vs. 2p 穿透效應', value: 'radial', icon: 'i-lucide-waves' }
]

const currentEl = computed(() => {
  return PERIOD_2_3_ZEFF_DATA.find((e) => e.z === selectedZ.value) ?? PERIOD_2_3_ZEFF_DATA[8]!
})

const simpleZeff = computed(() => calcSimpleZeff(currentEl.value.z, currentEl.value.coreElectrons))
const slaterResult = computed(() =>
  calcSlaterZeff(
    currentEl.value.z,
    currentEl.value.sameShellElectrons,
    currentEl.value.nMinus1Electrons,
    currentEl.value.deeperElectrons
  )
)

// Chart for Period 2 & 3 Zeff
const svgW = 420
const svgH = 230
const pad = { left: 42, right: 18, top: 18, bottom: 34 }
const plotW = svgW - pad.left - pad.right
const plotH = svgH - pad.top - pad.bottom

function mapX(z: number): number {
  return pad.left + ((z - 3) / 15) * plotW
}

function mapY(val: number): number {
  return pad.top + plotH - (val / 9) * plotH
}

const simplePath = computed(() =>
  PERIOD_2_3_ZEFF_DATA.map((e, i) => `${i === 0 ? 'M' : 'L'} ${mapX(e.z).toFixed(1)} ${mapY(calcSimpleZeff(e.z, e.coreElectrons)).toFixed(1)}`).join(' ')
)

const slaterPath = computed(() =>
  PERIOD_2_3_ZEFF_DATA.map((e, i) => {
    const s = calcSlaterZeff(e.z, e.sameShellElectrons, e.nMinus1Electrons, e.deeperElectrons)
    return `${i === 0 ? 'M' : 'L'} ${mapX(e.z).toFixed(1)} ${mapY(s.zeff).toFixed(1)}`
  }).join(' ')
)

const advancedPath = computed(() =>
  PERIOD_2_3_ZEFF_DATA.map((e, i) => `${i === 0 ? 'M' : 'L'} ${mapX(e.z).toFixed(1)} ${mapY(e.advancedZeff).toFixed(1)}`).join(' ')
)

// Radial probability curves for 1s, 2s, 2p
const radialData = computed(() => generateRadialProbabilityCurves(750, 75))
const maxProb = 0.56

function mapRX(rPm: number): number {
  return pad.left + (rPm / 750) * plotW
}

function mapRY(p: number): number {
  return pad.top + plotH - (p / maxProb) * plotH
}

const path1s = computed(() =>
  radialData.value.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${mapRX(pt.rPm).toFixed(1)} ${mapRY(pt.p1s).toFixed(1)}`).join(' ')
)
const path2s = computed(() =>
  radialData.value.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${mapRX(pt.rPm).toFixed(1)} ${mapRY(pt.p2s).toFixed(1)}`).join(' ')
)
const path2p = computed(() =>
  radialData.value.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${mapRX(pt.rPm).toFixed(1)} ${mapRY(pt.p2p).toFixed(1)}`).join(' ')
)

function handleInteract() {
  emit('complete')
}

function resetDefaults() {
  selectedZ.value = 11
  activeView.value = 'zeff'
}
</script>

<template>
  <section
    id="sec-zeff"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div class="space-y-1">
        <div class="flex flex-wrap items-center gap-2">
          <UBadge color="primary" variant="subtle" size="sm">核心引擎 · 庫侖靜電力</UBadge>
          <UBadge color="secondary" variant="soft" size="sm">Zeff = Z − S</UBadge>
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          2. 有效核電荷（Effective Nuclear Charge）與遮蔽效應
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 燈泡與毛玻璃燈罩
      </div>
      多電子原子中，最外層的價電子一邊受到帶正電的原子核吸引，一邊又被內層電子排斥推開。想像原子核是一顆「燈泡」（質子數 Z 越高越亮），內層核心電子是包在外面的一層「毛玻璃燈罩」（遮蔽常數 S），而價電子是站在遠處的觀察者——觀察者實際感受到的亮度，就是被部分遮蔽後的<strong>有效核電荷（Z<sub>eff</sub> = Z − S）</strong>。這正是解開整個週期表所有規律的總鑰匙！
    </div>

    <UTabs v-model="activeView" :items="viewTabs" @update:model-value="handleInteract" />

    <div v-if="activeView === 'zeff'" class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <label for="zeff-slider" class="text-xs sm:text-sm font-semibold text-slate-800 dark:text-stone-200">
              選擇第 2～3 週期元素（Li → Ar）
            </label>
            <UBadge color="primary" variant="solid">
              {{ currentEl.symbol }}（{{ currentEl.nameZh }}，Z = {{ currentEl.z }}）
            </UBadge>
          </div>
          <input
            id="zeff-slider"
            v-model.number="selectedZ"
            type="range"
            min="3"
            max="18"
            step="1"
            class="chem-slider"
            @input="handleInteract"
          />
          <div class="flex flex-wrap gap-1.5">
            <UButton size="xs" variant="soft" color="neutral" @click="selectedZ = 3; handleInteract()">Li (3)</UButton>
            <UButton size="xs" variant="soft" color="neutral" @click="selectedZ = 9; handleInteract()">F (9)</UButton>
            <UButton size="xs" variant="soft" color="neutral" @click="selectedZ = 10; handleInteract()">Ne (10)</UButton>
            <UButton size="xs" variant="soft" color="neutral" @click="selectedZ = 11; handleInteract()">Na (11)</UButton>
            <UButton size="xs" variant="soft" color="neutral" @click="selectedZ = 17; handleInteract()">Cl (17)</UButton>
          </div>
          <div class="text-xs text-slate-600 dark:text-stone-400">
            電子組態：<span class="font-mono font-semibold text-slate-800 dark:text-stone-200">{{ currentEl.config }}</span>
            · 核心電子數：<strong>{{ currentEl.coreElectrons }}</strong>
          </div>
        </div>

        <!-- Lamp / Shell Analogy Visual -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3 sm:p-4 space-y-3">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-center">
            <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 p-2.5">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">簡易遮蔽（Z − 核心數）</div>
              <div class="text-base font-bold text-emerald-700 dark:text-emerald-300 mt-0.5">
                {{ simpleZeff.toFixed(1) }}+
              </div>
            </div>
            <div class="rounded-lg bg-stone-50 dark:bg-stone-800/60 p-2.5">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">史萊特規則（Slater）</div>
              <div class="text-base font-bold text-amber-700 dark:text-amber-300 mt-0.5">
                {{ slaterResult.zeff.toFixed(2) }}+
              </div>
              <div class="text-[11px] text-slate-500 dark:text-stone-400">S = {{ slaterResult.screening.toFixed(2) }}</div>
            </div>
            <div class="rounded-lg bg-teal-50/70 dark:bg-teal-950/40 p-2.5 border border-teal-200 dark:border-teal-800/60">
              <div class="text-[11px] text-teal-800 dark:text-teal-300">進階量子計算值</div>
              <div class="text-base font-bold text-teal-700 dark:text-teal-200 mt-0.5">
                {{ currentEl.advancedZeff.toFixed(2) }}+
              </div>
            </div>
          </div>

          <div class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
            <strong>史萊特規則拆解：</strong>同層其他價電子各貢獻 0.35（{{ currentEl.sameShellElectrons - 1 }} × 0.35）、次外層（n−1）各貢獻 0.85（{{ currentEl.nMinus1Electrons }} × 0.85）、更內層各貢獻 1.00（{{ currentEl.deeperElectrons }} × 1.00）。
          </div>
        </div>
      </div>

      <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4 space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span class="font-semibold text-slate-700 dark:text-stone-300">第 2～3 週期價電子有效核電荷（Z<sub>eff</sub>）變化</span>
          <div class="flex flex-wrap items-center gap-3">
            <span class="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300"><span class="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />簡易模型</span>
            <span class="inline-flex items-center gap-1 text-amber-700 dark:text-amber-300"><span class="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />Slater 規則</span>
            <span class="inline-flex items-center gap-1 text-teal-700 dark:text-teal-300"><span class="w-2.5 h-2.5 rounded-full bg-teal-600 inline-block" />進階計算</span>
          </div>
        </div>

        <svg :viewBox="`0 0 ${svgW} ${svgH}`" class="w-full h-auto max-w-full select-none">
          <line
            v-for="y in [2, 4, 6, 8]"
            :key="`zy-${y}`"
            :x1="pad.left"
            :x2="svgW - pad.right"
            :y1="mapY(y)"
            :y2="mapY(y)"
            stroke="var(--chem-svg-grid)"
            stroke-dasharray="3 3"
          />
          <!-- Period 2 -> 3 cliff highlight -->
          <rect
            :x="mapX(10)"
            :y="pad.top"
            :width="mapX(11) - mapX(10)"
            :height="plotH"
            fill="var(--chem-svg-area-rose)"
            opacity="0.45"
          />
          <text
            :x="(mapX(10) + mapX(11)) / 2"
            :y="pad.top + 13"
            text-anchor="middle"
            font-size="10"
            font-weight="700"
            fill="var(--chem-svg-rose-text)"
          >
            換層驟降
          </text>

          <!-- Axes -->
          <line :x1="pad.left" :x2="svgW - pad.right" :y1="svgH - pad.bottom" :y2="svgH - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
          <line :x1="pad.left" :x2="pad.left" :y1="pad.top" :y2="svgH - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />

          <!-- Curves -->
          <path :d="simplePath" fill="none" stroke="#10b981" stroke-width="2" stroke-dasharray="4 3" />
          <path :d="slaterPath" fill="none" stroke="#f59e0b" stroke-width="2.2" />
          <path :d="advancedPath" fill="none" stroke="#0d9488" stroke-width="2.6" />

          <!-- Selected element vertical marker -->
          <line
            :x1="mapX(currentEl.z)"
            :x2="mapX(currentEl.z)"
            :y1="pad.top"
            :y2="svgH - pad.bottom"
            stroke="#0d9488"
            stroke-dasharray="3 3"
            stroke-width="1.4"
          />
          <circle
            :cx="mapX(currentEl.z)"
            :cy="mapY(currentEl.advancedZeff)"
            r="6"
            fill="#0d9488"
            stroke="var(--chem-svg-point-stroke)"
            stroke-width="2"
          />
          <circle
            :cx="mapX(currentEl.z)"
            :cy="mapY(slaterResult.zeff)"
            r="4.5"
            fill="#f59e0b"
            stroke="var(--chem-svg-point-stroke)"
            stroke-width="1.5"
          />

          <!-- X labels -->
          <text
            v-for="e in PERIOD_2_3_ZEFF_DATA"
            :key="e.symbol"
            :x="mapX(e.z)"
            :y="svgH - pad.bottom + 14"
            text-anchor="middle"
            font-size="10"
            :font-weight="e.z === selectedZ ? '700' : '400'"
            :fill="e.z === selectedZ ? 'var(--chem-svg-teal-text)' : 'var(--chem-svg-muted)'"
          >
            {{ e.symbol }}
          </text>
          <!-- Y labels -->
          <text
            v-for="y in [0, 2, 4, 6, 8]"
            :key="`zyl-${y}`"
            :x="pad.left - 8"
            :y="mapY(y) + 4"
            text-anchor="end"
            font-size="11"
            fill="var(--chem-svg-muted)"
          >
            {{ y }}
          </text>
          <text :x="pad.left + plotW / 2" :y="svgH - 4" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">
            元素（原子序 Z = 3 → 18）
          </text>
        </svg>

        <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
          <strong>關鍵趨勢：</strong>同週期由左到右，核心電子不變而質子數增加，故 Z<sub>eff</sub> 穩定上升；從 Ne（Z=10）跨到 Na（Z=11）時新增一層 8 顆核心電子作為「厚燈罩」，使 Z<sub>eff</sub> 出現劇烈驟降。
        </p>
      </div>
    </div>

    <!-- Tab 2: Radial Probability Penetration -->
    <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <div class="lg:col-span-5 space-y-3 min-w-0">
        <UAlert
          color="secondary"
          variant="soft"
          icon="i-lucide-sparkles"
          title="為什麼同在 n = 2 層，2s 能量比 2p 低？"
          description="觀察右圖距原子核 50 pm 以內的區域：1s 核心電子像毛玻璃燈罩擋在最內層，但 2s 軌域的徑向機率分布有一個「小內峰」能穿透到 1s 層裡面靠近原子核，而 2p 軌域沒有！因此 2s 感受到較大的有效核電荷，能量更低（ns < np < nd）。"
        />
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-3.5 text-xs sm:text-sm space-y-2 text-slate-700 dark:text-stone-300">
          <div class="font-semibold">各軌域穿透能力比較：</div>
          <div class="flex flex-wrap gap-2">
            <UBadge color="primary" variant="subtle">1s：最靠近原子核（主要遮蔽層）</UBadge>
            <UBadge color="error" variant="subtle">2s：有內峰穿透 1s，受核引力較強</UBadge>
            <UBadge color="secondary" variant="subtle">2p：無內峰，被 1s 遮蔽較多</UBadge>
          </div>
        </div>
      </div>

      <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
          <span class="font-semibold text-slate-700 dark:text-stone-300">1s、2s、2p 軌域徑向機率分布比較</span>
          <div class="flex flex-wrap items-center gap-3">
            <span class="text-teal-700 dark:text-teal-300 font-semibold">— 1s</span>
            <span class="text-rose-700 dark:text-rose-300 font-semibold">— 2s</span>
            <span class="text-amber-700 dark:text-amber-300 font-semibold">— 2p</span>
          </div>
        </div>
        <svg :viewBox="`0 0 ${svgW} ${svgH}`" class="w-full h-auto max-w-full select-none">
          <!-- Penetration highlight region 0..60 pm -->
          <rect
            :x="mapRX(0)"
            :y="pad.top"
            :width="mapRX(60) - mapRX(0)"
            :height="plotH"
            fill="var(--chem-svg-area-rose)"
            opacity="0.45"
          />
          <text :x="mapRX(30) + 42" :y="pad.top + 14" font-size="10" font-weight="700" fill="var(--chem-svg-rose-text)">
            2s 內峰穿透區（&lt; 60 pm）
          </text>

          <line :x1="pad.left" :x2="svgW - pad.right" :y1="svgH - pad.bottom" :y2="svgH - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
          <line :x1="pad.left" :x2="pad.left" :y1="pad.top" :y2="svgH - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />

          <path :d="path1s" fill="none" stroke="#0d9488" stroke-width="2.4" />
          <path :d="path2s" fill="none" stroke="#e11d48" stroke-width="2.4" />
          <path :d="path2p" fill="none" stroke="#d97706" stroke-width="2.4" stroke-dasharray="5 3" />

          <text
            v-for="r in [0, 150, 300, 450, 600, 750]"
            :key="`rx-${r}`"
            :x="mapRX(r)"
            :y="svgH - pad.bottom + 15"
            text-anchor="middle"
            font-size="11"
            fill="var(--chem-svg-muted)"
          >
            {{ r }}
          </text>
          <text :x="pad.left + plotW / 2" :y="svgH - 4" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">
            距原子核距離（pm）
          </text>
          <text
            :x="14"
            :y="pad.top + plotH / 2"
            text-anchor="middle"
            font-size="11"
            font-weight="600"
            fill="var(--chem-svg-text)"
            :transform="`rotate(-90, 14, ${pad.top + plotH / 2})`"
          >
            徑向機率
          </text>
        </svg>
      </div>
    </div>
  </section>
</template>
