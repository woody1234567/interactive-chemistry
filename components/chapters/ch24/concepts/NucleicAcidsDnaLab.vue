<script setup lang="ts">
import { analyzeDnaDuplex } from '~/utils/ch24Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const seqInput = ref('AGTTACTGG')
const acidView = ref<'DNA' | 'RNA'>('DNA')
const replicated = ref(false)
const interacted = ref(false)

const analysis = computed(() => analyzeDnaDuplex(seqInput.value))
const displayPairs = computed(() => {
  const s = analysis.value.strand5to3.slice(0, 12)
  const c = analysis.value.complement3to5.slice(0, 12)
  return s.split('').map((b, i) => ({
    idx: i,
    top: b,
    bot: c[i] ?? 'A',
    bonds: b === 'G' || b === 'C' ? 3 : 2
  }))
})

const presets = [
  { label: '預設 (AGTTACTGG)', seq: 'AGTTACTGG' },
  { label: '高 GC 穩定股', seq: 'GCGCGGCGGCC' },
  { label: '高 AT 易解鏈股', seq: 'AATATTTATAA' },
  { label: '12 bp 十二聚體', seq: 'ATGCATGCATGC' }
]

function markDone() {
  if (!interacted.value) {
    interacted.value = true
    emit('complete')
  }
}

