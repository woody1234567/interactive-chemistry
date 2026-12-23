<script setup lang="ts">
import {
  COLOR_SPECTRUM_PRESETS,
  buildAbsorptionCurvePath,
  getComplementaryColorInfo,
  wavelengthToDeltaKJPerMol,
  wavelengthToEnergyJ
} from '~/utils/ch23Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const lambdaNm = ref(495)
const concentration = ref(0.85)

const colorInfo = computed(() => getComplementaryColorInfo(lambdaNm.value))
const photonEnergyJ = computed(() => wavelengthToEnergyJ(lambdaNm.value))
const deltaKJ = computed(() => wavelengthToDeltaKJPerMol(lambdaNm.value))
const spectrum = computed(() => buildAbsorptionCurvePath(lambdaNm.value, concentration.value))

const wheelSegments = [
  { label: '紫', range: '400–435', start: -90, end: -30, fill: '#7c3aed', match: (l: number) => l >= 400 && l < 435 },
  { label: '藍', range: '435–480', start: -30, end: 30, fill: '#2563eb', match: (l: number) => l >= 435 && l < 480 },
  { label: '綠', range: '500–560', start: 30, end: 90, fill: '#16a34a', match: (l: number) => l >= 480 && l < 560 },
  { label: '黃', range: '560–585', start: 90, end: 150, fill: '#eab308', match: (l: number) => l >= 560 && l < 585 },
  { label: '橘', range: '585–620', start: 150, end: 210, fill: '#f97316', match: (l: number) => l >= 585 && l < 620 },
  { label: '紅', range: '620–750', start: 210, end: 270, fill: '#dc2626', match: (l: number) => l >= 620 && l <= 750 }
]

function arcPath(startDeg: number, endDeg: number, rOuter = 82, rInner = 34, cx = 100, cy = 100): string {
  const rad = (d: number) => (d * Math.PI) / 180
  const x1 = cx + rOuter * Math.cos(rad(startDeg))
  const y1 = cy + rOuter * Math.sin(rad(startDeg))
  const x2 = cx + rOuter * Math.cos(rad(endDeg))
  const y2 = cy + rOuter * Math.sin(rad(endDeg))
  const x3 = cx + rInner * Math.cos(rad(endDeg))
  const y3 = cy + rInner * Math.sin(rad(endDeg))
  const x4 = cx + rInner * Math.cos(rad(startDeg))
  const y4 = cy + rInner * Math.sin(rad(startDeg))
  return `M ${x1} ${y1} A ${rOuter} ${rOuter} 0 0 1 ${x2} ${y2} L ${x3} ${y3} A ${rInner} ${rInner} 0 0 0 ${x4} ${y4} Z`
}

function labelPos(startDeg: number, endDeg: number, r = 58, cx = 100, cy = 100) {
  const mid = ((startDeg + endDeg) / 2) * (Math.PI / 180)
  return { x: cx + r * Math.cos(mid), y: cy + r * Math.sin(mid) + 4 }
}

const activeWheelIdx = computed(() => wheelSegments.findIndex((s) => s.match(lambdaNm.value)))
const oppositeWheelIdx = computed(() => (activeWheelIdx.value >= 0 ? (activeWheelIdx.value + 3) % 6 : -1))

function selectPreset(wl: number) {
  lambdaNm.value = wl
  emit('complete')
}

