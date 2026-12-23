<script setup lang="ts">
import { NOMENCLATURE_CHALLENGES } from '~/utils/ch23Chem'

const emit = defineEmits<{ (e: 'complete'): void }>()

const currentIdx = ref(0)
const userAnswer = ref('')
const checked = ref<'idle' | 'correct' | 'wrong'>('idle')
const showSteps = ref(false)

const challenge = computed(() => NOMENCLATURE_CHALLENGES[currentIdx.value]!)

const quickTokens = computed(() => {
  const c = challenge.value
  return [c.cationName, c.anionName, ...c.orderedLigands, c.metalLabel].filter(
    (v, i, arr) => arr.indexOf(v) === i
  )
})

function selectChallenge(idx: number) {
  currentIdx.value = idx
  userAnswer.value = ''
  checked.value = 'idle'
  showSteps.value = false
}

function appendToken(tok: string) {
  const trimmed = userAnswer.value.trim()
  userAnswer.value = trimmed ? `${trimmed} ${tok}` : tok
  checked.value = 'idle'
}

function checkAnswer() {
  const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ')
  checked.value = norm(userAnswer.value) === norm(challenge.value.correctName) ? 'correct' : 'wrong'
  showSteps.value = true
  emit('complete')
}

function revealAnswer() {
  userAnswer.value = challenge.value.correctName
  checked.value = 'correct'
  showSteps.value = true
  emit('complete')
}

