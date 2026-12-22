<script setup lang="ts">
import {
  POLYPROTIC_ACIDS,
  calcPolyproticSpeciation,
  formatCh16Sci,
  solveDiproticSolution
} from '~/utils/ch16Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedAcidId = ref('h3po4')
const probePh = ref(7.21)
const hasInteracted = ref(false)

function markInteracted() {
  if (!hasInteracted.value) {
    hasInteracted.value = true
    emit('complete')
  }
}

const currentAcid = computed(() => POLYPROTIC_ACIDS.find(a => a.id === selectedAcidId.value) ?? POLYPROTIC_ACIDS[0]!)
const pKaList = computed(() => currentAcid.value.kaList.map(k => -Math.log10(k)))
const probeFractions = computed(() => calcPolyproticSpeciation(probePh.value, currentAcid.value.kaList))

const speciesColors = ['#e11d48', '#f59e0b', '#0d9488', '#4f46e5']

function mapX(pH: number): number {
  return 46 + (pH / 14) * 320
}

function mapY(alpha: number): number {
  return 184 - alpha * 148
}

const speciationPaths = computed(() => {
  const numSpecies = currentAcid.value.species.length
  const paths: string[] = Array.from({ length: numSpecies }, () => '')
  const steps = 70
  for (let i = 0; i <= steps; i++) {
    const ph = (i / steps) * 14
    const alphas = calcPolyproticSpeciation(ph, currentAcid.value.kaList)
    alphas.forEach((a, sIdx) => {
      const cmd = i === 0 ? 'M' : 'L'
      paths[sIdx] += `${cmd} ${mapX(ph).toFixed(1)} ${mapY(a).toFixed(1)} `
    })
  }
  return paths
})

// Diprotic carbonate / sulfurous example calculation
const diproticDemo = computed(() => {
  const k1 = currentAcid.value.kaList[0]!
  const k2 = currentAcid.value.kaList[1]!
  const conc = currentAcid.value.id === 'h2co3' ? 0.0037 : 0.10
  return {
    conc,
    ...solveDiproticSolution(k1, k2, conc)
  }
})

function selectAcid(id: string) {
  selectedAcidId.value = id
  const found = POLYPROTIC_ACIDS.find(a => a.id === id)
  if (found) {
    probePh.value = Number((-Math.log10(found.kaList[0]!)).toFixed(2))
  }
  markInteracted()
}

function resetDefaults() {
  selectedAcidId.value = 'h3po4'
  probePh.value = 7.21
}
</script>

