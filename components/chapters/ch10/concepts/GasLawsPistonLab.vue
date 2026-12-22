<script setup lang="ts">
import { computed, ref } from 'vue'
import { avogadroVolume, boyleVolume, gasCelsiusToKelvin, charlesVolume, STP_MOLAR_VOLUME_L } from '~/utils/ch10Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeLaw = ref<'boyle' | 'charles' | 'avogadro'>('boyle')
const lawTabs = [
  { label: '波以耳定律 (P–V)', value: 'boyle' },
  { label: '查理定律 (V–T)', value: 'charles' },
  { label: '亞佛加厥定律 (V–n)', value: 'avogadro' }
]

// Boyle: P (0.5 to 4.0 atm), fixed n*R*T so at P=1 atm, V=2.0 L
const boyleP = ref(1.0)
const boyleShowInverse = ref(false)
const boyleV = computed(() => boyleVolume(1.0, 2.0, boyleP.value))

// Charles: T (-150 to 250 C), at 0 C (273.15 K), V = 22.4 L
const charlesTC = ref(25)
const charlesTK = computed(() => gasCelsiusToKelvin(charlesTC.value))
const charlesV = computed(() => charlesVolume(22.414, 273.15, charlesTK.value))

// Avogadro: n (0.5 to 2.5 mol) at STP -> V = 22.414 * n
const avoN = ref(1.0)
const avoV = computed(() => avogadroVolume(STP_MOLAR_VOLUME_L, 1.0, avoN.value))

// Piston fill ratio (0.15 to 0.92)
const pistonRatio = computed(() => {
  if (activeLaw.value === 'boyle') return Math.max(0.15, Math.min(0.92, boyleV.value / 4.2))
  if (activeLaw.value === 'charles') return Math.max(0.15, Math.min(0.92, charlesV.value / 45))
  return Math.max(0.15, Math.min(0.92, avoV.value / 58))
})

const pistonTopY = computed(() => 205 - pistonRatio.value * 160)

// Particle count inside cylinder
const visibleParticles = computed(() => {
  const count = activeLaw.value === 'avogadro' ? Math.round(avoN.value * 8) : 10
  return Array.from({ length: count }, (_, i) => {
    const col = i % 4
    const row = Math.floor(i / 4)
    const rows = Math.max(1, Math.ceil(count / 4))
    const x = 52 + col * 32 + (row % 2 === 1 ? 10 : 0)
    const yFrac = (row + 0.5) / rows
    const y = pistonTopY.value + 14 + yFrac * (196 - pistonTopY.value - 18)
    return { x, y }
  })
})

// Boyle curve path (V vs P or V vs 1/P)
const boyleCurvePath = computed(() => {
  const pts: string[] = []
  if (!boyleShowInverse.value) {
    for (let i = 0; i <= 50; i++) {
      const p = 0.5 + (3.5 * i) / 50
      const v = 2.0 / p
      const x = 44 + (p / 4.2) * 230
      const y = 195 - (v / 4.2) * 160
      pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`)
    }
  } else {
    for (let i = 0; i <= 30; i++) {
      const invP = 0.25 + (1.75 * i) / 30
      const v = 2.0 * invP
      const x = 44 + (invP / 2.1) * 230
      const y = 195 - (v / 4.2) * 160
      pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`)
    }
  }
  return pts.join(' ')
})

const boyleMarker = computed(() => {
  const xVal = boyleShowInverse.value ? 1 / boyleP.value : boyleP.value
  const xMax = boyleShowInverse.value ? 2.1 : 4.2
  return {
    x: 44 + (xVal / xMax) * 230,
    y: 195 - (boyleV.value / 4.2) * 160
  }
})

// Charles line coords (-273.15 C to 250 C)
function charlesX(tC: number) {
  return 44 + ((tC + 300) / 580) * 230
}
function charlesY(vL: number) {
  return 195 - (vL / 46) * 160
}

function resetDefaults() {
  boyleP.value = 1.0
  boyleShowInverse.value = false
  charlesTC.value = 25
  avoN.value = 1.0
}
</script>

