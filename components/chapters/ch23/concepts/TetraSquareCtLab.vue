<script setup lang="ts">
import {
  CHARGE_TRANSFER_EXAMPLES,
  solveSquarePlanarCFT,
  solveTetrahedralCFT
} from '~/utils/ch23Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const dCount = ref(8)
const selectedCtId = ref(CHARGE_TRANSFER_EXAMPLES[0]!.id)

const tetResult = computed(() => solveTetrahedralCFT(dCount.value))
const spResult = computed(() => solveSquarePlanarCFT(dCount.value))
const activeCt = computed(() => CHARGE_TRANSFER_EXAMPLES.find((c) => c.id === selectedCtId.value)!)

function resetLab() {
  dCount.value = 8
  selectedCtId.value = CHARGE_TRANSFER_EXAMPLES[0]!.id
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="success" variant="subtle" size="xs">23-10</UBadge>
          <h2 class="text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
            四面體、平面四方形晶場與電荷轉移顯色
          </h2>
        </div>
        <p class="mt-1 text-xs text-slate-500 sm:text-sm dark:text-stone-400">
          Tetrahedral, Square-Planar Fields &amp; Charge-Transfer Color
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
        背景故事 · 沒有 d 電子卻鮮豔紫紅的過錳酸鉀
      </div>
      KMnO₄ 中的錳是 +7 價（3d⁰），根本沒有任何 d 電子可以發生 d–d 躍遷，卻呈現濃烈紫紅色！這其實是配體氧上的電子被光子踢進錳空 d 軌域的<strong>電荷轉移躍遷（LMCT）</strong>。此外，四配位錯合物依據幾何不同，磁性與能階排列也大不相同。
    </div>

    <!-- Geometry Comparison -->
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="text-sm font-bold text-slate-900 dark:text-stone-100">四配位晶場比較（d{{ dCount }}）</div>
        <div class="flex flex-wrap items-center gap-2 text-xs">
          <span>d 電子數</span>
          <input v-model.number="dCount" type="range" min="1" max="10" step="1" class="chem-slider w-32" @input="emit('complete')">
          <UButton size="xs" variant="outline" color="neutral" @click="dCount = 8; emit('complete')">Ni²⁺ (d⁸)</UButton>
          <UButton size="xs" variant="outline" color="neutral" @click="dCount = 5; emit('complete')">Mn²⁺ (d⁵)</UButton>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <!-- Tetrahedral -->
        <div class="min-w-0 rounded-xl border border-stone-200 bg-stone-50/40 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-sm font-bold text-slate-900 dark:text-stone-100">四面體（Tetrahedral）</span>
            <UBadge :color="tetResult.isParamagnetic ? 'secondary' : 'neutral'" variant="soft" size="xs">
              未成對 {{ tetResult.unpaired }} · {{ tetResult.isParamagnetic ? '順磁' : '反磁' }}
            </UBadge>
          </div>
          <svg viewBox="0 0 320 150" class="h-auto w-full max-w-full select-none" role="img" aria-label="四面體晶場能階圖">
            <text x="16" y="42" font-size="11" font-weight="bold" fill="var(--chem-svg-amber-text)">t₂（較高）</text>
            <g v-for="i in [0, 1, 2]" :key="'tet-t2-' + i">
              <line :x1="108 + i * 62" :x2="152 + i * 62" y1="40" y2="40" stroke="#d97706" stroke-width="2.5" />
              <text :x="130 + i * 62" y="32" text-anchor="middle" font-size="18" font-weight="bold" fill="#d97706">
                {{ tetResult.orbitalSlots[2 + i]!.electrons.map(s => s === 'up' ? '↑' : '↓').join('') }}
              </text>
            </g>
            <line x1="298" y1="44" x2="298" y2="96" stroke="var(--chem-svg-teal-text)" stroke-width="1.5" />
            <text x="308" y="74" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--chem-svg-teal-text)">Δt</text>
            <text x="16" y="104" font-size="11" font-weight="bold" fill="var(--chem-svg-teal-text)">e（較低）</text>
            <g v-for="i in [0, 1]" :key="'tet-e-' + i">
              <line :x1="130 + i * 76" :x2="176 + i * 76" y1="102" y2="102" stroke="#0d9488" stroke-width="2.5" />
              <text :x="153 + i * 76" y="94" text-anchor="middle" font-size="18" font-weight="bold" fill="#0d9488">
                {{ tetResult.orbitalSlots[i]!.electrons.map(s => s === 'up' ? '↑' : '↓').join('') }}
              </text>
            </g>
            <text x="160" y="138" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">Δt ≈ 4/9 Δo → 幾乎總是高自旋（例：[NiCl₄]²⁻）</text>
          </svg>
        </div>

        <!-- Square Planar -->
        <div class="min-w-0 rounded-xl border border-stone-200 bg-stone-50/40 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-sm font-bold text-slate-900 dark:text-stone-100">平面四方形（Square Planar）</span>
            <UBadge :color="spResult.isParamagnetic ? 'secondary' : 'success'" variant="soft" size="xs">
              未成對 {{ spResult.unpaired }} · {{ spResult.isParamagnetic ? '順磁' : '反磁' }}
            </UBadge>
          </div>
          <svg viewBox="0 0 320 155" class="h-auto w-full max-w-full select-none" role="img" aria-label="平面四方形晶場能階圖">
            <!-- dx2-y2 (highest) -->
            <text x="16" y="28" font-size="11" font-weight="bold" fill="var(--chem-svg-rose-text)">dx²−y²</text>
            <line x1="130" x2="195" y1="26" y2="26" stroke="#e11d48" stroke-width="2.5" />
            <text x="162" y="19" text-anchor="middle" font-size="16" font-weight="bold" fill="#e11d48">
              {{ spResult.orbitalSlots[4]!.electrons.map(s => s === 'up' ? '↑' : '↓').join('') }}
            </text>
            <!-- dxy -->
            <text x="16" y="64" font-size="11" fill="var(--chem-svg-amber-text)">dxy</text>
            <line x1="130" x2="195" y1="62" y2="62" stroke="#d97706" stroke-width="2.5" />
            <text x="162" y="55" text-anchor="middle" font-size="16" font-weight="bold" fill="#d97706">
              {{ spResult.orbitalSlots[3]!.electrons.map(s => s === 'up' ? '↑' : '↓').join('') }}
            </text>
            <!-- dz2 -->
            <text x="16" y="96" font-size="11" fill="var(--chem-svg-sky-text)">dz²</text>
            <line x1="130" x2="195" y1="94" y2="94" stroke="#0284c7" stroke-width="2.5" />
            <text x="162" y="87" text-anchor="middle" font-size="16" font-weight="bold" fill="#0284c7">
              {{ spResult.orbitalSlots[2]!.electrons.map(s => s === 'up' ? '↑' : '↓').join('') }}
            </text>
            <!-- dxz, dyz -->
            <text x="16" y="128" font-size="11" fill="var(--chem-svg-teal-text)">dxz, dyz</text>
            <line x1="108" x2="156" y1="126" y2="126" stroke="#0d9488" stroke-width="2.5" />
            <text x="132" y="119" text-anchor="middle" font-size="16" font-weight="bold" fill="#0d9488">
              {{ spResult.orbitalSlots[0]!.electrons.map(s => s === 'up' ? '↑' : '↓').join('') }}
            </text>
            <line x1="172" x2="220" y1="126" y2="126" stroke="#0d9488" stroke-width="2.5" />
            <text x="196" y="119" text-anchor="middle" font-size="16" font-weight="bold" fill="#0d9488">
              {{ spResult.orbitalSlots[1]!.electrons.map(s => s === 'up' ? '↑' : '↓').join('') }}
            </text>
            <text x="160" y="149" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">移除 z 軸配體 → dz² 下降，d⁸ 留空 dx²−y²（例：[Ni(CN)₄]²⁻）</text>
          </svg>
        </div>
      </div>
    </div>

    <!-- Charge-Transfer Explorer -->
    <div class="rounded-xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">電荷轉移顯色探索器（LMCT vs UV）</h3>
        <div class="flex flex-wrap gap-1.5">
          <UButton
            v-for="item in CHARGE_TRANSFER_EXAMPLES"
            :key="item.id"
            size="xs"
            :color="selectedCtId === item.id ? 'primary' : 'neutral'"
            :variant="selectedCtId === item.id ? 'solid' : 'outline'"
            @click="selectedCtId = item.id; emit('complete')"
          >
            {{ item.formula }}
          </UButton>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-3 sm:grid-cols-12 items-center">
        <div class="flex items-center gap-3 sm:col-span-4">
          <div class="h-12 w-12 shrink-0 rounded-full border-2 border-stone-300 shadow-inner dark:border-stone-600" :style="{ backgroundColor: activeCt.colorHex }" />
          <div class="text-xs">
            <div class="font-mono text-base font-extrabold text-slate-900 dark:text-stone-100">{{ activeCt.formula }}</div>
            <div class="font-bold text-slate-700 dark:text-stone-300">{{ activeCt.colorZh }}</div>
            <div class="text-slate-500 dark:text-stone-400">{{ activeCt.metalOx }} · {{ activeCt.dConfig }}</div>
          </div>
        </div>
        <div class="text-xs leading-relaxed text-slate-700 sm:col-span-8 dark:text-stone-300 space-y-1">
          <div><UBadge :color="activeCt.transitionType === 'LMCT' ? 'secondary' : 'neutral'" variant="soft" size="xs">{{ activeCt.transitionType }}</UBadge> <span class="ml-1.5 font-semibold">吸收位置：{{ activeCt.lambdaNm }}</span></div>
          <p>{{ activeCt.explanationZh }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
