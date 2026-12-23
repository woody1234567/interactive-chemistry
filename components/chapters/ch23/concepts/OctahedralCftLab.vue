<script setup lang="ts">
import {
  SPECTROCHEMICAL_SERIES,
  solveOctahedralCFT
} from '~/utils/ch23Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const dCount = ref(6)
const ligandId = ref('f')
const isHeavyRow = ref(false)

const activeLigand = computed(() =>
  SPECTROCHEMICAL_SERIES.find((l) => l.id === ligandId.value)!
)

const result = computed(() =>
  solveOctahedralCFT(dCount.value, activeLigand.value.relativeStrength, isHeavyRow.value)
)

const gapPx = computed(() => {
  const base = isHeavyRow.value ? 1.65 : activeLigand.value.relativeStrength
  return Math.round(36 + base * 48)
})

const eY = computed(() => 92 - Math.round((gapPx.value - 60) * 0.4))
const t2Y = computed(() => eY.value + gapPx.value)

function applyPreset(d: number, lid: string, heavy = false) {
  dCount.value = d
  ligandId.value = lid
  isHeavyRow.value = heavy
  emit('complete')
}

function resetLab() {
  applyPreset(6, 'f', false)
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="success" variant="subtle" size="xs">23-9</UBadge>
          <h2 class="text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
            八面體晶場分裂、光譜化學序列與高低自旋
          </h2>
        </div>
        <p class="mt-1 text-xs text-slate-500 sm:text-sm dark:text-stone-400">
          Octahedral Crystal-Field Theory &amp; Spectrochemical Series
        </p>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        class="self-start sm:self-auto"
        @click="resetLab"
      >
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-emerald-950/30 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
        背景故事 · 紅寶石與祖母綠都藏著同一種離子 Cr³⁺
      </div>
      同樣摻入約 1% 的 Cr³⁺，在緊密 Al₂O₃ 晶格中配體排斥強（吸收綠光）而呈鮮紅（紅寶石）；在較寬敞的綠柱石晶格中排斥較弱（吸收紅光）而呈翠綠（祖母綠）。而且同樣是 Co³⁺（d⁶），[CoF₆]³⁻ 順磁有 4 個未成對電子，[Co(CN)₆]³⁻ 卻反磁有 0 個——晶場理論完美解釋了這一切！
    </div>

    <!-- Quick Presets -->
    <div class="flex flex-wrap gap-2">
      <UButton size="xs" variant="outline" color="neutral" @click="applyPreset(6, 'f', false)">[CoF₆]³⁻（d⁶ 弱場）</UButton>
      <UButton size="xs" variant="outline" color="neutral" @click="applyPreset(6, 'cn', false)">[Co(CN)₆]³⁻（d⁶ 強場）</UButton>
      <UButton size="xs" variant="outline" color="neutral" @click="applyPreset(5, 'f', false)">[FeF₆]³⁻（d⁵ 弱場）</UButton>
      <UButton size="xs" variant="outline" color="neutral" @click="applyPreset(5, 'cn', false)">[Fe(CN)₆]³⁻（d⁵ 強場）</UButton>
      <UButton size="xs" variant="outline" color="neutral" @click="applyPreset(6, 'cl', true)">[RhCl₆]³⁻（4d⁶ 第 5 週期）</UButton>
    </div>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <!-- Controls -->
      <div class="min-w-0 space-y-4 rounded-xl border border-stone-200 bg-stone-50/50 p-4 lg:col-span-5 dark:border-stone-800 dark:bg-stone-800/40">
        <div class="space-y-1.5 text-xs">
          <div class="flex justify-between">
            <span class="font-bold text-slate-800 dark:text-stone-200">金屬 d 電子數</span>
            <span class="font-mono font-bold text-teal-700 dark:text-teal-300">d{{ dCount }}</span>
          </div>
          <input v-model.number="dCount" type="range" min="1" max="9" step="1" class="chem-slider" @input="emit('complete')">
        </div>

        <div class="space-y-2">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
            光譜化學序列（弱場 → 強場，Δ 遞增）
          </div>
          <div class="flex flex-wrap gap-1.5">
            <UButton
              v-for="l in SPECTROCHEMICAL_SERIES"
              :key="l.id"
              size="xs"
              :color="ligandId === l.id ? (l.fieldLabelZh === '強場' ? 'success' : (l.fieldLabelZh === '弱場' ? 'secondary' : 'primary')) : 'neutral'"
              :variant="ligandId === l.id ? 'solid' : 'outline'"
              @click="ligandId = l.id; emit('complete')"
            >
              {{ l.symbol }}
            </UButton>
          </div>
          <div class="text-xs text-slate-600 dark:text-stone-400">
            目前選擇：<strong>{{ activeLigand.nameZh }}（{{ activeLigand.symbol }}）</strong> · {{ activeLigand.fieldLabelZh }}配體
          </div>
        </div>

        <div class="flex items-center justify-between gap-2 rounded-lg bg-white p-3 text-xs dark:bg-stone-900">
          <div>
            <div class="font-bold text-slate-800 dark:text-stone-200">第 5／6 週期金屬（4d／5d）</div>
            <div class="text-slate-500 dark:text-stone-400">軌域較大，Δ 遠大於 P，一律採低自旋</div>
          </div>
          <UButton
            size="xs"
            :color="isHeavyRow ? 'success' : 'neutral'"
            :variant="isHeavyRow ? 'solid' : 'outline'"
            @click="isHeavyRow = !isHeavyRow; emit('complete')"
          >
            {{ isHeavyRow ? '已開啟' : '3d 金屬' }}
          </UButton>
        </div>

        <div class="grid grid-cols-2 gap-2 text-xs">
          <div class="rounded-lg bg-white p-2.5 dark:bg-stone-900">
            <div class="text-slate-500 dark:text-stone-400">未成對電子數</div>
            <div class="mt-0.5 text-lg font-extrabold text-teal-700 dark:text-teal-300">{{ result.unpaired }}</div>
          </div>
          <div class="rounded-lg bg-white p-2.5 dark:bg-stone-900">
            <div class="text-slate-500 dark:text-stone-400">磁性預測</div>
            <div class="mt-0.5 text-sm font-bold" :class="result.isParamagnetic ? 'text-amber-600 dark:text-amber-400' : 'text-slate-700 dark:text-stone-300'">
              {{ result.isParamagnetic ? '順磁性' : '反磁性' }}
            </div>
          </div>
        </div>
      </div>

      <!-- Energy Level Diagram SVG -->
      <div class="min-w-0 rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 lg:col-span-7 dark:border-stone-800 dark:bg-stone-800/40 space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span class="font-bold text-slate-900 dark:text-stone-100">{{ result.summaryZh }}</span>
          <UBadge :color="result.isLowSpin ? 'success' : 'secondary'" variant="soft" size="xs">
            {{ isHeavyRow || activeLigand.relativeStrength >= 1.0 ? 'Δ > P（低自旋優先）' : 'Δ < P（高自旋優先）' }}
          </UBadge>
        </div>

        <svg viewBox="0 0 420 225" class="h-auto w-full max-w-full select-none" role="img" aria-label="八面體晶場 t2 與 e 軌域能階圖">
          <!-- Energy axis -->
          <line x1="34" y1="200" x2="34" y2="20" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
          <polygon points="34,14 29,24 39,24" fill="var(--chem-svg-axis)" />
          <text x="18" y="114" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)" transform="rotate(-90 18 114)">能量 Energy</text>

          <!-- e set (upper: 2 orbitals) -->
          <text x="58" :y="eY + 4" font-size="11" font-weight="bold" fill="var(--chem-svg-amber-text)">e 組（dz², dx²−y²）</text>
          <g v-for="i in [0, 1]" :key="'e-' + i">
            <line :x1="196 + i * 76" :x2="250 + i * 76" :y1="eY" :y2="eY" stroke="#d97706" stroke-width="2.5" />
            <text :x="223 + i * 76" :y="eY - 8" text-anchor="middle" font-size="19" font-weight="bold" fill="#d97706">
              {{ result.orbitalSlots[3 + i]!.electrons.map(s => s === 'up' ? '↑' : '↓').join('') }}
            </text>
          </g>

          <!-- Splitting gap Δ arrow -->
          <line x1="378" :y1="eY + 4" x2="378" :y2="t2Y - 4" stroke="var(--chem-svg-teal-text)" stroke-width="1.8" />
          <polygon :points="`378,${eY} 374,${eY + 8} 382,${eY + 8}`" fill="var(--chem-svg-teal-text)" />
          <polygon :points="`378,${t2Y} 374,${t2Y - 8} 382,${t2Y - 8}`" fill="var(--chem-svg-teal-text)" />
          <text x="394" :y="(eY + t2Y) / 2 + 4" text-anchor="middle" font-size="13" font-weight="bold" fill="var(--chem-svg-teal-text)">Δ</text>

          <!-- t2 set (lower: 3 orbitals) -->
          <text x="58" :y="t2Y + 4" font-size="11" font-weight="bold" fill="var(--chem-svg-teal-text)">t₂ 組（dxy, dxz, dyz）</text>
          <g v-for="i in [0, 1, 2]" :key="'t2-' + i">
            <line :x1="184 + i * 62" :x2="230 + i * 62" :y1="t2Y" :y2="t2Y" stroke="#0d9488" stroke-width="2.5" />
            <text :x="207 + i * 62" :y="t2Y - 8" text-anchor="middle" font-size="19" font-weight="bold" fill="#0d9488">
              {{ result.orbitalSlots[i]!.electrons.map(s => s === 'up' ? '↑' : '↓').join('') }}
            </text>
          </g>

          <!-- Dashed barycenter guide -->
          <line x1="172" :y1="eY + gapPx * 0.4" x2="368" :y2="eY + gapPx * 0.4" stroke="var(--chem-svg-grid-slate)" stroke-dasharray="4 3" />
          <text x="270" y="218" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">
            （部分進階教材亦將八面體對稱軌域標記為 t₂g 與 eg）
          </text>
        </svg>
      </div>
    </div>
  </section>
</template>
