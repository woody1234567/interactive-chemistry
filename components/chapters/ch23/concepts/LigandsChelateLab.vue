<script setup lang="ts">
import {
  CHELATE_PRESETS,
  COMMON_LIGANDS,
  computeCOHbFraction,
  computeChelateThermo
} from '~/utils/ch23Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref<'ligands' | 'chelate' | 'bio'>('chelate')
const denticityFilter = ref<'all' | 'mono' | 'bi' | 'poly'>('all')
const presetId = ref(CHELATE_PRESETS[0]!.id)
const tempC = ref(27)
const coPpm = ref(400)

const filteredLigands = computed(() => {
  if (denticityFilter.value === 'mono') return COMMON_LIGANDS.filter((l) => l.denticity === 1)
  if (denticityFilter.value === 'bi') return COMMON_LIGANDS.filter((l) => l.denticity === 2)
  if (denticityFilter.value === 'poly') return COMMON_LIGANDS.filter((l) => l.denticity >= 3)
  return COMMON_LIGANDS
})

const activePreset = computed(() => CHELATE_PRESETS.find((p) => p.id === presetId.value)!)
const monoThermo = computed(() =>
  computeChelateThermo(activePreset.value.monoDeltaH_kJ, activePreset.value.monoDeltaS_JK, tempC.value + 273.15)
)
const chelateThermo = computed(() =>
  computeChelateThermo(activePreset.value.chelateDeltaH_kJ, activePreset.value.chelateDeltaS_JK, tempC.value + 273.15)
)

const cohbPercent = computed(() => computeCOHbFraction(coPpm.value, 210))

