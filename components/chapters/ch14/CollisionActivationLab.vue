<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  boltzmannFractionAboveEa,
  reverseActivationEnergy,
  buildEnergyDistributionCurve,
  energyProfileCurve,
  formatSci
} from '~/utils/ch14Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeTab = ref<string>('profile')
const tabItems = [
  { label: '位向與位能剖面', value: 'profile', icon: 'i-lucide-mountain' },
  { label: '動能分布與溫度', value: 'dist', icon: 'i-lucide-activity' }
]

// ── Tab 1: Orientation & Energy Profile ──
const orientationOk = ref<boolean>(true)
const eaForward = ref<number>(75)
const deltaE = ref<number>(-20)

const eaReverse = computed(() => reverseActivationEnergy(eaForward.value, deltaE.value))
const thermalLabel = computed(() => {
  if (deltaE.value < 0) return '放熱反應（ΔE < 0）'
  if (deltaE.value > 0) return '吸熱反應（ΔE > 0）'
  return '等能反應（ΔE = 0）'
})

// SVG mapping for energy profile (viewBox 0 0 440 240)
const profPad = { left: 48, right: 24, top: 24, bottom: 34 }
const profW = 440 - profPad.left - profPad.right
const profH = 240 - profPad.top - profPad.bottom
const profMinY = -75
const profMaxY = 165

const pX = (x: number) => profPad.left + x * profW
const pY = (y: number) => profPad.top + (1 - (y - profMinY) / (profMaxY - profMinY)) * profH

