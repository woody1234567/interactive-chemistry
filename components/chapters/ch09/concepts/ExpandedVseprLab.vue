<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  count90DegreeInteractions,
  MULTI_CENTER_MOLECULES,
  predictVseprGeometry
} from '~/utils/ch09Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

interface ExpandedPreset {
  id: string
  formula: string
  bonding: number
  nonbonding: number
}

const expandedPresets: ExpandedPreset[] = [
  { id: 'pcl5', formula: 'PCl₅', bonding: 5, nonbonding: 0 },
  { id: 'sf4', formula: 'SF₄', bonding: 4, nonbonding: 1 },
  { id: 'clf3', formula: 'ClF₃', bonding: 3, nonbonding: 2 },
  { id: 'xef2', formula: 'XeF₂', bonding: 2, nonbonding: 3 },
  { id: 'sf6', formula: 'SF₆', bonding: 6, nonbonding: 0 },
  { id: 'if5', formula: 'IF₅', bonding: 5, nonbonding: 1 },
  { id: 'xef4', formula: 'XeF₄', bonding: 4, nonbonding: 2 }
]

const selectedExpandedId = ref<string>('sf4')
const lonePairPositionTest = ref<'equatorial' | 'axial'>('equatorial')
const selectedMultiMolId = ref<string>('acetic-acid')
const selectedCenterId = ref<string>('c2')

const currentPreset = computed(
  () => expandedPresets.find((p) => p.id === selectedExpandedId.value) ?? expandedPresets[1]!
)

const expandedPrediction = computed(() =>
  predictVseprGeometry(currentPreset.value.bonding, currentPreset.value.nonbonding)
)

const repulsionStats = computed(() => count90DegreeInteractions(lonePairPositionTest.value))

const currentMultiMol = computed(
  () => MULTI_CENTER_MOLECULES.find((m) => m.id === selectedMultiMolId.value) ?? MULTI_CENTER_MOLECULES[0]!
)

const currentCenter = computed(
  () =>
    currentMultiMol.value.centers.find((c) => c.id === selectedCenterId.value) ??
    currentMultiMol.value.centers[0]!
)

function pickExpanded(id: string) {
  selectedExpandedId.value = id
  emit('complete')
}

function pickLonePairPos(pos: 'equatorial' | 'axial') {
  lonePairPositionTest.value = pos
  emit('complete')
}

function pickMultiMol(id: string) {
  selectedMultiMolId.value = id
  const mol = MULTI_CENTER_MOLECULES.find((m) => m.id === id)
  if (mol?.centers[0]) {
    selectedCenterId.value = mol.centers[0].id
  }
  emit('complete')
}

function pickCenter(id: string) {
  selectedCenterId.value = id
  emit('complete')
}

function resetLab() {
  selectedExpandedId.value = 'sf4'
  lonePairPositionTest.value = 'equatorial'
  selectedMultiMolId.value = 'acetic-acid'
  selectedCenterId.value = 'c2'
}

// 5-domain & 6-domain projected vertices around (180, 115)
interface ExpandedSite {
  x: number
  y: number
  role: 'axial' | 'equatorial'
  isLonePair: boolean
}

const expandedSites = computed<ExpandedSite[]>(() => {
  const { bonding, nonbonding } = currentPreset.value
  const total = bonding + nonbonding
  if (total === 5) {
    // 2 axial (top, bottom) + 3 equatorial (left, front-right, back-right)
    // Lone pairs ALWAYS occupy equatorial positions first
    return [
      { x: 180, y: 30, role: 'axial', isLonePair: false },
      { x: 180, y: 200, role: 'axial', isLonePair: false },
      { x: 96, y: 115, role: 'equatorial', isLonePair: nonbonding >= 1 },
      { x: 244, y: 148, role: 'equatorial', isLonePair: nonbonding >= 2 },
      { x: 240, y: 82, role: 'equatorial', isLonePair: nonbonding >= 3 }
    ]
  }
  // total === 6: top, bottom, and 4 square equatorial
  // 1 lone pair -> bottom; 2 lone pairs -> top & bottom (opposite) -> square planar
  return [
    { x: 180, y: 30, role: 'axial', isLonePair: nonbonding >= 2 },
    { x: 180, y: 200, role: 'axial', isLonePair: nonbonding >= 1 },
    { x: 102, y: 142, role: 'equatorial', isLonePair: false },
    { x: 258, y: 142, role: 'equatorial', isLonePair: false },
    { x: 118, y: 88, role: 'equatorial', isLonePair: false },
    { x: 242, y: 88, role: 'equatorial', isLonePair: false }
  ]
})
</script>

