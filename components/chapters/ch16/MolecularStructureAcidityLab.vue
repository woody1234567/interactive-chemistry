<script setup lang="ts">
const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('binary')
const selectedOxyFamily = ref<'halogens' | 'chlorine'>('chlorine')
const glycinePhState = ref<'acid' | 'neutral' | 'base'>('neutral')
const hasInteracted = ref(false)

function markInteracted() {
  if (!hasInteracted.value) {
    hasInteracted.value = true
    emit('complete')
  }
}

const tabs = [
  { label: '二元氫化物趨勢', value: 'binary', icon: 'i-lucide-grid-2x2' },
  { label: '含氧酸 (Y–O–H)', value: 'oxyacid', icon: 'i-lucide-sparkles' },
  { label: '羧酸共振與兩性離子', value: 'carboxylic', icon: 'i-lucide-dna' }
]

const binaryGrid = [
  { period: '第 2 週期', g14: { f: 'CH₄', tag: '中性', tone: 'neutral' }, g15: { f: 'NH₃', tag: '弱鹼', tone: 'base' }, g16: { f: 'H₂O', tag: '兩性', tone: 'neutral' }, g17: { f: 'HF', tag: '弱酸 (567 kJ)', tone: 'weak' } },
  { period: '第 3 週期', g14: { f: 'SiH₄', tag: '中性', tone: 'neutral' }, g15: { f: 'PH₃', tag: '極弱鹼', tone: 'base' }, g16: { f: 'H₂S', tag: '弱酸', tone: 'weak' }, g17: { f: 'HCl', tag: '強酸 (431 kJ)', tone: 'strong' } },
  { period: '第 4 週期', g14: null, g15: null, g16: { f: 'H₂Se', tag: '較強弱酸', tone: 'weak' }, g17: { f: 'HBr', tag: '強酸 (366 kJ)', tone: 'strong' } }
]

const oxyacidSeries = {
  halogens: {
    title: '固定氧數（1 個 O），比較中心原子電負度（EN）',
    rule: '中心原子 Y 的電負度越高，越用力將電子密度從 O–H 鍵拉向自己，使 O–H 鍵更極化、共軛鹼更穩定，酸性隨之遞增！',
    items: [
      { formula: 'H–O–I', name: '次碘酸 (HOI)', en: '2.5', ox: '+1', ka: '2.3 × 10⁻¹¹', strength: 20 },
      { formula: 'H–O–Br', name: '次溴酸 (HOBr)', en: '2.8', ox: '+1', ka: '2.5 × 10⁻⁹', strength: 48 },
      { formula: 'H–O–Cl', name: '次氯酸 (HOCl)', en: '3.0', ox: '+1', ka: '3.0 × 10⁻⁸', strength: 78 }
    ]
  },
  chlorine: {
    title: '固定中心原子（Cl），比較端基氧原子數（氧化數）',
    rule: '中心原子額外接上的氧原子越多（氧化數越高），不僅強烈拉走 O–H 鍵的電子密度，更能透過共振把共軛鹼的負電荷分散到更多氧原子上，酸性呈現爆發性成長！',
    items: [
      { formula: 'HOCl', name: '次氯酸', en: '3.0', ox: '+1', ka: '3.0 × 10⁻⁸', strength: 22 },
      { formula: 'HClO₂', name: '亞氯酸', en: '3.0', ox: '+3', ka: '1.1 × 10⁻²', strength: 58 },
      { formula: 'HClO₃', name: '氯酸', en: '3.0', ox: '+5', ka: '強酸 (≫ 1)', strength: 88 },
      { formula: 'HClO₄', name: '過氯酸', en: '3.0', ox: '+7', ka: '極強酸 (≫ 1)', strength: 100 }
    ]
  }
}

const currentOxy = computed(() => oxyacidSeries[selectedOxyFamily.value])

function resetDefaults() {
  activeTab.value = 'binary'
  selectedOxyFamily.value = 'chlorine'
  glycinePhState.value = 'neutral'
}
</script>

