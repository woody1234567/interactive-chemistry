<script setup lang="ts">
import { AROMATIC_HYDROGENATION, mapLinear } from '~/utils/ch24Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedIso = ref<'ortho' | 'meta' | 'para'>('meta')
const selectedRxn = ref<'nitration' | 'bromination' | 'friedel'>('nitration')
const interacted = ref(false)

const isomerInfo = {
  ortho: { label: 'ortho- (1,2-二硝基苯)', mpC: 118, secondPos: { x: 256, y: 74 }, note: '兩取代基相鄰，空間較擁擠。' },
  meta: { label: 'meta- (1,3-二硝基苯)', mpC: 90, secondPos: { x: 256, y: 126 }, note: '苯環硝化的主要雙取代產物。' },
  para: { label: 'para- (1,4-二硝基苯)', mpC: 174, secondPos: { x: 210, y: 152 }, note: '分子對稱性最高，晶格堆積最緊密，熔點最高。' }
}

const rxnInfo = {
  nitration: { title: '硝化反應', eq: 'C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O', cat: 'H₂SO₄ 催化加熱' },
  bromination: { title: '溴化取代', eq: 'C₆H₆ + Br₂ → C₆H₅Br + HBr', cat: 'FeBr₃ 催化劑' },
  friedel: { title: 'Friedel–Crafts 烷基化', eq: 'C₆H₆ + CH₃CH₂Cl → C₆H₅CH₂CH₃ + HCl', cat: 'AlCl₃ 催化劑' }
}

const bars = [
  { label: '環己烯 (1 雙鍵)', kj: AROMATIC_HYDROGENATION.cyclohexeneKj, color: '#64748b' },
  { label: '1,4-環己二烯 (2 雙鍵)', kj: AROMATIC_HYDROGENATION.cyclohexadieneKj, color: '#0d9488' },
  { label: '真實苯環 (C₆H₆)', kj: AROMATIC_HYDROGENATION.benzeneActualKj, color: '#059669' },
  { label: '假想環己三烯 (3×−118)', kj: AROMATIC_HYDROGENATION.hypotheticalTrieneKj, color: '#d97706' }
]

const currentIso = computed(() => isomerInfo[selectedIso.value])
const currentRxn = computed(() => rxnInfo[selectedRxn.value])

function markDone() {
  if (!interacted.value) {
    interacted.value = true
    emit('complete')
  }
}

