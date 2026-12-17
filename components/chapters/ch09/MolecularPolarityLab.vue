<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  calculateAX2NetDipole,
  POLARITY_MOLECULES
} from '~/utils/ch09Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const bondAngleDeg = ref<number>(104.5)
const bondDipoleD = ref<number>(1.51)
const selectedMoleculeId = ref<string>('h2o')

const ax2Result = computed(() =>
  calculateAX2NetDipole(bondDipoleD.value, bondAngleDeg.value)
)

const selectedMolecule = computed(
  () => POLARITY_MOLECULES.find((m) => m.id === selectedMoleculeId.value) ?? POLARITY_MOLECULES[1]!
)

function onSliderChange() {
  emit('complete')
}

function selectMolecule(id: string) {
  selectedMoleculeId.value = id
  emit('complete')
}

function applyPresetAX2(angle: number, dipole: number) {
  bondAngleDeg.value = angle
  bondDipoleD.value = dipole
  emit('complete')
}

function resetLab() {
  bondAngleDeg.value = 104.5
  bondDipoleD.value = 1.51
  selectedMoleculeId.value = 'h2o'
}

// SVG vector geometry for AX2 (central atom A at (180, 128))
const ax2Svg = computed(() => {
  const cx = 180
  const cy = 128
  const bondLen = 78
  const halfRad = ((bondAngleDeg.value / 2) * Math.PI) / 180
  const x1 = cx - bondLen * Math.sin(halfRad)
  const y1 = cy + bondLen * Math.cos(halfRad)
  const x2 = cx + bondLen * Math.sin(halfRad)
  const y2 = cy + bondLen * Math.cos(halfRad)
  // Net dipole arrow points straight UP from central atom (since X is more electronegative or opposite;
  // here we show X pulling downward so net dipole points downward; or H->O upward. Let's have A->X downward!)
  const netArrowLen = Math.min(72, ax2Result.value.netDipoleD * 22)
  return { cx, cy, x1, y1, x2, y2, netArrowLen }
})
</script>

