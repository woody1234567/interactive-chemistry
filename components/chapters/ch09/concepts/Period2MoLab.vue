<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  analyzePeriod2ValenceMo,
  HOMO_LUMO_DYE_SERIES,
  PERIOD2_DIATOMIC_PRESETS,
  photonEnergyKjPerMolFromWavelengthNm
} from '~/utils/ch09Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedPresetId = ref<string>('O2')
const selectedDyeId = ref<string>('beta-carotene')

const currentPreset = computed(
  () => PERIOD2_DIATOMIC_PRESETS.find((p) => p.id === selectedPresetId.value) ?? PERIOD2_DIATOMIC_PRESETS[5]!
)

const moAnalysis = computed(() =>
  analyzePeriod2ValenceMo(currentPreset.value.valenceElectrons, currentPreset.value.ordering)
)

const currentDye = computed(
  () => HOMO_LUMO_DYE_SERIES.find((d) => d.id === selectedDyeId.value) ?? HOMO_LUMO_DYE_SERIES[3]!
)

const dyeEnergyKjPerMol = computed(() =>
  Math.round(photonEnergyKjPerMolFromWavelengthNm(currentDye.value.absorptionNm))
)

// Reverse levels so highest energy sits at top of SVG energy diagram
const levelsTopDown = computed(() => [...moAnalysis.value.levels].reverse())

function pickPreset(id: string) {
  selectedPresetId.value = id
  emit('complete')
}

function pickDye(id: string) {
  selectedDyeId.value = id
  emit('complete')
}

function resetLab() {
  selectedPresetId.value = 'O2'
  selectedDyeId.value = 'beta-carotene'
}

function renderSpins(spins: Array<'up' | 'down'>): string {
  return spins.map((s) => (s === 'up' ? '↑' : '↓')).join('')
}
</script>

