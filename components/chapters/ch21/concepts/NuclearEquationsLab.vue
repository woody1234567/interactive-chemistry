<script setup lang="ts">
import {
  computeDecayProduct,
  NUCLEAR_DECAY_PRESETS,
  RADIATION_PROPERTIES,
  type DecayMode
} from '~/utils/ch21Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const selectedPresetId = ref<string>('u238-alpha')
const parentZ = ref<number>(92)
const parentA = ref<number>(238)
const mode = ref<DecayMode>('alpha')
const activeBarrier = ref<'paper' | 'aluminum' | 'lead'>('aluminum')

const decayModes: { id: DecayMode; label: string; badge: string }[] = [
  { id: 'alpha', label: 'α 衰變', badge: 'ΔZ −2, ΔA −4' },
  { id: 'beta', label: 'β⁻ 衰變', badge: 'ΔZ +1, ΔA 0' },
  { id: 'positron', label: '正子發射 β⁺', badge: 'ΔZ −1, ΔA 0' },
  { id: 'electron-capture', label: '電子捕獲 EC', badge: 'ΔZ −1, ΔA 0' },
  { id: 'gamma', label: 'γ 射線釋放', badge: 'ΔZ 0, ΔA 0' }
]

const result = computed(() => computeDecayProduct(parentZ.value, parentA.value, mode.value))
const activePreset = computed(() =>
  NUCLEAR_DECAY_PRESETS.find((p) => p.id === selectedPresetId.value)
)

function selectPreset(id: string) {
  const preset = NUCLEAR_DECAY_PRESETS.find((p) => p.id === id)
  if (!preset) return
  selectedPresetId.value = preset.id
  parentZ.value = preset.parentZ
  parentA.value = preset.parentA
  mode.value = preset.mode
  emit('complete')
}

function selectMode(newMode: DecayMode) {
  mode.value = newMode
  selectedPresetId.value = ''
  emit('complete')
}