<template>
  <section
    id="sec-molecular-polarity"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="primary" variant="subtle" size="sm">核心概念 · 偶極矩與對稱</UBadge>
        <h2 class="mt-2 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          分子形狀與分子極性（Molecular Polarity）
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

    <div class="mt-3 rounded-xl border-l-4 border-rose-400 bg-rose-50/50 dark:bg-rose-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300 mb-1">
        背景故事 · 極性鍵不一定造就極性分子！
      </div>
      立體結構對分子的性質影響深遠：止痛藥 (S)-naproxen 與具肝毒性的 (R)-naproxen 分子式完全相同，僅空間排列鏡像相反就天差地遠。同樣地，二氧化碳（CO₂）與水（H₂O）都含有強極性共價鍵，為什麼水能輕易溶解食鹽並與油分層，CO₂ 卻是非極性分子？答案在於<strong>鍵偶極（Bond Dipole）是具有方向性的向量</strong>——整個分子是否具有極性，取決於所有鍵偶極在 3D 空間中的<strong>向量總和（分子偶極矩 μ）</strong>是否彼此抵銷。
    </div>

    <!-- Interactive AX2 Vector Sum Simulator -->
    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 min-w-0 space-y-4">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-4">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-300">
            互動實驗：AX₂ 分子鍵角與合偶極矩模擬
          </div>

          <div class="space-y-1.5">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span class="text-slate-600 dark:text-stone-400">X–A–X 鍵角（θ）</span>
              <span class="font-bold text-teal-700 dark:text-teal-300">{{ bondAngleDeg.toFixed(1) }}°</span>
            </div>
            <input
              v-model.number="bondAngleDeg"
              type="range"
              min="90"
              max="180"
              step="0.5"
              class="chem-slider"
              @input="onSliderChange"
            >
          </div>

          <div class="space-y-1.5">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span class="text-slate-600 dark:text-stone-400">單一鍵偶極大小（μ<sub>bond</sub>）</span>
              <span class="font-bold text-amber-700 dark:text-amber-300">{{ bondDipoleD.toFixed(2) }} D</span>
            </div>
            <input
              v-model.number="bondDipoleD"
              type="range"
              min="0"
              max="2.5"
              step="0.05"
              class="chem-slider-amber"
              @input="onSliderChange"
            >
          </div>

          <div class="flex flex-wrap gap-2">
            <UButton size="xs" variant="soft" color="neutral" @click="applyPresetAX2(180, 1.5)">
              直線 CO₂（180°）
            </UButton>
            <UButton size="xs" variant="soft" color="primary" @click="applyPresetAX2(104.5, 1.51)">
              彎曲 H₂O（104.5°）
            </UButton>
            <UButton size="xs" variant="soft" color="secondary" @click="applyPresetAX2(119, 1.6)">
              彎曲 SO₂（119°）
            </UButton>
          </div>

          <div class="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-3.5 space-y-1.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs text-slate-500 dark:text-stone-400">合偶極矩 μ<sub>net</sub> = 2μ cos(θ/2)</span>
              <UBadge :color="ax2Result.isPolar ? 'error' : 'success'" variant="soft" size="sm">
                {{ ax2Result.isPolar ? '極性分子（Polar）' : '非極性分子（Nonpolar）' }}
              </UBadge>
            </div>
            <div class="text-xl font-bold text-slate-900 dark:text-stone-100">
              {{ ax2Result.netDipoleD.toFixed(2) }} D
            </div>
            <p class="text-xs text-slate-600 dark:text-stone-400">
              {{
                !ax2Result.isPolar
                  ? '鍵角為 180°（或鍵偶極為 0），兩支向量完全抵銷！'
                  : '鍵角小於 180° 使兩支向量在對稱軸上疊加，鍵角越小、合偶極矩越大。'
              }}
            </p>
          </div>
        </div>
      </div>

      <!-- SVG Vector Diagram -->
      <div class="lg:col-span-7 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 360 245" class="w-full h-auto max-w-full select-none" role="img" aria-label="鍵偶極向量合成示意圖">
            <defs>
              <marker id="ch09-arrow-amber" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706" />
              </marker>
              <marker id="ch09-arrow-rose" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#e11d48" />
              </marker>
            </defs>

            <!-- Symmetry axis -->
            <line x1="180" y1="24" x2="180" y2="224" stroke="var(--chem-svg-grid-slate)" stroke-dasharray="4 4" stroke-width="1.2" />

            <!-- Bonds -->
            <line :x1="ax2Svg.cx" :y1="ax2Svg.cy" :x2="ax2Svg.x1" :y2="ax2Svg.y1" stroke="var(--chem-svg-axis)" stroke-width="4" stroke-linecap="round" />
            <line :x1="ax2Svg.cx" :y1="ax2Svg.cy" :x2="ax2Svg.x2" :y2="ax2Svg.y2" stroke="var(--chem-svg-axis)" stroke-width="4" stroke-linecap="round" />

            <!-- Bond dipole vectors (A -> X) -->
            <line
              v-if="bondDipoleD > 0.01"
              :x1="ax2Svg.cx + (ax2Svg.x1 - ax2Svg.cx) * 0.25"
              :y1="ax2Svg.cy + (ax2Svg.y1 - ax2Svg.cy) * 0.25 - 12"
              :x2="ax2Svg.cx + (ax2Svg.x1 - ax2Svg.cx) * 0.78"
              :y2="ax2Svg.cy + (ax2Svg.y1 - ax2Svg.cy) * 0.78 - 12"
              stroke="#d97706"
              stroke-width="2.5"
              marker-end="url(#ch09-arrow-amber)"
            />
            <line
              v-if="bondDipoleD > 0.01"
              :x1="ax2Svg.cx + (ax2Svg.x2 - ax2Svg.cx) * 0.25"
              :y1="ax2Svg.cy + (ax2Svg.y2 - ax2Svg.cy) * 0.25 - 12"
              :x2="ax2Svg.cx + (ax2Svg.x2 - ax2Svg.cx) * 0.78"
              :y2="ax2Svg.cy + (ax2Svg.y2 - ax2Svg.cy) * 0.78 - 12"
              stroke="#d97706"
              stroke-width="2.5"
              marker-end="url(#ch09-arrow-amber)"
            />

            <!-- Net dipole vector -->
            <g v-if="ax2Result.isPolar">
              <line
                :x1="ax2Svg.cx"
                :y1="ax2Svg.cy - 22"
                :x2="ax2Svg.cx"
                :y2="ax2Svg.cy - 22 - ax2Svg.netArrowLen"
                stroke="#e11d48"
                stroke-width="4"
                marker-end="url(#ch09-arrow-rose)"
              />
              <text
                :x="ax2Svg.cx + 12"
                :y="ax2Svg.cy - 30 - ax2Svg.netArrowLen / 2"
                class="fill-rose-600 dark:fill-rose-400 text-[12px] font-bold"
              >
                合偶極矩 μ = {{ ax2Result.netDipoleD.toFixed(2) }} D
              </text>
            </g>
            <text
              v-else
              x="180"
              y="62"
              text-anchor="middle"
              class="fill-emerald-700 dark:fill-emerald-300 text-[12px] font-bold"
            >
              兩支鍵偶極完全抵銷（μ = 0 D）
            </text>

            <!-- Atoms -->
            <circle :cx="ax2Svg.x1" :cy="ax2Svg.y1" r="15" fill="#0d9488" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
            <text :x="ax2Svg.x1" :y="ax2Svg.y1 + 4" text-anchor="middle" class="fill-white text-[12px] font-bold">X</text>
            <circle :cx="ax2Svg.x2" :cy="ax2Svg.y2" r="15" fill="#0d9488" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
            <text :x="ax2Svg.x2" :y="ax2Svg.y2 + 4" text-anchor="middle" class="fill-white text-[12px] font-bold">X</text>
            <circle :cx="ax2Svg.cx" :cy="ax2Svg.cy" r="19" fill="#f59e0b" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
            <text :x="ax2Svg.cx" :y="ax2Svg.cy + 4" text-anchor="middle" class="fill-white text-[12px] font-bold">A</text>

            <text x="180" y="236" text-anchor="middle" class="fill-slate-600 dark:fill-stone-400 text-[11px]">
              橘色箭頭＝單鍵偶極（δ⁺ → δ⁻） · 紅色箭頭＝分子淨偶極矩
            </text>
          </svg>
        </div>
      </div>
    </div>

    <!-- Symmetry Cancellation Explorer -->
    <div class="mt-6 pt-5 border-t border-stone-200 dark:border-stone-800 space-y-3">
      <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
        常見分子極性判別器：對稱抵銷 vs 不對稱疊加
      </h3>
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="mol in POLARITY_MOLECULES"
          :key="mol.id"
          size="xs"
          :color="selectedMoleculeId === mol.id ? (mol.isPolar ? 'error' : 'success') : 'neutral'"
          :variant="selectedMoleculeId === mol.id ? 'solid' : 'outline'"
          @click="selectMolecule(mol.id)"
        >
          {{ mol.formula }}
        </UButton>
      </div>

      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/40 p-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="text-sm font-bold text-slate-900 dark:text-stone-100">
            {{ selectedMolecule.formula }} · {{ selectedMolecule.nameZh }}（{{ selectedMolecule.geometryZh }}）
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <UBadge color="neutral" variant="subtle" size="sm">
              電負度：{{ selectedMolecule.centralAtom }} ({{ selectedMolecule.enCentral }}) / {{ selectedMolecule.outerAtoms }} ({{ selectedMolecule.enOuter }})
            </UBadge>
            <UBadge :color="selectedMolecule.isPolar ? 'error' : 'success'" variant="solid" size="sm">
              {{ selectedMolecule.isPolar ? `極性（μ = ${selectedMolecule.dipoleMomentD} D）` : '非極性（μ = 0 D）' }}
            </UBadge>
          </div>
        </div>
        <p class="mt-2 text-xs sm:text-sm text-slate-700 dark:text-stone-300 leading-relaxed">
          {{ selectedMolecule.reasonZh }}
        </p>
      </div>

      <div class="w-full overflow-x-auto">
        <table class="w-full text-left text-xs border-collapse">
          <thead>
            <tr class="border-b border-stone-200 dark:border-stone-700 text-slate-500 dark:text-stone-400">
              <th class="py-2 pr-3 font-semibold">判斷規則</th>
              <th class="py-2 pr-3 font-semibold">代表幾何形狀（外圍原子全相同）</th>
              <th class="py-2 font-semibold">整體極性</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-stone-200/70 dark:divide-stone-800 text-slate-700 dark:text-stone-300">
            <tr>
              <td class="py-2 pr-3 font-medium">高度對稱（向量抵銷）</td>
              <td class="py-2 pr-3">直線（AB₂）、平面三角（AB₃）、四面體／平面四邊（AB₄）、雙三角錐（AB₅）、八面體（AB₆）</td>
              <td class="py-2 text-emerald-700 dark:text-emerald-300 font-semibold">非極性（μ = 0）</td>
            </tr>
            <tr>
              <td class="py-2 pr-3 font-medium">不對稱（孤對或不同外圍原子）</td>
              <td class="py-2 pr-3">彎曲形（H₂O、SO₂）、三角錐（NH₃）、蹺蹺板（SF₄）、混合取代（CH₃Cl、cis-C₂H₂Cl₂）</td>
              <td class="py-2 text-rose-700 dark:text-rose-300 font-semibold">極性（μ &gt; 0）</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>