<template>
  <section
    id="sec-expanded-vsepr"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="primary" variant="subtle" size="sm">進階幾何 · 超價與大分子</UBadge>
        <h2 class="mt-2 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          超價分子幾何（5–6 電子域）與多中心大分子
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

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 當中心原子接上 5 或 6 個鄰居，甚至組成有機大分子時
      </div>
      第三週期以後的原子（如磷、硫、氯、碘、氙）體積較大，周圍能容納超過八隅體的 5 或 6 個電子域，形成雙三角錐或八面體骨架。有趣的是，在雙三角錐中「上下軸向」與「腰部赤道」並不對稱——孤對電子必須精挑細選最寬敞的位置！而在醋酸、人工淚液單體等大型有機分子中，只要把 VSEPR 逐一套用到每個內部原子，就能拼出整個大分子的 3D 輪廓。
    </div>

    <!-- Part 1: 5 and 6 Electron Domains Explorer -->
    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 min-w-0 space-y-4">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="text-xs font-semibold text-slate-600 dark:text-stone-400">
            選擇 5 或 6 電子域代表分子
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="item in expandedPresets"
              :key="item.id"
              size="xs"
              :color="selectedExpandedId === item.id ? 'primary' : 'neutral'"
              :variant="selectedExpandedId === item.id ? 'solid' : 'outline'"
              @click="pickExpanded(item.id)"
            >
              {{ item.formula }}
            </UButton>
          </div>

          <div
            v-if="expandedPrediction"
            class="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-3.5 space-y-2"
          >
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-sm font-bold text-slate-900 dark:text-stone-100">
                {{ currentPreset.formula }}（{{ expandedPrediction.totalDomains }} 電子域）
              </span>
              <UBadge color="secondary" variant="soft" size="sm">
                {{ currentPreset.bonding }} 鍵結 + {{ currentPreset.nonbonding }} 孤對
              </UBadge>
            </div>
            <div class="grid grid-cols-2 gap-2 text-xs">
              <div class="rounded-lg bg-stone-50 dark:bg-stone-800/70 p-2">
                <div class="text-slate-500 dark:text-stone-400">電子域幾何</div>
                <div class="font-bold text-slate-900 dark:text-stone-100 mt-0.5">
                  {{ expandedPrediction.electronDomainGeometryZh }}
                </div>
              </div>
              <div class="rounded-lg bg-teal-50/60 dark:bg-teal-950/40 p-2">
                <div class="text-teal-700 dark:text-teal-300">分子幾何</div>
                <div class="font-bold text-teal-800 dark:text-teal-200 mt-0.5">
                  {{ expandedPrediction.molecularGeometryZh }}（{{ expandedPrediction.molecularGeometryEn }}）
                </div>
              </div>
            </div>
            <p class="text-xs leading-relaxed text-slate-600 dark:text-stone-300">
              {{ expandedPrediction.distortionNote }}
            </p>
          </div>
        </div>

        <!-- Axial vs Equatorial decision widget -->
        <div class="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/50 dark:bg-amber-950/30 p-3.5 space-y-2.5">
          <div class="text-xs font-bold text-amber-800 dark:text-amber-300">
            雙三角錐（5 電子域）關鍵考題：孤對電子該放哪裡？
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              size="xs"
              :color="lonePairPositionTest === 'equatorial' ? 'success' : 'neutral'"
              :variant="lonePairPositionTest === 'equatorial' ? 'solid' : 'outline'"
              @click="pickLonePairPos('equatorial')"
            >
              放赤道位（Equatorial）
            </UButton>
            <UButton
              size="xs"
              :color="lonePairPositionTest === 'axial' ? 'error' : 'neutral'"
              :variant="lonePairPositionTest === 'axial' ? 'solid' : 'outline'"
              @click="pickLonePairPos('axial')"
            >
              放軸向位（Axial）
            </UButton>
          </div>
          <div class="text-xs leading-relaxed text-slate-700 dark:text-stone-300">
            <p>
              90° 近距離強排斥鄰居數：
              <strong :class="repulsionStats.isPreferredForLonePair ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'">
                {{ repulsionStats.at90Deg }} 個
              </strong>
              （120° 鄰居：{{ repulsionStats.at120Deg }} 個）。
            </p>
            <p class="mt-1">
              {{
                repulsionStats.isPreferredForLonePair
                  ? '✓ 正確！赤道位只承受 2 組 90° 強排斥，空間最寬敞，因此孤對電子一律優先佔據赤道位。'
                  : '✕ 能量較高！軸向位必須同時承受 3 組 90° 強排斥，排斥力遠大於赤道位。'
              }}
            </p>
          </div>
        </div>
      </div>

      <!-- SVG Visualizer for 5/6 domains -->
      <div class="lg:col-span-7 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs text-slate-600 dark:text-stone-400">
            <span class="font-semibold text-slate-700 dark:text-stone-300">
              {{ currentPreset.formula }} 立體骨架投影
            </span>
            <span>{{ expandedPrediction?.electronDomainGeometryZh }} → {{ expandedPrediction?.molecularGeometryZh }}</span>
          </div>

          <svg viewBox="0 0 360 230" class="w-full h-auto max-w-full select-none" role="img" aria-label="超價分子立體結構圖">
            <!-- Equatorial plane guide -->
            <polygon
              v-if="currentPreset.bonding + currentPreset.nonbonding === 5"
              points="96,115 244,148 240,82"
              fill="var(--chem-svg-area-teal)"
              opacity="0.35"
              stroke="var(--chem-svg-axis)"
              stroke-dasharray="4 3"
              stroke-width="1"
            />
            <polygon
              v-else
              points="102,142 258,142 242,88 118,88"
              fill="var(--chem-svg-area-teal)"
              opacity="0.35"
              stroke="var(--chem-svg-axis)"
              stroke-dasharray="4 3"
              stroke-width="1"
            />

            <!-- Sites -->
            <g v-for="(site, idx) in expandedSites" :key="idx">
              <g v-if="site.isLonePair">
                <ellipse
                  :cx="180 + (site.x - 180) * 0.72"
                  :cy="115 + (site.y - 115) * 0.72"
                  rx="20"
                  ry="16"
                  fill="#a855f7"
                  opacity="0.25"
                  stroke="#9333ea"
                  stroke-width="1.5"
                  stroke-dasharray="3 3"
                />
                <circle :cx="180 + (site.x - 180) * 0.72 - 4" :cy="115 + (site.y - 115) * 0.72" r="3" fill="#9333ea" />
                <circle :cx="180 + (site.x - 180) * 0.72 + 4" :cy="115 + (site.y - 115) * 0.72" r="3" fill="#9333ea" />
              </g>
              <g v-else>
                <line
                  x1="180"
                  y1="115"
                  :x2="site.x"
                  :y2="site.y"
                  stroke="var(--chem-svg-axis)"
                  stroke-width="3.5"
                  stroke-linecap="round"
                />
                <circle
                  :cx="site.x"
                  :cy="site.y"
                  r="14"
                  :fill="site.role === 'axial' ? '#0f766e' : '#14b8a6'"
                  stroke="var(--chem-svg-point-stroke)"
                  stroke-width="2"
                />
                <text :x="site.x" :y="site.y + 4" text-anchor="middle" class="fill-white text-[11px] font-bold">
                  {{ currentPreset.id === 'pcl5' ? 'Cl' : 'F' }}
                </text>
              </g>
            </g>

            <!-- Central atom -->
            <circle cx="180" cy="115" r="20" fill="#f59e0b" stroke="var(--chem-svg-point-stroke)" stroke-width="2.5" />
            <text x="180" y="120" text-anchor="middle" class="fill-white text-[12px] font-bold">
              {{ currentPreset.formula.replace(/[₀-₉ClF]/g, '') || 'A' }}
            </text>

            <text x="180" y="222" text-anchor="middle" class="fill-slate-600 dark:fill-stone-300 text-[11px] font-medium">
              深青色＝軸向位（Axial） · 亮青色＝赤道位（Equatorial） · 紫雲＝孤對電子
            </text>
          </svg>
        </div>
      </div>
    </div>

    <!-- Part 2: Multi-Center Larger Molecules -->
    <div class="mt-6 pt-5 border-t border-stone-200 dark:border-stone-800 space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
            多中心大分子剖析：逐一檢視每個內部原子
          </h3>
          <p class="text-xs text-slate-600 dark:text-stone-400">
            點擊分子骨架上的任一內部中心原子，查看其局部電子域與鍵角預測。
          </p>
        </div>
        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="mol in MULTI_CENTER_MOLECULES"
            :key="mol.id"
            size="xs"
            :color="selectedMultiMolId === mol.id ? 'primary' : 'neutral'"
            :variant="selectedMultiMolId === mol.id ? 'solid' : 'outline'"
            @click="pickMultiMol(mol.id)"
          >
            {{ mol.nameZh }}（{{ mol.formula }}）
          </UButton>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div class="lg:col-span-7 min-w-0">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3">
            <svg viewBox="0 0 380 185" class="w-full h-auto max-w-full select-none" role="img" aria-label="多中心分子局部幾何圖">
              <!-- Acetic acid bonds -->
              <g v-if="selectedMultiMolId === 'acetic-acid'">
                <!-- H around C1 -->
                <line x1="96" y1="118" x2="46" y2="118" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
                <line x1="96" y1="118" x2="96" y2="62" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
                <line x1="96" y1="118" x2="96" y2="164" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
                <!-- C1-C2 -->
                <line x1="96" y1="118" x2="196" y2="118" stroke="var(--chem-svg-axis)" stroke-width="3" />
                <!-- C2=O -->
                <line x1="191" y1="118" x2="191" y2="56" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
                <line x1="201" y1="118" x2="201" y2="56" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
                <!-- C2-O -->
                <line x1="196" y1="118" x2="288" y2="118" stroke="var(--chem-svg-axis)" stroke-width="3" />
                <!-- O-H -->
                <line x1="288" y1="118" x2="342" y2="96" stroke="var(--chem-svg-axis)" stroke-width="2.5" />

                <!-- Terminal labels -->
                <text x="36" y="122" text-anchor="middle" class="fill-slate-600 dark:fill-stone-300 text-[12px] font-bold">H</text>
                <text x="96" y="52" text-anchor="middle" class="fill-slate-600 dark:fill-stone-300 text-[12px] font-bold">H</text>
                <text x="96" y="178" text-anchor="middle" class="fill-slate-600 dark:fill-stone-300 text-[12px] font-bold">H</text>
                <text x="196" y="44" text-anchor="middle" class="fill-rose-600 dark:fill-rose-400 text-[12px] font-bold">O</text>
                <text x="352" y="96" text-anchor="middle" class="fill-slate-600 dark:fill-stone-300 text-[12px] font-bold">H</text>
              </g>

              <!-- Vinyl alcohol bonds -->
              <g v-else>
                <line x1="50" y1="96" x2="105" y2="118" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
                <line x1="105" y1="118" x2="205" y2="118" stroke="var(--chem-svg-axis)" stroke-width="3" />
                <line x1="205" y1="118" x2="205" y2="62" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
                <!-- C=C double bond -->
                <line x1="205" y1="113" x2="300" y2="113" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
                <line x1="205" y1="123" x2="300" y2="123" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
                <line x1="300" y1="118" x2="342" y2="76" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
                <line x1="300" y1="118" x2="342" y2="156" stroke="var(--chem-svg-axis)" stroke-width="2.5" />

                <text x="38" y="96" text-anchor="middle" class="fill-slate-600 dark:fill-stone-300 text-[12px] font-bold">H</text>
                <text x="205" y="50" text-anchor="middle" class="fill-slate-600 dark:fill-stone-300 text-[12px] font-bold">H</text>
                <text x="352" y="74" text-anchor="middle" class="fill-slate-600 dark:fill-stone-300 text-[12px] font-bold">H</text>
                <text x="352" y="162" text-anchor="middle" class="fill-slate-600 dark:fill-stone-300 text-[12px] font-bold">H</text>
              </g>

              <!-- Clickable center atoms -->
              <g
                v-for="center in currentMultiMol.centers"
                :key="center.id"
                class="cursor-pointer"
                @click="pickCenter(center.id)"
              >
                <circle
                  v-if="currentCenter.id === center.id"
                  :cx="center.svgX"
                  :cy="center.svgY"
                  r="26"
                  fill="#0d9488"
                  opacity="0.2"
                />
                <circle
                  :cx="center.svgX"
                  :cy="center.svgY"
                  r="18"
                  :fill="currentCenter.id === center.id ? '#0d9488' : '#64748b'"
                  stroke="var(--chem-svg-point-stroke)"
                  stroke-width="2"
                />
                <text
                  :x="center.svgX"
                  :y="center.svgY + 4"
                  text-anchor="middle"
                  class="fill-white text-[12px] font-bold"
                >
                  {{ center.atomSymbol }}
                </text>
              </g>
            </svg>
          </div>
        </div>

        <div class="lg:col-span-5 min-w-0">
          <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/40 dark:bg-teal-950/30 p-4 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-sm font-bold text-slate-900 dark:text-stone-100">
                {{ currentCenter.label }}
              </span>
              <UBadge color="primary" variant="solid" size="xs">
                {{ currentCenter.idealAngleLabel }}
              </UBadge>
            </div>
            <div class="text-xs text-slate-700 dark:text-stone-300 space-y-1">
              <div>電子域：<strong>{{ currentCenter.bondingDomains + currentCenter.nonbondingDomains }}</strong>（{{ currentCenter.bondingDomains }} 鍵結 + {{ currentCenter.nonbondingDomains }} 孤對）</div>
              <div>電子域幾何：<strong>{{ currentCenter.electronDomainGeometryZh }}</strong> · 分子幾何：<strong>{{ currentCenter.molecularGeometryZh }}</strong></div>
              <div>混成軌域：<strong>{{ currentCenter.hybridization }}</strong></div>
            </div>
            <p class="text-xs leading-relaxed text-slate-600 dark:text-stone-300 pt-1 border-t border-teal-200/70 dark:border-teal-800/60">
              {{ currentCenter.actualAngleNote }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
