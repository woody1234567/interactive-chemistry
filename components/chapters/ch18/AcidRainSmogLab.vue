<script setup lang="ts">
import { calcLakeLimingCaOKg, getNoxEquilibrium } from '~/utils/ch18Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('acid-rain')
const tabs = [
  { label: '酸雨與煙道脫硫', value: 'acid-rain', icon: 'i-lucide-cloud-rain' },
  { label: '氮氧化物與光化學煙霧', value: 'smog', icon: 'i-lucide-sun' }
]

// Acid rain & lake liming state
const lakeVolumeBillionL = ref(4.0)
const lakePhInitial = ref(5.0)
const lakePhTarget = ref(6.5)

const limingResult = computed(() =>
  calcLakeLimingCaOKg(lakeVolumeBillionL.value * 1e9, lakePhInitial.value, Math.max(lakePhInitial.value, lakePhTarget.value))
)

// Smog / NOx state
const engineTempK = ref(2400)
const sunlightOn = ref(true)
const noxEq = computed(() => getNoxEquilibrium(engineTempK.value))

function notify() {
  emit('complete')
}

function resetAll() {
  lakeVolumeBillionL.value = 4.0
  lakePhInitial.value = 5.0
  lakePhTarget.value = 6.5
  engineTempK.value = 2400
  sunlightOn.value = true
}

function formatK(val: number): string {
  if (val >= 0.01 && val < 1000) return val.toFixed(3)
  return val.toExponential(1)
}
</script>

