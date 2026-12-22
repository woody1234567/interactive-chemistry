<script setup lang="ts">
const emit = defineEmits<{ (e: 'complete'): void }>()

const atomMode = ref<'hydrogen' | 'many-electron'>('many-electron')
const e1Spin = ref<'+1/2' | '-1/2'>('+1/2')
const e2Spin = ref<'+1/2' | '-1/2'>('-1/2')
const mriFieldOn = ref<boolean>(true)

const pauliViolated = computed(() => e1Spin.value === e2Spin.value)

function setAtomMode(mode: 'hydrogen' | 'many-electron') {
  atomMode.value = mode
  emit('complete')
}

function toggleSpin(which: 1 | 2) {
  if (which === 1) {
    e1Spin.value = e1Spin.value === '+1/2' ? '-1/2' : '+1/2'
  } else {
    e2Spin.value = e2Spin.value === '+1/2' ? '-1/2' : '+1/2'
  }
  emit('complete')
}

function toggleMriField(on: boolean) {
  mriFieldOn.value = on
  emit('complete')
}

function resetDefaults() {
  atomMode.value = 'many-electron'
  e1Spin.value = '+1/2'
  e2Spin.value = '-1/2'
  mriFieldOn.value = true
}
</script>

<template>
  <section
    id="sec-many-electron"
    class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-6 shadow-sm"
  >
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          互動實驗 · 多電子原子與電子自旋
        </div>
        <h2 class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100">
          能階分裂、電子自旋、包立不相容原理與 MRI（Many-Electron Atoms）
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

    <div class="mt-3 rounded-xl border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
      <div class="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
        背景故事 · 當原子不只一顆電子，加上醫院 MRI 的自旋奧秘
      </div>
      只有一顆電子的氫原子中，同一殼層的所有副殼層（例如 <span class="font-mono">3s, 3p, 3d</span>）能量完全相同；但只要原子有兩顆以上電子，電子之間的靜電斥力就會打破平衡，讓同一殼層的能量依 <span class="font-mono font-semibold">ns &lt; np &lt; nd &lt; nf</span> 分裂（但同副殼層內如三個 <span class="font-mono">2p</span> 仍維持<strong>簡併 / Degenerate</strong>）。此外，電子具有內稟的<strong>電子自旋（Electron Spin）</strong>，對應第四個量子數 <span class="font-mono">mₛ = +½</span> 或 <span class="font-mono">−½</span>。根據<strong>包立不相容原理（Pauli Exclusion Principle）</strong>，同一個原子中不能有兩顆電子擁有完全相同的四個量子數，因此每個軌域最多只能容納兩顆「自旋相反」的電子。
    </div>

    <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
      <!-- Left: Hydrogen vs Many-Electron Energy Level Diagram -->
      <div class="lg:col-span-6 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3 min-w-0">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
            1. 氫原子 vs. 多電子原子能階對比
          </h3>
          <div class="flex flex-wrap gap-1.5">
            <UButton
              size="xs"
              :color="atomMode === 'hydrogen' ? 'primary' : 'neutral'"
              :variant="atomMode === 'hydrogen' ? 'solid' : 'outline'"
              @click="setAtomMode('hydrogen')"
            >
              氫原子（單電子）
            </UButton>
            <UButton
              size="xs"
              :color="atomMode === 'many-electron' ? 'primary' : 'neutral'"
              :variant="atomMode === 'many-electron' ? 'solid' : 'outline'"
              @click="setAtomMode('many-electron')"
            >
              多電子原子
            </UButton>
          </div>
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-3">
          <svg viewBox="0 0 380 230" class="w-full h-auto max-w-full select-none" role="img" aria-label="氫原子與多電子原子能階比較圖">
            <!-- Energy axis -->
            <line x1="34" y1="208" x2="34" y2="20" stroke="var(--chem-svg-axis)" stroke-width="1.5" />
            <polygon points="34,14 29,24 39,24" fill="var(--chem-svg-axis)" />
            <text x="16" y="114" text-anchor="middle" font-size="11" fill="var(--chem-svg-text)" transform="rotate(-90 16 114)">
              能量 Energy
            </text>

            <!-- 1s -->
            <g>
              <rect x="64" y="192" width="24" height="16" rx="2" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="1.5" />
              <text x="56" y="204" text-anchor="end" font-size="11" font-weight="700" fill="var(--chem-svg-text)">1s</text>
            </g>

            <!-- 2s & 2p -->
            <g>
              <rect x="64" :y="atomMode === 'hydrogen' ? 136 : 152" width="24" height="16" rx="2" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="1.5" />
              <text x="56" :y="atomMode === 'hydrogen' ? 148 : 164" text-anchor="end" font-size="11" font-weight="700" fill="var(--chem-svg-text)">2s</text>

              <g :transform="`translate(0, ${atomMode === 'hydrogen' ? 136 : 130})`">
                <rect x="116" y="0" width="22" height="16" rx="2" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="1.5" />
                <rect x="140" y="0" width="22" height="16" rx="2" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="1.5" />
                <rect x="164" y="0" width="22" height="16" rx="2" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="1.5" />
                <text x="110" y="12" text-anchor="end" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">2p</text>
              </g>
            </g>

            <!-- 3s, 3p, 3d, and 4s -->
            <g>
              <!-- 3s -->
              <rect x="64" :y="atomMode === 'hydrogen' ? 76 : 102" width="24" height="16" rx="2" fill="var(--chem-svg-area-teal)" stroke="#0d9488" stroke-width="1.5" />
              <text x="56" :y="atomMode === 'hydrogen' ? 88 : 114" text-anchor="end" font-size="11" font-weight="700" fill="var(--chem-svg-text)">3s</text>

              <!-- 3p -->
              <g :transform="`translate(0, ${atomMode === 'hydrogen' ? 76 : 82})`">
                <rect x="116" y="0" width="22" height="16" rx="2" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="1.5" />
                <rect x="140" y="0" width="22" height="16" rx="2" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="1.5" />
                <rect x="164" y="0" width="22" height="16" rx="2" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="1.5" />
                <text x="110" y="12" text-anchor="end" font-size="11" font-weight="700" fill="var(--chem-svg-amber-text)">3p</text>
              </g>

              <!-- 4s (lower than 3d in many-electron!) -->
              <g :transform="`translate(0, ${atomMode === 'hydrogen' ? 28 : 56})`">
                <rect x="64" y="0" width="24" height="16" rx="2" fill="var(--chem-svg-area-emerald)" stroke="#059669" stroke-width="1.5" />
                <text x="56" y="12" text-anchor="end" font-size="11" font-weight="700" fill="var(--chem-svg-emerald-text)">4s</text>
              </g>

              <!-- 3d -->
              <g :transform="`translate(0, ${atomMode === 'hydrogen' ? 76 : 34})`">
                <rect x="218" y="0" width="20" height="16" rx="2" fill="var(--chem-svg-area-rose)" stroke="#e11d48" stroke-width="1.5" />
                <rect x="240" y="0" width="20" height="16" rx="2" fill="var(--chem-svg-area-rose)" stroke="#e11d48" stroke-width="1.5" />
                <rect x="262" y="0" width="20" height="16" rx="2" fill="var(--chem-svg-area-rose)" stroke="#e11d48" stroke-width="1.5" />
                <rect x="284" y="0" width="20" height="16" rx="2" fill="var(--chem-svg-area-rose)" stroke="#e11d48" stroke-width="1.5" />
                <rect x="306" y="0" width="20" height="16" rx="2" fill="var(--chem-svg-area-rose)" stroke="#e11d48" stroke-width="1.5" />
                <text x="212" y="12" text-anchor="end" font-size="11" font-weight="700" fill="var(--chem-svg-rose-text)">3d</text>
              </g>
            </g>
          </svg>
        </div>

        <p class="text-xs text-slate-600 dark:text-stone-300 leading-relaxed">
          <template v-if="atomMode === 'hydrogen'">
            <strong>氫原子（單電子系統）：</strong>沒有電子間斥力，因此能量只取決於 <span class="font-mono">n</span>——<span class="font-mono">3s = 3p = 3d</span> 完全等能量，且 <span class="font-mono">3d &lt; 4s</span>。
          </template>
          <template v-else>
            <strong>多電子原子：</strong>因電子間斥力與遮蔽效應，同殼層能量分裂為 <span class="font-mono font-semibold">3s &lt; 3p &lt; 3d</span>，甚至出現 <strong><span class="font-mono">4s</span> 能量低於 <span class="font-mono">3d</span></strong> 的交錯現象！
          </template>
        </p>
      </div>

      <!-- Right: Pauli Exclusion Tester + MRI Nuclear Spin Connection -->
      <div class="lg:col-span-6 space-y-4 min-w-0">
        <!-- Pauli Tester -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
          <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
            2. 包立不相容原理互動檢測（以 1s 軌域為例）
          </h3>
          <p class="text-xs text-slate-600 dark:text-stone-400">
            兩顆電子同在 <span class="font-mono">1s</span> 軌域（<span class="font-mono">n=1, l=0, mₗ=0</span> 皆相同）。點擊下方按鈕翻轉它們的自旋 <span class="font-mono">mₛ</span>：
          </p>

          <div class="flex flex-wrap items-center gap-3">
            <div class="flex items-center gap-2 rounded-xl border-2 px-4 py-2.5 bg-white dark:bg-stone-900" :class="pauliViolated ? 'border-rose-400' : 'border-emerald-400'">
              <span class="text-xs font-mono font-bold text-slate-500 dark:text-stone-400 mr-1">1s</span>
              <span class="text-xl font-bold" :class="e1Spin === '+1/2' ? 'text-teal-600 dark:text-teal-300' : 'text-amber-600 dark:text-amber-300'">
                {{ e1Spin === '+1/2' ? '↑' : '↓' }}
              </span>
              <span class="text-xl font-bold" :class="e2Spin === '+1/2' ? 'text-teal-600 dark:text-teal-300' : 'text-amber-600 dark:text-amber-300'">
                {{ e2Spin === '+1/2' ? '↑' : '↓' }}
              </span>
            </div>

            <div class="flex flex-wrap gap-2">
              <UButton size="xs" variant="soft" color="primary" @click="toggleSpin(1)">
                翻轉電子 1（mₛ = {{ e1Spin }}）
              </UButton>
              <UButton size="xs" variant="soft" color="secondary" @click="toggleSpin(2)">
                翻轉電子 2（mₛ = {{ e2Spin }}）
              </UButton>
            </div>
          </div>

          <UAlert
            :color="pauliViolated ? 'error' : 'success'"
            variant="subtle"
            :icon="pauliViolated ? 'i-lucide-ban' : 'i-lucide-check-circle-2'"
            :title="pauliViolated ? '違反包立不相容原理！' : '合法的成對電子（Paired Electrons）'"
            :description="
              pauliViolated
                ? `兩顆電子擁有完全相同的四個量子數 (1, 0, 0, ${e1Spin})，這在量子力學中被嚴格禁止。`
                : `兩顆電子雖共用 (1, 0, 0) 軌域，但自旋相反 (${e1Spin} 與 ${e2Spin})，四組量子數彼此不同！`
            "
          />
        </div>

        <!-- Chemistry & Life: MRI Nuclear Spin -->
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/40 p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">
              3. 生活與醫學：核自旋與核磁共振造影（MRI）
            </h3>
            <div class="flex gap-1.5">
              <UButton
                size="xs"
                :color="!mriFieldOn ? 'primary' : 'neutral'"
                :variant="!mriFieldOn ? 'solid' : 'outline'"
                @click="toggleMriField(false)"
              >
                無外加磁場
              </UButton>
              <UButton
                size="xs"
                :color="mriFieldOn ? 'primary' : 'neutral'"
                :variant="mriFieldOn ? 'solid' : 'outline'"
                @click="toggleMriField(true)"
              >
                開啟強磁場 (MRI)
              </UButton>
            </div>
          </div>

          <p class="text-xs text-slate-600 dark:text-stone-300 leading-relaxed">
            不只電子有自旋，人體水分與脂肪中大量的氫原子核（¹H）也有兩種量子化自旋態（+½ 與 −½）。
            <template v-if="!mriFieldOn">
              <strong>無外加磁場時：</strong>兩種自旋方向能量完全相同（簡併），無法產生共振吸收訊號。
            </template>
            <template v-else>
              <strong>開啟 MRI 強磁場後：</strong>平行磁場的自旋態能量較低、反平行較高，兩者能階差 ΔE 落在安全無游離傷害的<strong>無線電波段（100–900 MHz）</strong>！照射對應頻率無線電波使核自旋「翻轉」，即可重建精細的人體 3D 軟組織影像。
            </template>
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
