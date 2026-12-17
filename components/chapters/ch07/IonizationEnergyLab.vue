<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  FIRST_IE_DATA,
  SUCCESSIVE_IE_PERIOD3,
  ION_CONFIG_EXAMPLES,
  findLargestIonizationJump
} from '~/utils/ch07Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('first-ie')
const selectedZ = ref(8) // Default: O (Z=8) to showcase N->O anomaly
const selectedP3Symbol = ref('Si')
const selectedIonId = ref('fe2')

const tabs = [
  { label: '第一游離能趨勢與反常', value: 'first-ie', icon: 'i-lucide-trending-up' },
  { label: '逐級游離能核心斷層', value: 'successive', icon: 'i-lucide-bar-chart-3' },
  { label: '離子電子組態規則', value: 'ion-config', icon: 'i-lucide-cpu' }
]

const period1to3IE = computed(() => FIRST_IE_DATA.filter((e) => e.z <= 18))
const selectedFirstIE = computed(() =>
  period1to3IE.value.find((e) => e.z === selectedZ.value) ?? period1to3IE.value[7]!
)

const selectedSuccessive = computed(() =>
  SUCCESSIVE_IE_PERIOD3.find((r) => r.symbol === selectedP3Symbol.value) ?? SUCCESSIVE_IE_PERIOD3[3]!
)

const coreJump = computed(() => findLargestIonizationJump(selectedSuccessive.value.valuesKjMol))

const selectedIonExample = computed(() =>
  ION_CONFIG_EXAMPLES.find((e) => e.id === selectedIonId.value) ?? ION_CONFIG_EXAMPLES[1]!
)

// SVG coordinates for First IE curve (Z=1..18, I1=0..2500)
const svgW = 440
const svgH = 230
const pad = { left: 48, right: 16, top: 18, bottom: 34 }
const plotW = svgW - pad.left - pad.right
const plotH = svgH - pad.top - pad.bottom

function mapIEX(z: number): number {
  return pad.left + ((z - 1) / 17) * plotW
}

function mapIEY(val: number): number {
  return pad.top + plotH - (val / 2500) * plotH
}

const firstIEPath = computed(() =>
  period1to3IE.value.map((e, i) => `${i === 0 ? 'M' : 'L'} ${mapIEX(e.z).toFixed(1)} ${mapIEY(e.i1KjMol).toFixed(1)}`).join(' ')
)

const maxSuccVal = computed(() => Math.max(...selectedSuccessive.value.valuesKjMol, 12000))

function handleInteract() {
  emit('complete')
}

function resetDefaults() {
  activeTab.value = 'first-ie'
  selectedZ.value = 8
  selectedP3Symbol.value = 'Si'
  selectedIonId.value = 'fe2'
}
</script>

