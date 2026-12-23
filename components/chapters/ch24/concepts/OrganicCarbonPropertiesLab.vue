<script setup lang="ts">
import {
  CARBON_GEOMETRIES,
  ORGANIC_BOND_DATA,
  type CarbonHybridization
} from '~/utils/ch24Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedHybrid = ref<CarbonHybridization>('sp3')
const tailLength = ref(12)
const hasPolarHead = ref(true)
const interacted = ref(false)

const currentGeo = computed(
  () => CARBON_GEOMETRIES.find((g) => g.id === selectedHybrid.value) ?? CARBON_GEOMETRIES[0]!
)

const solubilityStatus = computed(() => {
  if (!hasPolarHead.value) {
    return {
      label: '高度疏水（難溶於水）',
      color: 'warning' as const,
      desc: '整條分子只有非極性 C–C 與 C–H 鍵，會浮在水面上或溶於汽油、油脂等非極性溶劑。'
    }
  }
  if (tailLength.value <= 3) {
    return {
      label: '易溶於水（親水性極性分子）',
      color: 'success' as const,
      desc: '碳鏈短且具極性官能基（如 –OH 或 –COOH），可與水分子形成氫鍵並均勻互溶。'
    }
  }
  if (tailLength.value <= 7) {
    return {
      label: '微溶於水（雙親性增強）',
      color: 'primary' as const,
      desc: '疏水碳鏈變長開始抵抗溶於水，但極性頭部仍能部分吸引水分子。'
    }
  }
  return {
    label: '介面活性劑（肥皂／清潔劑行為）',
    color: 'primary' as const,
    desc: '長非極性尾巴插入油污，極性離子頭部朝向水中，可在油水介面形成微胞帶走油漬。'
  }
})

function markDone() {
  if (!interacted.value) {
    interacted.value = true
    emit('complete')
  }
}

function selectHybrid(id: CarbonHybridization) {
  selectedHybrid.value = id
  markDone()
}

function toggleHead(val: boolean) {
  hasPolarHead.value = val
  markDone()
}

