<script setup lang="ts">
import {
  BOND_SERIES_FAMILIES,
  REACTION_ENTHALPY_PRESETS,
  calcReactionEnthalpyFromBonds,
  type BondSeriesFamily,
  type ReactionEnthalpyPreset
} from '~/utils/ch08Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeFamilyId = ref<string>('nn')
const activeRxnId = ref<string>('phosgene')

const family = computed<BondSeriesFamily>(
  () => BOND_SERIES_FAMILIES.find((f) => f.id === activeFamilyId.value) ?? BOND_SERIES_FAMILIES[1]!
)

const rxn = computed<ReactionEnthalpyPreset>(
  () => REACTION_ENTHALPY_PRESETS.find((r) => r.id === activeRxnId.value) ?? REACTION_ENTHALPY_PRESETS[0]!
)

const rxnResult = computed(() =>
  calcReactionEnthalpyFromBonds(rxn.value.broken, rxn.value.formed)
)

// Map length (100..160 pm) -> x (62..386), enthalpy (0..1150 kJ/mol) -> y (182..24)
const chartPoints = computed(() =>
  family.value.points.map((pt) => {
    const x = 62 + ((pt.lengthPm - 100) / 60) * 324
    const y = 182 - (pt.enthalpyKJ / 1150) * 158
    return { ...pt, x, y }
  })
)

const polylineStr = computed(() =>
  chartPoints.value.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')
)

function selectFamily(id: string) {
  activeFamilyId.value = id
  emit('complete')
}

function selectRxn(id: string) {
  activeRxnId.value = id
  emit('complete')
}

function resetDefaults() {
  activeFamilyId.value = 'nn'
  activeRxnId.value = 'phosgene'
}
</script>

