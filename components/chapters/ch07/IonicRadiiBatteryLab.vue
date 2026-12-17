<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  ION_SIZE_PAIRS,
  ISOELECTRONIC_SERIES_10,
  ISOELECTRONIC_SERIES_18
} from '~/utils/ch07Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('parent-vs-ion')
const selectedGroup = ref(1)
const isoSeriesKey = ref<'10e' | '18e'>('10e')
const batteryMode = ref<'discharge' | 'charge'>('discharge')
const batteryIon = ref<'Li' | 'Na'>('Li')

const tabs = [
  { label: '中性原子 vs. 離子', value: 'parent-vs-ion', icon: 'i-lucide-circle-dot' },
  { label: '等電子系列', value: 'isoelectronic', icon: 'i-lucide-layers' },
  { label: '鋰離子電池應用', value: 'battery', icon: 'i-lucide-battery-charging' }
]

const groupPairs = computed(() => ION_SIZE_PAIRS.filter((p) => p.group === selectedGroup.value))
const activeIsoSeries = computed(() => (isoSeriesKey.value === '10e' ? ISOELECTRONIC_SERIES_10 : ISOELECTRONIC_SERIES_18))

function handleInteract() {
  emit('complete')
}

function resetDefaults() {
  activeTab.value = 'parent-vs-ion'
  selectedGroup.value = 1
  isoSeriesKey.value = '10e'
  batteryMode.value = 'discharge'
  batteryIon.value = 'Li'
}
</script>

