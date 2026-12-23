<script setup lang="ts">
import {
  AMINO_ACIDS_20,
  acidToBaseRatio,
  diproticAminoAcidSpeciation,
  mapLinear,
  triproticAcidicAminoAcidSpeciation
} from '~/utils/ch24Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const pH = ref(7.4)
const aaModel = ref<'serine' | 'glutamic'>('serine')
const filterCat = ref<'all' | 'nonpolar' | 'polar' | 'aromatic' | 'basic' | 'acidic' | 'essential'>('all')
const activeLevel = ref<1 | 2 | 3 | 4>(1)
const interacted = ref(false)

const serSpec = computed(() => diproticAminoAcidSpeciation(pH.value, 2.19, 9.21))
const gluSpec = computed(() => triproticAcidicAminoAcidSpeciation(pH.value, 2.1, 4.07, 9.47))
const glyBloodRatio = computed(() => acidToBaseRatio(9.8, pH.value))

const filteredAAs = computed(() => {
  if (filterCat.value === 'all') return AMINO_ACIDS_20
  if (filterCat.value === 'essential') return AMINO_ACIDS_20.filter((a) => a.essential)
  return AMINO_ACIDS_20.filter((a) => a.category === filterCat.value)
})

const catLabels: Record<string, string> = {
  all: '全部 (20)',
  essential: '必需 (9)',
  nonpolar: '非極性',
  polar: '極性',
  aromatic: '芳香族',
  basic: '鹼性 (+1)',
  acidic: '酸性 (−1)'
}

const structureLevels = {
  1: { title: '一級結構 (Primary)', bond: '共價胜肽鍵（醯胺鍵）', desc: '由 N 端到 C 端的胺基酸排列順序。哪怕只換錯一個胺基酸（如血紅素 146 號鏈），就可能造成鐮刀型貧血。' },
  2: { title: '二級結構 (Secondary)', bond: '主鏈骨架 N–H···O=C 氫鍵', desc: '多胜肽局部盤旋成 α-螺旋（α-helix）或並排摺成 β-摺板（β-sheet），氫鍵發生在骨架而非側鏈。' },
  3: { title: '三級結構 (Tertiary)', bond: '疏水作用、氫鍵、離子力、雙硫鍵', desc: '整條鏈摺疊成具生物活性的 3D 立體形狀；水溶性球狀蛋白會把疏水側鏈藏進內部、極性側鏈朝向水。' },
  4: { title: '四級結構 (Quaternary)', bond: '非共價作用組裝多個次單元', desc: '兩條以上各自摺疊好的多胜肽鏈聚合成大型複合體，例如由 4 個次單元（2 α + 2 β）構成的血紅素。' }
}

const serCurves = computed(() => {
  const pos: string[] = []
  const zwi: string[] = []
  const neg: string[] = []
  for (let xPh = 0; xPh <= 14; xPh += 0.25) {
    const s = diproticAminoAcidSpeciation(xPh, 2.19, 9.21)
    const x = mapLinear(xPh, 0, 14, 38, 360)
    pos.push(`${x.toFixed(1)},${mapLinear(s.fPos, 0, 1, 142, 22).toFixed(1)}`)
    zwi.push(`${x.toFixed(1)},${mapLinear(s.fZwitter, 0, 1, 142, 22).toFixed(1)}`)
    neg.push(`${x.toFixed(1)},${mapLinear(s.fNeg, 0, 1, 142, 22).toFixed(1)}`)
  }
  return { pos: pos.join(' '), zwi: zwi.join(' '), neg: neg.join(' ') }
})

