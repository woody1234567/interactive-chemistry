<script setup lang="ts">
const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedCaseId = ref<'bf3' | 'hplus' | 'co2' | 'fe3'>('bf3')
const formed = ref(false)
const hasInteracted = ref(false)

function markInteracted() {
  if (!hasInteracted.value) {
    hasInteracted.value = true
    emit('complete')
  }
}

const lewisCases = {
  bf3: {
    title: 'BF₃ + NH₃ → H₃N–BF₃',
    acid: 'BF₃（硼原子僅 6 個價電子，具空軌域）',
    base: 'NH₃（氮原子具一對未共用孤對電子）',
    bronsted: '否（完全沒有 H⁺ 質子轉移！）',
    product: 'H₃N→BF₃（配位共價鍵加合物）',
    acidShort: 'BF₃',
    baseShort: 'NH₃',
    productShort: 'H₃N–BF₃',
    noteZh: '三氟化硼的中心硼原子未滿足八隅體，擁有空軌域，能直接接收氨分子捐出的孤對電子。'
  },
  hplus: {
    title: 'H⁺ + NH₃ → NH₄⁺',
    acid: 'H⁺（1s 軌域全空，接受電子對）',
    base: 'NH₃（捐出氮原子孤對電子）',
    bronsted: '是（同時符合 Brønsted–Lowry 與 Lewis）',
    product: 'NH₄⁺（銨離子）',
    acidShort: 'H⁺',
    baseShort: 'NH₃',
    productShort: 'NH₄⁺',
    noteZh: '所有布忍斯特–羅瑞鹼（質子接受者）都必須有孤對電子，因此必然也是路易斯鹼！'
  },
  co2: {
    title: 'CO₂ + H₂O → H₂CO₃',
    acid: 'CO₂（C=O 雙鍵電子推向氧，碳可接受電子對）',
    base: 'H₂O（氧原子捐出孤對電子進攻碳）',
    bronsted: '起始步驟為路易斯酸鹼加成，隨後分子內質子重排',
    product: 'H₂CO₃（碳酸）',
    acidShort: 'CO₂',
    baseShort: 'H₂O',
    productShort: 'H₂CO₃',
    noteZh: '這就是為什麼二氧化碳溶於雨水會形成碳酸、讓潔淨雨水呈弱酸性（pH ≈ 5.6）的微觀起點。'
  },
  fe3: {
    title: 'Fe³⁺ + 6 H₂O → [Fe(H₂O)₆]³⁺',
    acid: 'Fe³⁺（具空 d 軌域的高價金屬陽離子）',
    base: 'H₂O（水分子氧原子提供孤對電子配位）',
    bronsted: '配位形成屬路易斯反應；生成後的水合離子再行質子解離',
    product: '[Fe(H₂O)₆]³⁺（六水合鐵離子）',
    acidShort: 'Fe³⁺',
    baseShort: '6 H₂O',
    productShort: '[Fe(H₂O)₆]³⁺',
    noteZh: '金屬陽離子扮演路易斯酸、水分子扮演路易斯鹼；電荷越高（3+ vs 1+），對水分子電子拉扯越劇烈，溶液越酸。'
  }
}

const currentCase = computed(() => lewisCases[selectedCaseId.value])

function selectCase(id: 'bf3' | 'hplus' | 'co2' | 'fe3') {
  selectedCaseId.value = id
  formed.value = false
  markInteracted()
}

function resetDefaults() {
  selectedCaseId.value = 'bf3'
  formed.value = false
}
</script>

