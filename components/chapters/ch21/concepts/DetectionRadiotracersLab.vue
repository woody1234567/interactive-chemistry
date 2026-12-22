<script setup lang="ts">
import {
  computePetCoincidenceTimeDiffPs,
  MEDICAL_RADIOTRACERS
} from '~/utils/ch21Chem'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const detectorMode = ref<'geiger' | 'scintillation' | 'pet'>('geiger')
const petOffsetCm = ref<number>(0)
const petAngleDeg = ref<number>(25)

const timeDiffPs = computed(() => computePetCoincidenceTimeDiffPs(petOffsetCm.value))

// Compute coordinates inside PET ring (center 210, 100, radius 72)
const petCoords = computed(() => {
  const cx = 210
  const cy = 100
  const r = 72
  const rad = (petAngleDeg.value * Math.PI) / 180
  // Emission point offset along the line of response
  const px = cx + petOffsetCm.value * 2.2 * Math.cos(rad)
  const py = cy + petOffsetCm.value * 2.2 * Math.sin(rad)
  const d1x = cx + r * Math.cos(rad)
  const d1y = cy + r * Math.sin(rad)
  const d2x = cx - r * Math.cos(rad)
  const d2y = cy - r * Math.sin(rad)
  return { cx, cy, r, px, py, d1x, d1y, d2x, d2y }
})

function resetLab() {
  detectorMode.value = 'geiger'
  petOffsetCm.value = 0
  petAngleDeg.value = 25
}
</script>

