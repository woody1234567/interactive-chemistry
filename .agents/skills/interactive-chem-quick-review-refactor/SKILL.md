---
name: interactive-chem-quick-review-refactor
description: >-
  Refactors or builds any chapter of this interactive general chemistry Nuxt 3 +
  Nuxt UI v3 site into the quick-review multi-page layout: a chapter Table of
  Contents directory (/chapters/<N>), standalone two-page concept modules
  (Page 1: interactive chemistry lab/lesson; Page 2: 3 MCQs + flashcards +
  application problem), and a comprehensive chapter review page
  (/chapters/<N>/review). Use when the user asks to apply the quick-review
  layout, split a chemistry chapter into concept pages, or refactor Chapters
  1–24 into the directory + concept + review structure.
---

# Interactive Chem Quick-Review Layout Skill

## Overview

Standardizes how chapters in this **Interactive General Chemistry (互動式普通化學)** repository (`Nuxt 3 + Nuxt UI v3 + Tailwind CSS v4`) are structured for **fast, focused concept review (快速複習)**:

1. **Chapter Directory (TOC)**: `/chapters/<N>` (`pages/chapters/<N>/index.vue`) using `<ChapterTocShell>`
2. **Standalone Concept Pages** (two pages per concept) using `<ConceptPageShell>`:
   - **Page 1 — Interactive Lesson / Lab**: `/chapters/<N>/<slug>` (`pages/chapters/<N>/[concept]/index.vue`)
   - **Page 2 — Concept Practice**: `/chapters/<N>/<slug>/practice` (`pages/chapters/<N>/[concept]/practice.vue`) with **3 multiple-choice questions**, matching flashcards, and calculation/experimental-design problem(s)
3. **Comprehensive Review Page**: `/chapters/<N>/review` (`pages/chapters/<N>/review.vue`) with a **10-question cross-concept mixed quiz**, all chapter flashcards, all application problems, and quick-jump concept status chips.

## Canonical Target Architecture

Once bootstrapped (see Step 0), these files define the quick-review architecture across the repo:

- Types & helpers: `data/chapterConcepts/types.ts`, `utils/chapterConcepts.ts`
- Existing assessment types (reused): `data/assessments/types.ts` (`AssessmentFlashcard`, `AssessmentQuizQuestion`, `AssessmentProblem`)
- Chapter concept manifest: `data/chapterConcepts/ch<NN>.ts` (e.g., `ch01.ts`)
- Shared shells: `components/ChapterTocShell.vue`, `components/ConceptPageShell.vue`
- Modular assessment widgets: `components/assessment/QuickCheckQuiz.vue`, `components/assessment/FlashcardDeck.vue`, `components/assessment/ProblemsAccordion.vue` (while keeping `components/ChapterAssessment.vue` backward-compatible for chapters not yet refactored)
- Chapter routes: `pages/chapters/<N>/index.vue`, `pages/chapters/<N>/[concept]/index.vue`, `pages/chapters/<N>/[concept]/practice.vue`, `pages/chapters/<N>/review.vue`
- Concept lesson components: `components/chapters/ch<NN>/concepts/*.vue` (or existing atomic components under `components/chapters/ch<NN>/`)
- Integrity tests: `tests/chapterConcepts.test.ts` (or `tests/ch<NN>Concepts.test.ts`)

## Workflow

### Step 0. One-Time Shared Infrastructure Check (First Chapter Only)

Before refactoring the very first chapter in this repository, check whether the shared quick-review infrastructure already exists. If missing, plan to create it (after Step 2 approval) alongside the first refactored chapter:

