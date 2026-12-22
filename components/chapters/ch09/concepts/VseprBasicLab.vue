<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  LONE_PAIR_COMPRESSION_SERIES,
  predictVseprGeometry
} from '~/utils/ch09Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const totalDomains = ref<2 | 3 | 4>(4)
const lonePairs = ref<number>(0)
const selectedCompressionId = ref<string>('ch4')

const maxLonePairs = computed(() => Math.max(0, totalDomains.value - 2))

const bondingDomains = computed(() => totalDomains.value - lonePairs.value)

const prediction = computed(() =>
  predictVseprGeometry(bondingDomains.value, lonePairs.value)
)

const selectedCompression = computed(
  () =>
    LONE_PAIR_COMPRESSION_SERIES.find((c) => c.id === selectedCompressionId.value) ??
    LONE_PAIR_COMPRESSION_SERIES[0]!
)

function selectDomains(n: 2 | 3 | 4) {
  totalDomains.value = n
  if (lonePairs.value > n - 2) {
    lonePairs.value = 0
  }
  emit('complete')
}

function selectLonePairs(lp: number) {
  lonePairs.value = lp
  emit('complete')
}

function selectCompression(id: string) {
  selectedCompressionId.value = id
  emit('complete')
}

function resetLab() {
  totalDomains.value = 4
  lonePairs.value = 0
  selectedCompressionId.value = 'ch4'
}

// 3D-projected coordinates for 2, 3, 4 domains around center (180, 118)
interface DomainVec {
  x: number
  y: number
  depth: 'plane' | 'front' | 'back'
  isLonePair: boolean
}

const domainVectors = computed<DomainVec[]>(() => {
  const n = totalDomains.value
  const lp = lonePairs.value
  if (n === 2) {
    return [
      { x: 78, y: 118, depth: 'plane', isLonePair: false },
      { x: 282, y: 118, depth: 'plane', isLonePair: false }
    ]
  }
  if (n === 3) {
    return [
      { x: 180, y: 34, depth: 'plane', isLonePair: lp >= 1 },
      { x: 104, y: 164, depth: 'plane', isLonePair: false },
      { x: 256, y: 164, depth: 'plane', isLonePair: false }
    ]
  }
  // n === 4 (tetrahedral projection: top, back-left dashed, front-left wedge, right plane)
  return [
    { x: 180, y: 32, depth: 'plane', isLonePair: lp >= 1 },
    { x: 268, y: 146, depth: 'plane', isLonePair: lp >= 2 },
    { x: 118, y: 176, depth: 'front', isLonePair: false },
    { x: 102, y: 110, depth: 'back', isLonePair: false }
  ]
})

// Dynamic bond angle SVG coordinates for CH4 / NH3 / H2O comparison
const compressionAngleGeometry = computed(() => {
  const deg = selectedCompression.value.measuredAngleDeg
  const halfRad = ((deg / 2) * Math.PI) / 180
  const len = 72
  const cx = 180
  const cy = 96
  const x1 = cx - len * Math.sin(halfRad)
  const y1 = cy + len * Math.cos(halfRad)
  const x2 = cx + len * Math.sin(halfRad)
  const y2 = cy + len * Math.cos(halfRad)
  return { cx, cy, x1, y1, x2, y2, deg }
})
</script>

