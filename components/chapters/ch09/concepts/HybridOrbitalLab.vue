<script setup lang="ts">
import { computed, ref } from 'vue'
import { HYBRIDIZATION_MODELS } from '~/utils/ch09Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedHybridId = ref<'sp' | 'sp2' | 'sp3'>('sp3')
const stepIndex = ref<1 | 2 | 3>(3)

const model = computed(
  () => HYBRIDIZATION_MODELS.find((m) => m.id === selectedHybridId.value) ?? HYBRIDIZATION_MODELS[2]!
)

function selectHybrid(id: 'sp' | 'sp2' | 'sp3') {
  selectedHybridId.value = id
  emit('complete')
}

function selectStep(step: 1 | 2 | 3) {
  stepIndex.value = step
  emit('complete')
}

function resetLab() {
  selectedHybridId.value = 'sp3'
  stepIndex.value = 3
}

const orbitalSteps = [
  { id: 1 as const, label: '步驟 1：基態原子軌域' },
  { id: 2 as const, label: '步驟 2：電子激發（Promotion）' },
  { id: 3 as const, label: '步驟 3：混成等價軌域' }
]
</script>

<template>
  <section
    id="sec-hybrid-orbitals"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <UBadge color="primary" variant="subtle" size="sm">價鍵延伸 · 軌域混成</UBadge>
        <h2 class="mt-2 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          混成軌域（sp、sp²、sp³）與科學模型的邊界
        </h2>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        @click="resetLab"
      >
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 為什麼球形 s 與啞鈴形 p 能拼出四根完全一樣的甲烷鍵？
      </div>
      在生物學中，騾子混合了馬與驢的特徵；在化學裡，中心原子在成鍵時也會把原本形狀、方向不同的 <strong>s</strong> 與 <strong>p</strong> 原子軌域進行數學線性組合，產生一組形狀與能量完全相同的新軌域，稱為<strong>混成軌域（Hybrid Orbitals）</strong>。混成前後軌域總數守恆：混入幾個原子軌域，就會得到幾個混成軌域，並精準對應 VSEPR 預測的電子域幾何！
    </div>

    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div class="lg:col-span-5 min-w-0 space-y-4">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="text-xs font-semibold text-slate-600 dark:text-stone-400">
            1. 選擇混成類型
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="item in HYBRIDIZATION_MODELS"
              :key="item.id"
              size="sm"
              :color="selectedHybridId === item.id ? 'primary' : 'neutral'"
              :variant="selectedHybridId === item.id ? 'solid' : 'outline'"
              @click="selectHybrid(item.id)"
            >
              {{ item.label }}（{{ item.electronDomainGeometryZh }}）
            </UButton>
          </div>

          <div class="text-xs font-semibold text-slate-600 dark:text-stone-400 pt-1">
            2. 觀察軌域混成步驟
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="st in orbitalSteps"
              :key="st.id"
              size="xs"
              :color="stepIndex === st.id ? 'secondary' : 'neutral'"
              :variant="stepIndex === st.id ? 'solid' : 'outline'"
              @click="selectStep(st.id)"
            >
              {{ st.label }}
            </UButton>
          </div>

          <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/40 dark:bg-teal-950/30 p-3.5 space-y-2 text-xs">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="font-bold text-sm text-slate-900 dark:text-stone-100">
                {{ model.hybridCount }} 個 {{ model.label }} 混成軌域
              </span>
              <UBadge color="primary" variant="soft" size="xs">
                夾角 {{ model.idealAngleDeg }}° · 未混成 p：{{ model.unhybridizedPCount }} 個
              </UBadge>
            </div>
            <p class="text-slate-700 dark:text-stone-300 leading-relaxed">
              {{ model.keyFeatureZh }}
            </p>
            <p class="text-slate-600 dark:text-stone-400 leading-relaxed pt-1 border-t border-teal-200/70 dark:border-teal-800/60">
              {{ model.promotionSummaryZh }}
            </p>
            <div class="flex flex-wrap items-center gap-1.5 pt-1">
              <span class="text-slate-500 dark:text-stone-400">常見代表：</span>
              <UBadge v-for="ex in model.examples" :key="ex" color="neutral" variant="outline" size="xs">
                {{ ex }}
              </UBadge>
            </div>
          </div>
        </div>
      </div>

      <!-- SVG Hybrid Lobes & Orbital Box Stepper -->
      <div class="lg:col-span-7 min-w-0 space-y-4">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-300 mb-2">
            軌域形狀與能階盒變化（{{ model.label }} 混成）
          </div>

          <svg viewBox="0 0 380 210" class="w-full h-auto max-w-full select-none" role="img" aria-label="混成軌域形狀與軌域盒示意圖">
            <!-- Left side: hybrid lobe geometry -->
            <g transform="translate(105, 105)">
              <!-- sp: 2 lobes at 180 deg -->
              <g v-if="selectedHybridId === 'sp'">
                <ellipse cx="-42" cy="0" rx="40" ry="18" fill="#8b5cf6" opacity="0.35" stroke="#7c3aed" stroke-width="1.8" />
                <ellipse cx="42" cy="0" rx="40" ry="18" fill="#8b5cf6" opacity="0.35" stroke="#7c3aed" stroke-width="1.8" />
                <!-- Unhybridized p vertical hint -->
                <ellipse cx="0" cy="-42" rx="11" ry="26" fill="#ec4899" opacity="0.22" stroke="#db2777" stroke-dasharray="3 2" stroke-width="1.3" />
                <ellipse cx="0" cy="42" rx="11" ry="26" fill="#ec4899" opacity="0.22" stroke="#db2777" stroke-dasharray="3 2" stroke-width="1.3" />
                <text x="0" y="92" text-anchor="middle" class="fill-slate-700 dark:fill-stone-300 text-[11px] font-semibold">
                  2 個 sp（180°）+ 2 個未混成 p
                </text>
              </g>

              <!-- sp2: 3 lobes at 120 deg -->
              <g v-else-if="selectedHybridId === 'sp2'">
                <ellipse cx="0" cy="-42" rx="17" ry="38" fill="#8b5cf6" opacity="0.35" stroke="#7c3aed" stroke-width="1.8" />
                <ellipse cx="-36" cy="24" rx="17" ry="38" transform="rotate(-120 -36 24)" fill="#8b5cf6" opacity="0.35" stroke="#7c3aed" stroke-width="1.8" />
                <ellipse cx="36" cy="24" rx="17" ry="38" transform="rotate(120 36 24)" fill="#8b5cf6" opacity="0.35" stroke="#7c3aed" stroke-width="1.8" />
                <text x="0" y="92" text-anchor="middle" class="fill-slate-700 dark:fill-stone-300 text-[11px] font-semibold">
                  3 個 sp²（120°）+ 1 個垂直 p
                </text>
              </g>

              <!-- sp3: 4 lobes tetrahedral -->
              <g v-else>
                <ellipse cx="0" cy="-44" rx="16" ry="36" fill="#8b5cf6" opacity="0.35" stroke="#7c3aed" stroke-width="1.8" />
                <ellipse cx="40" cy="18" rx="16" ry="34" transform="rotate(115 40 18)" fill="#8b5cf6" opacity="0.35" stroke="#7c3aed" stroke-width="1.8" />
                <ellipse cx="-36" cy="28" rx="16" ry="34" transform="rotate(-130 -36 28)" fill="#8b5cf6" opacity="0.35" stroke="#7c3aed" stroke-width="1.8" />
                <ellipse cx="-34" cy="-6" rx="13" ry="26" transform="rotate(-70 -34 -6)" fill="#8b5cf6" opacity="0.22" stroke="#7c3aed" stroke-dasharray="3 2" stroke-width="1.5" />
                <text x="0" y="92" text-anchor="middle" class="fill-slate-700 dark:fill-stone-300 text-[11px] font-semibold">
                  4 個 sp³（109.5° 正四面體）
                </text>
              </g>

              <circle cx="0" cy="0" r="6" fill="#f59e0b" />
            </g>

            <!-- Divider -->
            <line x1="205" y1="22" x2="205" y2="190" stroke="var(--chem-svg-grid-slate)" stroke-dasharray="4 3" stroke-width="1.2" />

            <!-- Right side: Orbital box stepper -->
            <g transform="translate(222, 32)">
              <text x="0" y="0" class="fill-slate-700 dark:fill-stone-200 text-[12px] font-bold">
                {{ stepIndex === 1 ? '基態價軌域（2s, 2p）' : stepIndex === 2 ? '激發態（拆開電子對）' : `混成態（${model.label} + 未混成 2p）` }}
              </text>

              <!-- Step 1 or 2: show 2p (3 boxes) on top, 2s (1 box) below -->
              <g v-if="stepIndex !== 3">
                <text x="0" y="34" class="fill-slate-500 dark:fill-stone-400 text-[11px]">2p</text>
                <g v-for="i in 3" :key="i">
                  <rect
                    :x="26 + (i - 1) * 34"
                    y="16"
                    width="30"
                    height="28"
                    rx="4"
                    fill="var(--chem-svg-surface)"
                    stroke="#0d9488"
                    stroke-width="1.6"
                  />
                  <text
                    v-if="(stepIndex === 1 && ((selectedHybridId === 'sp2' && i === 1) || (selectedHybridId === 'sp3' && i <= 2))) || (stepIndex === 2 && ((selectedHybridId === 'sp' && i === 1) || (selectedHybridId === 'sp2' && i <= 2) || (selectedHybridId === 'sp3' && i <= 3)))"
                    :x="41 + (i - 1) * 34"
                    y="35"
                    text-anchor="middle"
                    class="fill-rose-600 dark:fill-rose-400 text-[14px] font-bold"
                  >
                    ↑
                  </text>
                </g>

                <text x="0" y="106" class="fill-slate-500 dark:fill-stone-400 text-[11px]">2s</text>
                <rect x="26" y="88" width="30" height="28" rx="4" fill="var(--chem-svg-surface)" stroke="#f59e0b" stroke-width="1.6" />
                <text x="41" y="107" text-anchor="middle" class="fill-rose-600 dark:fill-rose-400 text-[14px] font-bold">
                  {{ stepIndex === 1 ? '↑↓' : '↑' }}
                </text>
              </g>

              <!-- Step 3: show hybrid boxes + unhybridized 2p boxes -->
              <g v-else>
                <text x="0" y="34" class="fill-slate-500 dark:fill-stone-400 text-[11px]">
                  {{ model.unhybridizedPCount > 0 ? '未混成 2p' : '（無剩餘 2p）' }}
                </text>
                <g v-for="i in model.unhybridizedPCount" :key="`up-${i}`">
                  <rect
                    :x="68 + (i - 1) * 34"
                    y="16"
                    width="30"
                    height="28"
                    rx="4"
                    fill="var(--chem-svg-surface)"
                    stroke="#ec4899"
                    stroke-width="1.6"
                    stroke-dasharray="3 2"
                  />
                </g>

                <text x="0" y="96" class="fill-purple-700 dark:fill-purple-300 text-[11px] font-bold">
                  {{ model.label }}
                </text>
                <g v-for="i in model.hybridCount" :key="`hy-${i}`">
                  <rect
                    :x="26 + (i - 1) * 32"
                    y="78"
                    width="28"
                    height="28"
                    rx="4"
                    fill="var(--chem-svg-area-indigo)"
                    stroke="#7c3aed"
                    stroke-width="1.6"
                  />
                  <text
                    :x="40 + (i - 1) * 32"
                    y="97"
                    text-anchor="middle"
                    class="fill-purple-800 dark:fill-purple-200 text-[14px] font-bold"
                  >
                    ↑
                  </text>
                </g>
              </g>

              <text x="0" y="150" class="fill-slate-600 dark:fill-stone-400 text-[11px]">
                混入軌域：1s + {{ model.pCount }}p → {{ model.hybridCount }} 個等價 {{ model.label }}
              </text>
            </g>
          </svg>
        </div>

        <!-- Hypervalent model limitation callout -->
        <UAlert
          color="warning"
          variant="subtle"
          icon="i-lucide-triangle-alert"
          title="現代化學重要觀念：超價分子（如 SF₆、PCl₅）不應使用 d 軌域混成！"
          description="舊式說法曾假設硫混入 3d 軌域來形成 6 個混成軌域，但量子化學計算證實第三週期 3d 軌域能階過高，幾乎不參與成鍵。這提醒我們「科學模型都有適用邊界」：sp / sp² / sp³ 在八隅體以內的分子非常精準；超價分子的形狀則可靠 VSEPR 準確預測，鍵結本質需用更進階的多中心分子軌域理論描述。"
        />
      </div>
    </div>
  </section>
</template>
