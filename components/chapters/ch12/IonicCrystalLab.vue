<script setup lang="ts">
import {
  anionCoordinationNumber,
  estimateIonicDensity,
  predictIonic1to1Structure,
  type IonicStructureType
} from '~/utils/ch12Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const shearApplied = ref(false)

// Radius ratio & density calculator
const rCationPm = ref(166) // Rb+
const rAnionPm = ref(206) // I-
const formulaMass = ref(212.37) // RbI
const calcStructure = ref<IonicStructureType>('nacl')

interface IonicPreset {
  name: string
  structure: IonicStructureType
  rCat: number
  rAn: number
  mass: number
}

const IONIC_PRESETS: IonicPreset[] = [
  { name: 'RbI (NaCl型)', structure: 'nacl', rCat: 166, rAn: 206, mass: 212.37 },
  { name: 'CsCl (CsCl型)', structure: 'cscl', rCat: 181, rAn: 167, mass: 168.36 },
  { name: 'NaCl (食鹽)', structure: 'nacl', rCat: 116, rAn: 167, mass: 58.44 },
  { name: 'ZnS (閃鋅礦)', structure: 'zns', rCat: 88, rAn: 170, mass: 97.45 }
]

const ratioPrediction = computed(() => predictIonic1to1Structure(rCationPm.value, rAnionPm.value))
const densityResult = computed(() =>
  estimateIonicDensity({
    structure: calcStructure.value,
    rCationPm: rCationPm.value,
    rAnionPm: rAnionPm.value,
    formulaMolarMassGPerMol: formulaMass.value
  })
)

// Stoichiometry coordination number law interactive table
const cationCount = ref(1)
const anionCount = ref(2)
const cationCN = ref(6)
const computedAnionCN = computed(() =>
  anionCoordinationNumber({
    cationsPerFormulaUnit: cationCount.value,
    anionsPerFormulaUnit: anionCount.value,
    cationCN: cationCN.value
  })
)

function applyIonicPreset(p: IonicPreset) {
  calcStructure.value = p.structure
  rCationPm.value = p.rCat
  rAnionPm.value = p.rAn
  formulaMass.value = p.mass
  emit('complete')
}

function setStoichPreset(c: number, a: number, cn: number) {
  cationCount.value = c
  anionCount.value = a
  cationCN.value = cn
  emit('complete')
}

function resetLab() {
  shearApplied.value = false
  calcStructure.value = 'nacl'
  rCationPm.value = 166
  rAnionPm.value = 206
  formulaMass.value = 212.37
  cationCount.value = 1
  anionCount.value = 2
  cationCN.value = 6
}
</script>

