<script setup lang="ts">
import {
  ELECTRONEGATIVITY_ELEMENTS,
  DIATOMIC_DIPOLE_PRESETS,
  classifyBondPolarity,
  calcPartialChargeFromDipole
} from '~/utils/ch08Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const atomASymbol = ref<string>('H')
const atomBSymbol = ref<string>('F')

const atomA = computed(
  () => ELECTRONEGATIVITY_ELEMENTS.find((e) => e.symbol === atomASymbol.value) ?? ELECTRONEGATIVITY_ELEMENTS[0]!
)
const atomB = computed(
  () => ELECTRONEGATIVITY_ELEMENTS.find((e) => e.symbol === atomBSymbol.value) ?? ELECTRONEGATIVITY_ELEMENTS[7]!
)

const polarity = computed(() => classifyBondPolarity(atomA.value.en, atomB.value.en))

// Dipole moment lab
const activeDipoleId = ref<string>('hcl')
const customDipoleD = ref<number>(1.08)
const customBondPm = ref<number>(127)

const activeDipolePreset = computed(
  () => DIATOMIC_DIPOLE_PRESETS.find((p) => p.id === activeDipoleId.value) ?? DIATOMIC_DIPOLE_PRESETS[1]!
)

const dipoleCalc = computed(() =>
  calcPartialChargeFromDipole(customDipoleD.value, customBondPm.value)
)

function selectPairPreset(a: string, b: string) {
  atomASymbol.value = a
  atomBSymbol.value = b
  emit('complete')
}

function selectDipolePreset(id: string) {
  activeDipoleId.value = id
  const found = DIATOMIC_DIPOLE_PRESETS.find((p) => p.id === id)
  if (found) {
    customDipoleD.value = found.dipoleDebye
    customBondPm.value = found.bondLengthPm
  }
  emit('complete')
}

function handleInteract() {
  emit('complete')
}

function resetDefaults() {
  atomASymbol.value = 'H'
  atomBSymbol.value = 'F'
  selectDipolePreset('hcl')
}

function enHeatClass(en: number): string {
  if (en >= 3.0) return 'bg-rose-100 dark:bg-rose-950/60 border-rose-300 dark:border-rose-700 text-rose-900 dark:text-rose-200'
  if (en >= 2.0) return 'bg-amber-100 dark:bg-amber-950/60 border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-200'
  if (en >= 1.5) return 'bg-teal-100 dark:bg-teal-950/60 border-teal-300 dark:border-teal-700 text-teal-900 dark:text-teal-200'
  return 'bg-sky-100 dark:bg-sky-950/60 border-sky-300 dark:border-sky-700 text-sky-900 dark:text-sky-200'
}
</script>