<template>
  <section
    id="sec-acid-rain-smog"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 4 · 對流層空氣污染
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          酸雨、煙道脫硫與光化學煙霧
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        label="重設預設值"
        @click="resetAll"
      />
    </div>

    <div class="rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 雕像為什麼被「吃掉」了？夏日都會的橘褐色薄霧從何而來？
      </div>
      即使沒有工廠，大氣中的 CO₂ 也會溶入雨水形成碳酸（H₂CO₃），讓天然雨水呈現微酸性（pH ≈ 5.6）。然而燃煤電廠排放的 SO₂ 與汽機車排出的氮氧化物（NOₓ），會進一步形成強酸（H₂SO₄、HNO₃），把雨水拉低到 pH ≈ 4，腐蝕大理石雕像與湖泊生態；在陽光普照、無風的都會上空，NO₂ 吸收日光後還會生成<strong>地面臭氧</strong>，形成傷害呼吸道的「光化學煙霧」。
    </div>

    <UTabs v-model="activeTab" :items="tabs" class="w-full" @update:model-value="notify">
      <template #content="{ item }">
        <!-- Tab 1: Acid Rain -->
        <div v-if="item.value === 'acid-rain'" class="space-y-4 pt-3">
          <!-- pH scale SVG -->
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
            <div class="text-xs font-semibold text-slate-700 dark:text-stone-300 mb-2">
              雨水與水體生態 pH 尺度比較
            </div>
            <svg viewBox="0 0 420 96" class="w-full h-auto max-w-full select-none" aria-label="酸雨與湖泊生態 pH 尺度">
              <defs>
                <linearGradient id="ch18-ph-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="#e11d48" />
                  <stop offset="45%" stop-color="#f59e0b" />
                  <stop offset="75%" stop-color="#10b981" />
                  <stop offset="100%" stop-color="#0ea5e9" />
                </linearGradient>
              </defs>
              <rect x="25" y="34" width="370" height="16" rx="8" fill="url(#ch18-ph-grad)" />
              <g v-for="p in [3, 4, 5, 6, 7, 8, 9]" :key="p">
                <line :x1="25 + ((p - 3) / 6) * 370" y1="50" :x2="25 + ((p - 3) / 6) * 370" y2="56" stroke="var(--chem-svg-axis)" stroke-width="1.2" />
                <text :x="25 + ((p - 3) / 6) * 370" y="68" text-anchor="middle" font-size="10" fill="var(--chem-svg-muted)">pH {{ p }}</text>
              </g>
              <!-- Key markers -->
              <circle :cx="25 + ((4.0 - 3) / 6) * 370" cy="42" r="5" fill="#be123c" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
              <text :x="25 + ((4.0 - 3) / 6) * 370" y="22" text-anchor="middle" font-size="10" font-weight="700" fill="var(--chem-svg-rose-text)">酸雨 (~4.0)</text>

              <circle :cx="25 + ((5.6 - 3) / 6) * 370" cy="42" r="5" fill="#d97706" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
              <text :x="25 + ((5.6 - 3) / 6) * 370" y="22" text-anchor="middle" font-size="10" font-weight="700" fill="var(--chem-svg-amber-text)">天然雨水 (5.6)</text>

              <rect :x="25 + ((6.5 - 3) / 6) * 370" y="76" :width="((8.5 - 6.5) / 6) * 370" height="10" rx="3" fill="var(--chem-svg-area-emerald)" stroke="#059669" stroke-width="1" />
              <text :x="25 + ((7.5 - 3) / 6) * 370" y="84" text-anchor="middle" font-size="10" font-weight="600" fill="var(--chem-svg-emerald-text)">健康水生生態 (6.5–8.5)</text>
            </svg>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <!-- Desulfurization process -->
            <div class="min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-2.5 bg-white dark:bg-stone-900">
              <div class="text-sm font-bold text-slate-900 dark:text-stone-100">燃煤電廠煙道脫硫（Limestone Scrubbing）</div>
              <div class="space-y-1.5 text-xs font-mono bg-stone-50 dark:bg-stone-800/60 p-3 rounded-lg text-slate-800 dark:text-stone-200">
                <div>① 酸化：SO₂ → SO₃ → SO₃ + H₂O → H₂SO₄(aq)</div>
                <div>② 煅燒：CaCO₃(s) → CaO(s) + CO₂(g)</div>
                <div class="text-emerald-700 dark:text-emerald-400 font-bold">③ 捕硫：CaO(s) + SO₂(g) → CaSO₃(s)↓</div>
              </div>
              <p class="text-xs text-slate-600 dark:text-stone-400">
                將石灰石粉末（CaCO₃）與高溫廢氣反應生成生石灰（CaO），再把 SO₂ 固定為難溶的亞硫酸鈣（CaSO₃）泥漿移除，可大幅減少酸雨前驅物排放。
              </p>
            </div>

            <!-- Lake Liming Calculator -->
            <div class="min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
              <div class="text-sm font-bold text-slate-900 dark:text-stone-100">湖泊撒石灰（CaO）中和計算機</div>
              <div class="text-xs text-slate-600 dark:text-stone-400">
                假設強酸完全解離：<code>CaO + 2 H⁺ → Ca²⁺ + H₂O</code>（真實湖泊因含弱酸，實際用量會更高）
              </div>
              <div class="space-y-1.5">
                <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-stone-300">
                  <span>湖泊體積 (十億 L = 10⁹ L)</span>
                  <span class="font-mono">{{ lakeVolumeBillionL.toFixed(1) }} × 10⁹ L</span>
                </div>
                <USlider v-model="lakeVolumeBillionL" :min="0.5" :max="10.0" :step="0.5" color="primary" @update:model-value="notify" />
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div class="space-y-1">
                  <div class="flex justify-between text-xs"><span>初始 pH</span><span class="font-mono">{{ lakePhInitial.toFixed(1) }}</span></div>
                  <USlider v-model="lakePhInitial" :min="3.5" :max="6.0" :step="0.1" color="error" @update:model-value="notify" />
                </div>
                <div class="space-y-1">
                  <div class="flex justify-between text-xs"><span>目標 pH</span><span class="font-mono">{{ lakePhTarget.toFixed(1) }}</span></div>
                  <USlider v-model="lakePhTarget" :min="5.5" :max="7.5" :step="0.1" color="success" @update:model-value="notify" />
                </div>
              </div>
              <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-2.5 flex items-center justify-between text-xs">
                <span class="text-slate-600 dark:text-stone-400">最低所需 CaO 質量：</span>
                <span class="font-bold font-mono text-sm text-teal-700 dark:text-teal-400">
                  {{ (limingResult.massCaOKg / 1000).toFixed(2) }} 公噸 ({{ limingResult.massCaOKg.toFixed(0) }} kg)
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Tab 2: Photochemical Smog -->
        <div v-else class="space-y-4 pt-3">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2 text-sm font-bold text-slate-900 dark:text-stone-100">
                <span>引擎汽缸／排氣溫度</span>
                <span class="font-mono text-amber-700 dark:text-amber-400">{{ engineTempK }} K</span>
              </div>
              <USlider v-model="engineTempK" :min="300" :max="2400" :step="50" color="secondary" @update:model-value="notify" />
              <div class="flex flex-wrap gap-2">
                <UButton size="xs" variant="soft" color="neutral" label="室溫 (300 K)" @click="engineTempK = 300; notify()" />
                <UButton size="xs" variant="soft" color="secondary" label="燃燒中汽缸 (2400 K)" @click="engineTempK = 2400; notify()" />
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-3 text-xs space-y-1">
                  <div class="font-semibold text-slate-700 dark:text-stone-300">N₂ + O₂ ⇌ 2 NO（吸熱 +180.8 kJ）</div>
                  <div class="font-mono text-sm font-bold text-rose-700 dark:text-rose-400">K ≈ {{ formatK(noxEq.kNO) }}</div>
                  <div class="text-slate-500 dark:text-stone-400">溫度越高，越有利生成 NO</div>
                </div>
                <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-3 text-xs space-y-1">
                  <div class="font-semibold text-slate-700 dark:text-stone-300">2 NO + O₂ ⇌ 2 NO₂（放熱 −113.1 kJ）</div>
                  <div class="font-mono text-sm font-bold text-amber-700 dark:text-amber-400">K ≈ {{ formatK(noxEq.kNO2) }}</div>
                  <div class="text-slate-500 dark:text-stone-400">進入冷空氣後迅速氧化為 NO₂</div>
                </div>
              </div>
            </div>

            <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-3 bg-white dark:bg-stone-900">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="text-sm font-bold text-slate-900 dark:text-stone-100">日照觸發地面臭氧生成</div>
                <UButton
                  size="xs"
                  :color="sunlightOn ? 'warning' : 'neutral'"
                  :variant="sunlightOn ? 'solid' : 'soft'"
                  :icon="sunlightOn ? 'i-lucide-sun' : 'i-lucide-moon'"
                  :label="sunlightOn ? '強日照（啟動光解）' : '陰天／夜晚'"
                  @click="sunlightOn = !sunlightOn; notify()"
                />
              </div>

              <div class="space-y-1.5 text-xs sm:text-sm font-mono bg-stone-50 dark:bg-stone-800/60 p-3 rounded-lg">
                <div :class="sunlightOn ? 'text-amber-700 dark:text-amber-400 font-bold' : 'text-slate-400 dark:text-stone-500'">
                  NO₂(g) + hν (λ ≤ 393 nm) → NO(g) + O(g)
                </div>
                <div :class="sunlightOn ? 'text-rose-700 dark:text-rose-400 font-bold' : 'text-slate-400 dark:text-stone-500'">
                  O(g) + O₂(g) + M → O₃(g) + M*（有害地面臭氧）
                </div>
              </div>

              <UAlert
                :color="sunlightOn ? 'warning' : 'neutral'"
                variant="subtle"
                :icon="sunlightOn ? 'i-lucide-triangle-alert' : 'i-lucide-check-circle-2'"
                :title="sunlightOn ? '雙重臭氧難題' : '夜間光解停滯'"
                :description="sunlightOn
                  ? '平流層的 O₃ 保護生命，但對流層的 O₃ 具強氧化性與毒性，搭配未燃燒的碳氫化合物會形成刺眼的光化學煙霧。汽車觸媒轉化器可大幅降低 NOₓ 與碳氫化物排放。'
                  : '缺乏 393 nm 以下光子時，NO₂ 光解反應停下來，地面臭氧生成速率顯著下降。'"
              />
            </div>
          </div>
        </div>
      </template>
    </UTabs>
  </section>
</template>
