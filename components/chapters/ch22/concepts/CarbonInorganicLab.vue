<script setup lang="ts">
const emit = defineEmits<{
  (e: 'complete'): void
}>()

const allotrope = ref<'graphite' | 'diamond' | 'charcoal'>('graphite')
const carbide = ref<'ionic' | 'interstitial' | 'covalent'>('ionic')

const allotropes = {
  graphite: {
    title: '石墨（Graphite）',
    hybrid: 'sp² 混成',
    density: '2.25 g/cm³',
    conduct: '可沿平面導電',
    desc: '層內由強共價六角網構成（抗張極強），層間僅靠弱色散力相吸，因此滑膩易剝離，展現鮮明的「各向異性」。'
  },
  diamond: {
    title: '鑽石（Diamond）',
    hybrid: 'sp³ 混成',
    density: '3.51 g/cm³',
    conduct: '絕緣體',
    desc: '全立體共價網狀結構，硬度與密度皆高；約 10 GPa 與 3000 °C 下可由石墨轉化製得工業級人造鑽石。'
  },
  charcoal: {
    title: '活性碳（Activated Charcoal）',
    hybrid: '無定形多孔石墨',
    density: '低（極大表面積）',
    conduct: '微弱',
    desc: '經水蒸氣清理孔隙表面，能強力吸附空氣異味分子與水中雜質，廣泛用於濾水器與防毒面具。'
  }
}

const carbides = {
  ionic: {
    title: '離子型碳化物 · CaC₂（電石）',
    anion: '[:C≡C:]²⁻（與 N₂ 等電子）',
    eq: 'CaC₂(s) + 2 H₂O(l) → Ca(OH)₂(aq) + C₂H₂(g)',
    desc: '乙炔根是極強鹼，遇水釋出乙炔氣體（氧乙炔焊槍燃料，焰溫 > 3000 °C）。'
  },
  interstitial: {
    title: '間隙型碳化物 · WC（碳化鎢）',
    anion: '碳原子填入金屬晶格空隙',
    eq: '極高熔點與硬度，不與水反應',
    desc: '保留金屬導熱特性並大幅提升硬度，常用於製造精密切削刀具與鑽頭。'
  },
  covalent: {
    title: '共價型碳化物 · SiC（金剛砂）',
    anion: 'Si 與 C 交替的三維共價網',
    eq: '類鑽石結構，化學惰性極高',
    desc: '硬度僅次於鑽石，用於高級研磨材料、煞車碟盤與高溫半導體基材。'
  }
}

const activeAllotrope = computed(() => allotropes[allotrope.value])
const activeCarbide = computed(() => carbides[carbide.value])

function pickAllotrope(a: 'graphite' | 'diamond' | 'charcoal') {
  allotrope.value = a
  emit('complete')
}

function pickCarbide(c: 'ionic' | 'interstitial' | 'covalent') {
  carbide.value = c
  emit('complete')
}

