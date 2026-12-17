<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  countSigmaPiBonds,
  DELOCALIZED_SYSTEMS,
  MULTIPLE_BOND_EXAMPLES
} from '~/utils/ch09Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedMultipleId = ref<string>('ethene')
const selectedDelocId = ref<string>('benzene')
const delocMode = ref<'localized' | 'delocalized'>('delocalized')

const currentMultiple = computed(
  () => MULTIPLE_BOND_EXAMPLES.find((m) => m.id === selectedMultipleId.value) ?? MULTIPLE_BOND_EXAMPLES[1]!
)

const bondCounts = computed(() =>
  countSigmaPiBonds(
    currentMultiple.value.singleBonds,
    currentMultiple.value.doubleBonds,
    currentMultiple.value.tripleBonds
  )
)

const currentDeloc = computed(
  () => DELOCALIZED_SYSTEMS.find((d) => d.id === selectedDelocId.value) ?? DELOCALIZED_SYSTEMS[0]!
)

function pickMultiple(id: string) {
  selectedMultipleId.value = id
  emit('complete')
}

function pickDeloc(id: string) {
  selectedDelocId.value = id
  emit('complete')
}

function setDelocMode(mode: 'localized' | 'delocalized') {
  delocMode.value = mode
  emit('complete')
}

function resetLab() {
  selectedMultipleId.value = 'ethene'
  selectedDelocId.value = 'benzene'
  delocMode.value = 'delocalized'
}
</script>