<template>
  <section
    id="sec-polyprotic"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="flex flex-wrap items-center gap-2 mb-1">
          <UBadge color="primary" variant="subtle" size="sm">多元酸 · 逐步解離</UBadge>
          <UBadge color="neutral" variant="soft" size="sm">Ka1 &gt; Ka2 &gt; Ka3</UBadge>
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          多元酸逐步解離與 pH 物種分布曲線
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 汽水裡的碳酸與可樂裡的磷酸，為什麼第一步解離幾乎包辦所有 H⁺？
      </div>
      含有超過一個可解離氫原子的酸稱為<strong>多元酸（Polyprotic Acids）</strong>，例如碳酸（H₂CO₃）、磷酸（H₃PO₄）與檸檬酸。從中性分子拔走第一個 H⁺ 總是比從帶負電的陰離子拔走第二、第三個 H⁺ 容易得多（因為異性相吸的靜電力更強！），因此 <strong>Ka1 ≫ Ka2 ≫ Ka3</strong>。只要相鄰 Ka 差距超過 10³ 倍，計算純酸溶液的 pH 就只需考慮第一步 Ka1；而當溶液的 pH 剛好等於某個 <strong>pKa</strong> 時，該步驟的共軛酸與共軛鹼濃度會精準達到 <strong>50% : 50%</strong>！
    </div>

    <div class="mt-4 space-y-4">
      <!-- Acid selector -->
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="acid in POLYPROTIC_ACIDS"
          :key="acid.id"
          size="xs"
          :color="selectedAcidId === acid.id ? 'primary' : 'neutral'"
          :variant="selectedAcidId === acid.id ? 'solid' : 'outline'"
          @click="selectAcid(acid.id)"
        >
          {{ acid.formula }}（{{ acid.nameZh }}）
        </UButton>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <!-- SVG Speciation Plot -->
        <div class="lg:col-span-7 min-w-0">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span class="text-xs font-semibold text-slate-600 dark:text-stone-400">
                {{ currentAcid.nameZh }}各物種相對分率（α）vs. pH
              </span>
              <UBadge color="primary" variant="subtle" size="xs">探針 pH = {{ probePh.toFixed(2) }}</UBadge>
            </div>

            <svg viewBox="0 0 390 225" class="w-full h-auto max-w-full select-none" role="img" aria-label="多元酸隨 pH 變化的物種分率分布圖">
              <!-- Horizontal grid -->
              <line x1="46" y1="36" x2="366" y2="36" stroke="var(--chem-svg-grid)" stroke-dasharray="3 3" />
              <line x1="46" y1="110" x2="366" y2="110" stroke="var(--chem-svg-grid)" stroke-dasharray="3 3" />
              <line x1="46" y1="184" x2="366" y2="184" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
              <line x1="46" y1="30" x2="46" y2="184" stroke="var(--chem-svg-axis)" stroke-width="1.5" />

              <!-- Y labels -->
              <text x="40" y="40" font-size="11" fill="var(--chem-svg-muted)" text-anchor="end">100%</text>
              <text x="40" y="114" font-size="11" fill="var(--chem-svg-muted)" text-anchor="end">50%</text>
              <text x="40" y="188" font-size="11" fill="var(--chem-svg-muted)" text-anchor="end">0%</text>

              <!-- X labels -->
              <text v-for="phTick in [0, 2, 4, 6, 8, 10, 12, 14]" :key="phTick" :x="mapX(phTick)" y="201" font-size="11" fill="var(--chem-svg-muted)" text-anchor="middle">
                {{ phTick }}
              </text>
              <text x="206" y="219" font-size="11" font-weight="600" fill="var(--chem-svg-text)" text-anchor="middle">pH</text>

              <!-- pKa vertical guides -->
              <g v-for="(pka, idx) in pKaList" :key="`pka-${idx}`">
                <line
                  :x1="mapX(pka)"
                  y1="36"
                  :x2="mapX(pka)"
                  y2="184"
                  stroke="var(--chem-svg-muted)"
                  stroke-dasharray="3 3"
                  stroke-width="1"
                />
                <text :x="mapX(pka)" y="26" font-size="10" font-weight="700" fill="var(--chem-svg-muted)" text-anchor="middle">
                  pKa{{ idx + 1 }}
                </text>
              </g>

              <!-- Curves -->
              <path
                v-for="(d, idx) in speciationPaths"
                :key="`curve-${idx}`"
                :d="d"
                fill="none"
                :stroke="speciesColors[idx]"
                stroke-width="2.5"
              />

              <!-- Interactive pH Probe Line -->
              <line
                :x1="mapX(probePh)"
                y1="30"
                :x2="mapX(probePh)"
                y2="184"
                stroke="var(--chem-svg-text)"
                stroke-width="1.8"
              />
              <circle
                v-for="(alpha, idx) in probeFractions"
                :key="`dot-${idx}`"
                :cx="mapX(probePh)"
                :cy="mapY(alpha)"
                r="4.5"
                :fill="speciesColors[idx]"
                stroke="var(--chem-svg-point-stroke)"
                stroke-width="1.5"
              />
            </svg>

            <div class="mt-3 space-y-2">
              <input
                v-model.number="probePh"
                type="range"
                min="0"
                max="14"
                step="0.05"
                class="chem-slider"
                @input="markInteracted"
              />
              <div class="flex flex-wrap gap-1.5">
                <UButton
                  v-for="(pka, idx) in pKaList"
                  :key="`jump-${idx}`"
                  size="xs"
                  variant="soft"
                  color="neutral"
                  @click="probePh = Number(pka.toFixed(2)); markInteracted()"
                >
                  跳至 pKa{{ idx + 1 }} = {{ pka.toFixed(2) }}
                </UButton>
              </div>
            </div>
          </div>
        </div>

        <!-- Species Breakdown & Calculation -->
        <div class="lg:col-span-5 space-y-4 min-w-0">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-3">
            <div class="text-xs font-bold text-slate-700 dark:text-stone-300">
              在 pH = {{ probePh.toFixed(2) }} 時的物種比例
            </div>
            <div v-for="(sp, idx) in currentAcid.species" :key="sp" class="space-y-1">
              <div class="flex items-center justify-between text-xs">
                <span class="font-mono font-bold text-slate-800 dark:text-stone-200">{{ sp }}</span>
                <span class="font-mono font-semibold text-slate-700 dark:text-stone-300">
                  {{ ((probeFractions[idx] ?? 0) * 100).toFixed(1) }}%
                </span>
              </div>
              <div class="h-2.5 w-full rounded-full bg-stone-200 dark:bg-stone-700 overflow-hidden">
                <div
                  class="h-full rounded-full transition-all duration-150"
                  :style="{
                    width: `${((probeFractions[idx] ?? 0) * 100).toFixed(1)}%`,
                    backgroundColor: speciesColors[idx]
                  }"
                />
              </div>
            </div>
            <p class="text-xs text-slate-600 dark:text-stone-400 pt-1">
              {{ currentAcid.noteZh }}
            </p>
          </div>

          <div class="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/50 dark:bg-amber-950/30 p-4 space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-stone-300">
            <div class="font-bold text-amber-800 dark:text-amber-300">
              純 {{ currentAcid.formula }} 水溶液（{{ diproticDemo.conc }} M）平衡速覽
            </div>
            <div>
              • 第一步主導 pH：<strong>pH ≈ {{ diproticDemo.pH.toFixed(2) }}</strong>（[H⁺] ≈ {{ formatCh16Sci(diproticDemo.hConc, 2) }} M）
            </div>
            <div>
              • 第二步陰離子濃度：[{{ currentAcid.species[2] }}] ≈ Ka2 = <strong>{{ formatCh16Sci(diproticDemo.secondConjugateConc, 1) }} M</strong>
            </div>
            <div class="text-xs text-slate-600 dark:text-stone-400">
              （Ka1 = {{ formatCh16Sci(currentAcid.kaList[0]!, 1) }}，Ka2 = {{ formatCh16Sci(currentAcid.kaList[1]!, 1) }}；{{ diproticDemo.step2Negligible ? 'Ka1/Ka2 ≥ 10³，僅用 Ka1 算 pH 非常準確！' : 'Ka1 與 Ka2 較接近，精確計算需同時考量第二步。' }}）
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
