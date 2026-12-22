<script setup lang="ts">
import {
  BALMER_VISIBLE_LINES,
  bohrEnergyLevelJ,
  bohrOrbitRadiusPm,
  bohrTransition,
  formatScientific
} from '~/utils/ch06Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const ni = ref<number>(3)
const nf = ref<number>(2)

const levels = [1, 2, 3, 4, 5, 6] as const

const transition = computed(() => bohrTransition(ni.value, nf.value))

// Map energy level n (1..6, Infinity) to y coordinate in SVG (24..216)
function energyY(n: number): number {
  const e = bohrEnergyLevelJ(n)
  // e ranges from -2.18e-18 (n=1) to 0 (n=Inf)
  const norm = (e - -2.18e-18) / 2.18e-18 // 0 at n=1, 1 at n=Inf
  return 216 - norm * 188
}

function selectTransition(fromN: number, toN: number) {
  ni.value = fromN
  nf.value = toN
  emit('complete')
}

function resetDefaults() {
  ni.value = 3
  nf.value = 2
}

const presetTransitions = [
  { label: 'n=3 → n=2（巴耳末紅光 656 nm）', ni: 3, nf: 2 },
  { label: 'n=4 → n=2（巴耳末藍綠 486 nm）', ni: 4, nf: 2 },
  { label: 'n=5 → n=2（巴耳末藍光 434 nm）', ni: 5, nf: 2 },
  { label: 'n=3 → n=1（萊曼紫外 103 nm）', ni: 3, nf: 1 },
  { label: 'n=1 → n=2（吸收紫外光子）', ni: 1, nf: 2 },
  { label: 'n=4 → n=3（帕申紅外 1875 nm）', ni: 4, nf: 3 }
]
</script>