<template>
  <section
    id="sec-vsepr-basic"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="primary" variant="subtle" size="sm">核心概念 · 立體形狀與 VSEPR</UBadge>
        <h2 class="mt-2 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          立體分子形狀與 VSEPR 基礎模型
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
        背景故事 · 為什麼 3D 形狀決定了分子的命運？
      </div>
      自然界中的「蜜蜂蘭」靠著酷似雌蜂腹部的立體花瓣誘騙雄蜂前來授粉；DNA 也靠精準的雙螺旋結構才能儲存遺傳密碼。然而紙上平面的路易斯結構式只畫出了原子怎麼相連，並看不出分子的真實 3D 骨架。想像把幾顆氣球綁在同一點——它們會自然彼此推開、盡量遠離。原子周圍帶負電的<strong>電子域（Electron Domains）</strong>也一樣：無論是單鍵、雙鍵、三鍵或孤對電子，各自算作 <strong>1 個電子域</strong>，並透過<strong>價層電子對排斥模型（VSEPR Model）</strong>找出斥力最小的立體排布。
    </div>

    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <!-- Controls & readout -->
      <div class="lg:col-span-5 min-w-0 space-y-4">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-4">
          <div>
            <div class="text-xs font-semibold text-slate-600 dark:text-stone-400 mb-2">
              1. 選擇中心原子的總電子域數（2–4 個）
            </div>
            <div class="flex flex-wrap gap-2">
              <UButton
                v-for="n in ([2, 3, 4] as const)"
                :key="n"
                size="sm"
                :color="totalDomains === n ? 'primary' : 'neutral'"
                :variant="totalDomains === n ? 'solid' : 'outline'"
                @click="selectDomains(n)"
              >
                {{ n }} 個電子域
              </UButton>
            </div>
          </div>

          <div>
            <div class="text-xs font-semibold text-slate-600 dark:text-stone-400 mb-2">
              2. 設定孤對電子（Nonbonding Pairs）數量
            </div>
            <div class="flex flex-wrap gap-2">
              <UButton
                v-for="lp in maxLonePairs + 1"
                :key="lp - 1"
                size="sm"
                :color="lonePairs === lp - 1 ? 'secondary' : 'neutral'"
                :variant="lonePairs === lp - 1 ? 'solid' : 'outline'"
                @click="selectLonePairs(lp - 1)"
              >
                {{ lp - 1 }} 對孤對電子
              </UButton>
            </div>
          </div>

          <div
            v-if="prediction"
            class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/35 p-3.5 space-y-2"
          >
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-medium text-teal-800 dark:text-teal-300">代表分子</span>
              <UBadge color="primary" variant="soft" size="sm">
                {{ prediction.exampleFormula }}（{{ prediction.exampleNameZh }}）
              </UBadge>
            </div>
            <div class="grid grid-cols-2 gap-2 pt-1">
              <div class="rounded-lg bg-white/80 dark:bg-stone-900/70 p-2.5 border border-stone-200/70 dark:border-stone-700/60">
                <div class="text-[11px] text-slate-500 dark:text-stone-400">電子域幾何</div>
                <div class="text-sm font-bold text-slate-900 dark:text-stone-100 mt-0.5">
                  {{ prediction.electronDomainGeometryZh }}
                </div>
                <div class="text-[11px] text-slate-500 dark:text-stone-400">
                  {{ prediction.electronDomainGeometryEn }}
                </div>
              </div>
              <div class="rounded-lg bg-white/80 dark:bg-stone-900/70 p-2.5 border border-stone-200/70 dark:border-stone-700/60">
                <div class="text-[11px] text-slate-500 dark:text-stone-400">分子幾何（只看原子）</div>
                <div class="text-sm font-bold text-teal-700 dark:text-teal-300 mt-0.5">
                  {{ prediction.molecularGeometryZh }}
                </div>
                <div class="text-[11px] text-slate-500 dark:text-stone-400">
                  {{ prediction.molecularGeometryEn }}
                </div>
              </div>
            </div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs pt-1 text-slate-700 dark:text-stone-300">
              <span>預測鍵角：<strong class="text-slate-900 dark:text-stone-100">{{ prediction.idealAngleLabel }}</strong></span>
              <span>鍵結域 / 孤對：<strong>{{ bondingDomains }} / {{ lonePairs }}</strong></span>
            </div>
            <p class="text-xs leading-relaxed text-slate-600 dark:text-stone-300 pt-1 border-t border-teal-200/70 dark:border-teal-800/60">
              {{ prediction.distortionNote }}
            </p>
          </div>
        </div>
      </div>

      <!-- 3D Projection SVG -->
      <div class="lg:col-span-7 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span class="text-xs font-semibold text-slate-700 dark:text-stone-300">
              3D 立體投影（實線＝紙面內、粗楔形＝朝向你、虛線＝深入紙背）
            </span>
            <span class="text-xs text-slate-500 dark:text-stone-400">
              紫雲＝孤對電子域
            </span>
          </div>

          <svg viewBox="0 0 360 220" class="w-full h-auto max-w-full select-none" role="img" aria-label="VSEPR 分子幾何示意圖">
            <!-- Guide polygon for 4-domain tetrahedron -->
            <polygon
              v-if="totalDomains === 4"
              points="180,32 268,146 118,176 102,110"
              fill="none"
              stroke="var(--chem-svg-grid-slate)"
              stroke-dasharray="4 4"
              stroke-width="1.2"
            />
            <polygon
              v-if="totalDomains === 3"
              points="180,34 104,164 256,164"
              fill="none"
              stroke="var(--chem-svg-grid-slate)"
              stroke-dasharray="4 4"
              stroke-width="1.2"
            />

            <!-- Bonds and Lone Pair Lobes -->
            <g v-for="(vec, idx) in domainVectors" :key="idx">
              <!-- Lone pair balloon lobe -->
              <g v-if="vec.isLonePair">
                <line
                  x1="180"
                  y1="118"
                  :x2="180 + (vec.x - 180) * 0.72"
                  :y2="118 + (vec.y - 118) * 0.72"
                  stroke="#a855f7"
                  stroke-width="18"
                  stroke-linecap="round"
                  opacity="0.22"
                />
                <circle
                  :cx="180 + (vec.x - 180) * 0.78"
                  :cy="118 + (vec.y - 118) * 0.78"
                  r="20"
                  fill="#a855f7"
                  opacity="0.24"
                  stroke="#9333ea"
                  stroke-width="1.5"
                  stroke-dasharray="3 3"
                />
                <circle
                  :cx="180 + (vec.x - 180) * 0.78 - 5"
                  :cy="118 + (vec.y - 118) * 0.78"
                  r="3.2"
                  fill="#9333ea"
                />
                <circle
                  :cx="180 + (vec.x - 180) * 0.78 + 5"
                  :cy="118 + (vec.y - 118) * 0.78"
                  r="3.2"
                  fill="#9333ea"
                />
              </g>

              <!-- Bonding domain -->
              <g v-else>
                <!-- Dashed bond (into page) -->
                <line
                  v-if="vec.depth === 'back'"
                  x1="180"
                  y1="118"
                  :x2="vec.x"
                  :y2="vec.y"
                  stroke="var(--chem-svg-axis)"
                  stroke-width="5"
                  stroke-dasharray="4 4"
                />
                <!-- Heavy wedge bond (out of page) -->
                <polygon
                  v-else-if="vec.depth === 'front'"
                  :points="`180,118 ${vec.x - 7},${vec.y - 4} ${vec.x + 7},${vec.y + 4}`"
                  fill="var(--chem-svg-axis)"
                />
                <!-- Regular in-plane bond -->
                <line
                  v-else
                  x1="180"
                  y1="118"
                  :x2="vec.x"
                  :y2="vec.y"
                  stroke="var(--chem-svg-axis)"
                  stroke-width="4"
                  stroke-linecap="round"
                />

                <!-- Outer atom B -->
                <circle
                  :cx="vec.x"
                  :cy="vec.y"
                  r="16"
                  fill="#0d9488"
                  stroke="var(--chem-svg-point-stroke)"
                  stroke-width="2"
                />
                <text
                  :x="vec.x"
                  :y="vec.y + 4"
                  text-anchor="middle"
                  class="fill-white text-[12px] font-bold"
                >
                  B
                </text>
              </g>
            </g>

            <!-- Central atom A -->
            <circle
              cx="180"
              cy="118"
              r="21"
              fill="#f59e0b"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="2.5"
            />
            <text x="180" y="123" text-anchor="middle" class="fill-white text-[13px] font-bold">
              A
            </text>

            <!-- Angle readout -->
            <text
              x="180"
              y="208"
              text-anchor="middle"
              class="fill-slate-700 dark:fill-stone-300 text-[12px] font-semibold"
            >
              {{ prediction?.molecularGeometryZh }}（理想夾角 {{ prediction?.idealAngleLabel }}）
            </text>
          </svg>
        </div>
      </div>
    </div>

    <!-- Lone-Pair & Multiple-Bond Compression Comparison -->
    <div class="mt-6 pt-5 border-t border-stone-200 dark:border-stone-800">
      <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
        進階微調：為何孤對電子與雙鍵會「壓縮」鍵角？
      </h3>
      <p class="mt-1 text-xs sm:text-sm text-slate-600 dark:text-stone-400">
        孤對電子只受單一原子核吸引，雲團比鍵結電子更「胖」；多重鍵（如雙鍵）電子密度也比單鍵更高。排斥力大小順序為：<strong>孤對–孤對 &gt; 孤對–鍵結 &gt; 鍵結–鍵結</strong>。
      </p>

      <div class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div class="lg:col-span-6 min-w-0 space-y-3">
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="item in LONE_PAIR_COMPRESSION_SERIES"
              :key="item.id"
              size="sm"
              :color="selectedCompressionId === item.id ? 'primary' : 'neutral'"
              :variant="selectedCompressionId === item.id ? 'solid' : 'outline'"
              @click="selectCompression(item.id)"
            >
              {{ item.formula }}（{{ item.measuredAngleDeg }}°）
            </UButton>
          </div>

          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-3.5 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="font-bold text-slate-900 dark:text-stone-100 text-sm">
                {{ selectedCompression.formula }} · {{ selectedCompression.nameZh }}（{{ selectedCompression.molecularGeometryZh }}）
              </span>
              <UBadge color="secondary" variant="subtle" size="sm">
                孤對電子：{{ selectedCompression.nonbondingDomains }} 對
              </UBadge>
            </div>
            <p class="text-xs sm:text-sm text-slate-600 dark:text-stone-300 leading-relaxed">
              {{ selectedCompression.explanation }}
            </p>
            <div class="text-xs text-amber-800 dark:text-amber-300 bg-amber-50/70 dark:bg-amber-950/30 rounded-lg px-3 py-2 border border-amber-200/80 dark:border-amber-800/60">
              雙鍵同樣具較大斥力：光氣（Cl₂C=O）雖為平面三角形（理想 120°），但 C=O 雙鍵將 Cl–C–Cl 鍵角壓縮至 <strong>111.4°</strong>，使 Cl–C=O 撐大至 <strong>124.3°</strong>。
            </div>
          </div>
        </div>

        <div class="lg:col-span-6 min-w-0">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3">
            <svg viewBox="0 0 360 190" class="w-full h-auto max-w-full select-none" role="img" aria-label="孤對電子壓縮鍵角示意圖">
              <!-- Lone pair clouds on top -->
              <ellipse
                v-if="selectedCompression.nonbondingDomains >= 1"
                :cx="selectedCompression.nonbondingDomains === 2 ? 155 : 180"
                cy="52"
                rx="24"
                ry="32"
                fill="#a855f7"
                opacity="0.22"
                stroke="#9333ea"
                stroke-width="1.4"
                stroke-dasharray="3 3"
              />
              <ellipse
                v-if="selectedCompression.nonbondingDomains === 2"
                cx="205"
                cy="52"
                rx="24"
                ry="32"
                fill="#a855f7"
                opacity="0.22"
                stroke="#9333ea"
                stroke-width="1.4"
                stroke-dasharray="3 3"
              />
              <text
                v-if="selectedCompression.nonbondingDomains > 0"
                x="180"
                y="26"
                text-anchor="middle"
                class="fill-purple-700 dark:fill-purple-300 text-[11px] font-semibold"
              >
                {{ selectedCompression.nonbondingDomains }} 對孤對電子向下推擠
              </text>

              <!-- Two H-X bonds -->
              <line
                :x1="compressionAngleGeometry.cx"
                :y1="compressionAngleGeometry.cy"
                :x2="compressionAngleGeometry.x1"
                :y2="compressionAngleGeometry.y1"
                stroke="var(--chem-svg-axis)"
                stroke-width="4"
                stroke-linecap="round"
              />
              <line
                :x1="compressionAngleGeometry.cx"
                :y1="compressionAngleGeometry.cy"
                :x2="compressionAngleGeometry.x2"
                :y2="compressionAngleGeometry.y2"
                stroke="var(--chem-svg-axis)"
                stroke-width="4"
                stroke-linecap="round"
              />

              <!-- Angle arc -->
              <path
                :d="`M ${compressionAngleGeometry.cx - 28} ${compressionAngleGeometry.cy + 24} Q ${compressionAngleGeometry.cx} ${compressionAngleGeometry.cy + 46} ${compressionAngleGeometry.cx + 28} ${compressionAngleGeometry.cy + 24}`"
                fill="none"
                stroke="#0d9488"
                stroke-width="2"
              />
              <text
                :x="compressionAngleGeometry.cx"
                :y="compressionAngleGeometry.cy + 58"
                text-anchor="middle"
                class="fill-teal-700 dark:fill-teal-300 text-[13px] font-bold"
              >
                實測鍵角 {{ compressionAngleGeometry.deg }}°
              </text>

              <!-- Atoms -->
              <circle :cx="compressionAngleGeometry.x1" :cy="compressionAngleGeometry.y1" r="13" fill="#0d9488" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
              <text :x="compressionAngleGeometry.x1" :y="compressionAngleGeometry.y1 + 4" text-anchor="middle" class="fill-white text-[11px] font-bold">H</text>
              <circle :cx="compressionAngleGeometry.x2" :cy="compressionAngleGeometry.y2" r="13" fill="#0d9488" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
              <text :x="compressionAngleGeometry.x2" :y="compressionAngleGeometry.y2 + 4" text-anchor="middle" class="fill-white text-[11px] font-bold">H</text>
              <circle :cx="compressionAngleGeometry.cx" :cy="compressionAngleGeometry.cy" r="18" fill="#f59e0b" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
              <text :x="compressionAngleGeometry.cx" :y="compressionAngleGeometry.cy + 4" text-anchor="middle" class="fill-white text-[12px] font-bold">
                {{ selectedCompression.id === 'ch4' ? 'C' : selectedCompression.id === 'nh3' ? 'N' : 'O' }}
              </text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
