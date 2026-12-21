<script setup lang="ts">
import {
  PHOTOCHEMICAL_THRESHOLDS,
  getSpectralRegion,
  wavelengthToEnergyKjMol
} from '~/utils/ch18Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const wavelengthNm = ref(242)

const photonEnergyKjMol = computed(() => wavelengthToEnergyKjMol(wavelengthNm.value))
const spectralRegion = computed(() => getSpectralRegion(wavelengthNm.value))

const dissociationList = computed(() =>
  PHOTOCHEMICAL_THRESHOLDS.filter(p => p.processType === 'dissociation')
)
const ionizationList = computed(() =>
  PHOTOCHEMICAL_THRESHOLDS.filter(p => p.processType === 'ionization')
)

function notify() {
  emit('complete')
}

function setWavelength(nm: number) {
  wavelengthNm.value = nm
  notify()
}

// Solar spectrum comparison SVG (simplified representative flux curve from 150 to 800 nm)
const specX = (nm: number) => 42 + ((nm - 150) / 650) * 350
const outsideCurve = computed(() => {
  const pts: string[] = []
  for (let nm = 150; nm <= 800; nm += 10) {
    // Planck-like peak around ~500 nm
    const norm = Math.exp(-0.5 * ((nm - 500) / 185) ** 2)
    const flux = nm < 200 ? 0.06 + 0.08 * ((nm - 150) / 50) : norm * 0.92 + 0.05
    const y = 165 - flux * 130
    pts.push(`${nm === 150 ? 'M' : 'L'} ${specX(nm).toFixed(1)} ${y.toFixed(1)}`)
  }
  return pts.join(' ')
})

const seaLevelCurve = computed(() => {
  const pts: string[] = []
  for (let nm = 150; nm <= 800; nm += 10) {
    const norm = Math.exp(-0.5 * ((nm - 500) / 185) ** 2)
    let flux = norm * 0.72 + 0.03
    if (nm < 290) flux = 0.0 // absorbed by N2/O2/O and O3
    else if (nm < 320) flux *= (nm - 290) / 30
    else if (nm > 680 && nm < 760) flux *= 0.65 // H2O/O2 absorption dip
    const y = 165 - flux * 130
    pts.push(`${nm === 150 ? 'M' : 'L'} ${specX(nm).toFixed(1)} ${y.toFixed(1)}`)
  }
  return pts.join(' ')
})

const markerX = computed(() => {
  const clamped = Math.max(150, Math.min(800, wavelengthNm.value))
  return specX(clamped)
})

const barColor = computed(() => {
  const cat = spectralRegion.value.category
  if (cat === 'euv') return 'text-violet-700 dark:text-violet-300'
  if (cat === 'uvc') return 'text-rose-700 dark:text-rose-300'
  if (cat === 'uvb') return 'text-amber-700 dark:text-amber-300'
  if (cat === 'uva') return 'text-orange-700 dark:text-orange-300'
  if (cat === 'vis') return 'text-teal-700 dark:text-teal-300'
  return 'text-slate-600 dark:text-stone-400'
})
</script>

