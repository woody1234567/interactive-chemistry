<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  analyzeCombustionSample,
  calculateEmpiricalFormula,
  calculateHydrateWaterCount,
  calculateMolecularFormula
} from '~/utils/ch03Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('empirical')
const tabs = [
  { label: '百分組成 → 實驗式與分子式', value: 'empirical' },
  { label: '燃燒分析爐模擬', value: 'combustion' },
  { label: '水合物結晶水推算', value: 'hydrate' }
]

// Tab 1: Empirical & Molecular Formula
const empPresets = [
  {
    id: 'vitamin-c',
    nameZh: '維生素 C（抗壞血酸）',
    elements: [
      { symbol: 'C', massOrPercent: 40.92, atomicWeight: 12.01 },
      { symbol: 'H', massOrPercent: 4.58, atomicWeight: 1.008 },
      { symbol: 'O', massOrPercent: 54.5, atomicWeight: 16.0 }
    ],
    molarMass: 176.1,
    note: '除以最小莫耳數後 H 的比值為 1.33（接近 4/3），必須將所有比值同乘以 3 才能化為整數 C₃H₄O₃！'
  },
  {
    id: 'cyclohexane',
    nameZh: '環己烷（有機溶劑）',
    elements: [
      { symbol: 'C', massOrPercent: 85.6, atomicWeight: 12.01 },
      { symbol: 'H', massOrPercent: 14.4, atomicWeight: 1.008 }
    ],
    molarMass: 84.2,
    note: '實驗式 CH₂（式量 14.0）無法區分乙烯 C₂H₄ 與環己烷 C₆H₁₂，必須靠分子量 84.2 g/mol 乘以 6 確定分子式。'
  },
  {
    id: 'caffeine',
    nameZh: '咖啡因',
    elements: [
      { symbol: 'C', massOrPercent: 49.5, atomicWeight: 12.01 },
      { symbol: 'H', massOrPercent: 5.15, atomicWeight: 1.008 },
      { symbol: 'N', massOrPercent: 28.9, atomicWeight: 14.01 },
      { symbol: 'O', massOrPercent: 16.5, atomicWeight: 16.0 }
    ],
    molarMass: 195.0,
    note: '實驗式 C₄H₅N₂O 的式量為 97.1 g/mol，與分子量 195 g/mol 相除約為 2，故分子式為 C₈H₁₀N₄O₂。'
  }
]

const selectedEmpId = ref(empPresets[0]!.id)
const currentEmpPreset = computed(
  () => empPresets.find((p) => p.id === selectedEmpId.value) ?? empPresets[0]!
)
const empResult = computed(() => calculateEmpiricalFormula(currentEmpPreset.value.elements))
const molResult = computed(() =>
  calculateMolecularFormula(
    empResult.value.elements.map((e) => ({
      symbol: e.symbol,
      subscript: e.subscript,
      atomicWeight: e.atomicWeight
    })),
    currentEmpPreset.value.molarMass
  )
)

// Tab 2: Combustion Analysis
const combPresets = [
  { id: '2-propanol', nameZh: '異丙醇（外用酒精）', sampleMass: 0.255, co2: 0.561, h2o: 0.306 },
  { id: 'dioxane', nameZh: '二氧陸圜（工業溶劑）', sampleMass: 2.203, co2: 4.401, h2o: 1.802 },
  { id: 'menthol', nameZh: '薄荷醇（清涼香氣）', sampleMass: 0.1005, co2: 0.2829, h2o: 0.1159 }
]
const selectedCombId = ref(combPresets[0]!.id)
const currentComb = computed(
  () => combPresets.find((c) => c.id === selectedCombId.value) ?? combPresets[0]!
)
const combResult = computed(() =>
  analyzeCombustionSample(currentComb.value.sampleMass, currentComb.value.co2, currentComb.value.h2o)
)

// Tab 3: Hydrate
const hydrateMass = ref(5.061)
const anhydrousMass = ref(2.472)
const hydrateResult = computed(() =>
  calculateHydrateWaterCount(hydrateMass.value, Math.min(anhydrousMass.value, hydrateMass.value), 120.37)
)

function resetDefaults() {
  activeTab.value = 'empirical'
  selectedEmpId.value = empPresets[0]!.id
  selectedCombId.value = combPresets[0]!.id
  hydrateMass.value = 5.061
  anhydrousMass.value = 2.472
}
</script>

