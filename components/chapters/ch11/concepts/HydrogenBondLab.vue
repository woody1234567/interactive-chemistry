<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  GROUP_HYDRIDES_BP,
  HBOND_CANDIDATES,
  IMF_ENERGY_RANGES,
  IMF_RANKING_CHALLENGES
} from '~/utils/ch11Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeGroup = ref<14 | 15 | 16 | 17 | 'all'>('all')
const waterMode = ref<'ice' | 'liquid'>('ice')
const ionMode = ref<'na' | 'cl'>('na')
const selectedCandidateId = ref(HBOND_CANDIDATES[1]!.id)

// Ranking challenge state
const challengeIdx = ref(0)
const userOrder = ref<string[]>([])

const currentChallenge = computed(() => IMF_RANKING_CHALLENGES[challengeIdx.value]!)
const selectedCandidate = computed(
  () => HBOND_CANDIDATES.find((c) => c.id === selectedCandidateId.value) ?? HBOND_CANDIDATES[0]!
)

// SVG coordinates for Hydrides chart: MW 0..145 -> x 48..370, BP 100..400 -> y 190..20
function mapX(mw: number) {
  return 48 + (mw / 145) * 322
}
function mapY(bp: number) {
  return 190 - ((bp - 100) / 300) * 170
}

const isRankingComplete = computed(() => userOrder.value.length === currentChallenge.value.items.length)
const isRankingCorrect = computed(() => {
  if (!isRankingComplete.value) return false
  return userOrder.value.every((id, idx) => {
    const item = currentChallenge.value.items.find((i) => i.id === id)
    return item?.rank === idx + 1
  })
})

function togglePick(id: string) {
  emit('complete')
  const existing = userOrder.value.indexOf(id)
  if (existing >= 0) {
    userOrder.value = userOrder.value.slice(0, existing)
  } else {
    userOrder.value = [...userOrder.value, id]
  }
}

function switchChallenge(idx: number) {
  challengeIdx.value = idx
  userOrder.value = []
  emit('complete')
}

function resetDefaults() {
  activeGroup.value = 'all'
  waterMode.value = 'ice'
  ionMode.value = 'na'
  selectedCandidateId.value = HBOND_CANDIDATES[1]!.id
  challengeIdx.value = 0
  userOrder.value = []
}
</script>

