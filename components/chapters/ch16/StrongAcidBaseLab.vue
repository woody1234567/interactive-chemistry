<script setup lang="ts">
import { STRONG_SPECIES_PRESETS, calcStrongSolutionPh, formatCh16Sci } from '~/utils/ch16Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedId = ref('caoh2')
// log10(molarity) slider from -8 to 0 (10^-8 M to 1.0 M)
const logConc = ref(-2.96)
const hasInteracted = ref(false)

function markInteracted() {
  if (!hasInteracted.value) {
    hasInteracted.value = true
    emit('complete')
  }
}

const currentPreset = computed(() => STRONG_SPECIES_PRESETS.find(s => s.id === selectedId.value) ?? STRONG_SPECIES_PRESETS[0]!)
const molarity = computed(() => Math.pow(10, logConc.value))
const result = computed(() => calcStrongSolutionPh(currentPreset.value.kind, molarity.value, currentPreset.value.equivalents))

const particleCount = computed(() => {
  // Visual count of dissociated pairs (3 to 8)
  return Math.max(3, Math.min(8, Math.round((logConc.value + 8) * 0.75 + 2)))
})

function applyQuickScenario(id: string, concM: number) {
  selectedId.value = id
  logConc.value = Math.log10(concM)
  markInteracted()
}

function resetDefaults() {
  selectedId.value = 'caoh2'
  logConc.value = Math.log10(0.0011)
}
</script>

