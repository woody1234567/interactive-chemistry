<script setup lang="ts">
import { ref, computed } from 'vue'
import { manipulateK, combineK, formatKParts } from '~/utils/ch15Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeTab = ref<string>('single')
const tabItems = [
  { label: '單一反應：逆寫與倍乘', value: 'single', icon: 'i-lucide-repeat' },
  { label: '多步組合（類黑斯定律）', value: 'combine', icon: 'i-lucide-layers' }
]

// ── Tab 1: Single Equation Manipulation ──
const baseK = 0.212 // N2O4 ⇌ 2 NO2 at 100 °C
const reversed = ref<boolean>(false)
const scaleFactor = ref<number>(1)

const transformedK = computed(() => manipulateK(baseK, reversed.value, scaleFactor.value))
const transformedParts = computed(() => formatKParts(transformedK.value))

const displayedEq = computed(() => {
  const n2o4Coeff = scaleFactor.value === 0.5 ? '½ ' : scaleFactor.value === 1 ? '' : `${scaleFactor.value} `
  const no2Num = 2 * scaleFactor.value
  const no2Coeff = no2Num === 1 ? '' : `${no2Num} `
  return reversed.value
    ? `${no2Coeff}NO₂(g) ⇌ ${n2o4Coeff}N₂O₄(g)`
    : `${n2o4Coeff}N₂O₄(g) ⇌ ${no2Coeff}NO₂(g)`
})

const formulaText = computed(() => {
  const base = reversed.value ? '(1 / 0.212)' : '0.212'
  if (scaleFactor.value === 1) return base
  if (scaleFactor.value === 0.5) return `√${base}`
  return `${base}^${scaleFactor.value}`
})

// ── Tab 2: Combine Two Equilibria (HF & H2C2O4) ──
// Target: 2 HF(aq) + C2O4^2-(aq) ⇌ 2 F^-(aq) + H2C2O4(aq)
const eq1Rev = ref<boolean>(false)
const eq1Factor = ref<number>(1)
const eq2Rev = ref<boolean>(false)
const eq2Factor = ref<number>(1)

const k1Base = 6.8e-4
const k2Base = 3.8e-6

const k1New = computed(() => manipulateK(k1Base, eq1Rev.value, eq1Factor.value))
const k2New = computed(() => manipulateK(k2Base, eq2Rev.value, eq2Factor.value))
const kNet = computed(() => combineK([k1New.value, k2New.value]))

const k1Parts = computed(() => formatKParts(k1New.value))
const k2Parts = computed(() => formatKParts(k2New.value))
const kNetParts = computed(() => formatKParts(kNet.value))

const isTargetMatched = computed(() => !eq1Rev.value && eq1Factor.value === 2 && eq2Rev.value && eq2Factor.value === 1)

function eq1Text() {
  const c = eq1Factor.value === 1 ? '' : `${eq1Factor.value} `
  return eq1Rev.value
    ? `${c}H⁺ + ${c}F⁻ ⇌ ${c}HF`
    : `${c}HF ⇌ ${c}H⁺ + ${c}F⁻`
}

function eq2Text() {
  const c = eq2Factor.value === 1 ? '' : `${eq2Factor.value} `
  const h = eq2Factor.value * 2
  return eq2Rev.value
    ? `${h} H⁺ + ${c}C₂O₄²⁻ ⇌ ${c}H₂C₂O₄`
    : `${c}H₂C₂O₄ ⇌ ${h} H⁺ + ${c}C₂O₄²⁻`
}

function resetDefaults() {
  reversed.value = false
  scaleFactor.value = 1
  eq1Rev.value = false
  eq1Factor.value = 1
  eq2Rev.value = false
  eq2Factor.value = 1
}
</script>

