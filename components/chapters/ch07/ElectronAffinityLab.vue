<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  ELECTRON_AFFINITY_DATA,
  classifyElectronAffinity
} from '~/utils/ch07Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedSymbol = ref('Cl')

const selectedEntry = computed(() =>
  ELECTRON_AFFINITY_DATA.find((e) => e.symbol === selectedSymbol.value) ?? ELECTRON_AFFINITY_DATA[16]!
)

const eaStatus = computed(() => classifyElectronAffinity(selectedEntry.value.eaKjMol))

const period2and3 = computed(() =>
  ELECTRON_AFFINITY_DATA.filter((e) => e.period === 2 || e.period === 3)
)

const groupNumbers = [1, 2, 13, 14, 15, 16, 17, 18]

function findCell(period: number, group: number) {
  return ELECTRON_AFFINITY_DATA.find((e) => e.period === period && e.group === group)
}

function tileColor(ea: number | null): string {
  if (ea === null || ea > 0) {
    return 'bg-rose-100 text-rose-900 border-rose-300 dark:bg-rose-950/60 dark:text-rose-200 dark:border-rose-800'
  }
  if (ea <= -280) {
    return 'bg-emerald-200/90 text-emerald-950 border-emerald-400 dark:bg-emerald-900/70 dark:text-emerald-100 dark:border-emerald-700'
  }
  if (ea <= -100) {
    return 'bg-teal-100 text-teal-900 border-teal-300 dark:bg-teal-950/60 dark:text-teal-200 dark:border-teal-800'
  }
  return 'bg-stone-100 text-slate-800 border-stone-300 dark:bg-stone-800/70 dark:text-stone-200 dark:border-stone-700'
}

// Energy bar height for selected element in SVG
const barValue = computed(() => {
  if (selectedEntry.value.eaKjMol === null) return 60 // represent > 0 endothermic
  return selectedEntry.value.eaKjMol
})

function selectElement(sym: string) {
  selectedSymbol.value = sym
  emit('complete')
}

function resetDefaults() {
  selectedSymbol.value = 'Cl'
}
</script>