function resetLab() {
  selectedPresetId.value = 'u238-alpha'
  parentZ.value = 92
  parentA.value = 238
  mode.value = 'alpha'
  activeBarrier.value = 'aluminum'
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <!-- Header -->
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="primary" variant="subtle" size="xs">21-1 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">
            Nuclear Equations &amp; Radiation Penetration
          </span>
        </div>
        <h2 class="mt-1 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
          核衰變方程式平衡與輻射穿透力模擬器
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

    <!-- Self-contained Background Story -->
    <div class="rounded-xl border-l-4 border-teal-500 bg-teal-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-teal-950/35 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold tracking-wider text-teal-800 uppercase dark:text-teal-300">
        背景故事 · 為什麼元素會自己「變身」？
      </div>
      一般化學反應只牽涉核外電子的轉移或共用，碳永遠還是碳、鐵永遠還是鐵。但在醫院用於腫瘤治療的鈷-60，或深埋地層的鈾-238 中，變化直接發生在原子最中心的<strong>原子核（Nucleus）</strong>——當質子與中子（合稱<strong>核子，Nucleons</strong>）排列不穩定時，原子核會自發釋出粒子或高能光子，讓自己轉變成另一種元素。只要掌握「質量數 A 守恆」與「原子序 Z 守恆」，就能像配平天平一樣寫出所有核方程式！
    </div>

    <!-- Preset Selector -->
    <div class="space-y-2">
      <p class="text-xs font-semibold text-slate-600 dark:text-stone-400">
        選擇經典放射性核種範例，或自由切換衰變模式：
      </p>
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="preset in NUCLEAR_DECAY_PRESETS"
          :key="preset.id"
          size="xs"
          :color="selectedPresetId === preset.id ? 'primary' : 'neutral'"
          :variant="selectedPresetId === preset.id ? 'solid' : 'outline'"
          @click="selectPreset(preset.id)"
        >
          {{ preset.label }}
        </UButton>
      </div>
    </div>

    <!-- Interactive Equation Builder -->
    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <!-- Left: Controls -->
      <div class="min-w-0 space-y-4 lg:col-span-5">
        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-3">
          <div class="text-xs font-bold text-slate-700 dark:text-stone-200">
            一、選擇衰變模式（Decay Mode）
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="m in decayModes"
              :key="m.id"
              size="xs"
              :color="mode === m.id ? 'secondary' : 'neutral'"
              :variant="mode === m.id ? 'solid' : 'soft'"
              @click="selectMode(m.id)"
            >
              {{ m.label }}
            </UButton>
          </div>
          <div class="space-y-2 pt-2 border-t border-stone-200 dark:border-stone-700">
            <div class="flex items-center justify-between text-xs">
              <span class="text-slate-600 dark:text-stone-400">母核原子序 Z（質子數）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">
                Z = {{ parentZ }} ({{ result.parentSymbol }})
              </span>
            </div>
            <input
              v-model.number="parentZ"
              type="range"
              min="6"
              max="96"
              step="1"
              class="chem-slider"
              @input="selectedPresetId = ''; parentA = Math.max(parentA, parentZ * 2); emit('complete')"
            >
            <div class="flex items-center justify-between text-xs">
              <span class="text-slate-600 dark:text-stone-400">母核質量數 A（質子 + 中子）</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-300">
                A = {{ parentA }}（中子 N = {{ Math.max(0, parentA - parentZ) }}）
              </span>
            </div>
            <input
              v-model.number="parentA"
              type="range"
              :min="Math.max(11, parentZ * 2 - 2)"
              :max="Math.min(250, Math.round(parentZ * 2.65))"
              step="1"
              class="chem-slider-amber"
              @input="selectedPresetId = ''; emit('complete')"
            >
          </div>
        </div>

        <UAlert
          color="primary"
          variant="soft"
          icon="i-lucide-atom"
          title="核內變化解析"
          :description="activePreset ? `${activePreset.contextZh} ${result.nucleonTransformZh}。` : result.nucleonTransformZh"
        />
      </div>

      <!-- Right: Balanced Equation Display & Conservation Check -->
      <div class="min-w-0 space-y-4 lg:col-span-7">
        <div class="rounded-xl border border-stone-200 bg-stone-50/50 p-4 sm:p-5 dark:border-stone-800 dark:bg-stone-800/40 space-y-4">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-slate-700 dark:text-stone-200">
              平衡核方程式（Balanced Nuclear Equation）
            </span>
            <UBadge color="success" variant="subtle" size="xs">
              A 與 Z 皆守恆
            </UBadge>
          </div>

          <!-- Visual Equation -->
          <div class="flex flex-wrap items-center justify-center gap-3 rounded-xl bg-white p-4 text-center shadow-xs dark:bg-stone-900 border border-stone-200 dark:border-stone-700">
            <!-- Parent Nuclide -->
            <div class="inline-flex items-center rounded-lg bg-teal-50 px-3 py-2 dark:bg-teal-950/50">
              <div class="mr-1 flex flex-col text-right font-mono text-xs leading-tight">
                <span class="font-bold text-amber-700 dark:text-amber-300">{{ result.parentA }}</span>
                <span class="font-bold text-teal-700 dark:text-teal-300">{{ result.parentZ }}</span>
              </div>
              <span class="text-2xl font-extrabold text-slate-900 dark:text-stone-100">
                {{ result.parentSymbol }}
              </span>
            </div>

            <!-- Captured Electron on Reactant Side -->
            <template v-if="result.particleOnReactantSide">
              <span class="text-lg font-bold text-slate-500 dark:text-stone-400">+</span>
              <div class="inline-flex items-center rounded-lg bg-amber-50 px-3 py-2 dark:bg-amber-950/50">
                <div class="mr-1 flex flex-col text-right font-mono text-xs leading-tight">
                  <span class="font-bold text-amber-700 dark:text-amber-300">0</span>
                  <span class="font-bold text-teal-700 dark:text-teal-300">−1</span>
                </div>
                <span class="text-xl font-extrabold text-amber-800 dark:text-amber-200">e</span>
              </div>
            </template>

            <span class="text-2xl font-bold text-slate-500 dark:text-stone-400">→</span>

            <!-- Daughter Nuclide -->
            <div class="inline-flex items-center rounded-lg bg-emerald-50 px-3 py-2 dark:bg-emerald-950/50">
              <div class="mr-1 flex flex-col text-right font-mono text-xs leading-tight">
                <span class="font-bold text-amber-700 dark:text-amber-300">{{ result.daughterA }}</span>
                <span class="font-bold text-teal-700 dark:text-teal-300">{{ result.daughterZ }}</span>
              </div>
              <span class="text-2xl font-extrabold text-emerald-900 dark:text-emerald-200">
                {{ result.daughterSymbol }}
              </span>
            </div>

            <!-- Emitted Particle on Product Side -->
            <template v-if="!result.particleOnReactantSide">
              <span class="text-lg font-bold text-slate-500 dark:text-stone-400">+</span>
              <div class="inline-flex items-center rounded-lg bg-rose-50 px-3 py-2 dark:bg-rose-950/50">
                <span class="font-mono text-base font-extrabold text-rose-700 dark:text-rose-300">
                  {{ result.particleSymbol }}
                </span>
              </div>
            </template>
          </div>

          <!-- Conservation Verification KPI Pair -->
          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-lg border border-amber-200 bg-amber-50/60 p-3 dark:border-amber-900/60 dark:bg-amber-950/30">
              <div class="text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                質量數守恆（上標 A）
              </div>
              <div class="mt-1 font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-stone-100">
                {{ result.parentA }} = {{ result.daughterA }} + {{ result.parentA - result.daughterA }}
              </div>
            </div>
            <div class="rounded-lg border border-teal-200 bg-teal-50/60 p-3 dark:border-teal-900/60 dark:bg-teal-950/30">
              <div class="text-[11px] font-semibold text-teal-800 dark:text-teal-300">
                原子序／電荷守恆（下標 Z）
              </div>
              <div class="mt-1 font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-stone-100">
                {{ result.particleOnReactantSide ? `${result.parentZ} + (−1)` : result.parentZ }}
                =
                {{ result.particleOnReactantSide ? result.daughterZ : `${result.daughterZ} + (${result.parentZ - result.daughterZ})` }}
              </div>
            </div>
          </div>
        </div>

        <!-- Penetration Power Interactive SVG -->
        <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-bold text-slate-700 dark:text-stone-200">
              三種常見輻射的相對穿透力（α : β : γ = 1 : 100 : 10,000）
            </span>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                size="xs"
                :variant="activeBarrier === 'paper' ? 'solid' : 'ghost'"
                color="neutral"
                @click="activeBarrier = 'paper'; emit('complete')"
              >
                紙張
              </UButton>
              <UButton
                size="xs"
                :variant="activeBarrier === 'aluminum' ? 'solid' : 'ghost'"
                color="neutral"
                @click="activeBarrier = 'aluminum'; emit('complete')"
              >
                鋁板
              </UButton>
              <UButton
                size="xs"
                :variant="activeBarrier === 'lead' ? 'solid' : 'ghost'"
                color="neutral"
                @click="activeBarrier = 'lead'; emit('complete')"
              >
                厚鉛塊
              </UButton>
            </div>
          </div>

          <svg
            viewBox="0 0 420 170"
            class="h-auto w-full max-w-full select-none"
            role="img"
            aria-label="Alpha, Beta, and Gamma radiation penetration comparison diagram"
          >
            <!-- Source Box -->
            <rect x="14" y="42" width="52" height="84" rx="8" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <text x="40" y="78" text-anchor="middle" class="fill-slate-700 dark:fill-stone-200 text-[11px] font-bold">放射</text>
            <text x="40" y="96" text-anchor="middle" class="fill-slate-700 dark:fill-stone-200 text-[11px] font-bold">射源</text>

            <!-- Paper Shield -->
            <rect
              x="145"
              y="22"
              width="10"
              height="122"
              rx="2"
              :fill="activeBarrier === 'paper' ? '#0d9488' : 'var(--chem-svg-grid-slate)'"
              stroke="var(--chem-svg-axis)"
              stroke-width="1"
            />
            <text x="150" y="160" text-anchor="middle" class="fill-slate-600 dark:fill-stone-300 text-[11px] font-semibold">紙張</text>

            <!-- Aluminum Shield -->
            <rect
              x="245"
              y="22"
              width="18"
              height="122"
              rx="2"
              :fill="activeBarrier === 'aluminum' ? '#d97706' : 'var(--chem-svg-grid-slate)'"
              stroke="var(--chem-svg-axis)"
              stroke-width="1"
            />
            <text x="254" y="160" text-anchor="middle" class="fill-slate-600 dark:fill-stone-300 text-[11px] font-semibold">鋁板</text>

            <!-- Lead Shield -->
            <rect
              x="345"
              y="22"
              width="34"
              height="122"
              rx="3"
              :fill="activeBarrier === 'lead' ? '#334155' : 'var(--chem-svg-muted-slate)'"
              stroke="var(--chem-svg-axis)"
              stroke-width="1.2"
            />
            <text x="362" y="160" text-anchor="middle" class="fill-slate-600 dark:fill-stone-300 text-[11px] font-semibold">厚鉛塊</text>

            <!-- Alpha Ray (stops at paper) -->
            <line x1="66" y1="48" x2="143" y2="48" stroke="#e11d48" stroke-width="3.5" stroke-linecap="round" />
            <circle cx="143" cy="48" r="4" fill="#e11d48" />
            <text x="82" y="41" class="fill-rose-700 dark:fill-rose-300 text-[11px] font-bold">α 粒子（穿透力 1）</text>

            <!-- Beta Ray (stops at aluminum) -->
            <line x1="66" y1="86" x2="243" y2="86" stroke="#d97706" stroke-width="2.5" stroke-dasharray="6 3" />
            <circle cx="243" cy="86" r="4" fill="#d97706" />
            <text x="82" y="79" class="fill-amber-700 dark:fill-amber-300 text-[11px] font-bold">β⁻ 粒子（穿透力 100）</text>

            <!-- Gamma Ray (attenuated by thick lead) -->
            <path
              d="M 66 124 Q 76 116 86 124 T 106 124 T 126 124 T 146 124 T 166 124 T 186 124 T 206 124 T 226 124 T 246 124 T 266 124 T 286 124 T 306 124 T 326 124 T 346 124 T 366 124"
              fill="none"
              stroke="#0d9488"
              stroke-width="2.2"
            />
            <line x1="366" y1="124" x2="404" y2="124" stroke="#0d9488" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.55" />
            <text x="82" y="114" class="fill-teal-700 dark:fill-teal-300 text-[11px] font-bold">γ 光子（穿透力 10,000）</text>
          </svg>
        </div>
      </div>
    </div>

    <!-- Summary Table -->
    <div class="w-full overflow-x-auto">
      <table class="w-full text-left text-xs border-collapse">
        <thead>
          <tr class="border-b border-stone-200 bg-stone-50 text-slate-600 dark:border-stone-800 dark:bg-stone-800/60 dark:text-stone-300">
            <th class="px-3 py-2 font-bold">輻射類型</th>
            <th class="px-3 py-2 font-bold">電荷</th>
            <th class="px-3 py-2 font-bold">質量</th>
            <th class="px-3 py-2 font-bold">相對穿透力</th>
            <th class="px-3 py-2 font-bold">本質與屏蔽方式</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-stone-200 dark:divide-stone-800">
          <tr v-for="rad in RADIATION_PROPERTIES" :key="rad.id">
            <td class="px-3 py-2 font-semibold text-slate-900 dark:text-stone-100">
              {{ rad.nameZh }} {{ rad.symbol }}
            </td>
            <td class="px-3 py-2 font-mono text-slate-700 dark:text-stone-300">{{ rad.charge }}</td>
            <td class="px-3 py-2 font-mono text-slate-700 dark:text-stone-300">{{ rad.massG }}</td>
            <td class="px-3 py-2 font-mono font-bold text-teal-700 dark:text-teal-300">{{ rad.relativePenetration.toLocaleString() }}</td>
            <td class="px-3 py-2 text-slate-600 dark:text-stone-400">{{ rad.natureZh }}；{{ rad.stoppedByZh }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