function resetLab() {
  activeTab.value = 'chelate'
  denticityFilter.value = 'all'
  presetId.value = CHELATE_PRESETS[0]!.id
  tempC.value = 27
  coPpm.value = 400
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="secondary" variant="subtle" size="xs">23-4</UBadge>
          <h2 class="text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
            常見配體、螯合效應與生物錯合物
          </h2>
        </div>
        <p class="mt-1 text-xs text-slate-500 sm:text-sm dark:text-stone-400">
          Common Ligands, Chelate Effect &amp; Bioinorganic Complexes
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
        背景故事 · 像蟹爪一樣抓住金屬的分子
      </div>
      硬水裡的鈣、鎂離子會讓肥皂結塊失效；誤食鉛離子的病患則須靠 Na₂Ca(EDTA) 將重金屬打包排出體外；而我們血液裡的血紅素與植物裡的葉綠素，也都靠「多牙大環」牢牢抱住金屬離子。為什麼多牙配體抓得比單牙配體緊上億倍？答案藏在<strong>熵增（ΔS° &gt; 0）</strong>裡！
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton
        size="xs"
        :color="activeTab === 'chelate' ? 'primary' : 'neutral'"
        :variant="activeTab === 'chelate' ? 'solid' : 'outline'"
        @click="activeTab = 'chelate'; emit('complete')"
      >
        螯合效應熱力學比較
      </UButton>
      <UButton
        size="xs"
        :color="activeTab === 'ligands' ? 'primary' : 'neutral'"
        :variant="activeTab === 'ligands' ? 'solid' : 'outline'"
        @click="activeTab = 'ligands'; emit('complete')"
      >
        單牙／雙牙／多牙配體圖鑑
      </UButton>
      <UButton
        size="xs"
        :color="activeTab === 'bio' ? 'primary' : 'neutral'"
        :variant="activeTab === 'bio' ? 'solid' : 'outline'"
        @click="activeTab = 'bio'; emit('complete')"
      >
        生物紫質與 CO 競爭模擬
      </UButton>
    </div>

    <!-- Chelate Thermodynamics Tab -->
    <div v-if="activeTab === 'chelate'" class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="p in CHELATE_PRESETS"
            :key="p.id"
            size="xs"
            :color="presetId === p.id ? 'secondary' : 'neutral'"
            :variant="presetId === p.id ? 'soft' : 'outline'"
            @click="presetId = p.id; emit('complete')"
          >
            {{ p.labelZh }}
          </UButton>
        </div>
        <div class="flex items-center gap-2 text-xs">
          <span class="text-slate-600 dark:text-stone-400">溫度</span>
          <input v-model.number="tempC" type="range" min="0" max="80" step="1" class="chem-slider-amber w-28" @input="emit('complete')">
          <span class="font-mono font-bold text-slate-900 dark:text-stone-100">{{ tempC }} °C</span>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <!-- Monodentate -->
        <div class="rounded-xl border border-stone-200 bg-stone-50/50 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-2">
          <UBadge color="neutral" variant="soft" size="xs">單牙配體置換（NH₃）</UBadge>
          <div class="font-mono text-xs text-slate-800 dark:text-stone-200">{{ activePreset.monoEquation }}</div>
          <div class="text-xs text-slate-600 dark:text-stone-400">
            自由粒子數變化：<strong>{{ activePreset.monoParticlesLeft }} → {{ activePreset.monoParticlesRight }}</strong>（不增加）
          </div>
          <div class="grid grid-cols-2 gap-2 pt-1 text-xs">
            <div class="rounded-lg bg-white p-2 dark:bg-stone-900">
              <div class="text-slate-500 dark:text-stone-400">ΔH° / ΔS°</div>
              <div class="font-bold">{{ monoThermo.deltaH_kJ }} kJ / {{ monoThermo.deltaS_JK }} J·K⁻¹</div>
            </div>
            <div class="rounded-lg bg-white p-2 dark:bg-stone-900">
              <div class="text-slate-500 dark:text-stone-400">ΔG° / 估計 K</div>
              <div class="font-bold">{{ monoThermo.deltaG_kJ }} kJ / {{ monoThermo.kfLabel }}</div>
            </div>
          </div>
        </div>

        <!-- Chelate -->
        <div class="rounded-xl border border-emerald-300 bg-emerald-50/50 p-4 dark:border-emerald-800/60 dark:bg-emerald-950/30 space-y-2">
          <UBadge color="success" variant="soft" size="xs">雙牙螯合置換（en）</UBadge>
          <div class="font-mono text-xs text-emerald-950 dark:text-emerald-100">{{ activePreset.chelateEquation }}</div>
          <div class="text-xs text-emerald-800 dark:text-emerald-300">
            自由粒子數變化：<strong>{{ activePreset.chelateParticlesLeft }} → {{ activePreset.chelateParticlesRight }}</strong>（顯著增加！）
          </div>
          <div class="grid grid-cols-2 gap-2 pt-1 text-xs">
            <div class="rounded-lg bg-white/90 p-2 dark:bg-stone-900/80">
              <div class="text-slate-500 dark:text-stone-400">ΔH° / ΔS°</div>
              <div class="font-bold text-emerald-700 dark:text-emerald-300">{{ chelateThermo.deltaH_kJ }} kJ / +{{ chelateThermo.deltaS_JK }} J·K⁻¹</div>
            </div>
            <div class="rounded-lg bg-white/90 p-2 dark:bg-stone-900/80">
              <div class="text-slate-500 dark:text-stone-400">ΔG° / 估計 K</div>
              <div class="font-bold text-emerald-700 dark:text-emerald-300">{{ chelateThermo.deltaG_kJ }} kJ / {{ chelateThermo.kfLabel }}</div>
            </div>
          </div>
        </div>
      </div>

      <UAlert
        color="success"
        variant="subtle"
        icon="i-lucide-sparkles"
        :description="activePreset.explanationZh"
      />
    </div>

    <!-- Ligand Catalog Tab -->
    <div v-else-if="activeTab === 'ligands'" class="space-y-3">
      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :variant="denticityFilter === 'all' ? 'solid' : 'outline'" color="neutral" @click="denticityFilter = 'all'">全部</UButton>
        <UButton size="xs" :variant="denticityFilter === 'mono' ? 'solid' : 'outline'" color="neutral" @click="denticityFilter = 'mono'">單牙 (1)</UButton>
        <UButton size="xs" :variant="denticityFilter === 'bi' ? 'solid' : 'outline'" color="secondary" @click="denticityFilter = 'bi'">雙牙 (2)</UButton>
        <UButton size="xs" :variant="denticityFilter === 'poly' ? 'solid' : 'outline'" color="success" @click="denticityFilter = 'poly'">多牙 (3–6)</UButton>
      </div>
      <div class="w-full overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
        <table class="w-full min-w-[540px] border-collapse text-left text-xs">
          <thead class="bg-stone-100 text-slate-700 dark:bg-stone-800 dark:text-stone-300">
            <tr>
              <th class="px-3 py-2.5 font-semibold">化學式</th>
              <th class="px-3 py-2.5 font-semibold">名稱</th>
              <th class="px-3 py-2.5 font-semibold">牙數 / 予體原子</th>
              <th class="px-3 py-2.5 font-semibold">電荷</th>
              <th class="px-3 py-2.5 font-semibold">代表錯合物與應用</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-stone-200 dark:divide-stone-800">
            <tr v-for="l in filteredLigands" :key="l.id" class="bg-white dark:bg-stone-900">
              <td class="px-3 py-2 font-mono font-bold text-teal-700 dark:text-teal-300">{{ l.formula }}</td>
              <td class="px-3 py-2 text-slate-800 dark:text-stone-200">{{ l.nameZh }}<span class="ml-1 text-slate-400">({{ l.nameEn }})</span></td>
              <td class="px-3 py-2">
                <UBadge :color="l.denticity === 1 ? 'neutral' : (l.denticity === 2 ? 'secondary' : 'success')" variant="soft" size="xs">
                  {{ l.typeLabelZh }} · {{ l.donorAtoms }}
                </UBadge>
              </td>
              <td class="px-3 py-2 font-mono">{{ l.charge }}</td>
              <td class="px-3 py-2 text-slate-600 dark:text-stone-400">{{ l.roleExampleZh }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Bioinorganic Tab -->
    <div v-else class="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <div class="rounded-xl border border-stone-200 bg-stone-50/50 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">血紅素：CO 與 O₂ 競爭結合模擬</h3>
          <UBadge :color="cohbPercent >= 30 ? 'error' : (cohbPercent >= 10 ? 'warning' : 'success')" variant="subtle" size="xs">
            平衡 COHb：{{ cohbPercent.toFixed(1) }}%
          </UBadge>
        </div>
        <div class="space-y-1.5 text-xs">
          <div class="flex justify-between">
            <span class="text-slate-600 dark:text-stone-400">空氣中 CO 濃度（1000 ppm = 0.1%）</span>
            <span class="font-mono font-bold">{{ coPpm }} ppm</span>
          </div>
          <input v-model.number="coPpm" type="range" min="0" max="2000" step="20" class="chem-slider-amber" @input="emit('complete')">
        </div>
        <UProgress :model-value="Math.min(100, cohbPercent)" :color="cohbPercent >= 30 ? 'error' : (cohbPercent >= 10 ? 'warning' : 'success')" />
        <p class="text-xs leading-relaxed text-slate-600 dark:text-stone-400">
          CO 與血紅素 Fe²⁺ 的結合常數約為 O₂ 的 <strong>210 倍</strong>。當空氣僅含 0.1%（1000 ppm）CO，長時間呼吸會讓約半數血紅素轉變為 COHb，嚴重喪失攜氧能力！
        </p>
      </div>

      <div class="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-800/60 dark:bg-emerald-950/30 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-stone-300">
        <div class="text-sm font-bold text-emerald-900 dark:text-emerald-200">生命系統中的兩大明星螯合物</div>
        <div>
          • <strong>血紅素（Heme b，Fe²⁺）</strong>：四牙紫質環加上蛋白質氮原子佔據 5 個位置，第 6 位置可逆結合 O₂（鮮紅）或 H₂O（暗紫紅）。
        </div>
        <div>
          • <strong>葉綠素（Chlorophyll a，Mg²⁺）</strong>：共軛雙鍵紫質環強烈吸收 430 nm（藍）與 655 nm（紅）光，反射／穿透綠光驅動光合作用。
        </div>
        <div>
          • <strong>鐵載體與發燒抑菌</strong>：細菌分泌鐵載體（siderophore）搶奪 Fe³⁺，但在 40 °C 以上停止合成——發燒其實是人體剝奪細菌鐵源的防禦機制！
        </div>
      </div>
    </div>
  </section>
</template>
