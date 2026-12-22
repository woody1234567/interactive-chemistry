<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  calcStrongAcidStrongBasePH,
  calcWeakAcidStrongBasePH,
  calcWeakBaseStrongAcidPH
} from '~/utils/ch17Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

type TitrationMode = 'strong-acid' | 'weak-acid' | 'weak-base'

const mode = ref<TitrationMode>('weak-acid')
const titrantVol = ref(25.0) // mL added (0..80, equivalence at 50 mL for 50 mL 0.100 M analyte + 0.100 M titrant)
const weakPKa = ref(4.74) // adjustable for weak acid mode (2..8)

const modeTabs = [
  { label: '強酸＋強鹼 (HCl + NaOH)', value: 'strong-acid' },
  { label: '弱酸＋強鹼 (HA + NaOH)', value: 'weak-acid' },
  { label: '弱鹼＋強酸 (NH₃ + HCl)', value: 'weak-base' }
]

const weakKa = computed(() => Math.pow(10, -weakPKa.value))

function getPHAt(v: number): number {
  if (mode.value === 'strong-acid') {
    return calcStrongAcidStrongBasePH(50, 0.1, v, 0.1)
  }
  if (mode.value === 'weak-acid') {
    return calcWeakAcidStrongBasePH(50, 0.1, weakKa.value, v, 0.1)
  }
  return calcWeakBaseStrongAcidPH(50, 0.1, 1.8e-5, v, 0.1)
}

const currentPH = computed(() => getPHAt(titrantVol.value))
const eqPointPH = computed(() => getPHAt(50))

// SVG coordinates: x = 44..396 for V = 0..80 mL; y = 18..208 for pH = 14..0
const vToX = (v: number) => 44 + (v / 80) * 352
const phToY = (ph: number) => 208 - (Math.min(14, Math.max(0, ph)) / 14) * 190

const curvePath = computed(() => {
  const vols: number[] = []
  for (let v = 0; v <= 80; v += 2) vols.push(v)
  for (const v of [48.5, 49, 49.5, 49.8, 50, 50.2, 50.5, 51, 51.5]) vols.push(v)
  const unique = Array.from(new Set(vols)).sort((a, b) => a - b)
  return unique
    .map((v, i) => `${i === 0 ? 'M' : 'L'} ${vToX(v).toFixed(1)} ${phToY(getPHAt(v)).toFixed(1)}`)
    .join(' ')
})

// Reference strong acid curve when viewing weak acid mode
const strongRefPath = computed(() => {
  if (mode.value !== 'weak-acid') return ''
  const vols: number[] = []
  for (let v = 0; v <= 80; v += 2) vols.push(v)
  for (const v of [49, 49.5, 50, 50.5, 51]) vols.push(v)
  const unique = Array.from(new Set(vols)).sort((a, b) => a - b)
  return unique
    .map((v, i) => `${i === 0 ? 'M' : 'L'} ${vToX(v).toFixed(1)} ${phToY(calcStrongAcidStrongBasePH(50, 0.1, v, 0.1)).toFixed(1)}`)
    .join(' ')
})

