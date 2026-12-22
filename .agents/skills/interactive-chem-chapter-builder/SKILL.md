---
name: interactive-chem-chapter-builder
description: >-
  Converts a chapter PDF from "Textbook By chapters/" directly into this
  repository's quick-review multi-page interactive Nuxt 3 + Nuxt UI v3 chemistry
  site: a chapter Table of Contents directory (/chapters/<N>), standalone
  two-page concept modules (Page 1: interactive chemistry lab/SVG simulation;
  Page 2: 3 MCQs + flashcards + application problems), and a comprehensive
  chapter review page (/chapters/<N>/review with 10 cross-concept MCQs), with
  Traditional Chinese UI + English chemistry terms, mobile-first layout, dark
  mode, Vitest tests, and localStorage progress. Pauses after textbook analysis
  for user approval of the concept breakdown and interactive design before
  writing code. Use when the user asks to convert, build, or add a chemistry
  textbook chapter to this interactive chemistry site.
---

# Interactive Chem Chapter Builder (Quick-Review Multi-Page Layout)

## Overview

End-to-end workflow for transforming any chapter PDF in `Textbook By chapters/` directly into a complete, tested, responsive (mobile-first), dark-mode-ready, static-prerendered **Nuxt 3 + Nuxt UI v3 + Tailwind CSS v4** interactive chemistry chapter using this repository's **quick-review multi-page architecture**:

1. **Chapter Directory (TOC)**: `/chapters/<N>` (`pages/chapters/<N>/index.vue`) using `<ChapterTocShell>`
2. **Standalone Two-Page Concept Modules** using `<ConceptPageShell>`:
   - **Page 1 — Interactive Lesson / Lab**: `/chapters/<N>/<slug>` (`pages/chapters/<N>/[concept]/index.vue`) with a focused interactive chemistry lab/SVG simulator
   - **Page 2 — Concept Practice**: `/chapters/<N>/<slug>/practice` (`pages/chapters/<N>/[concept]/practice.vue`) with **3 multiple-choice questions**, matching flashcards, and calculation/experimental-design problem(s)
3. **Comprehensive Chapter Review**: `/chapters/<N>/review` (`pages/chapters/<N>/review.vue`) with a **10-question cross-concept mixed quiz**, all chapter flashcards, all application problems, and quick-jump concept status chips.

> [!IMPORTANT]
> **Self-Contained Beginner-First Principle (Zero-Textbook-Prerequisite & No Textbook References in UI)**:
> Always design every chapter for a **complete beginner who has NEVER heard of or read the textbook**. The site is a standalone interactive general chemistry course, NOT a companion workbook. Every concept lab must introduce its own background story, everyday phenomenon, real-world dilemma, and core definitions directly on the page before asking the learner to manipulate sliders, molecular models, charts, or quizzes. **Do NOT expose textbook section codes (`1.2`, `3.5`), figure/table numbers (`Figure 1.4`, `Table 1.2`), page numbers, or textbook/author citations (`Brown`, `LeMay`, `Chemistry: The Central Science`) in the rendered UI**—present everything naturally as self-contained chemistry topics.

See [Chapter Architecture & Conventions](./references/chapter-architecture.md) for exact file paths, route templates, `ChapterConceptMap` schema, narrative callout patterns, Nuxt UI v3 component mapping, semantic color tokens, dark mode / SVG rules, and `useLearningProgress` integration.

## Dependencies

- No external skills or APIs required.
- Uses built-in file reading/editing tools (`read_file`, `write_file`, `edit_file`) and `run_command` with **`pnpm`** (never `npm` or `npx`).
- This repo runs `@nuxt/ui@^3` on Nuxt 3 with Tailwind CSS v4. Consult installed `@nuxt/ui` v3 APIs if checking exact props/slots.

## Quick Start

When the user asks, for example: *"幫我把 Chapter 20 轉成互動式教學"* or *"Build Chapter 21 from the textbook PDF"*:

1. Read `Textbook By chapters/chapter <N>.pdf`.
2. Present the structured **concept breakdown & interactive design proposal** and **wait for user confirmation**.
3. Implement chemistry math/logic + Vitest tests (`utils/ch<NN>Chem.ts`, `tests/ch<NN>Chem.test.ts`), chapter concept manifest + integrity tests (`data/chapterConcepts/ch<NN>.ts`, `tests/ch<NN>Concepts.test.ts`), interactive concept components (`components/chapters/ch<NN>/concepts/*.vue`), the 4 chapter route files (`pages/chapters/<N>/*`), and registration in `data/chapters.ts` + `nuxt.config.ts`.
4. Verify with `pnpm test`, `pnpm typecheck`, and `pnpm generate`, then commit locally.

## Workflow

### Step 1. Inspect Textbook PDF

- Locate `Textbook By chapters/chapter <N>.pdf` (if not found, list `Textbook By chapters/` to confirm the exact filename and report if missing).
- Read the PDF thoroughly and extract:
  - Chapter number, Part, English title, and Traditional Chinese title.
  - Opening phenomenon / real-world hook.
  - All major sections and key Figures / Tables.
  - Quantitative formulas, constants, SI units, significant figures, chemical equations, and edge cases.
  - In-chapter **Go Figure**, **Sample Exercises & Practice Exercises**, **Self-Assessment Exercises**, **A Closer Look**, **Chemistry Put to Work**, **Chemistry and Life**, and **Strategies for Success** boxes.
  - End-of-chapter **Chapter Summary and Key Terms**, **Learning Outcomes**, **Key Equations**, **Visualizing Concepts**, **Exercises**, **Integrative Exercises**, and **Design an Experiment** problems.

### Step 2. Propose Concept Breakdown & Interactive Design & PAUSE (Mandatory Gate)

> [!IMPORTANT]
> **NEVER write code or modify project files before the user confirms the proposal.**

Present a concise, structured proposal in Traditional Chinese covering:
1. **Thematic Concept Groups**: 2–4 groups with `teal` / `amber` / `emerald` accents.
2. **Individual Concept Modules**: ordered list with `slug` (e.g., `c1-redox-balancing`), `badge` (e.g., `20-1`), Zh/En title, the **self-contained background story / everyday phenomenon hook（背景故事／情境導引）** opening each concept, and the concrete interactive simulator/SVG/explorer planned for Page 1 so **every concept's Page 1 is genuinely interactive**:
   - **Quantitative / Physical Chemistry**: sliders + dynamic SVG plots (heating curves, Maxwell-Boltzmann distributions, titration curves, kinetics curves, enthalpy/activation-energy diagrams, Nernst/cell-potential plots, radioactive decay curves).
   - **Stoichiometry & Calculations**: step-by-step dimensional analysis builders, half-reaction redox balancers, limiting-reactant particle-box visualizers, ICE-table equilibrium solvers, electrolysis Faraday calculators.
   - **Molecular / Structural / Descriptive Chemistry**: interactive SVG molecular/orbital/crystal/coordination models, VSEPR geometry & polarity explorers, Lewis structure steppers, crystal-field splitting (`Δo`) & color/spin simulators, periodic/functional-group explorers.
   - **Flexible Concept Count**: decompose based on the chapter's actual conceptual density (typically **5–12 concepts**)—do NOT force a fixed count. Each distinct mechanism, law, or major application should get its own focused concept module when combining them would overcrowd a single page.
3. **Assessment Plan**: per-concept flashcards (≥ 2 per concept), **exactly 3 MCQs per concept**, ≥ 1 self-contained calculation/experimental-design problem per concept, and **10 cross-concept MCQs** for `/chapters/<N>/review`.
4. **Planned File List**: `utils/ch<NN>Chem.ts`, `tests/ch<NN>Chem.test.ts`, `data/chapterConcepts/ch<NN>.ts`, `tests/ch<NN>Concepts.test.ts`, `components/chapters/ch<NN>/concepts/*.vue`, and `pages/chapters/<N>/*`.

Wait for explicit user approval or adjustments before proceeding to Step 3.

### Step 3. Core Chemistry Logic & Unit Tests

- Extract deterministic chemical calculations (unit conversions, stoichiometry, electrochemistry/Nernst/Faraday, nuclear decay/binding energy, crystal field stabilization energy, SVG coordinate helpers) into pure TypeScript functions under `utils/ch<NN>Chem.ts` (zero-padded 2-digit chapter number, e.g., `ch20Chem.ts`).
- Use **relative imports only** inside `utils/` if importing shared types, so Vitest resolves them cleanly without Nuxt `~/` aliases.
- Write Vitest unit tests in `tests/ch<NN>Chem.test.ts` verifying every key textbook numerical example, Sample Exercise, and boundary condition.
- Run `pnpm test` and confirm all chemistry logic tests pass before building UI components.

