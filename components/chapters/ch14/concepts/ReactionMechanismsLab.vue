<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  MECHANISM_PRESETS,
  tollPlazaThroughput,
  twoStepEnergyProfile
} from '~/utils/ch14Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeTab = ref<string>('profile')
const tabItems = [
  { label: '瓶頸模擬與雙波峰圖', value: 'profile', icon: 'i-lucide-activity' },
  { label: '機構推導速率定律', value: 'derive', icon: 'i-lucide-git-branch' }
]

// ── Tab 1: Two-step profile & Toll Plaza ──
const ea1 = ref<number>(80)
const ea2 = ref<number>(45)
const deltaE1 = ref<number>(15)
const deltaE2 = ref<number>(-45)

const profile = computed(() => twoStepEnergyProfile(ea1.value, deltaE1.value, ea2.value, deltaE2.value))
const toll = computed(() => {
  // Lower Ea -> higher flow rate
  const rateA = Math.max(1, Math.round((130 - ea1.value) / 15))
  const rateB = Math.max(1, Math.round((130 - ea2.value) / 15))
  return { rateA, rateB, ...tollPlazaThroughput(rateA, rateB) }
})

const pad = { left: 48, right: 20, top: 24, bottom: 34 }
const pW = 440 - pad.left - pad.right
const pH = 230 - pad.top - pad.bottom
const minY = -50
const maxY = 135
const sx = (x: number) => pad.left + x * pW
const sy = (y: number) => pad.top + (1 - (y - minY) / (maxY - minY)) * pH