<template>
  <section
    id="sec-structure-acidity"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="flex flex-wrap items-center gap-2 mb-1">
          <UBadge color="error" variant="subtle" size="sm">結構與酸性 · 週期趨勢</UBadge>
          <UBadge color="neutral" variant="soft" size="sm">Structure &amp; Acidity</UBadge>
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          分子結構如何決定酸鹼強度：二元酸、含氧酸與羧酸
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="mt-3 rounded-xl border-l-4 border-rose-400 bg-rose-50/50 dark:bg-rose-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300 mb-1">
        背景故事 · 同樣含有 –OH 基團，為何 NaOH 是強鹼、硫酸卻是強酸？
      </div>
      決定一個含氫分子（H–A）是不是強酸，核心看三大結構因素：<strong>① H–A 鍵極性</strong>（H 帶部分正電才容易游離；若是金屬氫化物 NaH，H 反而帶負電呈強鹼！）、<strong>② H–A 鍵強度</strong>（鍵越弱越好斷）、<strong>③ 共軛鹼 A⁻ 的穩定度</strong>。如果 –OH 接在低電負度金屬（如 Na）上，電子整個被氧奪走形成離子鍵，直接釋放 OH⁻ 成為強鹼；若接在高電負度非金屬（如 Cl、S）上，共價鍵把電子拉離 H，就會釋放 H⁺ 成為含氧酸！
    </div>

    <div class="mt-4">
      <UTabs v-model="activeTab" :items="tabs" @update:model-value="markInteracted">
        <template #content="{ item }">
          <!-- Tab 1: Binary Hydrides -->
          <div v-if="item.value === 'binary'" class="mt-4 space-y-4">
            <div class="w-full overflow-x-auto">
              <table class="w-full text-xs sm:text-sm border-collapse text-center">
                <thead>
                  <tr class="border-b border-stone-200 dark:border-stone-700 text-slate-600 dark:text-stone-400">
                    <th class="py-2 px-2 text-left">週期 \ 族</th>
                    <th class="py-2 px-2">第 14 族</th>
                    <th class="py-2 px-2">第 15 族</th>
                    <th class="py-2 px-2">第 16 族</th>
                    <th class="py-2 px-2">第 17 族</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="row in binaryGrid" :key="row.period" class="border-b border-stone-100 dark:border-stone-800">
                    <td class="py-2.5 px-2 text-left font-semibold text-slate-700 dark:text-stone-300 whitespace-nowrap">{{ row.period }}</td>
                    <td v-for="(cell, cIdx) in [row.g14, row.g15, row.g16, row.g17]" :key="cIdx" class="p-1.5">
                      <div
                        v-if="cell"
                        class="rounded-lg p-2 border"
                        :class="{
                          'bg-stone-50 dark:bg-stone-800/50 border-stone-200 dark:border-stone-700': cell.tone === 'neutral',
                          'bg-teal-50/60 dark:bg-teal-950/35 border-teal-200 dark:border-teal-800/70': cell.tone === 'base',
                          'bg-amber-50/70 dark:bg-amber-950/35 border-amber-200 dark:border-amber-800/70': cell.tone === 'weak',
                          'bg-rose-100/70 dark:bg-rose-950/50 border-rose-300 dark:border-rose-800': cell.tone === 'strong'
                        }"
                      >
                        <div class="font-mono font-bold text-slate-900 dark:text-stone-100">{{ cell.f }}</div>
                        <div class="text-xs text-slate-600 dark:text-stone-400">{{ cell.tag }}</div>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div class="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/40 dark:bg-teal-950/30 p-3.5 text-slate-700 dark:text-stone-300">
                <strong class="text-teal-800 dark:text-teal-300">橫向（同週期左 → 右）：看電負度（鍵極性）</strong><br />
                電負度遞增使 H–A 鍵極性增強，酸性遞增：CH₄ &lt; NH₃ ≪ H₂O &lt; HF。
              </div>
              <div class="rounded-xl border border-rose-200 dark:border-rose-800/70 bg-rose-50/40 dark:bg-rose-950/30 p-3.5 text-slate-700 dark:text-stone-300">
                <strong class="text-rose-800 dark:text-rose-300">縱向（同族上 → 下）：看鍵能（原子半徑）</strong><br />
                雖然 F 電負度最高，但 H–F 鍵能高達 567 kJ/mol 難以斷裂，因此 <strong>HF 是弱酸</strong>，而鍵較弱的 HCl (431)、HBr (366)、HI (299 kJ/mol) 皆為強酸！
              </div>
            </div>
          </div>

          <!-- Tab 2: Oxyacids -->
          <div v-else-if="item.value === 'oxyacid'" class="mt-4 space-y-4">
            <div class="flex flex-wrap gap-2">
              <UButton
                size="xs"
                :color="selectedOxyFamily === 'chlorine' ? 'error' : 'neutral'"
                :variant="selectedOxyFamily === 'chlorine' ? 'solid' : 'outline'"
                @click="selectedOxyFamily = 'chlorine'; markInteracted()"
              >
                比較端基氧原子數：HOCl → HClO₄
              </UButton>
              <UButton
                size="xs"
                :color="selectedOxyFamily === 'halogens' ? 'error' : 'neutral'"
                :variant="selectedOxyFamily === 'halogens' ? 'solid' : 'outline'"
                @click="selectedOxyFamily = 'halogens'; markInteracted()"
              >
                比較中心原子電負度：HOI → HOCl
              </UButton>
            </div>

            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-4 space-y-3">
              <div class="text-sm font-bold text-slate-900 dark:text-stone-100">{{ currentOxy.title }}</div>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-stone-400">{{ currentOxy.rule }}</p>

              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
                <div
                  v-for="itemOxy in currentOxy.items"
                  :key="itemOxy.formula"
                  class="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-3 space-y-1.5"
                >
                  <div class="font-mono text-base font-bold text-slate-900 dark:text-stone-100">{{ itemOxy.formula }}</div>
                  <div class="text-xs text-slate-500 dark:text-stone-400">{{ itemOxy.name }}（氧化數 {{ itemOxy.ox }}）</div>
                  <div class="text-xs font-mono font-semibold text-rose-600 dark:text-rose-400">Ka = {{ itemOxy.ka }}</div>
                  <div class="h-2 w-full rounded-full bg-stone-200 dark:bg-stone-700 overflow-hidden">
                    <div class="h-full rounded-full bg-rose-500" :style="{ width: `${itemOxy.strength}%` }" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Tab 3: Carboxylic Acids & Amino Acid Zwitterion -->
          <div v-else class="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4 space-y-3">
              <div class="text-sm font-bold text-slate-900 dark:text-stone-100">
                羧酸（–COOH）與共振穩定效應
              </div>
              <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 font-mono text-xs sm:text-sm text-center text-slate-800 dark:text-stone-200">
                [ R–C(=O)–O⁻  ↔  R–C(–O⁻)=O ]
              </div>
              <p class="text-xs sm:text-sm text-slate-700 dark:text-stone-300 leading-relaxed">
                羧酸根（–COO⁻）可透過<strong>共振（Resonance）</strong>將負電荷均勻分散在兩個氧原子上，大幅穩定共軛鹼。此外，若把醋酸（CH₃COOH）的甲基氫換成高電負度氯原子變成<strong>三氯醋酸（CCl₃COOH）</strong>，強力拉電子誘導效應會讓酸性暴增超過一萬倍！
              </p>
            </div>

            <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-4 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-sm font-bold text-slate-900 dark:text-stone-100">胺基酸的「兩性離子（Zwitterion）」</span>
                <div class="flex flex-wrap gap-1">
                  <UButton size="xs" :color="glycinePhState === 'acid' ? 'error' : 'neutral'" :variant="glycinePhState === 'acid' ? 'solid' : 'outline'" @click="glycinePhState = 'acid'; markInteracted()">pH 1</UButton>
                  <UButton size="xs" :color="glycinePhState === 'neutral' ? 'success' : 'neutral'" :variant="glycinePhState === 'neutral' ? 'solid' : 'outline'" @click="glycinePhState = 'neutral'; markInteracted()">pH 6 (純水)</UButton>
                  <UButton size="xs" :color="glycinePhState === 'base' ? 'primary' : 'neutral'" :variant="glycinePhState === 'base' ? 'solid' : 'outline'" @click="glycinePhState = 'base'; markInteracted()">pH 13</UButton>
                </div>
              </div>

              <div class="rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 p-3 text-center space-y-1">
                <div class="font-mono text-sm sm:text-base font-bold text-teal-700 dark:text-teal-300">
                  <template v-if="glycinePhState === 'acid'">⁺H₃N–CH₂–COOH（陽離子態）</template>
                  <template v-else-if="glycinePhState === 'neutral'">⁺H₃N–CH₂–COO⁻（兩性離子 Zwitterion）</template>
                  <template v-else>H₂N–CH₂–COO⁻（陰離子態）</template>
                </div>
                <div class="text-xs text-slate-600 dark:text-stone-400">
                  <template v-if="glycinePhState === 'acid'">強酸環境下，羧酸基與胺基皆被質子化，整體帶 +1 電荷。</template>
                  <template v-else-if="glycinePhState === 'neutral'">分子內部的 –COOH 把質子轉給 –NH₂，形成一端正電、一端負電但總電中性的兩性離子，使胺基酸擁有超過 200 °C 的類離子高熔點與極佳水溶性！</template>
                  <template v-else>強鹼環境下，兩端質子皆被奪走，整體帶 −1 電荷。</template>
                </div>
              </div>
            </div>
          </div>
        </template>
      </UTabs>
    </div>
  </section>
</template>
