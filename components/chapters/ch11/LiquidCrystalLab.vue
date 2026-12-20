<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  LIQUID_CRYSTAL_CANDIDATES,
  LIQUID_CRYSTAL_PHASES,
  type LiquidCrystalPhaseId
} from '~/utils/ch11Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activePhaseId = ref<LiquidCrystalPhaseId>('nematic')
const lcdVoltageOn = ref(false)
const selectedCandidateId = ref(LIQUID_CRYSTAL_CANDIDATES[1]!.id)

const currentPhase = computed(
  () => LIQUID_CRYSTAL_PHASES.find((p) => p.id === activePhaseId.value) ?? LIQUID_CRYSTAL_PHASES[1]!
)
const currentCandidate = computed(
  () => LIQUID_CRYSTAL_CANDIDATES.find((c) => c.id === selectedCandidateId.value) ?? LIQUID_CRYSTAL_CANDIDATES[1]!
)

// Rod positions & angles for SVG (viewBox 300 x 165)
const rods = computed(() => {
  const id = activePhaseId.value
  const items: { x: number; y: number; angle: number; color: string }[] = []

  if (id === 'isotropic') {
    const coords = [
      [55, 38, 35], [115, 42, -55], [178, 36, 72], [242, 44, -20],
      [68, 86, -70], [134, 82, 24], [198, 88, -42], [254, 84, 58],
      [58, 130, 12], [122, 134, -80], [186, 128, 48], [246, 132, -15]
    ]
    for (const [x, y, angle] of coords) {
      items.push({ x: x!, y: y!, angle: angle!, color: '#94a3b8' })
    }
  } else if (id === 'nematic') {
    // Aligned vertically (0 deg), staggered y positions (no layers)
    const coords = [
      [48, 46, 3], [88, 34, -4], [128, 52, 2], [168, 38, -2], [208, 48, 4], [248, 36, -3],
      [64, 114, -3], [104, 126, 4], [144, 108, -2], [184, 122, 3], [224, 112, -4], [260, 124, 2]
    ]
    for (const [x, y, angle] of coords) {
      items.push({ x: x!, y: y!, angle: angle!, color: '#0d9488' })
    }
  } else if (id === 'smecticA') {
    // Aligned in 2 crisp layers, perpendicular to layer plane (angle = 0)
    for (const rowY of [48, 116]) {
      for (let i = 0; i < 6; i++) {
        items.push({ x: 55 + i * 38, y: rowY, angle: 0, color: '#2563eb' })
      }
    }
  } else if (id === 'smecticC') {
    // Aligned in 2 crisp layers, tilted 28 deg
    for (const rowY of [48, 116]) {
      for (let i = 0; i < 6; i++) {
        items.push({ x: 55 + i * 38, y: rowY, angle: 28, color: '#6366f1' })
      }
    }
  } else {
    // Cholesteric: 3 layers rotating direction (horizontal -> angled -> vertical)
    const layers = [
      { y: 34, angle: 82, color: '#0d9488' },
      { y: 82, angle: 42, color: '#d97706' },
      { y: 130, angle: 0, color: '#e11d48' }
    ]
    for (const layer of layers) {
      for (let i = 0; i < 5; i++) {
        items.push({ x: 64 + i * 43, y: layer.y, angle: layer.angle, color: layer.color })
      }
    }
  }
  return items
})

function resetDefaults() {
  activePhaseId.value = 'nematic'
  lcdVoltageOn.value = false
  selectedCandidateId.value = LIQUID_CRYSTAL_CANDIDATES[1]!.id
}
</script>