<template>
  <section
    id="sec-ionic-crystals"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 離子鍵與晶體幾何
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          離子晶體結構、半徑比與密度計算
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetLab">
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-rose-400 bg-rose-50/50 dark:bg-rose-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300 mb-1">
        背景故事 · 為什麼寶石工匠能切出紅寶石刻面，而食鹽一敲就裂？
      </div>
      瓦斯打火機裡的壓電晶體受壓會產生火花，而紅寶石（Al₂O₃）與食鹽（NaCl）這類<strong>離子固體</strong>雖然熔點極高（NaCl 801 °C、MgO 2852 °C），卻不像金屬能彎折延展，反而一敲就沿著平整晶面裂開！為什麼？因為晶體中的正負離子必須嚴格避開同性電荷接觸；此外，陽離子與陰離子的<strong>大小比例</strong>和<strong>化學式計量比</strong>，更共同決定了離子晶體該採取哪一種立體堆積。
    </div>

    <!-- Part 1: Brittleness under shear stress -->
    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
      <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3">
        <svg viewBox="0 0 320 150" class="w-full h-auto max-w-full select-none">
          <rect x="6" y="6" width="308" height="138" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-grid)" />
          <!-- Top two rows (shift right when shearApplied) -->
          <g :transform="shearApplied ? 'translate(36, -6)' : 'translate(0, 0)'">
            <g v-for="c in 5" :key="'tr1-' + c">
              <circle :cx="66 + (c - 1) * 38" cy="48" :r="c % 2 === 0 ? 11 : 15" :fill="c % 2 === 0 ? '#7c3aed' : '#10b981'" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
              <text :x="66 + (c - 1) * 38" y="52" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">{{ c % 2 === 0 ? '+' : '−' }}</text>
            </g>
          </g>
          <!-- Repulsion arrows when shifted -->
          <g v-if="shearApplied" fill="var(--chem-svg-rose-text)" font-size="11" font-weight="700">
            <text x="160" y="79" text-anchor="middle">⚡ 同性電荷正面相斥 → 沿平面脆裂！ ⚡</text>
          </g>
          <!-- Bottom row -->
          <g :transform="shearApplied ? 'translate(0, 8)' : 'translate(0, 0)'">
            <g v-for="c in 5" :key="'br1-' + c">
              <circle :cx="66 + (c - 1) * 38" cy="92" :r="c % 2 === 0 ? 15 : 11" :fill="c % 2 === 0 ? '#10b981' : '#7c3aed'" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
              <text :x="66 + (c - 1) * 38" y="96" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">{{ c % 2 === 0 ? '−' : '+' }}</text>
            </g>
          </g>
          <text x="160" y="135" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11">
            {{ shearApplied ? '錯位一格後，正對正、負對負產生強烈排斥' : '未受外力時：正負離子緊密交錯相吸' }}
          </text>
        </svg>
      </div>
      <div class="lg:col-span-6 min-w-0 space-y-3 text-xs sm:text-sm text-slate-700 dark:text-stone-300">
        <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
          為什麼離子晶體既堅硬又脆裂？
        </h3>
        <p>
          點選下方按鈕模擬施加剪應力（Shear Stress）：只要上層離子滑動半個晶胞距離，原本正負相吸的介面就會變成「正對正、負對負」，強烈的靜電排斥會立刻把晶體沿平面劈開。金屬則因有電子海緩衝，滑動後不會相斥，因此具延展性。
        </p>
        <UButton
          size="sm"
          :color="shearApplied ? 'error' : 'primary'"
          :variant="shearApplied ? 'solid' : 'outline'"
          icon="i-lucide-hammer"
          @click="shearApplied = !shearApplied; emit('complete')"
        >
          {{ shearApplied ? '恢復完整晶格' : '施加剪應力測試脆裂' }}
        </UButton>
      </div>
    </div>

    <!-- Part 2: Radius Ratio & Ionic Density Calculator -->
    <div class="mt-6 pt-5 border-t border-stone-200 dark:border-stone-800 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-6 min-w-0 space-y-3">
        <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
          離子半徑比（r₊ / r₋）與 1:1 離子晶體密度計算機
        </h3>
        <div class="flex flex-wrap gap-1.5">
          <UButton
            v-for="p in IONIC_PRESETS"
            :key="p.name"
            size="xs"
            variant="soft"
            color="primary"
            @click="applyIonicPreset(p)"
          >
            {{ p.name }}
          </UButton>
        </div>

        <div class="flex flex-wrap gap-1.5">
          <UButton
            v-for="st in ([{ id: 'cscl', label: 'CsCl 型 (CN 8, Z=1)' }, { id: 'nacl', label: 'NaCl 型 (CN 6, Z=4)' }, { id: 'zns', label: 'ZnS 型 (CN 4, Z=4)' }] as const)"
            :key="st.id"
            size="xs"
            :color="calcStructure === st.id ? 'secondary' : 'neutral'"
            :variant="calcStructure === st.id ? 'solid' : 'outline'"
            @click="calcStructure = st.id; emit('complete')"
          >
            {{ st.label }}
          </UButton>
        </div>

        <div class="space-y-2.5 text-xs sm:text-sm">
          <div>
            <div class="flex justify-between mb-1">
              <span>陽離子半徑 r₊</span>
              <span class="font-mono text-teal-700 dark:text-teal-400">{{ rCationPm }} pm</span>
            </div>
            <input v-model.number="rCationPm" type="range" min="50" max="200" step="1" class="chem-slider" @input="emit('complete')" />
          </div>
          <div>
            <div class="flex justify-between mb-1">
              <span>陰離子半徑 r₋</span>
              <span class="font-mono text-amber-700 dark:text-amber-400">{{ rAnionPm }} pm</span>
            </div>
            <input v-model.number="rAnionPm" type="range" min="110" max="230" step="1" class="chem-slider-amber" @input="emit('complete')" />
          </div>
          <div>
            <div class="flex justify-between mb-1">
              <span>化學式莫耳質量 M</span>
              <span class="font-mono text-slate-700 dark:text-stone-300">{{ formulaMass.toFixed(2) }} g/mol</span>
            </div>
            <input v-model.number="formulaMass" type="range" min="25" max="260" step="0.5" class="chem-slider-emerald" @input="emit('complete')" />
          </div>
        </div>
      </div>

      <div class="lg:col-span-6 min-w-0 space-y-3">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-4 space-y-2 text-xs sm:text-sm">
          <div class="flex items-center justify-between">
            <span class="text-slate-600 dark:text-stone-400">半徑比 r₊ / r₋</span>
            <span class="font-mono font-bold text-slate-900 dark:text-stone-100">{{ ratioPrediction.ratio.toFixed(2) }}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-slate-600 dark:text-stone-400">幾何偏好結構</span>
            <UBadge color="primary" variant="subtle" size="xs">{{ ratioPrediction.geometryZh }}</UBadge>
          </div>
          <p class="text-xs text-slate-500 dark:text-stone-400">
            隨著陽離子相對變小（r₊/r₋ 下降），為了避免陰離子彼此碰撞，配位數會從 8（CsCl）降至 6（NaCl），再降至 4（ZnS）。
          </p>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/35 p-3">
            <div class="text-xs text-teal-800 dark:text-teal-300">估算晶胞邊長 a</div>
            <div class="mt-0.5 text-lg font-bold font-mono text-teal-700 dark:text-teal-300">{{ densityResult.edgePm.toFixed(1) }} pm</div>
            <div class="text-xs text-slate-500 dark:text-stone-400 mt-0.5">
              {{ calcStructure === 'nacl' ? '稜邊接觸：a = 2(r₊+r₋)' : calcStructure === 'cscl' ? '體對角線：a = 2(r₊+r₋)/√3' : '四面體位：a = 4(r₊+r₋)/√3' }}
            </div>
          </div>
          <div class="rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/50 dark:bg-emerald-950/35 p-3">
            <div class="text-xs text-emerald-800 dark:text-emerald-300">理論密度 ρ（Z = {{ densityResult.z }}）</div>
            <div class="mt-0.5 text-lg font-bold font-mono text-emerald-700 dark:text-emerald-300">{{ densityResult.densityGPerCm3.toFixed(2) }} g/cm³</div>
            <div class="text-xs text-slate-500 dark:text-stone-400 mt-0.5">V = {{ densityResult.volumeCm3.toExponential(2) }} cm³</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Part 3: Stoichiometry & Coordination Number Equation -->
    <div class="mt-6 pt-5 border-t border-stone-200 dark:border-stone-800">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
            化學計量比與配位數定律
          </h3>
          <p class="text-xs text-slate-500 dark:text-stone-400">
            公式：(陽離子數 / 陰離子數) = (陰離子配位數 / 陽離子配位數)
          </p>
        </div>
        <div class="flex flex-wrap gap-1.5">
          <UButton size="xs" variant="soft" color="primary" @click="setStoichPreset(1, 1, 6)">NaF (1:1)</UButton>
          <UButton size="xs" variant="soft" color="primary" @click="setStoichPreset(1, 2, 6)">MgF₂ / TiO₂ (1:2 金紅石)</UButton>
          <UButton size="xs" variant="soft" color="primary" @click="setStoichPreset(1, 2, 8)">CaF₂ (1:2 螢石)</UButton>
          <UButton size="xs" variant="soft" color="primary" @click="setStoichPreset(1, 3, 6)">ScF₃ (1:3)</UButton>
        </div>
      </div>

      <div class="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-3">
          <div class="text-xs text-slate-500 dark:text-stone-400">實驗式陽／陰離子比</div>
          <div class="mt-1 text-base font-bold font-mono text-slate-900 dark:text-stone-100">{{ cationCount }} : {{ anionCount }}</div>
        </div>
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-3">
          <div class="text-xs text-slate-500 dark:text-stone-400">陽離子配位數（CN₊）</div>
          <div class="mt-1 text-base font-bold font-mono text-teal-700 dark:text-teal-400">{{ cationCN }}</div>
        </div>
        <div class="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/60 dark:bg-amber-950/35 p-3">
          <div class="text-xs text-amber-800 dark:text-amber-300">推得陰離子配位數（CN₋）</div>
          <div class="mt-1 text-base font-bold font-mono text-amber-700 dark:text-amber-300">{{ computedAnionCN }}</div>
        </div>
      </div>
    </div>
  </section>
</template>