function resetLab() {
  selectChallenge(0)
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="secondary" variant="subtle" size="xs">23-5</UBadge>
          <h2 class="text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
            配位化合物系統命名工坊
          </h2>
        </div>
        <p class="mt-1 text-xs text-slate-500 sm:text-sm dark:text-stone-400">
          Systematic Nomenclature of Coordination Compounds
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
        背景故事 · 全球通用的配位化學身分證
      </div>
      光靠分子裡的原子數量無法分辨配體在方括號內或外、金屬是幾價。遵循一套簡單順序：<strong>陽離子先、陰離子後 → 配體依字母排序 → 陰離子加 -ido → 錯陰離子金屬加 -ate → 括號標羅馬數字氧化態</strong>，就能精準讀出任何配位化合物。
    </div>

    <!-- Challenge Selector -->
    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="(item, idx) in NOMENCLATURE_CHALLENGES"
        :key="item.id"
        size="xs"
        :color="currentIdx === idx ? 'primary' : 'neutral'"
        :variant="currentIdx === idx ? 'solid' : 'outline'"
        @click="selectChallenge(idx)"
      >
        題 {{ idx + 1 }}：{{ item.formula }}
      </UButton>
    </div>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <!-- Interactive Builder -->
      <div class="min-w-0 space-y-4 rounded-xl border border-stone-200 bg-stone-50/50 p-4 lg:col-span-7 dark:border-stone-800 dark:bg-stone-800/40">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="text-xs text-slate-500 dark:text-stone-400">目標化學式</div>
            <div class="font-mono text-2xl font-extrabold text-teal-800 dark:text-teal-300">
              {{ challenge.formula }}
            </div>
          </div>
          <UBadge :color="challenge.isAnionicComplex ? 'secondary' : 'primary'" variant="soft" size="xs">
            {{ challenge.isAnionicComplex ? '含錯陰離子（字尾 -ate）' : '含錯陽離子' }}
          </UBadge>
        </div>

        <div class="space-y-1.5">
          <div class="text-xs font-medium text-slate-600 dark:text-stone-400">點擊詞塊快速組裝，或直接輸入完整英文名稱：</div>
          <div class="flex flex-wrap gap-1.5">
            <UButton
              v-for="tok in quickTokens"
              :key="tok"
              size="xs"
              variant="outline"
              color="neutral"
              class="font-mono"
              @click="appendToken(tok)"
            >
              + {{ tok }}
            </UButton>
          </div>
        </div>

        <div class="space-y-2">
          <input
            v-model="userAnswer"
            type="text"
            placeholder="輸入完整系統名稱（例如 pentaamminechloridocobalt(III) chloride）"
            class="w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 font-mono text-xs text-slate-900 focus:border-teal-500 focus:outline-none sm:text-sm dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
            @keyup.enter="checkAnswer"
          >
          <div class="flex flex-wrap gap-2">
            <UButton size="xs" color="primary" icon="i-lucide-check" @click="checkAnswer">
              檢查命名
            </UButton>
            <UButton size="xs" color="neutral" variant="soft" @click="userAnswer = ''; checked = 'idle'">
              清除
            </UButton>
            <UButton size="xs" color="secondary" variant="ghost" @click="revealAnswer">
              顯示標準答案
            </UButton>
          </div>
        </div>

        <UAlert
          v-if="checked === 'correct'"
          color="success"
          variant="subtle"
          icon="i-lucide-check-circle-2"
          :title="'命名完全正確！'"
          :description="challenge.correctName"
        />
        <UAlert
          v-else-if="checked === 'wrong'"
          color="error"
          variant="subtle"
          icon="i-lucide-alert-circle"
          title="再檢查一次順序、拼法或氧化態"
          :description="`提示：${challenge.hintZh}`"
        />

        <div v-if="showSteps" class="rounded-xl border border-stone-200 bg-white p-3.5 text-xs leading-relaxed text-slate-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300 space-y-1.5">
          <div class="font-bold text-slate-900 dark:text-stone-100">解析步驟</div>
          <div v-for="(s, i) in challenge.stepsZh" :key="i">
            {{ i + 1 }}. {{ s }}
          </div>
          <div class="pt-1 font-mono font-bold text-teal-700 dark:text-teal-300">
            標準名稱：{{ challenge.correctName }}
          </div>
        </div>
      </div>

      <!-- Quick Reference Card -->
      <div class="min-w-0 rounded-xl border border-stone-200 bg-white p-4 lg:col-span-5 dark:border-stone-800 dark:bg-stone-900 space-y-3">
        <h3 class="text-sm font-bold text-slate-900 dark:text-stone-100">常見配體命名速查表</h3>
        <div class="w-full overflow-x-auto">
          <table class="w-full border-collapse text-left text-xs">
            <thead class="bg-stone-100 text-slate-700 dark:bg-stone-800 dark:text-stone-300">
              <tr>
                <th class="px-2.5 py-2 font-semibold">配體</th>
                <th class="px-2.5 py-2 font-semibold">IUPAC 命名</th>
                <th class="px-2.5 py-2 font-semibold">備註</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-200 dark:divide-stone-800">
              <tr><td class="px-2.5 py-1.5 font-mono">NH₃</td><td class="px-2.5 py-1.5 font-mono">ammine</td><td class="px-2.5 py-1.5 text-slate-500">兩個 m</td></tr>
              <tr><td class="px-2.5 py-1.5 font-mono">H₂O</td><td class="px-2.5 py-1.5 font-mono">aqua</td><td class="px-2.5 py-1.5 text-slate-500">特殊中性名</td></tr>
              <tr><td class="px-2.5 py-1.5 font-mono">CO</td><td class="px-2.5 py-1.5 font-mono">carbonyl</td><td class="px-2.5 py-1.5 text-slate-500">以 C 鍵結</td></tr>
              <tr><td class="px-2.5 py-1.5 font-mono">Cl⁻ / F⁻ / Br⁻</td><td class="px-2.5 py-1.5 font-mono">chlorido / fluorido / bromido</td><td class="px-2.5 py-1.5 text-slate-500">舊稱 chloro 等</td></tr>
              <tr><td class="px-2.5 py-1.5 font-mono">CN⁻</td><td class="px-2.5 py-1.5 font-mono">cyanido</td><td class="px-2.5 py-1.5 text-slate-500">舊稱 cyano</td></tr>
              <tr><td class="px-2.5 py-1.5 font-mono">OH⁻ / O²⁻</td><td class="px-2.5 py-1.5 font-mono">hydroxido / oxo</td><td class="px-2.5 py-1.5 text-slate-500">陰離子</td></tr>
              <tr><td class="px-2.5 py-1.5 font-mono">CO₃²⁻ / C₂O₄²⁻</td><td class="px-2.5 py-1.5 font-mono">carbonato / oxalato</td><td class="px-2.5 py-1.5 text-slate-500">多為雙牙</td></tr>
              <tr><td class="px-2.5 py-1.5 font-mono">en</td><td class="px-2.5 py-1.5 font-mono">ethylenediamine</td><td class="px-2.5 py-1.5 text-slate-500">用 bis-/tris-</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
</template>