<template>
  <section
    id="sec-period2-mo"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="primary" variant="subtle" size="sm">進階分子軌域 · 磁性與光色</UBadge>
        <h2 class="mt-2 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          第二週期雙原子分子軌域、磁性與 HOMO–LUMO 能隙
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        @click="resetLab"
      >
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 懸浮在磁鐵間的液態氧，與人體中的「年度分子」NO
      </div>
      如果你把淡藍色的液態氧（O₂）倒進強磁鐵兩極之間，它竟然會牢牢「黏」在磁場中！但傳統路易斯結構畫出的 O=O 雙鍵所有電子都已成對，完全無法解釋它的<strong>順磁性（Paramagnetism）</strong>。唯有分子軌域理論精準預測出 O₂ 在最高占據軌域 π*₂ₚ 上擁有 <strong>2 顆未成對電子</strong>。此外，看似簡單的異核分子一氧化氮（NO）也是調控血管舒張的關鍵生物訊號分子，其 2.5 的分數鍵級同樣只有 MO 理論能完美說明！
    </div>

    <!-- Part 1: Period 2 MO Builder + Gouy Balance -->
    <div class="mt-5 space-y-4">
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="p in PERIOD2_DIATOMIC_PRESETS"
          :key="p.id"
          size="xs"
          :color="selectedPresetId === p.id ? 'primary' : 'neutral'"
          :variant="selectedPresetId === p.id ? 'solid' : 'outline'"
          @click="pickPreset(p.id)"
        >
          {{ p.formula }}
        </UButton>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <!-- MO Energy-Level Diagram SVG -->
        <div class="lg:col-span-6 min-w-0">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs">
              <span class="font-semibold text-slate-700 dark:text-stone-300">
                {{ currentPreset.formula }} 價層 MO 能階圖（{{ currentPreset.valenceElectrons }} 顆價電子）
              </span>
              <UBadge color="secondary" variant="subtle" size="xs">
                {{ currentPreset.ordering === 'sp-mixing' ? '強 2s–2p 混成：π₂ₚ < σ₂ₚ' : '弱 2s–2p 混成：σ₂ₚ < π₂ₚ' }}
              </UBadge>
            </div>

            <svg viewBox="0 0 340 275" class="w-full h-auto max-w-full select-none" role="img" aria-label="第二週期雙原子分子軌域能階圖">
              <!-- Energy axis -->
              <line x1="26" y1="256" x2="26" y2="20" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
              <polygon points="26,12 21,23 31,23" fill="var(--chem-svg-axis)" />
              <text x="14" y="138" transform="rotate(-90 14 138)" text-anchor="middle" class="fill-slate-600 dark:fill-stone-400 text-[11px] font-semibold">
                能量 Energy
              </text>

              <!-- 6 valence MO levels top-down -->
              <g v-for="(lvl, idx) in levelsTopDown" :key="lvl.id" :transform="`translate(0, ${24 + idx * 40})`">
                <!-- Label -->
                <text
                  x="62"
                  y="19"
                  text-anchor="end"
                  :class="lvl.isAntibonding ? 'fill-rose-700 dark:fill-rose-300' : 'fill-teal-700 dark:fill-teal-300'"
                  class="text-[12px] font-bold"
                >
                  {{ lvl.label }}
                </text>

                <!-- Degenerate or single orbital boxes centered around x = 165 -->
                <g v-for="(box, bIdx) in lvl.boxes" :key="bIdx">
                  <rect
                    :x="lvl.degeneracy === 1 ? 142 : 114 + bIdx * 56"
                    y="2"
                    width="46"
                    height="26"
                    rx="4"
                    :fill="lvl.isAntibonding ? 'var(--chem-svg-area-rose)' : 'var(--chem-svg-area-teal)'"
                    :stroke="lvl.isAntibonding ? '#e11d48' : '#0d9488'"
                    stroke-width="1.6"
                  />
                  <text
                    :x="lvl.degeneracy === 1 ? 165 : 137 + bIdx * 56"
                    y="20"
                    text-anchor="middle"
                    class="fill-slate-900 dark:fill-stone-100 text-[14px] font-bold"
                  >
                    {{ renderSpins(box) }}
                  </text>
                </g>

                <!-- HOMO / LUMO marker -->
                <text
                  v-if="lvl.label === moAnalysis.homoLabel"
                  x="232"
                  y="19"
                  class="fill-amber-700 dark:fill-amber-300 text-[11px] font-bold"
                >
                  ← HOMO
                </text>
                <text
                  v-else-if="moAnalysis.lumoLabel.startsWith(lvl.label)"
                  x="232"
                  y="19"
                  class="fill-indigo-700 dark:fill-indigo-300 text-[11px] font-bold"
                >
                  ← LUMO
                </text>
              </g>
            </svg>
          </div>
        </div>

        <!-- Quantitative Readout + Gouy Magnetic Balance -->
        <div class="lg:col-span-6 min-w-0 space-y-4">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-base font-bold text-slate-900 dark:text-stone-100">
                {{ currentPreset.formula }} · {{ currentPreset.nameZh }}
              </span>
              <UBadge
                :color="moAnalysis.magneticBehavior === 'paramagnetic' ? 'error' : 'primary'"
                variant="solid"
                size="sm"
              >
                {{ moAnalysis.magneticBehavior === 'paramagnetic' ? `順磁性（${moAnalysis.unpairedElectrons} 顆未成對 e⁻）` : '逆磁性（0 顆未成對 e⁻）' }}
              </UBadge>
            </div>

            <div class="grid grid-cols-2 gap-2 text-xs">
              <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
                <div class="text-slate-500 dark:text-stone-400">鍵級（Bond Order）</div>
                <div class="text-lg font-bold text-teal-700 dark:text-teal-300">
                  {{ moAnalysis.bondOrder }}
                </div>
                <div class="text-[11px] text-slate-500 dark:text-stone-400">
                  ½({{ moAnalysis.bondingElectrons }} 成鍵 − {{ moAnalysis.antibondingElectrons }} 反鍵)
                </div>
              </div>
              <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
                <div class="text-slate-500 dark:text-stone-400">實測鍵長 / 鍵焓</div>
                <div class="text-sm font-bold text-slate-900 dark:text-stone-100 mt-0.5">
                  {{ currentPreset.bondLengthPm ? `${currentPreset.bondLengthPm} pm` : '不存在' }}
                </div>
                <div class="text-[11px] text-slate-500 dark:text-stone-400">
                  {{ currentPreset.bondEnthalpyKjPerMol ? `${currentPreset.bondEnthalpyKjPerMol} kJ/mol` : '—' }}
                </div>
              </div>
            </div>

            <p class="text-xs leading-relaxed text-slate-700 dark:text-stone-300">
              {{ currentPreset.noteZh }}
            </p>
          </div>

          <!-- Interactive Gouy Magnetic Balance SVG -->
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3">
            <div class="text-xs font-semibold text-slate-700 dark:text-stone-300 mb-1">
              磁天平實測模擬（Gouy Balance）
            </div>
            <svg viewBox="0 0 340 130" class="w-full h-auto max-w-full select-none" role="img" aria-label="磁天平順磁性與逆磁性模擬圖">
              <!-- Stand -->
              <line x1="170" y1="26" x2="170" y2="112" stroke="var(--chem-svg-axis)" stroke-width="3" />
              <line x1="140" y1="112" x2="200" y2="112" stroke="var(--chem-svg-axis)" stroke-width="4" />

              <!-- Tilting beam -->
              <g :transform="`rotate(${moAnalysis.magneticBehavior === 'paramagnetic' ? -10 : 4} 170 30)`">
                <line x1="88" y1="30" x2="252" y2="30" stroke="var(--chem-svg-axis)" stroke-width="3.5" stroke-linecap="round" />
                <!-- Left sample tube -->
                <line x1="94" y1="30" x2="94" y2="76" stroke="var(--chem-svg-muted)" stroke-width="1.5" />
                <rect x="86" y="76" width="16" height="28" rx="7" :fill="moAnalysis.magneticBehavior === 'paramagnetic' ? '#e11d48' : '#0ea5e9'" opacity="0.75" />
                <!-- Right counterweight -->
                <line x1="246" y1="30" x2="246" y2="74" stroke="var(--chem-svg-muted)" stroke-width="1.5" />
                <rect x="234" y="74" width="24" height="14" rx="3" fill="#64748b" />
              </g>

              <!-- Magnet poles N / S around sample -->
              <rect x="46" y="80" width="28" height="24" rx="3" fill="#dc2626" />
              <text x="60" y="96" text-anchor="middle" class="fill-white text-[12px] font-bold">N</text>
              <rect x="116" y="80" width="28" height="24" rx="3" fill="#2563eb" />
              <text x="130" y="96" text-anchor="middle" class="fill-white text-[12px] font-bold">S</text>

              <text x="242" y="114" text-anchor="middle" class="fill-slate-700 dark:fill-stone-300 text-[11px] font-semibold">
                {{ moAnalysis.magneticBehavior === 'paramagnetic' ? '被磁場往下拉（表觀變重）' : '被磁場微弱排斥（表觀略輕）' }}
              </text>
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Part 2: HOMO-LUMO Gap & Color / Solar Cells -->
    <div class="mt-6 pt-5 border-t border-stone-200 dark:border-stone-800 space-y-4">
      <div>
        <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
          從分子軌域看見色彩與太陽能：HOMO–LUMO 能隙探索
        </h3>
        <p class="mt-1 text-xs sm:text-sm text-slate-600 dark:text-stone-400">
          分子吸收光子後，電子會從<strong>最高占據分子軌域（HOMO）</strong>躍遷至<strong>最低未占分子軌域（LUMO）</strong>。共軛離域 π 鏈越長，HOMO–LUMO 能隙越小，吸收波長越往可見光紅移——這正是胡蘿蔔素呈橘色、以及染料敏化 TiO₂ 太陽能電池能捕捉陽光的原理！
        </p>
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="dye in HOMO_LUMO_DYE_SERIES"
          :key="dye.id"
          size="xs"
          :color="selectedDyeId === dye.id ? 'secondary' : 'neutral'"
          :variant="selectedDyeId === dye.id ? 'solid' : 'outline'"
          @click="pickDye(dye.id)"
        >
          {{ dye.nameZh }}（{{ dye.absorptionNm }} nm）
        </UButton>
      </div>

      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
        <div class="sm:col-span-4 min-w-0 flex items-center gap-3">
          <div
            class="h-12 w-12 shrink-0 rounded-xl border border-stone-300 dark:border-stone-700 shadow-inner"
            :style="{ backgroundColor: currentDye.swatchHex }"
          />
          <div>
            <div class="text-sm font-bold text-slate-900 dark:text-stone-100">
              {{ currentDye.nameZh }}（{{ currentDye.formula }}）
            </div>
            <div class="text-xs text-slate-500 dark:text-stone-400">
              外觀顏色：<strong>{{ currentDye.perceivedColorZh }}</strong>
            </div>
          </div>
        </div>
        <div class="sm:col-span-8 min-w-0 space-y-1.5 text-xs">
          <div class="flex flex-wrap gap-2">
            <UBadge color="primary" variant="soft" size="xs">
              吸收波長 λ ≈ {{ currentDye.absorptionNm }} nm（{{ currentDye.spectrumRegionZh }}）
            </UBadge>
            <UBadge color="secondary" variant="soft" size="xs">
              HOMO–LUMO 能隙 ≈ {{ dyeEnergyKjPerMol }} kJ/mol
            </UBadge>
            <UBadge color="neutral" variant="outline" size="xs">
              共軛雙鍵數：{{ currentDye.conjugatedDoubleBonds }}
            </UBadge>
          </div>
          <p class="text-slate-700 dark:text-stone-300 leading-relaxed">
            {{ currentDye.noteZh }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