<template>
  <section
    id="sec-bohr-model"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 線狀光譜與波耳模型
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          氫原子線狀光譜與波耳能階躍遷（Line Spectra & Bohr Model）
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
        背景故事 · 霓虹燈與星光裡的「元素指紋」
      </div>
      陽光穿過三稜鏡會展開成無間斷的彩虹，稱為<strong>連續光譜（Continuous Spectrum）</strong>；但當我們對氫氣或氖氣放電管通入高壓電，光線經過稜鏡卻只會出現幾條孤立的彩色細線，稱為<strong>線狀光譜（Line Spectrum）</strong>。1913 年，波耳大膽假設氫原子裡的電子只能待在特定允許的能階 <span class="font-mono font-semibold">Eₙ = (−2.18 × 10⁻¹⁸ J)(1/n²)</span> 上（<span class="font-mono">n = 1</span> 為最穩定的<strong>基態 / Ground State</strong>，<span class="font-mono">n ≥ 2</span> 為<strong>激發態 / Excited State</strong>）。只有當電子在不同能階間「跳躍」時，才會吸收或放出能量恰等於能階差 <span class="font-mono">ΔE</span> 的光子！
    </div>

    <!-- Quick presets -->
    <div class="mt-4">
      <div class="text-xs font-semibold text-slate-600 dark:text-stone-400 mb-2">
        快速體驗經典躍遷：
      </div>
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="p in presetTransitions"
          :key="p.label"
          size="xs"
          :color="ni === p.ni && nf === p.nf ? 'primary' : 'neutral'"
          :variant="ni === p.ni && nf === p.nf ? 'solid' : 'soft'"
          @click="selectTransition(p.ni, p.nf)"
        >
          {{ p.label }}
        </UButton>
      </div>
    </div>

    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <!-- Left controls + transition readouts -->
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/40 p-4 space-y-4">
          <div>
            <div class="text-xs font-bold text-slate-700 dark:text-stone-200 mb-2">
              起始能階 nᵢ（目前：nᵢ = {{ ni }}，半徑 {{ Math.round(bohrOrbitRadiusPm(ni)) }} pm）
            </div>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                v-for="lv in levels"
                :key="`ni-${lv}`"
                size="xs"
                :color="ni === lv ? 'primary' : 'neutral'"
                :variant="ni === lv ? 'solid' : 'outline'"
                @click="selectTransition(lv, nf)"
              >
                n = {{ lv }}
              </UButton>
            </div>
          </div>

          <div>
            <div class="text-xs font-bold text-slate-700 dark:text-stone-200 mb-2">
              終點能階 n_f（目前：n_f = {{ nf }}，半徑 {{ Math.round(bohrOrbitRadiusPm(nf)) }} pm）
            </div>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                v-for="lv in levels"
                :key="`nf-${lv}`"
                size="xs"
                :color="nf === lv ? 'secondary' : 'neutral'"
                :variant="nf === lv ? 'solid' : 'outline'"
                @click="selectTransition(ni, lv)"
              >
                n = {{ lv }}
              </UButton>
            </div>
          </div>
        </div>

        <UAlert
          v-if="transition.type === 'none'"
          color="neutral"
          variant="subtle"
          icon="i-lucide-info"
          title="尚未發生躍遷（nᵢ = n_f）"
          description="請選擇不同的起始與終點能階，觀察吸收光子（往上跳）或放出光子（往下掉）的差別。"
        />

        <div v-else class="space-y-3">
          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-3">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">能量變化 ΔE = E_f − Eᵢ</div>
              <div
                class="mt-1 text-sm font-bold font-mono"
                :class="transition.type === 'emission' ? 'text-rose-600 dark:text-rose-400' : 'text-teal-700 dark:text-teal-300'"
              >
                {{ transition.deltaEJ > 0 ? '+' : '' }}{{ formatScientific(transition.deltaEJ, 3) }} J
              </div>
              <div class="text-[11px] text-slate-500 dark:text-stone-400">
                {{ transition.type === 'emission' ? '放出光子 (Emission)' : '吸收光子 (Absorption)' }}
              </div>
            </div>

            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-3">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">光子波長 λ</div>
              <div class="mt-1 text-sm font-bold font-mono text-slate-900 dark:text-stone-100">
                {{ transition.wavelengthNm < 2000 ? `${transition.wavelengthNm.toFixed(1)} nm` : `${(transition.wavelengthNm / 1000).toFixed(2)} μm` }}
              </div>
              <div class="text-[11px] text-slate-500 dark:text-stone-400">
                {{ transition.emRegion.nameZh }}（{{ transition.emRegion.nameEn }}）
              </div>
            </div>
          </div>

          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-3 text-xs text-slate-700 dark:text-stone-300">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="font-semibold">光譜系列：{{ transition.seriesNameZh }}</span>
              <span class="font-mono text-[11px]">ν = {{ formatScientific(transition.frequencyHz, 3) }} s⁻¹</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Right: Energy Ladder SVG + Visible Line Spectrum Strip -->
      <div class="lg:col-span-7 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-200 mb-2">
            氫原子波耳能階階梯圖（n 越大，能階間距越密，n = ∞ 時 E = 0）
          </div>
          <svg viewBox="0 0 400 240" class="w-full h-auto max-w-full select-none" role="img" aria-label="氫原子波耳能階圖">
            <!-- Y axis -->
            <line x1="68" y1="20" x2="68" y2="222" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <text x="18" y="122" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)" transform="rotate(-90 18 122)">
              能量 E (10⁻¹⁸ J)
            </text>

            <!-- n = Infinity dashed reference line -->
            <line x1="76" y1="28" x2="338" y2="28" stroke="var(--chem-svg-muted)" stroke-width="1.2" stroke-dasharray="4 4" />
            <text x="346" y="32" font-size="11" fill="var(--chem-svg-muted)">n = ∞ (0)</text>

            <!-- Energy levels n = 1..6 -->
            <g v-for="lv in levels" :key="`line-${lv}`">
              <line
                x1="76"
                :y1="energyY(lv)"
                x2="338"
                :y2="energyY(lv)"
                :stroke="lv === ni || lv === nf ? '#0d9488' : 'var(--chem-svg-axis)'"
                :stroke-width="lv === ni || lv === nf ? 2.6 : 1.3"
              />
              <text
                x="346"
                :y="energyY(lv) + 4"
                font-size="11"
                :font-weight="lv === ni || lv === nf ? '700' : '400'"
                fill="var(--chem-svg-text)"
              >
                n = {{ lv }}
              </text>
              <text
                v-if="lv <= 3"
                x="62"
                :y="energyY(lv) + 4"
                text-anchor="end"
                font-size="10"
                font-family="monospace"
                fill="var(--chem-svg-muted)"
              >
                {{ (bohrEnergyLevelJ(lv) * 1e18).toFixed(2) }}
              </text>
            </g>

            <!-- Transition arrow -->
            <g v-if="transition.type !== 'none'">
              <defs>
                <marker id="ch06-bohr-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" :fill="transition.colorHex" />
                </marker>
              </defs>
              <line
                x1="205"
                :y1="energyY(ni)"
                x2="205"
                :y2="energyY(nf)"
                :stroke="transition.colorHex"
                stroke-width="3.2"
                marker-end="url(#ch06-bohr-arrow)"
              />
              <circle cx="205" :cy="energyY(ni)" r="5" fill="#0d9488" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
              <rect x="220" :y="(energyY(ni) + energyY(nf)) / 2 - 14" width="110" height="28" rx="6" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid-slate)" />
              <text x="275" :y="(energyY(ni) + energyY(nf)) / 2 + 4" text-anchor="middle" font-size="11" font-weight="700" :fill="transition.colorHex">
                {{ transition.type === 'emission' ? '放光' : '吸光' }} {{ Math.round(transition.wavelengthNm) }} nm
              </text>
            </g>
          </svg>
        </div>

        <!-- Hydrogen Balmer Line Spectrum Strip -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-950 p-3 sm:p-4 text-stone-100">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
            <span class="font-semibold">氫原子可見光線狀光譜（巴耳末系列 nᵢ → n_f = 2）</span>
            <span class="text-[11px] text-stone-400">點擊光譜線可直接切換躍遷</span>
          </div>
          <div class="relative h-12 rounded-lg bg-black border border-stone-800 overflow-hidden">
            <button
              v-for="line in BALMER_VISIBLE_LINES"
              :key="line.ni"
              type="button"
              class="absolute top-0 bottom-0 w-2 -translate-x-1/2 cursor-pointer transition-transform hover:scale-x-150 focus:outline-none"
              :style="{
                left: `${((line.wavelengthNm - 390) / (700 - 390)) * 100}%`,
                backgroundColor: line.colorHex,
                boxShadow: ni === line.ni && nf === 2 ? `0 0 12px 3px ${line.colorHex}` : 'none'
              }"
              :title="`n=${line.ni} → n=2 (${Math.round(line.wavelengthNm)} nm)`"
              @click="selectTransition(line.ni, 2)"
            />
          </div>
          <div class="mt-1.5 flex justify-between text-[11px] font-mono text-stone-400">
            <span>400 nm (紫)</span>
            <span>486 nm (藍綠)</span>
            <span>656 nm (紅)</span>
            <span>700 nm</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
