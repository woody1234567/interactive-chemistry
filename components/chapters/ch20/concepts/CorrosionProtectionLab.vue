<script setup lang="ts">
import {
  CORROSION_PROTECTION_CASES,
  evaluateIronCorrosion
} from '~/utils/ch20Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedCaseId = ref(CORROSION_PROTECTION_CASES[0]!.id)
const envPh = ref(5.5)
const salinity = ref<'low' | 'medium' | 'high'>('medium')
const interacted = ref(false)

const activeCase = computed(
  () => CORROSION_PROTECTION_CASES.find((c) => c.id === selectedCaseId.value) ?? CORROSION_PROTECTION_CASES[0]!
)

const evaluation = computed(() =>
  evaluateIronCorrosion(envPh.value, salinity.value, selectedCaseId.value)
)

function selectCase(id: string) {
  selectedCaseId.value = id
  markInteracted()
}

function markInteracted() {
  if (!interacted.value) {
    interacted.value = true
    emit('complete')
  }
}

function resetDefaults() {
  selectedCaseId.value = CORROSION_PROTECTION_CASES[0]!.id
  envPh.value = 5.5
  salinity.value = 'medium'
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <!-- Header -->
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="success" variant="subtle" size="xs">20-8 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">Corrosion &amp; Cathodic Protection</span>
        </div>
        <h2 class="mt-1 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
          鐵生鏽水滴微電池與陰極保護模擬器
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        class="self-start sm:self-auto"
        @click="resetDefaults"
      >
        重設預設值
      </UButton>
    </div>

    <!-- Background Story -->
    <div class="rounded-xl border-l-4 border-emerald-500 bg-emerald-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-emerald-950/30 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
        背景故事 · 為什麼船體要綁上鋅塊，而鍍錫罐頭刮傷反而更快爛掉？
      </div>
      全球每年高達兩成的新煉鋼鐵都用來替換鏽蝕報廢的結構！鐵生鏽其實是一個自發的<strong>「水滴微電池」</strong>：水滴中央缺氧處是陽極（Fe 氧化溶解），邊緣富氧處是陰極（O₂ 還原）。想保護鐵免於腐蝕，最聰明的方法是<strong>陰極保護（Cathodic Protection）</strong>——接上一塊 E°red 比鐵（−0.44 V）更負的<strong>犧牲陽極</strong>（如 Zn 或 Mg），讓它替鐵承擔氧化！
    </div>

    <!-- Case Selector -->
    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="item in CORROSION_PROTECTION_CASES"
        :key="item.id"
        size="xs"
        :color="selectedCaseId === item.id ? (item.protectsIron ? 'success' : 'error') : 'neutral'"
        :variant="selectedCaseId === item.id ? 'solid' : 'outline'"
        @click="selectCase(item.id)"
      >
        {{ item.nameZh }}
      </UButton>
    </div>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <!-- Left: Interactive Water Drop / Cathodic Protection SVG -->
      <div class="min-w-0 space-y-4 lg:col-span-7">
        <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 dark:border-stone-800 dark:bg-stone-800/40">
          <svg viewBox="0 0 420 220" class="h-auto w-full max-w-full select-none" role="img" aria-label="鐵水滴腐蝕與陰極保護剖面圖">
            <!-- Water Drop -->
            <path
              d="M 78 130 Q 210 32 342 130 Z"
              fill="#38bdf8"
              fill-opacity="0.28"
              stroke="#0284c7"
              stroke-width="2"
            />
            <text x="210" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-sky-text)">
              水滴電解質（pH {{ envPh.toFixed(1) }} · {{ salinity === 'high' ? '高鹽分' : salinity === 'medium' ? '中鹽分' : '純水' }}）
            </text>

            <!-- Iron Substrate -->
            <rect x="28" y="130" width="364" height="62" rx="6" fill="#64748b" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <text x="210" y="182" text-anchor="middle" font-size="12" font-weight="800" fill="#f8fafc">
              鐵基材 Fe(s)（E°red = −0.44 V）
            </text>

            <!-- Optional Coating / Sacrificial Metal -->
            <g v-if="activeCase.id !== 'bare-fe'">
              <rect
                x="28"
                y="116"
                width="136"
                height="14"
                rx="3"
                :fill="activeCase.protectsIron ? '#10b981' : '#f59e0b'"
              />
              <rect
                x="256"
                y="116"
                width="136"
                height="14"
                rx="3"
                :fill="activeCase.protectsIron ? '#10b981' : '#f59e0b'"
              />
              <text x="96" y="126" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">
                {{ activeCase.metalSymbol }} 覆層 / 電極
              </text>
              <text x="324" y="126" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">
                {{ activeCase.metalSymbol }} 覆層 / 電極
              </text>
            </g>

            <!-- Corrosion Pit & Rust or Protection Flow -->
            <g v-if="!evaluation.ironProtected">
              <!-- Pit in iron -->
              <ellipse cx="210" cy="136" rx="22" ry="8" fill="#b45309" />
              <text x="210" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-rose-text)">
                Fe → Fe²⁺ + 2 e⁻（陽極鏽蝕！）
              </text>
              <!-- Rust deposits at edge -->
              <circle cx="322" cy="122" r="8" fill="#c2410c" fill-opacity="0.85" />
              <text x="322" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="var(--chem-svg-amber-text)">
                鐵鏽 Fe₂O₃·xH₂O
              </text>
              <!-- Electron path inside Fe -->
              <path d="M 210 148 Q 266 164 316 144" fill="none" stroke="#fbbf24" stroke-width="2.5" stroke-dasharray="4 3" />
              <text x="266" y="166" text-anchor="middle" font-size="10" font-weight="700" fill="#fef08a">e⁻ → 陰極 O₂ 還原</text>
            </g>

            <g v-else>
              <text x="210" y="108" text-anchor="middle" font-size="11" font-weight="800" fill="var(--chem-svg-emerald-text)">
                ✓ 鐵受到保護（不氧化、無鐵鏽生成）
              </text>
              <path
                v-if="activeCase.protectsIron"
                d="M 100 124 Q 155 154 210 146"
                fill="none"
                stroke="#34d399"
                stroke-width="2.5"
                stroke-dasharray="4 3"
              />
              <text
                v-if="activeCase.protectsIron"
                x="155"
                y="162"
                text-anchor="middle"
                font-size="10"
                font-weight="700"
                fill="#a7f3d0"
              >
                e⁻ 由 {{ activeCase.metalSymbol }} 供應給 Fe
              </text>
            </g>
          </svg>
        </div>

        <!-- Half-reactions -->
        <div class="rounded-xl border border-stone-200 bg-stone-50/60 p-3.5 text-xs space-y-1.5 dark:border-stone-800 dark:bg-stone-800/40">
          <div class="font-mono"><strong class="text-amber-700 dark:text-amber-300">陽極反應：</strong>{{ activeCase.anodeEq }}</div>
          <div class="font-mono"><strong class="text-teal-700 dark:text-teal-300">陰極反應：</strong>{{ activeCase.cathodeEq }}</div>
          <p class="pt-1 text-slate-600 dark:text-stone-300">{{ activeCase.mechanismZh }}</p>
        </div>
      </div>

      <!-- Right: Environmental Controls & Risk Gauge -->
      <div class="min-w-0 space-y-4 lg:col-span-5">
        <div class="rounded-xl border border-stone-200 bg-stone-50/60 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-3.5">
          <div>
            <div class="mb-1 flex items-center justify-between text-xs font-semibold">
              <span class="text-slate-700 dark:text-stone-300">環境水溶液 pH 值</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">pH {{ envPh.toFixed(1) }}</span>
            </div>
            <input
              v-model.number="envPh"
              type="range"
              min="2"
              max="11"
              step="0.5"
              class="chem-slider"
              @input="markInteracted"
            >
            <div class="mt-0.5 flex justify-between text-[11px] text-slate-500 dark:text-stone-400">
              <span>酸雨 (pH 2–4)</span>
              <span>中性 (7)</span>
              <span>鹼性抑制 (&gt;9)</span>
            </div>
          </div>

          <div class="space-y-1.5">
            <div class="text-xs font-semibold text-slate-700 dark:text-stone-300">鹽分／電解質濃度（如海水、道路除冰鹽）</div>
            <div class="flex flex-wrap gap-2">
              <UButton
                v-for="opt in [
                  { id: 'low', label: '低（純水）' },
                  { id: 'medium', label: '中（雨水）' },
                  { id: 'high', label: '高（海水／鹽水）' }
                ]"
                :key="opt.id"
                size="xs"
                :color="salinity === opt.id ? 'primary' : 'neutral'"
                :variant="salinity === opt.id ? 'solid' : 'outline'"
                @click="salinity = opt.id as 'low' | 'medium' | 'high'; markInteracted()"
              >
                {{ opt.label }}
              </UButton>
            </div>
          </div>
        </div>

        <!-- Corrosion Risk Meter -->
        <div class="rounded-xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900 space-y-2.5">
          <div class="flex items-center justify-between text-xs font-bold">
            <span class="text-slate-700 dark:text-stone-200">鐵腐蝕風險指數</span>
            <span
              class="font-mono text-base font-extrabold"
              :class="evaluation.ironProtected ? 'text-emerald-600 dark:text-emerald-400' : evaluation.corrosionIndex >= 70 ? 'text-rose-600 dark:text-rose-400' : 'text-amber-600 dark:text-amber-400'"
            >
              {{ evaluation.corrosionIndex }} / 100
            </span>
          </div>
          <div class="h-3 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-700">
            <div
              class="h-full rounded-full transition-all"
              :class="evaluation.ironProtected ? 'bg-emerald-500' : evaluation.corrosionIndex >= 70 ? 'bg-rose-500' : 'bg-amber-500'"
              :style="{ width: `${Math.max(4, evaluation.corrosionIndex)}%` }"
            />
          </div>
          <div class="text-[11px] font-mono text-slate-500 dark:text-stone-400">
            此 pH 下 O₂ 有效還原電位：{{ evaluation.o2EffectivePotentialV >= 0 ? '+' : '' }}{{ evaluation.o2EffectivePotentialV.toFixed(2) }} V
          </div>
        </div>

        <UAlert
          :color="evaluation.ironProtected ? 'success' : evaluation.corrosionIndex >= 70 ? 'error' : 'warning'"
          variant="soft"
          :icon="evaluation.ironProtected ? 'i-lucide-shield-check' : 'i-lucide-alert-triangle'"
          :title="evaluation.ironProtected ? '鐵材處於安全保護狀態' : '鐵材正在發生電化學腐蝕'"
          :description="evaluation.statusZh"
        />
      </div>
    </div>
  </section>
</template>