<template>
  <section
    id="sec-lewis"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="flex flex-wrap items-center gap-2 mb-1">
          <UBadge color="primary" variant="subtle" size="sm">廣義酸鹼 · 電子對</UBadge>
          <UBadge color="neutral" variant="soft" size="sm">Lewis Acids &amp; Bases</UBadge>
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          路易斯酸鹼理論：電子對的給予與接受
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 沒有任何 H⁺ 參與，為什麼 BF₃ 遇上 NH₃ 依然是酸鹼反應？
      </div>
      如果把焦點從「質子（H⁺）」轉移到成鍵的本質——「<strong>共享電子對</strong>」，美國化學家路易斯（G. N. Lewis）提出了最廣義的定義：<strong>路易斯酸（Lewis Acid）是電子對接受者，路易斯鹼（Lewis Base）是電子對捐贈者</strong>。這套視角將酸鹼化學從水溶液與質子轉移解放出來，成功涵蓋金屬配位錯合物、二氧化碳溶於水與眾多有機催化反應！
    </div>

    <div class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <!-- Left: 3-Layer Concentric Theories SVG -->
      <div class="lg:col-span-5 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="text-xs font-semibold text-slate-600 dark:text-stone-400 mb-2">
            三大酸鹼理論涵蓋範圍（層層擴大）
          </div>
          <svg viewBox="0 0 320 215" class="w-full h-auto max-w-full select-none" role="img" aria-label="阿瑞尼士、布忍斯特–羅瑞與路易斯酸鹼理論的包含關係">
            <!-- Outer: Lewis -->
            <ellipse cx="160" cy="110" rx="145" ry="92" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="2" />
            <text x="160" y="38" font-size="12" font-weight="700" fill="var(--chem-svg-teal-text)" text-anchor="middle">
              路易斯 (Lewis)：電子對給予／接受
            </text>
            <text x="160" y="54" font-size="10" fill="var(--chem-svg-muted)" text-anchor="middle">
              含 BF₃、Fe³⁺、CO₂ 等無質子酸
            </text>

            <!-- Middle: Brønsted-Lowry -->
            <ellipse cx="160" cy="126" rx="115" ry="66" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="1.8" />
            <text x="160" y="83" font-size="12" font-weight="700" fill="var(--chem-svg-amber-text)" text-anchor="middle">
              布忍斯特–羅瑞：H⁺ 質子轉移
            </text>
            <text x="160" y="98" font-size="10" fill="var(--chem-svg-muted)" text-anchor="middle">
              含氣相 HCl + NH₃、非水溶劑
            </text>

            <!-- Inner: Arrhenius -->
            <ellipse cx="160" cy="146" rx="82" ry="38" fill="var(--chem-svg-area-rose)" stroke="#e11d48" stroke-width="1.8" />
            <text x="160" y="142" font-size="12" font-weight="700" fill="var(--chem-svg-rose-text)" text-anchor="middle">
              阿瑞尼士 (Arrhenius)
            </text>
            <text x="160" y="159" font-size="10" fill="var(--chem-svg-muted)" text-anchor="middle">
              水溶液中產生 H⁺ / OH⁻
            </text>
          </svg>
        </div>
      </div>

      <!-- Right: Electron-Pair Reaction Theater -->
      <div class="lg:col-span-7 space-y-4 min-w-0">
        <div class="flex flex-wrap gap-1.5">
          <UButton
            v-for="(item, key) in lewisCases"
            :key="key"
            size="xs"
            :color="selectedCaseId === key ? 'primary' : 'neutral'"
            :variant="selectedCaseId === key ? 'solid' : 'outline'"
            @click="selectCase(key)"
          >
            {{ item.acidShort }} + {{ item.baseShort }}
          </UButton>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="font-mono text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100">
              {{ currentCase.title }}
            </span>
            <UButton
              size="xs"
              color="primary"
              :variant="formed ? 'soft' : 'solid'"
              :icon="formed ? 'i-lucide-undo-2' : 'i-lucide-play'"
              @click="formed = !formed; markInteracted()"
            >
              {{ formed ? '回復反應前' : '捐出孤對電子成鍵' }}
            </UButton>
          </div>

          <svg viewBox="0 0 400 118" class="w-full h-auto max-w-full select-none" role="img" aria-label="路易斯鹼捐出孤對電子給路易斯酸示意圖">
            <template v-if="!formed">
              <!-- Lewis Base -->
              <rect x="24" y="26" width="112" height="58" rx="12" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="2" />
              <text x="80" y="52" font-size="14" font-weight="700" fill="var(--chem-svg-teal-text)" text-anchor="middle">
                {{ currentCase.baseShort }}
              </text>
              <text x="80" y="72" font-size="11" fill="var(--chem-svg-muted)" text-anchor="middle">路易斯鹼 (電子對捐贈)</text>

              <!-- Lone pair dots -->
              <circle cx="144" cy="49" r="3.5" fill="#0d9488" />
              <circle cx="144" cy="61" r="3.5" fill="#0d9488" />

              <!-- Curved arrow -->
              <path d="M 152 46 Q 200 12 246 46" fill="none" stroke="#0d9488" stroke-width="2.5" stroke-dasharray="5 3" />
              <polygon points="251,50 241,47 247,39" fill="#0d9488" />
              <text x="200" y="22" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)" text-anchor="middle">捐出孤對電子</text>

              <!-- Lewis Acid -->
              <rect x="260" y="26" width="116" height="58" rx="12" fill="var(--chem-svg-area-rose)" stroke="#e11d48" stroke-width="2" />
              <text x="318" y="52" font-size="14" font-weight="700" fill="var(--chem-svg-rose-text)" text-anchor="middle">
                {{ currentCase.acidShort }}
              </text>
              <text x="318" y="72" font-size="11" fill="var(--chem-svg-muted)" text-anchor="middle">路易斯酸 (空軌域接受)</text>
            </template>

            <template v-else>
              <!-- Adduct formed -->
              <rect x="86" y="22" width="228" height="66" rx="14" fill="var(--chem-svg-area-emerald)" stroke="#059669" stroke-width="2.2" />
              <text x="200" y="52" font-size="16" font-weight="700" fill="var(--chem-svg-emerald-text)" text-anchor="middle">
                {{ currentCase.productShort }}
              </text>
              <text x="200" y="74" font-size="11" font-weight="600" fill="var(--chem-svg-text)" text-anchor="middle">
                孤對電子形成配位共價鍵（Adduct）！
              </text>
            </template>
          </svg>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="font-bold text-rose-700 dark:text-rose-300">路易斯酸（接受者）</div>
              <div class="text-slate-700 dark:text-stone-300 mt-0.5">{{ currentCase.acid }}</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-2.5">
              <div class="font-bold text-teal-700 dark:text-teal-300">路易斯鹼（捐贈者）</div>
              <div class="text-slate-700 dark:text-stone-300 mt-0.5">{{ currentCase.base }}</div>
            </div>
          </div>

          <p class="text-xs sm:text-sm text-slate-600 dark:text-stone-400">
            <strong>是否屬布忍斯特–羅瑞反應？</strong>{{ currentCase.bronsted }}。{{ currentCase.noteZh }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