function resetLab() {
  seqInput.value = 'AGTTACTGG'
  acidView.value = 'DNA'
  replicated.value = false
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex flex-wrap items-center gap-2">
          <UBadge color="success" variant="subtle" size="xs">24-11 互動實驗</UBadge>
          <h2 class="text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
            核酸：互補鹼基配對、氫鍵數與 DNA 複製
          </h2>
        </div>
        <p class="mt-1 text-xs text-slate-600 sm:text-sm dark:text-stone-400">
          DNA vs RNA, Chargaff's Rule, Base-Pair H-Bonds &amp; Replication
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
        背景故事 · 遺傳密碼怎麼在細胞分裂時零失誤複製？
      </div>
      DNA 的磷酸–去氧核糖骨幹就像兩條扭轉的扶手，真正記載生命藍圖的梯階則是四種含氮鹼基：<strong>A 配 T（2 條氫鍵）</strong>、<strong>G 配 C（3 條氫鍵）</strong>。只要把雙股拉開，兩條舊股各自就能當成模板，長出一模一樣的雙股螺旋！
    </div>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <!-- Sequence Controls -->
      <div class="min-w-0 lg:col-span-5 space-y-4">
        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/50 space-y-3">
          <label class="block space-y-1.5 text-xs">
            <span class="font-bold text-slate-800 dark:text-stone-200">輸入 5′ → 3′ DNA 模板序列（A/T/G/C）</span>
            <input
              v-model="seqInput"
              type="text"
              maxlength="18"
              placeholder="例如：AGTTACTGG"
              class="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 font-mono text-sm font-bold uppercase tracking-wider text-slate-900 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
              @input="markDone"
            >
          </label>
          <div class="flex flex-wrap gap-1.5">
            <UButton
              v-for="p in presets"
              :key="p.label"
              size="xs"
              variant="outline"
              color="neutral"
              @click="seqInput = p.seq; markDone()"
            >
              {{ p.label }}
            </UButton>
          </div>
          <div class="grid grid-cols-2 gap-2.5">
            <div class="rounded-lg border border-stone-200 bg-white p-2.5 dark:border-stone-700 dark:bg-stone-900">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">總氫鍵數</div>
              <div class="text-lg font-extrabold text-emerald-700 dark:text-emerald-300">
                {{ analysis.hBonds }}
              </div>
              <div class="text-[10px] text-slate-500 dark:text-stone-400">G–C 占比 {{ analysis.gcPercent.toFixed(0) }}%</div>
            </div>
            <div class="rounded-lg border border-stone-200 bg-white p-2.5 dark:border-stone-700 dark:bg-stone-900">
              <div class="text-[11px] text-slate-500 dark:text-stone-400">所需 Na⁺ 抗衡離子</div>
              <div class="text-lg font-extrabold text-amber-700 dark:text-amber-300">
                {{ analysis.naCounterions }}
              </div>
              <div class="text-[10px] text-slate-500 dark:text-stone-400">{{ analysis.length }} bp × 2 股</div>
            </div>
          </div>
          <UButton
            size="xs"
            :color="replicated ? 'success' : 'primary'"
            :variant="replicated ? 'soft' : 'solid'"
            icon="i-lucide-copy"
            @click="replicated = !replicated; markDone()"
          >
            {{ replicated ? '隱藏半保留複製結果' : '模擬半保留複製 (Unwind & Copy)' }}
          </UButton>
        </div>

        <!-- DNA vs RNA Switcher -->
        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/50 space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-bold text-slate-800 dark:text-stone-200">DNA 與 RNA 差異比較</span>
            <div class="flex flex-wrap gap-1.5">
              <UButton size="xs" :color="acidView === 'DNA' ? 'success' : 'neutral'" :variant="acidView === 'DNA' ? 'solid' : 'outline'" @click="acidView = 'DNA'; markDone()">DNA</UButton>
              <UButton size="xs" :color="acidView === 'RNA' ? 'secondary' : 'neutral'" :variant="acidView === 'RNA' ? 'solid' : 'outline'" @click="acidView = 'RNA'; markDone()">RNA</UButton>
            </div>
          </div>
          <div class="rounded-lg border border-stone-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300">
            <template v-if="acidView === 'DNA'">
              <div><strong>五碳糖：</strong>去氧核糖（2′ 位置少一個 O 原子）</div>
              <div><strong>四種鹼基：</strong>A、G、C、<strong>T（胸腺嘧啶）</strong></div>
              <div><strong>結構與位置：</strong>反平行雙股螺旋，主存於細胞核，分子量 6–16 百萬 amu。</div>
            </template>
            <template v-else>
              <div><strong>五碳糖：</strong>核糖（2′ 位置保有 –OH 基）</div>
              <div><strong>四種鹼基：</strong>A、G、C、<strong>U（尿嘧啶）</strong></div>
              <div><strong>結構與位置：</strong>較小（2–4 萬 amu），主存於細胞質協助蛋白質合成。</div>
            </template>
          </div>
        </div>
      </div>

      <!-- Complementary Base-Pairing SVG -->
      <div class="min-w-0 lg:col-span-7 space-y-4">
        <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 dark:border-stone-800 dark:bg-stone-800/40">
          <div class="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-700 dark:text-stone-200">
            <span>反平行雙股互補配對圖（顯示前 {{ displayPairs.length }} bp）</span>
            <span class="text-emerald-700 dark:text-emerald-300">Chargaff 比率 A:T = 1:1、G:C = 1:1</span>
          </div>
          <svg
            viewBox="0 0 420 175"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="DNA反平行雙股互補鹼基配對與氫鍵示意圖"
          >
            <!-- Top backbone 5' -> 3' -->
            <line x1="26" y1="42" x2="394" y2="42" stroke="#0d9488" stroke-width="5" stroke-linecap="round" />
            <text x="14" y="46" text-anchor="middle" class="fill-teal-700 dark:fill-teal-300" font-size="11" font-weight="800">5′</text>
            <text x="406" y="46" text-anchor="middle" class="fill-teal-700 dark:fill-teal-300" font-size="11" font-weight="800">3′</text>

            <!-- Bottom backbone 3' -> 5' -->
            <line x1="26" y1="132" x2="394" y2="132" stroke="#d97706" stroke-width="5" stroke-linecap="round" />
            <text x="14" y="136" text-anchor="middle" class="fill-amber-700 dark:fill-amber-300" font-size="11" font-weight="800">3′</text>
            <text x="406" y="136" text-anchor="middle" class="fill-amber-700 dark:fill-amber-300" font-size="11" font-weight="800">5′</text>

            <!-- Pairs -->
            <g v-for="p in displayPairs" :key="p.idx">
              <circle :cx="44 + p.idx * 30" cy="60" r="11" :fill="p.bonds === 3 ? '#059669' : '#2563eb'" />
              <text :x="44 + p.idx * 30" y="64" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">{{ p.top }}</text>
              <!-- Hydrogen bond dashed lines -->
              <line v-if="p.bonds === 2" :x1="41 + p.idx * 30" y1="73" :x2="41 + p.idx * 30" y2="101" stroke="var(--chem-svg-axis)" stroke-dasharray="3 3" stroke-width="1.4" />
              <line v-if="p.bonds === 2" :x1="47 + p.idx * 30" y1="73" :x2="47 + p.idx * 30" y2="101" stroke="var(--chem-svg-axis)" stroke-dasharray="3 3" stroke-width="1.4" />
              <template v-else>
                <line :x1="39 + p.idx * 30" y1="73" :x2="39 + p.idx * 30" y2="101" stroke="#059669" stroke-dasharray="3 3" stroke-width="1.4" />
                <line :x1="44 + p.idx * 30" y1="73" :x2="44 + p.idx * 30" y2="101" stroke="#059669" stroke-dasharray="3 3" stroke-width="1.4" />
                <line :x1="49 + p.idx * 30" y1="73" :x2="49 + p.idx * 30" y2="101" stroke="#059669" stroke-dasharray="3 3" stroke-width="1.4" />
              </template>
              <circle :cx="44 + p.idx * 30" cy="114" r="11" :fill="p.bonds === 3 ? '#0d9488' : '#d97706'" />
              <text :x="44 + p.idx * 30" y="118" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">{{ p.bot }}</text>
            </g>
            <text x="210" y="162" text-anchor="middle" class="fill-slate-600 dark:fill-stone-400" font-size="11">
              綠線：G≡C（3 條氫鍵，熱穩定性較高） · 虛線：A=T（2 條氫鍵）
            </text>
          </svg>
        </div>

        <div v-if="replicated" class="rounded-xl border border-emerald-300 bg-emerald-50/60 p-4 dark:border-emerald-700 dark:bg-emerald-950/35 space-y-2 text-xs font-mono">
          <div class="font-sans font-bold text-emerald-800 dark:text-emerald-300">半保留複製產物（兩條完全相同的子代雙股）：</div>
          <div class="rounded-lg bg-white p-2.5 dark:bg-stone-900">
            <div class="text-teal-700 dark:text-teal-300">舊股 A：5′-{{ analysis.strand5to3 || '—' }}-3′</div>
            <div class="text-emerald-700 dark:text-emerald-300">新股 B：3′-{{ analysis.complement3to5 || '—' }}-5′</div>
          </div>
          <div class="rounded-lg bg-white p-2.5 dark:bg-stone-900">
            <div class="text-emerald-700 dark:text-emerald-300">新股 A：5′-{{ analysis.strand5to3 || '—' }}-3′</div>
            <div class="text-amber-700 dark:text-amber-300">舊股 B：3′-{{ analysis.complement3to5 || '—' }}-5′</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
