<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  SODIUM_ACETATE_POINTS,
  evaluateSaturationState,
  interpolateCurve
} from '~/utils/ch13Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const tempC = ref<number>(20)
const addedMassG = ref<number>(170)
const seeded = ref<boolean>(false)

const solubilityAtTemp = computed(() => interpolateCurve(SODIUM_ACETATE_POINTS, tempC.value))

const evalResult = computed(() =>
  evaluateSaturationState(addedMassG.value, solubilityAtTemp.value, 100, seeded.value)
)

const stateMeta = computed(() => {
  if (evalResult.value.state === 'unsaturated') {
    return {
      label: '未飽和溶液（Unsaturated）',
      color: 'primary' as const,
      desc: `目前仍有額外溶解空間，尚可再溶解約 ${evalResult.value.remainingCapacityG} g 醋酸鈉。溶解速率大於結晶速率。`
    }
  }
  if (evalResult.value.state === 'supersaturated') {
    return {
      label: '過飽和溶液（Supersaturated · 不穩定）',
      color: 'warning' as const,
      desc: `溶解量（${evalResult.value.addedMassG} g）遠超過 ${tempC.value} °C 平衡溶解度（${evalResult.value.solubilityLimitG} g），處於亞穩定狀態。點擊「投入晶種」觀察瞬間結晶！`
    }
  }
  return {
    label: '飽和溶液（Saturated · 動態平衡）',
    color: 'success' as const,
    desc:
      evalResult.value.precipitatedMassG > 0
        ? `晶種觸發過量溶質瞬間結晶！共有 ${evalResult.value.precipitatedMassG} g 析出為固體，上層溶液穩定在 ${evalResult.value.dissolvedAfterSeedG} g / 100 g 水，溶解速率 ＝ 結晶速率。`
        : `溶液已達該溫度最大溶解度（${evalResult.value.solubilityLimitG} g / 100 g 水），溶解速率 ＝ 結晶速率。`
  }
})

function triggerSeed() {
  seeded.value = true
  emit('complete')
}

function loadScenario(mode: 'unsat' | 'sat' | 'supersat') {
  seeded.value = false
  if (mode === 'unsat') {
    tempC.value = 20
    addedMassG.value = 25
  } else if (mode === 'sat') {
    tempC.value = 20
    addedMassG.value = 46
  } else {
    tempC.value = 20
    addedMassG.value = 170
  }
  emit('complete')
}

function onControlChange() {
  if (addedMassG.value <= solubilityAtTemp.value) {
    seeded.value = false
  }
  emit('complete')
}

// Visual crystal pile height in SVG beaker
const crystalHeightPx = computed(() => {
  if (evalResult.value.precipitatedMassG <= 0) return 0
  return Math.min(68, Math.max(12, evalResult.value.precipitatedMassG * 0.48))
})

const dissolvedDotsCount = computed(() => {
  const effective = seeded.value ? evalResult.value.dissolvedAfterSeedG : evalResult.value.dissolvedBeforeSeedG
  return Math.min(28, Math.max(4, Math.round(effective / 6)))
})

// Deterministic particle positions in beaker
const particleCoords = Array.from({ length: 28 }, (_, i) => ({
  x: 68 + ((i * 37) % 144),
  y: 66 + ((i * 29) % 86)
}))
</script>

