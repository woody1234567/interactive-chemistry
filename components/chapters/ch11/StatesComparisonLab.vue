<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  STATES_SUBSTANCES,
  STATE_PROPERTIES_TABLE,
  evaluateStateAtTP,
  type StateSubstance
} from '~/utils/ch11Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedId = ref<StateSubstance['id']>('br2')
const tempK = ref(298)
const pressureKpa = ref(101)

const currentSubstance = computed(
  () => STATES_SUBSTANCES.find((s) => s.id === selectedId.value) ?? STATES_SUBSTANCES[1]!
)

const evalResult = computed(() =>
  evaluateStateAtTP(selectedId.value, tempK.value, pressureKpa.value)
)

const tempC = computed(() => (tempK.value - 273.15).toFixed(1))

// Deterministic particle positions for solid, liquid, gas, supercritical SVG box (320 x 190)
const particles = computed(() => {
  const st = evalResult.value.state
  const list: { x: number; y: number; rot: number; vx: number; vy: number }[] = []

  if (st === 'solid') {
    // Ordered crystal lattice at bottom-center
    const cols = 6
    const rows = 3
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        list.push({
          x: 78 + c * 33,
          y: 96 + r * 30,
          rot: 0,
          vx: 0,
          vy: 0
        })
      }
    }
  } else if (st === 'liquid') {
    // Closely packed but disordered at lower half of container
    const coords = [
      [42, 165, 22], [74, 168, -18], [108, 163, 40], [142, 167, -30], [176, 164, 15], [210, 168, -45], [244, 163, 30], [276, 166, -12],
      [56, 136, -35], [90, 133, 28], [125, 138, -14], [158, 134, 52], [194, 137, -25], [228, 132, 18], [262, 138, -40],
      [78, 108, 15], [132, 110, -28], [186, 107, 36], [238, 111, -20]
    ]
    for (const [x, y, rot] of coords) {
      list.push({ x: x!, y: y!, rot: rot!, vx: 6, vy: -4 })
    }
  } else if (st === 'supercritical') {
    // Dense fluid filling entire container
    const coords = [
      [48, 38, 25], [104, 34, -40], [164, 42, 15], [222, 36, -20], [274, 40, 48],
      [68, 80, -15], [126, 76, 35], [188, 84, -50], [248, 78, 18],
      [46, 122, 42], [108, 126, -28], [166, 120, 12], [228, 126, -35], [276, 118, 22],
      [76, 162, -18], [144, 160, 30], [210, 164, -42], [268, 160, 10]
    ]
    for (const [x, y, rot] of coords) {
      list.push({ x: x!, y: y!, rot: rot!, vx: 12, vy: -8 })
    }
  } else {
    // Gas: widely separated, high speed arrows
    const coords = [
      [58, 42, 35, 18, -10],
      [182, 36, -25, -16, 12],
      [268, 62, 60, -14, -14],
      [96, 114, -45, 20, 8],
      [216, 128, 15, -18, -12],
      [148, 160, 72, 16, -16]
    ]
    for (const [x, y, rot, vx, vy] of coords) {
      list.push({ x: x!, y: y!, rot: rot!, vx: vx!, vy: vy! })
    }
  }
  return list
})

function selectSubstance(id: StateSubstance['id']) {
  selectedId.value = id
  emit('complete')
}

function applyPreset(id: StateSubstance['id'], t: number, p: number) {
  selectedId.value = id
  tempK.value = t
  pressureKpa.value = p
  emit('complete')
}

function resetDefaults() {
  selectedId.value = 'br2'
  tempK.value = 298
  pressureKpa.value = 101
}
</script>

