<script setup lang="ts">
import { CONJUGATE_LADDER, predictProtonTransfer } from '~/utils/ch16Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('transfer')
const selectedAcidId = ref('hso4')
const selectedBaseId = ref('hco3')
const activeAmphiproticId = ref<'h2o' | 'hco3' | 'hso3' | 'h2po4'>('hco3')
const hasInteracted = ref(false)

function markInteracted() {
  if (!hasInteracted.value) {
    hasInteracted.value = true
    emit('complete')
  }
}

const tabs = [
  { label: '共軛天梯與平衡方向', value: 'transfer', icon: 'i-lucide-arrow-left-right' },
  { label: '水合氫離子與氣相反應', value: 'models', icon: 'i-lucide-atom' },
  { label: '兩性物質（Amphiprotic）', value: 'amphiprotic', icon: 'i-lucide-git-branch' }
]

const prediction = computed(() => predictProtonTransfer(selectedAcidId.value, selectedBaseId.value))

const amphiproticPresets = {
  h2o: {
    formula: 'H₂O',
    nameZh: '水分子',
    asAcidEq: 'NH₃(aq) + H₂O(l) ⇌ NH₄⁺(aq) + OH⁻(aq)',
    asAcidRole: '把 H⁺ 交給氨分子，留下共軛鹼 OH⁻',
    asBaseEq: 'HCl(g) + H₂O(l) → Cl⁻(aq) + H₃O⁺(aq)',
    asBaseRole: '用氧原子的孤對電子接收 H⁺，變成共軛酸 H₃O⁺'
  },
  hco3: {
    formula: 'HCO₃⁻',
    nameZh: '碳酸氫根離子',
    asAcidEq: 'HCO₃⁻(aq) + H₂O(l) ⇌ CO₃²⁻(aq) + H₃O⁺(aq)',
    asAcidRole: '捐出質子成為碳酸根 CO₃²⁻',
    asBaseEq: 'HCO₃⁻(aq) + H₂O(l) ⇌ H₂CO₃(aq) + OH⁻(aq)',
    asBaseRole: '接收質子成為碳酸 H₂CO₃（人體血液關鍵緩衝成分）'
  },
  hso3: {
    formula: 'HSO₃⁻',
    nameZh: '亞硫酸氫根離子',
    asAcidEq: 'HSO₃⁻(aq) + H₂O(l) ⇌ SO₃²⁻(aq) + H₃O⁺(aq)',
    asAcidRole: '捐出質子成為亞硫酸根 SO₃²⁻',
    asBaseEq: 'HSO₃⁻(aq) + H₂O(l) ⇌ H₂SO₃(aq) + OH⁻(aq)',
    asBaseRole: '接收質子成為亞硫酸 H₂SO₃'
  },
  h2po4: {
    formula: 'H₂PO₄⁻',
    nameZh: '磷酸二氫根離子',
    asAcidEq: 'H₂PO₄⁻(aq) + H₂O(l) ⇌ HPO₄²⁻(aq) + H₃O⁺(aq)',
    asAcidRole: '捐出質子成為磷酸氫根 HPO₄²⁻',
    asBaseEq: 'H₂PO₄⁻(aq) + H₃O⁺(aq) ⇌ H₃PO₄(aq) + H₂O(l)',
    asBaseRole: '接收質子變回磷酸 H₃PO₄'
  }
}

const currentAmphiprotic = computed(() => amphiproticPresets[activeAmphiproticId.value])

function resetDefaults() {
  activeTab.value = 'transfer'
  selectedAcidId.value = 'hso4'
  selectedBaseId.value = 'hco3'
  activeAmphiproticId.value = 'hco3'
}
</script>