function resetLab() {
  selectedIso.value = 'meta'
  selectedRxn.value = 'nitration'
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex flex-wrap items-center gap-2">
          <UBadge color="primary" variant="subtle" size="xs">24-4 互動實驗</UBadge>
          <h2 class="text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
            芳香烴共振穩定能與親電取代反應
          </h2>
        </div>
        <p class="mt-1 text-xs text-slate-600 sm:text-sm dark:text-stone-400">
          Delocalized π Electrons, Resonance Energy &amp; Substitution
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

    <div class="rounded-xl border-l-4 border-teal-400 bg-teal-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-teal-950/35 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
        背景故事 · 為什麼苯環有三條「雙鍵」，卻不肯讓溴水褪色？
      </div>
      照路易斯結構看，苯（C₆H₆）像是含三個雙鍵的六元環；但它卻比一般烯類安定得多，寧可把環上的氫「換掉」（取代反應），也不輕易把雙鍵「打開」（加成反應）。透過氫化放熱實驗，我們可以親眼量出這份多出來的能量——<strong>146 kJ/mol 的共振穩定能</strong>。
    </div>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <!-- Resonance Energy Comparison SVG -->
      <div class="min-w-0 lg:col-span-7 space-y-4">
        <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 dark:border-stone-800 dark:bg-stone-800/40">
          <div class="mb-2 text-xs font-semibold text-slate-700 dark:text-stone-200">
            氫化放熱焓比較（ΔH° kJ/mol，轉化為環己烷）
          </div>
          <svg
            viewBox="0 0 400 185"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="苯環氫化焓與共振穩定能長條圖"
          >
            <g v-for="(bar, idx) in bars" :key="bar.label">
              <text x="8" :y="34 + idx * 36" class="fill-slate-700 dark:fill-stone-300" font-size="10.5" font-weight="600">
                {{ bar.label }}
              </text>
              <rect
                x="148"
                :y="20 + idx * 36"
                :width="mapLinear(Math.abs(bar.kj), 0, 380, 0, 210)"
                height="20"
                rx="5"
                :fill="bar.color"
                fill-opacity="0.85"
              />
              <text
                :x="154 + mapLinear(Math.abs(bar.kj), 0, 380, 0, 210)"
                :y="34 + idx * 36"
                class="fill-slate-800 dark:fill-stone-100"
                font-size="10.5"
                font-weight="700"
              >{{ bar.kj }}</text>
            </g>
            <!-- Highlight 146 kJ/mol resonance gap -->
            <line :x1="148 + mapLinear(208, 0, 380, 0, 210)" y1="108" :x2="148 + mapLinear(354, 0, 380, 0, 210)" y2="108" stroke="#e11d48" stroke-width="2" stroke-dasharray="4 3" />
            <text
              :x="148 + mapLinear(281, 0, 380, 0, 210)"
              y="174"
              text-anchor="middle"
              class="fill-rose-700 dark:fill-rose-300"
              font-size="11"
              font-weight="700"
            >共振穩定能差值 = 146 kJ/mol</text>
          </svg>
        </div>

        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/50 space-y-3">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
            芳香親電取代反應類型
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="(rxn, key) in rxnInfo"
              :key="key"
              size="xs"
              :color="selectedRxn === key ? 'primary' : 'neutral'"
              :variant="selectedRxn === key ? 'solid' : 'outline'"
              @click="selectedRxn = key; markDone()"
            >
              {{ rxn.title }}
            </UButton>
          </div>
          <div class="rounded-lg border border-stone-200 bg-white p-3 dark:border-stone-700 dark:bg-stone-900">
            <div class="font-mono text-xs sm:text-sm font-bold text-teal-800 dark:text-teal-300">{{ currentRxn.eq }}</div>
            <div class="mt-1 text-xs text-amber-700 dark:text-amber-300">催化條件：{{ currentRxn.cat }}</div>
          </div>
        </div>
      </div>

      <!-- ortho / meta / para Interactive Benzene Ring -->
      <div class="min-w-0 lg:col-span-5 space-y-4">
        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/50 space-y-3">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
            切換二硝基苯位置異構物（o / m / p）
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="k in (['ortho', 'meta', 'para'] as const)"
              :key="k"
              size="xs"
              :color="selectedIso === k ? 'secondary' : 'neutral'"
              :variant="selectedIso === k ? 'solid' : 'outline'"
              @click="selectedIso = k; markDone()"
            >
              {{ k }}
            </UButton>
          </div>
          <svg
            viewBox="0 0 380 185"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="苯環鄰間對二硝基苯位置異構物"
          >
            <!-- Hexagon centered at (210, 100), radius 52 -->
            <polygon
              points="210,48 256,74 256,126 210,152 164,126 164,74"
              fill="var(--chem-svg-area-teal)"
              fill-opacity="0.35"
              stroke="var(--chem-svg-axis)"
              stroke-width="2.5"
            />
            <circle cx="210" cy="100" r="30" fill="none" stroke="#0d9488" stroke-width="2" stroke-dasharray="6 4" />
            <!-- Fixed NO2 at C1 -->
            <line x1="210" y1="48" x2="210" y2="26" stroke="#d97706" stroke-width="2.5" />
            <text x="210" y="19" text-anchor="middle" class="fill-amber-700 dark:fill-amber-300" font-size="12" font-weight="700">NO₂ (1)</text>
            <!-- Second NO2 -->
            <circle :cx="currentIso.secondPos.x" :cy="currentIso.secondPos.y" r="9" fill="#e11d48" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
            <text
              :x="currentIso.secondPos.x + (selectedIso === 'para' ? 0 : 28)"
              :y="currentIso.secondPos.y + (selectedIso === 'para' ? 24 : 4)"
              text-anchor="middle"
              class="fill-rose-700 dark:fill-rose-300"
              font-size="11.5"
              font-weight="700"
            >NO₂</text>
            <text x="24" y="64" class="fill-slate-700 dark:fill-stone-200" font-size="11.5" font-weight="700">熔點</text>
            <text x="24" y="90" class="fill-teal-700 dark:fill-teal-300" font-size="22" font-weight="800">{{ currentIso.mpC }}°C</text>
          </svg>
          <div class="text-xs text-slate-600 dark:text-stone-300">
            <strong>{{ currentIso.label }}</strong>：{{ currentIso.note }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