<template>
  <section
    id="sec-states-comparison"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          核心概念 · 物質三態的微觀拔河
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          三態的微觀比較：動能與吸引力的平衡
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
        背景故事 · 同為鹵素家族，為何三態各異？
      </div>
      在室溫（298 K）與一大氣壓下，氯氣（Cl₂）是黃綠色氣體、溴（Br₂）是暗紅棕色液體，而碘（I₂）則是紫黑色固體——它們同樣是由共價鍵組成的雙原子分子，卻呈現完全不同的狀態！此外，露營用的丙烷（C₃H₈）在常壓下是氣體，但裝進鋼瓶加壓後卻變成會晃動的液體。物質究竟是固、液或氣態，取決於<strong>粒子熱動能（Kinetic Energy）</strong>與<strong>分子間吸引力（Intermolecular Attractions）</strong>之間的拔河。
    </div>

    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <!-- Controls -->
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div>
          <div class="text-xs font-semibold text-slate-600 dark:text-stone-400 mb-2">
            選擇觀察物質
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="sub in STATES_SUBSTANCES"
              :key="sub.id"
              size="xs"
              :color="selectedId === sub.id ? 'primary' : 'neutral'"
              :variant="selectedId === sub.id ? 'solid' : 'outline'"
              @click="selectSubstance(sub.id)"
            >
              {{ sub.nameZh }} ({{ sub.formula }})
            </UButton>
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-3.5 space-y-3">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-700 dark:text-stone-300 mb-1">
              <span>溫度（Temperature）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">
                {{ tempK }} K ({{ tempC }} °C)
              </span>
            </div>
            <input
              v-model.number="tempK"
              type="range"
              min="100"
              max="520"
              step="2"
              class="chem-slider"
              @input="emit('complete')"
            >
            <div class="flex justify-between text-[11px] text-slate-500 dark:text-stone-400 mt-0.5">
              <span>100 K（低溫）</span>
              <span>298 K（室溫）</span>
              <span>520 K（高溫）</span>
            </div>
          </div>

          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-700 dark:text-stone-300 mb-1">
              <span>外界壓力（Pressure）</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-300">
                {{ pressureKpa }} kPa
              </span>
            </div>
            <input
              v-model.number="pressureKpa"
              type="range"
              min="50"
              max="2000"
              step="10"
              class="chem-slider-amber"
              @input="emit('complete')"
            >
            <div class="flex justify-between text-[11px] text-slate-500 dark:text-stone-400 mt-0.5">
              <span>50 kPa</span>
              <span>101 kPa（1 atm）</span>
              <span>2000 kPa（高壓）</span>
            </div>
          </div>
        </div>

        <div>
          <div class="text-xs font-semibold text-slate-600 dark:text-stone-400 mb-2">
            一鍵情境實驗
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              size="xs"
              variant="soft"
              color="secondary"
              @click="applyPreset('cl2', 298, 101)"
            >
              室溫 Cl₂（氣態）
            </UButton>
            <UButton
              size="xs"
              variant="soft"
              color="secondary"
              @click="applyPreset('br2', 298, 101)"
            >
              室溫 Br₂（液態）
            </UButton>
            <UButton
              size="xs"
              variant="soft"
              color="secondary"
              @click="applyPreset('i2', 298, 101)"
            >
              室溫 I₂（固態）
            </UButton>
            <UButton
              size="xs"
              variant="soft"
              color="primary"
              @click="applyPreset('c3h8', 298, 1200)"
            >
              加壓液化丙烷鋼瓶
            </UButton>
          </div>
        </div>

        <p class="text-xs leading-relaxed text-slate-600 dark:text-stone-400">
          {{ currentSubstance.description }}
        </p>
      </div>

      <!-- SVG Particle Box + Energy Balance -->
      <div class="lg:col-span-7 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span class="text-xs font-semibold text-slate-700 dark:text-stone-300">
              微觀粒子行為模擬（{{ currentSubstance.formula }}）
            </span>
            <UBadge
              :color="evalResult.state === 'solid' ? 'info' : evalResult.state === 'liquid' ? 'primary' : evalResult.state === 'gas' ? 'warning' : 'secondary'"
              variant="subtle"
            >
              {{ evalResult.stateZh }}
            </UBadge>
          </div>

          <svg
            viewBox="0 0 320 190"
            class="w-full h-auto max-w-full select-none rounded-lg border border-stone-200 dark:border-stone-700"
            role="img"
            aria-label="三態微觀粒子模擬圖"
          >
            <rect
              x="0"
              y="0"
              width="320"
              height="190"
              fill="var(--chem-svg-surface)"
            />
            <!-- Liquid meniscus surface hint -->
            <path
              v-if="evalResult.state === 'liquid'"
              d="M 16 96 Q 160 104 304 96 L 304 186 L 16 186 Z"
              fill="var(--chem-svg-area-teal)"
              opacity="0.32"
            />
            <!-- Supercritical tint -->
            <rect
              v-if="evalResult.state === 'supercritical'"
              x="16"
              y="16"
              width="288"
              height="170"
              fill="var(--chem-svg-area-indigo)"
              opacity="0.28"
            />
            <!-- Container outline -->
            <rect
              x="16"
              y="16"
              width="288"
              height="170"
              rx="8"
              fill="none"
              stroke="var(--chem-svg-axis)"
              stroke-width="2"
            />

            <!-- Particles (diatomic / molecular pairs) -->
            <g
              v-for="(p, idx) in particles"
              :key="idx"
              :transform="`translate(${p.x}, ${p.y}) rotate(${p.rot})`"
            >
              <!-- Motion vector arrow for gas/supercritical -->
              <line
                v-if="evalResult.state === 'gas' || evalResult.state === 'supercritical'"
                x1="0"
                y1="0"
                :x2="p.vx"
                :y2="p.vy"
                stroke="var(--chem-svg-amber-text)"
                stroke-width="1.5"
                stroke-dasharray="2 2"
              />
              <circle
                cx="-6"
                cy="0"
                r="7.5"
                :fill="currentSubstance.colorHex"
                stroke="var(--chem-svg-point-stroke)"
                stroke-width="1.2"
              />
              <circle
                cx="6"
                cy="0"
                r="7.5"
                :fill="currentSubstance.colorHex"
                stroke="var(--chem-svg-point-stroke)"
                stroke-width="1.2"
              />
            </g>

            <!-- Status footer inside SVG -->
            <text
              x="26"
              y="34"
              font-size="11"
              font-weight="600"
              fill="var(--chem-svg-muted)"
            >
              熔點 {{ currentSubstance.mpK }} K · 當前壓力下沸點 {{ evalResult.boilingPointAtPK }} K
            </text>
          </svg>

          <!-- Kinetic vs Attraction Bars -->
          <div class="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-2.5">
              <div class="flex items-center justify-between text-xs mb-1">
                <span class="font-medium text-amber-700 dark:text-amber-300">粒子平均動能（拉開距離）</span>
                <span class="font-mono text-slate-600 dark:text-stone-400">{{ evalResult.kineticIndex }}%</span>
              </div>
              <div class="h-2 w-full rounded-full bg-stone-200 dark:bg-stone-700 overflow-hidden">
                <div
                  class="h-full bg-amber-500 transition-all duration-200"
                  :style="{ width: `${evalResult.kineticIndex}%` }"
                />
              </div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-2.5">
              <div class="flex items-center justify-between text-xs mb-1">
                <span class="font-medium text-teal-700 dark:text-teal-300">分子間吸引力（拉近聚集）</span>
                <span class="font-mono text-slate-600 dark:text-stone-400">{{ evalResult.attractionIndex }}%</span>
              </div>
              <div class="h-2 w-full rounded-full bg-stone-200 dark:bg-stone-700 overflow-hidden">
                <div
                  class="h-full bg-teal-600 dark:bg-teal-400 transition-all duration-200"
                  :style="{ width: `${evalResult.attractionIndex}%` }"
                />
              </div>
            </div>
          </div>

          <p class="mt-2.5 text-xs sm:text-sm text-slate-700 dark:text-stone-300">
            {{ evalResult.summary }}
          </p>
        </div>
      </div>
    </div>

    <!-- Macroscopic Comparison Table -->
    <div class="mt-5">
      <div class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-stone-400 mb-2">
        氣態、液態與固態的巨觀特徵對照（液態與固態合稱凝態 Condensed Phases）
      </div>
      <div class="w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
        <table class="w-full text-left text-xs sm:text-sm border-collapse">
          <thead class="bg-stone-100/80 dark:bg-stone-800/80 text-slate-700 dark:text-stone-200">
            <tr>
              <th class="px-3 py-2.5 font-semibold">性質項目</th>
              <th class="px-3 py-2.5 font-semibold">氣態（Gas）</th>
              <th class="px-3 py-2.5 font-semibold">液態（Liquid）</th>
              <th class="px-3 py-2.5 font-semibold">固態（Solid）</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-stone-200 dark:divide-stone-800 text-slate-700 dark:text-stone-300">
            <tr
              v-for="row in STATE_PROPERTIES_TABLE"
              :key="row.property"
              class="hover:bg-stone-50 dark:hover:bg-stone-800/40"
            >
              <td class="px-3 py-2 font-medium text-slate-900 dark:text-stone-100 whitespace-nowrap">
                {{ row.property }}
              </td>
              <td class="px-3 py-2">{{ row.gas }}</td>
              <td class="px-3 py-2">{{ row.liquid }}</td>
              <td class="px-3 py-2">{{ row.solid }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>
