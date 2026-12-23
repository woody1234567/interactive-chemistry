<script setup lang="ts">
const emit = defineEmits<{ (e: 'complete'): void }>()

const mode = ref<'ester' | 'amide'>('ester')
const acidId = ref<'acetic' | 'butanoic' | 'benzoic'>('acetic')
const partnerId = ref<'ethanol' | 'methanol' | 'phenol'>('ethanol')
const amineId = ref<'ammonia' | 'methylamine' | 'dimethylamine'>('dimethylamine')
const direction = ref<'condense' | 'hydrolyze'>('condense')
const interacted = ref(false)

const acids = {
  acetic: { zh: '乙酸', en: 'ethanoic acid', rootEn: 'ethanoate', formula: 'CH₃COOH', acyl: 'CH₃–C(=O)' },
  butanoic: { zh: '丁酸', en: 'butanoic acid', rootEn: 'butanoate', formula: 'CH₃CH₂CH₂COOH', acyl: 'CH₃CH₂CH₂–C(=O)' },
  benzoic: { zh: '苯甲酸', en: 'benzoic acid', rootEn: 'benzoate', formula: 'C₆H₅COOH', acyl: 'C₆H₅–C(=O)' }
}

const alcohols = {
  methanol: { zh: '甲醇', en: 'methanol', alkylEn: 'methyl', formula: 'CH₃OH', oxy: '–O–CH₃' },
  ethanol: { zh: '乙醇', en: 'ethanol', alkylEn: 'ethyl', formula: 'CH₃CH₂OH', oxy: '–O–CH₂CH₃' },
  phenol: { zh: '苯酚', en: 'phenol', alkylEn: 'phenyl', formula: 'C₆H₅OH', oxy: '–O–C₆H₅' }
}

const amines = {
  ammonia: { zh: '氨', formula: 'NH₃', tail: '–NH₂', productZh: '一級醯胺' },
  methylamine: { zh: '甲胺', formula: 'CH₃NH₂', tail: '–NHCH₃', productZh: 'N-甲基醯胺' },
  dimethylamine: { zh: '二甲胺', formula: 'HN(CH₃)₂', tail: '–N(CH₃)₂', productZh: 'N,N-二甲基醯胺' }
}

const currentAcid = computed(() => acids[acidId.value])
const currentAlcohol = computed(() => alcohols[partnerId.value])
const currentAmine = computed(() => amines[amineId.value])

const esterName = computed(() => `${currentAlcohol.value.alkylEn} ${currentAcid.value.rootEn}`)

function markDone() {
  if (!interacted.value) {
    interacted.value = true
    emit('complete')
  }
}

