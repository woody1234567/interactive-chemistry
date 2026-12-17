<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  ATOMIC_RADII_DATA,
  BOND_LENGTH_PRESETS,
  estimateBondLengthPm,
  getAtomicRadiusPm
} from '~/utils/ch07Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const atomA = ref('C')
const atomB = ref('S')
const activePresetId = ref<string | null>('ch3sh-cs')

const mainGroupElements = computed(() =>
  ATOMIC_RADII_DATA.filter((e) => e.block !== 'd')
)

const selectableAtoms = ['H', 'C', 'N', 'O', 'F', 'Si', 'P', 'S', 'Cl', 'As', 'Se', 'Br', 'I']

const radiusA = computed(() => getAtomicRadiusPm(atomA.value))
const radiusB = computed(() => getAtomicRadiusPm(atomB.value))
const estimatedBondPm = computed(() => estimateBondLengthPm(atomA.value, atomB.value))

const activePreset = computed(() =>
  BOND_LENGTH_PRESETS.find((p) => p.id === activePresetId.value) ?? null
)

// SVG bond visualization coordinates
const scale = 0.72
const rApx = computed(() => Math.max(16, radiusA.value * scale))
const rBpx = computed(() => Math.max(16, radiusB.value * scale))
const centerX = 200
const cxA = computed(() => centerX - (rApx.value + rBpx.value) / 2 + rApx.value * 0.15)
const cxB = computed(() => cxA.value + (rApx.value + rBpx.value) * 0.85)

function applyPreset(id: string) {
  const found = BOND_LENGTH_PRESETS.find((p) => p.id === id)
  if (!found) return
  activePresetId.value = found.id
  atomA.value = found.atomA
  atomB.value = found.atomB
  emit('complete')
}

function selectManualAtom(which: 'A' | 'B', symbol: string) {
  if (which === 'A') atomA.value = symbol
  else atomB.value = symbol
  activePresetId.value = null
  emit('complete')
}

function radiusTileBg(pm: number): string {
  if (pm >= 190) return 'bg-rose-100 text-rose-900 border-rose-300 dark:bg-rose-950/60 dark:text-rose-200 dark:border-rose-800'
  if (pm >= 140) return 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800'
  if (pm >= 100) return 'bg-teal-100 text-teal-900 border-teal-300 dark:bg-teal-950/60 dark:text-teal-200 dark:border-teal-800'
  return 'bg-sky-100 text-sky-900 border-sky-300 dark:bg-sky-950/60 dark:text-sky-200 dark:border-sky-800'
}

const periods = [1, 2, 3, 4, 5]
const mainGroups = [1, 2, 13, 14, 15, 16, 17, 18]

function findCell(period: number, group: number) {
  return mainGroupElements.value.find((e) => e.period === period && e.group === group)
}

function resetDefaults() {
  applyPreset('ch3sh-cs')
}
</script>

