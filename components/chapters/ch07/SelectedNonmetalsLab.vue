<script setup lang="ts">
import { ref } from 'vue'
import { GROUP16_DATA, HALOGENS_DATA, NOBLE_GASES_DATA } from '~/utils/ch07Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('hydrogen')

const tabs = [
  { label: '氫的雙重身分', value: 'hydrogen', icon: 'i-lucide-flame' },
  { label: '第 16 族：氧族', value: 'group16', icon: 'i-lucide-hexagon' },
  { label: '第 17 族：鹵素', value: 'halogens', icon: 'i-lucide-flask-conical' },
  { label: '第 18 族：鈍氣破冰', value: 'nobles', icon: 'i-lucide-sparkles' }
]

function handleInteract() {
  emit('complete')
}

function resetDefaults() {
  activeTab.value = 'hydrogen'
}
</script>

<template>
  <section
    id="sec-nonmetals"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div class="space-y-1">
        <div class="flex flex-wrap items-center gap-2">
          <UBadge color="primary" variant="subtle" size="sm">非金屬趨勢</UBadge>
          <UBadge color="neutral" variant="soft" size="sm">氫 · 氧族 · 鹵素 · 鈍氣</UBadge>
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          9. 代表性非金屬：氫、氧族、鹵素與鈍氣
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-rose-400 bg-rose-50/50 dark:bg-rose-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300 mb-1">
        背景故事 · 90 秒燒毀的興登堡號飛船與「不再惰性」的鈍氣
      </div>
      1937 年，裝滿最輕氣體氫氣的興登堡號飛船在降落時起火，短短 90 秒便燃燒殆盡，終結了商用飛船時代。儘管氫（1s¹）常被畫在第 1 族最上方，但它其實是貨真價實的非金屬！而在週期表另一端，曾被認為「絕對不會反應」的鈍氣，也在 1962 年被化學家巴特利特以強氧化劑氟化物成功破冰。點選下方分頁，探索四大非金屬家族的鮮明性格。
    </div>

    <UTabs v-model="activeTab" :items="tabs" @update:model-value="handleInteract" />

    <!-- Tab 1: Hydrogen -->
    <div v-if="activeTab === 'hydrogen'" class="space-y-4">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-2">
          <UBadge color="secondary" variant="subtle" size="sm">高游離能（1312 kJ/mol）</UBadge>
          <h3 class="font-bold text-sm text-slate-900 dark:text-stone-100">共價分子（共用電子）</h3>
          <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
            氫的 I₁ 比任何金屬都高，與非金屬反應時不輕易完全交出電子，而是形成分子化合物：
          </p>
          <div class="font-mono text-xs bg-white dark:bg-stone-900 p-2 rounded border border-stone-200 dark:border-stone-700">
            ½ H₂(g) + ½ Cl₂(g) → HCl(g)（分子）<br />
            對比：Na + ½ Cl₂ → NaCl(s)（離子）
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-2">
          <UBadge color="primary" variant="subtle" size="sm">水溶液中形成 H⁺</UBadge>
          <h3 class="font-bold text-sm text-slate-900 dark:text-stone-100">酸的靈魂（質子轉移）</h3>
          <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
            HCl 等非金屬氫化物溶於水時，氫的電子轉移給氯，形成被水分子穩定的 H⁺(aq)（即 H₃O⁺）與 Cl⁻(aq)，構成酸類化學的核心。
          </p>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-2">
          <UBadge color="error" variant="subtle" size="sm">與活潑金屬形成 H⁻</UBadge>
          <h3 class="font-bold text-sm text-slate-900 dark:text-stone-100">氫負離子（Hydride, H⁻）</h3>
          <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">
            遇到低游離能的鹼金屬或鹼土金屬時，氫反而像鹵素一樣搶走電子形成固態金屬氫化物（如 NaH、CaH₂），證明它本質上更接近非金屬！
          </p>
        </div>
      </div>
    </div>

    <!-- Tab 2: Group 16 Oxygen Group -->
    <div v-else-if="activeTab === 'group16'" class="space-y-4">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div class="lg:col-span-5 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-300 text-center mb-2">
            同素異形體（Allotropes）：O₂ vs. O₃ 與皇冠狀 S₈ 環
          </div>
          <svg viewBox="0 0 340 140" class="w-full h-auto max-w-full select-none">
            <!-- O2 -->
            <line x1="36" y1="54" x2="72" y2="54" stroke="#e11d48" stroke-width="3" />
            <line x1="36" y1="62" x2="72" y2="62" stroke="#e11d48" stroke-width="3" />
            <circle cx="36" cy="58" r="14" fill="#f43f5e" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
            <circle cx="72" cy="58" r="14" fill="#f43f5e" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
            <text x="54" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-text)">O₂（氧氣）</text>

            <!-- O3 -->
            <line x1="130" y1="66" x2="156" y2="44" stroke="#0284c7" stroke-width="3" />
            <line x1="156" y1="44" x2="182" y2="66" stroke="#0284c7" stroke-width="3" />
            <circle cx="130" cy="66" r="13" fill="#0ea5e9" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
            <circle cx="156" cy="44" r="13" fill="#0ea5e9" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
            <circle cx="182" cy="66" r="13" fill="#0ea5e9" stroke="var(--chem-svg-point-stroke)" stroke-width="1.5" />
            <text x="156" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-sky-text)">O₃（臭氧·吸 UV）</text>

            <!-- S8 crown ring -->
            <polygon
              points="250,42 272,30 294,42 304,64 294,84 272,92 250,84 240,64"
              fill="none"
              stroke="#ca8a04"
              stroke-width="2.5"
            />
            <circle
              v-for="(pt, idx) in [[250,42],[272,30],[294,42],[304,64],[294,84],[272,92],[250,84],[240,64]]"
              :key="`s8-${idx}`"
              :cx="pt[0]"
              :cy="pt[1]"
              r="7.5"
              fill="#eab308"
              stroke="var(--chem-svg-point-stroke)"
              stroke-width="1.2"
            />
            <text x="272" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">S₈（八員環黃硫）</text>
          </svg>
        </div>

        <div class="lg:col-span-7 min-w-0 w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
          <table class="w-full text-left text-xs border-collapse">
            <thead class="bg-stone-100/80 dark:bg-stone-800/80">
              <tr>
                <th class="px-2.5 py-2">元素</th>
                <th class="px-2.5 py-2">狀態</th>
                <th class="px-2.5 py-2">半徑 (pm)</th>
                <th class="px-2.5 py-2">I₁ (kJ/mol)</th>
                <th class="px-2.5 py-2">特色</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-200 dark:divide-stone-800">
              <tr v-for="row in GROUP16_DATA" :key="row.symbol">
                <td class="px-2.5 py-2 font-bold">{{ row.symbol }}（{{ row.nameZh }}）</td>
                <td class="px-2.5 py-2">{{ row.stateAtRT }}</td>
                <td class="px-2.5 py-2">{{ row.radiusPm }}</td>
                <td class="px-2.5 py-2">{{ row.i1KjMol }}</td>
                <td class="px-2.5 py-2 text-slate-600 dark:text-stone-400">{{ row.highlightZh }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <p class="text-xs text-slate-600 dark:text-stone-400">
        <strong>氫化物熱穩定度遞減：</strong>H₂O &gt; H₂S &gt; H₂Se &gt; H₂Te；且 3 O₂(g) → 2 O₃(g) 為強吸熱（ΔH° = +284.6 kJ），代表臭氧比氧氣更不穩定且具強氧化力。
      </p>
    </div>

    <!-- Tab 3: Group 17 Halogens -->
    <div v-else-if="activeTab === 'halogens'" class="space-y-4">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div
          v-for="h in HALOGENS_DATA"
          :key="h.symbol"
          class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-800/40 p-3.5 space-y-2"
        >
          <div class="flex items-center justify-between">
            <span class="text-base font-bold text-slate-900 dark:text-stone-100">{{ h.symbol }}（{{ h.nameZh }}）</span>
            <UBadge color="primary" variant="subtle" size="sm">{{ h.stateAtRT }}</UBadge>
          </div>
          <div class="text-xs text-slate-600 dark:text-stone-400 space-y-0.5">
            <div>{{ h.meltingOrBoilingLabel }} · 密度 {{ h.densityLabel }}</div>
            <div>半徑 {{ h.radiusPm }} pm · I₁ = {{ h.i1KjMol }} kJ/mol</div>
          </div>
          <p class="text-xs text-slate-700 dark:text-stone-300 leading-relaxed">{{ h.highlightZh }}</p>
        </div>
      </div>
      <UAlert
        color="secondary"
        variant="soft"
        icon="i-lucide-droplets"
        title="為什麼 Br₂ 密度是 Cl₂ 的 1000 倍？"
        description="最主要的原因不是單顆溴原子變重，而是相態的劇變：室溫下 Cl₂ 是分子間距極大的氣體（3.12 g/L），而 Br₂ 是分子緊密堆積的液體（3.12 g/cm³ = 3120 g/L）！此外，鹵化氫溶於水中 HCl、HBr、HI 皆為強酸，唯獨 HF 是弱酸。"
      />
    </div>

    <!-- Tab 4: Group 18 Noble Gases -->
    <div v-else class="space-y-4">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div class="lg:col-span-6 min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4">
          <div class="text-xs font-semibold text-slate-700 dark:text-stone-300 mb-2">
            鈍氣第一游離能階梯（kJ/mol）— 為什麼 Xe 能與 F₂ 反應？
          </div>
          <svg viewBox="0 0 380 185" class="w-full h-auto max-w-full select-none">
            <line x1="36" x2="364" y1="154" y2="154" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <!-- Reactive threshold line around 1250 kJ/mol -->
            <line x1="36" x2="364" y1="84" y2="84" stroke="#e11d48" stroke-dasharray="4 3" stroke-width="1.4" />
            <text x="362" y="79" text-anchor="end" font-size="10" font-weight="700" fill="var(--chem-svg-rose-text)">
              Xe 的 I₁ (1170) 已低到足以被強氧化劑奪走電子
            </text>

            <g v-for="(ng, idx) in NOBLE_GASES_DATA" :key="ng.symbol">
              <rect
                :x="48 + idx * 52"
                :y="154 - (ng.i1KjMol / 2500) * 130"
                width="32"
                :height="(ng.i1KjMol / 2500) * 130"
                rx="4"
                :fill="ng.i1KjMol <= 1200 ? '#f59e0b' : '#0d9488'"
              />
              <text
                :x="64 + idx * 52"
                :y="148 - (ng.i1KjMol / 2500) * 130"
                text-anchor="middle"
                font-size="10"
                font-weight="700"
                fill="var(--chem-svg-text)"
              >
                {{ ng.i1KjMol }}
              </text>
              <text
                :x="64 + idx * 52"
                y="172"
                text-anchor="middle"
                font-size="11"
                font-weight="700"
                fill="var(--chem-svg-muted)"
              >
                {{ ng.symbol }}
              </text>
            </g>
          </svg>
        </div>

        <div class="lg:col-span-6 min-w-0 w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
          <table class="w-full text-left text-xs border-collapse">
            <thead class="bg-stone-100/80 dark:bg-stone-800/80">
              <tr>
                <th class="px-2.5 py-2">元素</th>
                <th class="px-2.5 py-2">沸點</th>
                <th class="px-2.5 py-2">I₁ (kJ/mol)</th>
                <th class="px-2.5 py-2">化學反應紀錄</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-200 dark:divide-stone-800">
              <tr v-for="ng in NOBLE_GASES_DATA" :key="ng.symbol">
                <td class="px-2.5 py-2 font-bold">{{ ng.symbol }}（{{ ng.nameZh }}）</td>
                <td class="px-2.5 py-2">{{ ng.meltingOrBoilingLabel }}</td>
                <td class="px-2.5 py-2 font-semibold">{{ ng.i1KjMol }}</td>
                <td class="px-2.5 py-2 text-slate-600 dark:text-stone-400">{{ ng.highlightZh }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
</template>
