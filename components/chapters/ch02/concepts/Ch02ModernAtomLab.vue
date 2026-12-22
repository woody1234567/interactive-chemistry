<script setup lang="ts">
import {
  PERIODIC_ELEMENTS,
  SUBATOMIC_PARTICLES,
  calcAtomsAlongLength,
  calcNuclideComposition
} from '~/utils/ch02Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const protons = ref(6)
const neutrons = ref(6)
const electrons = ref(6)

const wireLengthMm = ref(17.9)
const atomDiameterPm = ref(288)

const composition = computed(() => calcNuclideComposition(protons.value, neutrons.value, electrons.value))

const matchedElement = computed(() => PERIODIC_ELEMENTS.find((el) => el.z === protons.value))
const elementSymbol = computed(() => matchedElement.value?.symbol ?? `E${protons.value}`)
const elementName = computed(() => matchedElement.value ? `${matchedElement.value.nameZh} (${matchedElement.value.nameEn})` : `原子序 ${protons.value}`)

const atomCountAlongLength = computed(() => calcAtomsAlongLength(wireLengthMm.value, atomDiameterPm.value))

const nuclidePresets = [
  { label: '碳-12 (¹²C)', p: 6, n: 6, e: 6 },
  { label: '碳-14 (¹⁴C)', p: 6, n: 8, e: 6 },
  { label: '銀-107 (¹⁰⁷Ag)', p: 47, n: 60, e: 47 },
  { label: '鈦離子 (⁴⁸Ti³⁺)', p: 22, n: 26, e: 19 },
  { label: '硫離子 (³²S²⁻)', p: 16, n: 16, e: 18 }
]

function applyPreset(p: { p: number; n: number; e: number }) {
  protons.value = p.p
  neutrons.value = p.n
  electrons.value = p.e
  emit('complete')
}

function resetLab() {
  protons.value = 6
  neutrons.value = 6
  electrons.value = 6
  wireLengthMm.value = 17.9
  atomDiameterPm.value = 288
}
</script>

