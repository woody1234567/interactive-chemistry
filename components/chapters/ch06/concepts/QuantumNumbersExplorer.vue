<script setup lang="ts">
import { shellSummary, subshellLetter, validateQuantumNumbers } from '~/utils/ch06Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const standingN = ref<number>(1)
const qN = ref<number>(3)
const qL = ref<number>(2)
const qMl = ref<number>(1)

const validation = computed(() => validateQuantumNumbers(qN.value, qL.value, qMl.value))
const currentShell = computed(() => shellSummary(Math.max(1, qN.value)))

// Standing wave path for guitar string (n = 1, 2, 3)
function makeStandingPath(n: number, sign: 1 | -1): string {
  const x0 = 28
  const width = 304
  const cy = 54
  const amp = 28
  const pts: string[] = []
  for (let i = 0; i <= 100; i++) {
    const frac = i / 100
    const x = x0 + frac * width
    const y = cy - sign * Math.sin(frac * n * Math.PI) * amp
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`)
  }
  return pts.join(' ')
}

const standingUpperPath = computed(() => makeStandingPath(standingN.value, 1))
const standingLowerPath = computed(() => makeStandingPath(standingN.value, -1))
const internalNodes = computed(() => {
  const nodes: number[] = []
  for (let k = 1; k < standingN.value; k++) {
    nodes.push(28 + (k / standingN.value) * 304)
  }
  return nodes
})

function setStandingN(val: number) {
  standingN.value = val
  emit('complete')
}

function setQuantum(n: number, l: number, ml: number) {
  qN.value = n
  qL.value = l
  qMl.value = ml
  emit('complete')
}

function resetDefaults() {
  standingN.value = 1
  qN.value = 3
  qL.value = 2
  qMl.value = 1
}

const trickyPresets = [
  { label: '合法：3d (3, 2, 1)', n: 3, l: 2, ml: 1 },
  { label: '合法：4f (4, 3, −2)', n: 4, l: 3, ml: -2 },
  { label: '不合法：1p (1, 1, 0)', n: 1, l: 1, ml: 0 },
  { label: '不合法：2d (2, 2, 0)', n: 2, l: 2, ml: 0 },
  { label: '不合法：mₗ 超界 (2, 0, 1)', n: 2, l: 0, ml: 1 }
]
</script>

<template>
  <section
    id="sec-quantum-numbers"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 量子力學與空間量子數
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          駐波、波函數與三大空間量子數（Quantum Mechanics & Atomic Orbitals）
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

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 吉他弦的駐波如何變成原子的「地址系統」？
      </div>
      撥動兩端固定的吉他弦時，弦上只會出現整數個半波長的<strong>駐波（Standing Wave）</strong>，並且在特定點保持靜止不動，稱為<strong>節點（Node）</strong>。1926 年，薛丁格把原子中的電子視為三維駐波，解出了一系列稱為<strong>波函數（Wave Function, ψ）</strong>的數學解；波函數的平方 <span class="font-mono font-semibold">ψ²</span> 代表在空間某處找到電子的<strong>機率密度（Probability Density）</strong>，也就是我們熟悉的<strong>軌域（Orbital）</strong>或「電子雲」。每個軌域由三個整數座標唯一標記：決定大小與能量的<strong>主量子數 n</strong>、決定形狀的<strong>角動量量子數 l</strong>，以及決定空間方位的<strong>磁量子數 mₗ</strong>。
    </div>

    <!-- Standing wave mini-lab -->
    <div class="mt-4 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
        <span class="text-xs font-bold text-slate-800 dark:text-stone-200">
          吉他弦駐波類比：整數倍半波長與節點數（Node = n − 1）
        </span>
        <div class="flex flex-wrap gap-1.5">
          <UButton
            v-for="k in [1, 2, 3]"
            :key="`sw-${k}`"
            size="xs"
            :color="standingN === k ? 'primary' : 'neutral'"
            :variant="standingN === k ? 'solid' : 'outline'"
            @click="setStandingN(k)"
          >
            n = {{ k }}（{{ k - 1 }} 個內部節點）
          </UButton>
        </div>
      </div>

      <svg viewBox="0 0 360 108" class="w-full h-auto max-w-full select-none" role="img" aria-label="駐波與節點示意圖">
        <line x1="28" y1="54" x2="332" y2="54" stroke="var(--chem-svg-axis)" stroke-width="1" stroke-dasharray="4 4" />
        <path :d="standingUpperPath" fill="none" stroke="#0d9488" stroke-width="2.6" />
        <path :d="standingLowerPath" fill="none" stroke="#0d9488" stroke-width="1.8" stroke-dasharray="5 4" opacity="0.65" />
        <circle cx="28" cy="54" r="4" fill="var(--chem-svg-axis)" />
        <circle cx="332" cy="54" r="4" fill="var(--chem-svg-axis)" />
        <g v-for="(nx, idx) in internalNodes" :key="`node-${idx}`">
          <circle :cx="nx" cy="54" r="5" fill="#e11d48" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
          <text :x="nx" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-rose-text)">
            節點
          </text>
        </g>
        <text v-if="internalNodes.length === 0" x="180" y="96" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
          基頻（n = 1）：兩端點之間沒有內部節點
        </text>
      </svg>
    </div>

    <!-- Quantum Number Validator + Shell Expansion -->
    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <div class="lg:col-span-6 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-100">
            量子數 (n, l, mₗ) 合法性驗證器
          </div>
          <div class="flex flex-wrap gap-1.5">
            <UButton
              v-for="p in trickyPresets"
              :key="p.label"
              size="xs"
              variant="soft"
              color="neutral"
              @click="setQuantum(p.n, p.l, p.ml)"
            >
              {{ p.label }}
            </UButton>
          </div>

          <!-- n selector -->
          <div>
            <div class="text-xs font-semibold text-slate-600 dark:text-stone-300 mb-1.5">
              主量子數 n（電子殼層 Shell：1, 2, 3, 4）
            </div>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                v-for="val in [1, 2, 3, 4]"
                :key="`qn-${val}`"
                size="xs"
                :color="qN === val ? 'primary' : 'neutral'"
                :variant="qN === val ? 'solid' : 'outline'"
                @click="setQuantum(val, qL, qMl)"
              >
                n = {{ val }}
              </UButton>
            </div>
          </div>

          <!-- l selector -->
          <div>
            <div class="text-xs font-semibold text-slate-600 dark:text-stone-300 mb-1.5">
              角動量量子數 l（副殼層形狀：0=s, 1=p, 2=d, 3=f）
            </div>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                v-for="val in [0, 1, 2, 3]"
                :key="`ql-${val}`"
                size="xs"
                :color="qL === val ? 'secondary' : 'neutral'"
                :variant="qL === val ? 'solid' : 'outline'"
                @click="setQuantum(qN, val, qMl)"
              >
                l = {{ val }} ({{ subshellLetter(val) }})
              </UButton>
            </div>
          </div>

          <!-- ml selector -->
          <div>
            <div class="text-xs font-semibold text-slate-600 dark:text-stone-300 mb-1.5">
              磁量子數 mₗ（空間方位：−l … +l）
            </div>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                v-for="val in [-3, -2, -1, 0, 1, 2, 3]"
                :key="`qml-${val}`"
                size="xs"
                :color="qMl === val ? 'primary' : 'neutral'"
                :variant="qMl === val ? 'solid' : 'outline'"
                @click="setQuantum(qN, qL, val)"
              >
                {{ val > 0 ? `+${val}` : val }}
              </UButton>
            </div>
          </div>
        </div>

        <UAlert
          :color="validation.valid ? 'success' : 'error'"
          variant="subtle"
          :icon="validation.valid ? 'i-lucide-check-circle-2' : 'i-lucide-x-circle'"
          :title="validation.valid ? `合法軌域：${validation.subshellLabel} 副殼層（mₗ = ${qMl}）` : '不合法的量子數組合！'"
          :description="
            validation.valid
              ? `此軌域屬於第 ${qN} 殼層的 ${validation.subshellLabel} 副殼層，該副殼層共有 ${2 * qL + 1} 個等能量軌域。`
              : validation.reasons.join(' ')
          "
        />
      </div>

      <!-- Shell expansion table -->
      <div class="lg:col-span-6 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4 min-w-0">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
            第 n = {{ currentShell.n }} 殼層（Shell）軌域展開
          </h3>
          <UBadge color="primary" variant="subtle">
            共 n² = {{ currentShell.totalOrbitals }} 個軌域（最多 {{ currentShell.maxElectrons }} 顆電子）
          </UBadge>
        </div>

        <div class="w-full overflow-x-auto">
          <table class="w-full text-left text-xs border-collapse">
            <thead>
              <tr class="border-b border-stone-200 dark:border-stone-700 text-slate-500 dark:text-stone-400">
                <th class="py-2 pr-3 font-semibold">副殼層</th>
                <th class="py-2 pr-3 font-semibold">l</th>
                <th class="py-2 pr-3 font-semibold">允許的 mₗ 值</th>
                <th class="py-2 font-semibold text-right">軌域數 (2l+1)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-200/70 dark:divide-stone-800">
              <tr
                v-for="sub in currentShell.subshells"
                :key="sub.label"
                :class="validation.valid && sub.l === qL ? 'bg-teal-50/70 dark:bg-teal-950/40 font-semibold' : ''"
              >
                <td class="py-2 pr-3 font-mono text-teal-700 dark:text-teal-300 font-bold">{{ sub.label }}</td>
                <td class="py-2 pr-3 font-mono">{{ sub.l }}</td>
                <td class="py-2 pr-3 font-mono text-slate-600 dark:text-stone-300">
                  {{ sub.mlValues.join(', ') }}
                </td>
                <td class="py-2 text-right font-mono">{{ sub.orbitalCount }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="mt-3 rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 text-xs text-slate-600 dark:text-stone-300 leading-relaxed">
          <strong>規律記憶：</strong>第 <span class="font-mono">n</span> 殼層永遠恰有 <span class="font-mono">n</span> 種副殼層、共 <span class="font-mono">n²</span> 個軌域（1, 4, 9, 16）。每個軌域最多容納 2 顆電子，因此每層容量為 <span class="font-mono font-semibold">2n² = 2, 8, 18, 32</span>，這正是週期表各列元素數量的根本來源！
        </div>
      </div>
    </div>
  </section>
</template>