<template>
  <section
    id="sec-atomic-radii"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div class="space-y-1">
        <div class="flex flex-wrap items-center gap-2">
          <UBadge color="primary" variant="subtle" size="sm">週期趨勢 · 原子尺寸</UBadge>
          <UBadge color="neutral" variant="soft" size="sm">鍵結共價半徑與鍵長</UBadge>
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          3. 原子半徑週期趨勢與分子鍵長預測器
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 儲氫海綿 MOFs 與天然氣加臭劑
      </div>
      氫氣是最具潛力的潔淨燃料，但要安全儲存它極為困難；化學家利用氫分子體積極小的特性，設計出多孔的金屬有機骨架（MOFs）像海綿一樣吸附儲氫。另一方面，家用天然氣無色無味，會添加帶臭味的甲硫醇（CH₃SH）作為漏氣警示。既然電子雲沒有硬殼邊界，我們如何定義原子大小並預測分子中的化學鍵長度？答案是量測兩原子成鍵時原子核間距 d 的一半，稱為<strong>鍵結原子半徑（Bonding Atomic Radius，又稱共價半徑）</strong>，它比碰撞反彈時的<strong>非鍵結（凡得瓦）半徑</strong>更小。
    </div>

    <!-- Bond Length Estimator -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <div class="lg:col-span-6 space-y-4 min-w-0">
        <div class="space-y-2">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-300">經典分子鍵長預設範例：</div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="preset in BOND_LENGTH_PRESETS"
              :key="preset.id"
              size="xs"
              :color="activePresetId === preset.id ? 'primary' : 'neutral'"
              :variant="activePresetId === preset.id ? 'solid' : 'soft'"
              @click="applyPreset(preset.id)"
            >
              {{ preset.formula }}（{{ preset.bondLabel }}）
            </UButton>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-3 space-y-2">
            <div class="text-xs font-semibold text-slate-700 dark:text-stone-300">原子 A（半徑 {{ radiusA }} pm）</div>
            <div class="flex flex-wrap gap-1">
              <UButton
                v-for="sym in selectableAtoms"
                :key="`a-${sym}`"
                size="xs"
                :color="atomA === sym ? 'primary' : 'neutral'"
                :variant="atomA === sym ? 'solid' : 'ghost'"
                @click="selectManualAtom('A', sym)"
              >
                {{ sym }}
              </UButton>
            </div>
          </div>
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-3 space-y-2">
            <div class="text-xs font-semibold text-slate-700 dark:text-stone-300">原子 B（半徑 {{ radiusB }} pm）</div>
            <div class="flex flex-wrap gap-1">
              <UButton
                v-for="sym in selectableAtoms"
                :key="`b-${sym}`"
                size="xs"
                :color="atomB === sym ? 'secondary' : 'neutral'"
                :variant="atomB === sym ? 'solid' : 'ghost'"
                @click="selectManualAtom('B', sym)"
              >
                {{ sym }}
              </UButton>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/35 p-3">
            <div class="text-xs text-teal-800 dark:text-teal-300">估算鍵長（r<sub>A</sub> + r<sub>B</sub>）</div>
            <div class="text-xl font-bold text-teal-700 dark:text-teal-200 mt-0.5">
              {{ estimatedBondPm }} pm
            </div>
            <div class="text-[11px] text-slate-500 dark:text-stone-400">
              {{ radiusA }} + {{ radiusB }} pm
            </div>
          </div>
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/50 p-3">
            <div class="text-xs text-slate-600 dark:text-stone-400">實驗量測鍵長</div>
            <div class="text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
              {{ activePreset ? `${activePreset.experimentalPm} pm` : '自訂組合' }}
            </div>
            <div class="text-[11px] text-slate-500 dark:text-stone-400">
              {{ activePreset ? activePreset.moleculeZh : '可點擊上方預設對照實測值' }}
            </div>
          </div>
        </div>
      </div>

      <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4 space-y-2">
        <div class="text-xs font-semibold text-slate-700 dark:text-stone-300">
          成鍵兩原子核間距 d = r({{ atomA }}) + r({{ atomB }}) 視覺模型
        </div>
        <svg viewBox="0 0 400 200" class="w-full h-auto max-w-full select-none">
          <!-- Van der Waals outer halo -->
          <circle :cx="cxA" cy="98" :r="rApx * 1.25" fill="none" stroke="var(--chem-svg-muted-slate)" stroke-dasharray="4 3" stroke-width="1.2" opacity="0.6" />
          <circle :cx="cxB" cy="98" :r="rBpx * 1.25" fill="none" stroke="var(--chem-svg-muted-slate)" stroke-dasharray="4 3" stroke-width="1.2" opacity="0.6" />

          <!-- Bonding atomic spheres -->
          <circle :cx="cxA" cy="98" :r="rApx" fill="#14b8a6" fill-opacity="0.32" stroke="#0d9488" stroke-width="2" />
          <circle :cx="cxB" cy="98" :r="rBpx" fill="#f59e0b" fill-opacity="0.32" stroke="#d97706" stroke-width="2" />

          <!-- Nuclei -->
          <circle :cx="cxA" cy="98" r="4" fill="#0f766e" />
          <circle :cx="cxB" cy="98" r="4" fill="#b45309" />

          <!-- Bond distance line -->
          <line :x1="cxA" y1="98" :x2="cxB" y2="98" stroke="var(--chem-svg-axis)" stroke-width="2" />
          <line :x1="cxA" y1="158" :x2="cxB" y2="158" stroke="#0d9488" stroke-width="2" />
          <line :x1="cxA" y1="152" :x2="cxA" y2="164" stroke="#0d9488" stroke-width="2" />
          <line :x1="cxB" y1="152" :x2="cxB" y2="164" stroke="#0d9488" stroke-width="2" />

          <text :x="cxA" y="84" text-anchor="middle" font-size="13" font-weight="700" fill="var(--chem-svg-text)">{{ atomA }}</text>
          <text :x="cxB" y="84" text-anchor="middle" font-size="13" font-weight="700" fill="var(--chem-svg-text)">{{ atomB }}</text>
          <text :x="(cxA + cxB) / 2" y="182" text-anchor="middle" font-size="12" font-weight="700" fill="var(--chem-svg-teal-text)">
            估算鍵長 d ≈ {{ estimatedBondPm }} pm
          </text>
          <text x="200" y="18" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
            虛線外圈：非鍵結（凡得瓦）半徑 ｜ 實線球：鍵結原子半徑
          </text>
        </svg>
        <p v-if="activePreset" class="text-xs text-slate-600 dark:text-stone-400">
          {{ activePreset.noteZh }}
        </p>
      </div>
    </div>

    <!-- Mini Periodic Table Heatmap -->
    <div class="space-y-2 pt-2">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-sm font-bold text-slate-800 dark:text-stone-200">
          主族元素鍵結原子半徑熱力表（單位：pm）
        </h3>
        <span class="text-xs text-slate-500 dark:text-stone-400">
          由左到右縮小（Z<sub>eff</sub> ↑）｜ 由上到下變大（主量子數 n ↑）
        </span>
      </div>
      <div class="w-full overflow-x-auto">
        <table class="w-full min-w-[520px] border-separate border-spacing-1 text-center text-xs">
          <thead>
            <tr class="text-slate-500 dark:text-stone-400">
              <th class="p-1 font-semibold">週期 \ 族</th>
              <th v-for="g in mainGroups" :key="`gh-${g}`" class="p-1 font-semibold">第 {{ g }} 族</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="p in periods" :key="`pr-${p}`">
              <td class="p-1 font-semibold text-slate-600 dark:text-stone-400">n = {{ p }}</td>
              <td v-for="g in mainGroups" :key="`cell-${p}-${g}`" class="p-0.5">
                <button
                  v-if="findCell(p, g)"
                  type="button"
                  class="w-full rounded-lg border px-1.5 py-1.5 transition hover:scale-[1.03] cursor-pointer"
                  :class="radiusTileBg(findCell(p, g)!.radiusPm)"
                  @click="selectManualAtom('A', findCell(p, g)!.symbol)"
                >
                  <div class="font-bold">{{ findCell(p, g)!.symbol }}</div>
                  <div class="text-[11px] opacity-90">{{ findCell(p, g)!.radiusPm }}</div>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>