<template>
  <section
    id="sec-bronsted"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="flex flex-wrap items-center gap-2 mb-1">
          <UBadge color="primary" variant="subtle" size="sm">核心概念 · 質子轉移</UBadge>
          <UBadge color="neutral" variant="soft" size="sm">Brønsted–Lowry</UBadge>
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          酸鹼定義、共軛酸鹼對與質子轉移方向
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

    <div class="mt-3 rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 實驗室玻璃窗上的神秘白霧
      </div>
      打開一瓶濃鹽酸（HCl）並靠近一瓶濃氨水（NH₃），即使兩瓶液體完全沒有接觸，瓶口上方竟會憑空冒出濃濃白煙，並在實驗室玻璃窗上結成一層白霧（氯化銨固體 NH₄Cl）！早期的阿瑞尼士（Arrhenius）理論只討論「水溶液中的 H⁺ 與 OH⁻」，無法解釋這場氣相酸鹼反應；直到布忍斯特（Brønsted）與羅瑞（Lowry）提出「<strong>酸是質子 H⁺ 捐贈者，鹼是質子 H⁺ 接受者</strong>」，酸鹼化學的視野才真正打通。
    </div>

    <div class="mt-4">
      <UTabs v-model="activeTab" :items="tabs" @update:model-value="markInteracted">
        <template #content="{ item }">
          <!-- Tab 1: Conjugate Ladder & Proton Transfer -->
          <div v-if="item.value === 'transfer'" class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
            <div class="lg:col-span-5 space-y-4 min-w-0">
              <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-3">
                <div class="text-xs font-semibold text-slate-700 dark:text-stone-300">
                  1. 挑選反應物酸（Acid，捐出 H⁺）
                </div>
                <div class="flex flex-wrap gap-1.5">
                  <UButton
                    v-for="pair in CONJUGATE_LADDER.slice(0, 14)"
                    :key="`a-${pair.id}`"
                    size="xs"
                    :color="selectedAcidId === pair.id ? 'error' : 'neutral'"
                    :variant="selectedAcidId === pair.id ? 'solid' : 'outline'"
                    @click="selectedAcidId = pair.id; markInteracted()"
                  >
                    {{ pair.acidFormula }}
                  </UButton>
                </div>

                <div class="text-xs font-semibold text-slate-700 dark:text-stone-300 pt-2">
                  2. 挑選反應物鹼（Base，接受 H⁺）
                </div>
                <div class="flex flex-wrap gap-1.5">
                  <UButton
                    v-for="pair in CONJUGATE_LADDER.slice(3, 16)"
                    :key="`b-${pair.id}`"
                    size="xs"
                    :color="selectedBaseId === pair.id ? 'primary' : 'neutral'"
                    :variant="selectedBaseId === pair.id ? 'solid' : 'outline'"
                    @click="selectedBaseId = pair.id; markInteracted()"
                  >
                    {{ pair.baseFormula }}
                  </UButton>
                </div>
              </div>

              <!-- Prediction Card -->
              <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/35 p-4 space-y-2">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="text-xs font-bold text-teal-800 dark:text-teal-300">平衡方向預測結果</span>
                  <UBadge
                    :color="prediction.favoredDirection === 'right' ? 'success' : prediction.favoredDirection === 'left' ? 'warning' : 'neutral'"
                    variant="solid"
                    size="sm"
                  >
                    {{ prediction.kcRelation }}
                  </UBadge>
                </div>
                <div class="text-sm sm:text-base font-mono font-bold text-slate-900 dark:text-stone-100 break-words">
                  <span class="text-rose-600 dark:text-rose-400">{{ prediction.acidFormula }}</span>
                  +
                  <span class="text-teal-700 dark:text-teal-300">{{ prediction.baseFormula }}</span>
                  ⇌
                  <span class="text-amber-700 dark:text-amber-300">{{ prediction.conjugateBaseFormula }}</span>
                  +
                  <span class="text-indigo-700 dark:text-indigo-300">{{ prediction.conjugateAcidFormula }}</span>
                </div>
                <p class="text-xs sm:text-sm text-slate-700 dark:text-stone-300 leading-relaxed">
                  {{ prediction.explanation }}
                </p>
              </div>
            </div>

            <!-- SVG Conjugate Strength Ladder -->
            <div class="lg:col-span-7 min-w-0">
              <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
                <div class="text-xs font-semibold text-slate-600 dark:text-stone-400 mb-2">
                  共軛酸鹼對強度天梯（酸越強 → 共軛鹼越弱；質子總是從左上往右下轉移）
                </div>
                <svg viewBox="0 0 460 320" class="w-full h-auto max-w-full select-none" role="img" aria-label="共軛酸鹼對強度天梯">
                  <!-- Left axis: Acid strength increasing UP -->
                  <line x1="48" y1="295" x2="48" y2="30" stroke="var(--chem-svg-rose-text)" stroke-width="2" />
                  <polygon points="48,22 43,34 53,34" fill="var(--chem-svg-rose-text)" />
                  <text x="16" y="165" font-size="11" font-weight="700" fill="var(--chem-svg-rose-text)" transform="rotate(-90 16 165)" text-anchor="middle">
                    酸強度遞增 ↑
                  </text>

                  <!-- Right axis: Base strength increasing DOWN -->
                  <line x1="412" y1="30" x2="412" y2="295" stroke="var(--chem-svg-teal-text)" stroke-width="2" />
                  <polygon points="412,303 407,291 417,291" fill="var(--chem-svg-teal-text)" />
                  <text x="442" y="165" font-size="11" font-weight="700" fill="var(--chem-svg-teal-text)" transform="rotate(90 442 165)" text-anchor="middle">
                    鹼強度遞增 ↓
                  </text>

                  <!-- Headers -->
                  <text x="145" y="20" font-size="12" font-weight="700" fill="var(--chem-svg-text)" text-anchor="middle">共軛酸 (Acid)</text>
                  <text x="315" y="20" font-size="12" font-weight="700" fill="var(--chem-svg-text)" text-anchor="middle">共軛鹼 (Base)</text>

                  <!-- Tier Bands -->
                  <rect x="65" y="28" width="330" height="66" rx="6" fill="var(--chem-svg-area-rose)" opacity="0.45" />
                  <rect x="65" y="98" width="330" height="150" rx="6" fill="var(--chem-svg-area-amber)" opacity="0.35" />
                  <rect x="65" y="252" width="330" height="58" rx="6" fill="var(--chem-svg-area-teal)" opacity="0.45" />

                  <!-- Selected Representative Rows (10 rungs for crisp readability) -->
                  <g
                    v-for="(pair, idx) in [
                      CONJUGATE_LADDER[0]!,
                      CONJUGATE_LADDER[3]!,
                      CONJUGATE_LADDER[4]!,
                      CONJUGATE_LADDER[6]!,
                      CONJUGATE_LADDER[7]!,
                      CONJUGATE_LADDER[8]!,
                      CONJUGATE_LADDER[11]!,
                      CONJUGATE_LADDER[12]!,
                      CONJUGATE_LADDER[14]!,
                      CONJUGATE_LADDER[15]!
                    ]"
                    :key="pair.id"
                  >
                    <rect
                      v-if="pair.id === selectedAcidId"
                      x="76"
                      :y="34 + idx * 27"
                      width="136"
                      height="22"
                      rx="5"
                      fill="#e11d48"
                      opacity="0.9"
                    />
                    <rect
                      v-if="pair.id === selectedBaseId"
                      x="248"
                      :y="34 + idx * 27"
                      width="136"
                      height="22"
                      rx="5"
                      fill="#0d9488"
                      opacity="0.9"
                    />
                    <text
                      x="144"
                      :y="49 + idx * 27"
                      font-size="11"
                      font-weight="600"
                      :fill="pair.id === selectedAcidId ? '#ffffff' : 'var(--chem-svg-text)'"
                      text-anchor="middle"
                    >
                      {{ pair.acidFormula }}
                    </text>
                    <line
                      x1="216"
                      :y1="45 + idx * 27"
                      x2="244"
                      :y2="45 + idx * 27"
                      stroke="var(--chem-svg-muted)"
                      stroke-dasharray="3 2"
                      stroke-width="1"
                    />
                    <text
                      x="316"
                      :y="49 + idx * 27"
                      font-size="11"
                      font-weight="600"
                      :fill="pair.id === selectedBaseId ? '#ffffff' : 'var(--chem-svg-text)'"
                      text-anchor="middle"
                    >
                      {{ pair.baseFormula }}
                    </text>
                  </g>
                </svg>
                <p class="mt-2 text-xs text-slate-600 dark:text-stone-400">
                  <strong>平整效應（Leveling Effect）</strong>：在純水溶劑中，任何比 H₃O⁺ 更強的酸都會完全轉成 H₃O⁺，任何比 OH⁻ 更強的鹼（如 O²⁻）都會完全轉成 OH⁻。
                </p>
              </div>
            </div>
          </div>

          <!-- Tab 2: Hydronium Ion & Gas-Phase Transfer -->
          <div v-else-if="item.value === 'models'" class="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4 space-y-3">
              <div class="text-sm font-bold text-slate-900 dark:text-stone-100">
                裸露質子 H⁺ 無法獨存：水合氫離子 H₃O⁺
              </div>
              <svg viewBox="0 0 380 150" class="w-full h-auto max-w-full select-none" role="img" aria-label="HCl 轉移質子給水形成水合氫離子">
                <!-- HCl -->
                <circle cx="52" cy="75" r="22" fill="#10b981" opacity="0.85" />
                <text x="52" y="79" font-size="12" font-weight="700" fill="#ffffff" text-anchor="middle">Cl</text>
                <circle cx="82" cy="75" r="11" fill="#f43f5e" />
                <text x="82" y="79" font-size="11" font-weight="700" fill="#ffffff" text-anchor="middle">H</text>
                <text x="64" y="118" font-size="11" fill="var(--chem-svg-rose-text)" font-weight="700" text-anchor="middle">酸 (捐出 H⁺)</text>

                <!-- Arrow of proton transfer -->
                <path d="M 92 60 Q 118 32 140 60" fill="none" stroke="#f43f5e" stroke-width="2" stroke-dasharray="4 2" />
                <polygon points="143,64 135,58 143,54" fill="#f43f5e" />

                <!-- H2O -->
                <circle cx="166" cy="75" r="19" fill="#0ea5e9" opacity="0.85" />
                <text x="166" y="79" font-size="12" font-weight="700" fill="#ffffff" text-anchor="middle">O</text>
                <circle cx="150" cy="56" r="9" fill="#e2e8f0" stroke="#64748b" />
                <circle cx="150" cy="94" r="9" fill="#e2e8f0" stroke="#64748b" />
                <text x="166" y="118" font-size="11" fill="var(--chem-svg-teal-text)" font-weight="700" text-anchor="middle">鹼 (接收 H⁺)</text>

                <!-- Reaction arrow -->
                <line x1="200" y1="75" x2="232" y2="75" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
                <polygon points="238,75 228,70 228,80" fill="var(--chem-svg-axis)" />

                <!-- Cl- -->
                <circle cx="268" cy="75" r="22" fill="#10b981" opacity="0.85" />
                <text x="268" y="79" font-size="12" font-weight="700" fill="#ffffff" text-anchor="middle">Cl⁻</text>

                <!-- H3O+ -->
                <circle cx="336" cy="75" r="19" fill="#0ea5e9" opacity="0.85" />
                <text x="336" y="79" font-size="12" font-weight="700" fill="#ffffff" text-anchor="middle">O</text>
                <circle cx="320" cy="56" r="9" fill="#e2e8f0" stroke="#64748b" />
                <circle cx="320" cy="94" r="9" fill="#e2e8f0" stroke="#64748b" />
                <circle cx="360" cy="75" r="10" fill="#f43f5e" />
                <text x="360" y="79" font-size="11" font-weight="700" fill="#ffffff" text-anchor="middle">H</text>
                <text x="348" y="48" font-size="12" font-weight="700" fill="var(--chem-svg-rose-text)">+</text>
                <text x="336" y="118" font-size="11" fill="var(--chem-svg-text)" font-weight="700" text-anchor="middle">H₃O⁺ (水合氫離子)</text>
              </svg>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-stone-400 leading-relaxed">
                H⁺ 其實只是一顆體積極小的裸露質子，在水中會立刻與水分子氧原子的孤對電子結合形成 <strong>H₃O⁺</strong>，並透過氫鍵進一步結合更多水分子（如 H₅O₂⁺、H₉O₄⁺）。化學式常簡寫為 H⁺(aq)，實際代表的就是水合質子 H₃O⁺(aq)。
              </p>
            </div>

            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4 space-y-3">
              <div class="text-sm font-bold text-slate-900 dark:text-stone-100">
                突破水溶液限制：氣相質子轉移
              </div>
              <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 font-mono text-xs sm:text-sm text-center text-slate-900 dark:text-stone-100">
                HCl(g) + NH₃(g) → NH₄⁺Cl⁻(s)（白色煙霧）
              </div>
              <ul class="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-stone-300">
                <li class="flex items-start gap-2">
                  <UIcon name="i-lucide-check-circle-2" class="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                  <span><strong>阿瑞尼士（Arrhenius）定義</strong>：僅限水溶液，酸增加 [H⁺]，鹼增加 [OH⁻]。</span>
                </li>
                <li class="flex items-start gap-2">
                  <UIcon name="i-lucide-check-circle-2" class="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <span><strong>布忍斯特–羅瑞（Brønsted–Lowry）定義</strong>：只要有質子（H⁺）由捐贈者移轉至接受者（需具備孤對電子），無論在氣相或非水溶劑中皆屬酸鹼反應。</span>
                </li>
              </ul>
            </div>
          </div>

          <!-- Tab 3: Amphiprotic Species -->
          <div v-else class="mt-4 space-y-4">
            <div class="flex flex-wrap gap-2">
              <UButton
                v-for="(val, key) in amphiproticPresets"
                :key="key"
                size="xs"
                :color="activeAmphiproticId === key ? 'primary' : 'neutral'"
                :variant="activeAmphiproticId === key ? 'solid' : 'outline'"
                @click="activeAmphiproticId = key; markInteracted()"
              >
                {{ val.formula }}（{{ val.nameZh }}）
              </UButton>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="rounded-xl border border-rose-200 dark:border-rose-800/70 bg-rose-50/40 dark:bg-rose-950/30 p-4 space-y-2">
                <UBadge color="error" variant="subtle" size="sm">扮演酸（捐出 H⁺）</UBadge>
                <div class="font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-stone-100">
                  {{ currentAmphiprotic.asAcidEq }}
                </div>
                <p class="text-xs sm:text-sm text-slate-700 dark:text-stone-300">
                  {{ currentAmphiprotic.asAcidRole }}
                </p>
              </div>
              <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/40 dark:bg-teal-950/30 p-4 space-y-2">
                <UBadge color="primary" variant="subtle" size="sm">扮演鹼（接受 H⁺）</UBadge>
                <div class="font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-stone-100">
                  {{ currentAmphiprotic.asBaseEq }}
                </div>
                <p class="text-xs sm:text-sm text-slate-700 dark:text-stone-300">
                  {{ currentAmphiprotic.asBaseRole }}
                </p>
              </div>
            </div>
          </div>
        </template>
      </UTabs>
    </div>
  </section>
</template>
