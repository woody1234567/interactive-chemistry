# Chapter Architecture & Conventions Reference

Use **`components/ChapterPageShell.vue`** and **`components/ChapterAssessment.vue`** for every chapter page.

## Directory & Naming Conventions

Replace `<N>` with the unpadded chapter number (e.g., `1`) and `<NN>` with the zero-padded 2-digit number (e.g., `01`):

```text
utils/
  └── ch<NN>Chem.ts                   # Pure TypeScript chemistry models, constants & formatters
tests/
  └── ch<NN>Chem.test.ts              # Vitest tests verifying formulas, stoichiometry & edge cases
data/
  ├── chapters.ts                     # Chapter registry
  └── assessments/
      ├── types.ts                    # Shared ChapterAssessmentData TypeScript interfaces
      └── ch<NN>.ts                   # Chapter flashcards, multiple-choice quiz & worked problems
components/
  ├── ChapterPageShell.vue            # Shared Nuxt UI chapter shell (banner, progress, sticky desktop sidebar, sticky mobile bar + USlideover)
  ├── ChapterAssessment.vue           # Shared flashcards, quick-check quiz & expandable problem accordion
  └── chapters/
      └── ch<NN>/
          ├── <Topic1>.vue            # Intro / phenomenon hook section
          ├── <Topic2>.vue            # Core interactive diagram / lab
          └── ...
pages/
  └── chapters/
      └── <N>.vue                     # Uses <ChapterPageShell>, section components & <ChapterAssessment>
```

### Canonical Reference Files
- Shared chapter shell: `components/ChapterPageShell.vue`
- Shared assessment module: `components/ChapterAssessment.vue`
- Assessment data types & examples: `data/assessments/types.ts` & `data/assessments/ch01.ts`
- Theme tokens: `app.config.ts` & `assets/css/main.css`
- Progress composable: `composables/useLearningProgress.ts`
- Chapter registry: `data/chapters.ts`

---

## Chapter Page Shell (`<ChapterPageShell>`)

Every `pages/chapters/<N>.vue` should use `<ChapterPageShell>` instead of duplicating header/sidebar markup:

```vue
<script setup lang="ts">
import Topic1Lab from '~/components/chapters/ch01/Topic1Lab.vue'
import { CH01_ASSESSMENT } from '~/data/assessments/ch01'

useHead({
  title: 'Chapter 1：物質、能量與測量 | 互動式普通化學'
})

const { markSectionComplete } = useLearningProgress('ch01')

const sections = [
  { id: 'sec-topic1', label: '物質的三態與分類' },
  { id: 'sec-assessment', label: '字卡、隨堂測驗與習題' }
]
</script>

<template>
  <ChapterPageShell
    chapter-key="ch01"
    part-label="Part I · Foundations & Stoichiometry · Chapter 1"
    title-zh="物質、能量與測量"
    subtitle-en="Introduction: Matter, Energy, and Measurement"
    :sections="sections"
  >
    <Topic1Lab @complete="markSectionComplete('sec-topic1')" />
    <ChapterAssessment
      :chapter-key="CH01_ASSESSMENT.chapterKey"
      :flashcards="CH01_ASSESSMENT.flashcards"
      :quiz-questions="CH01_ASSESSMENT.quizQuestions"
      :problems="CH01_ASSESSMENT.problems"
      @complete="markSectionComplete('sec-assessment')"
    />
  </ChapterPageShell>
</template>
```

---

## Shared Chapter Assessment (`<ChapterAssessment>`)

Every chapter's end-of-chapter review uses `components/ChapterAssessment.vue` with a typed data file at `data/assessments/ch<NN>.ts` implementing `ChapterAssessmentData` from `data/assessments/types.ts`:

- `flashcards`: `AssessmentFlashcard[]` (`id`, `termZh`, `termEn`, `definition`, `example`)
- `quizQuestions`: `AssessmentQuizQuestion[]` (`id`, `question`, `options`, `correctId`, `explanation`)
- `problems`: `AssessmentProblem[]` (`id`, `label`, `question`, `solution: string[]`)
- Optional props on `<ChapterAssessment>`: `section-id` (default `'sec-assessment'`), `eyebrow`, and `title`.
- Do **not** create per-chapter `Chapter<N>Assessment.vue` components; keep all assessment UI/progress logic centralized in `components/ChapterAssessment.vue`.