<template>
  <section
    id="sec-polarity-dipole"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="primary" variant="subtle" size="sm" class="mb-1.5">
          互動實驗 · 電負度與電荷分離
        </UBadge>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          電負度、鍵極性光譜與偶極矩計算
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

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 化學鍵是一場連續的電子拔河賽
      </div>
      「完全平分（F₂）」與「徹底轉移（LiF）」其實只是化學鍵光譜的兩端，絕大多數分子的化學鍵都落在中間的<strong>極性共價鍵（Polar Covalent Bond）</strong>。電負度高的原子會把共用電子雲拉向自己，形成帶部分負電（δ−）與部分正電（δ+）的偶極——正是這種電荷分布決定了水能否溶解鹽類，也幫助藥物分子精準卡進酵素活性位點。
    </div>

    <!-- Part 1: Electronegativity Pair Lab -->
    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div class="lg:col-span-7 min-w-0 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-sm font-bold text-slate-800 dark:text-stone-200">
            1. 鮑林電負度（Pauling Scale）雙原子鍵極性判定
          </h3>
          <div class="flex flex-wrap gap-1.5">
            <UButton size="xs" variant="soft" color="neutral" @click="selectPairPreset('F', 'F')">F–F</UButton>
            <UButton size="xs" variant="soft" color="primary" @click="selectPairPreset('H', 'F')">H–F</UButton>
            <UButton size="xs" variant="soft" color="secondary" @click="selectPairPreset('Li', 'F')">Li–F</UButton>
            <UButton size="xs" variant="soft" color="neutral" @click="selectPairPreset('C', 'O')">C–O</UButton>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-3">
            <label class="block text-xs font-semibold text-slate-600 dark:text-stone-400 mb-1.5">
              左側原子 A（EN = {{ atomA.en.toFixed(1) }}）
            </label>
            <select
              v-model="atomASymbol"
              class="w-full rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 px-3 py-1.5 text-sm text-slate-900 dark:text-stone-100"
              @change="handleInteract"
            >
              <option v-for="el in ELECTRONEGATIVITY_ELEMENTS" :key="'a-' + el.symbol" :value="el.symbol">
                {{ el.symbol }}（{{ el.nameZh }}，EN = {{ el.en.toFixed(1) }}）
              </option>
            </select>
          </div>

          <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-3">
            <label class="block text-xs font-semibold text-slate-600 dark:text-stone-400 mb-1.5">
              右側原子 B（EN = {{ atomB.en.toFixed(1) }}）
            </label>
            <select
              v-model="atomBSymbol"
              class="w-full rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 px-3 py-1.5 text-sm text-slate-900 dark:text-stone-100"
              @change="handleInteract"
            >
              <option v-for="el in ELECTRONEGATIVITY_ELEMENTS" :key="'b-' + el.symbol" :value="el.symbol">
                {{ el.symbol }}（{{ el.nameZh }}，EN = {{ el.en.toFixed(1) }}）
              </option>
            </select>
          </div>
        </div>

        <!-- Mini Electronegativity Trend Grid (Period 2 & 3 highlights) -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-3">
          <div class="text-xs font-semibold text-slate-600 dark:text-stone-400 mb-2">
            週期表趨勢快覽（同週期由左至右遞增，同族由上至下遞減；無單位）
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-1.5">
            <div
              v-for="el in ELECTRONEGATIVITY_ELEMENTS.filter(e => e.period === 2)"
              :key="'heat-' + el.symbol"
              class="rounded-md border px-1.5 py-1 text-center text-xs"
              :class="enHeatClass(el.en)"
            >
              <div class="font-bold">{{ el.symbol }}</div>
              <div class="text-[11px]">{{ el.en.toFixed(1) }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Polarity Visualization SVG -->
      <div class="lg:col-span-5 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4 flex flex-col justify-between">
        <svg viewBox="0 0 320 170" class="w-full h-auto max-w-full select-none" aria-label="電子密度極化示意圖">
          <defs>
            <linearGradient id="ch08-polar-grad-right" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#3b82f6" :stop-opacity="Math.min(0.85, 0.25 + polarity.deltaEN * 0.22)" />
              <stop offset="50%" stop-color="#10b981" stop-opacity="0.35" />
              <stop offset="100%" stop-color="#ef4444" :stop-opacity="Math.min(0.9, 0.25 + polarity.deltaEN * 0.25)" />
            </linearGradient>
            <linearGradient id="ch08-polar-grad-left" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stop-color="#3b82f6" :stop-opacity="Math.min(0.85, 0.25 + polarity.deltaEN * 0.22)" />
              <stop offset="50%" stop-color="#10b981" stop-opacity="0.35" />
              <stop offset="100%" stop-color="#ef4444" :stop-opacity="Math.min(0.9, 0.25 + polarity.deltaEN * 0.25)" />
            </linearGradient>
          </defs>

          <!-- Electron cloud capsule -->
          <rect
            x="48"
            y="48"
            width="224"
            height="72"
            rx="36"
            :fill="polarity.moreElectronegative === 'equal'
              ? 'var(--chem-svg-area-emerald)'
              : polarity.moreElectronegative === 'B'
                ? 'url(#ch08-polar-grad-right)'
                : 'url(#ch08-polar-grad-left)'"
            stroke="var(--chem-svg-grid-slate)"
            stroke-width="1.5"
          />

          <!-- Bond line -->
          <line x1="108" y1="84" x2="212" y2="84" stroke="var(--chem-svg-axis)" stroke-width="4" />

          <!-- Atom A -->
          <circle cx="108" cy="84" r="24" fill="var(--chem-svg-surface)" stroke="#0d9488" stroke-width="2.5" />
          <text x="108" y="89" text-anchor="middle" font-size="16" font-weight="800" fill="var(--chem-svg-text)">
            {{ atomA.symbol }}
          </text>

          <!-- Atom B -->
          <circle cx="212" cy="84" r="24" fill="var(--chem-svg-surface)" stroke="#d97706" stroke-width="2.5" />
          <text x="212" y="89" text-anchor="middle" font-size="16" font-weight="800" fill="var(--chem-svg-text)">
            {{ atomB.symbol }}
          </text>

          <!-- Partial charges & Dipole arrow -->
          <g v-if="polarity.moreElectronegative !== 'equal'">
            <text
              x="108"
              y="34"
              text-anchor="middle"
              font-size="13"
              font-weight="800"
              :fill="polarity.moreElectronegative === 'B' ? 'var(--chem-svg-sky-text)' : 'var(--chem-svg-rose-text)'"
            >
              {{ polarity.moreElectronegative === 'B' ? 'δ+' : 'δ−' }}
            </text>
            <text
              x="212"
              y="34"
              text-anchor="middle"
              font-size="13"
              font-weight="800"
              :fill="polarity.moreElectronegative === 'B' ? 'var(--chem-svg-rose-text)' : 'var(--chem-svg-sky-text)'"
            >
              {{ polarity.moreElectronegative === 'B' ? 'δ−' : 'δ+' }}
            </text>
            <!-- Crossed dipole arrow below -->
            <line x1="112" y1="142" x2="208" y2="142" stroke="var(--chem-svg-text)" stroke-width="2.2" />
            <!-- Plus cross on positive end -->
            <line
              :x1="polarity.moreElectronegative === 'B' ? 124 : 196"
              y1="135"
              :x2="polarity.moreElectronegative === 'B' ? 124 : 196"
              y2="149"
              stroke="var(--chem-svg-text)"
              stroke-width="2.2"
            />
            <!-- Arrow tip on negative end -->
            <polygon
              :points="polarity.moreElectronegative === 'B' ? '212,142 201,136 201,148' : '108,142 119,136 119,148'"
              fill="var(--chem-svg-text)"
            />
            <text x="160" y="162" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
              偶極方向（指向電子密度較高的一側）
            </text>
          </g>
          <text v-else x="160" y="148" text-anchor="middle" font-size="11" fill="var(--chem-svg-emerald-text)" font-weight="700">
            電子雲完全對稱分布（μ = 0 D）
          </text>
        </svg>

        <div class="mt-3 grid grid-cols-2 gap-2.5">
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">電負度差 ΔEN</div>
            <div class="text-base font-bold text-slate-900 dark:text-stone-100">{{ polarity.deltaEN.toFixed(1) }}</div>
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
            <div class="text-[11px] text-slate-500 dark:text-stone-400">鍵型判別（離子性估算）</div>
            <div class="text-sm font-bold text-teal-700 dark:text-teal-300">
              {{ polarity.labelZh }}（{{ polarity.ionicCharacterPct }}%）
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Part 2: Quantitative Dipole Moment Lab -->
    <div class="mt-6 pt-5 border-t border-stone-200 dark:border-stone-800">
      <h3 class="text-sm sm:text-base font-bold text-slate-800 dark:text-stone-200 mb-2">
        2. 偶極矩（Dipole Moment, μ = Qr）與有效部分電荷計算器
      </h3>
      <div class="flex flex-wrap gap-2 mb-3">
        <UButton
          v-for="p in DIATOMIC_DIPOLE_PRESETS"
          :key="p.id"
          size="xs"
          :color="activeDipoleId === p.id ? 'primary' : 'neutral'"
          :variant="activeDipoleId === p.id ? 'solid' : 'soft'"
          @click="selectDipolePreset(p.id)"
        >
          {{ p.formula }}（{{ p.dipoleDebye }} D）
        </UButton>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div class="lg:col-span-5 min-w-0 space-y-3 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs mb-1">
              <span class="font-medium text-slate-700 dark:text-stone-300">實測偶極矩 μ（Debye）</span>
              <span class="font-bold text-teal-700 dark:text-teal-300">{{ customDipoleD.toFixed(2) }} D</span>
            </div>
            <input
              v-model.number="customDipoleD"
              type="range"
              min="0"
              max="7"
              step="0.02"
              class="chem-slider"
              @input="handleInteract"
            >
          </div>
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs mb-1">
              <span class="font-medium text-slate-700 dark:text-stone-300">鍵長 r（pm）</span>
              <span class="font-bold text-amber-700 dark:text-amber-300">{{ customBondPm }} pm</span>
            </div>
            <input
              v-model.number="customBondPm"
              type="range"
              min="80"
              max="260"
              step="1"
              class="chem-slider-amber"
              @input="handleInteract"
            >
          </div>
          <p class="text-[11px] text-slate-500 dark:text-stone-400">
            換算常數：1 D = 3.34 × 10⁻³⁰ C·m，基本電荷 e = 1.60 × 10⁻¹⁹ C
          </p>
        </div>

        <div class="lg:col-span-7 min-w-0 space-y-3">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-3">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">若完全轉移（±1e）偶極矩</div>
              <div class="text-base font-bold text-slate-900 dark:text-stone-100 mt-0.5">
                {{ dipoleCalc.fullIonicDipoleD.toFixed(2) }} D
              </div>
            </div>
            <div class="rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/50 dark:bg-teal-950/35 p-3">
              <div class="text-[11px] text-teal-700 dark:text-teal-300">實測有效部分電荷 |δ|</div>
              <div class="text-base font-bold text-teal-800 dark:text-teal-200 mt-0.5">
                {{ dipoleCalc.chargeInE.toFixed(3) }} e
              </div>
            </div>
            <div class="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/35 p-3">
              <div class="text-[11px] text-amber-700 dark:text-amber-300">實際電荷分離比例</div>
              <div class="text-base font-bold text-amber-800 dark:text-amber-200 mt-0.5">
                {{ dipoleCalc.percentIonic.toFixed(1) }}%
              </div>
            </div>
          </div>

          <UAlert
            color="primary"
            variant="subtle"
            icon="i-lucide-info"
            :title="`${activeDipolePreset.formula} 觀念解讀`"
            :description="activeDipolePreset.noteZh"
          />
        </div>
      </div>

      <!-- High oxidation state metal covalency note -->
      <div class="mt-4 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-3.5 text-xs sm:text-sm text-slate-700 dark:text-stone-300 leading-relaxed">
        <strong class="text-slate-900 dark:text-stone-100">延伸提醒 · 金屬＋非金屬不一定是離子化合物！</strong>
        當金屬處於高氧化態（約 +4 以上）時，對電子雲的極化力大幅增強，共價鍵成分會反客為主：例如氧化錳(II) <strong>MnO</strong>（+2 價）是熔點 1842 °C 的綠色離子固體，而七氧化二錳 <strong>Mn₂O₇</strong>（+7 價）卻是凝固點僅 5.9 °C 的綠色共價液體；同樣地，<strong>SnCl₄</strong>（+4 價）在室溫下也是無色分子液體（沸點 114 °C）。
      </div>
    </div>
  </section>
</template>