<template>
  <section
    id="sec-electron-affinity"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm space-y-5"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div class="space-y-1">
        <div class="flex flex-wrap items-center gap-2">
          <UBadge color="primary" variant="subtle" size="sm">電子接收能量</UBadge>
          <UBadge color="success" variant="soft" size="sm">越負越放熱越穩定</UBadge>
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          6. 電子親和力（Electron Affinity）與正負符號解密
        </h2>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
        背景故事 · 廚房保鮮膜的靜電秘密
      </div>
      把塑膠保鮮膜從捲筒拉開時，電子會從一個表面轉移到另一個表面，產生微弱靜電讓它緊緊吸附在碗盤上。游離能衡量的是原子「失去」電子有多困難，而<strong>電子親和力（Electron Affinity, EA）</strong>衡量的則是氣態原子「獲得」一顆電子形成陰離子時的能量變化：<strong>負值代表放熱（陰離子穩定）</strong>，<strong>正值代表吸熱（陰離子不穩定，電子不願附著）</strong>。
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <!-- Interactive Heatmap Table -->
      <div class="lg:col-span-7 min-w-0 space-y-2">
        <div class="text-xs font-semibold text-slate-700 dark:text-stone-300">
          點選任意元素檢視其電子親和力（kJ/mol）與軌域原因：
        </div>
        <div class="w-full overflow-x-auto">
          <table class="w-full min-w-[480px] border-separate border-spacing-1 text-center text-xs">
            <thead>
              <tr class="text-slate-500 dark:text-stone-400">
                <th class="p-1 font-semibold">族</th>
                <th v-for="g in groupNumbers" :key="`eag-${g}`" class="p-1 font-semibold">{{ g }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="p in [1, 2, 3, 4, 5]" :key="`eap-${p}`">
                <td class="p-1 font-semibold text-slate-500 dark:text-stone-400">n={{ p }}</td>
                <td v-for="g in groupNumbers" :key="`eac-${p}-${g}`" class="p-0.5">
                  <button
                    v-if="findCell(p, g)"
                    type="button"
                    class="w-full rounded-lg border px-1 py-1.5 transition hover:scale-[1.03] cursor-pointer"
                    :class="[
                      tileColor(findCell(p, g)!.eaKjMol),
                      selectedSymbol === findCell(p, g)!.symbol ? 'ring-2 ring-teal-600 dark:ring-teal-400' : ''
                    ]"
                    @click="selectElement(findCell(p, g)!.symbol)"
                  >
                    <div class="font-bold">{{ findCell(p, g)!.symbol }}</div>
                    <div class="text-[11px]">{{ findCell(p, g)!.displayValue }}</div>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="flex flex-wrap gap-2 text-[11px] text-slate-600 dark:text-stone-400 pt-1">
          <span class="inline-flex items-center gap-1"><span class="w-3 h-3 rounded bg-emerald-200 border border-emerald-400 inline-block" />強烈放熱（鹵素）</span>
          <span class="inline-flex items-center gap-1"><span class="w-3 h-3 rounded bg-teal-100 border border-teal-300 inline-block" />中度放熱（第 14、16 族）</span>
          <span class="inline-flex items-center gap-1"><span class="w-3 h-3 rounded bg-rose-100 border border-rose-300 inline-block" />EA &gt; 0（陰離子不穩定）</span>
        </div>
      </div>

      <!-- Selected Detail + Energy Diagram SVG -->
      <div class="lg:col-span-5 min-w-0 space-y-3">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 p-4 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="text-base font-bold text-slate-900 dark:text-stone-100">
              {{ selectedEntry.symbol }}（{{ selectedEntry.nameZh }}）
            </div>
            <UBadge :color="eaStatus === 'exothermic-stable' ? 'success' : 'error'" variant="subtle">
              {{ eaStatus === 'exothermic-stable' ? '放熱 · 陰離子穩定' : '吸熱 · 陰離子不穩定' }}
            </UBadge>
          </div>
          <div class="font-mono text-xs sm:text-sm text-slate-800 dark:text-stone-200 bg-white dark:bg-stone-900 rounded-lg px-3 py-2 border border-stone-200 dark:border-stone-700">
            {{ selectedEntry.symbol }}(g) + e⁻ → {{ selectedEntry.symbol }}⁻(g) &nbsp;|&nbsp; EA = <strong>{{ selectedEntry.displayValue }} kJ/mol</strong>
          </div>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-stone-400 leading-relaxed">
            {{ selectedEntry.reasonZh }}
          </p>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3">
          <svg viewBox="0 0 320 155" class="w-full h-auto max-w-full select-none">
            <!-- Zero energy baseline -->
            <line x1="24" x2="296" y1="60" y2="60" stroke="var(--chem-svg-axis)" stroke-dasharray="4 3" stroke-width="1.5" />
            <text x="294" y="54" text-anchor="end" font-size="10" fill="var(--chem-svg-muted)">0 kJ/mol（分離態原子 + e⁻）</text>

            <!-- Energy arrow & bar -->
            <rect
              v-if="barValue < 0"
              x="125"
              y="60"
              width="70"
              :height="Math.min(78, Math.abs(barValue) * 0.22)"
              rx="4"
              fill="#10b981"
              fill-opacity="0.75"
            />
            <rect
              v-else
              x="125"
              y="22"
              width="70"
              height="38"
              rx="4"
              fill="#f43f5e"
              fill-opacity="0.75"
            />
            <text
              x="160"
              :y="barValue < 0 ? 60 + Math.min(78, Math.abs(barValue) * 0.22) + 15 : 16"
              text-anchor="middle"
              font-size="11"
              font-weight="700"
              :fill="barValue < 0 ? 'var(--chem-svg-emerald-text)' : 'var(--chem-svg-rose-text)'"
            >
              {{ selectedEntry.symbol }}⁻(g)：{{ selectedEntry.displayValue }} kJ/mol
            </text>
          </svg>
        </div>

        <div class="flex flex-wrap gap-1.5">
          <UButton size="xs" variant="soft" color="neutral" @click="selectElement('C')">第 14 族 C (−122)</UButton>
          <UButton size="xs" variant="soft" color="error" @click="selectElement('N')">第 15 族 N (&gt; 0)</UButton>
          <UButton size="xs" variant="soft" color="success" @click="selectElement('F')">F (−328)</UButton>
          <UButton size="xs" variant="soft" color="success" @click="selectElement('Cl')">Cl (−349 冠軍)</UButton>
          <UButton size="xs" variant="soft" color="error" @click="selectElement('Ar')">鈍氣 Ar (&gt; 0)</UButton>
        </div>
      </div>
    </div>

    <UAlert
      color="primary"
      variant="soft"
      icon="i-lucide-arrow-left-right"
      title="游離能 vs. 電子親和力的鏡像關係"
      description="對氯原子而言，Cl(g) → Cl⁺(g) + e⁻ 的第一游離能是 +1251 kJ/mol（吸熱失電子），而 Cl(g) + e⁻ → Cl⁻(g) 的電子親和力是 −349 kJ/mol（放熱得電子）。反過來，若從 Cl⁻(g) 拔走電子變回 Cl(g)，其第一游離能正好與 Cl(g) 的電子親和力大小相等、符號相反（+349 kJ/mol）！"
    />
  </section>
</template>