### Step 4. Author Chapter Concept Manifest & Integrity Tests

Create `data/chapterConcepts/ch<NN>.ts` exporting `CH<NN>_CONCEPT_MAP: ChapterConceptMap`:
- **Relative imports only** (`import type { ChapterConceptMap } from './types'`), because both Vitest and `nuxt.config.ts` import this module directly without Nuxt's `~/` alias.
- Fill `chapterNumber`, `chapterKey` (`ch<NN>`), `partLabel`, `titleZh`, `subtitleEn`, and `introStory` (concise beginner-friendly everyday chemistry framing with zero textbook page/figure/section numbers or author citations).
- `groups`: 2–4 thematic groups with `color: 'teal' | 'amber' | 'emerald'`.
- `concepts`: ordered list of `ChapterConceptMeta`:
  - `slug`: short kebab-case identifier (e.g., `c1-redox-balancing`, `c2-voltaic-cells`).
  - `badge`: e.g., `20-1`, `20-2`, …
  - `learnSectionId`: `ch<NN>-c<k>-learn`, `practiceSectionId`: `ch<NN>-c<k>-practice`.
  - `flashcards`: ≥ 2 key chemistry terms per concept (`id`, `termZh`, `termEn`, `definition`, `example`) with clean chemical formulas (`H₂O`, `CO₂`, `SO₄²⁻`, `E°cell`) and everyday examples—no textbook page citations.
  - `quizQuestions`: **exactly 3 MCQs per concept** with globally unique IDs within the chapter (`c1-q1`, `c1-q2`, `c1-q3`, …), 4 options (`a`–`d`), valid `correctId`, and clear Traditional Chinese explanations.
  - `problems`: ≥ 1 self-contained calculation or experimental-design problem per concept (all required constants/data stated inline) with step-by-step `solution: string[]`.
- `reviewSectionId`: `ch<NN>-review`.
- `reviewQuizQuestions`: **exactly 10 cross-concept comprehensive MCQs** (`rev-q1` … `rev-q10`, distinct from all concept quiz IDs) covering the entire chapter.

Create `tests/ch<NN>Concepts.test.ts` (following `tests/ch19Concepts.test.ts`) to verify:
- Concept count, valid `groupId`s, unique slugs, ≥ 2 flashcards and ≥ 1 problem per concept, and `concepts.length * 2 + 1` unique section IDs.
- Exactly 3 MCQs per concept, 10 review MCQs, 4 options per MCQ, valid `correctId`s, and globally unique question IDs across concepts and review.
- `getConceptBySlug`, `getAdjacentConcepts`, `getAllChapterFlashcards`, `getAllChapterProblems`, `countAnsweredQuizQuestions`, `countCorrectQuizAnswers`, and `computeChapterConceptProgress`.

### Step 5. Build Interactive Concept Lesson Components

Create one focused Vue component per concept under `components/chapters/ch<NN>/concepts/*.vue`, following [references/chapter-architecture.md](./references/chapter-architecture.md) strictly:
- **Interaction & Progress**: Emit `defineEmits<{ (e: 'complete'): void }>()` on meaningful user interaction; import all calculations/SVG helpers from `~/utils/ch<NN>Chem`.
- **Self-Contained Storytelling (Beginner-First, No Textbook References in UI)**:
  - Open each lab with a concise **背景故事／情境故事** narrative box (2–4 sentences) setting an everyday phenomenon or lab dilemma and posing the core chemical question *before* showing controls or diagrams.
  - Explain prerequisite terms inline in plain language when first used.
  - Never display textbook page numbers, figure/table numbers (`Figure 1.4`, `Table 1.2`), textbook sub-section codes (`1.2`), or textbook/author names anywhere in the rendered UI.
- **Language & Chemical Notation**:
  - Traditional Chinese (繁體中文) UI and explanations, pairing key chemistry terms with English in parentheses, e.g., `標準還原電位（Standard Reduction Potential）`.
  - Format chemical formulas cleanly with subscripts/superscripts (`<sub>`/`<sup>` or Unicode `H₂O`, `CO₂`, `Fe³⁺`, `ΔG°`) and clear reaction arrows (`→`, `⇌`).