function resetLab() {
  selectedHybrid.value = 'sp3'
  tailLength.value = 12
  hasPolarHead.value = true
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex flex-wrap items-center gap-2">
          <UBadge color="primary" variant="subtle" size="xs">24-1 互動實驗</UBadge>
          <h2 class="text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
            碳的混成幾何、鍵極性與介面活性
          </h2>
        </div>
        <p class="mt-1 text-xs text-slate-600 sm:text-sm dark:text-stone-400">
          Carbon Hybridization, Bond Polarity &amp; Surfactant Behavior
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

    <!-- Self-contained Background Story -->
    <div class="rounded-xl border-l-4 border-teal-400 bg-teal-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-teal-950/35 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
        背景故事 · 為什麼肥皂洗得掉油，清水卻不行？
      </div>
      咖啡裡的咖啡因、橘子裡的維生素 C、沙拉上的橄欖油與洗手台上的肥皂，全都是含碳的「有機化合物」。碳有 4 個價電子，幾乎總是形成 4 個共價鍵，能串出直鏈、支鏈與環狀骨架；而真正決定分子「溶不溶水、容不容易反應」的關鍵，則是接在碳骨架上的<strong>極性官能基</strong>。
    </div>

    <!-- Part A: Hybridization Geometry Explorer -->
    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <div class="min-w-0 lg:col-span-5 space-y-4">
        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/50 space-y-3">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
            一、切換碳原子的混成軌域與幾何
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="g in CARBON_GEOMETRIES"
              :key="g.id"
              size="xs"
              :color="selectedHybrid === g.id ? 'primary' : 'neutral'"
              :variant="selectedHybrid === g.id ? 'solid' : 'outline'"
              @click="selectHybrid(g.id)"
            >
              {{ g.label }}
            </UButton>
          </div>
          <div class="grid grid-cols-2 gap-2.5 pt-1">
            <div class="rounded-lg border border-stone-200 bg-white p-2.5 dark:border-stone-700 dark:bg-stone-900">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">理想鍵角</div>
              <div class="text-lg font-extrabold text-teal-700 dark:text-teal-300">
                {{ currentGeo.angleDeg }}°
              </div>
            </div>
            <div class="rounded-lg border border-stone-200 bg-white p-2.5 dark:border-stone-700 dark:bg-stone-900">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">幾何形狀</div>
              <div class="text-sm font-bold text-slate-900 dark:text-stone-100">
                {{ currentGeo.geometryZh }}
              </div>
              <div class="text-[11px] text-slate-500 dark:text-stone-400">{{ currentGeo.geometryEn }}</div>
            </div>
          </div>
          <p class="text-xs leading-relaxed text-slate-600 dark:text-stone-300">
            代表分子：<strong>{{ currentGeo.exampleName }}</strong>（{{ currentGeo.exampleFormula }}）。{{ currentGeo.noteZh }}
          </p>
        </div>

        <!-- Surfactant Controls -->
        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/50 space-y-3">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
            二、調整分子碳鏈長度與極性頭部
          </div>
          <div>
            <div class="mb-1 flex items-center justify-between text-xs text-slate-600 dark:text-stone-300">
              <span>非極性碳氫鏈長度</span>
              <span class="font-bold text-teal-700 dark:text-teal-300">C<sub>{{ tailLength }}</sub></span>
            </div>
            <USlider
              v-model="tailLength"
              :min="1"
              :max="17"
              :step="1"
              color="primary"
              @update:model-value="markDone"
            />
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              size="xs"
              :color="hasPolarHead ? 'primary' : 'neutral'"
              :variant="hasPolarHead ? 'solid' : 'outline'"
              @click="toggleHead(true)"
            >
              接上極性頭（–COO⁻ / –OH）
            </UButton>
            <UButton
              size="xs"
              :color="!hasPolarHead ? 'warning' : 'neutral'"
              :variant="!hasPolarHead ? 'solid' : 'outline'"
              @click="toggleHead(false)"
            >
              純碳氫骨架（無極性頭）
            </UButton>
          </div>
          <UAlert
            :color="solubilityStatus.color"
            variant="subtle"
            :title="solubilityStatus.label"
            :description="solubilityStatus.desc"
          />
        </div>
      </div>

      <!-- SVG Visualizations -->
      <div class="min-w-0 lg:col-span-7 space-y-4">
        <!-- Carbon Geometry SVG -->
        <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 dark:border-stone-800 dark:bg-stone-800/40">
          <div class="mb-2 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-stone-200">
            <span>碳原子周圍鍵結幾何模型</span>
            <span class="text-teal-700 dark:text-teal-300">{{ currentGeo.exampleFormula }}</span>
          </div>
          <svg
            viewBox="0 0 380 210"
            class="w-full h-auto max-w-full select-none"
            role="img"
            :aria-label="`${currentGeo.geometryZh}碳幾何示意圖`"
          >
            <!-- sp3 Tetrahedral (CH4) -->
            <g v-if="selectedHybrid === 'sp3'">
              <polygon points="190,34 118,158 262,158" fill="var(--chem-svg-area-teal)" fill-opacity="0.35" stroke="#0d9488" stroke-dasharray="4 4" stroke-width="1.2" />
              <line x1="190" y1="108" x2="190" y2="42" stroke="var(--chem-svg-axis)" stroke-width="3" />
              <line x1="190" y1="108" x2="122" y2="152" stroke="var(--chem-svg-axis)" stroke-width="3" />
              <line x1="190" y1="108" x2="258" y2="152" stroke="var(--chem-svg-axis)" stroke-width="4" />
              <line x1="190" y1="108" x2="232" y2="178" stroke="var(--chem-svg-axis)" stroke-width="2" stroke-dasharray="5 3" />
              <path d="M 190 74 A 34 34 0 0 0 162 126" fill="none" stroke="#d97706" stroke-width="1.8" />
              <text x="142" y="96" class="fill-amber-700 dark:fill-amber-300" font-size="12" font-weight="700">109.5°</text>
              <circle cx="190" cy="108" r="18" fill="#0f766e" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
              <text x="190" y="113" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">C</text>
              <circle cx="190" cy="36" r="13" fill="#475569" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
              <text x="190" y="40" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">H</text>
              <circle cx="118" cy="154" r="13" fill="#475569" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
              <text x="118" y="158" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">H</text>
              <circle cx="262" cy="154" r="13" fill="#475569" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
              <text x="262" y="158" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">H</text>
              <circle cx="234" cy="182" r="12" fill="#64748b" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
              <text x="234" y="186" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">H</text>
              <text x="190" y="203" text-anchor="middle" class="fill-slate-600 dark:fill-stone-400" font-size="11">4 條單鍵（sp³）· 碳總共形成 4 鍵</text>
            </g>

            <!-- sp2 Trigonal Planar (CH2O) -->
            <g v-else-if="selectedHybrid === 'sp2'">
              <polygon points="190,34 114,158 266,158" fill="var(--chem-svg-area-amber)" fill-opacity="0.35" stroke="#d97706" stroke-dasharray="4 4" stroke-width="1.2" />
              <!-- Double bond C=O -->
              <line x1="184" y1="108" x2="184" y2="42" stroke="var(--chem-svg-axis)" stroke-width="3" />
              <line x1="196" y1="108" x2="196" y2="42" stroke="#d97706" stroke-width="3" />
              <line x1="190" y1="112" x2="118" y2="156" stroke="var(--chem-svg-axis)" stroke-width="3" />
              <line x1="190" y1="112" x2="262" y2="156" stroke="var(--chem-svg-axis)" stroke-width="3" />
              <path d="M 190 78 A 34 34 0 0 0 160 130" fill="none" stroke="#d97706" stroke-width="1.8" />
              <text x="132" y="102" class="fill-amber-700 dark:fill-amber-300" font-size="12" font-weight="700">120°</text>
              <circle cx="190" cy="112" r="18" fill="#0f766e" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
              <text x="190" y="117" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">C</text>
              <circle cx="190" cy="36" r="15" fill="#e11d48" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
              <text x="190" y="41" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">O</text>
              <circle cx="114" cy="158" r="13" fill="#475569" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
              <text x="114" y="162" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">H</text>
              <circle cx="266" cy="158" r="13" fill="#475569" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
              <text x="266" y="162" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">H</text>
              <text x="190" y="198" text-anchor="middle" class="fill-slate-600 dark:fill-stone-400" font-size="11">2 單鍵 + 1 雙鍵（sp²）· 雙鍵含 1σ + 1π</text>
            </g>

            <!-- sp Linear (CH3CN) -->
            <g v-else>
              <line x1="68" y1="108" x2="178" y2="108" stroke="var(--chem-svg-axis)" stroke-width="3" />
              <!-- Triple bond C≡N -->
              <line x1="196" y1="98" x2="298" y2="98" stroke="#0d9488" stroke-width="2.5" />
              <line x1="196" y1="108" x2="298" y2="108" stroke="var(--chem-svg-axis)" stroke-width="2.8" />
              <line x1="196" y1="118" x2="298" y2="118" stroke="#0d9488" stroke-width="2.5" />
              <path d="M 150 96 A 40 40 0 0 1 230 96" fill="none" stroke="#d97706" stroke-width="1.8" />
              <text x="190" y="69" text-anchor="middle" class="fill-amber-700 dark:fill-amber-300" font-size="12" font-weight="700">180°（直線形）</text>
              <circle cx="72" cy="108" r="19" fill="#475569" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
              <text x="72" y="112" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">CH₃</text>
              <circle cx="190" cy="108" r="18" fill="#0f766e" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
              <text x="190" y="113" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">C</text>
              <circle cx="304" cy="108" r="16" fill="#2563eb" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
              <text x="304" y="113" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">N</text>
              <text x="190" y="182" text-anchor="middle" class="fill-slate-600 dark:fill-stone-400" font-size="11">1 單鍵 + 1 參鍵（sp）· 參鍵含 1σ + 2π</text>
            </g>
          </svg>
        </div>

        <!-- Surfactant Oil/Water Interface SVG -->
        <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 dark:border-stone-800 dark:bg-stone-800/40">
          <div class="mb-2 text-xs font-semibold text-slate-700 dark:text-stone-200">
            油水介面分子排列模擬（非極性尾巴長度：C{{ tailLength }}）
          </div>
          <svg
            viewBox="0 0 380 140"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="油水介面與介面活性劑排列示意圖"
          >
            <!-- Oil top region -->
            <rect x="10" y="10" width="360" height="58" rx="8" fill="var(--chem-svg-area-amber)" fill-opacity="0.55" />
            <text x="22" y="28" class="fill-amber-800 dark:fill-amber-300" font-size="11" font-weight="700">非極性油相（油脂 / 污垢）</text>
            <!-- Water bottom region -->
            <rect x="10" y="70" width="360" height="58" rx="8" fill="var(--chem-svg-area-teal)" fill-opacity="0.55" />
            <text x="22" y="118" class="fill-teal-800 dark:fill-teal-300" font-size="11" font-weight="700">極性水相（H₂O 氫鍵環境）</text>
            <line x1="10" y1="69" x2="370" y2="69" stroke="var(--chem-svg-axis)" stroke-dasharray="5 3" stroke-width="1.2" />

            <!-- Draw 5 molecules aligned -->
            <g v-for="idx in 5" :key="idx">
              <polyline
                :points="`${80 + (idx - 1) * 55},${hasPolarHead ? 69 : 46} ${80 + (idx - 1) * 55 - 5},${(hasPolarHead ? 69 : 46) - Math.min(tailLength, 17) * 1.4} ${80 + (idx - 1) * 55 + 5},${(hasPolarHead ? 69 : 46) - Math.min(tailLength, 17) * 2.1} ${80 + (idx - 1) * 55 - 4},${(hasPolarHead ? 69 : 46) - Math.min(tailLength, 17) * 2.9}`"
                fill="none"
                stroke="#b45309"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <circle
                v-if="hasPolarHead"
                :cx="80 + (idx - 1) * 55"
                cy="74"
                r="8"
                fill="#0d9488"
                stroke="var(--chem-svg-point-stroke)"
                stroke-width="1.5"
              />
              <text
                v-if="hasPolarHead"
                :x="80 + (idx - 1) * 55"
                y="78"
                text-anchor="middle"
                fill="#ffffff"
                font-size="10"
                font-weight="700"
              >−</text>
            </g>
          </svg>
        </div>
      </div>
    </div>

    <!-- Bond Polarity Table -->
    <div class="space-y-2">
      <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
        常見有機鍵結：電負度差與反應活性比較
      </div>
      <div class="w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
        <table class="w-full min-w-[520px] text-left text-xs sm:text-sm">
          <thead class="bg-stone-100 text-slate-700 dark:bg-stone-800 dark:text-stone-200">
            <tr>
              <th class="px-3 py-2 font-semibold">化學鍵</th>
              <th class="px-3 py-2 font-semibold">電負度差</th>
              <th class="px-3 py-2 font-semibold">鍵能 (kJ/mol)</th>
              <th class="px-3 py-2 font-semibold">極性</th>
              <th class="px-3 py-2 font-semibold">化學特性</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-stone-200 dark:divide-stone-800">
            <tr v-for="b in ORGANIC_BOND_DATA" :key="b.bond" class="bg-white dark:bg-stone-900">
              <td class="px-3 py-2 font-bold text-slate-900 dark:text-stone-100">{{ b.bond }}</td>
              <td class="px-3 py-2">{{ b.enDiff.toFixed(1) }}</td>
              <td class="px-3 py-2">{{ b.bondEnthalpyKj }}</td>
              <td class="px-3 py-2">
                <UBadge :color="b.isPolar ? 'warning' : 'neutral'" variant="subtle" size="xs">
                  {{ b.isPolar ? '極性' : '非極性' }}
                </UBadge>
              </td>
              <td class="px-3 py-2 text-slate-600 dark:text-stone-300">{{ b.reactivityZh }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>
