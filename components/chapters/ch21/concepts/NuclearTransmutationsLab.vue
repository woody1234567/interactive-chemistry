<script setup lang="ts">
import {
  solveTransmutation,
  TRANSMUTATION_PARTICLES,
  TRANSMUTATION_PRESETS,
  type ParticleKey
} from '~/utils/ch21Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const selectedPresetId = ref<string>('rutherford-1919')
const targetZ = ref<number>(7)
const targetA = ref<number>(14)
const bombardingKey = ref<ParticleKey>('alpha')
const ejectedKey = ref<ParticleKey>('p')
const acceleratorEnergyPct = ref<number>(80)

const result = computed(() =>
  solveTransmutation(targetZ.value, targetA.value, bombardingKey.value, ejectedKey.value)
)

const activePreset = computed(() =>
  TRANSMUTATION_PRESETS.find((p) => p.id === selectedPresetId.value)
)

const bombardingChoices: ParticleKey[] = ['n', 'p', 'd', 'alpha']
const ejectedChoices: ParticleKey[] = ['n', 'p', 'alpha', 'beta', 'gamma']

const barrierOvercome = computed(() => {
  if (!result.value.needsAccelerator) return true
  return acceleratorEnergyPct.value >= 65
})

function applyPreset(id: string) {
  const p = TRANSMUTATION_PRESETS.find((item) => item.id === id)
  if (!p) return
  selectedPresetId.value = p.id
  targetZ.value = p.targetZ
  targetA.value = p.targetA
  bombardingKey.value = p.bombardingKey
  ejectedKey.value = p.ejectedKey
  emit('complete')
}