const regionInfo = computed(() => {
  const v = titrantVol.value
  if (v === 0) {
    return {
      stage: '1. 初始點（加入 0 mL）',
      desc:
        mode.value === 'strong-acid'
          ? '燒杯內僅含 0.100 M 強酸 HCl，完全解離，pH = 1.00。'
          : mode.value === 'weak-acid'
            ? `燒杯內僅含 0.100 M 弱酸 HA（pKa = ${weakPKa.value.toFixed(2)}），由 Ka 決定初始 pH（高於同濃度強酸）。`
            : '燒杯內僅含 0.100 M 弱鹼 NH₃，由 Kb 決定初始鹼性 pH。'
    }
  }
  if (v < 50) {
    if (mode.value === 'weak-acid' && Math.abs(v - 25) <= 1) {
      return {
        stage: '2. 半當量點（Half-Equivalence Point, 25 mL）',
        desc: `一半的 HA 已轉成共軛鹼 A⁻，此時 [HA] = [A⁻]，因此 pH = pKa = ${weakPKa.value.toFixed(2)}！這是實驗上從滴定曲線直接讀出 pKa 的黃金位置。`
      }
    }
    return {
      stage: '2. 當量點前區間（0 < V < 50 mL）',
      desc:
        mode.value === 'strong-acid'
          ? '部分 H⁺ 被 OH⁻ 中和成水，由剩餘未中和的強酸濃度決定 pH。'
          : mode.value === 'weak-acid'
            ? '加入的 OH⁻ 將部分 HA 轉成 A⁻，溶液中同時共存 HA 與 A⁻，形成「緩衝區（Buffer Region）」，pH 緩慢上升。'
            : '加入的 H⁺ 將部分 NH₃ 轉成 NH₄⁺，形成 NH₃/NH₄⁺ 緩衝區，pH 緩慢下降。'
    }
  }
  if (Math.abs(v - 50) < 0.05) {
    return {
      stage: '3. 當量點（Equivalence Point, 50.0 mL）',
      desc:
        mode.value === 'strong-acid'
          ? '酸與鹼莫耳數完全相等，只剩中性鹽 NaCl，當量點 pH 恰好為 7.00。'
          : mode.value === 'weak-acid'
            ? `弱酸全數轉為共軛鹼 A⁻，因為 A⁻ 會與水發生水解產生 OH⁻，當量點 pH = ${eqPointPH.value.toFixed(2)}（必大於 7）！`
            : `弱鹼全數轉為共軛酸 NH₄⁺，因為 NH₄⁺ 會水解產生 H⁺，當量點 pH = ${eqPointPH.value.toFixed(2)}（必小於 7）！`
    }
  }
  return {
    stage: '4. 當量點後區間（V > 50 mL）',
    desc:
      mode.value === 'weak-base'
        ? '已無弱鹼可反應，由過量的強酸 HCl 直接主導溶液 pH。'
        : '已無酸可反應，由過量的強鹼 NaOH 直接主導 pH——因此弱酸與強酸曲線在當量點後完全重合！'
  }
})

// Simple particle count model (total 8 analyte-derived particles + excess titrant)
const particleCounts = computed(() => {
  const frac = Math.min(1, titrantVol.value / 50)
  const converted = Math.round(frac * 8)
  const remaining = 8 - converted
  const excess = titrantVol.value > 50 ? Math.min(4, Math.ceil((titrantVol.value - 50) / 8)) : 0
  return { remaining, converted, excess }
})

function switchMode(val: string | number) {
  mode.value = String(val) as TitrationMode
  titrantVol.value = mode.value === 'weak-acid' ? 25.0 : 50.0
  emit('complete')
}

function resetDefaults() {
  mode.value = 'weak-acid'
  titrantVol.value = 25.0
  weakPKa.value = 4.74
}
</script>