<template>
  <section
    id="sec-photochemistry"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          互動實驗 2 · 高空光化學反應
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          光解（Photodissociation）與光游離（Photoionization）防護罩
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        label="重設預設值"
        @click="setWavelength(242)"
      />
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 太空輻射的隱形盾牌與極光的秘密
      </div>
      地球每秒都承受來自太陽的高能紫外線轟擊，若這些短波輻射直接穿透地表，生物的化學鍵將難以存活。幸好 90 km 以上極度稀薄的高空大氣先幫我們「犧牲」了一層：分子吸收光子後可能斷鍵成中性原子（<strong>光解</strong>），也可能直接被打飛電子成為正離子與自由電子（<strong>光游離</strong>，這正是電離層能反射無線電訊號與出現極光的原因）。滑動波長，親眼看看哪一段陽光能打開哪些化學反應！
    </div>

    <!-- Wavelength slider & energy readout -->
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-4 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="text-sm font-bold text-slate-900 dark:text-stone-100">
          入射光子波長 λ：<span class="font-mono text-teal-700 dark:text-teal-400">{{ wavelengthNm }} nm</span>
        </div>
        <div class="text-sm font-bold" :class="barColor">
          {{ spectralRegion.label }} · 能量 ≈ <span class="font-mono">{{ photonEnergyKjMol.toFixed(0) }} kJ/mol</span>
        </div>
      </div>
      <USlider v-model="wavelengthNm" :min="60" :max="700" :step="1" color="secondary" @update:model-value="notify" />
      <div class="h-3 w-full rounded-full overflow-hidden flex border border-stone-300 dark:border-stone-700">
        <div class="w-[10%] bg-violet-700" title="EUV" />
        <div class="w-[28%] bg-rose-500" title="UV-C" />
        <div class="w-[7%] bg-amber-400" title="UV-B" />
        <div class="w-[13%] bg-orange-300" title="UV-A" />
        <div class="w-[42%] bg-gradient-to-r from-indigo-400 via-emerald-400 to-red-400" title="Visible" />
      </div>
      <div class="flex flex-wrap gap-2">
        <UButton size="xs" variant="soft" color="neutral" label="N₂ 游離 (80 nm)" @click="setWavelength(80)" />
        <UButton size="xs" variant="soft" color="neutral" label="O₂ 游離 (99 nm)" @click="setWavelength(99)" />
        <UButton size="xs" variant="soft" color="neutral" label="N₂ 光解 (127 nm)" @click="setWavelength(127)" />
        <UButton size="xs" variant="soft" color="primary" label="O₂ 光解 (242 nm)" @click="setWavelength(242)" />
        <UButton size="xs" variant="soft" color="secondary" label="NO₂ 光解 (393 nm)" @click="setWavelength(393)" />
        <UButton size="xs" variant="soft" color="neutral" label="Br₂ 光解 (620 nm)" @click="setWavelength(620)" />
      </div>
    </div>

    <!-- Solar spectrum SVG -->
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs text-slate-600 dark:text-stone-400">
        <span class="font-semibold text-slate-800 dark:text-stone-200">大氣層外 vs 海平面太陽輻射通量示意圖</span>
        <div class="flex flex-wrap items-center gap-3">
          <span class="inline-flex items-center gap-1"><span class="w-3 h-0.5 bg-amber-500 inline-block" />大氣層外</span>
          <span class="inline-flex items-center gap-1"><span class="w-3 h-0.5 bg-teal-600 inline-block" />海平面（已被過濾）</span>
        </div>
      </div>
      <svg viewBox="0 0 420 195" class="w-full h-auto max-w-full select-none" aria-label="太陽輻射光譜比較圖">
        <!-- Absorption shield zones -->
        <rect :x="specX(150)" y="25" :width="specX(240) - specX(150)" height="140" fill="var(--chem-svg-area-rose)" opacity="0.45" />
        <rect :x="specX(240)" y="25" :width="specX(310) - specX(240)" height="140" fill="var(--chem-svg-area-amber)" opacity="0.45" />

        <text :x="(specX(150) + specX(240)) / 2" y="40" text-anchor="middle" font-size="10" font-weight="600" fill="var(--chem-svg-rose-text)">N₂/O₂/O 吸收</text>
        <text :x="(specX(240) + specX(310)) / 2" y="54" text-anchor="middle" font-size="10" font-weight="600" fill="var(--chem-svg-amber-text)">O₃ 吸收</text>

        <!-- Axes -->
        <line x1="42" y1="25" x2="42" y2="165" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
        <line x1="42" y1="165" x2="395" y2="165" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
        <text x="16" y="96" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)" transform="rotate(-90 16 96)">相對輻射通量</text>

        <g v-for="nm in [200, 300, 400, 500, 600, 700, 800]" :key="nm">
          <text :x="specX(nm)" y="179" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">{{ nm }}</text>
        </g>
        <text x="218" y="192" text-anchor="middle" font-size="10.5" fill="var(--chem-svg-muted)">波長 (nm)</text>

        <!-- Curves -->
        <path :d="outsideCurve" fill="none" stroke="#d97706" stroke-width="2.2" />
        <path :d="seaLevelCurve" fill="none" stroke="#0d9488" stroke-width="2.4" />

        <!-- Current wavelength marker -->
        <line :x1="markerX" y1="25" :x2="markerX" y2="165" stroke="#e11d48" stroke-width="1.6" stroke-dasharray="3 2" />
        <circle :cx="markerX" cy="25" r="4" fill="#e11d48" stroke="var(--chem-svg-point-stroke)" stroke-width="1.2" />
      </svg>
    </div>

    <!-- Reaction threshold grids -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div class="space-y-2 min-w-0">
        <div class="text-sm font-bold text-slate-900 dark:text-stone-100 flex items-center gap-2">
          <UIcon name="i-lucide-scissors" class="text-teal-600 dark:text-teal-400" />
          光解反應（斷鍵產生中性原子）
        </div>
        <div class="space-y-2">
          <div
            v-for="item in dissociationList"
            :key="item.id"
            class="rounded-xl border p-3 flex items-center justify-between gap-3 transition-colors"
            :class="wavelengthNm <= item.lambdaMaxNm
              ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50/60 dark:bg-emerald-950/30'
              : 'border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/30'"
          >
            <div class="min-w-0">
              <div class="text-xs sm:text-sm font-bold font-mono text-slate-800 dark:text-stone-200">{{ item.equation }}</div>
              <div class="text-xs text-slate-600 dark:text-stone-400 mt-0.5">
                門檻：{{ item.energyKjMol }} kJ/mol（λ ≤ {{ item.lambdaMaxNm }} nm）
              </div>
            </div>
            <UBadge
              :color="wavelengthNm <= item.lambdaMaxNm ? 'success' : 'neutral'"
              variant="subtle"
              size="sm"
              class="shrink-0"
            >
              {{ wavelengthNm <= item.lambdaMaxNm ? '可發生' : '能量不足' }}
            </UBadge>
          </div>
        </div>
      </div>

      <div class="space-y-2 min-w-0">
        <div class="text-sm font-bold text-slate-900 dark:text-stone-100 flex items-center gap-2">
          <UIcon name="i-lucide-zap" class="text-amber-600 dark:text-amber-400" />
          光游離反應（打出電子形成正離子）
        </div>
        <div class="space-y-2">
          <div
            v-for="item in ionizationList"
            :key="item.id"
            class="rounded-xl border p-3 flex items-center justify-between gap-3 transition-colors"
            :class="wavelengthNm <= item.lambdaMaxNm
              ? 'border-amber-300 dark:border-amber-700 bg-amber-50/60 dark:bg-amber-950/30'
              : 'border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/30'"
          >
            <div class="min-w-0">
              <div class="text-xs sm:text-sm font-bold font-mono text-slate-800 dark:text-stone-200">{{ item.equation }}</div>
              <div class="text-xs text-slate-600 dark:text-stone-400 mt-0.5">
                游離能：{{ item.energyKjMol }} kJ/mol（λ ≤ {{ item.lambdaMaxNm }} nm）
              </div>
            </div>
            <UBadge
              :color="wavelengthNm <= item.lambdaMaxNm ? 'warning' : 'neutral'"
              variant="subtle"
              size="sm"
              class="shrink-0"
            >
              {{ wavelengthNm <= item.lambdaMaxNm ? '可發生' : '能量不足' }}
            </UBadge>
          </div>
        </div>
      </div>
    </div>

    <UAlert
      color="neutral"
      variant="subtle"
      icon="i-lucide-info"
      title="為什麼發生「光解」的條件有兩個？"
      description="除了光子能量必須高於鍵能（E = hc/λ）之外，該分子還必須「真的會吸收」該波長的光子。例如 N₂ 在高空雖然也遇到極短波輻射，但因三鍵極強且不易吸收光子，因此很少產生氮原子。"
    />
  </section>
</template>
