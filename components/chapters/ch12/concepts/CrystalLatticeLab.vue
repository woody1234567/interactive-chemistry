<script setup lang="ts">
import { braggInterplanarSpacingPm, classify2DLattice, type Lattice2DType } from '~/utils/ch12Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('0')
const tabItems = [
  { label: '2D 晶格與密鋪', value: '0' },
  { label: '3D 晶系與基元', value: '1' },
  { label: 'X 射線繞射', value: '2' }
]

// Tab 1: 2D Lattice simulator
const vecA = ref(46)
const vecB = ref(46)
const gammaDeg = ref(90)
const showPentagonFail = ref(false)

const lattice2DType = computed<Lattice2DType>(() => classify2DLattice(vecA.value, vecB.value, gammaDeg.value))

const LATTICE_2D_LABELS: Record<Lattice2DType, { zh: string; en: string; desc: string }> = {
  square: { zh: '正方晶格', en: 'Square Lattice', desc: 'a = b，γ = 90°。每個晶格點具 4 重旋轉對稱。' },
  rectangular: { zh: '矩形晶格', en: 'Rectangular Lattice', desc: 'a ≠ b，γ = 90°。晶胞為長方形。' },
  hexagonal: { zh: '六方晶格', en: 'Hexagonal Lattice', desc: 'a = b，γ = 120°（或 60°）。單層最密堆積與石墨烯皆屬此類；注意晶胞本身仍是平行四邊形！' },
  rhombic: { zh: '菱形（心矩形）晶格', en: 'Rhombic / Centered Rectangular', desc: 'a = b，γ 為任意角。也可改畫成帶中心點的「心矩形」晶胞（含 2 個晶格點）。' },
  oblique: { zh: '斜方晶格', en: 'Oblique Lattice', desc: 'a ≠ b，γ 為任意角，是最一般的二維平行四邊形晶格。' }
}

const lattice2DPoints = computed(() => {
  const rad = (gammaDeg.value * Math.PI) / 180
  const ax = vecA.value
  const ay = 0
  const bx = vecB.value * Math.cos(rad)
  const by = -vecB.value * Math.sin(rad)
  const pts: Array<{ x: number; y: number; i: number; j: number }> = []
  const ox = 115
  const oy = 155
  for (let i = -2; i <= 3; i++) {
    for (let j = -1; j <= 3; j++) {
      const x = ox + i * ax + j * bx
      const y = oy + i * ay + j * by
      if (x >= 20 && x <= 340 && y >= 18 && y <= 198) {
        pts.push({ x, y, i, j })
      }
    }
  }
  return { pts, ox, oy, ax, ay, bx, by }
})

function set2DPreset(a: number, b: number, g: number) {
  vecA.value = a
  vecB.value = b
  gammaDeg.value = g
  showPentagonFail.value = false
  emit('complete')
}

// Tab 2: 3D 7 Crystal Systems + Motif -> Graphene
interface CrystalSystem {
  id: string
  zh: string
  en: string
  edges: string
  angles: string
  example: string
}

const CRYSTAL_SYSTEMS: CrystalSystem[] = [
  { id: 'cubic', zh: '立方晶系', en: 'Cubic', edges: 'a = b = c', angles: 'α = β = γ = 90°', example: 'NaCl、Cu、Fe、鑽石' },
  { id: 'tetragonal', zh: '四方晶系', en: 'Tetragonal', edges: 'a = b ≠ c', angles: 'α = β = γ = 90°', example: '金紅石 TiO₂、白錫' },
  { id: 'orthorhombic', zh: '斜方晶系', en: 'Orthorhombic', edges: 'a ≠ b ≠ c', angles: 'α = β = γ = 90°', example: '斜方硫 S₈、BaSO₄' },
  { id: 'rhombohedral', zh: '三方（菱面體）', en: 'Rhombohedral', edges: 'a = b = c', angles: 'α = β = γ ≠ 90°', example: '方解石 CaCO₃、石英' },
  { id: 'hexagonal', zh: '六方晶系', en: 'Hexagonal', edges: 'a = b ≠ c', angles: 'α = β = 90°, γ = 120°', example: '石墨、Mg、Zn' },
  { id: 'monoclinic', zh: '單斜晶系', en: 'Monoclinic', edges: 'a ≠ b ≠ c', angles: 'α = γ = 90°, β ≠ 90°', example: '蔗糖、石膏 CaSO₄·2H₂O' },
  { id: 'triclinic', zh: '三斜晶系', en: 'Triclinic', edges: 'a ≠ b ≠ c', angles: 'α ≠ β ≠ γ', example: '膽礬 CuSO₄·5H₂O' }
]