<template>
  <section
    id="sec-titration"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 酸鹼滴定曲線（Acid–Base Titration Curves）
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          強弱酸鹼滴定曲線模擬器：拆解四大區間與半當量點秘密
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        @click="resetDefaults"
      >
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 為什麼滴定曲線能透露未知酸的身分證？
      </div>
      「滴定（Titration）」源自十六世紀法國檢驗金幣純度的方法。在酸鹼滴定中，我們將已知濃度的滴定劑（Titrant）逐滴滴入未知溶液中並監測 pH，繪出的就是 <strong>pH 滴定曲線</strong>。你不僅能從突躍處的<strong>當量點（Equivalence Point）</strong>反推濃度，還能從弱酸曲線的「半當量點」直接讀出該弱酸的 <strong>pK<sub>a</sub></strong>！試著滑動下方體積，觀察強酸與弱酸曲線為何長得截然不同。
    </div>

    <div class="mt-4">
      <UTabs
        :items="modeTabs"
        :model-value="mode"
        color="primary"
        @update:model-value="switchMode"
      />
    </div>

    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <!-- Controls -->
      <div class="lg:col-span-5 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/40 p-4 space-y-4">
          <div class="text-xs text-slate-600 dark:text-stone-400">
            待測液：<strong>50.0 mL 的 0.100 M {{ mode === 'strong-acid' ? 'HCl' : mode === 'weak-acid' ? '弱酸 HA' : 'NH₃' }}</strong>；滴定劑：<strong>0.100 M {{ mode === 'weak-base' ? 'HCl' : 'NaOH' }}</strong>
          </div>

          <div class="space-y-1.5">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <label class="font-medium text-slate-700 dark:text-stone-300">
                加入 {{ mode === 'weak-base' ? 'HCl' : 'NaOH' }} 體積
              </label>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ titrantVol.toFixed(1) }} mL</span>
            </div>
            <input
              v-model.number="titrantVol"
              type="range"
              min="0"
              max="80"
              step="0.5"
              class="chem-slider"
              @input="emit('complete')"
            >
            <div class="flex flex-wrap gap-1.5 pt-1">
              <UButton size="xs" variant="soft" color="neutral" @click="titrantVol = 0; emit('complete')">0 mL</UButton>
              <UButton size="xs" variant="soft" color="primary" @click="titrantVol = 25; emit('complete')">25 mL (半當量)</UButton>
              <UButton size="xs" variant="soft" color="neutral" @click="titrantVol = 49; emit('complete')">49 mL</UButton>
              <UButton size="xs" variant="soft" color="warning" @click="titrantVol = 50; emit('complete')">50 mL (當量點)</UButton>
              <UButton size="xs" variant="soft" color="neutral" @click="titrantVol = 51; emit('complete')">51 mL</UButton>
            </div>
          </div>

          <div v-if="mode === 'weak-acid'" class="space-y-1.5 pt-2 border-t border-stone-200 dark:border-stone-700">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <label class="font-medium text-slate-700 dark:text-stone-300">調整弱酸強度 pK<sub>a</sub>（數值越大越弱）</label>
              <span class="font-mono font-semibold text-amber-700 dark:text-amber-300">pKa = {{ weakPKa.toFixed(2) }}</span>
            </div>
            <input
              v-model.number="weakPKa"
              type="range"
              min="2.0"
              max="8.0"
              step="0.1"
              class="chem-slider-amber"
              @input="emit('complete')"
            >
            <div class="text-xs text-slate-500 dark:text-stone-400">
              觀察：酸越弱（pKa 越大），初始 pH 越高、當量點 pH 越高、突躍幅度越小！
            </div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/35 p-3">
            <div class="text-xs text-teal-800 dark:text-teal-300">目前溶液 pH</div>
            <div class="mt-1 text-2xl font-bold font-mono text-teal-800 dark:text-teal-200">
              {{ currentPH.toFixed(2) }}
            </div>
          </div>
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">當量點 pH（50 mL）</div>
            <div class="mt-1 text-2xl font-bold font-mono text-slate-900 dark:text-stone-100">
              {{ eqPointPH.toFixed(2) }}
            </div>
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 space-y-1.5">
          <div class="text-xs font-bold text-teal-700 dark:text-teal-400">{{ regionInfo.stage }}</div>
          <p class="text-xs leading-relaxed text-slate-700 dark:text-stone-300">{{ regionInfo.desc }}</p>
        </div>
      </div>

      <!-- SVG Chart + Micro Particle View -->
      <div class="lg:col-span-7 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-700 dark:text-stone-300 mb-2">
            <span>即時 pH 滴定曲線</span>
            <span v-if="mode === 'weak-acid'" class="text-slate-500 dark:text-stone-400 font-normal">
              虛線為同濃度強酸參考曲線
            </span>
          </div>
          <svg
            viewBox="0 0 420 240"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="酸鹼滴定pH曲線圖"
          >
            <!-- Horizontal grid -->
            <g v-for="phTick in [0, 2, 4, 6, 7, 8, 10, 12, 14]" :key="phTick">
              <line
                x1="44"
                :y1="phToY(phTick)"
                x2="396"
                :y2="phToY(phTick)"
                :stroke="phTick === 7 ? 'var(--chem-svg-muted-slate)' : 'var(--chem-svg-grid)'"
                :stroke-dasharray="phTick === 7 ? '4 3' : undefined"
              />
              <text
                v-if="phTick % 2 === 0"
                x="36"
                :y="phToY(phTick) + 4"
                text-anchor="end"
                font-size="11"
                fill="var(--chem-svg-muted)"
              >
                {{ phTick }}
              </text>
            </g>

            <!-- Vertical grid & equivalence line -->
            <g v-for="vTick in [0, 10, 20, 30, 40, 50, 60, 70, 80]" :key="vTick">
              <line
                :x1="vToX(vTick)"
                y1="18"
                :x2="vToX(vTick)"
                y2="208"
                :stroke="vTick === 50 ? '#e11d48' : 'var(--chem-svg-grid)'"
                :stroke-dasharray="vTick === 50 ? '4 3' : undefined"
              />
              <text
                x="0"
                y="0"
                :transform="`translate(${vToX(vTick)}, 224)`"
                text-anchor="middle"
                font-size="11"
                :fill="vTick === 50 ? 'var(--chem-svg-rose-text)' : 'var(--chem-svg-muted)'"
                :font-weight="vTick === 50 ? '700' : '400'"
              >
                {{ vTick }}
              </text>
            </g>

            <!-- Axes -->
            <line x1="44" y1="18" x2="44" y2="208" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <line x1="44" y1="208" x2="396" y2="208" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <text x="14" y="114" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--chem-svg-text)" transform="rotate(-90 14 114)">pH</text>
            <text x="220" y="238" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
              加入 {{ mode === 'weak-base' ? 'HCl' : 'NaOH' }} 體積 (mL)
            </text>

            <!-- Strong acid reference curve -->
            <path
              v-if="strongRefPath"
              :d="strongRefPath"
              fill="none"
              stroke="var(--chem-svg-muted-slate)"
              stroke-width="1.5"
              stroke-dasharray="5 4"
              opacity="0.7"
            />

            <!-- Main titration curve -->
            <path
              :d="curvePath"
              fill="none"
              stroke="#0d9488"
              stroke-width="2.75"
              stroke-linecap="round"
            />

            <!-- Half-equivalence marker (weak acid) -->
            <g v-if="mode === 'weak-acid'">
              <circle
                :cx="vToX(25)"
                :cy="phToY(weakPKa)"
                r="4.5"
                fill="#f59e0b"
                stroke="var(--chem-svg-point-stroke)"
                stroke-width="1.5"
              />
              <text
                :x="vToX(25) - 6"
                :y="phToY(weakPKa) - 8"
                text-anchor="end"
                font-size="11"
                font-weight="700"
                fill="var(--chem-svg-amber-text)"
              >
                pH = pKa
              </text>
            </g>

            <!-- Equivalence point marker -->
            <circle
              :cx="vToX(50)"
              :cy="phToY(eqPointPH)"
              r="5"
              fill="#e11d48"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="1.5"
            />

            <!-- Active current point -->
            <circle
              :cx="vToX(titrantVol)"
              :cy="phToY(currentPH)"
              r="6.5"
              fill="#0f766e"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="2"
            />
          </svg>
        </div>

        <!-- Micro particle box -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-700 dark:text-stone-300 mb-2">
            <span>燒杯內主要微觀粒子快照（省略水分子與旁觀離子）</span>
            <span class="font-mono text-teal-700 dark:text-teal-300">V = {{ titrantVol.toFixed(1) }} mL</span>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <span
              v-for="i in particleCounts.remaining"
              :key="'rem-' + i"
              class="inline-flex items-center justify-center rounded-full px-2.5 py-1 text-xs font-mono font-bold bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-200 border border-rose-300 dark:border-rose-800"
            >
              {{ mode === 'strong-acid' ? 'H⁺' : mode === 'weak-acid' ? 'HA' : 'NH₃' }}
            </span>
            <span
              v-for="i in particleCounts.converted"
              :key="'conv-' + i"
              class="inline-flex items-center justify-center rounded-full px-2.5 py-1 text-xs font-mono font-bold bg-teal-100 text-teal-800 dark:bg-teal-950/60 dark:text-teal-200 border border-teal-300 dark:border-teal-800"
            >
              {{ mode === 'strong-acid' ? 'H₂O' : mode === 'weak-acid' ? 'A⁻' : 'NH₄⁺' }}
            </span>
            <span
              v-for="i in particleCounts.excess"
              :key="'exc-' + i"
              class="inline-flex items-center justify-center rounded-full px-2.5 py-1 text-xs font-mono font-bold bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-200 border border-amber-300 dark:border-amber-800"
            >
              過量 {{ mode === 'weak-base' ? 'H⁺' : 'OH⁻' }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