function resetLab() {
  lambdaNm.value = 495
  concentration.value = 0.85
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="success" variant="subtle" size="xs">23-8</UBadge>
          <h2 class="text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
            配位化合物的顏色、互補色環與吸收光譜
          </h2>
        </div>
        <p class="mt-1 text-xs text-slate-500 sm:text-sm dark:text-stone-400">
          Color, Complementary Wheel &amp; Absorption Spectra
        </p>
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

    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-emerald-950/30 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
        背景故事 · 吸收紅光，為何看起來卻是綠色？
      </div>
      同樣的 Cu²⁺ 在水中呈現淡藍色，滴入氨水後立刻變成深邃的藍紫色！當白光穿過透明溶液時，錯合物只會吃掉特定能量的波長（用來把電子推上高能軌域），我們肉眼看到的其實是<strong>沒有被吸收、彼此混合後的互補色</strong>。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="p in COLOR_SPECTRUM_PRESETS"
        :key="p.id"
        size="xs"
        :color="lambdaNm === p.lambdaMaxNm ? 'primary' : 'neutral'"
        :variant="lambdaNm === p.lambdaMaxNm ? 'solid' : 'outline'"
        @click="selectPreset(p.lambdaMaxNm)"
      >
        {{ p.formula }}（{{ p.lambdaMaxNm }} nm）
      </UButton>
    </div>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <!-- Spectrum SVG -->
      <div class="min-w-0 space-y-4 lg:col-span-7">
        <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-3">
          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
            <label class="space-y-1">
              <span class="flex justify-between">
                <span class="font-medium text-slate-700 dark:text-stone-300">吸收峰波長 λmax</span>
                <strong class="font-mono text-teal-700 dark:text-teal-300">{{ lambdaNm }} nm</strong>
              </span>
              <input v-model.number="lambdaNm" type="range" min="380" max="750" step="5" class="chem-slider" @input="emit('complete')">
            </label>
            <label class="space-y-1">
              <span class="flex justify-between">
                <span class="font-medium text-slate-700 dark:text-stone-300">相對濃度（比爾定律）</span>
                <strong class="font-mono text-amber-700 dark:text-amber-300">{{ Math.round(concentration * 100) }}%</strong>
              </span>
              <input v-model.number="concentration" type="range" min="0.2" max="1" step="0.05" class="chem-slider-amber" @input="emit('complete')">
            </label>
          </div>

          <svg viewBox="0 0 420 180" class="h-auto w-full max-w-full select-none" role="img" aria-label="可見光吸收光譜曲線">
            <!-- Rainbow bottom strip -->
            <defs>
              <linearGradient id="ch23-vis-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#7c3aed" />
                <stop offset="22%" stop-color="#2563eb" />
                <stop offset="40%" stop-color="#06b6d4" />
                <stop offset="52%" stop-color="#16a34a" />
                <stop offset="68%" stop-color="#eab308" />
                <stop offset="82%" stop-color="#f97316" />
                <stop offset="100%" stop-color="#dc2626" />
              </linearGradient>
            </defs>
            <rect x="42" y="143" width="358" height="9" fill="url(#ch23-vis-grad)" opacity="0.8" />
            <line x1="42" y1="18" x2="42" y2="143" stroke="var(--chem-svg-axis)" stroke-width="1.2" />
            <line x1="42" y1="143" x2="400" y2="143" stroke="var(--chem-svg-axis)" stroke-width="1.2" />
            <path :d="spectrum.areaPath" :fill="colorInfo.absorbedHex" fill-opacity="0.24" />
            <path :d="spectrum.linePath" fill="none" :stroke="colorInfo.absorbedHex" stroke-width="2.5" />
            <line :x1="spectrum.peakX" :x2="spectrum.peakX" :y1="spectrum.peakY" y2="143" stroke="var(--chem-svg-axis)" stroke-dasharray="4 3" />
            <circle :cx="spectrum.peakX" :cy="spectrum.peakY" r="5" :fill="colorInfo.absorbedHex" stroke="white" stroke-width="1.5" />
            <text v-for="wl in [400, 500, 600, 700]" :key="wl" :x="42 + ((wl - 380) / 370) * 358" y="168" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
              {{ wl }}
            </text>
            <text x="16" y="14" font-size="11" fill="var(--chem-svg-muted)">吸光度</text>
            <text x="220" y="178" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">波長（nm）</text>
          </svg>
        </div>

        <div class="grid grid-cols-1 gap-3 sm:grid-cols-3 text-xs">
          <div class="rounded-xl border border-stone-200 bg-white p-3 dark:border-stone-800 dark:bg-stone-900">
            <div class="text-slate-500 dark:text-stone-400">吸收光區</div>
            <div class="mt-1 font-bold text-slate-900 dark:text-stone-100">{{ colorInfo.absorbedZh }}</div>
          </div>
          <div class="rounded-xl border border-stone-200 bg-white p-3 dark:border-stone-800 dark:bg-stone-900">
            <div class="text-slate-500 dark:text-stone-400">單光子能量 E = hc/λ</div>
            <div class="mt-1 font-mono font-bold text-amber-700 dark:text-amber-300">{{ (photonEnergyJ * 1e19).toFixed(2) }} × 10⁻¹⁹ J</div>
          </div>
          <div class="rounded-xl border border-stone-200 bg-white p-3 dark:border-stone-800 dark:bg-stone-900">
            <div class="text-slate-500 dark:text-stone-400">莫耳分裂能 Δ = Nₐhc/λ</div>
            <div class="mt-1 font-mono font-bold text-teal-700 dark:text-teal-300">{{ deltaKJ.toFixed(1) }} kJ/mol</div>
          </div>
        </div>
      </div>

      <!-- Color Wheel & Solution Beaker -->
      <div class="min-w-0 rounded-xl border border-stone-200 bg-stone-50/40 p-4 lg:col-span-5 dark:border-stone-800 dark:bg-stone-800/40 flex flex-col items-center gap-3">
        <div class="text-sm font-bold text-slate-900 dark:text-stone-100">互補色環（Color Wheel）</div>
        <svg viewBox="0 0 200 200" class="mx-auto h-auto w-full max-w-[200px] select-none" role="img" aria-label="互補色環">
          <g v-for="(seg, idx) in wheelSegments" :key="seg.label">
            <path
              :d="arcPath(seg.start, seg.end)"
              :fill="seg.fill"
              :opacity="activeWheelIdx === idx || oppositeWheelIdx === idx ? 1 : 0.35"
              :stroke="activeWheelIdx === idx ? '#111827' : (oppositeWheelIdx === idx ? '#ffffff' : 'transparent')"
              :stroke-width="activeWheelIdx === idx || oppositeWheelIdx === idx ? 3 : 0"
            />
            <text
              :x="labelPos(seg.start, seg.end).x"
              :y="labelPos(seg.start, seg.end).y"
              text-anchor="middle"
              font-size="12"
              font-weight="bold"
              fill="white"
            >
              {{ seg.label }}
            </text>
          </g>
          <circle cx="100" cy="100" r="30" :fill="colorInfo.observedHex" :fill-opacity="concentration" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
          <text x="100" y="104" text-anchor="middle" font-size="10" font-weight="bold" fill="white" style="text-shadow: 0 1px 2px rgba(0,0,0,0.65);">溶液色</text>
        </svg>

        <div class="w-full rounded-xl border border-stone-200 bg-white p-3 text-xs leading-relaxed dark:border-stone-800 dark:bg-stone-900 space-y-1">
          <div>吸收：<span class="font-bold" :style="{ color: colorInfo.absorbedHex }">{{ colorInfo.absorbedZh }}</span>（{{ colorInfo.rangeNm }}）</div>
          <div>肉眼觀察：<span class="font-bold text-slate-900 dark:text-stone-100">{{ colorInfo.observedZh }}</span></div>
          <p class="text-slate-500 dark:text-stone-400">
            稀釋溶液只降低吸光度高度（顏色變淡），不改變最大吸收峰位置 λmax！
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