function resetLab() {
  applyPreset('rutherford-1919')
  acceleratorEnergyPct.value = 80
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <!-- Header -->
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="primary" variant="subtle" size="xs">21-3 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">
            Nuclear Transmutations &amp; Particle Accelerators
          </span>
        </div>
        <h2 class="mt-1 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
          核蛻變簡寫解碼與粒子加速器模擬器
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
    <div class="rounded-xl border-l-4 border-teal-500 bg-teal-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-teal-950/35 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold tracking-wider text-teal-800 uppercase dark:text-teal-300">
        背景故事 · 現代鍊金術如何創造自然界不存在的元素？
      </div>
      1919 年，拉塞福用 α 粒子撞擊氮氣，首次在實驗室裡把氮變成了氧，揭開了<strong>人工核蛻變（Nuclear Transmutation）</strong>的時代。科學家利用線性加速器、迴旋加速器，或反應爐中不帶電的中子束撞擊靶核，不僅製造出醫療用放射性同位素（如 ⁶⁰Co），更一路合成出週期表上原子序大於 92 的所有<strong>超鈾元素（Transuranium Elements）</strong>直到第 118 號元素鿫（Og）！
    </div>

    <!-- Preset Buttons -->
    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="p in TRANSMUTATION_PRESETS"
        :key="p.id"
        size="xs"
        :color="selectedPresetId === p.id ? 'primary' : 'neutral'"
        :variant="selectedPresetId === p.id ? 'solid' : 'outline'"
        @click="applyPreset(p.id)"
      >
        {{ p.label }}
      </UButton>
    </div>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <!-- Controls -->
      <div class="min-w-0 space-y-4 lg:col-span-5">
        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-3">
          <div class="space-y-1.5">
            <div class="text-xs font-bold text-slate-700 dark:text-stone-200">轟擊粒子（Bombarding Particle）</div>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                v-for="key in bombardingChoices"
                :key="key"
                size="xs"
                :color="bombardingKey === key ? 'secondary' : 'neutral'"
                :variant="bombardingKey === key ? 'solid' : 'soft'"
                @click="bombardingKey = key; selectedPresetId = ''; emit('complete')"
              >
                {{ TRANSMUTATION_PARTICLES[key].labelZh }} ({{ TRANSMUTATION_PARTICLES[key].short }})
              </UButton>
            </div>
          </div>

          <div class="space-y-1.5">
            <div class="text-xs font-bold text-slate-700 dark:text-stone-200">釋出粒子（Ejected Particle）</div>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                v-for="key in ejectedChoices"
                :key="key"
                size="xs"
                :color="ejectedKey === key ? 'primary' : 'neutral'"
                :variant="ejectedKey === key ? 'solid' : 'soft'"
                @click="ejectedKey = key; selectedPresetId = ''; emit('complete')"
              >
                {{ TRANSMUTATION_PARTICLES[key].labelZh }} ({{ TRANSMUTATION_PARTICLES[key].short }})
              </UButton>
            </div>
          </div>

          <div v-if="result.needsAccelerator" class="space-y-1.5 pt-2 border-t border-stone-200 dark:border-stone-700">
            <div class="flex items-center justify-between text-xs">
              <span class="text-slate-600 dark:text-stone-400">加速器束流動能（克服庫侖斥力）</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-300">{{ acceleratorEnergyPct }}%</span>
            </div>
            <input
              v-model.number="acceleratorEnergyPct"
              type="range"
              min="20"
              max="100"
              step="5"
              class="chem-slider-amber"
              @input="emit('complete')"
            >
          </div>
        </div>

        <UAlert
          :color="barrierOvercome ? 'success' : 'error'"
          variant="soft"
          :icon="result.needsAccelerator ? 'i-lucide-zap' : 'i-lucide-check-circle-2'"
          :title="result.needsAccelerator ? '帶電粒子：需要粒子加速器' : '電中性中子：無靜電排斥'"
          :description="
            !result.needsAccelerator
              ? '中子不帶電荷，不會被帶正電的靶核排斥，無須高壓加速器即可直接進入靶核引發蛻變。'
              : barrierOvercome
                ? '動能足以克服帶正電靶核的靜電斥力，成功撞擊並引發核蛻變！'
                : '動能不足！帶正電的轟擊粒子被靶核靜電斥力彈開，請調高加速器能量至 65% 以上。'
          "
        />
      </div>

      <!-- Visual Result & Collision SVG -->
      <div class="min-w-0 space-y-4 lg:col-span-7">
        <div class="rounded-xl border border-stone-200 bg-stone-50/50 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-bold text-slate-700 dark:text-stone-200">簡寫標記 ↔ 完整核方程式</span>
            <UBadge color="primary" variant="subtle" size="xs" class="font-mono">
              {{ result.shorthand }}
            </UBadge>
          </div>

          <div class="rounded-xl bg-white p-4 text-center font-mono text-sm sm:text-base font-bold text-slate-900 dark:bg-stone-900 dark:text-stone-100 border border-stone-200 dark:border-stone-700">
            <sup>{{ result.targetA }}</sup><sub>{{ result.targetZ }}</sub>{{ result.targetSymbol }}
            + {{ result.bombarding.formula }}
            →
            <span class="text-emerald-700 dark:text-emerald-300">
              <sup>{{ result.productA }}</sup><sub>{{ result.productZ }}</sub>{{ result.productSymbol }}
            </span>
            + {{ result.ejected.formula }}
          </div>

          <p v-if="activePreset" class="text-xs text-slate-600 dark:text-stone-400">
            {{ activePreset.noteZh }}
          </p>
        </div>

        <!-- Collision SVG -->
        <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 dark:border-stone-800 dark:bg-stone-800/40">
          <svg
            viewBox="0 0 420 155"
            class="h-auto w-full max-w-full select-none"
            role="img"
            aria-label="Particle beam colliding with target nucleus"
          >
            <!-- Accelerator tube -->
            <rect x="16" y="56" width="110" height="40" rx="6" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="1.3" />
            <text x="71" y="74" text-anchor="middle" class="fill-slate-700 dark:fill-stone-200 text-[11px] font-bold">
              {{ result.needsAccelerator ? '粒子加速器' : '中子源' }}
            </text>
            <text x="71" y="90" text-anchor="middle" class="fill-slate-500 dark:fill-stone-400 text-[10px]">
              {{ result.needsAccelerator ? '高真空交變電場' : '核反應爐慢中子' }}
            </text>

            <!-- Incoming Particle Path -->
            <path
              v-if="barrierOvercome"
              d="M 126 76 L 210 76"
              stroke="#0d9488"
              stroke-width="2.5"
              stroke-dasharray="5 3"
            />
            <path
              v-else
              d="M 126 76 Q 185 76 196 42"
              fill="none"
              stroke="#e11d48"
              stroke-width="2.5"
              stroke-dasharray="5 3"
            />
            <circle cx="155" cy="76" r="10" :fill="result.needsAccelerator ? '#d97706' : '#64748b'" />
            <text x="155" y="80" text-anchor="middle" fill="#ffffff" class="text-[11px] font-bold">
              {{ result.bombarding.short }}
            </text>

            <!-- Target Nucleus & Coulomb Field -->
            <circle
              v-if="result.needsAccelerator"
              cx="235"
              cy="76"
              r="38"
              fill="none"
              stroke="#f43f5e"
              stroke-width="1.4"
              stroke-dasharray="4 4"
              opacity="0.7"
            />
            <circle cx="235" cy="76" r="24" fill="var(--chem-svg-area-teal)" stroke="#0f766e" stroke-width="2" />
            <text x="235" y="74" text-anchor="middle" class="fill-teal-900 dark:fill-teal-200 text-[11px] font-extrabold">
              {{ result.targetA }}{{ result.targetSymbol }}
            </text>
            <text x="235" y="88" text-anchor="middle" class="fill-teal-700 dark:fill-teal-300 text-[10px]">
              Z = {{ result.targetZ }}
            </text>

            <!-- Products if collision succeeds -->
            <g v-if="barrierOvercome">
              <line x1="262" y1="68" x2="332" y2="48" stroke="#059669" stroke-width="2" />
              <line x1="262" y1="84" x2="332" y2="108" stroke="#e11d48" stroke-width="2" />

              <circle cx="358" cy="44" r="22" fill="var(--chem-svg-area-emerald)" stroke="#059669" stroke-width="2" />
              <text x="358" y="42" text-anchor="middle" class="fill-emerald-900 dark:fill-emerald-200 text-[11px] font-extrabold">
                {{ result.productA }}{{ result.productSymbol }}
              </text>
              <text x="358" y="55" text-anchor="middle" class="fill-emerald-700 dark:fill-emerald-300 text-[10px]">
                產物核
              </text>

              <circle cx="354" cy="112" r="14" fill="var(--chem-svg-area-rose)" stroke="#e11d48" stroke-width="1.6" />
              <text x="354" y="116" text-anchor="middle" class="fill-rose-800 dark:fill-rose-200 text-[11px] font-bold">
                {{ result.ejected.short }}
              </text>
            </g>
            <text v-else x="335" y="80" text-anchor="middle" class="fill-rose-600 dark:fill-rose-400 text-[11px] font-bold">
              斥力偏折（未反應）
            </text>

            <text x="210" y="146" text-anchor="middle" class="fill-slate-500 dark:fill-stone-400 text-[10px]">
              {{ result.needsAccelerator ? '虛線圈代表靶核正電荷產生的靜電排斥場' : '中子無電荷，可不受斥力直達靶核' }}
            </text>
          </svg>
        </div>
      </div>
    </div>
  </section>
</template>