const profilePath = computed(() => {
  const pts = energyProfileCurve(eaForward.value, deltaE.value, 72)
  return pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${pX(p.x).toFixed(1)} ${pY(p.y).toFixed(1)}`).join(' ')
})

// ── Tab 2: Maxwell-Boltzmann Energy Distribution ──
const tempLowK = ref<number>(300)
const tempHighK = ref<number>(320)
const eaDistKj = ref<number>(100)

const fLow = computed(() => boltzmannFractionAboveEa(eaDistKj.value, tempLowK.value))
const fHigh = computed(() => boltzmannFractionAboveEa(eaDistKj.value, tempHighK.value))
const fRatio = computed(() => (fLow.value > 0 ? fHigh.value / fLow.value : 0))

const maxEKj = 30
const dPad = { left: 46, right: 18, top: 20, bottom: 38 }
const dW = 440 - dPad.left - dPad.right
const dH = 230 - dPad.top - dPad.bottom
const lowCurve = computed(() => buildEnergyDistributionCurve(tempLowK.value, maxEKj, 70))
const highCurve = computed(() => buildEnergyDistributionCurve(tempHighK.value, maxEKj, 70))
const maxPdf = computed(() =>
  Math.max(
    ...lowCurve.value.map((p) => p.p),
    ...highCurve.value.map((p) => p.p),
    0.01
  )
)

const dx = (e: number) => dPad.left + (e / maxEKj) * dW
const dy = (p: number) => dPad.top + (1 - p / (maxPdf.value * 1.1)) * dH

const lowPath = computed(() =>
  lowCurve.value.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${dx(pt.e).toFixed(1)} ${dy(pt.p).toFixed(1)}`).join(' ')
)
const highPath = computed(() =>
  highCurve.value.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${dx(pt.e).toFixed(1)} ${dy(pt.p).toFixed(1)}`).join(' ')
)

// Visual threshold line placed proportionally inside the distribution for pedagogical clarity
const visualEaE = computed(() => Math.min(maxEKj - 2, Math.max(8, eaDistKj.value * 0.14)))

const highAreaPath = computed(() => {
  const th = visualEaE.value
  const tail = highCurve.value.filter((pt) => pt.e >= th)
  if (tail.length === 0) return ''
  const line = tail.map((pt) => `L ${dx(pt.e).toFixed(1)} ${dy(pt.p).toFixed(1)}`).join(' ')
  return `M ${dx(tail[0]!.e).toFixed(1)} ${dy(0).toFixed(1)} ${line} L ${dx(tail[tail.length - 1]!.e).toFixed(1)} ${dy(0).toFixed(1)} Z`
})

function resetDefaults() {
  orientationOk.value = true
  eaForward.value = 75
  deltaE.value = -20
  tempLowK.value = 300
  tempHighK.value = 320
  eaDistKj.value = 100
  emit('complete')
}
</script>

<template>
  <section
    id="sec-collision-activation"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="warning" variant="subtle" size="xs">微觀模型 · 碰撞與能障</UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-1">
          碰撞理論、活化能與分子動能分布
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
        背景故事 · 熱水裡瞬間更亮的螢光棒，以及每秒 100 億次碰撞
      </div>
      把兩根螢光棒分別放進熱水與冷水，熱水中的那根立刻發出強烈光芒。在常溫氣體中，每個分子每秒其實碰撞約 10<sup>10</sup> 次，但絕大多數只是無效彈開！就像推高爾夫球越過山坡才能進洞，分子必須同時具備<strong>正確的碰撞位向</strong>與跨越<strong>活化能（E<sub>a</sub>）</strong>的足夠動能，才會形成<strong>過渡態（Transition State）</strong>並順利反應。
    </div>

    <div class="mt-4">
      <UTabs v-model="activeTab" :items="tabItems" color="warning" @update:model-value="emit('complete')" />
    </div>

    <!-- Tab 1: Orientation & Energy Profile -->
    <div v-if="activeTab === 'profile'" class="mt-4 space-y-4">
      <!-- Orientation mini lab -->
      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-3 sm:p-4">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
          <div class="text-xs sm:text-sm font-bold text-slate-800 dark:text-stone-100">
            碰撞位向實驗：Cl + NOCl → NO + Cl<sub>2</sub>
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              size="xs"
              :color="orientationOk ? 'success' : 'neutral'"
              :variant="orientationOk ? 'solid' : 'soft'"
              @click="orientationOk = true; emit('complete')"
            >
              正確位向（Cl 撞 Cl）
            </UButton>
            <UButton
              size="xs"
              :color="!orientationOk ? 'error' : 'neutral'"
              :variant="!orientationOk ? 'solid' : 'soft'"
              @click="orientationOk = false; emit('complete')"
            >
              錯誤位向（Cl 撞 O）
            </UButton>
          </div>
        </div>

        <svg viewBox="0 0 440 88" class="w-full h-auto max-w-full select-none" role="img" aria-label="Cl與NOCl碰撞位向示意圖">
          <rect x="8" y="6" width="424" height="76" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid-slate)" stroke-width="1.2" />
          <!-- Left: before collision -->
          <text x="80" y="24" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">碰撞前</text>
          <circle cx="44" cy="52" r="10" fill="#16a34a" stroke="var(--chem-svg-point-stroke)" stroke-width="1.2" />
          <text x="44" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Cl</text>

          <g v-if="orientationOk">
            <circle cx="88" cy="52" r="10" fill="#16a34a" />
            <circle cx="106" cy="52" r="10" fill="#2563eb" />
            <circle cx="122" cy="40" r="9" fill="#e11d48" />
          </g>
          <g v-else>
            <circle cx="88" cy="52" r="9" fill="#e11d48" />
            <circle cx="106" cy="52" r="10" fill="#2563eb" />
            <circle cx="124" cy="52" r="10" fill="#16a34a" />
          </g>

          <!-- Arrow -->
          <text x="215" y="56" text-anchor="middle" font-size="16" font-weight="700" :fill="orientationOk ? '#059669' : '#e11d48'">
            {{ orientationOk ? '→ 有效反應！' : '→ 彈開無反應' }}
          </text>

          <!-- Right: after collision -->
          <text x="352" y="24" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">碰撞後</text>
          <g v-if="orientationOk">
            <circle cx="312" cy="52" r="10" fill="#16a34a" />
            <circle cx="328" cy="52" r="10" fill="#16a34a" />
            <text x="320" y="75" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-emerald-text)">Cl₂</text>
            <circle cx="372" cy="52" r="10" fill="#2563eb" />
            <circle cx="388" cy="52" r="9" fill="#e11d48" />
            <text x="380" y="75" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">NO</text>
          </g>
          <g v-else>
            <circle cx="304" cy="52" r="10" fill="#16a34a" />
            <circle cx="352" cy="52" r="9" fill="#e11d48" />
            <circle cx="370" cy="52" r="10" fill="#2563eb" />
            <circle cx="388" cy="52" r="10" fill="#16a34a" />
            <text x="352" y="75" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-rose-text)">無新鍵形成</text>
          </g>
        </svg>
      </div>

      <!-- Energy profile sliders + SVG -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <div class="lg:col-span-5 space-y-4 min-w-0">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-4">
            <div>
              <div class="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm mb-1.5">
                <span class="font-medium text-amber-700 dark:text-amber-400">正反應活化能 E<sub>a</sub></span>
                <UBadge color="warning" variant="subtle" size="xs">{{ eaForward }} kJ/mol</UBadge>
              </div>
              <USlider v-model="eaForward" :min="15" :max="155" :step="5" color="warning" @update:model-value="emit('complete')" />
            </div>

            <div>
              <div class="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm mb-1.5">
                <span class="font-medium text-teal-700 dark:text-teal-400">反應總能量變化 ΔE</span>
                <UBadge color="primary" variant="subtle" size="xs">{{ deltaE > 0 ? '+' : '' }}{{ deltaE }} kJ/mol</UBadge>
              </div>
              <USlider v-model="deltaE" :min="-60" :max="60" :step="5" color="primary" @update:model-value="emit('complete')" />
              <div class="mt-1 text-xs text-slate-500 dark:text-stone-400">{{ thermalLabel }}</div>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3">
              <div class="text-xs text-slate-500 dark:text-stone-400">正反應 E<sub>a</sub></div>
              <div class="text-lg font-bold text-amber-700 dark:text-amber-400 font-mono">{{ eaForward }} kJ/mol</div>
            </div>
            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3">
              <div class="text-xs text-slate-500 dark:text-stone-400">逆反應 E<sub>a,rev</sub></div>
              <div class="text-lg font-bold text-rose-700 dark:text-rose-400 font-mono">{{ eaReverse }} kJ/mol</div>
            </div>
          </div>

          <UAlert
            color="warning"
            variant="subtle"
            icon="i-lucide-triangle-alert"
            title="常見迷思破解"
            description="放熱反應（ΔE < 0）不一定比吸熱反應快！正反應快慢取決於「山坡有多高（Ea）」，而非終點比起點低多少（ΔE）。"
          />
        </div>

        <div class="lg:col-span-7 min-w-0">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
            <svg viewBox="0 0 440 240" class="w-full h-auto max-w-full select-none" role="img" aria-label="單步驟反應位能剖面圖">
              <!-- Axes -->
              <line :x1="profPad.left" :y1="240 - profPad.bottom" :x2="440 - profPad.right" :y2="240 - profPad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
              <line :x1="profPad.left" :y1="profPad.top" :x2="profPad.left" :y2="240 - profPad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
              <text :x="profPad.left + profW / 2" y="226" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">反應進程（Reaction Progress）</text>
              <text x="16" :y="profPad.top + profH / 2" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)" :transform="`rotate(-90 16 ${profPad.top + profH / 2})`">位能（kJ/mol）</text>

              <!-- Reference dashed line for reactant level -->
              <line :x1="profPad.left" :y1="pY(0)" :x2="440 - profPad.right" :y2="pY(0)" stroke="var(--chem-svg-muted)" stroke-width="1" stroke-dasharray="4 3" />

              <!-- Profile curve -->
              <path :d="profilePath" fill="none" stroke="#0d9488" stroke-width="2.8" />

              <!-- Transition state marker -->
              <circle :cx="pX(0.5)" :cy="pY(eaForward)" r="4.5" fill="#d97706" stroke="var(--chem-svg-point-stroke)" stroke-width="1.4" />
              <text :x="pX(0.5)" :y="pY(eaForward) - 10" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">過渡態（活化錯合物）</text>

              <!-- Ea arrow -->
              <line :x1="pX(0.42)" :y1="pY(0)" :x2="pX(0.42)" :y2="pY(eaForward)" stroke="#d97706" stroke-width="2" />
              <text :x="pX(0.40)" :y="(pY(0) + pY(eaForward)) / 2 + 4" text-anchor="end" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">
                Eₐ = {{ eaForward }}
              </text>

              <!-- Delta E arrow -->
              <line :x1="pX(0.84)" :y1="pY(0)" :x2="pX(0.84)" :y2="pY(deltaE)" stroke="#0d9488" stroke-width="2" />
              <text :x="pX(0.86)" :y="(pY(0) + pY(deltaE)) / 2 + 4" text-anchor="start" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">
                ΔE = {{ deltaE > 0 ? '+' : '' }}{{ deltaE }}
              </text>

              <!-- Reactants / Products labels -->
              <text :x="pX(0.06)" :y="pY(0) - 8" font-size="11" font-weight="600" fill="var(--chem-svg-text)">反應物</text>
              <text :x="pX(0.94)" :y="pY(deltaE) + 15" text-anchor="end" font-size="11" font-weight="600" fill="var(--chem-svg-text)">產物</text>
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Tab 2: Maxwell-Boltzmann Kinetic Energy Distribution -->
    <div v-else class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-4">
          <div>
            <div class="flex justify-between text-xs sm:text-sm mb-1">
              <span class="font-medium text-sky-700 dark:text-sky-400">低溫 T<sub>1</sub>（藍線）</span>
              <span class="font-mono font-bold">{{ tempLowK }} K</span>
            </div>
            <USlider v-model="tempLowK" :min="260" :max="350" :step="10" color="info" @update:model-value="emit('complete')" />
          </div>
          <div>
            <div class="flex justify-between text-xs sm:text-sm mb-1">
              <span class="font-medium text-rose-700 dark:text-rose-400">高溫 T<sub>2</sub>（紅線）</span>
              <span class="font-mono font-bold">{{ tempHighK }} K</span>
            </div>
            <USlider v-model="tempHighK" :min="280" :max="500" :step="10" color="error" @update:model-value="emit('complete')" />
          </div>
          <div>
            <div class="flex justify-between text-xs sm:text-sm mb-1">
              <span class="font-medium text-amber-700 dark:text-amber-400">活化能門檻 E<sub>a</sub></span>
              <span class="font-mono font-bold">{{ eaDistKj }} kJ/mol</span>
            </div>
            <USlider v-model="eaDistKj" :min="40" :max="160" :step="10" color="warning" @update:model-value="emit('complete')" />
          </div>
        </div>

        <div class="rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/50 dark:bg-emerald-950/35 p-3.5 space-y-1">
          <div class="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
            動能 ≥ E<sub>a</sub> 的分子比例：f = e<sup>−E<sub>a</sub>/RT</sup>
          </div>
          <div class="text-xs text-slate-700 dark:text-stone-300 font-mono">
            f(T₁ = {{ tempLowK }} K) = {{ formatSci(fLow, 2) }}<br>
            f(T₂ = {{ tempHighK }} K) = {{ formatSci(fHigh, 2) }}
          </div>
          <div class="text-sm font-bold text-rose-700 dark:text-rose-400 pt-1">
            比例倍率（T₂ / T₁）：{{ formatSci(fRatio, 2) }}×
          </div>
        </div>
      </div>

      <div class="lg:col-span-7 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 440 230" class="w-full h-auto max-w-full select-none" role="img" aria-label="雙溫度分子動能分布曲線與活化能門檻">
            <!-- Axes -->
            <line :x1="dPad.left" :y1="230 - dPad.bottom" :x2="440 - dPad.right" :y2="230 - dPad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line :x1="dPad.left" :y1="dPad.top" :x2="dPad.left" :y2="230 - dPad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <text :x="dPad.left + dW / 2" y="216" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">分子動能（Kinetic Energy）</text>
            <text x="16" :y="dPad.top + dH / 2" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)" :transform="`rotate(-90 16 ${dPad.top + dH / 2})`">分子比例</text>

            <!-- High T shaded tail above Ea -->
            <path :d="highAreaPath" fill="var(--chem-svg-area-rose)" opacity="0.75" />

            <!-- Curves -->
            <path :d="lowPath" fill="none" stroke="#0284c7" stroke-width="2.4" />
            <path :d="highPath" fill="none" stroke="#e11d48" stroke-width="2.4" />

            <!-- Ea line -->
            <line :x1="dx(visualEaE)" :y1="dPad.top" :x2="dx(visualEaE)" :y2="230 - dPad.bottom" stroke="#d97706" stroke-width="2" stroke-dasharray="5 3" />
            <text :x="dx(visualEaE) + 4" :y="dPad.top + 14" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">Eₐ 門檻</text>

            <!-- Legend -->
            <line x1="292" y1="30" x2="314" y2="30" stroke="#0284c7" stroke-width="2.5" />
            <text x="320" y="34" font-size="11" fill="var(--chem-svg-text)">較低溫 T₁ ({{ tempLowK }} K)</text>
            <line x1="292" y1="48" x2="314" y2="48" stroke="#e11d48" stroke-width="2.5" />
            <text x="320" y="52" font-size="11" fill="var(--chem-svg-text)">較高溫 T₂ ({{ tempHighK }} K)</text>
          </svg>
        </div>
        <p class="mt-2 text-xs text-slate-500 dark:text-stone-400">
          升溫會讓分布曲線向右展平，高能尾部面積（陰影處）呈現指數級增加——即使只升溫 20 K（300 K → 320 K），在 E<sub>a</sub> = 100 kJ/mol 下有效分子比例就暴增約 12 倍！
        </p>
      </div>
    </div>
  </section>
</template>
