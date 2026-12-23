<script setup lang="ts">
import { isChiralCenter } from '~/utils/ch24Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const groups = ref<[string, string, string, string]>(['H', 'Br', 'CH₃', 'CH₂CH₂CH₃'])
const racemicMix = ref(false)
const activeDrug = ref<'albuterol' | 'ibuprofen'>('albuterol')
const interacted = ref(false)

const options = ['H', 'Br', 'OH', 'Cl', 'CH₃', 'CH₂CH₃', 'CH₂CH₂CH₃']

const chiral = computed(() => isChiralCenter(groups.value))
const opticalRotation = computed(() => {
  if (!chiral.value) return '0°（非對掌分子不具旋光性）'
  if (racemicMix.value) return '0°（外消旋混合物 50:50 互相抵銷）'
  return '±θ°（單一對映異構物會旋轉偏振光平面）'
})

const presets = [
  { label: '2-溴戊烷（手性）', values: ['H', 'Br', 'CH₃', 'CH₂CH₂CH₃'] as [string, string, string, string] },
  { label: 'Br 換成 CH₃（非手性）', values: ['H', 'CH₃', 'CH₃', 'CH₂CH₂CH₃'] as [string, string, string, string] },
  { label: '2-丁醇（手性）', values: ['H', 'OH', 'CH₃', 'CH₂CH₃'] as [string, string, string, string] },
  { label: '2-丙醇（非手性）', values: ['H', 'OH', 'CH₃', 'CH₃'] as [string, string, string, string] }
]

const drugCases = {
  albuterol: {
    name: '沙丁胺醇（Albuterol，氣喘支氣管擴張劑）',
    good: '(R)-albuterol：有效舒張支氣管、緩解氣喘症狀。',
    other: '(S)-albuterol：不僅無效，反而會抵消 (R) 型的藥效。'
  },
  ibuprofen: {
    name: '布洛芬（Ibuprofen，常見消炎止痛藥）',
    good: '(S)-ibuprofen：具有強烈止痛與抗發炎活性。',
    other: '(R)-ibuprofen：活性遠低於 (S) 型，傳統藥錠常以外消旋混合物販售。'
  }
}

function markDone() {
  if (!interacted.value) {
    interacted.value = true
    emit('complete')
  }
}

function applyPreset(vals: [string, string, string, string]) {
  groups.value = [...vals] as [string, string, string, string]
  markDone()
}

