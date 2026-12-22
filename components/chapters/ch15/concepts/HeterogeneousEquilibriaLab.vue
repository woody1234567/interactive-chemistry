<script setup lang="ts">
import { ref, computed } from 'vue'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeTab = ref<string>('belljar')
const tabItems = [
  { label: '鐘罩固體量實測', value: 'belljar', icon: 'i-lucide-flask-conical' },
  { label: '同相／異相過濾練習', value: 'filter', icon: 'i-lucide-filter' }
]

// ── Tab 1: CaCO3(s) ⇌ CaO(s) + CO2(g) ──
const caco3Mass = ref<number>(80) // relative pile height 20–100
const caoMass = ref<number>(20) // relative pile height 20–100
const selectedMixture = ref<string | null>(null)

const mixtureOptions = [
  { id: 'a', label: '只有 CaCO₃(s)', ok: true, why: '可：CaCO₃(s) 會分解出 CaO(s) 與 CO₂(g)，直到 CO₂ 達到平衡分壓。' },
  { id: 'b', label: 'CaO(s) + 過壓 CO₂(g)', ok: true, why: '可：CO₂(g) 會與 CaO(s) 逆反應結合成 CaCO₃(s)，讓 CO₂ 壓力降至平衡值。' },
  { id: 'c', label: 'CaCO₃(s) + 過壓 CO₂(g)', ok: false, why: '無法達成！缺少 CaO(s)，過高的 CO₂ 無法進行逆反應降壓，只能永遠高於平衡分壓。' },
  { id: 'd', label: 'CaCO₃(s) + CaO(s)', ok: true, why: '可：只需 CaCO₃(s) 分解補齊 CO₂(g) 至平衡壓力，原本多放多少 CaO(s) 都沒影響。' }
]

const selectedMixObj = computed(() => mixtureOptions.find((m) => m.id === selectedMixture.value))

// Fixed 6 CO2 gas particles regardless of solid amounts
const co2Particles = [
  { x: 96, y: 74 },
  { x: 146, y: 58 },
  { x: 184, y: 86 },
  { x: 122, y: 108 },
  { x: 162, y: 118 },
  { x: 78, y: 120 }
]

// ── Tab 2: Heterogeneous Expression Filter ──
const filterCases = [
  {
    id: 'pbcl2',
    eq: 'PbCl₂(s) ⇌ Pb²⁺(aq) + 2 Cl⁻(aq)',
    type: '異相平衡',
    omit: 'PbCl₂(s)',
    answer: 'Kc = [Pb²⁺][Cl⁻]²'
  },
  {
    id: 'sno2',
    eq: 'SnO₂(s) + 2 CO(g) ⇌ Sn(s) + 2 CO₂(g)',
    type: '異相平衡',
    omit: 'SnO₂(s)、Sn(s)',
    answer: 'Kc = [CO₂]² / [CO]²'
  },
  {
    id: 'co3',
    eq: 'H₂O(l) + CO₃²⁻(aq) ⇌ OH⁻(aq) + HCO₃⁻(aq)',
    type: '異相（含溶劑水）',
    omit: 'H₂O(l)（稀溶液中視為純液體）',
    answer: 'Kc = [OH⁻][HCO₃⁻] / [CO₃²⁻]'
  },
  {
    id: 'hcl',
    eq: 'H₂(g) + Cl₂(g) ⇌ 2 HCl(g)',
    type: '同相平衡',
    omit: '無（皆為氣態）',
    answer: 'Kc = [HCl]² / ([H₂][Cl₂])'
  }
]
const revealedIds = ref<Record<string, boolean>>({})

function toggleReveal(id: string) {
  revealedIds.value = { ...revealedIds.value, [id]: !revealedIds.value[id] }
  emit('complete')
}

function resetDefaults() {
  caco3Mass.value = 80
  caoMass.value = 20
  selectedMixture.value = null
  revealedIds.value = {}
}
</script>