- **Nuxt UI v3 + SVG Diagrams**:
  - Use Nuxt UI v3 components (`UButton`, `UBadge`, `USlider`, `UTabs`, `UAccordion`, `UAlert`, `UTooltip`, `UProgress`, `UIcon`) and local `i-lucide-*` icons.
  - Include a **"重設預設值"** `<UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs">` in customizable labs.
  - Keep custom interactive SVGs responsive (`viewBox`, `w-full h-auto max-w-full select-none`, labeled axes with units, SVG text `>= 10px` and preferably `11px`–`12px`, never `text-[8px]`/`text-[9px]`).
- **Responsive Design (Mobile-First)**:
  - Outer section padding `p-4 sm:p-6` or `p-4 sm:p-6 lg:p-8` (never bare `p-6 sm:p-8`); stack header + action button with `flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3`.
  - Stack multi-column labs vertically on small screens (`grid-cols-1 lg:grid-cols-2` or `grid-cols-1 lg:grid-cols-12`); never use unprefixed `grid-cols-3` or higher; reserve unprefixed `grid-cols-2` strictly for compact numeric KPI pairs.
  - Add `min-w-0` on flex/grid children holding charts/tables/long text; wrap every `<table>` in `<div class="w-full overflow-x-auto">`; wrap button groups in `flex flex-wrap gap-2`; avoid hardcoded pixel widths (`w-[...px]`).
- **Dark Mode Support**:
  - Pair all light-mode surfaces, borders, and text with `dark:` warm `stone` tokens (`bg-white dark:bg-stone-900`, `border-stone-200 dark:border-stone-800`, `text-slate-900 dark:text-stone-100`, `text-slate-600 dark:text-stone-400`) and low-opacity dark callout fills (`dark:bg-teal-950/35`, `dark:bg-amber-950/30`).
  - Use `var(--chem-svg-*)` CSS variables from `assets/css/main.css` in SVGs instead of hardcoded light-only hex colors, and pair `fill-slate-*` with `dark:fill-stone-*`.

### Step 6. Create the 4 Chapter Route Files

> [!CAUTION]
> If a legacy `pages/chapters/<N>.vue` file exists, **MUST delete it** when creating `pages/chapters/<N>/index.vue` (keeping both breaks Nuxt child routing).

Create these 4 files under `pages/chapters/<N>/` (following `pages/chapters/19/*` as the canonical template):
1. `pages/chapters/<N>/index.vue` — renders `<ChapterTocShell :concept-map="CH<NN>_CONCEPT_MAP" />`.
2. `pages/chapters/<N>/[concept]/index.vue` — maps each `slug` to its concept lesson component, wraps in `<ConceptPageShell :concept-map="CH<NN>_CONCEPT_MAP" :concept="concept" page="learn">`, throws 404 via `createError` for unknown slugs, and renders the Quick Completion Bar (`標記教學已完成`).
3. `pages/chapters/<N>/[concept]/practice.vue` — wraps in `<ConceptPageShell ... page="practice">` with `<AssessmentQuickCheckQuiz>` (marks `practiceSectionId` complete on finishing all 3 questions), `<AssessmentFlashcardDeck>`, and `<AssessmentProblemsAccordion>`.
4. `pages/chapters/<N>/review.vue` — renders the chapter review banner, quick-jump concept status strip, `<AssessmentQuickCheckQuiz>` with `reviewQuizQuestions` (marks `reviewSectionId` complete), `<AssessmentFlashcardDeck>` with `getAllChapterFlashcards`, `<AssessmentProblemsAccordion>` with `getAllChapterProblems`, and bottom navigation back to `/chapters/<N>` and forward to `/chapters/<N+1>` (if available) or `/`.

### Step 7. Register Chapter & Prerender Routes

1. **`data/chapters.ts`**:
   - Update Chapter `<N>`: set `status: 'available'`, refine `description` if needed, set `estimatedMinutes` appropriately, set `interactiveCount` to `CH<NN>_CONCEPT_MAP.concepts.length`, and set `totalProgressUnits` to `CH<NN>_CONCEPT_MAP.concepts.length * 2 + 1`.
