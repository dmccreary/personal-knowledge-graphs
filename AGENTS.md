# AI Agent Instructions — Personal Knowledge Graphs

Welcome, Agent. You have been asked to generate, edit, or validate content for
the **Personal Knowledge Graphs** intelligent textbook.

This file is the entry point for *every* coding agent working in this repo.
`CLAUDE.md` contains only `@AGENTS.md`, so Claude Code, Codex, Cursor, and any
other agent that looks for `AGENTS.md` all read the same instructions. Keep the
rules here — never fork them into `CLAUDE.md`.

These rules ride **on top of** the author's global agent rules
(`~/.claude/CLAUDE.md` for Claude Code). Where the two disagree, the global
rules win.

## Read this before generating content

Before you write or edit any student-facing markdown — chapters, quizzes, FAQ
entries, glossary prose, lesson plans — you **MUST** read and follow:

```
CONTENT-GENERATION-GUIDE.md
```

It defines the concept-depth and word-count targets, the anti-padding and
writing-style rules, the MicroSim expectations, and the Markdown formatting
rules for this book. Content that ignores it produces broken layouts and an
inconsistent student experience.

Instructor-facing content, such as teacher or instructor guides, does not use
the mascot described in that guide.

## Project facts

| | |
|---|---|
| Book title | Personal Knowledge Graphs |
| Published site | https://dmccreary.github.io/personal-knowledge-graphs/ |
| Repository | https://github.com/dmccreary/personal-knowledge-graphs |
| Site generator | Zensical (reads `mkdocs.yml`, Material look via `variant: classic`) |
| Deploy | GitHub Actions, `.github/workflows/docs.yml`, on every push to `master` |

Where things live:

```
mkdocs.yml                  site config and nav (the single source of nav truth)
CONTENT-GENERATION-GUIDE.md content rules — read before generating
overrides/main.html         og:/twitter: social preview meta tags (template override)
hooks/mkdocs_serve_warning.py  MkDocs-only warning on `mkdocs serve`
.github/workflows/docs.yml  Zensical build + GitHub Pages deploy
docs/chapters/              chapter content, one directory per chapter
docs/learning-graph/        concept list, taxonomy, dependency graph, metrics
docs/sims/                  MicroSims, one directory per sim
docs/css/extra.css          custom CSS (status indicators, iframe styles)
docs/img/                   cover image, license badge, mascot poses
```

## Build and serve rules

- **Never start or kill `zensical serve` or `mkdocs serve`.** The author runs
  the preview server in their own terminal so they can watch the console for rebuild errors. Starting a second
  server silently binds a different port and produces confusing results.
- To check your work, run `zensical build --clean` (in the `zensical` conda
  env) and read its warnings. `mkdocs build --strict` is a useful second check
  for broken nav links and missing files while MkDocs is still installed.
- Do not deploy with `mkdocs gh-deploy`. Pushing to `master` triggers the
  GitHub Actions workflow, which builds with Zensical and publishes to Pages.
- Never put page-output logic in a `hooks:` entry: Zensical ignores hooks.
  Markup changes belong in a template under `overrides/`. The one sanctioned
  hook is `hooks/mkdocs_serve_warning.py`, which only warns on `mkdocs serve`.
- Every new page must be added to the `nav:` block in `mkdocs.yml`. A page that
  exists on disk but not in `nav:` is invisible to readers and trips
  `--strict`.
- **Never add `navigation.tabs`** (or `navigation.tabs.sticky`) to
  `mkdocs.yml`. This book uses side navigation optimized for wide landscape
  screens; top tabs waste vertical space. If you find that line, remove it and
  tell the author.

## MicroSim rules

MicroSims are the interactive core of an intelligent textbook. If a concept is
complex, it needs a MicroSim — do not settle for a wall of text.

- Each MicroSim lives in its own directory under `docs/sims/<sim-id>/` with a
  kebab-case id, a `main.html` that can be embedded via `iframe`, and an
  `index.md` lesson page.
- The published lesson URL is
  `https://dmccreary.github.io/personal-knowledge-graphs/sims/<sim-id>/`. Always
  include the repo name in the path when you reference a sim.
- Every `docs/sims/<sim-id>/index.md` needs a `status:` value in its
  frontmatter, which paints a colored dot in the left nav:

  | Status | Color | Meaning |
  |---|---|---|
  | `scaffold` | red | Spec exists; no implementation yet. |
  | `built` | orange | Implemented; awaiting author review. |
  | `approved` | green | Author tested it and approved it for learners. |

  New sims are born `scaffold`. Bump to `built` when you write a real
  implementation. **Never auto-advance a sim to `approved`** — only the human
  author does that, after exercising the controls.

### p5.js specifics

- Call `updateCanvasSize()` as the **first** statement in `setup()` so the
  sketch picks up the container width before the canvas is created.
- Parent the canvas with `canvas.parent(document.querySelector('main'));`.
  The deployed HTML uses the p5.js-editor-standard bare `<main></main>` so
  teachers can paste the JavaScript straight into the p5.js editor. **Never add
  `id="main"`** to the `<main>` tag.
- Use p5.js **built-in** controls — `createButton`, `createSlider`,
  `createCheckbox`, `createSelect`, `createInput`. Never hand-draw a control.
- Create all controls in `setup()` *before* calling any function that positions
  them; positioning an undefined control throws and leaves a blank canvas.

## Quality assurance

Do not assume your first draft is correctly formatted. After generating a
chapter or a sim, verify it rather than declaring success:

1. Run `zensical build --clean` and `mkdocs build --strict` and confirm both
   exit clean.
2. Check that every file you created is reachable from `nav:`.
3. Run any validation scripts the book provides under `scripts/`.
4. Report honestly. If a check fails or you skipped a step, say so plainly.

## Content pipeline

This book is built by the intelligent-textbook skill chain, roughly in order:

```
course-description-analyzer   validate docs/course-description.md
learning-graph-generator      enumerate concepts + dependency DAG
book-chapter-generator        design the chapter structure
chapter-content-generator     write the chapters
microsim-generator            build the interactive sims
glossary-generator            ISO 11179 glossary
faq-generator                 FAQ
quiz-generator                per-chapter quizzes
reference-generator           per-chapter references
book-installer                site features (mascot, graph viewer, analytics)
```

`docs/course-description.md` is the seed for everything downstream. If it is
still the scaffold template, fill it in before running the generators.
