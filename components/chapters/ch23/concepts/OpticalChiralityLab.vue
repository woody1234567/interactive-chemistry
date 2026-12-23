<script setup lang="ts">
import { computeOpticalRotation } from '~/utils/ch23Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

interface ChiralityCase {
  id: string
  label: string
  formula: string
  chiral: boolean
  reasonZh: string
  geometryZh: string
}

const cases: ChiralityCase[] = [
  {
    id: 'co-en3',
    label: '[Co(en)₃]³⁺',
    formula: '[Co(en)₃]³⁺',
    chiral: true,
    geometryZh: '八面體三螯合螺旋槳',
    reasonZh: '如同左手與右手螺旋槳，完全沒有鏡面對稱面，鏡像無法重疊，具一對右旋 d 與左旋 l 異構物。'
  },
  {
    id: 'cis-co-en2',
    label: 'cis-[Co(en)₂Cl₂]⁺',
    formula: 'cis-[Co(en)₂Cl₂]⁺',
    chiral: true,
    geometryZh: '八面體順式雙螯合',
    reasonZh: '兩個 Cl⁻ 相鄰且兩個 en 環呈扭曲雙翼排布，無對稱面，無法與鏡像重疊（手性）。'
  },
  {
    id: 'trans-co-en2',
    label: 'trans-[Co(en)₂Cl₂]⁺',
    formula: 'trans-[Co(en)₂Cl₂]⁺',
    chiral: false,
    geometryZh: '八面體反式雙螯合',
    reasonZh: '兩個 Cl⁻ 位於上下對稱頂點，赤道面即為鏡面對稱面，鏡像旋轉後可與原像完全重疊（非手性）。'
  },
  {
    id: 'tet-abcd',
    label: '[Co(NH₃)BrClI]⁻',
    formula: '四面體 [Co(NH₃)BrClI]⁻',
    chiral: true,
    geometryZh: '四面體（4 個相異配體）',
    reasonZh: '雖然不含碳原子，但四個頂點連接四個完全不同的配體，無任何對稱面，具備手性！'
  },
  {
    id: 'tet-a2b2',
    label: '[Zn(H₂O)₂Cl₂]',
    formula: '四面體 [Zn(H₂O)₂Cl₂]',
    chiral: false,
    geometryZh: '四面體（僅 2 種配體）',
    reasonZh: '穿過兩個 Cl 所在的平面平分兩個 H₂O，具鏡面對稱面，因此非手性。'
  }
]

const selectedId = ref(cases[0]!.id)
const dPercent = ref(100)

const activeCase = computed(() => cases.find((c) => c.id === selectedId.value)!)
const rotation = computed(() => computeOpticalRotation(dPercent.value, 36))

function pickCase(id: string) {
  selectedId.value = id
  if (!cases.find((c) => c.id === id)!.chiral) {
    dPercent.value = 50
  } else if (dPercent.value === 50) {
    dPercent.value = 85
  }
  emit('complete')
}