<template>
  <section
    id="sec-heterogeneous"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="success" variant="subtle" size="xs">異相平衡 · 活性 = 1</UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-1">
          異相平衡：為何純固體與純液體「消失」在公式裡？
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
        背景故事 · 固體放得再多，二氧化碳氣壓還是紋風不動
      </div>
      在密封鐘罩內加熱石灰石碳酸鈣（CaCO<sub>3</sub>）分解成氧化鈣（CaO）與二氧化碳（CO<sub>2</sub>）時，只要同時存在三種物質且溫度固定，不管你放的是「一大堆 CaCO<sub>3</sub> 配一小撮 CaO」還是反過來，壓力錶讀出的 CO<sub>2</sub> 氣壓竟然完全相同！原因很簡單：<strong>純固體與純液體的密度固定（濃度不變、活性恆為 1）</strong>，因此在平衡表達式中全部省略，只剩 K<sub>c</sub> = [CO₂] 與 K<sub>p</sub> = P<sub>CO₂</sub>！
    </div>

    <div class="mt-4">
      <UTabs v-model="activeTab" :items="tabItems" color="primary" @update:model-value="emit('complete')" />
    </div>

    <!-- Tab 1: Bell Jar Simulator -->
    <div v-if="activeTab === 'belljar'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-4">
          <div class="text-xs font-bold text-slate-700 dark:text-stone-200">
            自由增減鐘罩內的固體量（定溫 900 °C）
          </div>
          <div>
            <div class="flex justify-between text-xs mb-1">
              <span class="font-medium text-slate-700 dark:text-stone-300">CaCO₃(s) 固體量</span>
              <span class="font-mono font-bold">{{ caco3Mass }} g</span>
            </div>
            <USlider v-model="caco3Mass" :min="15" :max="100" :step="5" color="primary" @update:model-value="emit('complete')" />
          </div>
          <div>
            <div class="flex justify-between text-xs mb-1">
              <span class="font-medium text-amber-700 dark:text-amber-400">CaO(s) 固體量</span>
              <span class="font-mono font-bold">{{ caoMass }} g</span>
            </div>
            <USlider v-model="caoMass" :min="15" :max="100" :step="5" color="warning" @update:model-value="emit('complete')" />
          </div>

          <div class="rounded-lg bg-white dark:bg-stone-900 border border-emerald-300 dark:border-emerald-700 p-3 text-center">
            <div class="text-xs text-emerald-700 dark:text-emerald-300">平衡分壓 P<sub>CO₂</sub> = K<sub>p</sub></div>
            <div class="font-mono text-2xl font-bold text-emerald-700 dark:text-emerald-200">1.04 bar</div>
            <div class="text-xs text-slate-500 dark:text-stone-400 mt-0.5">
              不管兩座固體堆怎麼調整，只要兩者都存在，氣壓恆定不變！
            </div>
          </div>
        </div>

        <!-- Can equilibrium be reached? -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-2.5">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-100">
            實戰判斷：下列哪組起始組合放入密閉容器後<strong>無法達成</strong>平衡？
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="m in mixtureOptions"
              :key="m.id"
              size="xs"
              :color="selectedMixture === m.id ? (!m.ok ? 'success' : 'error') : 'neutral'"
              :variant="selectedMixture === m.id ? 'solid' : 'outline'"
              @click="selectedMixture = m.id; emit('complete')"
            >
              {{ m.label }}
            </UButton>
          </div>
          <p v-if="selectedMixObj" class="text-xs leading-relaxed pt-1" :class="!selectedMixObj.ok ? 'text-emerald-700 dark:text-emerald-300 font-semibold' : 'text-amber-700 dark:text-amber-300'">
            {{ selectedMixObj.why }}
          </p>
        </div>
      </div>

      <div class="lg:col-span-7 flex flex-col justify-center min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4 flex flex-col items-center">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-100 mb-2">
            CaCO₃(s) ⇌ CaO(s) + CO₂(g) · 異相平衡鐘罩
          </div>
          <svg viewBox="0 0 280 220" class="w-full h-auto max-w-[300px] select-none">
            <!-- Bell jar dome -->
            <path d="M 52 175 L 52 105 A 88 85 0 0 1 228 105 L 228 175 Z" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
            <!-- Base plate -->
            <rect x="34" y="175" width="212" height="14" rx="4" fill="var(--chem-svg-axis)" />
            <!-- CO2 gas molecules (constant count) -->
            <g v-for="(g, i) in co2Particles" :key="i">
              <circle :cx="g.x - 6" :cy="g.y" r="4.5" fill="#ef4444" />
              <circle :cx="g.x" :cy="g.y" r="4.5" fill="#475569" />
              <circle :cx="g.x + 6" :cy="g.y" r="4.5" fill="#ef4444" />
            </g>
            <!-- CaCO3 pile (left) -->
            <polygon
              :points="`64,174 ${96},${174 - caco3Mass * 0.42} 130,174`"
              fill="#64748b"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="1"
              style="transition: points 0.25s ease;"
            />
            <!-- CaO pile (right) -->
            <polygon
              :points="`150,174 ${184},${174 - caoMass * 0.42} 216,174`"
              fill="#f59e0b"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="1"
              style="transition: points 0.25s ease;"
            />
            <text x="97" y="206" text-anchor="middle" fill="var(--chem-svg-muted)" font-size="11" font-weight="600">CaCO₃(s)</text>
            <text x="184" y="206" text-anchor="middle" fill="var(--chem-svg-amber-text)" font-size="11" font-weight="600">CaO(s)</text>
            <text x="140" y="38" text-anchor="middle" fill="var(--chem-svg-teal-text)" font-size="11" font-weight="700">CO₂(g) 密度恆定</text>
          </svg>
        </div>
      </div>
    </div>

    <!-- Tab 2: Homogeneous vs Heterogeneous Filter -->
    <div v-else class="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
      <div
        v-for="item in filterCases"
        :key="item.id"
        class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-2.5"
      >
        <div class="flex flex-wrap items-center justify-between gap-2">
          <UBadge :color="item.type === '同相平衡' ? 'primary' : 'warning'" variant="subtle" size="xs">{{ item.type }}</UBadge>
          <UButton size="xs" variant="soft" color="neutral" @click="toggleReveal(item.id)">
            {{ revealedIds[item.id] ? '隱藏答案' : '顯示 K 運算式' }}
          </UButton>
        </div>
        <div class="font-mono text-sm font-bold text-slate-900 dark:text-stone-100">{{ item.eq }}</div>
        <div v-if="revealedIds[item.id]" class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 text-xs space-y-1">
          <div class="text-slate-600 dark:text-stone-400">須省略物種：<strong>{{ item.omit }}</strong></div>
          <div class="font-mono font-bold text-teal-700 dark:text-teal-300 text-sm">{{ item.answer }}</div>
        </div>
      </div>
    </div>
  </section>
</template>
