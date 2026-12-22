<script setup lang="ts">
import {
  ANNUAL_BACKGROUND_SOURCES,
  computeEffectiveDose,
  WATER_IONIZATION_KJ_MOL,
  type DoseRadiationType
} from '~/utils/ch21Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const radiationType = ref<DoseRadiationType>('alpha')
const absorbedGy = ref<number>(0.01)

const doseResult = computed(() => computeEffectiveDose(absorbedGy.value, radiationType.value))
const totalBgMSv = ANNUAL_BACKGROUND_SOURCES.reduce((sum, s) => sum + s.mSvPerYear, 0)

const radiationOptions: { id: DoseRadiationType; label: string; rbe: number }[] = [
  { id: 'gamma', label: 'γ 射線（RBE = 1）', rbe: 1 },
  { id: 'beta', label: 'β 射線（RBE = 1）', rbe: 1 },
  { id: 'alpha', label: 'α 射線（RBE = 10）', rbe: 10 }
]

function selectRadiation(type: DoseRadiationType) {
  radiationType.value = type
  emit('complete')
}

function resetLab() {
  radiationType.value = 'alpha'
  absorbedGy.value = 0.01
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <!-- Header -->
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="success" variant="subtle" size="xs">21-9 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">
            Ionizing Radiation, Dose Units (Gy/Sv) &amp; Biological Effects
          </span>
        </div>
        <h2 class="mt-1 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
          輻射劑量換算（Gy/rad → Sv/rem）與背景輻射風險評估儀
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
    <div class="rounded-xl border-l-4 border-emerald-500 bg-emerald-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-emerald-950/35 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold tracking-wider text-emerald-800 uppercase dark:text-emerald-300">
        背景故事 · 我們每天都在接收背景輻射，究竟多高才會傷身？
      </div>
      人體細胞含有逾 70% 的水分，當能量高於水分子游離門檻（<strong>{{ WATER_IONIZATION_KJ_MOL }} kJ/mol</strong>）的<strong>游離輻射</strong>（α、β、γ、X 光）穿透組織時，會奪走水分子的電子並產生具未成對電子的高活性<strong>羥基自由基（·OH）</strong>（H₂O⁺ + H₂O → H₃O⁺ + ·OH），進而破壞 DNA。學會換算吸收劑量（Gy / rad）與乘上相對生物效應（RBE）後的有效劑量（Sv / rem），就能客觀判讀醫療檢查、背景輻射與癌症放療的風險與效益。
    </div>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <!-- Left: Dose Converter -->
      <div class="min-w-0 space-y-4 lg:col-span-6">
        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-3">
          <div class="text-xs font-bold text-slate-700 dark:text-stone-200">一、選擇輻射類型（決定 RBE 權重）</div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="opt in radiationOptions"
              :key="opt.id"
              size="xs"
              :color="radiationType === opt.id ? 'primary' : 'neutral'"
              :variant="radiationType === opt.id ? 'solid' : 'outline'"
              @click="selectRadiation(opt.id)"
            >
              {{ opt.label }}
            </UButton>
          </div>

          <div class="space-y-1.5 pt-2 border-t border-stone-200 dark:border-stone-700">
            <div class="flex items-center justify-between text-xs">
              <span class="text-slate-600 dark:text-stone-400">吸收劑量（Absorbed Dose）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">
                {{ absorbedGy.toFixed(3) }} Gy = {{ doseResult.absorbedRad.toFixed(1) }} rad
              </span>
            </div>
            <input
              v-model.number="absorbedGy"
              type="range"
              min="0.001"
              max="0.600"
              step="0.005"
              class="chem-slider-emerald"
              @input="emit('complete')"
            >
          </div>

          <div class="grid grid-cols-2 gap-2 pt-2 border-t border-stone-200 dark:border-stone-700">
            <div class="rounded-lg bg-white p-3 dark:bg-stone-900 border border-stone-200 dark:border-stone-700">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">有效劑量（SI：西弗 Sv）</div>
              <div class="font-mono text-lg font-extrabold text-teal-700 dark:text-teal-300">
                {{ doseResult.effectiveSv.toFixed(3) }} Sv
              </div>
              <div class="text-[11px] font-mono text-slate-500 dark:text-stone-400">
                = {{ doseResult.effectiveMSv.toFixed(1) }} mSv
              </div>
            </div>
            <div class="rounded-lg bg-white p-3 dark:bg-stone-900 border border-stone-200 dark:border-stone-700">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">有效劑量（醫用：雷姆 rem）</div>
              <div class="font-mono text-lg font-extrabold text-amber-700 dark:text-amber-300">
                {{ doseResult.effectiveRem.toFixed(1) }} rem
              </div>
              <div class="text-[11px] font-mono text-slate-500 dark:text-stone-400">
                RBE = {{ doseResult.rbe }}（1 Sv = 100 rem）
              </div>
            </div>
          </div>
        </div>

        <UAlert
          :color="doseResult.severity === 'safe' ? 'success' : doseResult.severity === 'mild' ? 'warning' : 'error'"
          variant="soft"
          icon="i-lucide-heart-pulse"
          title="短期全身暴露臨床效應評估"
          :description="doseResult.clinicalEffectZh"
        />
      </div>

      <!-- Right: Annual Background Radiation Chart + BNCT -->
      <div class="min-w-0 space-y-4 lg:col-span-6">
        <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-bold text-slate-800 dark:text-stone-100">
              年平均背景輻射來源拆解（合計約 {{ totalBgMSv.toFixed(1) }} mSv/年）
            </span>
            <UBadge color="primary" variant="subtle" size="xs">自然 82% · 人工 18%</UBadge>
          </div>

          <div class="space-y-2">
            <div v-for="src in ANNUAL_BACKGROUND_SOURCES" :key="src.id" class="space-y-1">
              <div class="flex items-center justify-between text-xs">
                <span class="text-slate-700 dark:text-stone-300">{{ src.labelZh }}</span>
                <span class="font-mono font-bold text-slate-900 dark:text-stone-100">{{ src.mSvPerYear }} mSv</span>
              </div>
              <div class="h-2 w-full rounded-full bg-stone-200 dark:bg-stone-700 overflow-hidden">
                <div
                  class="h-full rounded-full"
                  :class="src.category === 'natural' ? 'bg-teal-500 dark:bg-teal-400' : 'bg-rose-500 dark:bg-rose-400'"
                  :style="{ width: `${Math.min(100, (src.mSvPerYear / 2.2) * 100)}%` }"
                />
              </div>
            </div>
          </div>
        </div>

        <div class="rounded-xl border border-teal-200 bg-teal-50/50 p-3.5 text-xs leading-relaxed text-slate-700 dark:border-teal-900/60 dark:bg-teal-950/30 dark:text-stone-300">
          <strong class="text-teal-800 dark:text-teal-300">以毒攻毒：癌症放射治療與硼中子捕獲治療（BNCT）</strong><br>
          癌細胞因分裂極快，對游離輻射比正常細胞更敏感，臨床常用 ⁶⁰Co、¹³¹I 或白金包覆的 ¹⁹²Ir 射源摧毀腫瘤；前沿的 BNCT 更先讓非放射性 ¹⁰₅B 聚集在腫瘤內，再照射中子引發
          <span class="font-mono font-bold">¹⁰₅B + ¹₀n → ⁷₃Li + ⁴₂He</span>，以極短射程的 α 粒子精準殲滅癌細胞而不傷及遠處健康組織。
        </div>
      </div>
    </div>
  </section>
</template>
