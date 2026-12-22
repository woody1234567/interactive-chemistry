<script setup lang="ts">
import {
  WEAK_BASES,
  calcConjugatePairConstants,
  formatCh16Sci,
  solveWeakBaseEquilibrium
} from '~/utils/ch16Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedBaseId = ref('nh3')
const initialConc = ref(0.15)
const pKaSlider = ref(4.74) // Acetic acid default
const hasInteracted = ref(false)

function markInteracted() {
  if (!hasInteracted.value) {
    hasInteracted.value = true
    emit('complete')
  }
}

const currentBase = computed(() => WEAK_BASES.find(b => b.id === selectedBaseId.value) ?? WEAK_BASES[2]!)
const eqResult = computed(() => solveWeakBaseEquilibrium(currentBase.value.kb, initialConc.value))
const conjugatePair = computed(() => calcConjugatePairConstants(pKaSlider.value))

const conjugatePresets = [
  { label: 'HF / F⁻', pKa: 3.17 },
  { label: 'CH₃COOH / CH₃COO⁻', pKa: 4.74 },
  { label: 'H₂CO₃ / HCO₃⁻', pKa: 6.37 },
  { label: 'NH₄⁺ / NH₃', pKa: 9.26 },
  { label: 'HCO₃⁻ / CO₃²⁻', pKa: 10.25 }
]

// Seesaw tilt angle based on pKa (0..14 -> -14deg to +14deg)
const seesawAngle = computed(() => ((pKaSlider.value - 7) / 7) * 14)

function resetDefaults() {
  selectedBaseId.value = 'nh3'
  initialConc.value = 0.15
  pKaSlider.value = 4.74
}
</script>

