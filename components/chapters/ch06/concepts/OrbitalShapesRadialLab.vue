<script setup lang="ts">
import { ORBITAL_SHAPES, sampleHydrogenSOrbital } from '~/utils/ch06Chem'
import type { OrbitalShapeInfo } from '~/utils/ch06Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedSN = ref<1 | 2 | 3>(2)
const curveMode = ref<'radial' | 'density'>('radial')
const selectedShapeId = ref<OrbitalShapeInfo['id']>('dxy')

const radialSample = computed(() => sampleHydrogenSOrbital(selectedSN.value, 1000, 180))
const activeShape = computed(
  () => ORBITAL_SHAPES.find((s) => s.id === selectedShapeId.value) ?? ORBITAL_SHAPES[0]!
)

// Build SVG path for radial probability or probability density
const curvePath = computed(() => {
  const pts = radialSample.value.points
  const x0 = 42
  const w = 328
  const yBase = 152
  const h = 118
  return pts
    .map((p, idx) => {
      const x = x0 + (p.rPm / 1000) * w
      const val = curveMode.value === 'radial' ? p.radialProbNorm : p.psiSquaredNorm
      const y = yBase - val * h
      return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`
    })
    .join(' ')
})

const areaPath = computed(() => `${curvePath.value} L 370 152 L 42 152 Z`)

function mapRToX(rPm: number): number {
  return 42 + (rPm / 1000) * 328
}

function selectS(n: 1 | 2 | 3) {
  selectedSN.value = n
  emit('complete')
}

function selectMode(mode: 'radial' | 'density') {
  curveMode.value = mode
  emit('complete')
}

function selectShape(id: OrbitalShapeInfo['id']) {
  selectedShapeId.value = id
  emit('complete')
}

function resetDefaults() {
  selectedSN.value = 2
  curveMode.value = 'radial'
  selectedShapeId.value = 'dxy'
}
</script>

<template>
  <section
    id="sec-orbital-shapes"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 軌域形狀與徑向機率分布
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          s、p、d 軌域輪廓、徑向機率函數與節面（Representations of Orbitals）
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
        背景故事 · 電子雲不是一團均勻的霧
      </div>
      如果我們把原子周圍找到電子的機率畫成雲圖，會發現它充滿了精巧的幾何結構！對球對稱的 <strong>s 軌域</strong>而言，單點機率密度 <span class="font-mono">[ψ(r)]²</span> 在原子核處最高，但把距離為 <span class="font-mono">r</span> 的整個球殼面積 <span class="font-mono">4πr²</span> 加總起來，就得到更有用的<strong>徑向機率函數（Radial Probability Function）</strong> <span class="font-mono font-semibold">4πr²[ψ(r)]²</span>——在氫原子 <span class="font-mono">1s</span> 軌域中，它恰好在波耳半徑 <span class="font-mono">52.9 pm</span> 達到高峰；而在 <span class="font-mono">2s</span>、<span class="font-mono">3s</span> 中，會出現機率完全為零的球形<strong>節面（Node）</strong>。至於 <strong>p</strong> 與 <strong>d</strong> 軌域，則具有明確的空間方向性，這是未來形成化學鍵與分子幾何的基礎。
    </div>

    <div class="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
      <!-- Left: 1s / 2s / 3s Radial Probability Lab -->
      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3 min-w-0">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
            1. 氫原子 ns 軌域：徑向機率 vs. 機率密度
          </h3>
          <div class="flex flex-wrap gap-1.5">
            <UButton
              v-for="n in ([1, 2, 3] as const)"
              :key="`s-${n}`"
              size="xs"
              :color="selectedSN === n ? 'primary' : 'neutral'"
              :variant="selectedSN === n ? 'solid' : 'outline'"
              @click="selectS(n)"
            >
              {{ n }}s
            </UButton>
          </div>
        </div>

        <div class="flex flex-wrap gap-2">
          <UButton
            size="xs"
            :color="curveMode === 'radial' ? 'secondary' : 'neutral'"
            :variant="curveMode === 'radial' ? 'solid' : 'soft'"
            @click="selectMode('radial')"
          >
            徑向機率函數 4πr²[ψ(r)]²
          </UButton>
          <UButton
            size="xs"
            :color="curveMode === 'density' ? 'secondary' : 'neutral'"
            :variant="curveMode === 'density' ? 'solid' : 'soft'"
            @click="selectMode('density')"
          >
            單點機率密度 [ψ(r)]²
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-3">
          <svg viewBox="0 0 390 184" class="w-full h-auto max-w-full select-none" role="img" aria-label="氫原子 s 軌域徑向機率曲線">
            <!-- Axes -->
            <line x1="42" y1="152" x2="374" y2="152" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line x1="42" y1="22" x2="42" y2="152" stroke="var(--chem-svg-axis)" stroke-width="1.5" />

            <!-- Filled area & curve -->
            <path :d="areaPath" :fill="curveMode === 'radial' ? 'var(--chem-svg-area-teal)' : 'var(--chem-svg-area-amber)'" opacity="0.7" />
            <path :d="curvePath" fill="none" :stroke="curveMode === 'radial' ? '#0d9488' : '#d97706'" stroke-width="2.6" />

            <!-- Node markers -->
            <g v-for="(nodePm, idx) in radialSample.nodesPm" :key="`n-${idx}`">
              <circle :cx="mapRToX(nodePm)" cy="152" r="4.5" fill="#e11d48" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
              <text :x="mapRToX(nodePm)" y="140" text-anchor="middle" font-size="10" font-weight="700" fill="var(--chem-svg-rose-text)">
                節點
              </text>
            </g>

            <!-- Most probable radius marker (radial mode) -->
            <g v-if="curveMode === 'radial'">
              <line
                :x1="mapRToX(radialSample.mostProbablePm)"
                y1="30"
                :x2="mapRToX(radialSample.mostProbablePm)"
                y2="152"
                stroke="#0f766e"
                stroke-width="1.2"
                stroke-dasharray="3 3"
              />
              <text
                :x="Math.min(320, Math.max(92, mapRToX(radialSample.mostProbablePm)))"
                y="24"
                text-anchor="middle"
                font-size="11"
                font-weight="700"
                fill="var(--chem-svg-teal-text)"
              >
                最可能距離 ≈ {{ radialSample.mostProbablePm }} pm
              </text>
            </g>

            <!-- X ticks -->
            <text x="42" y="166" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">0</text>
            <text x="206" y="166" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">500</text>
            <text x="370" y="166" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">1000</text>
            <text x="206" y="180" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)">
              距原子核距離 r (pm)
            </text>
            <text x="15" y="88" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)" transform="rotate(-90 15 88)">
              {{ curveMode === 'radial' ? '4πr²ψ²' : 'ψ²(r)' }}
            </text>
          </svg>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center text-xs">
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">波峰數 (= n)</div>
            <div class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ radialSample.peakCount }}</div>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">徑向節點 (= n−1)</div>
            <div class="font-mono font-bold text-rose-600 dark:text-rose-400">{{ radialSample.nodeCount }}</div>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">最大峰半徑</div>
            <div class="font-mono font-bold text-slate-800 dark:text-stone-100">~{{ radialSample.mostProbablePm }} pm</div>
          </div>
        </div>
      </div>

      <!-- Right: s, p, d Contour & Nodal Plane Viewer -->
      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3 min-w-0">
        <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
          2. 90% 等機率輪廓圖與角節面檢視（s / p / d 軌域）
        </h3>

        <div class="flex flex-wrap gap-1.5">
          <UButton
            v-for="shape in ORBITAL_SHAPES"
            :key="shape.id"
            size="xs"
            :color="selectedShapeId === shape.id ? 'primary' : 'neutral'"
            :variant="selectedShapeId === shape.id ? 'solid' : 'soft'"
            @click="selectShape(shape.id)"
          >
            {{ shape.label.replace(' 軌域', '') }}
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-3">
          <svg viewBox="0 0 320 190" class="w-full h-auto max-w-[300px] mx-auto select-none" role="img" :aria-label="`${activeShape.label}輪廓示意圖`">
            <!-- 3D-like axes (z vertical, y right, x down-left) -->
            <line x1="160" y1="18" x2="160" y2="174" stroke="var(--chem-svg-axis)" stroke-width="1.2" />
            <line x1="56" y1="96" x2="264" y2="96" stroke="var(--chem-svg-axis)" stroke-width="1.2" />
            <line x1="106" y1="146" x2="214" y2="46" stroke="var(--chem-svg-axis)" stroke-width="1.2" stroke-dasharray="3 3" />
            <text x="168" y="24" font-size="11" font-weight="700" fill="var(--chem-svg-muted)">z</text>
            <text x="268" y="100" font-size="11" font-weight="700" fill="var(--chem-svg-muted)">y</text>
            <text x="96" y="154" font-size="11" font-weight="700" fill="var(--chem-svg-muted)">x</text>

            <!-- s orbital -->
            <g v-if="activeShape.id === 's'">
              <circle cx="160" cy="96" r="52" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="2.4" opacity="0.88" />
              <circle cx="144" cy="80" r="12" fill="#ffffff" opacity="0.28" />
            </g>

            <!-- pz orbital -->
            <g v-else-if="activeShape.id === 'pz'">
              <ellipse cx="160" cy="56" rx="22" ry="38" fill="var(--chem-svg-area-rose)" stroke="#e11d48" stroke-width="2.2" />
              <ellipse cx="160" cy="136" rx="22" ry="38" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="2.2" />
              <ellipse cx="160" cy="96" rx="58" ry="12" fill="none" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4 3" />
            </g>

            <!-- py orbital -->
            <g v-else-if="activeShape.id === 'py'">
              <ellipse cx="118" cy="96" rx="38" ry="22" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="2.2" />
              <ellipse cx="202" cy="96" rx="38" ry="22" fill="var(--chem-svg-area-rose)" stroke="#e11d48" stroke-width="2.2" />
              <line x1="160" y1="32" x2="160" y2="160" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4 3" />
            </g>

            <!-- px orbital -->
            <g v-else-if="activeShape.id === 'px'">
              <ellipse cx="132" cy="122" rx="34" ry="20" transform="rotate(-42 132 122)" fill="var(--chem-svg-area-rose)" stroke="#e11d48" stroke-width="2.2" />
              <ellipse cx="188" cy="70" rx="34" ry="20" transform="rotate(-42 188 70)" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="2.2" />
            </g>

            <!-- Four-leaf clover d orbitals -->
            <g v-else-if="activeShape.id === 'dxy' || activeShape.id === 'dxz' || activeShape.id === 'dyz'">
              <ellipse cx="126" cy="64" rx="18" ry="34" transform="rotate(-45 126 64)" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="2" />
              <ellipse cx="194" cy="128" rx="18" ry="34" transform="rotate(-45 194 128)" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="2" />
              <ellipse cx="194" cy="64" rx="18" ry="34" transform="rotate(45 194 64)" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="2" />
              <ellipse cx="126" cy="128" rx="18" ry="34" transform="rotate(45 126 128)" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="2" />
            </g>

            <!-- dx2-y2 (along axes) -->
            <g v-else-if="activeShape.id === 'dx2-y2'">
              <ellipse cx="114" cy="96" rx="38" ry="16" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="2" />
              <ellipse cx="206" cy="96" rx="38" ry="16" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="2" />
              <ellipse cx="134" cy="120" rx="30" ry="14" transform="rotate(-42 134 120)" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="2" />
              <ellipse cx="186" cy="72" rx="30" ry="14" transform="rotate(-42 186 72)" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="2" />
            </g>

            <!-- dz2 (lobes along z + torus ring) -->
            <g v-else-if="activeShape.id === 'dz2'">
              <ellipse cx="160" cy="54" rx="20" ry="36" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="2.2" />
              <ellipse cx="160" cy="138" rx="20" ry="36" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="2.2" />
              <ellipse cx="160" cy="96" rx="52" ry="15" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="2.2" opacity="0.88" />
              <ellipse cx="160" cy="96" rx="20" ry="6" fill="var(--chem-svg-surface)" stroke="#0d9488" stroke-width="1.4" />
            </g>

            <!-- Nucleus dot -->
            <circle cx="160" cy="96" r="3.5" fill="var(--chem-svg-text)" />
          </svg>
        </div>

        <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 text-xs space-y-1.5 text-slate-700 dark:text-stone-300">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="font-bold text-slate-900 dark:text-stone-100">{{ activeShape.label }}（l = {{ activeShape.l }}，最小 n = {{ activeShape.minN }}）</span>
            <UBadge color="secondary" variant="subtle">
              角節面數 = l = {{ activeShape.nodalPlanesCount }}
            </UBadge>
          </div>
          <p>{{ activeShape.geometryDesc }}</p>
          <p class="text-[11px] text-slate-500 dark:text-stone-400">
            <strong>節面位置：</strong>{{ activeShape.nodalPlanesDesc }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