function resetLab() {
  groups.value = ['H', 'Br', 'CH₃', 'CH₂CH₂CH₃']
  racemicMix.value = false
  activeDrug.value = 'albuterol'
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex flex-wrap items-center gap-2">
          <UBadge color="secondary" variant="subtle" size="xs">24-7 互動實驗</UBadge>
          <h2 class="text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
            手性中心判定與鏡像異構模擬器
          </h2>
        </div>
        <p class="mt-1 text-xs text-slate-600 sm:text-sm dark:text-stone-400">
          Chiral Centers, Enantiomers &amp; Optical Rotation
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
        背景故事 · 就像左手手套戴不上右手
      </div>
      攀緣植物會順時針或逆時針纏繞，雙手互為鏡像卻怎麼翻都無法重疊。當一個碳原子同時接上<strong>四個完全不同的基團</strong>，分子就有了「對掌性（手性）」——兩位鏡像雙胞胎熔沸點一模一樣，進入人體卻可能一個治病、一個反效果。
    </div>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <div class="min-w-0 lg:col-span-5 space-y-4">
        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/50 space-y-3">
          <div class="text-xs font-bold text-slate-800 dark:text-stone-200">
            快速預設分子
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="p in presets"
              :key="p.label"
              size="xs"
              variant="outline"
              color="neutral"
              @click="applyPreset(p.values)"
            >
              {{ p.label }}
            </UButton>
          </div>
          <div class="grid grid-cols-2 gap-2.5 pt-1">
            <label
              v-for="idx in [0, 1, 2, 3]"
              :key="idx"
              class="space-y-1 text-xs"
            >
              <span class="font-semibold text-slate-600 dark:text-stone-400">取代基 {{ idx + 1 }}</span>
              <select
                v-model="groups[idx]"
                class="w-full rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
                @change="markDone"
              >
                <option v-for="opt in options" :key="opt" :value="opt">{{ opt }}</option>
              </select>
            </label>
          </div>
          <UAlert
            :color="chiral ? 'success' : 'warning'"
            variant="subtle"
            :title="chiral ? '對掌性分子（Chiral）：4 個基團完全不同' : '非對掌性分子（Achiral）：存在重複基團'"
            :description="opticalRotation"
          />
          <div class="flex flex-wrap gap-2">
            <UButton
              size="xs"
              :color="!racemicMix ? 'primary' : 'neutral'"
              :variant="!racemicMix ? 'solid' : 'outline'"
              @click="racemicMix = false; markDone()"
            >
              純單一鏡像體
            </UButton>
            <UButton
              size="xs"
              :color="racemicMix ? 'secondary' : 'neutral'"
              :variant="racemicMix ? 'solid' : 'outline'"
              @click="racemicMix = true; markDone()"
            >
              外消旋混合物 (1:1)
            </UButton>
          </div>
        </div>
      </div>

      <!-- Mirror Image SVG + Drug Case -->
      <div class="min-w-0 lg:col-span-7 space-y-4">
        <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 dark:border-stone-800 dark:bg-stone-800/40">
          <div class="mb-2 text-xs font-semibold text-slate-700 dark:text-stone-200">
            鏡像分子對比（中間虛線為鏡面）
          </div>
          <svg
            viewBox="0 0 400 185"
            class="w-full h-auto max-w-full select-none"
            role="img"
            aria-label="對掌性中心與鏡像異構物對比圖"
          >
            <!-- Mirror line -->
            <line x1="200" y1="16" x2="200" y2="164" stroke="#0d9488" stroke-width="2" stroke-dasharray="6 4" />
            <text x="200" y="177" text-anchor="middle" class="fill-teal-700 dark:fill-teal-300" font-size="11" font-weight="700">鏡面 (Mirror)</text>

            <!-- Left Molecule -->
            <line x1="100" y1="92" x2="100" y2="38" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
            <line x1="100" y1="92" x2="46" y2="128" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
            <line x1="100" y1="92" x2="152" y2="126" stroke="var(--chem-svg-axis)" stroke-width="3.5" />
            <line x1="100" y1="92" x2="112" y2="148" stroke="var(--chem-svg-axis)" stroke-width="2" stroke-dasharray="4 3" />
            <circle cx="100" cy="92" r="15" :fill="chiral ? '#059669' : '#64748b'" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
            <text x="100" y="96" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700">C{{ chiral ? '*' : '' }}</text>
            <text x="100" y="29" text-anchor="middle" class="fill-slate-800 dark:fill-stone-100" font-size="11" font-weight="700">{{ groups[0] }}</text>
            <text x="40" y="143" text-anchor="middle" class="fill-amber-700 dark:fill-amber-300" font-size="11" font-weight="700">{{ groups[1] }}</text>
            <text x="155" y="140" text-anchor="middle" class="fill-teal-700 dark:fill-teal-300" font-size="10.5" font-weight="700">{{ groups[2] }}</text>
            <text x="112" y="164" text-anchor="middle" class="fill-rose-700 dark:fill-rose-300" font-size="10.5" font-weight="700">{{ groups[3] }}</text>

            <!-- Right Mirror Molecule -->
            <line x1="300" y1="92" x2="300" y2="38" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
            <line x1="300" y1="92" x2="354" y2="128" stroke="var(--chem-svg-axis)" stroke-width="2.5" />
            <line x1="300" y1="92" x2="248" y2="126" stroke="var(--chem-svg-axis)" stroke-width="3.5" />
            <line x1="300" y1="92" x2="288" y2="148" stroke="var(--chem-svg-axis)" stroke-width="2" stroke-dasharray="4 3" />
            <circle cx="300" cy="92" r="15" :fill="chiral ? '#059669' : '#64748b'" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
            <text x="300" y="96" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700">C{{ chiral ? '*' : '' }}</text>
            <text x="300" y="29" text-anchor="middle" class="fill-slate-800 dark:fill-stone-100" font-size="11" font-weight="700">{{ groups[0] }}</text>
            <text x="360" y="143" text-anchor="middle" class="fill-amber-700 dark:fill-amber-300" font-size="11" font-weight="700">{{ groups[1] }}</text>
            <text x="245" y="140" text-anchor="middle" class="fill-teal-700 dark:fill-teal-300" font-size="10.5" font-weight="700">{{ groups[2] }}</text>
            <text x="288" y="164" text-anchor="middle" class="fill-rose-700 dark:fill-rose-300" font-size="10.5" font-weight="700">{{ groups[3] }}</text>
          </svg>
        </div>

        <!-- Drug Case Comparison -->
        <div class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/50 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="text-xs font-bold text-slate-800 dark:text-stone-200">手性藥物臨床案例</div>
            <div class="flex flex-wrap gap-2">
              <UButton
                size="xs"
                :color="activeDrug === 'albuterol' ? 'secondary' : 'neutral'"
                :variant="activeDrug === 'albuterol' ? 'solid' : 'outline'"
                @click="activeDrug = 'albuterol'; markDone()"
              >
                Albuterol
              </UButton>
              <UButton
                size="xs"
                :color="activeDrug === 'ibuprofen' ? 'secondary' : 'neutral'"
                :variant="activeDrug === 'ibuprofen' ? 'solid' : 'outline'"
                @click="activeDrug = 'ibuprofen'; markDone()"
              >
                Ibuprofen
              </UButton>
            </div>
          </div>
          <div class="text-xs font-bold text-slate-900 dark:text-stone-100">{{ drugCases[activeDrug].name }}</div>
          <div class="text-xs text-emerald-700 dark:text-emerald-300">✓ {{ drugCases[activeDrug].good }}</div>
          <div class="text-xs text-rose-700 dark:text-rose-300">✗ {{ drugCases[activeDrug].other }}</div>
        </div>
      </div>
    </div>
  </section>
</template>
