<script setup lang="ts">
import {
  STANDARD_REDUCTION_POTENTIALS,
  buildSpontaneousCell,
  potentialToSvgY
} from '~/utils/ch20Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const halfAId = ref('cu')
const halfBId = ref('zn')
const scaleMultiplier = ref(1)
const interacted = ref(false)

const halfA = computed(
  () => STANDARD_REDUCTION_POTENTIALS.find((h) => h.id === halfAId.value) ?? STANDARD_REDUCTION_POTENTIALS[9]!
)
const halfB = computed(
  () => STANDARD_REDUCTION_POTENTIALS.find((h) => h.id === halfBId.value) ?? STANDARD_REDUCTION_POTENTIALS[15]!
)

const cell = computed(() => buildSpontaneousCell(halfA.value, halfB.value))

const cathodeY = computed(() => potentialToSvgY(cell.value.cathode.e0Red))
const anodeY = computed(() => potentialToSvgY(cell.value.anode.e0Red))
const sheY = potentialToSvgY(0)

const quickPairs = [
  { label: 'Zn–Cu (+1.10 V)', a: 'cu', b: 'zn' },
  { label: 'Zn–SHE (+0.76 V)', a: 'she', b: 'zn' },
  { label: 'Ni–Ag (+1.08 V)', a: 'ag', b: 'ni' },
  { label: 'I⁻–Cr₂O₇²⁻ (+0.79 V)', a: 'cr2o7', b: 'i2' },
  { label: 'Cd–Sn (+0.26 V)', a: 'sn', b: 'cd' }
]

function applyPair(a: string, b: string) {
  halfAId.value = a
  halfBId.value = b
  markInteracted()
}

function markInteracted() {
  if (!interacted.value) {
    interacted.value = true
    emit('complete')
  }
}

function resetDefaults() {
  halfAId.value = 'cu'
  halfBId.value = 'zn'
  scaleMultiplier.value = 1
}