const gluCurves = computed(() => {
  const p1: string[] = []
  const z0: string[] = []
  const m1: string[] = []
  const m2: string[] = []
  for (let xPh = 0; xPh <= 14; xPh += 0.25) {
    const s = triproticAcidicAminoAcidSpeciation(xPh, 2.1, 4.07, 9.47)
    const x = mapLinear(xPh, 0, 14, 38, 360)
    p1.push(`${x.toFixed(1)},${mapLinear(s.fPlus1, 0, 1, 142, 22).toFixed(1)}`)
    z0.push(`${x.toFixed(1)},${mapLinear(s.fZero, 0, 1, 142, 22).toFixed(1)}`)
    m1.push(`${x.toFixed(1)},${mapLinear(s.fMinus1, 0, 1, 142, 22).toFixed(1)}`)
    m2.push(`${x.toFixed(1)},${mapLinear(s.fMinus2, 0, 1, 142, 22).toFixed(1)}`)
  }
  return { p1: p1.join(' '), z0: z0.join(' '), m1: m1.join(' '), m2: m2.join(' ') }
})

const markerX = computed(() => mapLinear(pH.value, 0, 14, 38, 360))

function markDone() {
  if (!interacted.value) {
    interacted.value = true
    emit('complete')
  }
}

function resetLab() {
  pH.value = 7.4
  aaModel.value = 'serine'
  filterCat.value = 'all'
  activeLevel.value = 1
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex flex-wrap items-center gap-2">
          <UBadge color="success" variant="subtle" size="xs">24-8 互動實驗</UBadge>
          <h2 class="text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
            胺基酸兩性離子、pH 分布與蛋白質四級結構
          </h2>
        </div>
        <p class="mt-1 text-xs text-slate-600 sm:text-sm dark:text-stone-400">
          Amino Acids, Zwitterions, Peptide Bonds &amp; Protein Folding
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

    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-emerald-950/35 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
        背景故事 · 20 種積木如何摺疊出肌肉、抗體與酵素？
      </div>
      人體乾重約一半都是蛋白質！所有蛋白質都由 α-胺基酸串成，它們在同一分子裡同時帶著酸性羧基與鹼性胺基，會隨環境 pH 改變帶電狀態，再經由氫鍵、疏水作用與雙硫鍵精準摺疊出立體機能。
    </div>

    <!-- pH Speciation Simulator -->
    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <div class="min-w-0 lg:col-span-5 space-y-4">
        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/50 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-bold text-slate-800 dark:text-stone-200">一、pH 兩性離子模擬</span>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                size="xs"
                :color="aaModel === 'serine' ? 'success' : 'neutral'"
                :variant="aaModel === 'serine' ? 'solid' : 'outline'"
                @click="aaModel = 'serine'; markDone()"
              >
                絲胺酸 (2 pKa)
              </UButton>
              <UButton
                size="xs"
                :color="aaModel === 'glutamic' ? 'success' : 'neutral'"
                :variant="aaModel === 'glutamic' ? 'solid' : 'outline'"
                @click="aaModel = 'glutamic'; markDone()"
              >
                麩胺酸 (3 pKa)
              </UButton>
            </div>
          </div>
          <div>
            <div class="mb-1 flex justify-between text-xs text-slate-600 dark:text-stone-300">
              <span>溶液 pH</span>
              <span class="font-bold text-emerald-700 dark:text-emerald-300">pH = {{ pH.toFixed(1) }}</span>
            </div>
            <USlider
              v-model="pH"
              :min="0"
              :max="14"
              :step="0.1"
              color="success"
              @update:model-value="markDone"
            />
          </div>
          <div class="grid grid-cols-2 gap-2.5">
            <div class="rounded-lg border border-stone-200 bg-white p-2.5 dark:border-stone-700 dark:bg-stone-900">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">平均淨電荷</div>
              <div class="text-lg font-extrabold text-emerald-700 dark:text-emerald-300">
                {{ (aaModel === 'serine' ? serSpec.avgCharge : gluSpec.avgCharge).toFixed(2) }}
              </div>
            </div>
            <div class="rounded-lg border border-stone-200 bg-white p-2.5 dark:border-stone-700 dark:bg-stone-900">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">甘胺酸 [HA]/[A⁻]</div>
              <div class="text-sm font-extrabold text-amber-700 dark:text-amber-300">
                {{ glyBloodRatio > 999 ? glyBloodRatio.toExponential(2) : glyBloodRatio.toFixed(1) }}
              </div>
              <div class="text-[10px] text-slate-500 dark:text-stone-400">pKa = 9.8</div>
            </div>
          </div>
          <p v-if="aaModel === 'serine'" class="text-xs text-slate-600 dark:text-stone-300">
            +1 陽離子：<strong>{{ (serSpec.fPos * 100).toFixed(1) }}%</strong> · 0 兩性離子：<strong>{{ (serSpec.fZwitter * 100).toFixed(1) }}%</strong> · −1 陰離子：<strong>{{ (serSpec.fNeg * 100).toFixed(1) }}%</strong>
          </p>
          <p v-else class="text-xs text-slate-600 dark:text-stone-300">
            +1：<strong>{{ (gluSpec.fPlus1 * 100).toFixed(1) }}%</strong> · 0：<strong>{{ (gluSpec.fZero * 100).toFixed(1) }}%</strong> · −1：<strong>{{ (gluSpec.fMinus1 * 100).toFixed(1) }}%</strong> · −2：<strong>{{ (gluSpec.fMinus2 * 100).toFixed(1) }}%</strong>
          </p>
        </div>

        <!-- 4 levels of structure -->
        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/50 space-y-2.5">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200">二、蛋白質四級結構階梯</div>
          <div class="flex flex-wrap gap-1.5">
            <UButton
              v-for="lv in ([1, 2, 3, 4] as const)"
              :key="lv"
              size="xs"
              :color="activeLevel === lv ? 'success' : 'neutral'"
              :variant="activeLevel === lv ? 'solid' : 'outline'"
              @click="activeLevel = lv; markDone()"
            >
              {{ lv }} 級
            </UButton>
          </div>
          <div class="rounded-lg border border-stone-200 bg-white p-3 dark:border-stone-700 dark:bg-stone-900 space-y-1">
            <div class="text-xs font-bold text-emerald-700 dark:text-emerald-300">{{ structureLevels[activeLevel].title }}</div>
            <div class="text-[11px] font-semibold text-amber-700 dark:text-amber-300">主要作用力：{{ structureLevels[activeLevel].bond }}</div>
            <p class="text-xs leading-relaxed text-slate-600 dark:text-stone-300">{{ structureLevels[activeLevel].desc }}</p>
          </div>
        </div>
      </div>

      <!-- Speciation SVG -->
      <div class="min-w-0 lg:col-span-7 space-y-4">
        <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 dark:border-stone-800 dark:bg-stone-800/40">
          <div class="mb-2 text-xs font-semibold text-slate-700 dark:text-stone-200">
            {{ aaModel === 'serine' ? '絲胺酸（pKa₁ 2.19, pKa₂ 9.21）物種分布曲線' : '麩胺酸（pKa 2.10, 4.07, 9.47）物種分布曲線' }}
          </div>
          <svg
            viewBox="0 0 380 175"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="胺基酸在不同pH下的離子分布曲線"
          >
            <line x1="38" y1="142" x2="360" y2="142" stroke="var(--chem-svg-axis)" stroke-width="1.4" />
            <line x1="38" y1="22" x2="38" y2="142" stroke="var(--chem-svg-axis)" stroke-width="1.4" />
            <line v-for="phTick in [2, 4, 6, 8, 10, 12]" :key="phTick" :x1="mapLinear(phTick, 0, 14, 38, 360)" y1="22" :x2="mapLinear(phTick, 0, 14, 38, 360)" y2="142" stroke="var(--chem-svg-grid)" />
            <text v-for="phTick in [0, 2, 4, 6, 8, 10, 12, 14]" :key="`lbl-${phTick}`" :x="mapLinear(phTick, 0, 14, 38, 360)" y="156" text-anchor="middle" class="fill-slate-600 dark:fill-stone-400" font-size="10">{{ phTick }}</text>
            <text x="199" y="170" text-anchor="middle" class="fill-slate-600 dark:fill-stone-400" font-size="10">pH</text>
            <text x="32" y="26" text-anchor="end" class="fill-slate-600 dark:fill-stone-400" font-size="10">1.0</text>
            <text x="32" y="85" text-anchor="end" class="fill-slate-600 dark:fill-stone-400" font-size="10">0.5</text>
            <text x="32" y="144" text-anchor="end" class="fill-slate-600 dark:fill-stone-400" font-size="10">0</text>

            <template v-if="aaModel === 'serine'">
              <polyline :points="serCurves.pos" fill="none" stroke="#e11d48" stroke-width="2.2" />
              <polyline :points="serCurves.zwi" fill="none" stroke="#059669" stroke-width="2.5" />
              <polyline :points="serCurves.neg" fill="none" stroke="#2563eb" stroke-width="2.2" />
            </template>
            <template v-else>
              <polyline :points="gluCurves.p1" fill="none" stroke="#e11d48" stroke-width="2.2" />
              <polyline :points="gluCurves.z0" fill="none" stroke="#d97706" stroke-width="2.2" />
              <polyline :points="gluCurves.m1" fill="none" stroke="#059669" stroke-width="2.5" />
              <polyline :points="gluCurves.m2" fill="none" stroke="#2563eb" stroke-width="2.2" />
            </template>

            <line :x1="markerX" y1="22" :x2="markerX" y2="142" stroke="#0d9488" stroke-width="1.8" stroke-dasharray="4 3" />
          </svg>
          <div class="mt-2 flex flex-wrap gap-3 text-[11px] text-slate-600 dark:text-stone-300">
            <span class="font-semibold text-rose-600 dark:text-rose-400">● +1 型</span>
            <span v-if="aaModel === 'glutamic'" class="font-semibold text-amber-600 dark:text-amber-400">● 0 兩性離子</span>
            <span class="font-semibold text-emerald-600 dark:text-emerald-400">● {{ aaModel === 'serine' ? '0 兩性離子' : '−1 型' }}</span>
            <span class="font-semibold text-blue-600 dark:text-blue-400">● {{ aaModel === 'serine' ? '−1 型' : '−2 型' }}</span>
          </div>
        </div>

        <!-- 20 Amino Acids Explorer -->
        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/50 space-y-3">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
            三、20 種人體常見胺基酸分類（粗體為必需胺基酸）
          </div>
          <div class="flex flex-wrap gap-1.5">
            <UButton
              v-for="(lbl, key) in catLabels"
              :key="key"
              size="xs"
              :color="filterCat === key ? 'success' : 'neutral'"
              :variant="filterCat === key ? 'solid' : 'outline'"
              @click="filterCat = key as typeof filterCat; markDone()"
            >
              {{ lbl }}
            </UButton>
          </div>
          <div class="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <div
              v-for="aa in filteredAAs"
              :key="aa.code3"
              class="rounded-lg border p-2 text-xs"
              :class="
                aa.essential
                  ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-700 dark:bg-emerald-950/40'
                  : 'border-stone-200 bg-white dark:border-stone-700 dark:bg-stone-900'
              "
            >
              <div class="flex items-center justify-between">
                <span class="font-bold text-slate-900 dark:text-stone-100">{{ aa.code3 }}</span>
                <UBadge
                  size="xs"
                  variant="subtle"
                  :color="aa.chargeAtPh7 === 1 ? 'info' : aa.chargeAtPh7 === -1 ? 'error' : 'neutral'"
                >
                  {{ aa.chargeAtPh7 === 1 ? '+' : aa.chargeAtPh7 === -1 ? '−' : '0' }}
                </UBadge>
              </div>
              <div class="mt-0.5 text-[11px] text-slate-700 dark:text-stone-300" :class="{ 'font-bold': aa.essential }">
                {{ aa.nameZh }} ({{ aa.code1 }})
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