---

## Learning Progress Integration (`useLearningProgress`)

Every chapter uses `composables/useLearningProgress.ts` with its zero-padded chapter key (`'ch01'`, `'ch02'`, ...):

- Each section component emits `defineEmits<{ (e: 'complete'): void }>()` when the learner interacts with sliders/cards/quizzes.
- The chapter page binds `@complete="markSectionComplete('sec-<id>')"`.
- The shared `<ChapterAssessment>` component calls `saveQuizAnswer(qId, optionId, nextCorrect)` internally via `useLearningProgress(props.chapterKey)` to persist quiz answers in `localStorage`.
- **Do not write directly to `window.localStorage` in components** — keep all persistence inside `useLearningProgress` so a future Nitro `/api/progress` backend can swap in cleanly.

---

## Nuxt UI v3, Styling & SVG Guidelines

### Semantic Color Palette (`app.config.ts`)
This repo runs **Nuxt UI v3 (`@nuxt/ui@^3`)** + **Tailwind CSS v4** with system/light fallback color mode:

| Nuxt UI Color | Tailwind Token | Chemistry Meaning |
| :--- | :--- | :--- |
| `primary` | `teal` | Primary accent, main experimental variable / learner action |
| `secondary` / `warning` | `amber` | Energy, heat / enthalpy, activation barrier, secondary species |
| `success` | `emerald` | Equilibrium, spontaneous / stable state, correct quiz answer |
| `error` | `rose` | Exothermic release, acidic / high-energy / limiting alert, wrong answer |
| `neutral` | `stone` | Page canvas (`bg-stone-50 dark:bg-stone-950`), cards (`bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl shadow-sm`) |

### Recommended Nuxt UI Component Mapping
- **Buttons & Presets**: `<UButton>` (`color="primary" | "secondary" | "success" | "error" | "neutral"`, `variant="solid" | "soft" | "outline" | "ghost"`). Always include a **"重設預設值"** `<UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs">` in customizable labs.
- **Status Pills & Section Tags**: `<UBadge>` (`variant="subtle" | "soft" | "solid"`).
- **Sliders / Parameter Controls**: `<USlider v-model="val" :min="..." :max="..." :step="..." color="primary" />` (or `.chem-slider` / `.chem-slider-amber` / `.chem-slider-emerald` classes from `assets/css/main.css` if custom native range styling is preferred).
- **View / Scenario Switchers**: `<UTabs>` for switching between reaction cases, states of matter, or experimental setups.
- **Expandable Solutions & Deeper Insights**: `<UAccordion>` for Problems & Applications step-by-step solutions; `<UAlert>` for chemical intuition callouts, real-world connections, and lab safety/diagnostic notes.
- **Term Definitions & Feedback**: `<UTooltip>` / `<UPopover>` for inline chemistry glossary hints; `useToast()` for reset/completion notifications.
- **Icons**: Prefer `<UIcon name="i-lucide-..." />` and Nuxt UI `icon="i-lucide-..."` props (bundled locally via `@iconify-json/lucide` for offline/SSG builds).

### Interactive SVGs
- Always keep chemistry diagrams (molecular models, particle boxes, energy diagrams, titration/phase curves, glassware) as custom responsive SVGs inside a clean card container (`rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-800/40 p-3 sm:p-4`).
- Use explicit `viewBox` (e.g., `0 0 360 240` or `0 0 420 260`) with `w-full h-auto max-w-full select-none`.
- Always label axes with units (e.g., `K`, `°C`, `kJ/mol`, `mL`, `pH`), mark key points/transitions with dashed guide lines, keep SVG text legible on mobile (`>= 11px` in a `320`–`480` wide `viewBox`), and keep all curve/particle coordinates driven by tested pure functions in `utils/ch<NN>Chem.ts`.
- Use `var(--chem-svg-*)` CSS variables from `assets/css/main.css` for axes, grids, surfaces, and text so dark mode works seamlessly.

### Responsive Design Standards (響應式設計規範)
All chapter components must be designed **mobile-first** so learners get a smooth, overflow-free experience on phones (`375px`), tablets (`768px`), and desktops (`1280px+`):