function resetLab() {
  allotrope.value = 'graphite'
  carbide.value = 'ionic'
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 sm:p-6 shadow-sm space-y-5 dark:border-stone-800 dark:bg-stone-900">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="success" variant="subtle" size="xs">22-9 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">Carbon, Carbonates &amp; Carbides</span>
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          石墨 vs 鑽石、CO 毒性與三大碳化物
        </h2>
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

    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 dark:bg-emerald-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
        背景故事 · 鉛筆芯與鑽戒竟然是同一種元素！
      </div>
      軟黑會導電的鉛筆芯（石墨），與硬透不導電的鑽戒（鑽石），裡面竟然都是 100% 純碳原子！只因為碳原子排列與混成軌域從 <strong>sp² 平面層</strong>變成 <strong>sp³ 立體網</strong>，物理性質便天差地別。本單元帶你同時探索碳氧化物、石灰岩硬水循環與三大碳化物。
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <!-- Allotropes -->
      <div class="lg:col-span-6 rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-3 min-w-0">
        <div class="flex flex-wrap gap-2">
          <UButton size="xs" :color="allotrope === 'graphite' ? 'success' : 'neutral'" :variant="allotrope === 'graphite' ? 'solid' : 'soft'" @click="pickAllotrope('graphite')">石墨</UButton>
          <UButton size="xs" :color="allotrope === 'diamond' ? 'success' : 'neutral'" :variant="allotrope === 'diamond' ? 'solid' : 'soft'" @click="pickAllotrope('diamond')">鑽石</UButton>
          <UButton size="xs" :color="allotrope === 'charcoal' ? 'success' : 'neutral'" :variant="allotrope === 'charcoal' ? 'solid' : 'soft'" @click="pickAllotrope('charcoal')">活性碳</UButton>
        </div>

        <div class="rounded-xl bg-stone-50/60 dark:bg-stone-800/40 border border-stone-200 dark:border-stone-700 p-3.5 space-y-2.5">
          <div class="font-bold text-sm text-slate-900 dark:text-stone-100">{{ activeAllotrope.title }}</div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
            <div class="rounded bg-white dark:bg-stone-900 p-2 border border-stone-200 dark:border-stone-700">
              <div class="text-slate-500 dark:text-stone-400">鍵結混成</div>
              <div class="font-bold text-emerald-700 dark:text-emerald-300">{{ activeAllotrope.hybrid }}</div>
            </div>
            <div class="rounded bg-white dark:bg-stone-900 p-2 border border-stone-200 dark:border-stone-700">
              <div class="text-slate-500 dark:text-stone-400">密度</div>
              <div class="font-bold text-slate-900 dark:text-stone-100">{{ activeAllotrope.density }}</div>
            </div>
            <div class="rounded bg-white dark:bg-stone-900 p-2 border border-stone-200 dark:border-stone-700">
              <div class="text-slate-500 dark:text-stone-400">導電性</div>
              <div class="font-bold text-teal-700 dark:text-teal-300">{{ activeAllotrope.conduct }}</div>
            </div>
          </div>
          <p class="text-xs text-slate-700 dark:text-stone-300 leading-relaxed">{{ activeAllotrope.desc }}</p>
        </div>

        <div class="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/40 dark:bg-amber-950/30 p-3.5 text-xs text-slate-700 dark:text-stone-300 space-y-1">
          <div class="font-bold text-amber-900 dark:text-amber-200">為何 CO 有劇毒，等電子的 N₂ 卻無毒？</div>
          <p>CO（鍵能 1072 kJ/mol）與 N₂（941 kJ/mol）雖同為 14 電子，但碳核電荷較低，碳端孤對電子更易給出作為<strong>路易斯鹼</strong>，強行配位到血紅素的 Fe²⁺ 上霸佔氧氣位置。</p>
        </div>
      </div>

      <!-- Carbides & Carbonates -->
      <div class="lg:col-span-6 space-y-3 min-w-0">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4 space-y-3">
          <div class="text-sm font-bold text-slate-900 dark:text-stone-100">三大類碳化物比較</div>
          <div class="flex flex-wrap gap-2">
            <UButton size="xs" :color="carbide === 'ionic' ? 'primary' : 'neutral'" :variant="carbide === 'ionic' ? 'solid' : 'soft'" @click="pickCarbide('ionic')">離子型 CaC₂</UButton>
            <UButton size="xs" :color="carbide === 'interstitial' ? 'primary' : 'neutral'" :variant="carbide === 'interstitial' ? 'solid' : 'soft'" @click="pickCarbide('interstitial')">間隙型 WC</UButton>
            <UButton size="xs" :color="carbide === 'covalent' ? 'primary' : 'neutral'" :variant="carbide === 'covalent' ? 'solid' : 'soft'" @click="pickCarbide('covalent')">共價型 SiC</UButton>
          </div>
          <div class="rounded-lg bg-stone-50/60 dark:bg-stone-800/40 border border-stone-200 dark:border-stone-700 p-3.5 space-y-2">
            <div class="font-bold text-sm text-slate-900 dark:text-stone-100">{{ activeCarbide.title }}</div>
            <div class="text-xs text-teal-700 dark:text-teal-300 font-semibold">結構特徵：{{ activeCarbide.anion }}</div>
            <div class="font-mono text-xs bg-white dark:bg-stone-900 p-2 rounded border border-stone-200 dark:border-stone-700 text-slate-800 dark:text-stone-200">
              {{ activeCarbide.eq }}
            </div>
            <p class="text-xs text-slate-600 dark:text-stone-400 leading-relaxed">{{ activeCarbide.desc }}</p>
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-3.5 space-y-1.5 text-xs text-slate-700 dark:text-stone-300">
          <div class="font-bold text-slate-900 dark:text-stone-100">碳酸鹽、硬水與小蘇打</div>
          <div>• <span class="font-mono">CaCO₃(s) + H₂O(l) + CO₂(g) → Ca²⁺ + 2 HCO₃⁻</span>（溶蝕石灰岩成鐘乳洞與硬水）</div>
          <div>• <span class="font-mono">NaHCO₃(s) + H⁺(aq) → Na⁺ + CO₂(g) + H₂O(l)</span>（烘焙發泡原理；水溶液因 Kb &gt; Ka 呈弱鹼性）</div>
        </div>
      </div>
    </div>
  </section>
</template>