<template>
  <section
    id="sec-empirical-molecular"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 5 · 實驗式、分子式與燃燒分析
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          從質量數據還原真實化學式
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

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 怎麼知道維生素 C 真的是 C₆H₈O₆？
      </div>
      當化學家從植物中分離出一種新化合物，我們無法用顯微鏡直接數原子。標準做法是先測出元素質量百分比或把樣品送進<strong>燃燒分析爐（Combustion Analysis）</strong>收集 CO₂ 與 H₂O，算出最簡整數比的<strong>實驗式（Empirical Formula）</strong>，最後再搭配質譜測得的分子量，乘出真正的<strong>分子式（Molecular Formula）</strong>。
    </div>

    <UTabs v-model="activeTab" :items="tabs" class="w-full" @update:model-value="emit('complete')">
      <template #content="{ item }">
        <!-- Tab 1: Empirical & Molecular -->
        <div v-if="item.value === 'empirical'" class="pt-4 space-y-4">
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="p in empPresets"
              :key="p.id"
              size="xs"
              :color="selectedEmpId === p.id ? 'primary' : 'neutral'"
              :variant="selectedEmpId === p.id ? 'solid' : 'outline'"
              @click="selectedEmpId = p.id; emit('complete')"
            >
              {{ p.nameZh }}
            </UButton>
          </div>

          <div class="w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
            <table class="w-full text-left text-xs sm:text-sm border-collapse">
              <thead class="bg-stone-100/80 dark:bg-stone-800/80 text-slate-700 dark:text-stone-300">
                <tr>
                  <th class="py-2 px-3 font-semibold">元素</th>
                  <th class="py-2 px-3 font-semibold">假設 100 g 質量</th>
                  <th class="py-2 px-3 font-semibold">① 換算莫耳數</th>
                  <th class="py-2 px-3 font-semibold">② 除以最小莫耳數</th>
                  <th class="py-2 px-3 font-semibold">③ × {{ empResult.multiplier }} 化整數</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-stone-200 dark:divide-stone-800 bg-white dark:bg-stone-900">
                <tr v-for="el in empResult.elements" :key="el.symbol">
                  <td class="py-2 px-3 font-bold text-slate-900 dark:text-stone-100">{{ el.symbol }}</td>
                  <td class="py-2 px-3 font-mono text-slate-700 dark:text-stone-300">{{ el.mass.toFixed(2) }} g</td>
                  <td class="py-2 px-3 font-mono text-slate-700 dark:text-stone-300">{{ el.moles.toFixed(3) }} mol</td>
                  <td class="py-2 px-3 font-mono text-amber-700 dark:text-amber-300">{{ el.rawRatio.toFixed(2) }}</td>
                  <td class="py-2 px-3 font-mono font-bold text-teal-700 dark:text-teal-300">{{ el.subscript }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/40 dark:bg-teal-950/30 p-3.5">
              <div class="text-xs font-semibold text-teal-700 dark:text-teal-300">推導結果 · 實驗式</div>
              <div class="text-2xl font-extrabold text-slate-900 dark:text-stone-100 mt-1">
                {{ empResult.empiricalFormula }}
              </div>
              <div class="text-xs text-slate-600 dark:text-stone-400 mt-0.5">
                實驗式量 = {{ empResult.empiricalWeight.toFixed(1) }} g/mol
              </div>
            </div>

            <div class="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/30 p-3.5">
              <div class="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                結合分子量 {{ currentEmpPreset.molarMass }} g/mol → 分子式
              </div>
              <div class="text-2xl font-extrabold text-emerald-700 dark:text-emerald-300 mt-1">
                {{ molResult.molecularFormula }}
              </div>
              <div class="text-xs text-slate-600 dark:text-stone-400 mt-0.5">
                整數倍數 = {{ currentEmpPreset.molarMass }} ÷ {{ empResult.empiricalWeight.toFixed(1) }} ≈ {{ molResult.factor }}
              </div>
            </div>
          </div>

          <UAlert
            color="neutral"
            variant="soft"
            icon="i-lucide-sparkles"
            title="關鍵觀察"
            :description="currentEmpPreset.note"
          />
        </div>

        <!-- Tab 2: Combustion Analysis -->
        <div v-else-if="item.value === 'combustion'" class="pt-4 space-y-4">
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="c in combPresets"
              :key="c.id"
              size="xs"
              :color="selectedCombId === c.id ? 'primary' : 'neutral'"
              :variant="selectedCombId === c.id ? 'solid' : 'outline'"
              @click="selectedCombId = c.id; emit('complete')"
            >
              {{ c.nameZh }}
            </UButton>
          </div>

          <!-- Combustion Furnace SVG -->
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
            <svg
              viewBox="0 0 480 135"
              class="w-full h-auto max-w-full select-none"
              role="img"
              aria-label="燃燒分析爐流程圖"
            >
              <!-- O2 arrow -->
              <text x="12" y="64" font-size="11" font-weight="700" fill="var(--chem-svg-rose-text)">O₂ →</text>
              <!-- Furnace -->
              <rect x="52" y="28" width="110" height="64" rx="10" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="1.5" />
              <text x="107" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">高溫燃燒爐</text>
              <text x="107" y="68" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">樣品 {{ combResult.sampleMassG }} g</text>
              <text x="107" y="83" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">C → CO₂, H → H₂O</text>

              <line x1="162" y1="60" x2="196" y2="60" stroke="var(--chem-svg-axis)" stroke-width="2" />
              <!-- H2O absorber -->
              <rect x="196" y="28" width="116" height="64" rx="10" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="1.5" />
              <text x="254" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">H₂O 吸收管</text>
              <text x="254" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">+{{ combResult.co2MassG > 0 ? combResult.h2oMassG : 0 }} g</text>
              <text x="254" y="83" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">含 H {{ combResult.massH.toFixed(4) }} g</text>

              <line x1="312" y1="60" x2="346" y2="60" stroke="var(--chem-svg-axis)" stroke-width="2" />
              <!-- CO2 absorber -->
              <rect x="346" y="28" width="122" height="64" rx="10" fill="var(--chem-svg-area-emerald)" stroke="#059669" stroke-width="1.5" />
              <text x="407" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-emerald-text)">CO₂ 吸收管</text>
              <text x="407" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">+{{ combResult.co2MassG }} g</text>
              <text x="407" y="83" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">含 C {{ combResult.massC.toFixed(4) }} g</text>

              <text x="240" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">
                氧質量（差額） = {{ combResult.sampleMassG }} − ({{ combResult.massC.toFixed(4) }} + {{ combResult.massH.toFixed(4) }}) = {{ combResult.massO.toFixed(4) }} g → 實驗式：{{ combResult.empirical.empiricalFormula }}
              </text>
            </svg>
          </div>
        </div>

        <!-- Tab 3: Hydrate -->
        <div v-else class="pt-4 space-y-4">
          <p class="text-xs sm:text-sm text-slate-700 dark:text-stone-300 leading-relaxed">
            某些離子晶體結構中會包合固定比例的水分子，稱為<strong>水合物（Hydrate）</strong>，例如瀉鹽 MgSO₄·xH₂O。加熱至高溫將所有結晶水趕出後，比較無水鹽與失去水蒸氣的莫耳數，即可求出 <em>x</em>。
          </p>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-2">
              <div class="flex justify-between text-xs font-semibold">
                <span>加熱前 MgSO₄·xH₂O 質量</span>
                <span class="font-mono text-teal-700 dark:text-teal-300">{{ hydrateMass.toFixed(3) }} g</span>
              </div>
              <input
                v-model.number="hydrateMass"
                type="range"
                min="2.5"
                max="8.0"
                step="0.05"
                class="chem-slider"
                @input="emit('complete')"
              />

              <div class="flex justify-between text-xs font-semibold pt-2">
                <span>加熱後無水 MgSO₄ 質量</span>
                <span class="font-mono text-amber-700 dark:text-amber-300">{{ Math.min(anhydrousMass, hydrateMass).toFixed(3) }} g</span>
              </div>
              <input
                v-model.number="anhydrousMass"
                type="range"
                min="1.0"
                :max="hydrateMass"
                step="0.05"
                class="chem-slider-amber"
                @input="emit('complete')"
              />
            </div>

            <div class="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/30 p-4 space-y-2">
              <div class="text-xs font-semibold text-emerald-700 dark:text-emerald-300">結晶水計算結果</div>
              <div class="text-2xl font-extrabold text-slate-900 dark:text-stone-100">
                MgSO₄ · {{ hydrateResult.xRounded }} H₂O
              </div>
              <div class="text-xs text-slate-600 dark:text-stone-400 space-y-1 font-mono">
                <div>失去水質量 = {{ hydrateResult.waterMassG.toFixed(3) }} g ({{ hydrateResult.molesWater.toFixed(4) }} mol)</div>
                <div>無水 MgSO₄ = {{ hydrateResult.molesAnhydrous.toFixed(4) }} mol</div>
                <div>莫耳比 H₂O / MgSO₄ = {{ hydrateResult.xRaw.toFixed(2) }} ≈ {{ hydrateResult.xRounded }}</div>
              </div>
            </div>
          </div>
        </div>
      </template>
    </UTabs>
  </section>
</template>