<template>
  <section
    id="sec-weak-base"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="flex flex-wrap items-center gap-2 mb-1">
          <UBadge color="primary" variant="subtle" size="sm">弱鹼平衡 · 共軛法則</UBadge>
          <UBadge color="neutral" variant="soft" size="sm">Ka × Kb = Kw</UBadge>
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          弱鹼解離常數 Kb、胺類藥物與 Ka × Kb = Kw
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
        背景故事 · 為什麼吃魚要擠檸檬汁去腥？感冒藥為何常標示「鹽酸鹽」？
      </div>
      魚腥味主要來自揮發性的弱鹼「胺類（Amines）」，例如甲胺（CH₃NH₂）；擠上富含檸檬酸的檸檬汁，就能把胺類質子化成不具揮發性、無氣味的銨鹽！同樣的原理也用在製藥業：許多活性藥物（如抗組織胺、止咳藥）本身是難溶於水的有機胺類弱鹼，藥廠常將它們與鹽酸反應製成<strong>胺鹽酸鹽（Amine Hydrochlorides）</strong>，大幅提升穩定性與水溶性。所有弱鹼與其共軛酸都遵守一條優美的定量鐵律：<strong>Ka × Kb = Kw = 1.0 × 10⁻¹⁴</strong>（或 <strong>pKa + pKb = 14.00</strong>）。
    </div>

    <div class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <!-- Left: Weak Base ICE Calculator -->
      <div class="lg:col-span-6 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-300">
            選擇弱鹼（涵蓋「中性胺類」與「弱酸共軛陰離子」兩大類）
          </div>
          <div class="flex flex-wrap gap-1.5">
            <UButton
              v-for="b in WEAK_BASES"
              :key="b.id"
              size="xs"
              :color="selectedBaseId === b.id ? 'primary' : 'neutral'"
              :variant="selectedBaseId === b.id ? 'solid' : 'outline'"
              @click="selectedBaseId = b.id; markInteracted()"
            >
              {{ b.formula }}
            </UButton>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="font-semibold text-slate-800 dark:text-stone-200">
              {{ currentBase.nameZh }}（{{ currentBase.category === 'amine' ? '中性胺類' : '弱酸陰離子' }}）
            </span>
            <UBadge color="primary" variant="subtle" size="sm">
              Kb = {{ formatCh16Sci(currentBase.kb, 1) }}
            </UBadge>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2 font-mono text-xs text-slate-800 dark:text-stone-200">
            {{ currentBase.formula }}(aq) + H₂O(l) ⇌ {{ currentBase.conjugateAcid }}(aq) + OH⁻(aq)
          </div>
          <p class="text-xs text-slate-600 dark:text-stone-400">{{ currentBase.noteZh }}</p>

          <div class="pt-1 space-y-1.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <label class="text-xs sm:text-sm font-semibold text-slate-700 dark:text-stone-300">初始濃度 [B]₀</label>
              <span class="font-mono text-sm font-bold text-teal-700 dark:text-teal-300">{{ initialConc.toFixed(2) }} M</span>
            </div>
            <input
              v-model.number="initialConc"
              type="range"
              min="0.01"
              max="0.50"
              step="0.01"
              class="chem-slider"
              @input="markInteracted"
            />
          </div>
        </div>

        <!-- Weak Base KPI Results -->
        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">平衡 [OH⁻] 與 pOH</div>
            <div class="font-mono text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100 mt-1">
              {{ formatCh16Sci(eqResult.xExact, 2) }} M
            </div>
            <div class="text-xs text-slate-500 dark:text-stone-400 mt-0.5">
              pOH = {{ eqResult.pOHExact.toFixed(2) }}（解離 {{ eqResult.pctExact.toFixed(2) }}%）
            </div>
          </div>
          <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/35 p-3">
            <div class="text-xs text-teal-800 dark:text-teal-300 font-semibold">溶液 pH（14.00 − pOH）</div>
            <div class="font-mono text-lg font-bold text-teal-700 dark:text-teal-300 mt-1">
              pH = {{ eqResult.pHExact.toFixed(2) }}
            </div>
            <div class="text-xs text-slate-500 dark:text-stone-400 mt-0.5">
              {{ eqResult.approxValid ? '5% 近似法適用' : '超過 5%，已套用二次精確解' }}
            </div>
          </div>
        </div>
      </div>

      <!-- Right: Ka * Kb = Kw Conjugate Seesaw -->
      <div class="lg:col-span-6 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4 space-y-3">
          <div class="text-xs font-semibold text-slate-600 dark:text-stone-400">
            共軛酸鹼對「pKa + pKb = 14.00」定量蹺蹺板（只適用於共軛對！）
          </div>

          <svg viewBox="0 0 380 185" class="w-full h-auto max-w-full select-none" role="img" aria-label="pKa 與 pKb 互補蹺蹺板示意圖">
            <!-- Pivot triangle -->
            <polygon points="190,122 172,158 208,158" fill="var(--chem-svg-axis)" opacity="0.85" />
            <text x="190" y="176" font-size="11" font-weight="700" fill="var(--chem-svg-text)" text-anchor="middle">
              pKa + pKb = 14.00 (Ka × Kb = 1.0 × 10⁻¹⁴)
            </text>

            <!-- Rotating beam -->
            <g :transform="`rotate(${seesawAngle.toFixed(1)} 190 122)`">
              <rect x="42" y="116" width="296" height="10" rx="5" fill="#0d9488" />
              <!-- Left weight: Acid Ka -->
              <rect x="48" y="64" width="114" height="48" rx="8" fill="var(--chem-svg-area-rose)" stroke="#e11d48" stroke-width="1.8" />
              <text x="105" y="83" font-size="11" font-weight="700" fill="var(--chem-svg-rose-text)" text-anchor="middle">
                共軛酸 pKa = {{ conjugatePair.pKa.toFixed(2) }}
              </text>
              <text x="105" y="101" font-size="11" font-weight="600" fill="var(--chem-svg-text)" text-anchor="middle">
                Ka = {{ formatCh16Sci(conjugatePair.ka, 1) }}
              </text>

              <!-- Right weight: Base Kb -->
              <rect x="218" y="64" width="114" height="48" rx="8" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="1.8" />
              <text x="275" y="83" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)" text-anchor="middle">
                共軛鹼 pKb = {{ conjugatePair.pKb.toFixed(2) }}
              </text>
              <text x="275" y="101" font-size="11" font-weight="600" fill="var(--chem-svg-text)" text-anchor="middle">
                Kb = {{ formatCh16Sci(conjugatePair.kb, 1) }}
              </text>
            </g>
          </svg>

          <div class="space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span class="font-semibold text-slate-700 dark:text-stone-300">拖曳共軛酸 pKa（越小代表酸越強）</span>
              <span class="font-mono font-bold text-rose-600 dark:text-rose-400">pKa = {{ pKaSlider.toFixed(2) }}</span>
            </div>
            <input
              v-model.number="pKaSlider"
              type="range"
              min="1"
              max="13"
              step="0.05"
              class="chem-slider-emerald"
              @input="markInteracted"
            />
            <div class="flex flex-wrap gap-1.5">
              <UButton
                v-for="p in conjugatePresets"
                :key="p.label"
                size="xs"
                variant="soft"
                color="neutral"
                @click="pKaSlider = p.pKa; markInteracted()"
              >
                {{ p.label }}
              </UButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
