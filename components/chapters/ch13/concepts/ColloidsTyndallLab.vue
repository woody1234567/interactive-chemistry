<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  COLLOID_TYPES,
  classifyDispersionBySize,
  calculateBrownianMeanFreePathMm
} from '~/utils/ch13Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const activeTab = ref<string>('tyndall')

// Log-scale particle diameter slider: exponent from -0.5 (~0.3 nm) to 3.7 (~5000 nm)
const logDiameter = ref<number>(1.8) // ~63 nm (Colloid)
const diameterNm = computed(() => Number(Math.pow(10, logDiameter.value).toFixed(1)))
const dispersionInfo = computed(() => classifyDispersionBySize(diameterNm.value))

// Brownian motion slider (log10 of radius in nm: 0 -> 1 nm, 3 -> 1000 nm)
const logRadius = ref<number>(1) // 10 nm
const radiusNm = computed(() => Math.round(Math.pow(10, logRadius.value)))
const meanFreePathMm = computed(() => calculateBrownianMeanFreePathMm(radiusNm.value))

const stabilizationMode = ref<'emulsion' | 'ions' | 'sickle'>('emulsion')

const tabItems = [
  { label: '尺寸尺度與廷得耳效應', value: 'tyndall', icon: 'i-lucide-sun' },
  { label: '膠體分類總覽', value: 'types', icon: 'i-lucide-table' },
  { label: '乳化穩定、鐮刀血球與布朗運動', value: 'stability', icon: 'i-lucide-sparkles' }
]
</script>

