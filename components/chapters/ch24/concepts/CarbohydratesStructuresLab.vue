<script setup lang="ts">
import { maltoseCondensationDeltaG } from '~/utils/ch24Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const glucoseForm = ref<'open' | 'alpha' | 'beta'>('alpha')
const polyMode = ref<'starch' | 'cellulose'>('starch')
const interacted = ref(false)

const maltoseDG = maltoseCondensationDeltaG()

const sweetness = [
  { name: '乳糖 (Lactose)', rel: 16, note: '雙醣（半乳糖 + 葡萄糖）' },
  { name: '葡萄糖 (Glucose)', rel: 74, note: '六碳醛糖，4 個手性碳' },
  { name: '蔗糖 (Sucrose)', rel: 100, note: '基準甜度（葡萄糖 + 果糖）' },
  { name: '果糖 (Fructose)', rel: 173, note: '六碳酮糖，3 個手性碳' }
]

function markDone() {
  if (!interacted.value) {
    interacted.value = true
    emit('complete')
  }
}

function resetLab() {
  glucoseForm.value = 'alpha'
  polyMode.value = 'starch'
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex flex-wrap items-center gap-2">
          <UBadge color="success" variant="subtle" size="xs">24-9 互動實驗</UBadge>
          <h2 class="text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
            醣類：葡萄糖環化與澱粉／纖維素鍵結對比
          </h2>
        </div>
        <p class="mt-1 text-xs text-slate-600 sm:text-sm dark:text-stone-400">
          Glucose α/β Cyclization, Sweetness &amp; Polysaccharide Linkages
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
        背景故事 · 吃 500 g 白飯會變胖，吃 500 g 木屑卻零熱量？
      </div>
      澱粉與纖維素其實都是「葡萄糖」串接而成的大分子，連單位質量的燃燒熱都幾乎相等。唯一差別只有一個看似微不足道的角度——<strong>α 型與 β 型糖苷鍵</strong>，卻徹底決定了植物枝幹能筆直挺立、人類能消化米飯卻不能消化草葉！
    </div>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <!-- Glucose Form Switcher -->
      <div class="min-w-0 lg:col-span-6 space-y-3">
        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/50 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-bold text-slate-800 dark:text-stone-200">一、葡萄糖（C₆H₁₂O₆）三種型態</span>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                size="xs"
                :color="glucoseForm === 'open' ? 'success' : 'neutral'"
                :variant="glucoseForm === 'open' ? 'solid' : 'outline'"
                @click="glucoseForm = 'open'; markDone()"
              >
                開鏈狀
              </UButton>
              <UButton
                size="xs"
                :color="glucoseForm === 'alpha' ? 'success' : 'neutral'"
                :variant="glucoseForm === 'alpha' ? 'solid' : 'outline'"
                @click="glucoseForm = 'alpha'; markDone()"
              >
                α-葡萄糖
              </UButton>
              <UButton
                size="xs"
                :color="glucoseForm === 'beta' ? 'success' : 'neutral'"
                :variant="glucoseForm === 'beta' ? 'solid' : 'outline'"
                @click="glucoseForm = 'beta'; markDone()"
              >
                β-葡萄糖
              </UButton>
            </div>
          </div>

          <svg
            viewBox="0 0 360 185"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="葡萄糖開鏈與α/β環狀結構示意圖"
          >
            <g v-if="glucoseForm === 'open'">
              <line x1="180" y1="24" x2="180" y2="152" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
              <text x="180" y="18" text-anchor="middle" class="fill-amber-700 dark:fill-amber-300" font-size="11.5" font-weight="700">C1: –CHO（醛基）</text>
              <circle v-for="c in [2, 3, 4, 5]" :key="c" cx="180" :cy="22 + (c - 1) * 26" r="8" fill="#059669" />
              <text v-for="c in [2, 3, 4, 5]" :key="`cl-${c}`" x="180" :y="26 + (c - 1) * 26" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">{{ c }}</text>
              <text x="198" y="52" class="fill-emerald-700 dark:fill-emerald-300" font-size="10.5">★ 手性碳 C2 (H / OH)</text>
              <text x="198" y="78" class="fill-emerald-700 dark:fill-emerald-300" font-size="10.5">★ 手性碳 C3 (HO / H)</text>
              <text x="198" y="104" class="fill-emerald-700 dark:fill-emerald-300" font-size="10.5">★ 手性碳 C4 (H / OH)</text>
              <text x="198" y="130" class="fill-emerald-700 dark:fill-emerald-300" font-size="10.5">★ 手性碳 C5 (H / OH)</text>
              <text x="180" y="168" text-anchor="middle" class="fill-slate-700 dark:fill-stone-300" font-size="11" font-weight="700">C6: –CH₂OH（非手性）· 共 4 個手性碳</text>
            </g>

            <g v-else>
              <!-- Six-member pyranose ring -->
              <polygon
                points="110,96 146,56 226,56 254,96 220,136 142,136"
                fill="var(--chem-svg-area-emerald)"
                fill-opacity="0.35"
                stroke="var(--chem-svg-axis)"
                stroke-width="2.5"
              />
              <circle cx="226" cy="56" r="11" fill="#e11d48" />
              <text x="226" y="60" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">O</text>
              <!-- C5 CH2OH pointing UP -->
              <line x1="146" y1="56" x2="146" y2="28" stroke="#0d9488" stroke-width="2.5" />
              <text x="146" y="21" text-anchor="middle" class="fill-teal-700 dark:fill-teal-300" font-size="11" font-weight="700">C5: –CH₂OH (上)</text>
              <!-- C1 OH pointing DOWN for alpha, UP for beta -->
              <line
                x1="254"
                y1="96"
                x2="294"
                :y2="glucoseForm === 'alpha' ? 128 : 64"
                stroke="#d97706"
                stroke-width="3"
              />
              <text
                x="300"
                :y="glucoseForm === 'alpha' ? 132 : 68"
                class="fill-amber-700 dark:fill-amber-300"
                font-size="11.5"
                font-weight="700"
              >
                C1: –OH ({{ glucoseForm === 'alpha' ? '下/異側' : '上/同側' }})
              </text>
              <text x="180" y="166" text-anchor="middle" class="fill-slate-700 dark:fill-stone-200" font-size="11.5" font-weight="700">
                {{ glucoseForm === 'alpha' ? 'α-葡萄糖：C1–OH 與 C5–CH₂OH 方向相反' : 'β-葡萄糖：C1–OH 與 C5–CH₂OH 方向相同' }}
              </text>
            </g>
          </svg>
        </div>
      </div>

      <!-- Polysaccharide Comparison -->
      <div class="min-w-0 lg:col-span-6 space-y-3">
        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/50 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-bold text-slate-800 dark:text-stone-200">二、多醣體鍵結與消化性</span>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                size="xs"
                :color="polyMode === 'starch' ? 'success' : 'neutral'"
                :variant="polyMode === 'starch' ? 'solid' : 'outline'"
                @click="polyMode = 'starch'; markDone()"
              >
                澱粉（α 鍵結）
              </UButton>
              <UButton
                size="xs"
                :color="polyMode === 'cellulose' ? 'secondary' : 'neutral'"
                :variant="polyMode === 'cellulose' ? 'solid' : 'outline'"
                @click="polyMode = 'cellulose'; markDone()"
              >
                纖維素（β 鍵結）
              </UButton>
            </div>
          </div>

          <svg
            viewBox="0 0 360 120"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="澱粉與纖維素糖苷鍵方向比較圖"
          >
            <g v-for="idx in [0, 1, 2]" :key="idx">
              <rect
                :x="24 + idx * 116"
                y="34"
                width="76"
                height="44"
                rx="10"
                :fill="polyMode === 'starch' ? 'var(--chem-svg-area-emerald)' : 'var(--chem-svg-area-amber)'"
                :stroke="polyMode === 'starch' ? '#059669' : '#d97706'"
                stroke-width="2"
              />
              <text :x="62 + idx * 116" y="60" text-anchor="middle" class="fill-slate-900 dark:fill-stone-100" font-size="11" font-weight="700">Glucose</text>
              <!-- Bridge O -->
              <template v-if="idx < 2">
                <polyline
                  :points="polyMode === 'starch'
                    ? `${100 + idx * 116},66 ${120 + idx * 116},84 ${140 + idx * 116},66`
                    : `${100 + idx * 116},48 ${120 + idx * 116},30 ${140 + idx * 116},48`"
                  fill="none"
                  stroke="#e11d48"
                  stroke-width="2.5"
                />
                <text
                  :x="120 + idx * 116"
                  :y="polyMode === 'starch' ? 100 : 22"
                  text-anchor="middle"
                  class="fill-rose-700 dark:fill-rose-300"
                  font-size="11"
                  font-weight="700"
                >
                  {{ polyMode === 'starch' ? 'α-O' : 'β-O' }}
                </text>
              </template>
            </g>
          </svg>

          <UAlert
            :color="polyMode === 'starch' ? 'success' : 'warning'"
            variant="subtle"
            :title="polyMode === 'starch' ? '人類可消化（米飯、馬鈴薯、小麥）' : '人類無法消化（木材約 50%、棉花幾乎純纖維素）'"
            :description="
              polyMode === 'starch'
                ? 'α 鍵結使分子呈現可被消化酵素辨識的彎曲鏈段，水解為葡萄糖提供熱量。'
                : 'β 鍵結形成筆直剛性長鏈並平行堆積，人體缺乏纖維素酶，但牛羊腸胃細菌能將其水解。'
            "
          />
        </div>

        <div class="rounded-xl border border-stone-200 bg-white p-3.5 text-xs text-slate-600 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300">
          熱力學連結：2 Glucose(s) → Maltose(s) + H₂O(l) 的標準自由能 <strong>ΔG° = +{{ maltoseDG.toFixed(2) }} kJ/mol</strong>（吸能非自發），必須在生物體內與 ATP 水解偶合進行。
        </div>
      </div>
    </div>

    <!-- Relative Sweetness Table -->
    <div class="space-y-2">
      <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
        常見糖類相對甜度比較（以蔗糖 = 100 為基準）
      </div>
      <div class="w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
        <table class="w-full min-w-[440px] text-left text-xs sm:text-sm">
          <thead class="bg-stone-100 text-slate-700 dark:bg-stone-800 dark:text-stone-200">
            <tr>
              <th class="px-3 py-2 font-semibold">糖類</th>
              <th class="px-3 py-2 font-semibold">相對甜度</th>
              <th class="px-3 py-2 font-semibold">化學特徵</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-stone-200 dark:divide-stone-800">
            <tr v-for="s in sweetness" :key="s.name" class="bg-white dark:bg-stone-900">
              <td class="px-3 py-2 font-bold text-slate-900 dark:text-stone-100">{{ s.name }}</td>
              <td class="px-3 py-2 font-bold text-emerald-700 dark:text-emerald-300">{{ s.rel }}</td>
              <td class="px-3 py-2 text-slate-600 dark:text-stone-300">{{ s.note }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>