<template>
  <section
    id="sec-multiple-bonds"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="primary" variant="subtle" size="sm">多重鍵與共振 · σ 與 π 鍵</UBadge>
        <h2 class="mt-2 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          多重鍵（σ 鍵與 π 鍵）與離域 π 系統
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
        背景故事 · 讓你「看見世界」的竟然是一根斷裂的 π 鍵！
      </div>
      人眼視網膜上的感光分子「視黃醛（Retinal）」原本被雙鍵牢牢鎖在剛性的平面彎折構型中。當少至 5 顆光子進入眼睛並被吸收時，光能恰好打斷其中一根雙鍵的 <strong>π 鍵</strong>，使分子得以繞著剩下的 <strong>σ 鍵</strong>自由旋轉變形，進而觸發神經訊號傳向大腦——這就是視覺的起點！單鍵皆為端對端重疊的 <strong>σ 鍵</strong>；雙鍵由 <strong>1 σ + 1 π</strong> 組成；三鍵則是 <strong>1 σ + 2 π</strong>。
    </div>

    <!-- Part 1: Sigma vs Pi & Multiple Bonds -->
    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 min-w-0 space-y-3">
        <div class="text-xs font-semibold text-slate-600 dark:text-stone-400">
          選擇代表分子比較 σ / π 鍵數、鍵長與旋轉剛性
        </div>
        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="item in MULTIPLE_BOND_EXAMPLES"
            :key="item.id"
            size="xs"
            :color="selectedMultipleId === item.id ? 'primary' : 'neutral'"
            :variant="selectedMultipleId === item.id ? 'solid' : 'outline'"
            @click="pickMultiple(item.id)"
          >
            {{ item.nameZh }}（{{ item.formula }}）
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-sm font-bold text-slate-900 dark:text-stone-100">
              {{ currentMultiple.nameZh }} {{ currentMultiple.formula }}
            </span>
            <UBadge color="secondary" variant="subtle" size="sm">
              碳混成：{{ currentMultiple.centralHybridization }}
            </UBadge>
          </div>

          <div class="grid grid-cols-2 gap-2 text-xs">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="text-slate-500 dark:text-stone-400">σ 鍵數 / 電子數</div>
              <div class="text-base font-bold text-teal-700 dark:text-teal-300 mt-0.5">
                {{ bondCounts.sigmaBonds }} 根（{{ bondCounts.sigmaElectrons }} e⁻）
              </div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="text-slate-500 dark:text-stone-400">π 鍵數 / 電子數</div>
              <div class="text-base font-bold text-rose-600 dark:text-rose-400 mt-0.5">
                {{ bondCounts.piBonds }} 根（{{ bondCounts.piElectrons }} e⁻）
              </div>
            </div>
          </div>

          <div class="flex flex-wrap gap-2 text-xs">
            <UBadge color="neutral" variant="soft" size="xs">{{ currentMultiple.bondLengthLabel }}</UBadge>
            <UBadge :color="currentMultiple.canRotateFreely ? 'success' : 'error'" variant="soft" size="xs">
              {{ currentMultiple.canRotateFreely ? '可自由旋轉（無 π 鎖定）' : '旋轉受限（π 鍵鎖定平面）' }}
            </UBadge>
          </div>

          <p class="text-xs leading-relaxed text-slate-700 dark:text-stone-300">
            {{ currentMultiple.descriptionZh }}
          </p>
        </div>
      </div>

      <!-- SVG Sigma & Pi Overlap Diagram -->
      <div class="lg:col-span-7 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-300 mb-2">
            {{ currentMultiple.formula }} 中心鍵結軌域剖面圖（青色＝核間軸 σ 鍵，粉紅＝上下側向 π 鍵）
          </div>
          <svg viewBox="0 0 380 195" class="w-full h-auto max-w-full select-none" role="img" aria-label="σ鍵與π鍵軌域重疊剖面圖">
            <!-- Internuclear axis -->
            <line x1="40" y1="98" x2="340" y2="98" stroke="var(--chem-svg-grid-slate)" stroke-dasharray="5 4" stroke-width="1.3" />

            <!-- Pi bond cloud (above and below axis) -->
            <g v-if="bondCounts.piBonds >= 1">
              <rect x="115" y="34" width="150" height="32" rx="16" fill="#f43f5e" opacity="0.28" stroke="#e11d48" stroke-width="1.5" />
              <rect x="115" y="130" width="150" height="32" rx="16" fill="#f43f5e" opacity="0.28" stroke="#e11d48" stroke-width="1.5" />
              <text x="190" y="24" text-anchor="middle" class="fill-rose-600 dark:fill-rose-400 text-[11px] font-bold">
                π 鍵電子雲（上下兩區合為 1 根 π 鍵）
              </text>
            </g>

            <!-- Second perpendicular pi bond hint for ethyne -->
            <g v-if="bondCounts.piBonds === 2">
              <ellipse cx="190" cy="98" rx="76" ry="18" fill="none" stroke="#db2777" stroke-dasharray="4 3" stroke-width="2" />
              <text x="190" y="182" text-anchor="middle" class="fill-pink-700 dark:fill-pink-300 text-[11px] font-semibold">
                + 第 2 根互相垂直的前後 π 鍵（形成圓柱狀電子雲）
              </text>
            </g>
            <text v-else x="190" y="182" text-anchor="middle" class="fill-slate-600 dark:fill-stone-400 text-[11px]">
              {{ bondCounts.piBonds === 0 ? '僅有軸向 σ 鍵，電子密度集中於兩核連線中央' : '側向重疊程度較小 → 單根 π 鍵通常比 σ 鍵弱' }}
            </text>

            <!-- Sigma bond along internuclear axis -->
            <rect x="122" y="84" width="136" height="28" rx="14" fill="#14b8a6" opacity="0.38" stroke="#0f766e" stroke-width="1.8" />
            <text x="190" y="102" text-anchor="middle" class="fill-teal-900 dark:fill-teal-100 text-[12px] font-bold">
              σ 鍵
            </text>

            <!-- Two bonded nuclei -->
            <circle cx="122" cy="98" r="16" fill="#334155" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
            <text x="122" y="102" text-anchor="middle" class="fill-white text-[12px] font-bold">C</text>
            <circle cx="258" cy="98" r="16" :fill="selectedMultipleId === 'methanal' ? '#e11d48' : '#334155'" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
            <text x="258" y="102" text-anchor="middle" class="fill-white text-[12px] font-bold">
              {{ selectedMultipleId === 'methanal' ? 'O' : 'C' }}
            </text>
          </svg>
        </div>
      </div>
    </div>

    <!-- Part 2: Delocalized Pi Bonding Explorer -->
    <div class="mt-6 pt-5 border-t border-stone-200 dark:border-stone-800 space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
            共振與離域 π 鍵（Delocalized π Bonding）
          </h3>
          <p class="text-xs text-slate-600 dark:text-stone-400">
            當分子存在多個等價共振結構時，π 電子不會被鎖在單一雙鍵上，而是均勻「塗抹」在多個共平面原子的垂直 p 軌域中。
          </p>
        </div>
        <div class="flex flex-wrap gap-2">
          <UButton
            size="xs"
            :color="delocMode === 'localized' ? 'secondary' : 'neutral'"
            :variant="delocMode === 'localized' ? 'solid' : 'outline'"
            @click="setDelocMode('localized')"
          >
            單一共振式（定域雙鍵）
          </UButton>
          <UButton
            size="xs"
            :color="delocMode === 'delocalized' ? 'primary' : 'neutral'"
            :variant="delocMode === 'delocalized' ? 'solid' : 'outline'"
            @click="setDelocMode('delocalized')"
          >
            真實分子（離域 π 雲）
          </UButton>
        </div>
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="sys in DELOCALIZED_SYSTEMS"
          :key="sys.id"
          size="xs"
          :color="selectedDelocId === sys.id ? 'primary' : 'neutral'"
          :variant="selectedDelocId === sys.id ? 'solid' : 'outline'"
          @click="pickDeloc(sys.id)"
        >
          {{ sys.nameZh }}（{{ sys.formula }}）
        </UButton>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div class="lg:col-span-5 min-w-0">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3">
            <svg viewBox="0 0 260 190" class="w-full h-auto max-w-[260px] mx-auto select-none" role="img" aria-label="離域π電子雲示意圖">
              <!-- Benzene hexagon -->
              <g v-if="selectedDelocId === 'benzene'">
                <polygon
                  points="130,28 190,62 190,128 130,162 70,128 70,62"
                  fill="none"
                  stroke="var(--chem-svg-axis)"
                  stroke-width="3"
                />
                <circle
                  v-if="delocMode === 'delocalized'"
                  cx="130"
                  cy="95"
                  r="42"
                  fill="#f43f5e"
                  opacity="0.22"
                  stroke="#e11d48"
                  stroke-width="3"
                  stroke-dasharray="6 4"
                />
                <g v-else>
                  <line x1="130" y1="38" x2="181" y2="67" stroke="#e11d48" stroke-width="3" />
                  <line x1="181" y1="123" x2="130" y2="152" stroke="#e11d48" stroke-width="3" />
                  <line x1="79" y1="123" x2="79" y2="67" stroke="#e11d48" stroke-width="3" />
                </g>
                <text x="130" y="99" text-anchor="middle" class="fill-rose-700 dark:fill-rose-300 text-[12px] font-bold">
                  {{ delocMode === 'delocalized' ? '6 e⁻ 離域環' : '3 根定域雙鍵' }}
                </text>
              </g>

              <!-- Nitrate / Carbonate trigonal planar -->
              <g v-else-if="selectedDelocId === 'nitrate' || selectedDelocId === 'carbonate'">
                <line x1="130" y1="95" x2="130" y2="34" stroke="var(--chem-svg-axis)" stroke-width="3" />
                <line x1="130" y1="95" x2="76" y2="138" stroke="var(--chem-svg-axis)" stroke-width="3" />
                <line x1="130" y1="95" x2="184" y2="138" stroke="var(--chem-svg-axis)" stroke-width="3" />
                <g v-if="delocMode === 'delocalized'">
                  <line x1="130" y1="95" x2="130" y2="34" stroke="#e11d48" stroke-width="7" opacity="0.3" stroke-linecap="round" />
                  <line x1="130" y1="95" x2="76" y2="138" stroke="#e11d48" stroke-width="7" opacity="0.3" stroke-linecap="round" />
                  <line x1="130" y1="95" x2="184" y2="138" stroke="#e11d48" stroke-width="7" opacity="0.3" stroke-linecap="round" />
                </g>
                <line v-else x1="137" y1="95" x2="137" y2="38" stroke="#e11d48" stroke-width="3" />
                <circle cx="130" cy="95" r="15" fill="#0d9488" />
                <text x="130" y="99" text-anchor="middle" class="fill-white text-[12px] font-bold">
                  {{ selectedDelocId === 'nitrate' ? 'N' : 'C' }}
                </text>
                <circle cx="130" cy="34" r="13" fill="#e11d48" />
                <text x="130" y="38" text-anchor="middle" class="fill-white text-[11px] font-bold">O</text>
                <circle cx="76" cy="138" r="13" fill="#e11d48" />
                <text x="76" y="142" text-anchor="middle" class="fill-white text-[11px] font-bold">O</text>
                <circle cx="184" cy="138" r="13" fill="#e11d48" />
                <text x="184" y="142" text-anchor="middle" class="fill-white text-[11px] font-bold">O</text>
              </g>

              <!-- Ozone bent -->
              <g v-else>
                <line x1="130" y1="74" x2="72" y2="128" stroke="var(--chem-svg-axis)" stroke-width="3" />
                <line x1="130" y1="74" x2="188" y2="128" stroke="var(--chem-svg-axis)" stroke-width="3" />
                <g v-if="delocMode === 'delocalized'">
                  <line x1="130" y1="74" x2="72" y2="128" stroke="#e11d48" stroke-width="8" opacity="0.3" stroke-linecap="round" />
                  <line x1="130" y1="74" x2="188" y2="128" stroke="#e11d48" stroke-width="8" opacity="0.3" stroke-linecap="round" />
                </g>
                <line v-else x1="134" y1="67" x2="192" y2="121" stroke="#e11d48" stroke-width="3" />
                <circle cx="130" cy="74" r="15" fill="#e11d48" />
                <text x="130" y="78" text-anchor="middle" class="fill-white text-[12px] font-bold">O</text>
                <circle cx="72" cy="128" r="14" fill="#e11d48" />
                <text x="72" y="132" text-anchor="middle" class="fill-white text-[11px] font-bold">O</text>
                <circle cx="188" cy="128" r="14" fill="#e11d48" />
                <text x="188" y="132" text-anchor="middle" class="fill-white text-[11px] font-bold">O</text>
              </g>

              <text x="130" y="182" text-anchor="middle" class="fill-slate-600 dark:fill-stone-400 text-[11px]">
                {{ currentDeloc.formula }} · 離域 π 電子數 = {{ currentDeloc.delocalizedPiElectrons }}
              </text>
            </svg>
          </div>
        </div>

        <div class="lg:col-span-7 min-w-0 space-y-2.5">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-2 text-xs sm:text-sm">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="font-bold text-slate-900 dark:text-stone-100">
                {{ currentDeloc.nameZh }}（{{ currentDeloc.formula }}）價電子帳本
              </span>
              <UBadge color="primary" variant="soft" size="sm">
                總價電子：{{ currentDeloc.valenceElectrons }} 顆
              </UBadge>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <div class="rounded-lg bg-white dark:bg-stone-900 p-2 border border-stone-200 dark:border-stone-700">
                <div class="text-slate-500 dark:text-stone-400">σ 鍵電子</div>
                <div class="font-bold text-slate-900 dark:text-stone-100">{{ currentDeloc.sigmaElectrons }} 顆（{{ currentDeloc.sigmaBonds }} 根）</div>
              </div>
              <div class="rounded-lg bg-white dark:bg-stone-900 p-2 border border-stone-200 dark:border-stone-700">
                <div class="text-slate-500 dark:text-stone-400">平面內孤對電子</div>
                <div class="font-bold text-slate-900 dark:text-stone-100">{{ currentDeloc.nonbondingInPlaneElectrons }} 顆</div>
              </div>
              <div class="rounded-lg bg-rose-50/70 dark:bg-rose-950/35 p-2 border border-rose-200 dark:border-rose-800/70">
                <div class="text-rose-700 dark:text-rose-300">離域 π 系統</div>
                <div class="font-bold text-rose-700 dark:text-rose-300">{{ currentDeloc.delocalizedPiElectrons }} 顆電子</div>
              </div>
            </div>
            <p class="text-xs leading-relaxed text-teal-800 dark:text-teal-300 font-medium">
              實測證據：{{ currentDeloc.bondLengthNoteZh }}
            </p>
            <p class="text-xs leading-relaxed text-slate-600 dark:text-stone-300">
              {{ currentDeloc.explanationZh }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