const twoStepPath = computed(() =>
  profile.value.curve.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${sx(pt.x).toFixed(1)} ${sy(pt.y).toFixed(1)}`).join(' ')
)

// ── Tab 2: Mechanism Derivation Explorer ──
const selectedMechId = ref<string>('no2-co')
const mechStepShown = ref<number>(1)

const mech = computed(
  () => MECHANISM_PRESETS.find((m) => m.id === selectedMechId.value) ?? MECHANISM_PRESETS[0]!
)

function selectMech(id: string) {
  selectedMechId.value = id
  mechStepShown.value = 1
  emit('complete')
}

function resetDefaults() {
  ea1.value = 80
  ea2.value = 45
  deltaE1.value = 15
  deltaE2.value = -45
  selectMech('no2-co')
}
</script>

<template>
  <section
    id="sec-mechanisms"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="primary" variant="subtle" size="xs">微觀途徑 · 步驟拆解</UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-1">
          反應機構、中間產物與速率決定步驟
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 高速公路的兩座收費站與攀岩者的落腳點
      </div>
      攀岩者不會一步跳到山頂，而是分段尋找支點攀登；大多數化學反應也是由一連串「<strong>基本反應（Elementary Reactions）</strong>」組成的<strong>反應機構</strong>。就像車流連續通過收費站 A 與 B，整條公路的最大吞吐量永遠卡在最塞車的那一座——這就是決定總反應速率定律的<strong>速率決定步驟（Rate-Determining Step）</strong>！
    </div>

    <div class="mt-4">
      <UTabs v-model="activeTab" :items="tabItems" color="primary" @update:model-value="emit('complete')" />
    </div>

    <!-- Tab 1: Bottleneck & Energy Profile -->
    <div v-if="activeTab === 'profile'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-4">
          <div class="flex flex-wrap gap-2">
            <UButton size="xs" variant="soft" color="warning" @click="ea1 = 85; ea2 = 40; emit('complete')">
              情境 A：第一步慢（塞在 A 站）
            </UButton>
            <UButton size="xs" variant="soft" color="error" @click="ea1 = 45; ea2 = 85; emit('complete')">
              情境 B：第二步慢（B 站前堆積）
            </UButton>
          </div>
          <div>
            <div class="flex justify-between text-xs mb-1">
              <span class="font-medium text-teal-700 dark:text-teal-400">步驟 1 活化能 E<sub>a1</sub></span>
              <span class="font-mono font-bold">{{ ea1 }} kJ/mol</span>
            </div>
            <USlider v-model="ea1" :min="25" :max="110" :step="5" color="primary" @update:model-value="emit('complete')" />
          </div>
          <div>
            <div class="flex justify-between text-xs mb-1">
              <span class="font-medium text-amber-700 dark:text-amber-400">步驟 2 活化能 E<sub>a2</sub></span>
              <span class="font-mono font-bold">{{ ea2 }} kJ/mol</span>
            </div>
            <USlider v-model="ea2" :min="25" :max="110" :step="5" color="warning" @update:model-value="emit('complete')" />
          </div>
        </div>

        <UAlert
          :color="profile.rdsStep === 1 ? 'primary' : 'warning'"
          variant="subtle"
          icon="i-lucide-traffic-cone"
          :title="`目前瓶頸：步驟 ${profile.rdsStep}（過渡態 ${profile.rdsStep} 最高）`"
          :description="toll.bottleneck === 'B'
            ? '收費站 B 較慢：車輛快速通過 A 站後在中間路段塞車，代表「中間產物」在慢步驟前累積（需用快平衡處理）！'
            : '收費站 A 較慢：整條路的流量被第一步卡住，提高第二步速度（加速 B 站）完全無法讓總反應變快。'"
        />
      </div>

      <div class="lg:col-span-7 min-w-0 space-y-3">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 440 230" class="w-full h-auto max-w-full select-none" role="img" aria-label="雙步驟反應位能剖面圖，標示兩個過渡態與中間產物">
            <line :x1="pad.left" :y1="230 - pad.bottom" :x2="440 - pad.right" :y2="230 - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line :x1="pad.left" :y1="pad.top" :x2="pad.left" :y2="230 - pad.bottom" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <text :x="pad.left + pW / 2" y="216" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">反應進程</text>
            <text x="15" :y="pad.top + pH / 2" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)" :transform="`rotate(-90 15 ${pad.top + pH / 2})`">位能 (kJ/mol)</text>

            <path :d="twoStepPath" fill="none" stroke="#0d9488" stroke-width="2.6" />

            <!-- Peak 1 -->
            <circle :cx="sx(0.25)" :cy="sy(profile.peak1Y)" :r="profile.rdsStep === 1 ? 6 : 4" :fill="profile.rdsStep === 1 ? '#e11d48' : '#d97706'" stroke="var(--chem-svg-point-stroke)" stroke-width="1.4" />
            <text :x="sx(0.25)" :y="sy(profile.peak1Y) - 10" text-anchor="middle" font-size="11" font-weight="700" :fill="profile.rdsStep === 1 ? 'var(--chem-svg-rose-text)' : 'var(--chem-svg-muted)'">
              過渡態 1{{ profile.rdsStep === 1 ? ' (RDS)' : '' }}
            </text>

            <!-- Intermediate valley -->
            <circle :cx="sx(0.5)" :cy="sy(profile.intermediateY)" r="4.5" fill="#10b981" stroke="var(--chem-svg-point-stroke)" stroke-width="1.4" />
            <text :x="sx(0.5)" :y="sy(profile.intermediateY) + 17" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-emerald-text)">
              中間產物（波谷）
            </text>

            <!-- Peak 2 -->
            <circle :cx="sx(0.75)" :cy="sy(profile.peak2Y)" :r="profile.rdsStep === 2 ? 6 : 4" :fill="profile.rdsStep === 2 ? '#e11d48' : '#d97706'" stroke="var(--chem-svg-point-stroke)" stroke-width="1.4" />
            <text :x="sx(0.75)" :y="sy(profile.peak2Y) - 10" text-anchor="middle" font-size="11" font-weight="700" :fill="profile.rdsStep === 2 ? 'var(--chem-svg-rose-text)' : 'var(--chem-svg-muted)'">
              過渡態 2{{ profile.rdsStep === 2 ? ' (RDS)' : '' }}
            </text>

            <text :x="sx(0.05)" :y="sy(0) - 8" font-size="11" font-weight="600" fill="var(--chem-svg-text)">反應物</text>
            <text :x="sx(0.95)" :y="sy(profile.productY) + 16" text-anchor="end" font-size="11" font-weight="600" fill="var(--chem-svg-text)">產物</text>
          </svg>
        </div>

        <p class="text-xs text-slate-500 dark:text-stone-400">
          關鍵辨識：<strong>波峰＝過渡態（極不穩定，無法分離）</strong>；<strong>波谷＝中間產物（先生成後消耗，有時可被偵測或分離）</strong>。
        </p>
      </div>
    </div>

    <!-- Tab 2: Mechanism Derivation -->
    <div v-else class="mt-4 space-y-4">
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="m in MECHANISM_PRESETS"
          :key="m.id"
          size="xs"
          :color="selectedMechId === m.id ? 'primary' : 'neutral'"
          :variant="selectedMechId === m.id ? 'solid' : 'soft'"
          @click="selectMech(m.id)"
        >
          {{ m.titleZh }}
        </UButton>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <div class="lg:col-span-6 min-w-0 space-y-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-bold text-slate-700 dark:text-stone-200">{{ mech.mechanismTypeZh }}</span>
              <UBadge color="success" variant="subtle" size="xs">中間產物：{{ mech.intermediate }}</UBadge>
            </div>
            <div
              v-for="s in mech.steps"
              :key="s.label"
              class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-3 space-y-1"
            >
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-xs font-bold text-slate-800 dark:text-stone-100">{{ s.label }}：{{ s.equation }}</span>
                <UBadge
                  :color="s.speed === 'slow' ? 'error' : 'info'"
                  variant="subtle"
                  size="xs"
                >
                  {{ s.speed === 'slow' ? '慢（決定步驟）' : s.speed === 'fast-eq' ? '快（平衡）' : '快' }}
                </UBadge>
              </div>
              <div class="text-xs text-slate-500 dark:text-stone-400">
                分子數：{{ s.molecularity }}｜速率式：<span class="font-mono text-slate-700 dark:text-stone-200">{{ s.rateExpr }}</span>
              </div>
            </div>
            <div class="pt-2 border-t border-stone-200 dark:border-stone-700 text-xs sm:text-sm font-bold text-teal-800 dark:text-teal-300">
              總反應：{{ mech.overallEquation }}<br>
              實驗速率定律：<span class="font-mono">{{ mech.experimentalRateLaw }}</span>
            </div>
          </div>
        </div>

        <div class="lg:col-span-6 min-w-0 space-y-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="text-xs font-bold text-slate-700 dark:text-stone-200">逐步推導過程</div>
              <UButton
                size="xs"
                color="primary"
                variant="soft"
                :disabled="mechStepShown >= mech.derivationSteps.length"
                @click="mechStepShown = Math.min(mech.derivationSteps.length, mechStepShown + 1); emit('complete')"
              >
                {{ mechStepShown >= mech.derivationSteps.length ? '已全部展開' : '展開下一步' }}
              </UButton>
            </div>
            <ol class="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-stone-300">
              <li
                v-for="(text, idx) in mech.derivationSteps.slice(0, mechStepShown)"
                :key="idx"
                class="rounded-lg bg-teal-50/50 dark:bg-teal-950/30 border border-teal-200/70 dark:border-teal-800/60 p-2.5 leading-relaxed"
              >
                <span class="font-bold text-teal-800 dark:text-teal-300 mr-1">{{ idx + 1 }}.</span>{{ text }}
              </li>
            </ol>
            <UAlert
              v-if="mechStepShown >= mech.derivationSteps.length"
              color="success"
              variant="subtle"
              icon="i-lucide-check-circle-2"
              title="機構檢驗重點"
              :description="mech.noteZh"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