function resetLab() {
  mode.value = 'ester'
  acidId.value = 'acetic'
  partnerId.value = 'ethanol'
  amineId.value = 'dimethylamine'
  direction.value = 'condense'
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex flex-wrap items-center gap-2">
          <UBadge color="secondary" variant="subtle" size="xs">24-6 互動實驗</UBadge>
          <h2 class="text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
            縮合反應組裝器：酯化、皂化與醯胺鍵
          </h2>
        </div>
        <p class="mt-1 text-xs text-slate-600 sm:text-sm dark:text-stone-400">
          Esterification, Base Hydrolysis (Saponification) &amp; Amide Formation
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

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-amber-950/30 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 水果香氣、手工肥皂與蛋白質骨幹竟是同一套反應！
      </div>
      只要把「羧酸」與「醇」脫掉一分子水，就能接出充滿果香的<strong>酯類</strong>；反過來加鹼煮沸打斷那個 C–O 鍵，就是人類製造肥皂的<strong>皂化反應</strong>。若把醇換成含 N–H 的<strong>胺</strong>，脫水後形成的就是撐起所有生命蛋白質的<strong>醯胺鍵</strong>。
    </div>

    <!-- Controls -->
    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <div class="min-w-0 lg:col-span-5 space-y-4">
        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/50 space-y-3">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200">選擇反應類型與方向</div>
          <div class="flex flex-wrap gap-2">
            <UButton
              size="xs"
              :color="mode === 'ester' ? 'secondary' : 'neutral'"
              :variant="mode === 'ester' ? 'solid' : 'outline'"
              @click="mode = 'ester'; markDone()"
            >
              羧酸 ＋ 醇 → 酯
            </UButton>
            <UButton
              size="xs"
              :color="mode === 'amide' ? 'secondary' : 'neutral'"
              :variant="mode === 'amide' ? 'solid' : 'outline'"
              @click="mode = 'amide'; direction = 'condense'; markDone()"
            >
              羧酸 ＋ 胺 → 醯胺
            </UButton>
          </div>

          <div v-if="mode === 'ester'" class="flex flex-wrap gap-2 pt-1">
            <UButton
              size="xs"
              :color="direction === 'condense' ? 'primary' : 'neutral'"
              :variant="direction === 'condense' ? 'solid' : 'outline'"
              @click="direction = 'condense'; markDone()"
            >
              正向：脫水縮合（酯化）
            </UButton>
            <UButton
              size="xs"
              :color="direction === 'hydrolyze' ? 'error' : 'neutral'"
              :variant="direction === 'hydrolyze' ? 'solid' : 'outline'"
              @click="direction = 'hydrolyze'; markDone()"
            >
              逆向：加鹼水解（皂化）
            </UButton>
          </div>

          <div class="space-y-2 pt-1">
            <div class="text-[11px] font-semibold text-slate-600 dark:text-stone-400">選擇羧酸來源：</div>
            <div class="flex flex-wrap gap-2">
              <UButton
                v-for="(a, k) in acids"
                :key="k"
                size="xs"
                :color="acidId === k ? 'primary' : 'neutral'"
                :variant="acidId === k ? 'soft' : 'outline'"
                @click="acidId = k; markDone()"
              >
                {{ a.zh }}
              </UButton>
            </div>
          </div>

          <div v-if="mode === 'ester'" class="space-y-2">
            <div class="text-[11px] font-semibold text-slate-600 dark:text-stone-400">選擇醇類來源：</div>
            <div class="flex flex-wrap gap-2">
              <UButton
                v-for="(al, k) in alcohols"
                :key="k"
                size="xs"
                :color="partnerId === k ? 'primary' : 'neutral'"
                :variant="partnerId === k ? 'soft' : 'outline'"
                @click="partnerId = k; markDone()"
              >
                {{ al.zh }}
              </UButton>
            </div>
          </div>

          <div v-else class="space-y-2">
            <div class="text-[11px] font-semibold text-slate-600 dark:text-stone-400">選擇胺類來源（至少需 1 個 N–H）：</div>
            <div class="flex flex-wrap gap-2">
              <UButton
                v-for="(am, k) in amines"
                :key="k"
                size="xs"
                :color="amineId === k ? 'primary' : 'neutral'"
                :variant="amineId === k ? 'soft' : 'outline'"
                @click="amineId = k; markDone()"
              >
                {{ am.zh }}
              </UButton>
            </div>
          </div>
        </div>
      </div>

      <!-- Reaction SVG Display -->
      <div class="min-w-0 lg:col-span-7 space-y-4">
        <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 dark:border-stone-800 dark:bg-stone-800/40">
          <div class="mb-2 text-xs font-semibold text-slate-700 dark:text-stone-200">
            {{
              mode === 'amide'
                ? '醯胺縮合鍵結圖'
                : direction === 'condense'
                  ? '酯化縮合鍵結圖（移除 H₂O）'
                  : '鹼性皂化水解斷鍵圖（OH⁻ 攻擊羰基碳）'
            }}
          </div>
          <svg
            viewBox="0 0 420 155"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="酯化皂化與醯胺縮合斷鍵示意圖"
          >
            <!-- Ester / Amide molecule center -->
            <rect x="24" y="28" width="168" height="72" rx="12" fill="var(--chem-svg-area-amber)" fill-opacity="0.45" stroke="#d97706" stroke-width="1.5" />
            <text x="108" y="48" text-anchor="middle" class="fill-amber-800 dark:fill-amber-300" font-size="11" font-weight="700">來自羧酸部分</text>
            <text x="108" y="75" text-anchor="middle" class="fill-slate-900 dark:fill-stone-100" font-size="12.5" font-weight="800">{{ currentAcid.acyl }}</text>

            <!-- Bond between C=O and O / N -->
            <line x1="192" y1="64" x2="232" y2="64" :stroke="direction === 'hydrolyze' && mode === 'ester' ? '#e11d48' : 'var(--chem-svg-axis)'" stroke-width="3" :stroke-dasharray="direction === 'hydrolyze' && mode === 'ester' ? '5 3' : ''" />
            <text v-if="direction === 'hydrolyze' && mode === 'ester'" x="212" y="22" text-anchor="middle" class="fill-rose-700 dark:fill-rose-300" font-size="11" font-weight="700">皂化斷鍵處!</text>
            <line v-if="direction === 'hydrolyze' && mode === 'ester'" x1="212" y1="28" x2="212" y2="105" stroke="#e11d48" stroke-width="1.6" stroke-dasharray="4 3" />

            <!-- Right partner box -->
            <rect x="232" y="28" width="164" height="72" rx="12" fill="var(--chem-svg-area-teal)" fill-opacity="0.45" stroke="#0d9488" stroke-width="1.5" />
            <text x="314" y="48" text-anchor="middle" class="fill-teal-800 dark:fill-teal-300" font-size="11" font-weight="700">
              {{ mode === 'ester' ? '來自醇類部分' : '來自胺類部分' }}
            </text>
            <text x="314" y="75" text-anchor="middle" class="fill-slate-900 dark:fill-stone-100" font-size="12.5" font-weight="800">
              {{ mode === 'ester' ? currentAlcohol.oxy : currentAmine.tail }}
            </text>

            <!-- Caption -->
            <text x="210" y="130" text-anchor="middle" class="fill-slate-700 dark:fill-stone-200" font-size="12" font-weight="700">
              {{
                mode === 'ester'
                  ? `酯系統命名：${esterName}`
                  : `醯胺產物類型：${currentAmine.productZh}`
              }}
            </text>
            <text x="210" y="147" text-anchor="middle" class="fill-slate-500 dark:fill-stone-400" font-size="10.5">
              {{
                mode === 'ester'
                  ? '英文命名順序：先寫醇基 (alkyl)，再寫酸根 (-oate)'
                  : '羧酸提供 –OH、胺提供 –H，脫去一分子 H₂O 形成胜肽/醯胺鍵'
              }}
            </text>
          </svg>
        </div>

        <!-- Equation summary -->
        <div class="rounded-xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900 space-y-1.5">
          <div class="text-xs font-bold text-slate-700 dark:text-stone-200">平衡化學方程式</div>
          <div v-if="mode === 'ester' && direction === 'condense'" class="font-mono text-xs sm:text-sm font-bold text-teal-800 dark:text-teal-300">
            {{ currentAcid.formula }} + {{ currentAlcohol.formula }} → {{ currentAcid.acyl }}{{ currentAlcohol.oxy }} + H₂O
          </div>
          <div v-else-if="mode === 'ester' && direction === 'hydrolyze'" class="font-mono text-xs sm:text-sm font-bold text-rose-700 dark:text-rose-300">
            {{ currentAcid.acyl }}{{ currentAlcohol.oxy }} + OH⁻(aq) → {{ currentAcid.acyl }}O⁻(aq) + {{ currentAlcohol.formula }}(aq)
          </div>
          <div v-else class="font-mono text-xs sm:text-sm font-bold text-amber-800 dark:text-amber-300">
            {{ currentAcid.formula }} + {{ currentAmine.formula }} → {{ currentAcid.acyl }}{{ currentAmine.tail }} + H₂O
          </div>
          <p class="text-xs text-slate-600 dark:text-stone-400">
            {{
              mode === 'ester' && direction === 'hydrolyze'
                ? `產物包含「${currentAcid.zh}根離子」與「${currentAlcohol.zh}」，這就是油脂煮鹼製皂的基本反應。`
                : '提醒：寫化學式時酸部分通常寫在左邊，但酯類英文命名時醇基寫在前面！'
            }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