- **Section Cards & Headers**:
  - Use responsive container padding (`p-4 sm:p-6` or `p-4 sm:p-6 lg:p-8`; never bare `p-6 sm:p-8`) and responsive headings (`text-lg sm:text-xl`).
  - Stack section headers with action buttons (e.g., title + "重設預設值" `UButton`) on mobile: `flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3`.
  - Anchor offset is handled globally in `assets/css/main.css` (`section[id]` clears both the sticky site header and `<ChapterPageShell>`'s sticky mobile chapter bar).
- **Adaptive Grids & Split Labs**:
  - Control panel + SVG chart splits: `grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6` (or `grid-cols-1 lg:grid-cols-2`).
  - KPI / summary metric cards and flashcards: `grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4`.
  - Never use unprefixed `grid-cols-3` or higher (`grid-cols-1 sm:grid-cols-3` instead). Reserve bare `grid-cols-2` only for compact 2-up numeric tiles.
  - Always include `min-w-0` on grid/flex children containing SVGs, tables, or long text so they shrink properly instead of forcing horizontal page scroll.
- **Tables & Overflow Prevention**:
  - Wrap every data table, ICE table, or comparison matrix (`<table>` / `<UTable>`) inside `<div class="w-full overflow-x-auto">`.
  - Never apply hardcoded pixel widths (e.g., `w-[520px]`, `min-w-[240px]` without `sm:` prefix) to outer cards or chart wrappers.
- **SVGs on Mobile**:
  - Use `w-full h-auto max-w-full select-none` with an explicit `viewBox`.
  - Keep SVG label text `>= 10px` (prefer `11px`–`12px` in `320`–`480` viewBoxes; avoid `text-[8px]`/`text-[9px]`).
  - For small secondary/illustration SVGs placed in a stacked grid on mobile, cap width with `max-w-[240px] mx-auto md:max-w-none`.
- **Touch-Friendly Controls & Navigation**:
  - Wrap scenario/preset `<UButton>` groups with `flex flex-wrap gap-2`.
  - Keep `<USlider>` / `.chem-slider` range inputs full-width (`w-full`) with clear numeric labels above them (`flex flex-wrap items-center justify-between gap-2`).
  - `<UTabs>` uses global responsive defaults in `app.config.ts` (`list: 'overflow-x-auto max-w-full'`, `trigger: 'shrink-0'`, `label: 'whitespace-nowrap'`) so tabs remain readable and horizontally scrollable on phones without truncating Chinese labels. Keep tab labels concise regardless.

### Self-Contained Narrative Story Box Pattern
Every major teaching section or interactive lab should open with a concise **背景故事 / 情境故事** block before the controls so learners who have never read a textbook still have complete context:

```html
<div class="mt-3 rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-stone-300">
  <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
    背景故事 · 具體情境標題
  </div>
  用 2–4 句白話交代日常生活現象、實驗室情境與核心疑問，再引出下方的化學原理與互動實驗。
</div>
```

- Use `border-amber-400 bg-amber-50/60` (or `border-teal-400 bg-teal-50/50` / `border-emerald-400 bg-emerald-50/50` / `border-rose-400 bg-rose-50/50`) with matching `dark:` variants to fit the section's semantic tone.
- **No Textbook Mapping in UI**: Never include textbook page numbers, figure/table numbers (`Figure 1.4`, `Table 1.2`), textbook sub-section codes (`1.2`), or textbook/author citations in eyebrow headers, subtitles, flashcards, or body copy. Write all titles and explanations so a beginner who has never touched a textbook can understand them directly.

---

## Registration Checklist

### 1. `data/chapters.ts`
Update the chapter entry in `CHAPTERS`:

```ts
{
  number: 1,
  part: 'Part I: 巨觀化學與計量基礎 (Foundations & Stoichiometry)',
  titleZh: '緒論：物質、能量與測量',
  titleEn: 'Introduction: Matter, Energy, and Measurement',
  description: '...',
  status: 'available',
  estimatedMinutes: 35, // scale with chapter length and section count
  interactiveCount: <N_SECTIONS> // match actual component count; do not default to 6
}
```

### 2. `nuxt.config.ts`
Add the new route to `nitro.prerender.routes`:

```ts
nitro: {
  prerender: {
    routes: ['/', '/chapters/1']
  }
}
```