function resetLab() {
  selectedId.value = cases[0]!.id
  dPercent.value = 100
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="secondary" variant="subtle" size="xs">23-7</UBadge>
          <h2 class="text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
            光學異構物、手性與旋光儀模擬
          </h2>
        </div>
        <p class="mt-1 text-xs text-slate-500 sm:text-sm dark:text-stone-400">
          Optical Isomerism, Chirality &amp; Polarimetry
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

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-amber-950/30 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 鏡子裡的雙胞胎與偏振光
      </div>
      你的左手照鏡子看起來就是右手，卻怎麼轉也無法重疊。配位化合物也有這種「左右手性」！一對鏡像異構物的沸點與溶解度幾乎完全相同，唯有在酵素等手性環境中或讓<strong>平面偏振光</strong>穿過溶液時，它們才會展現截然相反的旋轉方向。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="c in cases"
        :key="c.id"
        size="xs"
        :color="selectedId === c.id ? 'primary' : 'neutral'"
        :variant="selectedId === c.id ? 'solid' : 'outline'"
        @click="pickCase(c.id)"
      >
        {{ c.label }}
      </UButton>
    </div>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <!-- Mirror Comparison -->
      <div class="min-w-0 rounded-xl border border-stone-200 bg-stone-50/40 p-4 lg:col-span-6 dark:border-stone-800 dark:bg-stone-800/40 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="text-sm font-bold text-slate-900 dark:text-stone-100">{{ activeCase.formula }}</div>
          <UBadge :color="activeCase.chiral ? 'success' : 'neutral'" variant="soft" size="xs">
            {{ activeCase.chiral ? '具手性（不可重疊）' : '非手性（可重疊）' }}
          </UBadge>
        </div>

        <svg viewBox="0 0 360 175" class="h-auto w-full max-w-full select-none" role="img" aria-label="鏡像重疊檢驗示意圖">
          <!-- Mirror plane -->
          <line x1="180" y1="16" x2="180" y2="150" stroke="#0284c7" stroke-width="2" stroke-dasharray="6 4" />
          <text x="180" y="165" text-anchor="middle" font-size="11" fill="var(--chem-svg-sky-text)">鏡面（Mirror）</text>

          <!-- Original -->
          <g transform="translate(95,86)">
            <circle cx="0" cy="0" r="18" fill="#0d9488" />
            <text x="0" y="4" text-anchor="middle" font-size="11" font-weight="bold" fill="white">M</text>
            <path v-if="activeCase.id === 'co-en3'" d="M -38 -20 A 42 42 0 0 1 -5 -42" fill="none" stroke="#d97706" stroke-width="6" stroke-linecap="round" />
            <path v-if="activeCase.id === 'co-en3'" d="M 38 -20 A 42 42 0 0 1 28 32" fill="none" stroke="#0284c7" stroke-width="6" stroke-linecap="round" />
            <path v-if="activeCase.id === 'co-en3'" d="M -10 42 A 42 42 0 0 1 -42 -2" fill="none" stroke="#059669" stroke-width="6" stroke-linecap="round" />
            <template v-else-if="activeCase.id === 'cis-co-en2'">
              <circle cx="-38" cy="-24" r="11" fill="#16a34a" />
              <circle cx="0" cy="-42" r="11" fill="#16a34a" />
              <path d="M 38 -12 A 40 40 0 0 1 20 38" fill="none" stroke="#d97706" stroke-width="6" stroke-linecap="round" />
              <path d="M -38 14 A 40 40 0 0 0 -10 42" fill="none" stroke="#0284c7" stroke-width="6" stroke-linecap="round" />
            </template>
            <template v-else-if="activeCase.id === 'trans-co-en2'">
              <circle cx="0" cy="-44" r="11" fill="#16a34a" />
              <circle cx="0" cy="44" r="11" fill="#16a34a" />
              <path d="M -38 -12 A 40 40 0 0 0 -38 12" fill="none" stroke="#d97706" stroke-width="6" stroke-linecap="round" />
              <path d="M 38 -12 A 40 40 0 0 1 38 12" fill="none" stroke="#0284c7" stroke-width="6" stroke-linecap="round" />
            </template>
            <template v-else-if="activeCase.id === 'tet-abcd'">
              <circle cx="0" cy="-44" r="10" fill="#e11d48" />
              <circle cx="-40" cy="24" r="10" fill="#16a34a" />
              <circle cx="38" cy="28" r="10" fill="#d97706" />
              <circle cx="24" cy="-16" r="9" fill="#0284c7" />
            </template>
            <template v-else>
              <circle cx="0" cy="-44" r="10" fill="#16a34a" />
              <circle cx="-40" cy="24" r="10" fill="#16a34a" />
              <circle cx="38" cy="28" r="10" fill="#0284c7" />
              <circle cx="24" cy="-16" r="9" fill="#0284c7" />
            </template>
            <text x="0" y="72" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">原像（d）</text>
          </g>

          <!-- Reflected mirror image -->
          <g transform="translate(265,86) scale(-1,1)">
            <circle cx="0" cy="0" r="18" fill="#0d9488" />
            <path v-if="activeCase.id === 'co-en3'" d="M -38 -20 A 42 42 0 0 1 -5 -42" fill="none" stroke="#d97706" stroke-width="6" stroke-linecap="round" />
            <path v-if="activeCase.id === 'co-en3'" d="M 38 -20 A 42 42 0 0 1 28 32" fill="none" stroke="#0284c7" stroke-width="6" stroke-linecap="round" />
            <path v-if="activeCase.id === 'co-en3'" d="M -10 42 A 42 42 0 0 1 -42 -2" fill="none" stroke="#059669" stroke-width="6" stroke-linecap="round" />
            <template v-else-if="activeCase.id === 'cis-co-en2'">
              <circle cx="-38" cy="-24" r="11" fill="#16a34a" />
              <circle cx="0" cy="-42" r="11" fill="#16a34a" />
              <path d="M 38 -12 A 40 40 0 0 1 20 38" fill="none" stroke="#d97706" stroke-width="6" stroke-linecap="round" />
              <path d="M -38 14 A 40 40 0 0 0 -10 42" fill="none" stroke="#0284c7" stroke-width="6" stroke-linecap="round" />
            </template>
            <template v-else-if="activeCase.id === 'trans-co-en2'">
              <circle cx="0" cy="-44" r="11" fill="#16a34a" />
              <circle cx="0" cy="44" r="11" fill="#16a34a" />
              <path d="M -38 -12 A 40 40 0 0 0 -38 12" fill="none" stroke="#d97706" stroke-width="6" stroke-linecap="round" />
              <path d="M 38 -12 A 40 40 0 0 1 38 12" fill="none" stroke="#0284c7" stroke-width="6" stroke-linecap="round" />
            </template>
            <template v-else-if="activeCase.id === 'tet-abcd'">
              <circle cx="0" cy="-44" r="10" fill="#e11d48" />
              <circle cx="-40" cy="24" r="10" fill="#16a34a" />
              <circle cx="38" cy="28" r="10" fill="#d97706" />
              <circle cx="24" cy="-16" r="9" fill="#0284c7" />
            </template>
            <template v-else>
              <circle cx="0" cy="-44" r="10" fill="#16a34a" />
              <circle cx="-40" cy="24" r="10" fill="#16a34a" />
              <circle cx="38" cy="28" r="10" fill="#0284c7" />
              <circle cx="24" cy="-16" r="9" fill="#0284c7" />
            </template>
          </g>
          <text x="265" y="158" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">鏡像（l）</text>
        </svg>

        <p class="text-xs leading-relaxed text-slate-600 dark:text-stone-400">
          <strong>{{ activeCase.geometryZh }}：</strong>{{ activeCase.reasonZh }}
        </p>
      </div>

      <!-- Polarimeter -->
      <div class="min-w-0 rounded-xl border border-stone-200 bg-white p-4 lg:col-span-6 dark:border-stone-800 dark:bg-stone-900 space-y-4">
        <div>
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">偏振光旋光儀模擬（Polarimeter）</h3>
          <p class="mt-0.5 text-xs text-slate-500 dark:text-stone-400">
            調整右旋 d 異構物與左旋 l 異構物的比例，觀察偏振面角度變化。
          </p>
        </div>

        <div class="space-y-2 text-xs">
          <div class="flex justify-between font-medium">
            <span class="text-teal-700 dark:text-teal-300">d 異構物：{{ rotation.dPercent }}%</span>
            <span class="text-amber-700 dark:text-amber-300">l 異構物：{{ rotation.lPercent }}%</span>
          </div>
          <input
            v-model.number="dPercent"
            type="range"
            min="0"
            max="100"
            step="5"
            class="chem-slider"
            :disabled="!activeCase.chiral"
            @input="emit('complete')"
          >
          <div class="flex flex-wrap gap-2">
            <UButton size="xs" variant="outline" color="neutral" :disabled="!activeCase.chiral" @click="dPercent = 100; emit('complete')">100% d</UButton>
            <UButton size="xs" variant="outline" color="neutral" :disabled="!activeCase.chiral" @click="dPercent = 50; emit('complete')">50/50 外消旋體</UButton>
            <UButton size="xs" variant="outline" color="neutral" :disabled="!activeCase.chiral" @click="dPercent = 0; emit('complete')">100% l</UButton>
          </div>
        </div>

        <svg viewBox="0 0 320 120" class="h-auto w-full max-w-full select-none" role="img" aria-label="旋光儀偏振角示意">
          <circle cx="80" cy="60" r="44" fill="var(--chem-svg-surface-alt)" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
          <line x1="80" y1="22" x2="80" y2="98" stroke="#0284c7" stroke-width="3" />
          <text x="80" y="114" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">入射偏振面（0°）</text>

          <line x1="136" y1="60" x2="184" y2="60" stroke="var(--chem-svg-axis)" stroke-width="2" stroke-dasharray="4 3" />
          <text x="160" y="52" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">樣品管</text>

          <circle cx="240" cy="60" r="44" fill="var(--chem-svg-surface-alt)" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
          <line x1="240" y1="22" x2="240" y2="98" stroke="var(--chem-svg-grid-slate)" stroke-width="1.5" stroke-dasharray="3 3" />
          <g :transform="`translate(240,60) rotate(${activeCase.chiral ? rotation.rotationDeg : 0})`">
            <line x1="0" y1="-38" x2="0" y2="38" stroke="#0d9488" stroke-width="3.5" stroke-linecap="round" />
            <polygon points="0,-42 -4,-33 4,-33" fill="#0d9488" />
          </g>
          <text x="240" y="114" text-anchor="middle" font-size="11" font-weight="bold" fill="var(--chem-svg-teal-text)">
            淨旋光角：{{ activeCase.chiral ? (rotation.rotationDeg > 0 ? `+${rotation.rotationDeg}°` : `${rotation.rotationDeg}°`) : '0.0°' }}
          </text>
        </svg>

        <div class="rounded-lg bg-stone-50 p-2.5 text-xs text-slate-700 dark:bg-stone-800 dark:text-stone-300">
          {{ activeCase.chiral ? rotation.classificationZh : '此錯合物非手性，不旋轉偏振光（淨旋光角恆為 0°）。' }}
        </div>
      </div>
    </div>
  </section>
</template>