<template>
  <section
    id="sec-modern-atom"
    class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900"
  >
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          微觀結構 · 原子核、核種符號與同位素
        </div>
        <h2 class="mt-0.5 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
          現代原子結構與同位素（Modern Atomic Structure & Isotopes）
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

    <div class="mt-3 rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-amber-950/30 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 足球場中央的一顆小彈珠
      </div>
      如果把一顆氫原子放大到跟足球場一樣大，它的原子核只有球場正中央的一顆小彈珠那麼大，卻集中了超過 99.9% 的質量！
      其餘幾乎全是空曠的空間，由帶負電的電子高速穿梭形成電子雲。
      然而，帶正電的質子彼此排斥，為什麼擠在這麼小的原子核裡不會炸開？全靠只在極短距離內作用的「強核力（Strong Nuclear Force）」將質子與中子緊緊鎖在一起。
    </div>

    <!-- Subatomic particles table -->
    <div class="mt-4 w-full overflow-x-auto">
      <table class="w-full min-w-[480px] border-collapse text-left text-xs sm:text-sm">
        <thead>
          <tr class="border-b border-stone-200 text-slate-500 dark:border-stone-800 dark:text-stone-400">
            <th class="py-2 pr-3 font-semibold">次原子粒子</th>
            <th class="py-2 px-3 font-semibold">符號</th>
            <th class="py-2 px-3 font-semibold">相對電荷</th>
            <th class="py-2 px-3 font-semibold">質量 (u)</th>
            <th class="py-2 pl-3 font-semibold">所在位置</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-stone-100 dark:divide-stone-800">
          <tr v-for="p in SUBATOMIC_PARTICLES" :key="p.id" class="text-slate-700 dark:text-stone-300">
            <td class="py-2 pr-3 font-semibold text-slate-900 dark:text-stone-100">{{ p.nameZh }} ({{ p.nameEn }})</td>
            <td class="py-2 px-3 font-mono font-bold text-teal-700 dark:text-teal-300">{{ p.symbol }}</td>
            <td class="py-2 px-3 font-mono">{{ p.relativeCharge }}</td>
            <td class="py-2 px-3 font-mono">{{ p.massU }}</td>
            <td class="py-2 pl-3">{{ p.locationZh }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Interactive Nuclide Builder -->
    <div class="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
      <div class="min-w-0 space-y-4 lg:col-span-6">
        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="preset in nuclidePresets"
            :key="preset.label"
            size="xs"
            variant="soft"
            color="primary"
            @click="applyPreset(preset)"
          >
            {{ preset.label }}
          </UButton>
        </div>

        <div>
          <div class="mb-1 flex items-center justify-between text-xs">
            <span class="font-semibold text-slate-700 dark:text-stone-300">質子數 (Atomic Number, Z) — 決定元素身分</span>
            <span class="font-mono font-bold text-rose-600 dark:text-rose-400">{{ protons }}</span>
          </div>
          <input v-model.number="protons" type="range" min="1" max="82" step="1" class="chem-slider" @input="emit('complete')">
        </div>

        <div>
          <div class="mb-1 flex items-center justify-between text-xs">
            <span class="font-semibold text-slate-700 dark:text-stone-300">中子數 (Neutrons, N) — 改變即為同位素</span>
            <span class="font-mono font-bold text-slate-700 dark:text-stone-300">{{ neutrons }}</span>
          </div>
          <input v-model.number="neutrons" type="range" min="0" max="126" step="1" class="chem-slider-amber" @input="emit('complete')">
        </div>

        <div>
          <div class="mb-1 flex items-center justify-between text-xs">
            <span class="font-semibold text-slate-700 dark:text-stone-300">電子數 (Electrons, e⁻) — 決定淨電荷</span>
            <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ electrons }}</span>
          </div>
          <input v-model.number="electrons" type="range" min="0" max="86" step="1" class="chem-slider-emerald" @input="emit('complete')">
        </div>
      </div>

      <!-- Nuclide Notation & Scale Card -->
      <div class="min-w-0 space-y-4 lg:col-span-6">
        <div class="flex items-center justify-between gap-4 rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/40">
          <div>
            <div class="text-xs font-semibold text-slate-500 dark:text-stone-400">標準核種記號</div>
            <div class="mt-2 flex items-center gap-2 font-mono">
              <div class="flex flex-col items-end text-sm font-bold leading-tight">
                <span class="text-amber-700 dark:text-amber-300">{{ composition.massNumber }}</span>
                <span class="text-rose-600 dark:text-rose-400">{{ composition.atomicNumber }}</span>
              </div>
              <span class="text-4xl font-extrabold text-slate-900 dark:text-stone-100">{{ elementSymbol }}</span>
              <span v-if="!composition.isNeutral" class="self-start text-lg font-extrabold text-teal-700 dark:text-teal-300">
                {{ composition.chargeLabel }}
              </span>
            </div>
            <div class="mt-2 text-xs text-slate-600 dark:text-stone-300">
              {{ elementName }} · 質量數 A = {{ composition.massNumber }} · {{ composition.chargeLabel }}
            </div>
          </div>

          <!-- Mini Atom SVG -->
          <svg viewBox="0 0 120 120" class="h-24 w-24 shrink-0 select-none">
            <circle cx="60" cy="60" r="50" fill="var(--chem-svg-area-teal)" opacity="0.45" />
            <ellipse cx="60" cy="60" rx="46" ry="18" fill="none" stroke="var(--chem-svg-teal-text)" stroke-width="1.2" transform="rotate(30 60 60)" />
            <ellipse cx="60" cy="60" rx="46" ry="18" fill="none" stroke="var(--chem-svg-teal-text)" stroke-width="1.2" transform="rotate(-30 60 60)" />
            <circle cx="60" cy="60" r="11" fill="#e11d48" />
            <text x="60" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">核</text>
          </svg>
        </div>

        <!-- Atomic Scale Converter -->
        <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-4 dark:border-stone-800 dark:bg-stone-800/30">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
            尺度體驗：一條線段能並排幾顆原子？（1 mm = 10⁹ pm）
          </div>
          <div class="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label class="text-[11px] font-semibold text-slate-600 dark:text-stone-400">物體長度 (mm)</label>
              <UInput v-model.number="wireLengthMm" type="number" step="0.1" min="0.01" size="sm" class="mt-1" @update:model-value="emit('complete')" />
            </div>
            <div>
              <label class="text-[11px] font-semibold text-slate-600 dark:text-stone-400">原子直徑 (pm)</label>
              <UInput v-model.number="atomDiameterPm" type="number" step="1" min="30" size="sm" class="mt-1" @update:model-value="emit('complete')" />
            </div>
          </div>
          <div class="mt-2.5 text-xs text-slate-700 dark:text-stone-300">
            可並排約
            <span class="font-mono text-sm font-extrabold text-teal-700 dark:text-teal-300">
              {{ atomCountAlongLength.toExponential(2) }}
            </span>
            顆原子（約 {{ Math.round(atomCountAlongLength / 1e6).toLocaleString() }} 百萬顆）！
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