<template>
  <section
    id="sec-hydrogen-bond"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          核心概念 · 特殊強分子間作用力
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          氫鍵、離子–偶極力與沸點排序策略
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

    <div class="mt-3 rounded-xl border-l-4 border-rose-400 bg-rose-50/60 dark:bg-rose-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300 mb-1">
        背景故事 · 為什麼冰會浮在水面，守護冬天的湖泊生命？
      </div>
      絕大多數物質凝固時體積縮小、固體密度大於液體，但水卻是珍貴的例外：0 °C 的冰密度只有 <strong>0.917 g/mL</strong>，比液態水（<strong>1.00 g/mL</strong>）更輕！這使結冰由湖面開始並隔絕冷空氣，湖底生物才得以過冬。除此之外，分子量只有 18 u 的水沸點高達 373 K（100 °C），而 DNA 雙股螺旋也能穩定配對——這一切都源自<strong>氫鍵（Hydrogen Bonding）</strong>。
    </div>

    <!-- Part 1: Group 14-17 Hydrides Boiling Point Anomaly -->
    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span class="text-xs font-bold text-slate-800 dark:text-stone-200">
            第 14–17 族氫化物沸點異常圖
          </span>
          <div class="flex flex-wrap gap-1.5">
            <UButton
              v-for="g in (['all', 14, 15, 16, 17] as const)"
              :key="g"
              size="xs"
              :color="activeGroup === g ? 'primary' : 'neutral'"
              :variant="activeGroup === g ? 'solid' : 'outline'"
              @click="activeGroup = g; emit('complete')"
            >
              {{ g === 'all' ? '全部' : `第 ${g} 族` }}
            </UButton>
          </div>
        </div>

        <svg
          viewBox="0 0 390 225"
          class="w-full h-auto max-w-full select-none"
          role="img"
          aria-label="第14至17族氫化物沸點隨分子量變化折線圖"
        >
          <rect x="0" y="0" width="390" height="225" rx="6" fill="var(--chem-svg-surface)" />

          <!-- Grid lines -->
          <g v-for="bp in [100, 150, 200, 250, 300, 350, 400]" :key="bp">
            <line
              x1="48"
              :y1="mapY(bp)"
              x2="372"
              :y2="mapY(bp)"
              stroke="var(--chem-svg-grid)"
              stroke-width="1"
            />
            <text
              x="42"
              :y="mapY(bp) + 4"
              text-anchor="end"
              font-size="11"
              fill="var(--chem-svg-muted)"
            >
              {{ bp }}
            </text>
          </g>

          <!-- Axes -->
          <line x1="48" y1="18" x2="48" y2="190" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
          <line x1="48" y1="190" x2="374" y2="190" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
          <text x="210" y="216" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)">
            分子量（u）
          </text>
          <text x="14" y="106" text-anchor="middle" font-size="11" fill="var(--chem-svg-muted)" transform="rotate(-90 14 106)">
            沸點 (K)
          </text>

          <!-- Series lines and points -->
          <g
            v-for="series in GROUP_HYDRIDES_BP"
            :key="series.group"
            :opacity="activeGroup === 'all' || activeGroup === series.group ? 1 : 0.16"
          >
            <polyline
              :points="series.points.map((pt) => `${mapX(pt.mw)},${mapY(pt.bpK)}`).join(' ')"
              fill="none"
              :stroke="series.color"
              stroke-width="2.2"
            />
            <g v-for="pt in series.points" :key="pt.formula">
              <circle
                :cx="mapX(pt.mw)"
                :cy="mapY(pt.bpK)"
                :r="pt.hasHBond ? 5.5 : 3.8"
                :fill="series.color"
                stroke="var(--chem-svg-point-stroke)"
                stroke-width="1.5"
              />
              <text
                v-if="pt.hasHBond || pt.formula === 'CH₄' || pt.formula === 'H₂Te' || pt.formula === 'SnH₄'"
                :x="mapX(pt.mw) + (pt.mw < 30 ? 8 : -4)"
                :y="mapY(pt.bpK) + (pt.formula === 'NH₃' ? 4 : -6)"
                font-size="11"
                :font-weight="pt.hasHBond ? '700' : '500'"
                :fill="pt.hasHBond ? series.color : 'var(--chem-svg-text)'"
              >
                {{ pt.formula }}
              </text>
            </g>
          </g>
        </svg>

        <p class="mt-2 text-xs text-slate-600 dark:text-stone-400">
          第 14 族（CH₄ → SnH₄）因非極性僅受分散力影響，沸點隨分子量穩定上升；但 <strong>H₂O、HF、NH₃</strong> 因氫鍵而大幅偏離趨勢！
        </p>
      </div>

      <!-- Ice vs Liquid Water & Ion-Dipole -->
      <div class="lg:col-span-5 min-w-0 space-y-4">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span class="text-xs font-bold text-slate-800 dark:text-stone-200">
              冰晶孔洞 vs. 液態水密度
            </span>
            <div class="flex gap-1.5">
              <UButton
                size="xs"
                :color="waterMode === 'ice' ? 'primary' : 'neutral'"
                :variant="waterMode === 'ice' ? 'solid' : 'outline'"
                @click="waterMode = 'ice'; emit('complete')"
              >
                固態冰 (0.917)
              </UButton>
              <UButton
                size="xs"
                :color="waterMode === 'liquid' ? 'primary' : 'neutral'"
                :variant="waterMode === 'liquid' ? 'solid' : 'outline'"
                @click="waterMode = 'liquid'; emit('complete')"
              >
                液態水 (1.00)
              </UButton>
            </div>
          </div>

          <svg
            viewBox="0 0 260 135"
            class="w-full h-auto max-w-[260px] mx-auto md:max-w-none select-none"
            role="img"
            aria-label="冰晶六角開放結構與液態水比較"
          >
            <rect x="0" y="0" width="260" height="135" rx="6" fill="var(--chem-svg-surface)" />
            <g v-if="waterMode === 'ice'">
              <!-- Open hexagonal ring -->
              <polygon
                points="130,22 178,46 178,92 130,116 82,92 82,46"
                fill="var(--chem-svg-area-teal)"
                fill-opacity="0.3"
                stroke="#0d9488"
                stroke-width="2"
                stroke-dasharray="4 3"
              />
              <circle
                v-for="([cx, cy], idx) in [[130, 22], [178, 46], [178, 92], [130, 116], [82, 92], [82, 46]]"
                :key="idx"
                :cx="cx"
                :cy="cy"
                r="8"
                fill="#e11d48"
                stroke="var(--chem-svg-point-stroke)"
                stroke-width="1.5"
              />
              <text x="130" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)">
                空心六角孔洞
              </text>
            </g>
            <g v-else>
              <!-- Collapsed denser packing -->
              <circle
                v-for="([cx, cy], idx) in [[96, 42], [128, 36], [162, 46], [112, 70], [146, 68], [88, 92], [124, 98], [160, 94], [132, 62]]"
                :key="idx"
                :cx="cx"
                :cy="cy"
                r="8"
                fill="#0d9488"
                stroke="var(--chem-svg-point-stroke)"
                stroke-width="1.5"
              />
              <text x="130" y="124" text-anchor="middle" font-size="11" font-weight="600" fill="var(--chem-svg-teal-text)">
                結構部分坍塌 · 分子更緊密
              </text>
            </g>
          </svg>
        </div>

        <!-- Ion-Dipole Mini Lab -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span class="text-xs font-bold text-slate-800 dark:text-stone-200">
              離子–偶極力（Ion–Dipole, &gt; 50 kJ/mol）
            </span>
            <div class="flex gap-1.5">
              <UButton
                size="xs"
                :color="ionMode === 'na' ? 'primary' : 'neutral'"
                :variant="ionMode === 'na' ? 'solid' : 'outline'"
                @click="ionMode = 'na'; emit('complete')"
              >
                Na⁺ 陽離子
              </UButton>
              <UButton
                size="xs"
                :color="ionMode === 'cl' ? 'primary' : 'neutral'"
                :variant="ionMode === 'cl' ? 'solid' : 'outline'"
                @click="ionMode = 'cl'; emit('complete')"
              >
                Cl⁻ 陰離子
              </UButton>
            </div>
          </div>
          <p class="text-xs leading-relaxed text-slate-600 dark:text-stone-400">
            {{
              ionMode === 'na'
                ? '帶正電的 Na⁺ 會吸引水分子帶局部負電的氧端（O, δ−）朝內包圍，形成穩定水合殼層，使食鹽易溶於水。'
                : '帶負電的 Cl⁻ 會吸引水分子帶局部正電的氫端（H, δ+）朝內包圍，正負電荷越大、偶極矩越強，離子–偶極力越強。'
            }}
          </p>
        </div>
      </div>
    </div>

    <!-- Part 2: Hydrogen Bond Detector -->
    <div class="mt-5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4">
      <div class="text-xs font-bold text-slate-800 dark:text-stone-200 mb-2">
        氫鍵條件檢查器（須具備「直接鍵結於 N、O 或 F 的 H」＋「鄰近 N、O 或 F 上的孤對電子」）
      </div>
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="cand in HBOND_CANDIDATES"
          :key="cand.id"
          size="xs"
          :color="selectedCandidateId === cand.id ? 'primary' : 'neutral'"
          :variant="selectedCandidateId === cand.id ? 'solid' : 'outline'"
          @click="selectedCandidateId = cand.id; emit('complete')"
        >
          {{ cand.formula }} ({{ cand.nameZh }})
        </UButton>
      </div>
      <div class="mt-3 rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <span class="font-bold text-sm text-slate-900 dark:text-stone-100">
              {{ selectedCandidate.nameZh }}（{{ selectedCandidate.formula }}）
            </span>
            <UBadge :color="selectedCandidate.canHBondSelf ? 'success' : 'error'" variant="subtle">
              {{ selectedCandidate.canHBondSelf ? '同類分子間可形成氫鍵' : '同類分子間無法形成氫鍵' }}
            </UBadge>
          </div>
          <div class="text-xs font-medium text-teal-700 dark:text-teal-300 mt-1">
            鍵結特徵：{{ selectedCandidate.bondType }}
          </div>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-stone-400 mt-1">
            {{ selectedCandidate.explanation }}
          </p>
        </div>
      </div>
    </div>

    <!-- Part 3: IMF Summary Table + Boiling Point Ranking Challenge -->
    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div class="lg:col-span-6 min-w-0">
        <div class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-stone-400 mb-2">
          四大分子間作用力強度總覽
        </div>
        <div class="w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
          <table class="w-full text-left text-xs border-collapse">
            <thead class="bg-stone-100/80 dark:bg-stone-800/80 text-slate-700 dark:text-stone-200">
              <tr>
                <th class="px-3 py-2 font-semibold">作用力</th>
                <th class="px-3 py-2 font-semibold">典型能量</th>
                <th class="px-3 py-2 font-semibold">適用對象</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-200 dark:divide-stone-800 text-slate-700 dark:text-stone-300">
              <tr v-for="row in IMF_ENERGY_RANGES" :key="row.nameEn">
                <td class="px-3 py-2 font-medium text-slate-900 dark:text-stone-100 whitespace-nowrap">
                  {{ row.nameZh }}
                </td>
                <td class="px-3 py-2 font-mono whitespace-nowrap text-teal-700 dark:text-teal-300">
                  {{ row.energyRange }}
                </td>
                <td class="px-3 py-2">{{ row.occursIn }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Interactive Boiling Point Ranking Challenge -->
      <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span class="text-xs font-bold text-slate-800 dark:text-stone-200">
            實戰挑戰 · 預測沸點由低到高
          </span>
          <div class="flex gap-1.5">
            <UButton
              v-for="(ch, idx) in IMF_RANKING_CHALLENGES"
              :key="ch.id"
              size="xs"
              :color="challengeIdx === idx ? 'primary' : 'neutral'"
              :variant="challengeIdx === idx ? 'solid' : 'outline'"
              @click="switchChallenge(idx)"
            >
              題組 {{ idx + 1 }}
            </UButton>
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-stone-400 mb-3">
          {{ currentChallenge.prompt }}
        </p>
        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="item in currentChallenge.items"
            :key="item.id"
            size="xs"
            :color="userOrder.includes(item.id) ? 'primary' : 'neutral'"
            :variant="userOrder.includes(item.id) ? 'solid' : 'outline'"
            @click="togglePick(item.id)"
          >
            <span v-if="userOrder.includes(item.id)" class="mr-1 font-mono">
              #{{ userOrder.indexOf(item.id) + 1 }}
            </span>
            {{ item.formula }}
          </UButton>
        </div>

        <div v-if="userOrder.length > 0" class="mt-3 text-xs font-mono text-slate-700 dark:text-stone-300">
          目前順序：{{ userOrder.map((id) => currentChallenge.items.find((i) => i.id === id)?.formula).join(' < ') }}
        </div>

        <UAlert
          v-if="isRankingComplete"
          class="mt-3"
          :color="isRankingCorrect ? 'success' : 'error'"
          variant="soft"
          :title="isRankingCorrect ? '完全正確！掌握了沸點比較策略' : '順序還差一點，再檢查作用力種類與分子量！'"
          :description="currentChallenge.explanation"
        />
      </div>
    </div>
  </section>
</template>