1. **`data/chapterConcepts/types.ts`**:
   - Import `AssessmentFlashcard`, `AssessmentQuizQuestion`, `AssessmentProblem` from `../assessments/types` (**relative import only**).
   - Define `ConceptGroupColor = 'teal' | 'amber' | 'emerald'` (matching `interactive-chemistry`'s `app.config.ts` palette), `ConceptGroup`, `ChapterConceptMeta`, and `ChapterConceptMap`.
2. **`utils/chapterConcepts.ts`**:
   - Use **relative imports only** (`../data/chapterConcepts/types`).
   - Export pure, Vitest-tested helpers: `getConceptBySlug`, `getAdjacentConcepts`, `getAllConceptSectionIds`, `getAllChapterFlashcards`, `getAllChapterProblems`, `countAnsweredQuizQuestions`, `countCorrectQuizAnswers`, and `computeChapterConceptProgress`.
3. **Shared Shells & Assessment Widgets** (using Nuxt UI v3 + `teal` primary / `stone` dark-mode tokens + `useLearningProgress`):
   - `components/ChapterTocShell.vue`: chapter banner (`from-teal-950 via-slate-900 to-teal-900`), overall progress bar, reset progress button + `useToast()`, grouped concept cards (each linking to `/chapters/<N>/<slug>` and `/chapters/<N>/<slug>/practice`), and a CTA card linking to `/chapters/<N>/review`.
   - `components/ConceptPageShell.vue`: sticky top navigation bar with "第 N 章目錄" link and 2-page stepper (`1. 互動教學` / `2. 概念練習`), compact concept header, and bottom prev/next concept navigation.
   - Modular assessment sub-components (`components/assessment/QuickCheckQuiz.vue`, `components/assessment/FlashcardDeck.vue`, `components/assessment/ProblemsAccordion.vue`) extracted from or aligned with `components/ChapterAssessment.vue`, while keeping `components/ChapterAssessment.vue` working seamlessly for chapters not yet migrated.
4. **`data/chapters.ts` & `pages/index.vue`**:
   - Add optional `totalProgressUnits?: number` to `ChapterMeta` in `data/chapters.ts`.
   - Update `pages/index.vue` to pass `ch.totalProgressUnits ?? ch.interactiveCount ?? 6` into `getCompletionRate(...)` so refactored chapters (`concepts.length * 2 + 1` units) and legacy chapters both display accurate completion percentages.

If these files already exist, skip Step 0 and follow the canonical implementation of the already-refactored chapter(s).

### Step 1. Inspect the Target Chapter

Read the existing chapter files before planning:
- `pages/chapters/<N>.vue`
- `components/chapters/ch<NN>/*.vue`
- `utils/ch<NN>Chem.ts`
- `data/assessments/ch<NN>.ts`
- `data/chapters.ts` (Chapter `<N>` entry)

Identify:
- Existing interactive chemistry labs, SVG diagrams (molecular models, particle boxes, phase/energy/titration/kinetics curves), and background stories
- Existing flashcards, Quick Check MCQs, and calculation/experimental-design problems in `data/assessments/ch<NN>.ts`
- Natural conceptual groupings (typically **2–4 groups** with `teal` / `amber` / `emerald` accents) and atomic concepts (typically **5–12 concepts**, matching the chapter's natural chemical units rather than forcing a fixed count)

### Step 2. Propose Concept Breakdown & PAUSE (Mandatory Gate)

> [!IMPORTANT]
> **NEVER edit or delete chapter files before the user confirms the concept breakdown.**

Present a concise proposal in Traditional Chinese containing:
1. Whether Step 0 shared infrastructure needs to be created (first-time setup) or already exists.
2. Proposed **concept groups** (`teal` / `amber` / `emerald`) and **individual concept list** (`slug`, `badge`, Zh/En title, which existing interactive lab moves to Page 1, or how a dense component will be split).
3. Any concept that currently lacks an interactive widget, with a concrete proposal for a lightweight interactive simulator/explorer so **every concept's Page 1 is genuinely interactive**.
4. Question plan: how existing flashcards, MCQs, and problems from `data/assessments/ch<NN>.ts` map to each concept, and how each concept will be topped up to **3 MCQs** + **10 cross-concept review MCQs** on `/chapters/<N>/review`.

Wait for explicit user approval before writing code.

### Step 3. Create the Chapter Concept Manifest (`data/chapterConcepts/ch<NN>.ts`)

Export `CH<NN>_CONCEPT_MAP: ChapterConceptMap` with:
- **Relative imports only** inside `data/chapterConcepts/*` and `utils/chapterConcepts.ts` (e.g., `import type { ChapterConceptMap } from './types'`), so both Nuxt and Vitest resolve them without alias errors.
- `chapterNumber`, `chapterKey` (`ch<NN>`), `partLabel`, `titleZh`, `subtitleEn`, and `introStory` (concise beginner-friendly everyday chemistry framing without textbook page/figure/section numbers or author names).
- `groups`: 2–4 thematic groups with `color: 'teal' | 'amber' | 'emerald'`.
- `concepts`: ordered list of `ChapterConceptMeta`:
  - `slug`: short kebab-case identifier (e.g., `c1-matter-classification`, `c2-units-density`).
  - `learnSectionId`: `ch<NN>-<slug>-learn` (or `ch<NN>-c<k>-learn`), `practiceSectionId`: `ch<NN>-<slug>-practice`.
  - `flashcards`: key chemistry terms belonging to this concept (Traditional Chinese + English terms, clean chemical formulas like `H₂O`, `CO₂`, `SO₄²⁻`, plain-language definitions, everyday examples, no textbook page citations).
  - `quizQuestions`: **exactly 3 MCQs per concept** with globally unique IDs within the chapter (e.g., `c1-q1`, `c1-q2`, `c1-q3`), 4 options (`a`–`d`), valid `correctId`, and clear Traditional Chinese explanations.
  - `problems`: at least 1 self-contained calculation or experimental-design problem (with all necessary constants/data stated inline) and step-by-step `solution: string[]`.
- `reviewSectionId`: `ch<NN>-review`.
- `reviewQuizQuestions`: **10 cross-concept comprehensive MCQs** (`rev-q1` … `rev-q10`, unique from all concept quiz IDs) covering the entire chapter.

### Step 4. Prepare Interactive Lesson Components (`components/chapters/ch<NN>/concepts/`)

- Place one focused Vue component per concept under `components/chapters/ch<NN>/concepts/` (migrating/refactoring existing atomic labs or splitting overly dense labs).
- Each component must:
  - Emit `@complete` on meaningful user interaction.
  - Preserve all existing math/chemistry imports from `~/utils/ch<NN>Chem`.
  - Follow **beginner-first self-contained storytelling** (open with a concise 背景故事／情境故事 box; **no** textbook page numbers, figure/table numbers like `Figure 1.4` / `Table 1.2`, textbook section codes like `1.2`, or author/textbook names in UI).
  - Format chemical formulas cleanly with proper subscripts/superscripts (`H₂O`, `CO₂`, `SO₄²⁻`, `ΔH°`) and reaction arrows (`→`, `⇌`).
  - Maintain **mobile-first responsiveness** (`p-4 sm:p-6` or `p-4 sm:p-6 lg:p-8`, no unprefixed `grid-cols-3+`, `min-w-0`, wrapped `<div class="w-full overflow-x-auto">` tables, legible SVG labels `>= 10px`).
  - Maintain **full dark mode support** (`dark:bg-stone-900`, `dark:border-stone-800`, `dark:text-stone-100`, `var(--chem-svg-*)` tokens in SVGs).
  - Use Nuxt UI v3 components (`@nuxt/ui@^3` on Nuxt 3) and `i-lucide-*` icons.
- Once all concept components are wired up and verified not referenced elsewhere, delete superseded monolithic components in `components/chapters/ch<NN>/` and (if no longer referenced) `data/assessments/ch<NN>.ts`.

### Step 5. Create the 4 Chapter Route Files & Remove Old Monolithic Page

> [!CAUTION]
> **MUST delete `pages/chapters/<N>.vue`** when creating `pages/chapters/<N>/index.vue`. In Nuxt file-based routing, keeping both turns `<N>.vue` into a parent layout wrapper and breaks child routes.

Create:
1. `pages/chapters/<N>/index.vue` — renders `<ChapterTocShell :concept-map="CH<NN>_CONCEPT_MAP" />`.
2. `pages/chapters/<N>/[concept]/index.vue` — maps each `slug` to its concept lesson component, wraps it in `<ConceptPageShell :concept-map="CH<NN>_CONCEPT_MAP" :concept="concept" page="learn">`, includes a fallback 404 via `createError`, and shows the quick completion bar (`標記教學已完成`).
3. `pages/chapters/<N>/[concept]/practice.vue` — wraps in `<ConceptPageShell ... page="practice">`, rendering:
   - `<AssessmentQuickCheckQuiz>` (marks `practiceSectionId` complete once all 3 questions are answered)
   - `<AssessmentFlashcardDeck>`
   - `<AssessmentProblemsAccordion>`
4. `pages/chapters/<N>/review.vue` — renders the chapter review banner, quick-jump concept status strip, comprehensive review section (with `getAllChapterFlashcards`, `reviewQuizQuestions`, `getAllChapterProblems`, marking `reviewSectionId` complete), and bottom navigation back to `/chapters/<N>` and forward to `/chapters/<N+1>` (if `<N> < 24` and Chapter `<N+1>` is available).

### Step 6. Update Metadata, Prerender Routes & Unit Tests

1. **`data/chapters.ts`**:
   - Update Chapter `<N>`'s `description` (if needed), set `status: 'available'`, set `interactiveCount` to `CH<NN>_CONCEPT_MAP.concepts.length`, and set `totalProgressUnits` to `concepts.length * 2 + 1` (so `pages/index.vue` computes progress accurately).
2. **`nuxt.config.ts`**:
   - Import `CH<NN>_CONCEPT_MAP` (using relative path `./data/chapterConcepts/ch<NN>`) and add `/chapters/<N>`, all `/chapters/<N>/<slug>`, `/chapters/<N>/<slug>/practice`, and `/chapters/<N>/review` routes to `nitro.prerender.routes`.
3. **Unit Tests (`tests/chapterConcepts.test.ts` or `tests/ch<NN>Concepts.test.ts`)**:
   - Verify concept count, unique slugs, unique section IDs (`concepts.length * 2 + 1`).
   - Verify **every concept has exactly 3 MCQs**, `reviewQuizQuestions` has **10 MCQs**, all question IDs are unique across concepts and review, and every `correctId` exists in its `options`.
   - Verify `getConceptBySlug`, `getAdjacentConcepts`, `getAllChapterFlashcards`, `getAllChapterProblems`, and `computeChapterConceptProgress`.

### Step 7. Verify & Commit Locally

Run all checks using **`pnpm`** (never `npm` or `npx`):

```powershell
pnpm test
pnpm typecheck
pnpm generate
```

- All Vitest suites must pass.
- `pnpm typecheck` must exit with code 0.
- `pnpm generate` must prerender `/`, `/chapters/<N>`, all concept learn/practice routes, and `/chapters/<N>/review` cleanly.
  - **Windows Sandbox Note**: If `pnpm generate` fails with a transient `EPERM: operation not permitted, mkdir ...`, retry the exact command up to twice before treating it as a real error.
- After verification, commit all related files locally on the current branch using Conventional Commits (e.g., `feat(ch<NN>): refactor Chapter <N> into quick-review concept pages`), without pushing unless the user asks.

## Common Pitfalls to Avoid

1. **Leaving `pages/chapters/<N>.vue` behind**: Always delete it when switching to `pages/chapters/<N>/index.vue`.
2. **Using `~/` alias inside `data/chapterConcepts/*` or `utils/chapterConcepts.ts`**: Vitest (and `nuxt.config.ts`) does not resolve Nuxt's `~/` alias in plain utility/data modules—use relative imports (`./types`, `../assessments/types`).
3. **Forgetting `totalProgressUnits` in `data/chapters.ts`**: Without it, `pages/index.vue` divides `completedSections.length` by `interactiveCount` instead of `concepts.length * 2 + 1`.
4. **Forgetting `nuxt.config.ts` prerender routes**: Dynamic `[concept]` routes are not automatically crawled during `pnpm generate` unless explicitly added to `nitro.prerender.routes`.
5. **Reusing quiz question IDs across concept practice and comprehensive review**: Keep concept IDs (`c<k>-q1..3`) distinct from review IDs (`rev-q1..10`) so `useLearningProgress` stores answers independently.
6. **Using economics-specific tokens or Nuxt UI v4-only APIs**: Always use `var(--chem-svg-*)` (not `--econ-svg-*`), `teal`/`amber`/`emerald` group accents, `utils/ch<NN>Chem.ts`, and `@nuxt/ui@^3` components.
7. **Breaking un-migrated chapters**: Keep `ChapterPageShell.vue` and `ChapterAssessment.vue` intact while chapters are being migrated incrementally.