<template>
  <section
    id="sec-bond-strength-length"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="secondary" variant="subtle" size="sm" class="mb-1.5">
          定量分析 · 鍵能、鍵長與反應熱
        </UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          共價鍵的鍵能、鍵長關聯與反應焓估算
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

    <div class="mt-3 rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 把化學鍵想像成連接兩顆原子的彈簧
      </div>
      若在兩顆原子之間並聯第二根、甚至第三根「電子彈簧」，會發生什麼事？兩顆原子會被拉得更近（<strong>鍵長縮短</strong>），而且要扯斷它們所需的能量大幅飆升（<strong>鍵能增加</strong>）。更棒的是，只要查出反應中「打斷舊鍵的總吸熱」減去「形成新鍵的總放熱」，就能在走進實驗室前先估算反應的吸放熱量 ΔH！
    </div>

    <!-- Part 1: Bond Strength vs Bond Length SVG Chart -->
    <div class="mt-5">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h3 class="text-sm sm:text-base font-bold text-slate-800 dark:text-stone-200">
          1. 鍵級愈高，鍵愈短、鍵能愈強（點選鍵家族切換）
        </h3>
        <div class="flex flex-wrap gap-1.5">
          <UButton
            v-for="f in BOND_SERIES_FAMILIES"
            :key="f.id"
            size="xs"
            :color="activeFamilyId === f.id ? 'primary' : 'neutral'"
            :variant="activeFamilyId === f.id ? 'solid' : 'soft'"
            @click="selectFamily(f.id)"
          >
            {{ f.points[0]!.label }} 家族
          </UButton>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 420 220" class="w-full h-auto max-w-full select-none" aria-label="鍵能與鍵長反比關係圖">
            <!-- Axes -->
            <line x1="62" y1="22" x2="62" y2="182" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line x1="62" y1="182" x2="396" y2="182" stroke="var(--chem-svg-axis)" stroke-width="1.5" />

            <!-- Y grid -->
            <g v-for="yVal in [250, 500, 750, 1000]" :key="yVal">
              <line
                x1="62"
                :y1="182 - (yVal / 1150) * 158"
                x2="396"
                :y2="182 - (yVal / 1150) * 158"
                stroke="var(--chem-svg-grid-slate)"
                stroke-dasharray="3 3"
              />
              <text x="55" :y="186 - (yVal / 1150) * 158" text-anchor="end" font-size="10" fill="var(--chem-svg-muted)">
                {{ yVal }}
              </text>
            </g>

            <!-- X ticks (100..160 pm) -->
            <g v-for="xVal in [100, 110, 120, 130, 140, 150, 160]" :key="xVal">
              <text
                :x="62 + ((xVal - 100) / 60) * 324"
                y="198"
                text-anchor="middle"
                font-size="10"
                fill="var(--chem-svg-muted)"
              >
                {{ xVal }}
              </text>
            </g>

            <!-- Trend line -->
            <polyline
              :points="polylineStr"
              fill="none"
              stroke="#0d9488"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
            />

            <!-- Data points -->
            <g v-for="pt in chartPoints" :key="pt.label">
              <circle
                :cx="pt.x"
                :cy="pt.y"
                r="6"
                fill="#d97706"
                stroke="var(--chem-svg-point-stroke)"
                stroke-width="2"
              />
              <text
                :x="pt.x"
                :y="pt.y - 11"
                text-anchor="middle"
                font-size="11"
                font-weight="800"
                fill="var(--chem-svg-text)"
              >
                {{ pt.label }}
              </text>
            </g>

            <text x="230" y="215" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
              平均鍵長（pm）
            </text>
            <text x="15" y="104" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)" transform="rotate(-90 15 104)">
              平均鍵能 (kJ/mol)
            </text>
          </svg>
        </div>

        <div class="lg:col-span-5 min-w-0 space-y-2.5">
          <div class="text-xs font-bold text-slate-700 dark:text-stone-300">
            {{ family.nameZh }} 數據明細
          </div>
          <div
            v-for="pt in family.points"
            :key="'card-' + pt.label"
            class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-3 flex items-center justify-between gap-2"
          >
            <div>
              <div class="font-mono text-sm font-bold text-slate-900 dark:text-stone-100">{{ pt.label }}</div>
              <div class="text-[11px] text-slate-500 dark:text-stone-400">鍵級 {{ pt.bondOrder }}</div>
            </div>
            <div class="text-right">
              <div class="text-sm font-bold text-teal-700 dark:text-teal-300">{{ pt.enthalpyKJ }} kJ/mol</div>
              <div class="text-xs text-slate-600 dark:text-stone-400">{{ pt.lengthPm }} pm</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Part 2: Reaction ΔH Estimation from Average Bond Enthalpies -->
    <div class="mt-6 pt-5 border-t border-stone-200 dark:border-stone-800">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
        <h3 class="text-sm sm:text-base font-bold text-slate-800 dark:text-stone-200">
          2. 用平均鍵能估算氣相反應焓（ΔH ≈ ΣD(斷裂鍵) − ΣD(生成鍵)）
        </h3>
      </div>

      <div class="flex flex-wrap gap-2 mb-4">
        <UButton
          v-for="r in REACTION_ENTHALPY_PRESETS"
          :key="r.id"
          size="xs"
          :color="activeRxnId === r.id ? 'primary' : 'neutral'"
          :variant="activeRxnId === r.id ? 'solid' : 'soft'"
          @click="selectRxn(r.id)"
        >
          {{ r.titleZh }}
        </UButton>
      </div>

      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="font-mono text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
            {{ rxn.equation }}
          </div>
          <UBadge
            :color="rxnResult.isExothermic ? 'success' : 'error'"
            variant="soft"
            size="md"
          >
            ΔH ≈ {{ rxnResult.deltaHKJ > 0 ? `+${rxnResult.deltaHKJ}` : rxnResult.deltaHKJ }} kJ（{{ rxnResult.isExothermic ? '放熱反應' : '吸熱反應' }}）
          </UBadge>
        </div>

        <p class="text-xs sm:text-sm text-slate-700 dark:text-stone-300 leading-relaxed">
          {{ rxn.contextZh }}
        </p>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <!-- Broken Bonds -->
          <div class="rounded-xl border border-rose-200 dark:border-rose-800/70 bg-rose-50/40 dark:bg-rose-950/25 p-3.5">
            <div class="flex items-center justify-between text-xs font-bold text-rose-800 dark:text-rose-300 mb-2">
              <span>斷裂的反應物鍵（吸熱，+）</span>
              <span>合計 +{{ rxnResult.brokenTotalKJ }} kJ</span>
            </div>
            <ul class="space-y-1.5 text-xs text-slate-700 dark:text-stone-300">
              <li
                v-for="b in rxn.broken"
                :key="'brk-' + b.bond"
                class="flex justify-between font-mono bg-white/80 dark:bg-stone-900/70 rounded-md px-2.5 py-1.5"
              >
                <span>{{ b.count }} × D({{ b.bond }})</span>
                <span class="font-bold text-rose-700 dark:text-rose-300">+{{ (b.count * b.enthalpyKJ).toFixed(1).replace(/\.0$/, '') }} kJ</span>
              </li>
            </ul>
          </div>

          <!-- Formed Bonds -->
          <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/40 dark:bg-teal-950/25 p-3.5">
            <div class="flex items-center justify-between text-xs font-bold text-teal-800 dark:text-teal-300 mb-2">
              <span>生成的產物鍵（放熱，−）</span>
              <span>合計 −{{ rxnResult.formedTotalKJ }} kJ</span>
            </div>
            <ul class="space-y-1.5 text-xs text-slate-700 dark:text-stone-300">
              <li
                v-for="f in rxn.formed"
                :key="'frm-' + f.bond"
                class="flex justify-between font-mono bg-white/80 dark:bg-stone-900/70 rounded-md px-2.5 py-1.5"
              >
                <span>{{ f.count }} × D({{ f.bond }})</span>
                <span class="font-bold text-teal-700 dark:text-teal-300">−{{ (f.count * f.enthalpyKJ).toFixed(1).replace(/\.0$/, '') }} kJ</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