const grapheneStep = ref<1 | 2 | 3>(1)

// Tab 3: X-ray diffraction & Bragg's Law
const xrayLambdaPm = ref(154) // Cu K-alpha
const braggThetaDeg = ref(14.22) // Si first-order
const braggOrder = ref(1)

const dSpacingPm = computed(() =>
  braggInterplanarSpacingPm({
    wavelengthPm: xrayLambdaPm.value,
    thetaDeg: braggThetaDeg.value,
    order: braggOrder.value
  })
)

function setXrayPreset(lambda: number, theta: number) {
  xrayLambdaPm.value = lambda
  braggThetaDeg.value = theta
  braggOrder.value = 1
  emit('complete')
}

function resetLab() {
  vecA.value = 46
  vecB.value = 46
  gammaDeg.value = 90
  showPentagonFail.value = false
  grapheneStep.value = 1
  xrayLambdaPm.value = 154
  braggThetaDeg.value = 14.22
  braggOrder.value = 1
}
</script>

<template>
  <section
    id="sec-crystal-lattice"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 晶體幾何與結構解析
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          晶格、晶胞、基元與 X 射線繞射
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
        背景故事 · 如何描述一顆鑽石裡的 10²² 個碳原子？
      </div>
      一顆 1 克拉的鑽石體積只有 57 mm³，卻擠進了高達 1.0 × 10²² 個碳原子。化學家不可能逐一寫下每個原子的座標，但因為結晶固體像磚牆一樣由相同結構不斷重複堆疊，我們只要掌握最小的重複單位——<strong>晶胞（Unit Cell）</strong>、抽象的骨架點陣——<strong>晶格（Crystal Lattice）</strong>，以及填入其中的原子組合——<strong>基元（Motif）</strong>，就能完整重建整顆晶體！而我們又是如何「看見」小至 0.2 nm 的原子間距？答案是利用波長相近的 <strong>X 射線繞射（X-ray Diffraction）</strong>。
    </div>

    <div class="mt-4">
      <UTabs v-model="activeTab" :items="tabItems" @update:model-value="emit('complete')" />
    </div>

    <!-- Tab 0: 2D Lattices & Tiling -->
    <div v-if="activeTab === '0'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 min-w-0 space-y-4">
        <div class="flex flex-wrap gap-1.5">
          <UButton size="xs" variant="soft" color="primary" @click="set2DPreset(46, 46, 90)">正方</UButton>
          <UButton size="xs" variant="soft" color="primary" @click="set2DPreset(62, 40, 90)">矩形</UButton>
          <UButton size="xs" variant="soft" color="primary" @click="set2DPreset(46, 46, 120)">六方 (120°)</UButton>
          <UButton size="xs" variant="soft" color="primary" @click="set2DPreset(48, 48, 72)">菱形</UButton>
          <UButton size="xs" variant="soft" color="primary" @click="set2DPreset(62, 42, 68)">斜方</UButton>
        </div>

        <div class="space-y-3 text-xs sm:text-sm">
          <div>
            <div class="flex justify-between mb-1">
              <span class="font-medium text-slate-700 dark:text-stone-300">晶格向量 a 長度</span>
              <span class="font-mono text-teal-700 dark:text-teal-400">{{ vecA }}</span>
            </div>
            <input v-model.number="vecA" type="range" min="32" max="68" step="2" class="chem-slider" @input="emit('complete')" />
          </div>
          <div>
            <div class="flex justify-between mb-1">
              <span class="font-medium text-slate-700 dark:text-stone-300">晶格向量 b 長度</span>
              <span class="font-mono text-teal-700 dark:text-teal-400">{{ vecB }}</span>
            </div>
            <input v-model.number="vecB" type="range" min="32" max="68" step="2" class="chem-slider" @input="emit('complete')" />
          </div>
          <div>
            <div class="flex justify-between mb-1">
              <span class="font-medium text-slate-700 dark:text-stone-300">向量夾角 γ</span>
              <span class="font-mono text-amber-700 dark:text-amber-400">{{ gammaDeg }}°</span>
            </div>
            <input v-model.number="gammaDeg" type="range" min="55" max="125" step="1" class="chem-slider-amber" @input="emit('complete')" />
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-3.5 text-xs sm:text-sm">
          <div class="flex items-center justify-between gap-2">
            <span class="font-bold text-slate-900 dark:text-stone-100">{{ LATTICE_2D_LABELS[lattice2DType].zh }}</span>
            <UBadge color="primary" variant="subtle" size="xs">{{ LATTICE_2D_LABELS[lattice2DType].en }}</UBadge>
          </div>
          <p class="mt-1.5 text-slate-600 dark:text-stone-400">{{ LATTICE_2D_LABELS[lattice2DType].desc }}</p>
        </div>

        <UButton
          size="xs"
          :color="showPentagonFail ? 'error' : 'neutral'"
          :variant="showPentagonFail ? 'solid' : 'outline'"
          icon="i-lucide-pentagon"
          @click="showPentagonFail = !showPentagonFail; emit('complete')"
        >
          {{ showPentagonFail ? '返回 2D 晶格點陣' : '為什麼沒有「五邊形晶格」？' }}
        </UButton>
      </div>

      <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
        <svg v-if="!showPentagonFail" viewBox="0 0 360 220" class="w-full h-auto max-w-full select-none">
          <rect x="8" y="8" width="344" height="204" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" />
          <!-- Unit cell parallelogram -->
          <polygon
            :points="`${lattice2DPoints.ox},${lattice2DPoints.oy} ${lattice2DPoints.ox + lattice2DPoints.ax},${lattice2DPoints.oy + lattice2DPoints.ay} ${lattice2DPoints.ox + lattice2DPoints.ax + lattice2DPoints.bx},${lattice2DPoints.oy + lattice2DPoints.ay + lattice2DPoints.by} ${lattice2DPoints.ox + lattice2DPoints.bx},${lattice2DPoints.oy + lattice2DPoints.by}`"
            fill="var(--chem-svg-area-teal)"
            stroke="#0d9488"
            stroke-width="2"
            opacity="0.85"
          />
          <!-- Lattice vectors a & b -->
          <line
            :x1="lattice2DPoints.ox"
            :y1="lattice2DPoints.oy"
            :x2="lattice2DPoints.ox + lattice2DPoints.ax"
            :y2="lattice2DPoints.oy + lattice2DPoints.ay"
            stroke="#0f766e"
            stroke-width="3"
          />
          <line
            :x1="lattice2DPoints.ox"
            :y1="lattice2DPoints.oy"
            :x2="lattice2DPoints.ox + lattice2DPoints.bx"
            :y2="lattice2DPoints.oy + lattice2DPoints.by"
            stroke="#d97706"
            stroke-width="3"
          />
          <!-- Lattice points -->
          <circle
            v-for="(pt, idx) in lattice2DPoints.pts"
            :key="idx"
            :cx="pt.x"
            :cy="pt.y"
            r="4.2"
            fill="var(--chem-svg-axis)"
          />
          <text :x="lattice2DPoints.ox + lattice2DPoints.ax / 2" :y="lattice2DPoints.oy + 16" text-anchor="middle" fill="var(--chem-svg-teal-text)" font-size="12" font-weight="700">a</text>
          <text :x="lattice2DPoints.ox + lattice2DPoints.bx / 2 - 12" :y="lattice2DPoints.oy + lattice2DPoints.by / 2" text-anchor="middle" fill="var(--chem-svg-amber-text)" font-size="12" font-weight="700">b</text>
          <text x="180" y="205" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11">陰影區即為向量 a、b 所圍成的二維晶胞（Unit Cell）</text>
        </svg>

        <svg v-else viewBox="0 0 360 220" class="w-full h-auto max-w-full select-none">
          <rect x="8" y="8" width="344" height="204" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" />
          <!-- Regular pentagons failing to tile cleanly -->
          <g fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="1.8">
            <polygon points="110,45 142,68 130,106 90,106 78,68" />
            <polygon points="174,45 206,68 194,106 154,106 142,68" />
            <polygon points="238,45 270,68 258,106 218,106 206,68" />
            <polygon points="142,106 174,129 162,167 122,167 110,129" />
            <polygon points="206,106 238,129 226,167 186,167 174,129" />
          </g>
          <!-- Gaps highlighted in rose -->
          <polygon points="130,106 154,106 142,68" fill="var(--chem-svg-area-rose)" stroke="#e11d48" stroke-width="1.5" />
          <polygon points="194,106 218,106 206,68" fill="var(--chem-svg-area-rose)" stroke="#e11d48" stroke-width="1.5" />
          <text x="180" y="196" text-anchor="middle" fill="var(--chem-svg-rose-text)" font-size="11" font-weight="600">正五邊形內角 108° 無法整除 360°，拼貼必定留下紅色空隙！</text>
        </svg>
      </div>
    </div>

    <!-- Tab 1: 3D Crystal Systems & Motif -> Graphene -->
    <div v-else-if="activeTab === '1'" class="mt-4 space-y-5">
      <div class="w-full overflow-x-auto">
        <table class="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr class="border-b border-stone-200 dark:border-stone-700 text-slate-500 dark:text-stone-400">
              <th class="py-2 px-3">七大三維原始晶系</th>
              <th class="py-2 px-3">邊長關係</th>
              <th class="py-2 px-3">夾角關係</th>
              <th class="py-2 px-3">代表實例</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="sys in CRYSTAL_SYSTEMS"
              :key="sys.id"
              class="border-b border-stone-100 dark:border-stone-800/80 hover:bg-stone-50 dark:hover:bg-stone-800/40"
            >
              <td class="py-2 px-3 font-semibold text-slate-900 dark:text-stone-100">
                {{ sys.zh }} <span class="text-xs font-normal text-slate-500 dark:text-stone-400">({{ sys.en }})</span>
              </td>
              <td class="py-2 px-3 font-mono text-teal-700 dark:text-teal-400">{{ sys.edges }}</td>
              <td class="py-2 px-3 font-mono text-amber-700 dark:text-amber-400">{{ sys.angles }}</td>
              <td class="py-2 px-3 text-slate-600 dark:text-stone-300">{{ sys.example }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Motif to Graphene builder -->
      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
              晶格 + 基元（Motif）= 晶體結構：以石墨烯（Graphene）為例
            </h3>
            <p class="text-xs text-slate-500 dark:text-stone-400">
              多數晶體的原子不一定剛好落在晶格點上，而是將一組「基元」放進每個晶胞再重複拼貼。
            </p>
          </div>
          <div class="flex flex-wrap gap-1.5">
            <UButton size="xs" :variant="grapheneStep === 1 ? 'solid' : 'outline'" color="primary" @click="grapheneStep = 1; emit('complete')">1. 單一晶胞＋2碳基元</UButton>
            <UButton size="xs" :variant="grapheneStep === 2 ? 'solid' : 'outline'" color="primary" @click="grapheneStep = 2; emit('complete')">2. 平移重複拼貼</UButton>
            <UButton size="xs" :variant="grapheneStep === 3 ? 'solid' : 'outline'" color="primary" @click="grapheneStep = 3; emit('complete')">3. 連接跨晶胞共價鍵</UButton>
          </div>
        </div>

        <div class="mt-3 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div class="lg:col-span-6 min-w-0">
            <svg viewBox="0 0 340 165" class="w-full h-auto max-w-full select-none">
              <rect x="6" y="6" width="328" height="153" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" />
              <g v-if="grapheneStep === 1">
                <polygon points="120,120 190,120 225,60 155,60" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="2" />
                <circle cx="120" cy="120" r="3.5" fill="var(--chem-svg-axis)" />
                <circle cx="190" cy="120" r="3.5" fill="var(--chem-svg-axis)" />
                <circle cx="225" cy="60" r="3.5" fill="var(--chem-svg-axis)" />
                <circle cx="155" cy="60" r="3.5" fill="var(--chem-svg-axis)" />
                <line x1="158" y1="98" x2="188" y2="82" stroke="#334155" stroke-width="3" />
                <circle cx="158" cy="98" r="8" fill="#0f766e" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
                <circle cx="188" cy="82" r="8" fill="#0f766e" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
                <text x="170" y="148" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11">六方晶胞內放入 2 顆碳原子基元（沒有原子落在頂點上）</text>
              </g>
              <g v-else>
                <!-- 3x2 tiled rhombuses -->
                <g v-for="i in 3" :key="'gi-' + i">
                  <g v-for="j in 2" :key="'gj-' + j">
                    <polygon
                      :points="`${55 + (i - 1) * 62 + (j - 1) * 31},${130 - (j - 1) * 52} ${117 + (i - 1) * 62 + (j - 1) * 31},${130 - (j - 1) * 52} ${148 + (i - 1) * 62 + (j - 1) * 31},${78 - (j - 1) * 52} ${86 + (i - 1) * 62 + (j - 1) * 31},${78 - (j - 1) * 52}`"
                      fill="none"
                      stroke="var(--chem-svg-grid-slate)"
                      stroke-width="1.2"
                    />
                    <line
                      :x1="88 + (i - 1) * 62 + (j - 1) * 31"
                      :y1="112 - (j - 1) * 52"
                      :x2="115 + (i - 1) * 62 + (j - 1) * 31"
                      :y2="96 - (j - 1) * 52"
                      stroke="var(--chem-svg-axis)"
                      stroke-width="2.5"
                    />
                    <g v-if="grapheneStep === 3" stroke="#0d9488" stroke-width="2.5">
                      <line
                        v-if="i < 3"
                        :x1="115 + (i - 1) * 62 + (j - 1) * 31"
                        :y1="96 - (j - 1) * 52"
                        :x2="88 + i * 62 + (j - 1) * 31"
                        :y2="112 - (j - 1) * 52"
                      />
                      <line
                        v-if="j === 1"
                        :x1="115 + (i - 1) * 62"
                        :y1="96"
                        :x2="88 + (i - 1) * 62 + 31"
                        :y2="60"
                      />
                    </g>
                    <circle :cx="88 + (i - 1) * 62 + (j - 1) * 31" :cy="112 - (j - 1) * 52" r="6" fill="#0f766e" stroke="var(--chem-svg-point-stroke)" stroke-width="1.2" />
                    <circle :cx="115 + (i - 1) * 62 + (j - 1) * 31" :cy="96 - (j - 1) * 52" r="6" fill="#0f766e" stroke="var(--chem-svg-point-stroke)" stroke-width="1.2" />
                  </g>
                </g>
                <text x="170" y="150" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11">
                  {{ grapheneStep === 2 ? '重複拼貼晶胞後，碳原子對依相同方向規律排列' : '相鄰晶胞的碳原子形成共價鍵，浮現六角蜂巢網！' }}
                </text>
              </g>
            </svg>
          </div>
          <div class="lg:col-span-6 min-w-0 text-xs sm:text-sm text-slate-700 dark:text-stone-300 leading-relaxed space-y-2">
            <p>
              <strong>兩個關鍵觀念：</strong>
            </p>
            <ul class="list-disc pl-5 space-y-1">
              <li>晶格點只是抽象座標，<strong>原子不必落在晶格點上</strong>（例如石墨烯）。</li>
              <li>相鄰晶胞內的原子彼此可以形成化學鍵，且鍵結方向不必與晶格向量平行。</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <!-- Tab 2: X-ray Diffraction & Bragg's Law -->
    <div v-else class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 min-w-0 space-y-4">
        <p class="text-xs sm:text-sm text-slate-600 dark:text-stone-300 leading-relaxed">
          晶體原子層間距約為 <strong>0.2–2 nm</strong>，剛好與 <strong>X 射線</strong>波長相近（可見光波長 400–700 nm 太大無法繞射）。當入射角 <em>θ</em> 滿足<strong>布拉格定律（Bragg's Law）</strong>：<em>nλ</em> = 2<em>d</em> sin <em>θ</em>，反射波會產生建設性干涉，藉此反推晶面間距 <em>d</em>。
        </p>

        <div class="flex flex-wrap gap-1.5">
          <UButton size="xs" variant="soft" color="primary" @click="setXrayPreset(154, 14.22)">Cu X 射線照 Si (14.22°)</UButton>
          <UButton size="xs" variant="soft" color="secondary" @click="setXrayPreset(154, 13.65)">換成較大的 Ge 晶體</UButton>
          <UButton size="xs" variant="soft" color="neutral" @click="setXrayPreset(71, 10.5)">Mo X 射線 (71 pm)</UButton>
        </div>

        <div class="space-y-3 text-xs sm:text-sm">
          <div>
            <div class="flex justify-between mb-1">
              <span>X 射線波長 λ</span>
              <span class="font-mono text-teal-700 dark:text-teal-400">{{ xrayLambdaPm }} pm</span>
            </div>
            <input v-model.number="xrayLambdaPm" type="range" min="50" max="250" step="1" class="chem-slider" @input="emit('complete')" />
          </div>
          <div>
            <div class="flex justify-between mb-1">
              <span>繞射角 θ（n = 1 一級繞射）</span>
              <span class="font-mono text-amber-700 dark:text-amber-400">{{ braggThetaDeg.toFixed(2) }}°</span>
            </div>
            <input v-model.number="braggThetaDeg" type="range" min="5" max="45" step="0.1" class="chem-slider-amber" @input="emit('complete')" />
          </div>
        </div>

        <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/35 p-3.5">
          <div class="text-xs text-teal-800 dark:text-teal-300 font-semibold">推算晶面間距 d = nλ / (2 sin θ)</div>
          <div class="mt-1 text-xl font-bold font-mono text-teal-700 dark:text-teal-300">
            {{ dSpacingPm.toFixed(1) }} pm <span class="text-xs font-normal">({{ (dSpacingPm / 1000).toFixed(3) }} nm)</span>
          </div>
        </div>
      </div>

      <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
        <svg viewBox="0 0 360 220" class="w-full h-auto max-w-full select-none">
          <rect x="8" y="8" width="344" height="204" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" />
          <!-- Two crystal planes -->
          <line x1="36" y1="108" x2="324" y2="108" stroke="var(--chem-svg-grid-slate)" stroke-width="1.5" stroke-dasharray="4 4" />
          <line x1="36" y1="164" x2="324" y2="164" stroke="var(--chem-svg-grid-slate)" stroke-width="1.5" stroke-dasharray="4 4" />
          <g fill="#0d9488" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5">
            <circle v-for="x in [60, 120, 180, 240, 300]" :key="'p1-' + x" :cx="x" cy="108" r="8" />
            <circle v-for="x in [60, 120, 180, 240, 300]" :key="'p2-' + x" :cx="x" cy="164" r="8" />
          </g>
          <!-- Incident & diffracted X-rays -->
          <g stroke="#d97706" stroke-width="2.5">
            <line :x1="180 - 95 * Math.cos((braggThetaDeg * Math.PI) / 180)" :y1="108 - 95 * Math.sin((braggThetaDeg * Math.PI) / 180)" x2="180" y2="108" />
            <line x1="180" y1="108" :x2="180 + 95 * Math.cos((braggThetaDeg * Math.PI) / 180)" :y2="108 - 95 * Math.sin((braggThetaDeg * Math.PI) / 180)" />
          </g>
          <g stroke="#e11d48" stroke-width="2.2" stroke-dasharray="6 3">
            <line :x1="180 - 115 * Math.cos((braggThetaDeg * Math.PI) / 180)" :y1="164 - 115 * Math.sin((braggThetaDeg * Math.PI) / 180)" x2="180" y2="164" />
            <line x1="180" y1="164" :x2="180 + 115 * Math.cos((braggThetaDeg * Math.PI) / 180)" :y2="164 - 115 * Math.sin((braggThetaDeg * Math.PI) / 180)" />
          </g>
          <!-- d spacing arrow -->
          <line x1="318" y1="108" x2="318" y2="164" stroke="var(--chem-svg-teal-text)" stroke-width="2" />
          <text x="330" y="140" fill="var(--chem-svg-teal-text)" font-size="12" font-weight="700">d</text>
          <text x="180" y="198" text-anchor="middle" fill="var(--chem-svg-text)" font-size="11">
            晶面間距越大（如 Ge &gt; Si），相同波長下繞射角 θ 越小
          </text>
        </svg>
      </div>
    </div>
  </section>
</template>