2. **`nuxt.config.ts`**:
   - Import `CH<NN>_CONCEPT_MAP` from `./data/chapterConcepts/ch<NN>` and append it to `refactoredConceptMaps` (which automatically adds `/chapters/<N>`, every `/chapters/<N>/<slug>`, `/chapters/<N>/<slug>/practice`, and `/chapters/<N>/review` to `nitro.prerender.routes`).

### Step 8. Automated Verification & Local Commit (Strict Gate)

Run all three verification commands using **`pnpm`** (never `npm` or `npx`):

```powershell
pnpm test
pnpm typecheck
pnpm generate
```

- All existing and new Vitest tests (`ch<NN>Chem.test.ts`, `ch<NN>Concepts.test.ts`, etc.) must pass.
- `pnpm typecheck` must exit with code 0.
- `pnpm generate` must prerender `/`, `/chapters/<N>`, all concept learn/practice routes, and `/chapters/<N>/review` cleanly.
  - **Windows Sandbox Note**: If `pnpm generate` fails with a transient `EPERM: operation not permitted, mkdir ...`, retry the exact command up to twice before treating it as a real error.
- **Mobile & Dark-Mode Self-Check**: Verify all new components under `components/chapters/ch<NN>/concepts/` have no unprefixed `grid-cols-3+`, no fixed pixel widths (`w-[...px]`), no unwrapped `<table>` elements, no `< 10px` SVG text (`text-[8px]`/`text-[9px]`), proper `p-4 sm:p-6` padding, and `dark:` / `var(--chem-svg-*)` dark-mode coverage.
- Only after all checks succeed, stage only the chapter's related files (never `Textbook By chapters/`) and create a local `git commit` using Conventional Commits (e.g., `feat(ch<NN>): add Chapter <N> interactive quick-review module`). Do **not** run `git push` unless explicitly requested.

## Common Pitfalls to Avoid

1. **Skipping the Step 2 confirmation gate**: Always pause after analyzing the PDF so the user can approve or adjust the concept breakdown and interactive labs before any code is written.
2. **Using `npm` or `npx` instead of `pnpm`**: Always use `pnpm` for all commands in this repository.
3. **Using `~/` alias inside `data/chapterConcepts/*` or `utils/*`**: Vitest and `nuxt.config.ts` do not resolve Nuxt's `~/` alias in plain data/utility modules—always use relative imports (`./types`, `../assessments/types`).
4. **Forgetting `totalProgressUnits` in `data/chapters.ts` or `refactoredConceptMaps` in `nuxt.config.ts`**: Leaving out `totalProgressUnits` breaks home-page progress math (`concepts.length * 2 + 1`); leaving out `nuxt.config.ts` causes `pnpm generate` to skip dynamic `[concept]` routes.
5. **Reusing quiz question IDs across concept practice and comprehensive review**: Keep concept IDs (`c<k>-q1..3`) distinct from review IDs (`rev-q1..10`) so `useLearningProgress` stores answers independently.
6. **Hardcoding numbers in Vue templates instead of tested utilities**: Always keep chemistry formulas and numerical examples in `utils/ch<NN>Chem.ts` with Vitest coverage so SVG diagrams and summary tables never drift out of sync.
7. **Assuming the learner has read the textbook or exposing textbook mappings**: Never jump straight into formulas without a self-contained background story, and never display textbook page numbers, figure/table numbers (`Figure 1.4`, `Table 1.2`), section codes (`1.2`), or textbook/author names in the rendered UI.
8. **Using Nuxt UI v4-only APIs or non-chemistry CSS tokens**: Stick to `@nuxt/ui@^3` components, `teal`/`amber`/`emerald` group accents, and `var(--chem-svg-*)` SVG tokens.
9. **Desktop-only layouts or light-mode-only styling**: Never use unprefixed `grid-cols-3+`, bare `p-6 sm:p-8`, fixed pixel widths, `< 10px` SVG labels, unwrapped tables, or bare `bg-white`/`text-slate-900`/hardcoded SVG hex colors without `dark:` variants and `var(--chem-svg-*)`.
10. **Building an intermediate monolithic `pages/chapters/<N>.vue`**: Always generate directly into the 4-file quick-review structure under `pages/chapters/<N>/`. If a legacy `pages/chapters/<N>.vue` exists, delete it.