<template>
  <section
    id="sec-strong-acid-base"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="flex flex-wrap items-center gap-2 mb-1">
          <UBadge color="error" variant="subtle" size="sm">強電解質 · 完全解離</UBadge>
          <UBadge color="neutral" variant="soft" size="sm">Strong Acids &amp; Bases</UBadge>
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          強酸與強鹼：完全解離與極稀溶液修正
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-rose-400 bg-rose-50/50 dark:bg-rose-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300 mb-1">
        背景故事 · 為什麼只有少數七種強酸，卻撐起全球最大宗的化學工業？
      </div>
      常見的強酸其實只有七種：六種一元酸（<strong>HCl、HBr、HI、HNO₃、HClO₃、HClO₄</strong>）與一種二元酸（<strong>H₂SO₄</strong>）；常見強鹼則是第 1 族鹼金屬氫氧化物（如 NaOH、KOH）、較重的第 2 族氫氧化物（Ca(OH)₂、Sr(OH)₂、Ba(OH)₂）以及離子金屬氧化物（如 Na₂O、CaO）。它們在水中都是<strong>強電解質</strong>，幾乎 100% 解離成離子，因此一般濃度下可直接由計量比算出 pH——但小心！如果把強酸或強鹼稀釋到比 10⁻⁶ M 還稀，水自身的自解離就會上場「救火」，阻止強鹼變成酸性或強酸變成鹼性！
    </div>

    <div class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <!-- Controls -->
      <div class="lg:col-span-6 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-300">選擇強酸或強鹼</div>
          <div class="flex flex-wrap gap-1.5">
            <UButton
              v-for="sp in STRONG_SPECIES_PRESETS"
              :key="sp.id"
              size="xs"
              :color="selectedId === sp.id ? (sp.kind === 'acid' ? 'error' : 'primary') : 'neutral'"
              :variant="selectedId === sp.id ? 'solid' : 'outline'"
              @click="selectedId = sp.id; markInteracted()"
            >
              {{ sp.formula }}（{{ sp.nameZh }}）
            </UButton>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5 font-mono text-xs sm:text-sm text-slate-900 dark:text-stone-100">
            {{ currentPreset.equation }}
          </div>
          <p class="text-xs text-slate-600 dark:text-stone-400">
            {{ currentPreset.noteZh }}
          </p>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <label class="text-xs sm:text-sm font-semibold text-slate-700 dark:text-stone-300">
              溶質初始莫耳濃度（對數滑桿）
            </label>
            <span class="font-mono text-sm font-bold text-teal-700 dark:text-teal-300">
              {{ formatCh16Sci(molarity, 2) }} M
            </span>
          </div>
          <input
            v-model.number="logConc"
            type="range"
            min="-8"
            max="0"
            step="0.05"
            class="chem-slider"
            @input="markInteracted"
          />
          <div class="flex flex-wrap gap-1.5">
            <UButton size="xs" variant="soft" color="error" @click="applyQuickScenario('hclo4', 0.04)">
              0.040 M HClO₄
            </UButton>
            <UButton size="xs" variant="soft" color="primary" @click="applyQuickScenario('naoh', 0.028)">
              0.028 M NaOH
            </UButton>
            <UButton size="xs" variant="soft" color="primary" @click="applyQuickScenario('caoh2', 0.0011)">
              0.0011 M Ca(OH)₂
            </UButton>
            <UButton size="xs" variant="soft" color="secondary" @click="applyQuickScenario('naoh', 1.2e-8)">
              極稀陷阱：1.2×10⁻⁸ M NaOH
            </UButton>
          </div>
        </div>

        <!-- Results -->
        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">
              解離後 {{ currentPreset.kind === 'acid' ? '[H⁺]' : '[OH⁻]' }}（計量比 ×{{ currentPreset.equivalents }}）
            </div>
            <div class="font-mono text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100 mt-1">
              {{ formatCh16Sci(currentPreset.kind === 'acid' ? result.hConc : result.ohConc, 2) }} M
            </div>
          </div>
          <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/35 p-3">
            <div class="text-xs text-teal-800 dark:text-teal-300 font-semibold">溶液真實 pH（25 °C）</div>
            <div class="font-mono text-lg font-bold text-teal-700 dark:text-teal-300 mt-0.5">
              pH = {{ result.exactPh.toFixed(2) }}
            </div>
          </div>
        </div>

        <UAlert
          v-if="result.waterCorrectionNeeded"
          color="warning"
          variant="soft"
          icon="i-lucide-alert-triangle"
          title="極稀溶液警告：不可忽略水的自解離！"
          :description="`若直接套用簡化公式會算出荒謬的 pH = ${result.naivePh.toFixed(2)}（把${currentPreset.kind === 'acid' ? '酸算成鹼' : '鹼算成酸'}！）。計入純水提供的 1.0 × 10⁻⁷ M 離子後，真實 pH 應為 ${result.exactPh.toFixed(2)}。`"
        />
      </div>

      <!-- SVG Complete Dissociation Beaker -->
      <div class="lg:col-span-6 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="text-xs font-semibold text-slate-600 dark:text-stone-400 mb-2">
            微觀燒杯視圖：100% 完全解離（幾乎無未解離分子）
          </div>
          <svg viewBox="0 0 360 245" class="w-full h-auto max-w-full select-none" role="img" aria-label="強酸或強鹼完全解離燒杯微觀示意圖">
            <!-- Beaker outline -->
            <path d="M 65 30 L 65 205 Q 65 218 78 218 L 282 218 Q 295 218 295 205 L 295 30" fill="none" stroke="var(--chem-svg-axis)" stroke-width="3" />
            <!-- Liquid fill -->
            <path
              d="M 67 65 L 293 65 L 293 205 Q 293 216 282 216 L 78 216 Q 67 216 67 205 Z"
              :fill="currentPreset.kind === 'acid' ? 'var(--chem-svg-area-rose)' : 'var(--chem-svg-area-teal)'"
              opacity="0.55"
            />
            <!-- Water surface line -->
            <line x1="67" y1="65" x2="293" y2="65" stroke="var(--chem-svg-sky-text)" stroke-width="1.5" stroke-dasharray="5 3" />

            <!-- Dissociated ions -->
            <g v-for="idx in particleCount" :key="idx">
              <!-- Cation or H3O+ -->
              <circle
                :cx="95 + ((idx * 53) % 175)"
                :cy="90 + ((idx * 37) % 105)"
                r="13"
                :fill="currentPreset.kind === 'acid' ? '#f43f5e' : '#f59e0b'"
              />
              <text
                :x="95 + ((idx * 53) % 175)"
                :y="94 + ((idx * 37) % 105)"
                font-size="10"
                font-weight="700"
                fill="#ffffff"
                text-anchor="middle"
              >
                {{ currentPreset.kind === 'acid' ? 'H₃O⁺' : (currentPreset.equivalents === 2 ? 'M²⁺' : 'M⁺') }}
              </text>

              <!-- Anion or OH- (show 2 per cation if equivalents === 2) -->
              <circle
                :cx="118 + ((idx * 67) % 155)"
                :cy="115 + ((idx * 43) % 85)"
                r="13"
                :fill="currentPreset.kind === 'acid' ? '#64748b' : '#0d9488'"
              />
              <text
                :x="118 + ((idx * 67) % 155)"
                :y="119 + ((idx * 43) % 85)"
                font-size="10"
                font-weight="700"
                fill="#ffffff"
                text-anchor="middle"
              >
                {{ currentPreset.kind === 'acid' ? 'A⁻' : 'OH⁻' }}
              </text>

              <template v-if="currentPreset.equivalents === 2">
                <circle
                  :cx="86 + ((idx * 79) % 185)"
                  :cy="84 + ((idx * 59) % 110)"
                  r="12"
                  fill="#0d9488"
                />
                <text
                  :x="86 + ((idx * 79) % 185)"
                  :y="88 + ((idx * 59) % 110)"
                  font-size="10"
                  font-weight="700"
                  fill="#ffffff"
                  text-anchor="middle"
                >
                  OH⁻
                </text>
              </template>
            </g>

            <text x="180" y="238" font-size="11" font-weight="600" fill="var(--chem-svg-text)" text-anchor="middle">
              {{ currentPreset.formula }} 100% 解離 · pH = {{ result.exactPh.toFixed(2) }} · pOH = {{ result.pOH.toFixed(2) }}
            </text>
          </svg>
        </div>
      </div>
    </div>
  </section>
</template>