<template>
  <section
    id="sec-ionic-radii"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div class="space-y-1">
        <div class="flex flex-wrap items-center gap-2">
          <UBadge color="primary" variant="subtle" size="sm">離子尺寸與能源材料</UBadge>
          <UBadge color="success" variant="soft" size="sm">等電子系列</UBadge>
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          4. 離子半徑、等電子系列與鋰離子電池
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
        背景故事 · 為什麼手機與電動車首選「鋰」電池？
      </div>
      當原子失去電子變成陽離子（Cation），或獲得電子變成陰離子（Anion），它的體積會瞬間大幅改變！離子在固體電極層間穿梭的能力，高度取決於<strong>離子半徑越小、電荷越低越好移動</strong>。鋰離子（Li⁺）不僅輕盈、僅帶 1+ 電荷，半徑更只有 90 pm，能輕鬆進出石墨與鈷酸鋰（LiCoO₂）層間；若換成儲量更豐富的鈉離子（Na⁺，116 pm），體積膨脹便成為電池工程師必須克服的關鍵挑戰。
    </div>

    <UTabs v-model="activeTab" :items="tabs" @update:model-value="handleInteract" />

    <!-- Tab 1: Parent atom vs Ion -->
    <div v-if="activeTab === 'parent-vs-ion'" class="space-y-4">
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="g in [1, 2, 13, 16, 17]"
          :key="`ig-${g}`"
          size="xs"
          :color="selectedGroup === g ? 'primary' : 'neutral'"
          :variant="selectedGroup === g ? 'solid' : 'soft'"
          @click="selectedGroup = g; handleInteract()"
        >
          第 {{ g }} 族（{{ g <= 13 ? '陽離子縮小' : '陰離子膨脹' }}）
        </UButton>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div
          v-for="pair in groupPairs"
          :key="pair.symbol"
          class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-3 flex flex-col items-center gap-2"
        >
          <div class="text-xs font-bold text-slate-700 dark:text-stone-200">
            {{ pair.nameZh }}：{{ pair.symbol }} → {{ pair.ionFormula }}
          </div>
          <svg viewBox="0 0 180 96" class="w-full max-w-[200px] h-auto select-none">
            <!-- Parent atom -->
            <circle
              cx="50"
              cy="46"
              :r="Math.max(10, pair.atomRadiusPm * 0.16)"
              fill="#f59e0b"
              fill-opacity="0.35"
              stroke="#d97706"
              stroke-width="1.8"
            />
            <text x="50" y="90" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)">
              {{ pair.symbol }} ({{ pair.atomRadiusPm }})
            </text>
            <!-- Arrow -->
            <text x="90" y="50" text-anchor="middle" font-size="13" fill="var(--chem-svg-muted)">→</text>
            <!-- Ion -->
            <circle
              cx="132"
              cy="46"
              :r="Math.max(8, pair.ionRadiusPm * 0.16)"
              :fill="pair.ionType === 'cation' ? '#f43f5e' : '#0ea5e9'"
              fill-opacity="0.38"
              :stroke="pair.ionType === 'cation' ? '#e11d48' : '#0284c7'"
              stroke-width="1.8"
            />
            <text x="132" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">
              {{ pair.ionFormula }} ({{ pair.ionRadiusPm }})
            </text>
          </svg>
        </div>
      </div>

      <UAlert
        color="primary"
        variant="soft"
        icon="i-lucide-info"
        :title="selectedGroup <= 13 ? '陽離子一定比母原子小' : '陰離子一定比母原子大'"
        :description="selectedGroup <= 13 ? '失去最外層（空間分布最廣）的價電子後，不僅電子間排斥力減少，往往還少了整個最外電子殼層，因此半徑大幅縮小。' : '加入額外電子後，原子核質子數沒變，但價殼層電子間的靜電排斥力增強，使電子雲向外擴張，半徑顯著變大。'"
      />
    </div>

    <!-- Tab 2: Isoelectronic Series -->
    <div v-else-if="activeTab === 'isoelectronic'" class="space-y-4">
      <div class="flex flex-wrap gap-2">
        <UButton
          size="xs"
          :color="isoSeriesKey === '10e' ? 'primary' : 'neutral'"
          :variant="isoSeriesKey === '10e' ? 'solid' : 'soft'"
          @click="isoSeriesKey = '10e'; handleInteract()"
        >
          10 電子等電子系列（O²⁻ → Al³⁺）
        </UButton>
        <UButton
          size="xs"
          :color="isoSeriesKey === '18e' ? 'primary' : 'neutral'"
          :variant="isoSeriesKey === '18e' ? 'solid' : 'soft'"
          @click="isoSeriesKey = '18e'; handleInteract()"
        >
          18 電子等電子系列（S²⁻ → Ca²⁺）
        </UButton>
      </div>

      <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
        <svg viewBox="0 0 460 175" class="w-full h-auto max-w-full select-none">
          <text x="230" y="18" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">
            核電荷（質子數）遞增 → 電子數完全相同，核引力越強，離子半徑越縮小！
          </text>
          <g
            v-for="(ion, idx) in activeIsoSeries"
            :key="ion.formula"
          >
            <circle
              :cx="55 + idx * (350 / Math.max(1, activeIsoSeries.length - 1))"
              cy="82"
              :r="Math.max(14, ion.radiusPm * 0.22)"
              :fill="ion.protons < ion.electrons ? '#0ea5e9' : '#f43f5e'"
              fill-opacity="0.35"
              :stroke="ion.protons < ion.electrons ? '#0284c7' : '#e11d48'"
              stroke-width="2"
            />
            <text
              :x="55 + idx * (350 / Math.max(1, activeIsoSeries.length - 1))"
              y="86"
              text-anchor="middle"
              font-size="12"
              font-weight="700"
              fill="var(--chem-svg-text)"
            >
              {{ ion.formula }}
            </text>
            <text
              :x="55 + idx * (350 / Math.max(1, activeIsoSeries.length - 1))"
              y="142"
              text-anchor="middle"
              font-size="11"
              font-weight="700"
              fill="var(--chem-svg-teal-text)"
            >
              {{ ion.radiusPm }} pm
            </text>
            <text
              :x="55 + idx * (350 / Math.max(1, activeIsoSeries.length - 1))"
              y="160"
              text-anchor="middle"
              font-size="10"
              fill="var(--chem-svg-muted)"
            >
              {{ ion.protons }}p⁺ / {{ ion.electrons }}e⁻
            </text>
          </g>
        </svg>
      </div>
    </div>

    <!-- Tab 3: Li-ion vs Na-ion Battery -->
    <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <div class="lg:col-span-5 space-y-3 min-w-0">
        <div class="flex flex-wrap gap-2">
          <UButton
            size="xs"
            :color="batteryMode === 'discharge' ? 'primary' : 'neutral'"
            :variant="batteryMode === 'discharge' ? 'solid' : 'soft'"
            @click="batteryMode = 'discharge'; handleInteract()"
          >
            放電供電（陽極 → 陰極）
          </UButton>
          <UButton
            size="xs"
            :color="batteryMode === 'charge' ? 'secondary' : 'neutral'"
            :variant="batteryMode === 'charge' ? 'solid' : 'soft'"
            @click="batteryMode = 'charge'; handleInteract()"
          >
            外部充電（陰極 → 陽極）
          </UButton>
        </div>

        <div class="flex flex-wrap gap-2">
          <UButton
            size="xs"
            :color="batteryIon === 'Li' ? 'success' : 'neutral'"
            :variant="batteryIon === 'Li' ? 'solid' : 'outline'"
            @click="batteryIon = 'Li'; handleInteract()"
          >
            Li⁺（90 pm · 輕量敏捷）
          </UButton>
          <UButton
            size="xs"
            :color="batteryIon === 'Na' ? 'error' : 'neutral'"
            :variant="batteryIon === 'Na' ? 'solid' : 'outline'"
            @click="batteryIon = 'Na'; handleInteract()"
          >
            Na⁺（116 pm · 體積較大）
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-3.5 text-xs sm:text-sm space-y-2 text-slate-700 dark:text-stone-300 leading-relaxed">
          <p v-if="batteryMode === 'discharge'">
            <strong>放電狀態：</strong>{{ batteryIon }}⁺ 離子穿過多孔隔離膜（Separator）從石墨陽極遷移至氧化物陰極；同時電子經由外部電路流向陰極，為手機或電動車供電，並將陰極中的 Co⁴⁺ 還原為 Co³⁺。
          </p>
          <p v-else>
            <strong>充電狀態：</strong>外部電源驅動電子反向流動，迫使 {{ batteryIon }}⁺ 離子從金屬氧化物層間脫出，穿過隔離膜重新嵌入石墨碳層中儲存能量。
          </p>
          <p class="text-xs text-slate-500 dark:text-stone-400">
            {{ batteryIon === 'Li' ? 'Li⁺ 半徑小且質量極輕，嵌入與脫出造成的晶格應力小，循環壽命與能量密度高。' : 'Na⁺ 半徑比 Li⁺ 大近 29%，在傳統石墨與鈷酸鋰層間遷移阻力大，需開發全新層狀電極材料。' }}
          </p>
        </div>
      </div>

      <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
        <svg viewBox="0 0 420 205" class="w-full h-auto max-w-full select-none">
          <!-- External circuit -->
          <path d="M 90 55 L 90 22 L 330 22 L 330 55" fill="none" stroke="var(--chem-svg-axis)" stroke-width="2" />
          <rect x="165" y="8" width="90" height="26" rx="6" fill="var(--chem-svg-surface)" stroke="#0d9488" stroke-width="1.5" />
          <text x="210" y="25" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">
            {{ batteryMode === 'discharge' ? '外電路負載 ⚡' : '外部充電器 🔌' }}
          </text>
          <text x="210" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">
            {{ batteryMode === 'discharge' ? 'e⁻ 流動方向：左 ━━━▶ 右' : 'e⁻ 流動方向：左 ◀━━━ 右' }}
          </text>

          <!-- Anode (Graphite) -->
          <rect x="35" y="60" width="115" height="115" rx="8" fill="var(--chem-svg-surface-alt)" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
          <line v-for="y in [82, 104, 126, 148]" :key="`an-${y}`" x1="46" :y1="y" x2="138" :y2="y" stroke="var(--chem-svg-muted)" stroke-width="3" />
          <text x="92" y="192" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">石墨陽極（C₆）</text>

          <!-- Separator -->
          <rect x="195" y="60" width="30" height="115" rx="4" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-dasharray="4 3" stroke-width="1.5" />
          <text x="210" y="192" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-teal-text)">隔離膜</text>

          <!-- Cathode (Metal oxide) -->
          <rect x="270" y="60" width="115" height="115" rx="8" fill="var(--chem-svg-area-amber)" fill-opacity="0.45" stroke="#d97706" stroke-width="1.5" />
          <line v-for="y in [82, 104, 126, 148]" :key="`ca-${y}`" x1="281" :y1="y" x2="373" :y2="y" stroke="#b45309" stroke-width="3" />
          <text x="328" y="192" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-text)">氧化物陰極（CoO₂）</text>

          <!-- Migrating ions -->
          <g v-for="(y, i) in [92, 118, 144]" :key="`ion-${i}`">
            <circle
              :cx="batteryMode === 'discharge' ? 238 : 182"
              :cy="y"
              :r="batteryIon === 'Li' ? 9 : 12.5"
              :fill="batteryIon === 'Li' ? '#10b981' : '#f43f5e'"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="1.5"
            />
            <text
              :x="batteryMode === 'discharge' ? 238 : 182"
              :y="y + 3.5"
              text-anchor="middle"
              font-size="10"
              font-weight="700"
              fill="#ffffff"
            >
              {{ batteryIon }}⁺
            </text>
          </g>
        </svg>
      </div>
    </div>
  </section>
</template>