<template>
  <section
    id="sec-manipulating-k"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="primary" variant="subtle" size="xs">代數運算 · 類黑斯定律</UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-1">
          改寫方程式時 K 怎麼變？（逆寫、倍乘與加成）
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 沒有配對寫清楚方程式，K 值就沒有意義
      </div>
      同一管在 100 °C 的 N<sub>2</sub>O<sub>4</sub>／NO<sub>2</sub> 氣體，有人報告 K<sub>c</sub> = 0.212，另一間實驗室卻寫 4.72——到底是誰算錯了？其實都對，只是後者把方程式「反過來寫」了！因此引用 K 值時<strong>務必附上平衡方程式與溫度</strong>，而且不同方程式組成的淨反應也能透過三條黃金規則算出總 K 值。
    </div>

    <div class="mt-4">
      <UTabs v-model="activeTab" :items="tabItems" color="primary" @update:model-value="emit('complete')" />
    </div>

    <!-- Tab 1: Single Equation -->
    <div v-if="activeTab === 'single'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 space-y-3 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-4">
          <div class="text-xs text-slate-600 dark:text-stone-400">
            基準反應（100 °C）：<span class="font-mono font-bold text-slate-800 dark:text-stone-100">N₂O₄(g) ⇌ 2 NO₂(g)</span>（K<sub>c</sub> = 0.212）
          </div>

          <div class="flex flex-wrap gap-2">
            <UButton
              size="xs"
              :color="reversed ? 'warning' : 'neutral'"
              :variant="reversed ? 'solid' : 'outline'"
              icon="i-lucide-arrow-left-right"
              @click="reversed = !reversed; emit('complete')"
            >
              {{ reversed ? '已反轉（取倒數 1/K）' : '反轉反應方向（1/K）' }}
            </UButton>
          </div>

          <div class="space-y-1.5">
            <div class="text-xs font-medium text-slate-700 dark:text-stone-300">將整個方程式乘上係數 n（K → Kⁿ）：</div>
            <div class="flex flex-wrap gap-2">
              <UButton
                v-for="f in [0.5, 1, 2, 3]"
                :key="f"
                size="xs"
                :color="scaleFactor === f ? 'primary' : 'neutral'"
                :variant="scaleFactor === f ? 'solid' : 'soft'"
                @click="scaleFactor = f; emit('complete')"
              >
                × {{ f === 0.5 ? '½' : f }}
              </UButton>
            </div>
          </div>
        </div>
      </div>

      <div class="lg:col-span-7 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4 sm:p-5 space-y-4">
          <div class="text-center">
            <div class="text-xs text-slate-500 dark:text-stone-400 mb-1">改寫後的平衡方程式</div>
            <div class="text-lg sm:text-xl font-mono font-bold text-slate-900 dark:text-stone-100">
              {{ displayedEq }}
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 text-center">
              <div class="text-xs text-slate-500 dark:text-stone-400">運算式推導</div>
              <div class="font-mono text-sm font-bold text-amber-700 dark:text-amber-300 mt-1">
                K′ = {{ formulaText }}
              </div>
            </div>
            <div class="rounded-lg bg-teal-50/70 dark:bg-teal-950/40 border border-teal-300 dark:border-teal-700 p-3 text-center">
              <div class="text-xs text-teal-800 dark:text-teal-300">新的平衡常數 K′</div>
              <div class="font-mono text-xl font-bold text-teal-700 dark:text-teal-200 mt-0.5">
                {{ transformedParts.mantissa }}<template v-if="transformedParts.exp !== null"> × 10<sup>{{ transformedParts.exp }}</sup></template>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="font-bold text-teal-700 dark:text-teal-300">規則 1 · 逆寫取倒數</div>
              <div class="text-slate-600 dark:text-stone-400 mt-0.5">K<sub>rev</sub> = 1 / K<sub>fwd</sub></div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="font-bold text-amber-700 dark:text-amber-300">規則 2 · 倍乘變次方</div>
              <div class="text-slate-600 dark:text-stone-400 mt-0.5">乘以 n 倍 ⇒ Kⁿ</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="font-bold text-emerald-700 dark:text-emerald-300">規則 3 · 相加取乘積</div>
              <div class="text-slate-600 dark:text-stone-400 mt-0.5">K<sub>總</sub> = K₁ × K₂</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Tab 2: Combining Two Reactions -->
    <div v-else class="mt-4 space-y-4">
      <div class="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/60 dark:bg-amber-950/30 p-3 text-xs sm:text-sm">
        <span class="font-bold text-amber-800 dark:text-amber-300">拼圖目標：</span>
        調整下方兩條酸解離方程式的方向與倍數，讓 H⁺ 剛好完全抵銷並組成淨反應：
        <span class="font-mono font-bold text-slate-900 dark:text-stone-100 block sm:inline mt-1 sm:mt-0">
          2 HF(aq) + C₂O₄²⁻(aq) ⇌ 2 F⁻(aq) + H₂C₂O₄(aq)
        </span>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <!-- Equation 1 -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-bold text-teal-700 dark:text-teal-300">基礎方程式 ①</span>
            <span class="text-xs font-mono">
              K₁′ = {{ k1Parts.mantissa }}<template v-if="k1Parts.exp !== null"> × 10<sup>{{ k1Parts.exp }}</sup></template>
            </span>
          </div>
          <div class="font-mono text-sm font-bold text-slate-900 dark:text-stone-100">{{ eq1Text() }}</div>
          <div class="flex flex-wrap gap-2">
            <UButton size="xs" :color="eq1Rev ? 'warning' : 'neutral'" :variant="eq1Rev ? 'solid' : 'outline'" @click="eq1Rev = !eq1Rev; emit('complete')">
              {{ eq1Rev ? '已反轉' : '反轉' }}
            </UButton>
            <UButton size="xs" :color="eq1Factor === 1 ? 'primary' : 'neutral'" :variant="eq1Factor === 1 ? 'solid' : 'soft'" @click="eq1Factor = 1; emit('complete')">× 1</UButton>
            <UButton size="xs" :color="eq1Factor === 2 ? 'primary' : 'neutral'" :variant="eq1Factor === 2 ? 'solid' : 'soft'" @click="eq1Factor = 2; emit('complete')">× 2</UButton>
          </div>
        </div>

        <!-- Equation 2 -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-bold text-amber-700 dark:text-amber-300">基礎方程式 ②</span>
            <span class="text-xs font-mono">
              K₂′ = {{ k2Parts.mantissa }}<template v-if="k2Parts.exp !== null"> × 10<sup>{{ k2Parts.exp }}</sup></template>
            </span>
          </div>
          <div class="font-mono text-sm font-bold text-slate-900 dark:text-stone-100">{{ eq2Text() }}</div>
          <div class="flex flex-wrap gap-2">
            <UButton size="xs" :color="eq2Rev ? 'warning' : 'neutral'" :variant="eq2Rev ? 'solid' : 'outline'" @click="eq2Rev = !eq2Rev; emit('complete')">
              {{ eq2Rev ? '已反轉' : '反轉' }}
            </UButton>
            <UButton size="xs" :color="eq2Factor === 1 ? 'primary' : 'neutral'" :variant="eq2Factor === 1 ? 'solid' : 'soft'" @click="eq2Factor = 1; emit('complete')">× 1</UButton>
            <UButton size="xs" :color="eq2Factor === 2 ? 'primary' : 'neutral'" :variant="eq2Factor === 2 ? 'solid' : 'soft'" @click="eq2Factor = 2; emit('complete')">× 2</UButton>
          </div>
        </div>
      </div>

      <div
        class="rounded-xl border p-4 text-center space-y-2 transition-colors"
        :class="isTargetMatched
          ? 'border-emerald-400 dark:border-emerald-700 bg-emerald-50/60 dark:bg-emerald-950/35'
          : 'border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40'"
      >
        <div class="text-xs font-bold" :class="isTargetMatched ? 'text-emerald-800 dark:text-emerald-300' : 'text-slate-600 dark:text-stone-400'">
          {{ isTargetMatched ? '拼圖成功！2 H⁺ 在左右兩側完美抵銷！' : '目前乘積結果 K_net = K₁′ × K₂′（提示：將 ① 乘以 2、將 ② 反轉）' }}
        </div>
        <div class="font-mono text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          K<sub>net</sub> = K₁′ × K₂′ = {{ kNetParts.mantissa }}<template v-if="kNetParts.exp !== null"> × 10<sup>{{ kNetParts.exp }}</sup></template>
        </div>
        <div v-if="isTargetMatched" class="text-xs font-mono text-emerald-700 dark:text-emerald-300">
          (6.8 × 10⁻⁴)² × (1 / 3.8 × 10⁻⁶) = (4.62 × 10⁻⁷) × (2.63 × 10⁵) = 0.12
        </div>
      </div>
    </div>
  </section>
</template>
