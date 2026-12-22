<script setup lang="ts">
import {
  evaluateFusionReadiness,
  STELLAR_BURNING_STAGES
} from '~/utils/ch21Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeTab = ref<'tokamak' | 'stars'>('tokamak')
const tempMillionK = ref<number>(40)
const selectedStageId = ref<string>('hydrogen')

const fusionState = computed(() => evaluateFusionReadiness(tempMillionK.value))
const activeStage = computed(
  () => STELLAR_BURNING_STAGES.find((s) => s.id === selectedStageId.value) ?? STELLAR_BURNING_STAGES[0]!
)

function selectStage(id: string) {
  selectedStageId.value = id
  emit('complete')
}

function resetLab() {
  activeTab.value = 'tokamak'
  tempMillionK.value = 40
  selectedStageId.value = 'hydrogen'
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <!-- Header -->
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="success" variant="subtle" size="xs">21-8 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">
            Thermonuclear Fusion &amp; Stellar Nucleosynthesis
          </span>
        </div>
        <h2 class="mt-1 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
          氘–氚熱核融合門檻與恆星元素熔爐探索器
        </h2>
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

    <!-- Self-contained Story -->
    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-amber-950/30 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold tracking-wider text-amber-800 uppercase dark:text-amber-300">
        背景故事 · 我們身體裡的碳與氧，全都是古老恆星的灰燼！
      </div>
      宇宙大霹靂最初幾乎只創造了氫與氦，但你體內的碳、氧、鐵，甚至戒指上的黃金，都是在恆星核心的<strong>核融合（Nuclear Fusion）</strong>與死亡時的<strong>超新星爆發</strong>中鍛造出來的。核融合產物幾乎不具放射性且燃料豐富，但要讓兩個帶正電的輕原子核衝破靜電斥力緊密相撞，需要高達 <strong>4,000 萬 K 以上</strong>的極端溫度，沒有任何實體容器承受得住，科學家因此打造出靠強力磁場約束電漿的「托卡馬克（Tokamak）」。
    </div>

    <!-- Mode Switch -->
    <div class="flex flex-wrap gap-2">
      <UButton
        size="xs"
        :color="activeTab === 'tokamak' ? 'primary' : 'neutral'"
        :variant="activeTab === 'tokamak' ? 'solid' : 'outline'"
        icon="i-lucide-flame"
        @click="activeTab = 'tokamak'; emit('complete')"
      >
        模式一：氘–氚（D–T）融合溫度與托卡馬克
      </UButton>
      <UButton
        size="xs"
        :color="activeTab === 'stars' ? 'primary' : 'neutral'"
        :variant="activeTab === 'stars' ? 'solid' : 'outline'"
        icon="i-lucide-sparkles"
        @click="activeTab = 'stars'; emit('complete')"
      >
        模式二：恆星洋蔥層演化與超新星元素合成
      </UButton>
    </div>

    <!-- TAB 1: D-T Fusion & Tokamak -->
    <div v-if="activeTab === 'tokamak'" class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <div class="min-w-0 space-y-4 lg:col-span-5">
        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-3">
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="font-bold text-slate-700 dark:text-stone-200">電漿溫度（百萬 K）</span>
              <span class="font-mono font-extrabold text-amber-700 dark:text-amber-300">
                {{ tempMillionK }} × 10⁶ K
              </span>
            </div>
            <input
              v-model.number="tempMillionK"
              type="range"
              min="5"
              max="150"
              step="5"
              class="chem-slider-amber"
              @input="emit('complete')"
            >
            <div class="flex flex-wrap gap-1.5 pt-1">
              <UButton size="xs" variant="soft" color="neutral" @click="tempMillionK = 15; emit('complete')">
                太陽核心 (15 MK)
              </UButton>
              <UButton size="xs" variant="soft" color="neutral" @click="tempMillionK = 40; emit('complete')">
                D–T 門檻 (40 MK)
              </UButton>
              <UButton size="xs" variant="soft" color="neutral" @click="tempMillionK = 110; emit('complete')">
                托卡馬克 (110 MK)
              </UButton>
            </div>
          </div>

          <div class="space-y-1">
            <div class="flex justify-between text-xs">
              <span class="text-slate-600 dark:text-stone-400">相對融合反應速率指標</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ fusionState.relativeReactionRate }}%</span>
            </div>
            <UProgress :model-value="fusionState.relativeReactionRate" :color="fusionState.canOvercomeCoulomb ? 'success' : 'warning'" size="sm" />
          </div>
        </div>

        <UAlert
          :color="fusionState.canOvercomeCoulomb ? 'success' : 'warning'"
          variant="soft"
          icon="i-lucide-sun"
          :title="fusionState.stageZh"
          :description="fusionState.noteZh"
        />
      </div>

      <!-- Right: Fusion Reaction SVG -->
      <div class="min-w-0 lg:col-span-7">
        <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-2">
          <div class="text-xs font-bold text-slate-700 dark:text-stone-200">
            氘–氚熱核融合反應：²₁H + ³₁H → ⁴₂He + ¹₀n（ΔE ≈ −1.70 × 10¹² J/mol）
          </div>
          <svg viewBox="0 0 420 190" class="h-auto w-full max-w-full select-none" role="img" aria-label="Deuterium and tritium nuclear fusion diagram">
            <!-- Magnetic Confinement Ring (Tokamak hint) -->
            <ellipse cx="210" cy="94" rx="186" ry="74" fill="var(--chem-svg-area-amber)" :opacity="fusionState.canOvercomeCoulomb ? 0.35 : 0.15" stroke="#d97706" stroke-width="1.6" stroke-dasharray="6 4" />
            <text x="210" y="34" text-anchor="middle" class="fill-amber-800 dark:fill-amber-300 text-[10px] font-bold">
              托卡馬克強力磁場約束區（避免超高溫電漿接觸器壁）
            </text>

            <!-- Deuterium (1p + 1n) -->
            <g transform="translate(86, 94)">
              <circle cx="-6" cy="0" r="10" fill="#e11d48" />
              <circle cx="8" cy="0" r="10" fill="#64748b" />
              <text x="0" y="28" text-anchor="middle" class="fill-slate-800 dark:fill-stone-100 text-[11px] font-bold">氘 ²₁H (+1)</text>
            </g>

            <!-- Tritium (1p + 2n) -->
            <g transform="translate(154, 94)">
              <circle cx="0" cy="-7" r="10" fill="#e11d48" />
              <circle cx="-8" cy="7" r="10" fill="#64748b" />
              <circle cx="8" cy="7" r="10" fill="#64748b" />
              <text x="0" y="30" text-anchor="middle" class="fill-slate-800 dark:fill-stone-100 text-[11px] font-bold">氚 ³₁H (+1)</text>
            </g>

            <!-- Arrow or Repulsion -->
            <g v-if="fusionState.canOvercomeCoulomb">
              <line x1="184" y1="94" x2="236" y2="94" stroke="#059669" stroke-width="3" />
              <text x="210" y="84" text-anchor="middle" class="fill-emerald-700 dark:fill-emerald-300 text-[11px] font-extrabold">融合釋能!</text>

              <!-- He-4 Product -->
              <g transform="translate(290, 94)">
                <circle cx="-7" cy="-7" r="10" fill="#e11d48" />
                <circle cx="7" cy="7" r="10" fill="#e11d48" />
                <circle cx="7" cy="-7" r="10" fill="#64748b" />
                <circle cx="-7" cy="7" r="10" fill="#64748b" />
                <text x="0" y="30" text-anchor="middle" class="fill-emerald-800 dark:fill-emerald-300 text-[11px] font-bold">穩定 ⁴₂He</text>
              </g>

              <!-- Fast Neutron -->
              <g transform="translate(362, 94)">
                <circle cx="0" cy="0" r="10" fill="#0d9488" />
                <text x="0" y="28" text-anchor="middle" class="fill-teal-800 dark:fill-teal-300 text-[11px] font-bold">高能中子 ¹₀n</text>
              </g>
            </g>
            <g v-else>
              <text x="295" y="90" text-anchor="middle" class="fill-rose-700 dark:fill-rose-300 text-[12px] font-extrabold">溫度不足（靜電斥力彈開）</text>
              <text x="295" y="108" text-anchor="middle" class="fill-slate-600 dark:fill-stone-400 text-[10px]">請將電漿溫度調升至 40 MK 以上</text>
            </g>

            <text x="210" y="180" text-anchor="middle" class="fill-slate-500 dark:fill-stone-400 text-[10px]">
              紅球：質子（帶正電） · 灰球：中子（電中性）
            </text>
          </svg>
        </div>
      </div>
    </div>

    <!-- TAB 2: Stellar Nucleosynthesis -->
    <div v-else class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <div class="min-w-0 space-y-2 lg:col-span-5">
        <button
          v-for="stage in STELLAR_BURNING_STAGES"
          :key="stage.id"
          type="button"
          class="w-full rounded-xl border p-3 text-left transition"
          :class="
            selectedStageId === stage.id
              ? 'border-amber-500 bg-amber-50/70 dark:border-amber-400 dark:bg-amber-950/35'
              : 'border-stone-200 bg-white hover:border-amber-300 dark:border-stone-800 dark:bg-stone-900'
          "
          @click="selectStage(stage.id)"
        >
          <div class="text-xs font-bold text-slate-900 dark:text-stone-100">{{ stage.nameZh }}</div>
          <div class="mt-0.5 text-[11px] text-slate-500 dark:text-stone-400">
            {{ stage.fuelZh }} → {{ stage.productZh }}
          </div>
        </button>
      </div>

      <div class="min-w-0 space-y-3 lg:col-span-7">
        <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-4 dark:border-stone-800 dark:bg-stone-800/40 flex flex-col sm:flex-row items-center gap-4">
          <!-- Stellar Onion-layer SVG -->
          <svg viewBox="0 0 180 180" class="h-auto w-full max-w-[170px] shrink-0 select-none" role="img" aria-label="Red giant onion-like fusion layers">
            <circle cx="90" cy="90" r="82" fill="#fde68a" :opacity="selectedStageId === 'hydrogen' ? 1 : 0.45" stroke="#d97706" stroke-width="1.5" />
            <circle cx="90" cy="90" r="60" fill="#fdba74" :opacity="selectedStageId === 'helium' ? 1 : 0.5" stroke="#ea580c" stroke-width="1.5" />
            <circle cx="90" cy="90" r="38" fill="#fca5a5" :opacity="selectedStageId === 'advanced' ? 1 : 0.55" stroke="#dc2626" stroke-width="1.5" />
            <circle cx="90" cy="90" r="18" fill="#475569" :opacity="selectedStageId === 'supernova' ? 1 : 0.75" stroke="#0f172a" stroke-width="1.5" />
            <text x="90" y="94" text-anchor="middle" fill="#ffffff" class="text-[10px] font-bold">⁵⁶Fe</text>
            <text x="90" y="22" text-anchor="middle" fill="#78350f" class="text-[10px] font-bold">H → He</text>
            <text x="90" y="44" text-anchor="middle" fill="#7c2d12" class="text-[10px] font-bold">He → C, O</text>
          </svg>

          <div class="min-w-0 space-y-2 text-xs">
            <UBadge color="warning" variant="subtle" size="xs">{{ activeStage.tempRangeZh }}</UBadge>
            <h3 class="text-sm font-extrabold text-slate-900 dark:text-stone-100">
              {{ activeStage.nameZh }}
            </h3>
            <div class="rounded-lg bg-white px-3 py-2 font-mono text-xs font-bold text-teal-800 dark:bg-stone-900 dark:text-teal-300 border border-stone-200 dark:border-stone-700">
              {{ activeStage.equation }}
            </div>
            <p class="leading-relaxed text-slate-600 dark:text-stone-300">
              {{ activeStage.noteZh }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