<template>
  <section
    id="sec-gas-laws"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 巨觀狀態變數關係
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          三大基礎氣體定律：波以耳、查理與亞佛加厥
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

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 從熱氣球升空到每一次呼吸
      </div>
      1783 年蒙哥菲兄弟點燃熱空氣讓熱氣球升空；而我們每吸一口氣時，橫膈膜下降使肺部體積變大、肺內氣壓下降，外界大氣便自然把空氣壓進肺裡。描述氣體狀態需要四個變數：壓力（P）、體積（V）、溫度（T）與莫耳數（n）。當我們固定其中兩個變數，就能觀察另外兩個變數之間簡潔的數學規律。
    </div>

    <div class="mt-5">
      <UTabs
        v-model="activeLaw"
        :items="lawTabs"
        @update:model-value="emit('complete')"
      />
    </div>

    <div class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <!-- Left: Movable Piston Cylinder -->
      <div class="lg:col-span-5 min-w-0 flex flex-col gap-3">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg
            viewBox="0 0 220 230"
            class="w-full h-auto max-w-[240px] mx-auto lg:max-w-none select-none"
            role="img"
            aria-label="可動活塞氣缸動態模擬"
          >
            <!-- Cylinder body -->
            <rect
              x="32"
              y="32"
              width="156"
              height="174"
              rx="6"
              fill="var(--chem-svg-surface)"
              stroke="var(--chem-svg-axis)"
              stroke-width="2.5"
            />
            <!-- Piston rod & plate -->
            <rect x="104" y="6" width="12" :height="pistonTopY - 6" fill="var(--chem-svg-muted-slate)" />
            <rect x="34" :y="pistonTopY - 10" width="152" height="11" rx="2" fill="#0d9488" />

            <!-- Gas particles -->
            <circle
              v-for="(pt, idx) in visibleParticles"
              :key="idx"
              :cx="pt.x"
              :cy="pt.y"
              r="5"
              :fill="activeLaw === 'charles' && charlesTC > 80 ? '#ea580c' : '#0d9488'"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="1.2"
            />

            <!-- Flame / Ice indicator for Charles law -->
            <text
              v-if="activeLaw === 'charles'"
              x="110"
              y="222"
              text-anchor="middle"
              font-size="11"
              font-weight="600"
              :fill="charlesTC >= 50 ? 'var(--chem-svg-rose-text)' : charlesTC < 0 ? 'var(--chem-svg-sky-text)' : 'var(--chem-svg-muted)'"
            >
              {{ charlesTC >= 50 ? '加熱中：氣體膨脹推升活塞' : charlesTC < 0 ? '降溫中：氣體收縮活塞下降' : '室溫定壓狀態' }}
            </text>
            <text
              v-else-if="activeLaw === 'boyle'"
              x="110"
              y="222"
              text-anchor="middle"
              font-size="11"
              fill="var(--chem-svg-muted)"
            >
              定溫定莫耳數：P × V = {{ (boyleP * boyleV).toFixed(2) }} L·atm
            </text>
            <text
              v-else
              x="110"
              y="222"
              text-anchor="middle"
              font-size="11"
              fill="var(--chem-svg-muted)"
            >
              定溫定壓（STP）：V / n = 22.41 L/mol
            </text>
          </svg>
        </div>

        <!-- Sliders per law -->
        <div
          v-if="activeLaw === 'boyle'"
          class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-3.5 space-y-2.5"
        >
          <div class="flex flex-wrap justify-between gap-2 text-xs sm:text-sm">
            <span class="text-slate-700 dark:text-stone-300">外加壓力（P）</span>
            <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ boyleP.toFixed(2) }} atm</span>
          </div>
          <input
            v-model.number="boyleP"
            type="range"
            min="0.5"
            max="4.0"
            step="0.1"
            class="chem-slider"
            @input="emit('complete')"
          >
          <div class="flex items-center justify-between text-xs text-slate-600 dark:text-stone-400">
            <span>對應體積 V：</span>
            <span class="font-mono font-bold text-slate-900 dark:text-stone-100">{{ boyleV.toFixed(2) }} L</span>
          </div>
        </div>

        <div
          v-else-if="activeLaw === 'charles'"
          class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-3.5 space-y-2.5"
        >
          <div class="flex flex-wrap justify-between gap-2 text-xs sm:text-sm">
            <span class="text-slate-700 dark:text-stone-300">氣體溫度（T）</span>
            <span class="font-mono font-bold text-amber-700 dark:text-amber-300">
              {{ charlesTC }} °C（{{ charlesTK.toFixed(1) }} K）
            </span>
          </div>
          <input
            v-model.number="charlesTC"
            type="range"
            min="-150"
            max="250"
            step="5"
            class="chem-slider-amber"
            @input="emit('complete')"
          >
          <div class="flex items-center justify-between text-xs text-slate-600 dark:text-stone-400">
            <span>對應體積 V（1 mol, 1 atm）：</span>
            <span class="font-mono font-bold text-slate-900 dark:text-stone-100">{{ charlesV.toFixed(2) }} L</span>
          </div>
        </div>

        <div
          v-else
          class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-3.5 space-y-2.5"
        >
          <div class="flex flex-wrap justify-between gap-2 text-xs sm:text-sm">
            <span class="text-slate-700 dark:text-stone-300">氣體莫耳數（n）</span>
            <span class="font-mono font-bold text-emerald-700 dark:text-emerald-300">{{ avoN.toFixed(2) }} mol</span>
          </div>
          <input
            v-model.number="avoN"
            type="range"
            min="0.5"
            max="2.5"
            step="0.1"
            class="chem-slider-emerald"
            @input="emit('complete')"
          >
          <div class="flex items-center justify-between text-xs text-slate-600 dark:text-stone-400">
            <span>STP 體積 V：</span>
            <span class="font-mono font-bold text-slate-900 dark:text-stone-100">{{ avoV.toFixed(2) }} L</span>
          </div>
        </div>
      </div>

      <!-- Right: Dynamic Law Plot / Avogadro Comparison -->
      <div class="lg:col-span-7 min-w-0 flex flex-col gap-3">
        <!-- Boyle Plot -->
        <template v-if="activeLaw === 'boyle'">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-semibold text-slate-700 dark:text-stone-300">
              波以耳定律函數圖形（定溫、定莫耳數）
            </span>
            <UButton
              size="xs"
              variant="soft"
              color="primary"
              @click="boyleShowInverse = !boyleShowInverse; emit('complete')"
            >
              {{ boyleShowInverse ? '切換回 V 對 P（雙曲線）' : '切換為 V 對 1/P（直線驗證）' }}
            </UButton>
          </div>
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
            <svg viewBox="0 0 300 225" class="w-full h-auto max-w-full select-none">
              <line x1="44" y1="25" x2="44" y2="195" stroke="var(--chem-svg-axis)" stroke-width="1.8" />
              <line x1="44" y1="195" x2="282" y2="195" stroke="var(--chem-svg-axis)" stroke-width="1.8" />
              <!-- Grid lines -->
              <line v-for="v in [1, 2, 3, 4]" :key="v" x1="44" :y1="195 - (v / 4.2) * 160" x2="280" :y2="195 - (v / 4.2) * 160" stroke="var(--chem-svg-grid)" stroke-dasharray="3 3" />
              <text x="16" y="110" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)" transform="rotate(-90 16 110)">
                體積 V (L)
              </text>
              <text x="165" y="217" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)">
                {{ boyleShowInverse ? '壓力倒數 1/P (atm⁻¹)' : '壓力 P (atm)' }}
              </text>
              <path :d="boyleCurvePath" fill="none" stroke="#0d9488" stroke-width="2.5" />
              <circle
                :cx="boyleMarker.x"
                :cy="boyleMarker.y"
                r="6"
                fill="#d97706"
                stroke="var(--chem-svg-point-stroke)"
                stroke-width="2"
              />
            </svg>
          </div>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-stone-300 leading-relaxed">
            <strong>波以耳定律（Boyle's Law）</strong>：定溫下，固定量氣體的體積與壓力成反比（P₁V₁ = P₂V₂）。把橫軸改畫成 1/P 時，雙曲線會拉直成通過原點的斜直線！
          </p>
        </template>

        <!-- Charles Plot -->
        <template v-else-if="activeLaw === 'charles'">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
            <svg viewBox="0 0 300 225" class="w-full h-auto max-w-full select-none">
              <line :x1="charlesX(0)" y1="25" :x2="charlesX(0)" y2="195" stroke="var(--chem-svg-grid-slate)" stroke-width="1.5" />
              <line x1="44" y1="25" x2="44" y2="195" stroke="var(--chem-svg-axis)" stroke-width="1.8" />
              <line x1="44" y1="195" x2="282" y2="195" stroke="var(--chem-svg-axis)" stroke-width="1.8" />

              <!-- Extrapolated dashed line to -273.15 C -->
              <line
                :x1="charlesX(-273.15)"
                :y1="charlesY(0)"
                :x2="charlesX(-150)"
                :y2="charlesY(charlesVolume(22.414, 273.15, gasCelsiusToKelvin(-150)))"
                stroke="#dc2626"
                stroke-width="2"
                stroke-dasharray="4 4"
              />
              <!-- Measured solid line -->
              <line
                :x1="charlesX(-150)"
                :y1="charlesY(charlesVolume(22.414, 273.15, gasCelsiusToKelvin(-150)))"
                :x2="charlesX(250)"
                :y2="charlesY(charlesVolume(22.414, 273.15, gasCelsiusToKelvin(250)))"
                stroke="#d97706"
                stroke-width="2.5"
              />

              <!-- Absolute zero marker -->
              <circle :cx="charlesX(-273.15)" :cy="charlesY(0)" r="4.5" fill="#dc2626" />
              <text :x="charlesX(-273.15) + 4" y="185" font-size="10.5" font-weight="700" fill="var(--chem-svg-rose-text)">
                -273.15 °C (0 K)
              </text>

              <!-- Current point -->
              <circle
                :cx="charlesX(charlesTC)"
                :cy="charlesY(charlesV)"
                r="6"
                fill="#0d9488"
                stroke="var(--chem-svg-point-stroke)"
                stroke-width="2"
              />

              <text x="16" y="110" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)" transform="rotate(-90 16 110)">
                體積 V (L)
              </text>
              <text x="165" y="217" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)">
                溫度 T (°C) — 外推交點即為絕對零度
              </text>
            </svg>
          </div>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-stone-300 leading-relaxed">
            <strong>查理定律（Charles's Law）</strong>：定壓下，氣體體積與<strong>絕對溫度（Kelvin, T(K) = T(°C) + 273.15）</strong>成正比（V₁/T₁ = V₂/T₂）。注意：氣體計算中溫度務必換算成絕對溫度 K，不可直接用攝氏度相除！
          </p>
        </template>

        <!-- Avogadro Comparison Cards -->
        <template v-else>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div
              v-for="sample in [
                { formula: 'He', name: '氦氣', mm: 4.003, color: 'text-sky-700 dark:text-sky-300' },
                { formula: 'N₂', name: '氮氣', mm: 28.014, color: 'text-teal-700 dark:text-teal-300' },
                { formula: 'CH₄', name: '甲烷', mm: 16.04, color: 'text-amber-700 dark:text-amber-300' }
              ]"
              :key="sample.formula"
              class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-3.5 space-y-1.5"
            >
              <div class="flex items-center justify-between">
                <span :class="['font-mono text-base font-bold', sample.color]">{{ sample.formula }}</span>
                <span class="text-xs text-slate-500 dark:text-stone-400">{{ sample.name }}</span>
              </div>
              <div class="text-xs text-slate-600 dark:text-stone-300">
                體積：<span class="font-mono font-semibold">{{ avoV.toFixed(1) }} L</span>
              </div>
              <div class="text-xs text-slate-600 dark:text-stone-300">
                分子數：<span class="font-mono font-semibold">{{ (avoN * 6.022).toFixed(2) }} × 10²³</span>
              </div>
              <div class="text-xs text-slate-700 dark:text-stone-200 pt-1 border-t border-stone-200 dark:border-stone-700">
                氣體質量：<span class="font-mono font-bold">{{ (avoN * sample.mm).toFixed(2) }} g</span>
              </div>
            </div>
          </div>
          <UAlert
            color="success"
            variant="soft"
            icon="i-lucide-equal"
            title="亞佛加厥假說（Avogadro's Hypothesis）"
            description="同溫同壓下，相同體積的任何理想氣體含有相同數目的分子（相同莫耳數），但因分子本身的莫耳質量不同，三瓶氣體的總質量截然不同！"
          />
        </template>
      </div>
    </div>
  </section>
</template>
