<script setup lang="ts">
import { mapLinear, piBondRotationBarrierKj } from '~/utils/ch24Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const rotationAngle = ref(0)
const selectedReaction = ref<'br2' | 'h2' | 'hbr' | 'h2o'>('hbr')
const interacted = ref(false)

const barrierKj = computed(() => piBondRotationBarrierKj(rotationAngle.value))

const anglePts = computed(() => {
  const pts: string[] = []
  for (let a = 0; a <= 180; a += 5) {
    const x = mapLinear(a, 0, 180, 46, 354)
    const y = mapLinear(piBondRotationBarrierKj(a), 0, 270, 146, 22)
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`)
  }
  return pts.join(' ')
})

const curX = computed(() => mapLinear(rotationAngle.value, 0, 180, 46, 354))
const curY = computed(() => mapLinear(barrierKj.value, 0, 270, 146, 22))

const reactionCatalog = {
  br2: {
    label: 'Br₂ 溴化檢驗',
    eq: 'CH₂=CH₂ + Br₂ → BrCH₂–CH₂Br',
    cond: '室溫、不需催化劑',
    note: '紅棕色溴水迅速褪色，常用來區別烯類與飽和烷類或芳香烴。'
  },
  h2: {
    label: 'H₂ 氫化反應',
    eq: 'CH₃CH=CHCH₃ + H₂ → CH₃CH₂CH₂CH₃',
    cond: 'Ni 催化劑、約 500°C',
    note: '因 H–H 鍵能高，需金屬觸媒協助斷鍵，將不飽和烯轉為飽和烷。'
  },
  hbr: {
    label: 'HBr 兩步加成',
    eq: 'CH₃CH=CHCH₃ + HBr → CH₃CH(Br)CH₂CH₃',
    cond: '第一步慢（決定速率），總反應為二級',
    note: '先質子化產生碳陽離子中間體，再由 Br⁻ 快速進攻形成 C–Br 鍵。'
  },
  h2o: {
    label: 'H₂O 水合製醇',
    eq: 'CH₂=CH₂ + H₂O → CH₃CH₂OH',
    cond: 'H₂SO₄ 強酸催化',
    note: '工業上直接以乙烯加水合成乙醇的核心反應。'
  }
}

const activeRxn = computed(() => reactionCatalog[selectedReaction.value])

const stateLabel = computed(() => {
  if (rotationAngle.value < 20) return 'cis-順式（p 軌域完全重疊，穩定）'
  if (rotationAngle.value > 160) return 'trans-反式（重新形成 π 鍵，穩定）'
  if (rotationAngle.value >= 75 && rotationAngle.value <= 105) return '90° 過渡區（π 鍵完全破壞，能障最高！）'
  return '扭轉中（p 軌域重疊減弱，能量上升）'
})

function markDone() {
  if (!interacted.value) {
    interacted.value = true
    emit('complete')
  }
}

function resetLab() {
  rotationAngle.value = 0
  selectedReaction.value = 'hbr'
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex flex-wrap items-center gap-2">
          <UBadge color="primary" variant="subtle" size="xs">24-3 互動實驗</UBadge>
          <h2 class="text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
            烯炔不飽和鍵：順反旋轉能障與加成機構
          </h2>
        </div>
        <p class="mt-1 text-xs text-slate-600 sm:text-sm dark:text-stone-400">
          π-Bond Rotation Barrier, cis–trans Isomerism &amp; Addition Reactions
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
        背景故事 · 為什麼雙鍵不能隨便轉動，而且特別愛「吃進」新原子？
      </div>
      讓香蕉催熟的乙烯（CH₂=CH₂）與氣焊高溫火焰的乙炔（HC≡CH）都含有電子密度極高的 π 鍵。相較於可以自由旋轉的單鍵，雙鍵一旦扭轉 90° 就得撕裂 π 鍵（約需 250 kJ/mol），因此鎖定了 <em>cis</em> 與 <em>trans</em> 兩種異構物；同時，較脆弱的 π 鍵也成為加成反應的絕佳破口。
    </div>

    <!-- Rotation Barrier Lab -->
    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <div class="min-w-0 lg:col-span-5 space-y-4">
        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/50 space-y-3">
          <div class="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-stone-200">
            <span>拖曳扭轉 C=C 雙鍵角度</span>
            <span class="text-teal-700 dark:text-teal-300">{{ rotationAngle }}°</span>
          </div>
          <USlider
            v-model="rotationAngle"
            :min="0"
            :max="180"
            :step="5"
            color="primary"
            @update:model-value="markDone"
          />
          <div class="grid grid-cols-2 gap-2.5">
            <div class="rounded-lg border border-stone-200 bg-white p-2.5 dark:border-stone-700 dark:bg-stone-900">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">破壞 π 鍵所需能障</div>
              <div class="text-lg font-extrabold text-rose-700 dark:text-rose-300">
                {{ barrierKj.toFixed(0) }} kJ/mol
              </div>
            </div>
            <div class="rounded-lg border border-stone-200 bg-white p-2.5 dark:border-stone-700 dark:bg-stone-900">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">p 軌域重疊程度</div>
              <div class="text-lg font-extrabold text-teal-700 dark:text-teal-300">
                {{ (Math.abs(Math.cos((rotationAngle * Math.PI) / 180)) * 100).toFixed(0) }}%
              </div>
            </div>
          </div>
          <div class="text-xs font-medium text-slate-700 dark:text-stone-300">
            目前狀態：{{ stateLabel }}
          </div>
        </div>

        <!-- Addition reaction switcher -->
        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/50 space-y-3">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
            選擇典型加成反應
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="(item, key) in reactionCatalog"
              :key="key"
              size="xs"
              :color="selectedReaction === key ? 'primary' : 'neutral'"
              :variant="selectedReaction === key ? 'solid' : 'outline'"
              @click="selectedReaction = key; markDone()"
            >
              {{ item.label }}
            </UButton>
          </div>
          <div class="rounded-lg border border-stone-200 bg-white p-3 dark:border-stone-700 dark:bg-stone-900 space-y-1">
            <div class="font-mono text-xs sm:text-sm font-bold text-teal-800 dark:text-teal-300">
              {{ activeRxn.eq }}
            </div>
            <div class="text-[11px] font-semibold text-amber-700 dark:text-amber-300">
              條件：{{ activeRxn.cond }}
            </div>
            <div class="text-xs text-slate-600 dark:text-stone-300">{{ activeRxn.note }}</div>
          </div>
        </div>
      </div>

      <!-- SVGs -->
      <div class="min-w-0 lg:col-span-7 space-y-4">
        <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 dark:border-stone-800 dark:bg-stone-800/40">
          <div class="mb-2 text-xs font-semibold text-slate-700 dark:text-stone-200">
            C=C 旋轉能障曲線（cis 0° → 90° 斷鍵 → trans 180°）
          </div>
          <svg
            viewBox="0 0 380 175"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="烯類雙鍵旋轉能障曲線圖"
          >
            <line x1="46" y1="146" x2="354" y2="146" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line x1="46" y1="22" x2="46" y2="146" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line x1="46" :y1="mapLinear(250, 0, 270, 146, 22)" x2="354" :y2="mapLinear(250, 0, 270, 146, 22)" stroke="var(--chem-svg-grid)" stroke-dasharray="4 3" />
            <text x="40" :y="mapLinear(250, 0, 270, 146, 22) + 4" text-anchor="end" class="fill-rose-700 dark:fill-rose-300" font-size="10">250</text>
            <text x="40" y="149" text-anchor="end" class="fill-slate-600 dark:fill-stone-400" font-size="10">0</text>
            <text x="46" y="162" text-anchor="middle" class="fill-slate-600 dark:fill-stone-400" font-size="10">0° (cis)</text>
            <text x="200" y="162" text-anchor="middle" class="fill-slate-600 dark:fill-stone-400" font-size="10">90° (斷裂)</text>
            <text x="354" y="162" text-anchor="middle" class="fill-slate-600 dark:fill-stone-400" font-size="10">180° (trans)</text>
            <polyline :points="anglePts" fill="none" stroke="#e11d48" stroke-width="2.5" />
            <line :x1="curX" y1="146" :x2="curX" :y2="curY" stroke="#0d9488" stroke-dasharray="4 3" stroke-width="1.2" />
            <circle :cx="curX" :cy="curY" r="6" fill="#0d9488" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
          </svg>
        </div>

        <!-- Two-step HBr Addition Energy Profile -->
        <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 dark:border-stone-800 dark:bg-stone-800/40">
          <div class="mb-2 text-xs font-semibold text-slate-700 dark:text-stone-200">
            兩步驟加成機構能量剖面（but-2-ene + HBr）
          </div>
          <svg
            viewBox="0 0 380 155"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="HBr加成反應兩步驟能量剖面圖"
          >
            <line x1="36" y1="132" x2="360" y2="132" stroke="var(--chem-svg-axis)" stroke-width="1.4" />
            <line x1="36" y1="18" x2="36" y2="132" stroke="var(--chem-svg-axis)" stroke-width="1.4" />
            <path
              d="M 48,88 C 82,88 100,26 135,26 C 165,26 178,74 205,74 C 228,74 242,48 265,48 C 292,48 308,112 346,112"
              fill="none"
              stroke="#0d9488"
              stroke-width="2.6"
            />
            <circle cx="135" cy="26" r="4.5" fill="#e11d48" />
            <circle cx="205" cy="74" r="4.5" fill="#d97706" />
            <circle cx="265" cy="48" r="4.5" fill="#0d9488" />
            <text x="135" y="16" text-anchor="middle" class="fill-rose-700 dark:fill-rose-300" font-size="10" font-weight="700">TS₁ (慢/決定速率)</text>
            <text x="205" y="92" text-anchor="middle" class="fill-amber-700 dark:fill-amber-300" font-size="10" font-weight="700">碳陽離子中間體</text>
            <text x="275" y="39" text-anchor="middle" class="fill-teal-700 dark:fill-teal-300" font-size="10" font-weight="700">TS₂ (快)</text>
            <text x="68" y="106" text-anchor="middle" class="fill-slate-600 dark:fill-stone-400" font-size="10">反應物</text>
            <text x="330" y="125" text-anchor="middle" class="fill-slate-600 dark:fill-stone-400" font-size="10">產物</text>
            <text x="200" y="148" text-anchor="middle" class="fill-slate-600 dark:fill-stone-400" font-size="10">反應路徑 (Reaction Pathway)</text>
          </svg>
        </div>
      </div>
    </div>
  </section>
</template>