function formatPotential(v: number): string {
  return `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)} V`
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <!-- Header -->
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="warning" variant="subtle" size="xs">20-4 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">Standard Reduction Potentials (E°red)</span>
        </div>
        <h2 class="mt-1 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
          標準還原電位梯與自發電池配對器
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        class="self-start sm:self-auto"
        @click="resetDefaults"
      >
        重設預設值
      </UButton>
    </div>

    <!-- Background Story -->
    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-amber-950/30 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 像瀑布高低差一樣的「電子位能差」
      </div>
      水會自發從高處往低處流，電子則會自發從位能較高的陽極流向電位較正的陰極。由於單一半電池的電位無法單獨測量，化學家選定<strong>標準氫電極（SHE，2 H⁺ + 2 e⁻ → H₂）</strong>為 <strong>0.00 V</strong> 海拔基準線，為所有半反應建立<strong>標準還原電位（E°red）</strong>。只要任選兩個半電池，E°red 較正者當陰極、較負者當陽極，兩者相減就能預測電池電壓與反應自發性！
    </div>

    <!-- Quick Presets -->
    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="pair in quickPairs"
        :key="pair.label"
        size="xs"
        color="secondary"
        variant="soft"
        @click="applyPair(pair.a, pair.b)"
      >
        {{ pair.label }}
      </UButton>
    </div>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <!-- Left: Controls & Intensive Property Demo -->
      <div class="min-w-0 space-y-4 lg:col-span-6">
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label class="space-y-1 text-xs font-semibold text-slate-700 dark:text-stone-300">
            <span>半電池 A</span>
            <select
              v-model="halfAId"
              class="w-full rounded-lg border border-stone-300 bg-white px-2.5 py-2 text-xs text-slate-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
              @change="markInteracted"
            >
              <option v-for="h in STANDARD_REDUCTION_POTENTIALS" :key="h.id" :value="h.id">
                {{ h.label }} ({{ formatPotential(h.e0Red) }})
              </option>
            </select>
          </label>
          <label class="space-y-1 text-xs font-semibold text-slate-700 dark:text-stone-300">
            <span>半電池 B</span>
            <select
              v-model="halfBId"
              class="w-full rounded-lg border border-stone-300 bg-white px-2.5 py-2 text-xs text-slate-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
              @change="markInteracted"
            >
              <option v-for="h in STANDARD_REDUCTION_POTENTIALS" :key="h.id" :value="h.id">
                {{ h.label }} ({{ formatPotential(h.e0Red) }})
              </option>
            </select>
          </label>
        </div>

        <!-- Result KPI Cards -->
        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-amber-200 bg-amber-50/60 p-3.5 dark:border-amber-900/60 dark:bg-amber-950/30">
            <div class="text-xs font-semibold text-amber-800 dark:text-amber-300">標準電池電位 E°cell</div>
            <div class="mt-1 font-mono text-xl font-extrabold text-slate-900 sm:text-2xl dark:text-stone-100">
              +{{ cell.e0Cell.toFixed(2) }} V
            </div>
            <div class="mt-0.5 text-[11px] font-mono text-slate-600 dark:text-stone-400">
              ({{ formatPotential(cell.cathode.e0Red) }}) − ({{ formatPotential(cell.anode.e0Red) }})
            </div>
          </div>
          <div class="rounded-xl border border-teal-200 bg-teal-50/60 p-3.5 dark:border-teal-900/60 dark:bg-teal-950/30">
            <div class="text-xs font-semibold text-teal-800 dark:text-teal-300">轉移電子數 n（×{{ scaleMultiplier }}）</div>
            <div class="mt-1 font-mono text-xl font-extrabold text-slate-900 sm:text-2xl dark:text-stone-100">
              {{ cell.electronsTransferred * scaleMultiplier }} mol e⁻
            </div>
            <div class="mt-0.5 text-[11px] text-slate-600 dark:text-stone-400">
              內含性質：E°cell 仍為 +{{ cell.e0Cell.toFixed(2) }} V
            </div>
          </div>
        </div>

        <!-- Intensive property slider -->
        <div class="rounded-xl border border-stone-200 bg-stone-50/60 p-3.5 dark:border-stone-800 dark:bg-stone-800/40 space-y-2">
          <div class="flex items-center justify-between text-xs font-semibold">
            <span class="text-slate-700 dark:text-stone-300">實驗：將整個反應式係數放大</span>
            <span class="font-mono text-amber-700 dark:text-amber-300">× {{ scaleMultiplier }}</span>
          </div>
          <input
            v-model.number="scaleMultiplier"
            type="range"
            min="1"
            max="5"
            step="1"
            class="chem-slider-amber"
            @input="markInteracted"
          >
          <p class="text-xs text-slate-600 dark:text-stone-400">
            因為 1 V = 1 J/C，反應物增加 {{ scaleMultiplier }} 倍時能量（J）與電荷（C）同步放大 {{ scaleMultiplier }} 倍，比值 E° <strong>完全不變</strong>！
          </p>
        </div>

        <!-- Role breakdown -->
        <div class="space-y-2 text-xs">
          <div class="rounded-lg border border-teal-200 bg-teal-50/40 p-2.5 dark:border-teal-900/50 dark:bg-teal-950/20">
            <span class="font-bold text-teal-800 dark:text-teal-300">陰極（還原 · 強氧化劑）：</span>
            <span class="font-mono text-slate-800 dark:text-stone-200">{{ cell.cathode.halfReaction }}</span>
          </div>
          <div class="rounded-lg border border-amber-200 bg-amber-50/40 p-2.5 dark:border-amber-900/50 dark:bg-amber-950/20">
            <span class="font-bold text-amber-800 dark:text-amber-300">陽極（氧化 · 強還原劑）：</span>
            <span class="font-mono text-slate-800 dark:text-stone-200">{{ cell.anode.reducedForm }} → {{ cell.anode.oxidizedForm }} + {{ cell.anode.electrons }} e⁻</span>
          </div>
        </div>
      </div>

      <!-- Right: Vertical Potential Ladder SVG -->
      <div class="min-w-0 rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 lg:col-span-6 dark:border-stone-800 dark:bg-stone-800/40">
        <svg viewBox="0 0 380 280" class="h-auto w-full max-w-full select-none" role="img" aria-label="標準還原電位垂直標尺圖">
          <!-- Axis -->
          <line x1="88" y1="20" x2="88" y2="262" stroke="var(--chem-svg-axis)" stroke-width="2" />
          <text x="88" y="13" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">E°red (V)</text>

          <!-- Scale ticks -->
          <g v-for="t in [3, 2, 1, 0, -1, -2, -3]" :key="t">
            <line
              x1="82"
              :y1="potentialToSvgY(t)"
              x2="94"
              :y2="potentialToSvgY(t)"
              stroke="var(--chem-svg-axis)"
              stroke-width="1.5"
            />
            <text
              x="76"
              :y="potentialToSvgY(t) + 4"
              text-anchor="end"
              font-size="10"
              fill="var(--chem-svg-muted)"
            >
              {{ t > 0 ? `+${t}` : t }}
            </text>
          </g>

          <!-- SHE Reference Line -->
          <line
            x1="88"
            :y1="sheY"
            x2="360"
            :y2="sheY"
            stroke="var(--chem-svg-grid-slate)"
            stroke-width="1.5"
            stroke-dasharray="4 4"
          />
          <text x="358" :y="sheY - 5" text-anchor="end" font-size="10" fill="var(--chem-svg-muted)">SHE 基準 (0.00 V)</text>

          <!-- Strength trend labels -->
          <text x="16" y="42" font-size="10" font-weight="700" fill="var(--chem-svg-rose-text)">強氧化劑</text>
          <text x="16" y="55" font-size="10" fill="var(--chem-svg-muted)">(易還原)</text>
          <text x="16" y="236" font-size="10" font-weight="700" fill="var(--chem-svg-teal-text)">強還原劑</text>
          <text x="16" y="249" font-size="10" fill="var(--chem-svg-muted)">(易氧化)</text>

          <!-- Voltage span line between anode and cathode -->
          <line
            v-if="!cell.sameHalfCell"
            x1="150"
            :y1="cathodeY"
            x2="150"
            :y2="anodeY"
            stroke="#d97706"
            stroke-width="3"
          />
          <rect
            v-if="!cell.sameHalfCell"
            x="160"
            :y="(cathodeY + anodeY) / 2 - 13"
            width="106"
            height="26"
            rx="6"
            fill="var(--chem-svg-area-amber)"
          />
          <text
            v-if="!cell.sameHalfCell"
            x="213"
            :y="(cathodeY + anodeY) / 2 + 4"
            text-anchor="middle"
            font-size="11"
            font-weight="800"
            fill="var(--chem-svg-amber-text)"
          >
            E° = +{{ cell.e0Cell.toFixed(2) }} V
          </text>

          <!-- Cathode marker -->
          <line x1="88" :y1="cathodeY" x2="290" :y2="cathodeY" stroke="#0d9488" stroke-width="2" />
          <circle cx="88" :cy="cathodeY" r="5" fill="#0d9488" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
          <text x="296" :y="cathodeY + 4" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">
            陰極 {{ cell.cathode.label }}
          </text>

          <!-- Anode marker -->
          <line x1="88" :y1="anodeY" x2="290" :y2="anodeY" stroke="#d97706" stroke-width="2" />
          <circle cx="88" :cy="anodeY" r="5" fill="#d97706" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
          <text x="296" :y="anodeY + 4" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">
            陽極 {{ cell.anode.label }}
          </text>
        </svg>
      </div>
    </div>
  </section>
</template>