<template>
  <section
    id="sec-saturation-equilibrium"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          核心概念 · 飽和與溶解平衡
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          動態溶解平衡與過飽和結晶模擬
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        @click="loadScenario('supersat')"
      >
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 鹽田曬鹽與「一折就結冰」的可重複暖暖包
      </div>
      沿海鹽田將海水引入淺池日曬蒸發，當水分減少使食鹽濃度超過極限時，雪白的鹽晶便開始析出；而市售可重複使用的透明液體暖暖包，則是把高溫溶解的大量醋酸鈉（CH<sub>3</sub>COONa）緩慢冷卻至室溫。即使溶質量早已超過平衡溶解度，只要沒有晶體模板，它仍能暫時保持清澈——直到輕輕投入一粒微小「晶種」或折彎金屬片，整袋液體便在幾秒內劇烈結晶！
    </div>

    <div class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-6 space-y-4 min-w-0">
        <div class="flex flex-wrap gap-2">
          <UButton size="xs" variant="soft" color="primary" @click="loadScenario('unsat')">
            未飽和範例（25 g / 20 °C）
          </UButton>
          <UButton size="xs" variant="soft" color="success" @click="loadScenario('sat')">
            剛飽和範例（46 g / 20 °C）
          </UButton>
          <UButton size="xs" variant="soft" color="warning" @click="loadScenario('supersat')">
            過飽和範例（170 g 冷卻至 20 °C）
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-4">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-700 dark:text-stone-300 mb-1">
              <span>溶液溫度 T（100 g 水中的醋酸鈉）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-400">{{ tempC }} °C</span>
            </div>
            <input
              v-model.number="tempC"
              type="range"
              min="0"
              max="100"
              step="5"
              class="chem-slider"
              @input="onControlChange"
            >
            <div class="text-xs text-slate-500 dark:text-stone-400 mt-1">
              此溫度平衡溶解度：<strong class="font-mono text-slate-800 dark:text-stone-200">{{ solubilityAtTemp }} g / 100 g H<sub>2</sub>O</strong>
            </div>
          </div>

          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-700 dark:text-stone-300 mb-1">
              <span>溶入醋酸鈉總質量</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-400">{{ addedMassG }} g</span>
            </div>
            <input
              v-model.number="addedMassG"
              type="range"
              min="10"
              max="170"
              step="2"
              class="chem-slider-amber"
              @input="onControlChange"
            >
          </div>

          <div class="flex flex-wrap items-center gap-2 pt-1">
            <UButton
              icon="i-lucide-sparkles"
              color="warning"
              :disabled="evalResult.state !== 'supersaturated'"
              @click="triggerSeed"
            >
              投入醋酸鈉晶種（Seed Crystal）
            </UButton>
            <UButton
              v-if="seeded"
              size="xs"
              variant="outline"
              color="neutral"
              @click="seeded = false"
            >
              重新加熱溶解
            </UButton>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-800/60 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">仍溶解於溶液中</div>
            <div class="text-lg font-bold font-mono text-teal-700 dark:text-teal-400">
              {{ seeded ? evalResult.dissolvedAfterSeedG : evalResult.dissolvedBeforeSeedG }} g
            </div>
          </div>
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-800/60 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">結晶析出固體量</div>
            <div class="text-lg font-bold font-mono text-amber-700 dark:text-amber-400">
              {{ evalResult.precipitatedMassG }} g
            </div>
          </div>
        </div>

        <UAlert
          :color="stateMeta.color"
          variant="soft"
          icon="i-lucide-scale"
          :title="stateMeta.label"
          :description="stateMeta.desc"
        />
      </div>

      <!-- SVG Beaker & Dynamic Equilibrium -->
      <div class="lg:col-span-6 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4 h-full flex flex-col justify-between">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-300 mb-2">
            燒杯微觀狀態：溶質 + 溶劑 ⇌ 溶液（溶解速率 vs. 結晶速率）
          </div>
          <svg viewBox="0 0 320 220" class="w-full h-auto max-w-full select-none" role="img" aria-label="飽和與過飽和結晶燒杯示意圖">
            <!-- Beaker liquid -->
            <rect
              x="54"
              y="52"
              width="172"
              height="136"
              rx="8"
              :fill="evalResult.state === 'supersaturated' ? 'var(--chem-svg-area-amber)' : 'var(--chem-svg-area-teal)'"
              opacity="0.65"
            />
            <!-- Beaker outline -->
            <path
              d="M 50 32 L 54 184 Q 54 190 62 190 L 218 190 Q 226 190 226 184 L 230 32"
              fill="none"
              stroke="var(--chem-svg-axis)"
              stroke-width="2.5"
              stroke-linecap="round"
            />
            <!-- Liquid meniscus -->
            <line x1="54" y1="52" x2="226" y2="52" stroke="#0d9488" stroke-width="2" />

            <!-- Dissolved solute particles -->
            <circle
              v-for="(pt, idx) in particleCoords.slice(0, dissolvedDotsCount)"
              :key="idx"
              :cx="pt.x"
              :cy="Math.min(pt.y, 178 - crystalHeightPx)"
              r="4.5"
              :fill="evalResult.state === 'supersaturated' ? '#d97706' : '#0d9488'"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="1"
            />

            <!-- Crystallized solid pile -->
            <g v-if="crystalHeightPx > 0">
              <path
                :d="`M 60 187 L ${90} ${187 - crystalHeightPx} L ${140} ${187 - crystalHeightPx * 0.85} L ${188} ${187 - crystalHeightPx * 0.95} L 220 187 Z`"
                fill="#f59e0b"
                opacity="0.9"
                stroke="#b45309"
                stroke-width="1.5"
              />
              <text x="140" :y="182 - crystalHeightPx * 0.35" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">
                析出晶體 {{ evalResult.precipitatedMassG }} g
              </text>
            </g>

            <!-- Seed crystal cue when supersaturated -->
            <g v-if="evalResult.state === 'supersaturated'">
              <polygon points="140,14 146,24 140,34 134,24" fill="#f59e0b" stroke="#b45309" stroke-width="1.2" />
              <text x="154" y="27" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">
                等待晶種觸發！
              </text>
            </g>

            <!-- Dynamic Equilibrium Arrows on right -->
            <g transform="translate(244, 72)">
              <text x="32" y="0" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">
                微觀速率
              </text>
              <line x1="6" y1="22" x2="58" y2="22" stroke="#0d9488" stroke-width="2.5" />
              <polygon points="62,22 54,17 54,27" fill="#0d9488" />
              <text x="32" y="16" text-anchor="middle" font-size="10" fill="var(--chem-svg-teal-text)">溶解</text>

              <line
                x1="58"
                y1="44"
                :x2="evalResult.state === 'unsaturated' ? 32 : 6"
                y2="44"
                stroke="#d97706"
                stroke-width="2.5"
              />
              <polygon
                :points="evalResult.state === 'unsaturated' ? '26,44 34,39 34,49' : '2,44 10,39 10,49'"
                fill="#d97706"
              />
              <text x="32" y="60" text-anchor="middle" font-size="10" fill="var(--chem-svg-amber-text)">結晶</text>

              <text x="32" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-muted)">
                {{
                  evalResult.state === 'unsaturated'
                    ? '溶解 > 結晶'
                    : evalResult.state === 'supersaturated'
                      ? '亞穩態過載'
                      : '溶解 = 結晶'
                }}
              </text>
            </g>
          </svg>
        </div>
      </div>
    </div>
  </section>
</template>