<template>
  <section class="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900 space-y-5">
    <!-- Header -->
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div class="flex items-center gap-2">
          <UBadge color="warning" variant="subtle" size="xs">21-5 互動實驗室</UBadge>
          <span class="text-xs font-medium text-slate-500 dark:text-stone-400">
            Radiation Detectors &amp; Medical Radiotracers (PET)
          </span>
        </div>
        <h2 class="mt-1 text-lg font-bold text-slate-900 sm:text-xl dark:text-stone-100">
          輻射偵測儀器原理與 PET 正子斷層定位模擬器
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

    <!-- Self-contained Story -->
    <div class="rounded-xl border-l-4 border-teal-500 bg-teal-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-teal-950/35 dark:text-stone-300">
      <div class="mb-1 text-xs font-bold tracking-wider text-teal-800 uppercase dark:text-teal-300">
        背景故事 · 看不見、摸不到的輻射，怎麼「抓」到它？
      </div>
      你家天花板上的離子式煙霧警報器裡，常裝有微量鋂-241 來游離空氣維持微弱電流，一旦煙霧中斷電流就會發出警報。科學與醫療上更進一步利用「輻射會游離氣體」與「輻射能讓磷光體發光」這兩大特性，打造出蓋革計數器、閃爍計數器，以及能即時追蹤大腦葡萄糖代謝的<strong>正子斷層掃描（PET）</strong>！
    </div>

    <!-- Detector Switcher -->
    <div class="flex flex-wrap gap-2">
      <UButton
        size="xs"
        :color="detectorMode === 'geiger' ? 'primary' : 'neutral'"
        :variant="detectorMode === 'geiger' ? 'solid' : 'outline'"
        @click="detectorMode = 'geiger'; emit('complete')"
      >
        1. 蓋革計數器（氣體游離）
      </UButton>
      <UButton
        size="xs"
        :color="detectorMode === 'scintillation' ? 'primary' : 'neutral'"
        :variant="detectorMode === 'scintillation' ? 'solid' : 'outline'"
        @click="detectorMode = 'scintillation'; emit('complete')"
      >
        2. 閃爍計數器（磷光體發光）
      </UButton>
      <UButton
        size="xs"
        :color="detectorMode === 'pet' ? 'primary' : 'neutral'"
        :variant="detectorMode === 'pet' ? 'solid' : 'outline'"
        @click="detectorMode = 'pet'; emit('complete')"
      >
        3. PET 正子斷層掃描（180° 雙 γ 定位）
      </UButton>
    </div>

    <!-- Interactive Diagram Panel -->
    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <!-- Left: Explanation / Controls -->
      <div class="min-w-0 space-y-3 lg:col-span-5">
        <div v-if="detectorMode === 'geiger'" class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-stone-300">
          <div class="font-bold text-teal-800 dark:text-teal-300">蓋革計數器（Geiger Counter）運作四步驟</div>
          <ol class="list-decimal pl-4 space-y-1">
            <li>α、β 或 γ 輻射穿透前方薄窗進入金屬圓筒（陰極 −）。</li>
            <li>輻射游離管內氬氣（Ar）或氦氣，產生 Ar⁺ 陽離子與自由電子 e⁻。</li>
            <li>高壓電場驅使帶電粒子分別衝向陰極與中央陽極（+），形成瞬間電流脈衝。</li>
            <li>放大器將脈衝計數並發出熟悉的「喀喀」聲，脈衝越密集代表輻射活度越高。</li>
          </ol>
        </div>

        <div v-else-if="detectorMode === 'scintillation'" class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-stone-300">
          <div class="font-bold text-amber-800 dark:text-amber-300">閃爍計數器（Scintillation Counter）運作機制</div>
          <ol class="list-decimal pl-4 space-y-1">
            <li>輻射撞擊<strong>磷光體（Phosphor）</strong>晶體（例如對 α 射線敏感的 ZnS 或 γ 射線用的 NaI）。</li>
            <li>磷光體原子受激躍遷至高能態，返回基態時釋放出微弱閃光（光子）。</li>
            <li>光電倍增管將微弱閃光轉為電子並大幅放大，精準計數每一次輻射事件。</li>
          </ol>
          <p class="text-[11px] text-slate-500 dark:text-stone-400">
            補充：工作人員配戴的「底片佩章（Film badge）」則利用輻射使底片變黑的程度來記錄累積暴露劑量。
          </p>
        </div>

        <div v-else class="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/40 space-y-3">
          <div class="text-xs font-bold text-emerald-800 dark:text-emerald-300">
            PET 湮滅定位互動控制（⁰₊₁e + ⁰₋₁e → 2 ⁰₀γ）
          </div>
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="text-slate-600 dark:text-stone-400">湮滅點偏離中心距離</span>
              <span class="font-mono font-bold text-teal-700 dark:text-teal-300">{{ petOffsetCm }} cm</span>
            </div>
            <input
              v-model.number="petOffsetCm"
              type="range"
              min="-15"
              max="15"
              step="1"
              class="chem-slider"
              @input="emit('complete')"
            >
          </div>
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="text-slate-600 dark:text-stone-400">雙 γ 射線飛行角度</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-300">{{ petAngleDeg }}° / {{ (petAngleDeg + 180) % 360 }}°</span>
            </div>
            <input
              v-model.number="petAngleDeg"
              type="range"
              min="0"
              max="175"
              step="5"
              class="chem-slider-amber"
              @input="emit('complete')"
            >
          </div>
          <div class="rounded-lg bg-white p-2.5 dark:bg-stone-900 border border-stone-200 dark:border-stone-700 text-xs">
            兩側環狀閃爍偵測器接收時間差：
            <strong class="font-mono text-teal-700 dark:text-teal-300">{{ Math.abs(timeDiffPs).toFixed(0) }} ps</strong>
            <span class="block text-[11px] text-slate-500 dark:text-stone-400 mt-0.5">
              電腦依據 180° 同步訊號連線與微秒級飛行時間差，重建器官立體影像。
            </span>
          </div>
        </div>
      </div>

      <!-- Right: SVG Schematic -->
      <div class="min-w-0 lg:col-span-7">
        <div class="rounded-xl border border-stone-200 bg-stone-50/40 p-3 sm:p-4 dark:border-stone-800 dark:bg-stone-800/40">
          <!-- Geiger SVG -->
          <svg v-if="detectorMode === 'geiger'" viewBox="0 0 420 200" class="h-auto w-full max-w-full select-none" role="img" aria-label="Geiger counter schematic">
            <rect x="115" y="42" width="230" height="106" rx="14" fill="var(--chem-svg-area-teal)" opacity="0.45" stroke="var(--chem-svg-axis)" stroke-width="1.8" />
            <!-- Thin window -->
            <line x1="115" y1="54" x2="115" y2="136" stroke="#d97706" stroke-width="4" />
            <text x="115" y="34" text-anchor="middle" class="fill-amber-700 dark:fill-amber-300 text-[11px] font-bold">薄窗</text>
            <!-- Central Anode Wire -->
            <line x1="138" y1="95" x2="345" y2="95" stroke="#e11d48" stroke-width="3" />
            <text x="240" y="86" text-anchor="middle" class="fill-rose-700 dark:fill-rose-300 text-[11px] font-bold">中央陽極 (+)</text>
            <text x="240" y="140" text-anchor="middle" class="fill-slate-700 dark:fill-stone-300 text-[11px]">金屬圓筒陰極 (−) · 內充氬氣 Ar</text>
            <!-- Incoming ray -->
            <path d="M 24 95 Q 40 82 56 95 T 88 95 T 112 95" fill="none" stroke="#0d9488" stroke-width="2.5" />
            <text x="64" y="76" text-anchor="middle" class="fill-teal-700 dark:fill-teal-300 text-[11px] font-bold">入射輻射</text>
            <!-- Ionized pair -->
            <circle cx="176" cy="70" r="10" fill="#0d9488" />
            <text x="176" y="74" text-anchor="middle" fill="#fff" class="text-[10px] font-bold">Ar⁺</text>
            <circle cx="204" cy="112" r="9" fill="#d97706" />
            <text x="204" y="116" text-anchor="middle" fill="#fff" class="text-[10px] font-bold">e⁻</text>
            <!-- Counter box -->
            <rect x="356" y="66" width="54" height="58" rx="6" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="1.4" />
            <text x="383" y="90" text-anchor="middle" class="fill-slate-800 dark:fill-stone-100 text-[11px] font-bold">計數</text>
            <text x="383" y="106" text-anchor="middle" class="fill-teal-700 dark:fill-teal-300 font-mono text-[11px] font-bold">3980</text>
          </svg>

          <!-- Scintillation SVG -->
          <svg v-else-if="detectorMode === 'scintillation'" viewBox="0 0 420 200" class="h-auto w-full max-w-full select-none" role="img" aria-label="Scintillation counter schematic">
            <path d="M 20 100 L 104 100" stroke="#e11d48" stroke-width="3" stroke-dasharray="6 3" />
            <text x="60" y="84" text-anchor="middle" class="fill-rose-700 dark:fill-rose-300 text-[11px] font-bold">游離輻射</text>
            <!-- Phosphor Crystal -->
            <rect x="108" y="48" width="84" height="104" rx="8" fill="var(--chem-svg-area-amber)" stroke="#d97706" stroke-width="2" />
            <text x="150" y="92" text-anchor="middle" class="fill-amber-900 dark:fill-amber-200 text-[11px] font-bold">磷光體晶體</text>
            <text x="150" y="110" text-anchor="middle" class="fill-amber-800 dark:fill-amber-300 text-[10px]">(如 ZnS / NaI)</text>
            <!-- Light flashes -->
            <line x1="194" y1="84" x2="246" y2="84" stroke="#eab308" stroke-width="2.5" />
            <line x1="194" y1="100" x2="246" y2="100" stroke="#eab308" stroke-width="2.5" />
            <line x1="194" y1="116" x2="246" y2="116" stroke="#eab308" stroke-width="2.5" />
            <text x="220" y="72" text-anchor="middle" class="fill-amber-700 dark:fill-amber-300 text-[10px] font-bold">閃光光子</text>
            <!-- Photomultiplier -->
            <rect x="250" y="56" width="146" height="88" rx="10" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="1.6" />
            <text x="323" y="92" text-anchor="middle" class="fill-slate-800 dark:fill-stone-100 text-[11px] font-bold">光電倍增管與計數器</text>
            <text x="323" y="112" text-anchor="middle" class="fill-teal-700 dark:fill-teal-300 text-[10px]">放大微弱閃光 → 電子脈衝</text>
          </svg>

          <!-- PET Scanner SVG -->
          <svg v-else viewBox="0 0 420 200" class="h-auto w-full max-w-full select-none" role="img" aria-label="PET scanner 180 degree gamma coincidence ring">
            <!-- Outer Scintillation Ring -->
            <circle :cx="petCoords.cx" :cy="petCoords.cy" :r="petCoords.r + 12" fill="none" stroke="var(--chem-svg-grid-slate)" stroke-width="14" stroke-dasharray="10 4" />
            <circle :cx="petCoords.cx" :cy="petCoords.cy" :r="petCoords.r" fill="var(--chem-svg-surface)" stroke="var(--chem-svg-axis)" stroke-width="1.4" />
            <!-- Patient outline -->
            <ellipse :cx="petCoords.cx" :cy="petCoords.cy" rx="46" ry="34" fill="var(--chem-svg-area-teal)" opacity="0.55" stroke="#0f766e" stroke-width="1.2" />
            <!-- 180-degree opposing gamma rays -->
            <line :x1="petCoords.px" :y1="petCoords.py" :x2="petCoords.d1x" :y2="petCoords.d1y" stroke="#0d9488" stroke-width="2.6" />
            <line :x1="petCoords.px" :y1="petCoords.py" :x2="petCoords.d2x" :y2="petCoords.d2y" stroke="#0d9488" stroke-width="2.6" />
            <!-- Hit detectors -->
            <circle :cx="petCoords.d1x" :cy="petCoords.d1y" r="7" fill="#d97706" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
            <circle :cx="petCoords.d2x" :cy="petCoords.d2y" r="7" fill="#d97706" stroke="var(--chem-svg-point-stroke)" stroke-width="2" />
            <!-- Annihilation Point -->
            <circle :cx="petCoords.px" :cy="petCoords.py" r="5.5" fill="#e11d48" />
            <text x="210" y="192" text-anchor="middle" class="fill-slate-600 dark:fill-stone-400 text-[11px]">
              紅點：正子與電子湮滅位置 · 橘點：環狀閃爍偵測器同步接收 180° 反向 γ 射線
            </text>
          </svg>
        </div>
      </div>
    </div>

    <!-- Medical Radiotracers Table -->
    <div class="space-y-2">
      <div class="text-xs font-bold text-slate-700 dark:text-stone-200">
        常見醫用放射性示蹤劑（Radiotracers）對照表
      </div>
      <div class="w-full overflow-x-auto">
        <table class="w-full text-left text-xs border-collapse">
          <thead>
            <tr class="border-b border-stone-200 bg-stone-50 text-slate-600 dark:border-stone-800 dark:bg-stone-800/60 dark:text-stone-300">
              <th class="px-3 py-2 font-bold">核種</th>
              <th class="px-3 py-2 font-bold">半衰期</th>
              <th class="px-3 py-2 font-bold">輻射類型</th>
              <th class="px-3 py-2 font-bold">追蹤部位</th>
              <th class="px-3 py-2 font-bold">臨床應用</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-stone-200 dark:divide-stone-800">
            <tr v-for="t in MEDICAL_RADIOTRACERS" :key="t.id">
              <td class="px-3 py-2 font-mono font-bold text-teal-700 dark:text-teal-300">{{ t.nuclide }}</td>
              <td class="px-3 py-2 font-mono text-slate-700 dark:text-stone-300">{{ t.halfLifeZh }}</td>
              <td class="px-3 py-2 text-slate-700 dark:text-stone-300">{{ t.decayMode }}</td>
              <td class="px-3 py-2 font-medium text-slate-800 dark:text-stone-200">{{ t.targetOrganZh }}</td>
              <td class="px-3 py-2 text-slate-600 dark:text-stone-400">{{ t.applicationZh }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>