<template>
  <section
    id="sec-ionization-energy"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div class="space-y-1">
        <div class="flex flex-wrap items-center gap-2">
          <UBadge color="primary" variant="subtle" size="sm">電子移除能量</UBadge>
          <UBadge color="secondary" variant="soft" size="sm">恆為吸熱（I &gt; 0）</UBadge>
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          5. 游離能（Ionization Energy）、逐級躍升與離子組態
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 極光背後的原子游離
      </div>
      太陽不斷噴出由高能電子與質子組成的太陽風，當它們在極區撞擊地球高層大氣時，會把氣體原子激發甚至將電子徹底剝離，綻放出壯麗的極光。從孤立氣態原子基態中移除一顆電子所需的最小能量，稱為<strong>游離能（Ionization Energy）</strong>。移除第 1 顆是 I₁，移除第 2 顆是 I₂，且永遠必須吸收能量（I₁ &lt; I₂ &lt; I₃…）。
    </div>

    <UTabs v-model="activeTab" :items="tabs" @update:model-value="handleInteract" />

    <!-- Tab 1: First Ionization Energy -->
    <div v-if="activeTab === 'first-ie'" class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <label for="ie-slider" class="text-xs sm:text-sm font-semibold text-slate-800 dark:text-stone-200">
              點選或滑動檢視元素（H → Ar）
            </label>
            <UBadge color="primary" variant="solid">
              {{ selectedFirstIE.symbol }}（{{ selectedFirstIE.nameZh }}）
            </UBadge>
          </div>
          <input
            id="ie-slider"
            v-model.number="selectedZ"
            type="range"
            min="1"
            max="18"
            step="1"
            class="chem-slider"
            @input="handleInteract"
          />
          <div class="flex flex-wrap gap-1.5">
            <UButton size="xs" variant="soft" color="error" @click="selectedZ = 5; handleInteract()">反常點 B (Z=5)</UButton>
            <UButton size="xs" variant="soft" color="error" @click="selectedZ = 8; handleInteract()">反常點 O (Z=8)</UButton>
            <UButton size="xs" variant="soft" color="neutral" @click="selectedZ = 2; handleInteract()">最高 He (2372)</UButton>
            <UButton size="xs" variant="soft" color="neutral" @click="selectedZ = 11; handleInteract()">最低區 Na (496)</UButton>
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-2">
          <div class="text-xs text-slate-500 dark:text-stone-400">第一游離能 I₁</div>
          <div class="text-2xl font-bold text-teal-700 dark:text-teal-300">
            {{ selectedFirstIE.i1KjMol }} <span class="text-sm font-normal">kJ/mol</span>
          </div>
          <p v-if="selectedFirstIE.anomalyNoteZh" class="text-xs text-rose-700 dark:text-rose-300 leading-relaxed bg-rose-50/70 dark:bg-rose-950/35 p-2.5 rounded-lg">
            <strong>反常下降解密：</strong>{{ selectedFirstIE.anomalyNoteZh }}
          </p>
          <p v-else class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
            一般規律：原子半徑越小、有效核電荷 Z<sub>eff</sub> 越高，電子被拉得越緊，I₁ 越高（同週期左→右上升；同族上→下下降）。
          </p>
        </div>
      </div>

      <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4 space-y-2">
        <div class="text-xs font-semibold text-slate-700 dark:text-stone-300">
          第 1～3 週期第一游離能 I₁（kJ/mol）曲線（紅點標示微幅下降反常處）
        </div>
        <svg :viewBox="`0 0 ${svgW} ${svgH}`" class="w-full h-auto max-w-full select-none">
          <line
            v-for="y in [500, 1000, 1500, 2000, 2500]"
            :key="`iey-${y}`"
            :x1="pad.left"
            :x2="svgW - pad.right"
            :y1="mapIEY(y)"
            :y2="mapIEY(y)"
            stroke="var(--chem-svg-grid)"
            stroke-dasharray="3 3"
          />
          <line :x1="pad.left" :x2="svgW - pad.right" :y1="svgH - pad.bottom" :y2="svgH - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
          <line :x1="pad.left" :x2="pad.left" :y1="pad.top" :y2="svgH - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />

          <path :d="firstIEPath" fill="none" stroke="#0d9488" stroke-width="2.4" />

          <g v-for="e in period1to3IE" :key="e.symbol">
            <circle
              :cx="mapIEX(e.z)"
              :cy="mapIEY(e.i1KjMol)"
              :r="e.z === selectedZ ? 6 : 3.8"
              :fill="e.anomalyNoteZh ? '#e11d48' : (e.z === selectedZ ? '#f59e0b' : '#0d9488')"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="1.5"
              class="cursor-pointer"
              @click="selectedZ = e.z; handleInteract()"
            />
            <text
              :x="mapIEX(e.z)"
              :y="svgH - pad.bottom + 14"
              text-anchor="middle"
              font-size="10"
              :font-weight="e.z === selectedZ ? '700' : '400'"
              :fill="e.z === selectedZ ? 'var(--chem-svg-teal-text)' : 'var(--chem-svg-muted)'"
            >
              {{ e.symbol }}
            </text>
          </g>

          <text
            v-for="y in [500, 1000, 1500, 2000, 2500]"
            :key="`ieyl-${y}`"
            :x="pad.left - 6"
            :y="mapIEY(y) + 4"
            text-anchor="end"
            font-size="10"
            fill="var(--chem-svg-muted)"
          >
            {{ y }}
          </text>
        </svg>

        <!-- 2p Orbital Box Comparison for N vs O -->
        <div class="rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div>
            <div class="font-bold text-slate-800 dark:text-stone-200">N（2p³）vs. O（2p⁴）軌域填充對比</div>
            <div class="text-slate-500 dark:text-stone-400">氧的第 4 顆 2p 電子被迫配對，排斥力使其比氮更容易被移除。</div>
          </div>
          <div class="flex items-center gap-4 font-mono">
            <div class="flex items-center gap-1">
              <span class="font-bold text-teal-700 dark:text-teal-300">N:</span>
              <span class="px-1.5 py-0.5 border border-stone-300 dark:border-stone-600 rounded">↑</span>
              <span class="px-1.5 py-0.5 border border-stone-300 dark:border-stone-600 rounded">↑</span>
              <span class="px-1.5 py-0.5 border border-stone-300 dark:border-stone-600 rounded">↑</span>
            </div>
            <div class="flex items-center gap-1">
              <span class="font-bold text-rose-700 dark:text-rose-300">O:</span>
              <span class="px-1.5 py-0.5 border border-rose-400 bg-rose-50 dark:bg-rose-950/50 rounded text-rose-700 dark:text-rose-300">↑↓</span>
              <span class="px-1.5 py-0.5 border border-stone-300 dark:border-stone-600 rounded">↑</span>
              <span class="px-1.5 py-0.5 border border-stone-300 dark:border-stone-600 rounded">↑</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Tab 2: Successive Ionization Energies -->
    <div v-else-if="activeTab === 'successive'" class="space-y-4">
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="row in SUCCESSIVE_IE_PERIOD3"
          :key="row.symbol"
          size="xs"
          :color="selectedP3Symbol === row.symbol ? 'primary' : 'neutral'"
          :variant="selectedP3Symbol === row.symbol ? 'solid' : 'soft'"
          @click="selectedP3Symbol = row.symbol; handleInteract()"
        >
          {{ row.symbol }}（{{ row.valenceCount }} 顆價電子）
        </UButton>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
        <div class="lg:col-span-5 space-y-3 min-w-0">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-2">
            <div class="font-bold text-slate-900 dark:text-stone-100">
              {{ selectedSuccessive.symbol }}（{{ selectedSuccessive.nameZh }}）· {{ selectedSuccessive.config }}
            </div>
            <div class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
              外層共有 <strong>{{ selectedSuccessive.valenceCount }}</strong> 顆價電子。
              <span v-if="selectedSuccessive.valuesKjMol.length > selectedSuccessive.valenceCount">
                在移除第 {{ coreJump.fromStep }} 顆（最後一顆價電子）到第 {{ coreJump.toStep }} 顆（第一顆內層核心電子）時，游離能從
                <strong>{{ coreJump.beforeKjMol.toLocaleString() }}</strong> 暴增至
                <strong class="text-rose-600 dark:text-rose-400">{{ coreJump.afterKjMol.toLocaleString() }} kJ/mol</strong>（躍升 {{ coreJump.ratio }} 倍）！
              </span>
              <span v-else>
                表中顯示的皆為價電子移除過程，能量隨正電荷增加而平緩上升。
              </span>
            </div>
          </div>
          <UAlert
            color="warning"
            variant="soft"
            icon="i-lucide-shield-alert"
            title="為什麼只有價電子參與化學鍵結？"
            description="內層核心電子距離原子核極近、承受極高有效核電荷，拔除它們所需能量動輒破萬 kJ/mol，遠超過一般化學反應能提供的能量。"
          />
        </div>

        <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 420 210" class="w-full h-auto max-w-full select-none">
            <line x1="48" x2="404" y1="176" y2="176" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <g
              v-for="(val, idx) in selectedSuccessive.valuesKjMol"
              :key="`bar-${idx}`"
            >
              <rect
                :x="62 + idx * 48"
                :y="176 - (val / maxSuccVal) * 142"
                width="32"
                :height="Math.max(4, (val / maxSuccVal) * 142)"
                rx="4"
                :fill="idx + 1 > selectedSuccessive.valenceCount ? '#e11d48' : '#0d9488'"
              />
              <text
                :x="78 + idx * 48"
                :y="170 - (val / maxSuccVal) * 142"
                text-anchor="middle"
                font-size="10"
                font-weight="700"
                :fill="idx + 1 > selectedSuccessive.valenceCount ? 'var(--chem-svg-rose-text)' : 'var(--chem-svg-text)'"
              >
                {{ val }}
              </text>
              <text
                :x="78 + idx * 48"
                y="194"
                text-anchor="middle"
                font-size="11"
                font-weight="600"
                fill="var(--chem-svg-muted)"
              >
                I{{ idx + 1 }}
              </text>
            </g>
          </svg>
        </div>
      </div>
    </div>

    <!-- Tab 3: Ion Electron Configuration -->
    <div v-else class="space-y-4">
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="ex in ION_CONFIG_EXAMPLES"
          :key="ex.id"
          size="xs"
          :color="selectedIonId === ex.id ? 'primary' : 'neutral'"
          :variant="selectedIonId === ex.id ? 'solid' : 'soft'"
          @click="selectedIonId = ex.id; handleInteract()"
        >
          {{ ex.ionFormula }}
        </UButton>
      </div>

      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3">
        <div class="flex flex-wrap items-center gap-2">
          <span class="text-base font-bold text-slate-900 dark:text-stone-100">
            {{ selectedIonExample.atomSymbol }}（Z = {{ selectedIonExample.atomZ }}）→ {{ selectedIonExample.ionFormula }}
          </span>
          <UBadge :color="selectedIonExample.isNobleGasConfig ? 'success' : 'secondary'" variant="subtle" size="sm">
            {{ selectedIonExample.isNobleGasConfig ? '具鈍氣電子組態' : '非鈍氣電子組態' }}
          </UBadge>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs sm:text-sm">
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3">
            <div class="text-[11px] font-sans text-slate-500 dark:text-stone-400">中性原子組態</div>
            <div class="font-bold text-slate-800 dark:text-stone-200 mt-1">{{ selectedIonExample.neutralConfig }}</div>
          </div>
          <div class="rounded-lg bg-teal-50/60 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/70 p-3">
            <div class="text-[11px] font-sans text-teal-800 dark:text-teal-300">離子電子組態</div>
            <div class="font-bold text-teal-800 dark:text-teal-200 mt-1">{{ selectedIonExample.ionConfig }}</div>
          </div>
        </div>
        <p class="text-xs sm:text-sm text-slate-700 dark:text-stone-300 leading-relaxed">
          <strong>規則解析：</strong>{{ selectedIonExample.ruleZh }}
        </p>
      </div>
    </div>
  </section>
</template>