<template>
  <section
    id="sec-colloids-tyndall"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          延伸專題 · 膠體分散系與微觀運動
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 mt-0.5">
          膠體世界、廷得耳效應、乳化機制與布朗運動
        </h2>
      </div>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
        背景故事 · 樹林裡的耶穌光、不會沉澱的牛奶與肥皂去油原理
      </div>
      牛奶看起來均勻滑順，靜置很久也不會像泥水那樣沉澱，卻又不像糖水那樣清澈透光；清晨陽光穿過樹林薄霧時，會畫出一道道清晰的光柱。這類分散粒子介於 <strong>5–1000 nm</strong> 之間、處於「真溶液」與「懸浮液」交界處的系統，就是<strong>膠體（Colloids）</strong>——從藍天夕陽、蛋白石虹彩、人體膽汁乳化脂肪到肥皂洗油污，全都是膠體化學的舞台！
    </div>

    <div class="mt-4">
      <UTabs
        v-model="activeTab"
        :items="tabItems"
        color="primary"
        @update:model-value="emit('complete')"
      />
    </div>

    <!-- Tab 1: Size Spectrum & Tyndall Effect -->
    <div v-if="activeTab === 'tyndall'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-6 space-y-4 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3">
          <div class="flex flex-wrap gap-1.5">
            <UButton size="xs" variant="soft" color="primary" @click="logDiameter = -0.1; emit('complete')">
              食鹽水（~0.8 nm）
            </UButton>
            <UButton size="xs" variant="soft" color="warning" @click="logDiameter = 1.8; emit('complete')">
              牛奶／金奈米膠體（~63 nm）
            </UButton>
            <UButton size="xs" variant="soft" color="neutral" @click="logDiameter = 3.4; emit('complete')">
              泥水懸浮液（~2500 nm）
            </UButton>
          </div>
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-700 dark:text-stone-300 mb-1">
              <span>分散粒子直徑（對數尺度）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-400">{{ diameterNm }} nm</span>
            </div>
            <input
              v-model.number="logDiameter"
              type="range"
              min="-0.5"
              max="3.6"
              step="0.1"
              class="chem-slider"
              @input="emit('complete')"
            >
          </div>
          <div class="flex flex-wrap gap-2">
            <UBadge :color="dispersionInfo.tyndall ? 'warning' : 'neutral'" variant="subtle">
              廷得耳光束散射：{{ dispersionInfo.tyndall ? '明顯可見' : '無光徑（透明）' }}
            </UBadge>
            <UBadge :color="dispersionInfo.settlesByGravity ? 'error' : 'success'" variant="subtle">
              靜置重力沉降：{{ dispersionInfo.settlesByGravity ? '會沉澱分離' : '穩定不沉澱' }}
            </UBadge>
          </div>
          <UAlert
            :color="dispersionInfo.category === 'colloid' ? 'warning' : dispersionInfo.category === 'solution' ? 'primary' : 'neutral'"
            variant="soft"
            icon="i-lucide-eye"
            :title="dispersionInfo.labelZh"
            :description="dispersionInfo.summaryZh"
          />
        </div>
      </div>

      <!-- Tyndall Effect SVG -->
      <div class="lg:col-span-6 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-300 mb-2">
            廷得耳效應（Tyndall Effect）光束穿透實驗
          </div>
          <svg viewBox="0 0 360 190" class="w-full h-auto max-w-full select-none" role="img" aria-label="廷得耳效應雷射光束穿透溶液與膠體示意圖">
            <!-- Light source -->
            <rect x="14" y="76" width="44" height="32" rx="4" fill="#334155" />
            <polygon points="58,76 74,70 74,114 58,108" fill="#475569" />
            <text x="36" y="124" text-anchor="middle" font-size="10" font-weight="600" fill="var(--chem-svg-text)">光源</text>

            <!-- Incoming beam -->
            <rect x="74" y="87" width="60" height="10" fill="#fbbf24" opacity="0.85" />

            <!-- Sample Beaker -->
            <rect
              x="134"
              y="34"
              width="124"
              height="120"
              rx="8"
              :fill="dispersionInfo.category === 'solution' ? 'var(--chem-svg-area-teal)' : 'var(--chem-svg-area-amber)'"
              opacity="0.45"
              stroke="var(--chem-svg-axis)"
              stroke-width="2"
            />

            <!-- Beam inside beaker: only visible when Tyndall occurs -->
            <rect
              v-if="dispersionInfo.tyndall"
              x="136"
              y="84"
              width="120"
              height="16"
              fill="#f59e0b"
              opacity="0.82"
            />
            <line
              v-else
              x1="136"
              y1="92"
              x2="256"
              y2="92"
              stroke="#fbbf24"
              stroke-width="1"
              stroke-dasharray="3 4"
              opacity="0.45"
            />

            <!-- Settled sediment for suspension -->
            <rect
              v-if="dispersionInfo.settlesByGravity"
              x="138"
              y="136"
              width="116"
              height="15"
              rx="3"
              fill="#78716c"
              opacity="0.85"
            />

            <!-- Exiting beam -->
            <rect x="258" y="87" width="76" height="10" fill="#fbbf24" :opacity="dispersionInfo.settlesByGravity ? 0.35 : 0.75" />

            <text x="196" y="174" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">
              {{ dispersionInfo.tyndall ? '粒子散射光線 → 光徑清晰可見！' : '粒子過小不散射 → 側面看不到光束' }}
            </text>
          </svg>
        </div>
      </div>
    </div>

    <!-- Tab 2: Colloid Types Table -->
    <div v-else-if="activeTab === 'types'" class="mt-4 space-y-3">
      <div class="w-full overflow-x-auto">
        <table class="w-full text-left text-xs border-collapse">
          <thead>
            <tr class="border-b border-stone-200 dark:border-stone-700 text-slate-500 dark:text-stone-400">
              <th class="py-2 pr-2 font-semibold">分散介質（似溶劑）</th>
              <th class="py-2 px-2 font-semibold">分散相（似溶質）</th>
              <th class="py-2 px-2 font-semibold">膠體類型</th>
              <th class="py-2 pl-2 font-semibold">日常實例</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="item in COLLOID_TYPES"
              :key="item.dispersingZh + item.dispersedZh"
              class="border-b border-stone-100 dark:border-stone-800 hover:bg-stone-50 dark:hover:bg-stone-800/50"
            >
              <td class="py-2 pr-2 text-slate-800 dark:text-stone-200">{{ item.dispersingZh }}</td>
              <td class="py-2 px-2 text-slate-800 dark:text-stone-200">{{ item.dispersedZh }}</td>
              <td class="py-2 px-2 font-semibold text-teal-700 dark:text-teal-400 whitespace-nowrap">
                {{ item.typeZh }}（{{ item.typeEn }}）
              </td>
              <td class="py-2 pl-2 text-slate-600 dark:text-stone-400">{{ item.exampleZh }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="text-xs text-slate-500 dark:text-stone-400">
        <strong>注意：氣體＋氣體永遠不會形成膠體！</strong>因為所有氣體皆以單一分子尺度完全均勻混合，必然是真溶液。
      </p>
    </div>

    <!-- Tab 3: Emulsification, Sickle-Cell Anemia & Brownian Motion -->
    <div v-else class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-7 space-y-3 min-w-0">
        <div class="flex flex-wrap gap-2">
          <UButton
            size="xs"
            :variant="stabilizationMode === 'emulsion' ? 'solid' : 'soft'"
            :color="stabilizationMode === 'emulsion' ? 'primary' : 'neutral'"
            @click="stabilizationMode = 'emulsion'; emit('complete')"
          >
            肥皂／膽汁乳化油滴
          </UButton>
          <UButton
            size="xs"
            :variant="stabilizationMode === 'ions' ? 'solid' : 'soft'"
            :color="stabilizationMode === 'ions' ? 'primary' : 'neutral'"
            @click="stabilizationMode = 'ions'; emit('complete')"
          >
            表面吸附離子排斥
          </UButton>
          <UButton
            size="xs"
            :variant="stabilizationMode === 'sickle' ? 'solid' : 'soft'"
            :color="stabilizationMode === 'sickle' ? 'error' : 'neutral'"
            @click="stabilizationMode = 'sickle'; emit('complete')"
          >
            鐮刀型紅血球貧血
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
          <template v-if="stabilizationMode === 'emulsion'">
            <div class="font-bold text-teal-800 dark:text-teal-300 mb-1">
              乳化劑（Emulsifying Agent）：硬脂酸鈉 CH<sub>3</sub>(CH<sub>2</sub>)<sub>16</sub>COO<sup>−</sup>Na<sup>+</sup>
            </div>
            疏水油滴在水中原本會聚成油膜，但肥皂與人體膽汁含有「兩親性」分子：<strong>非極性疏水長尾</strong>靠色散力插入油滴內部，<strong>帶負電的親水頭端（−COO<sup>−</sup>）</strong>朝外與水分子水合，並在油滴外圍形成負電保護殼互相排斥，使油脂穩定乳化懸浮在水中！
          </template>
          <template v-else-if="stabilizationMode === 'ions'">
            <div class="font-bold text-teal-800 dark:text-teal-300 mb-1">
              表面吸附（Adsorption）離子穩定疏水膠體
            </div>
            某些疏水膠體粒子會在表面<strong>吸附</strong>一層帶負電的陰離子（注意：吸附 <em>adsorption</em> 是附著在表面，不同於像海綿吸入內部的吸收 <em>absorption</em>）。相鄰膠體粒子因為同性電荷彼此靜電排斥，無法撞在一起凝聚沉澱。
          </template>
          <template v-else>
            <div class="font-bold text-rose-700 dark:text-rose-400 mb-1">
              單一胺基酸突變造成的膠體聚集：鐮刀型紅血球貧血
            </div>
            正常血紅素表面帶有極性親水基團（<strong>−CH<sub>2</sub>CH<sub>2</sub>COOH</strong>），使其像親水膠體般穩定懸浮在紅血球中；但患者因基因突變，該位置被換成非極性疏水基團（<strong>−CH(CH<sub>3</sub>)<sub>2</sub></strong>），導致缺氧血紅素溶解度大降、彼此聚集結晶，把圓盤紅血球撐成易阻塞微血管的鐮刀狀！
          </template>
        </div>
      </div>

      <!-- Brownian motion -->
      <div class="lg:col-span-5 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-3">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
            布朗運動（Brownian Motion）：粒子越大，擴散越慢
          </div>
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-700 dark:text-stone-300 mb-1">
              <span>球形膠體粒子半徑 r（20 °C 水中）</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-400">{{ radiusNm }} nm</span>
            </div>
            <input
              v-model.number="logRadius"
              type="range"
              min="0"
              max="3"
              step="0.25"
              class="chem-slider"
              @input="emit('complete')"
            >
          </div>
          <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3">
            <div class="text-xs text-slate-500 dark:text-stone-400">1 小時內平均自由程（Mean Free Path）</div>
            <div class="font-mono text-xl font-bold text-amber-700 dark:text-amber-400 mt-0.5">
              {{ meanFreePathMm.toFixed(3) }} mm
            </div>
            <div class="text-xs text-slate-500 dark:text-stone-400 mt-1">
              1 nm → 1.23 mm ｜ 10 nm → 0.390 mm ｜ 100 nm → 0.123 mm ｜ 1000 nm → 0.039 mm
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
