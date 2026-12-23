<script setup lang="ts">
import { FATTY_ACID_PROFILES } from '~/utils/ch24Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedFattyId = ref('oleic')
const membraneMode = ref<'bilayer' | 'monolayer'>('bilayer')
const interacted = ref(false)

const currentFatty = computed(
  () => FATTY_ACID_PROFILES.find((f) => f.id === selectedFattyId.value) ?? FATTY_ACID_PROFILES[0]!
)

function markDone() {
  if (!interacted.value) {
    interacted.value = true
    emit('complete')
  }
}

function resetLab() {
  selectedFattyId.value = 'oleic'
  membraneMode.value = 'bilayer'
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex flex-wrap items-center gap-2">
          <UBadge color="success" variant="subtle" size="xs">24-10 互動實驗</UBadge>
          <h2 class="text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
            脂質：飽和／順反脂肪酸與磷脂雙層膜
          </h2>
        </div>
        <p class="mt-1 text-xs text-slate-600 sm:text-sm dark:text-stone-400">
          Fatty Acid Packing, trans Fats &amp; Phospholipid Bilayers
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
        背景故事 · 奶油為何是固體，橄欖油卻能倒出來？
      </div>
      脂質（脂肪、油脂、磷脂、蠟）不是聚合物，卻是生物體最疏水且能量密度最高的分子。光是一個雙鍵的「順式彎折」，就能讓室溫下的硬固體變成流暢液體；而少接一條尾巴、換上磷酸膽鹼頭部，就能自動排成保護所有活細胞的<strong>磷脂雙層膜</strong>。
    </div>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <!-- Fatty Acid Selector -->
      <div class="min-w-0 lg:col-span-6 space-y-4">
        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/50 space-y-3">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
            一、比較五種 18 碳脂肪酸的幾何與熔點
          </div>
          <div class="flex flex-wrap gap-1.5">
            <UButton
              v-for="f in FATTY_ACID_PROFILES"
              :key="f.id"
              size="xs"
              :color="selectedFattyId === f.id ? 'success' : 'neutral'"
              :variant="selectedFattyId === f.id ? 'solid' : 'outline'"
              @click="selectedFattyId = f.id; markDone()"
            >
              {{ f.nameZh.split('（')[0] }}
            </UButton>
          </div>
          <div class="grid grid-cols-2 gap-2.5">
            <div class="rounded-lg border border-stone-200 bg-white p-2.5 dark:border-stone-700 dark:bg-stone-900">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">典型熔點 / 室溫狀態</div>
              <div class="text-lg font-extrabold text-emerald-700 dark:text-emerald-300">
                {{ currentFatty.typicalMpC }}°C
              </div>
              <UBadge :color="currentFatty.stateAt25C === '液體' ? 'info' : 'warning'" variant="subtle" size="xs">
                {{ currentFatty.stateAt25C }}
              </UBadge>
            </div>
            <div class="rounded-lg border border-stone-200 bg-white p-2.5 dark:border-stone-700 dark:bg-stone-900">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">雙鍵與 ω 標記</div>
              <div class="text-sm font-bold text-slate-900 dark:text-stone-100">{{ currentFatty.notation }}</div>
              <div class="text-[11px] text-amber-700 dark:text-amber-300">{{ currentFatty.omegaLabel }}</div>
            </div>
          </div>
          <svg
            viewBox="0 0 360 120"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="飽和與順反脂肪酸堆疊形狀圖"
          >
            <g v-if="currentFatty.config === 'saturated' || currentFatty.config === 'trans'">
              <polyline v-for="row in [0, 1, 2]" :key="row" :points="`28,${30 + row * 30} 68,${22 + row * 30} 108,${30 + row * 30} 148,${22 + row * 30} 188,${30 + row * 30} 228,${22 + row * 30} 268,${30 + row * 30} 308,${22 + row * 30} 336,${30 + row * 30}`" fill="none" :stroke="currentFatty.config === 'trans' ? '#e11d48' : '#059669'" stroke-width="3.2" stroke-linejoin="round" />
              <text x="180" y="112" text-anchor="middle" class="fill-slate-700 dark:fill-stone-300" font-size="11" font-weight="700">
                {{ currentFatty.config === 'trans' ? '反式雙鍵仍接近直線 → 堆積緊密、熔點偏高' : '飽和單鍵直線排列 → 分散力強、室溫固態' }}
              </text>
            </g>
            <g v-else>
              <polyline points="28,36 68,28 108,36 148,28 188,36 220,58 258,48 296,64 334,54" fill="none" stroke="#0d9488" stroke-width="3.2" stroke-linejoin="round" />
              <polyline points="28,72 68,64 108,72 148,64 188,72 220,94 258,84 296,98 334,88" fill="none" stroke="#0d9488" stroke-width="3.2" stroke-linejoin="round" />
              <text x="180" y="114" text-anchor="middle" class="fill-teal-700 dark:fill-teal-300" font-size="11" font-weight="700">順式（cis）雙鍵造成明顯彎折 → 分子間距大、熔點低</text>
            </g>
          </svg>
          <p class="text-xs leading-relaxed text-slate-600 dark:text-stone-300">{{ currentFatty.noteZh }}</p>
        </div>
      </div>

      <!-- Phospholipid Bilayer Self-Assembly -->
      <div class="min-w-0 lg:col-span-6 space-y-4">
        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/50 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-bold text-slate-800 dark:text-stone-200">二、磷脂為何自組裝成「雙層膜」？</span>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                size="xs"
                :color="membraneMode === 'bilayer' ? 'success' : 'neutral'"
                :variant="membraneMode === 'bilayer' ? 'solid' : 'outline'"
                @click="membraneMode = 'bilayer'; markDone()"
              >
                雙層膜（穩定）
              </UButton>
              <UButton
                size="xs"
                :color="membraneMode === 'monolayer' ? 'error' : 'neutral'"
                :variant="membraneMode === 'monolayer' ? 'solid' : 'outline'"
                @click="membraneMode = 'monolayer'; markDone()"
              >
                單層膜（不穩定）
              </UButton>
            </div>
          </div>

          <svg
            viewBox="0 0 360 185"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="磷脂雙層膜與單層膜穩定性比較"
          >
            <!-- Top & Bottom water environments -->
            <rect x="10" y="10" width="340" height="44" rx="8" fill="var(--chem-svg-area-teal)" fill-opacity="0.55" />
            <text x="180" y="34" text-anchor="middle" class="fill-teal-800 dark:fill-teal-300" font-size="11" font-weight="700">細胞外水溶液（極性環境）</text>
            <rect x="10" y="132" width="340" height="44" rx="8" fill="var(--chem-svg-area-teal)" fill-opacity="0.55" />
            <text x="180" y="158" text-anchor="middle" class="fill-teal-800 dark:fill-teal-300" font-size="11" font-weight="700">細胞內細胞質（極性環境）</text>

            <!-- Top layer phospholipids -->
            <g v-for="idx in 7" :key="`top-${idx}`">
              <circle :cx="48 + (idx - 1) * 44" cy="56" r="9" fill="#059669" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
              <line :x1="44 + (idx - 1) * 44" y1="65" :x2="44 + (idx - 1) * 44" :y2="membraneMode === 'bilayer' ? 91 : 128" stroke="#d97706" stroke-width="2.2" />
              <line :x1="52 + (idx - 1) * 44" y1="65" :x2="52 + (idx - 1) * 44" :y2="membraneMode === 'bilayer' ? 91 : 128" stroke="#d97706" stroke-width="2.2" />
            </g>

            <!-- Bottom layer phospholipids (only in bilayer) -->
            <g v-if="membraneMode === 'bilayer'">
              <g v-for="idx in 7" :key="`bot-${idx}`">
                <circle :cx="48 + (idx - 1) * 44" cy="130" r="9" fill="#059669" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
                <line :x1="44 + (idx - 1) * 44" y1="121" :x2="44 + (idx - 1) * 44" y2="95" stroke="#d97706" stroke-width="2.2" />
                <line :x1="52 + (idx - 1) * 44" y1="121" :x2="52 + (idx - 1) * 44" y2="95" stroke="#d97706" stroke-width="2.2" />
              </g>
            </g>
          </svg>

          <UAlert
            :color="membraneMode === 'bilayer' ? 'success' : 'error'"
            variant="subtle"
            :title="membraneMode === 'bilayer' ? '熱力學穩定：疏水尾巴被完整包覆在內層' : '熱力學不利：疏水脂肪酸尾巴直接暴露在細胞內水中'"
            :description="
              membraneMode === 'bilayer'
                ? '親水磷酸膽鹼頭部同時朝向細胞內與細胞外水溶液，構成活細胞膜的基礎屏障。'
                : '因為細胞內外都是水環境，單層膜無法讓兩側同時避開疏水尾端，因此會自發排成雙層膜。'
            "
          />
        </div>
      </div>
    </div>
  </section>
</template>