<template>
  <section
    id="sec-liquid-crystal"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 介於固液之間的有序相態
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          液晶相態與 LCD 顯示器原理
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

    <div class="mt-3 rounded-xl border-l-4 border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
        背景故事 · 1888 年的混濁液體，如何點亮今天的手機與電子紙？
      </div>
      1888 年奧地利植物學家萊尼采爾（Friedrich Reinitzer）加熱苯甲酸膽固醇酯時，驚訝地發現它在 145 °C 融化成「混濁黏稠的液體」，直到 179 °C 才變成完全清澈的液體。這種兼具固體部分有序性與液體流動性的中間相態就是<strong>液晶（Liquid Crystal）</strong>。由於維繫排列的分子間作用力很微弱，極小的電場或溫度變化就能旋轉分子方向，進而控制光線明暗！
    </div>

    <!-- Part 1: Liquid Crystal Phases Explorer -->
    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-6 min-w-0 space-y-3">
        <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
          1. 切換液晶分子排列相態
        </div>
        <div class="flex flex-wrap gap-1.5">
          <UButton
            v-for="ph in LIQUID_CRYSTAL_PHASES"
            :key="ph.id"
            size="xs"
            :color="activePhaseId === ph.id ? 'primary' : 'neutral'"
            :variant="activePhaseId === ph.id ? 'solid' : 'outline'"
            @click="activePhaseId = ph.id; emit('complete')"
          >
            {{ ph.nameZh }}
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg
            viewBox="0 0 300 165"
            class="w-full h-auto max-w-full select-none rounded-lg border border-stone-200 dark:border-stone-700"
            role="img"
            aria-label="液晶分子排列示意圖"
          >
            <rect x="0" y="0" width="300" height="165" fill="var(--chem-svg-surface)" />

            <!-- Layer guide lines for Smectic & Cholesteric -->
            <g v-if="activePhaseId === 'smecticA' || activePhaseId === 'smecticC'">
              <line x1="20" y1="82" x2="280" y2="82" stroke="var(--chem-svg-grid-slate)" stroke-width="1.5" stroke-dasharray="5 3" />
            </g>
            <g v-if="activePhaseId === 'cholesteric'">
              <line x1="20" y1="58" x2="280" y2="58" stroke="var(--chem-svg-grid-slate)" stroke-dasharray="4 3" />
              <line x1="20" y1="106" x2="280" y2="106" stroke="var(--chem-svg-grid-slate)" stroke-dasharray="4 3" />
            </g>

            <!-- Rod-shaped molecules -->
            <g
              v-for="(rod, idx) in rods"
              :key="idx"
              :transform="`translate(${rod.x}, ${rod.y}) rotate(${rod.angle})`"
            >
              <rect
                x="-6"
                y="-19"
                width="12"
                height="38"
                rx="6"
                :fill="rod.color"
                stroke="var(--chem-svg-point-stroke)"
                stroke-width="1.2"
              />
            </g>
          </svg>

          <div class="mt-3 space-y-1">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-sm font-bold text-slate-900 dark:text-stone-100">
                {{ currentPhase.nameZh }}（{{ currentPhase.nameEn }}）
              </span>
              <UBadge color="primary" variant="subtle">{{ currentPhase.tempRank }}</UBadge>
            </div>
            <p class="text-xs sm:text-sm text-slate-600 dark:text-stone-400">
              {{ currentPhase.description }}
            </p>
            <p class="text-xs text-teal-700 dark:text-teal-300">
              應用：{{ currentPhase.application }}
            </p>
          </div>
        </div>
      </div>

      <!-- Part 2: Twisted Nematic LCD Switch Simulator -->
      <div class="lg:col-span-6 min-w-0 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-bold text-slate-800 dark:text-stone-200">
            2. 扭轉向列型 LCD 像素開關模擬器
          </span>
          <UButton
            size="xs"
            :color="lcdVoltageOn ? 'error' : 'success'"
            variant="solid"
            :icon="lcdVoltageOn ? 'i-lucide-zap' : 'i-lucide-sun'"
            @click="lcdVoltageOn = !lcdVoltageOn; emit('complete')"
          >
            {{ lcdVoltageOn ? '通電（Voltage ON · 暗態）' : '斷電（Voltage OFF · 亮態）' }}
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg
            viewBox="0 0 360 165"
            class="w-full h-auto max-w-full select-none rounded-lg border border-stone-200 dark:border-stone-700"
            role="img"
            aria-label="扭轉向列型LCD偏振光開關示意圖"
          >
            <rect x="0" y="0" width="360" height="165" fill="var(--chem-svg-surface)" />

            <!-- Vertical Polarizer -->
            <rect x="34" y="24" width="24" height="104" rx="3" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="1.5" />
            <line v-for="x in [40, 46, 52]" :key="x" :x1="x" y1="30" :x2="x" y2="122" stroke="#0d9488" stroke-width="1" />
            <text x="46" y="144" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">垂直偏光片</text>

            <!-- Liquid Crystal Layer -->
            <rect x="94" y="24" width="132" height="104" rx="4" fill="var(--chem-svg-surface-alt)" stroke="var(--chem-svg-axis)" stroke-dasharray="3 3" />
            <g v-if="!lcdVoltageOn">
              <!-- Twisted 90 deg rods -->
              <rect x="112" y="54" width="10" height="44" rx="5" fill="#0d9488" />
              <rect x="142" y="56" width="10" height="40" rx="5" fill="#0d9488" transform="rotate(30 147 76)" />
              <rect x="172" y="58" width="10" height="36" rx="5" fill="#0d9488" transform="rotate(60 177 76)" />
              <rect x="194" y="71" width="28" height="10" rx="5" fill="#0d9488" />
              <text x="160" y="144" text-anchor="middle" font-size="10" font-weight="600" fill="var(--chem-svg-teal-text)">
                液晶扭轉 90°（光偏振旋轉）
              </text>
            </g>
            <g v-else>
              <!-- Aligned horizontally along electric field -->
              <rect v-for="x in [104, 136, 168, 198]" :key="x" :x="x" y="71" width="24" height="10" rx="5" fill="#e11d48" />
              <text x="160" y="144" text-anchor="middle" font-size="10" font-weight="600" fill="var(--chem-svg-rose-text)">
                液晶順電場拉直（光偏振不變）
              </text>
            </g>

            <!-- Horizontal Polarizer -->
            <rect x="256" y="24" width="24" height="104" rx="3" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="1.5" />
            <line v-for="y in [38, 56, 74, 92, 110]" :key="y" x1="260" :y1="y" x2="276" :y2="y" stroke="#d97706" stroke-width="1" />
            <text x="268" y="144" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">水平偏光片</text>

            <!-- Light Ray -->
            <line x1="8" y1="76" x2="256" y2="76" stroke="#f59e0b" stroke-width="2.5" />
            <line
              v-if="!lcdVoltageOn"
              x1="280"
              y1="76"
              x2="348"
              y2="76"
              stroke="#f59e0b"
              stroke-width="3"
            />
            <!-- Output Pixel Box -->
            <rect
              x="312"
              y="46"
              width="38"
              height="60"
              rx="6"
              :fill="lcdVoltageOn ? '#1c1917' : '#fef3c7'"
              :stroke="lcdVoltageOn ? '#e11d48' : '#d97706'"
              stroke-width="2"
            />
            <text
              x="331"
              y="80"
              text-anchor="middle"
              font-size="11"
              font-weight="700"
              :fill="lcdVoltageOn ? '#fda4af' : '#b45309'"
            >
              {{ lcdVoltageOn ? '暗' : '亮' }}
            </text>
          </svg>

          <p class="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-stone-400">
            {{
              lcdVoltageOn
                ? '施加電壓後，液晶分子順著電場方向排齊，不再旋轉光線偏振方向；垂直偏振光被後方的水平偏光片完全擋住，因此該像素呈現黑色（暗態）。'
                : '未通電時，向列型液晶自然扭轉 90°，把通過垂直偏光片的光線同步轉成水平偏振光，順利穿過水平偏光片並反射，像素呈現明亮狀態！'
            }}
          </p>
        </div>
      </div>
    </div>

    <!-- Part 3: Molecular Features Detector -->
    <div class="mt-5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4">
      <div class="text-xs font-bold text-slate-800 dark:text-stone-200 mb-2">
        3. 分子結構診斷：哪種分子最可能形成液晶相？
      </div>
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="cand in LIQUID_CRYSTAL_CANDIDATES"
          :key="cand.id"
          size="xs"
          :color="selectedCandidateId === cand.id ? 'primary' : 'neutral'"
          :variant="selectedCandidateId === cand.id ? 'solid' : 'outline'"
          @click="selectedCandidateId = cand.id; emit('complete')"
        >
          {{ cand.nameZh }}
        </UButton>
      </div>
      <div class="mt-3 rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-3">
        <div class="flex flex-wrap items-center gap-2">
          <span class="font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-stone-100">
            {{ currentCandidate.formulaLabel }}
          </span>
          <UBadge :color="currentCandidate.isLiquidCrystal ? 'success' : 'error'" variant="subtle">
            {{ currentCandidate.isLiquidCrystal ? '具液晶潛力' : '不易形成液晶' }}
          </UBadge>
        </div>
        <div class="mt-1.5 flex flex-wrap gap-1.5">
          <UBadge
            v-for="feat in currentCandidate.features"
            :key="feat"
            size="xs"
            color="neutral"
            variant="soft"
          >
            {{ feat }}
          </UBadge>
        </div>
        <p class="mt-2 text-xs sm:text-sm text-slate-600 dark:text-stone-400">
          {{ currentCandidate.explanation }}
        </p>
      </div>
    </div>
  </section>
</template>
