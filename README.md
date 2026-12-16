# Personal Knowledge Graphs

[![Zensical](https://img.shields.io/badge/Built%20with-Zensical-526CFE)](https://zensical.org/)
[![Material theme](https://img.shields.io/badge/Theme-Material%20(classic)-526CFE?logo=materialformkdocs&logoColor=white)](https://squidfunk.github.io/mkdocs-material/)
[![GitHub Pages](https://img.shields.io/badge/View%20on-GitHub%20Pages-blue?logo=github)](https://dmccreary.github.io/personal-knowledge-graphs/)
[![p5.js](https://img.shields.io/badge/p5.js-ED225D?logo=p5.js&logoColor=white)](https://p5js.org/)
[![Claude Code](https://img.shields.io/badge/Built%20with-Claude%20Code-DA7857?logo=anthropic&logoColor=white)](https://claude.ai/code)
[![Claude Skills](https://img.shields.io/badge/Uses-Claude%20Skills-DA7857?logo=anthropic&logoColor=white)](https://github.com/dmccreary/ibook-skills)
[![License: CC BY-NC-SA 4.0](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/)

[![Personal Knowledge Graphs cover](docs/img/cover.png)](https://dmccreary.github.io/personal-knowledge-graphs/)

## View the Live Site

Read the textbook at **[dmccreary.github.io/personal-knowledge-graphs](https://dmccreary.github.io/personal-knowledge-graphs/)**

## Overview

A personal knowledge graph (PKG) stores what one person knows as connected notes: each idea is a vertex, and each link between ideas is an edge. This free, interactive textbook covers how PKGs work and how to connect the personal graphs of many employees to an enterprise knowledge graph while respecting access control, ownership and privacy.

It is written for individual notetakers, solution architects, knowledge managers and developers, at a professional development, upper-level undergraduate or graduate level. You should be comfortable reading and writing Markdown and have a general idea of what a database is. No graph database, RDF or machine learning experience is assumed.

The book covers:

- Note-taking methods, graph foundations and knowledge representation
- Property graphs, with queries in Cypher and GQL
- Tools such as Obsidian, Roam Research and Notion, plus newer AI-integrated tools, as of December 2026
- LLM assistants, agents, MCP, the LLM Wiki pattern and agent memory
- AI meeting notetakers, decision records and decision history
- Evidence about practice and how to grade sources
- Security, privacy, ownership and enterprise integration

## Site Status and Metrics

Counts as of December 16, 2026, from [book-metrics.json](docs/learning-graph/book-metrics.json).

| Metric | Count |
|--------|------:|
| Concepts in learning graph | 361 |
| Chapters | 20 |
| Words | 198,059 |
| Equivalent printed pages | 812 |
| MicroSims | 27 |
| Graphic-novel stories | 12 |
| Glossary terms | 369 |
| FAQ questions | 83 |
| Quiz questions | 200 |
| Annotated references | 200 |
| Diagrams | 26 |
| Links | 1,478 |
| Appendices | 1 |

All 27 MicroSims are implemented and awaiting author review.

## Explore the Book

- [Chapters](https://dmccreary.github.io/personal-knowledge-graphs/chapters/): each with a quiz and annotated references
- [MicroSims](https://dmccreary.github.io/personal-knowledge-graphs/sims/): browser-based simulations of linked notes, graph queries and integration
- [Learning Graph Viewer](https://dmccreary.github.io/personal-knowledge-graphs/sims/graph-viewer/): how the concepts depend on each other
- [Stories](https://dmccreary.github.io/personal-knowledge-graphs/stories/): graphic novels from John Locke's notebooks to decision records
- [Glossary](https://dmccreary.github.io/personal-knowledge-graphs/glossary/) and [FAQ](https://dmccreary.github.io/personal-knowledge-graphs/faq/)

## Getting Started

### Clone the Repository

```bash
git clone https://github.com/dmccreary/personal-knowledge-graphs.git
cd personal-knowledge-graphs
```

### Install Zensical

The site is built with [Zensical](https://zensical.org/), which reads `mkdocs.yml`. Install it in its own environment, because its dependencies conflict with Material for MkDocs.

```bash
conda create -n zensical python=3
```

```bash
conda activate zensical
```

```bash
pip install zensical
```

### Preview and Build

Preview with live reload:

```bash
zensical serve
```

Build the static site into `site/`:

```bash
zensical build --clean
```

### Deploy

Pushing to `master` runs the [GitHub Actions workflow](.github/workflows/docs.yml), which builds the site and publishes it to GitHub Pages. Do not use `mkdocs gh-deploy`.

## Repository Structure

```text
personal-knowledge-graphs/
├── docs/
│   ├── chapters/          # 20 chapters, each with quiz and references
│   ├── sims/              # MicroSims, one directory each
│   ├── stories/           # Graphic-novel stories
│   ├── integration/       # PKG integration standards
│   ├── tools/             # PKG tool appendices
│   ├── learning-graph/    # Concepts, dependencies and quality reports
│   ├── glossary.md
│   ├── faq.md
│   └── references.md
├── overrides/             # Theme template overrides
├── hooks/                 # Warning shown on `mkdocs serve`
├── mkdocs.yml             # Site configuration and navigation
├── AGENTS.md              # Instructions for AI coding agents
└── CONTENT-GENERATION-GUIDE.md
```

## Reporting Issues

Found a bug, typo or broken simulation? Please open a [GitHub issue](https://github.com/dmccreary/personal-knowledge-graphs/issues). For a MicroSim problem, include your browser and the steps to reproduce it.

## License

This work is licensed under the [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License](https://creativecommons.org/licenses/by-nc-sa/4.0/). You may share and adapt it for non-commercial purposes if you give credit and distribute your contributions under the same license. See [docs/license.md](docs/license.md) for details and commercial licensing.

## Acknowledgements

This book exists because [Arun Batchu](https://www.linkedin.com/in/arunbatchu/) encouraged the author to investigate personal knowledge graphs. It is built with [Zensical](https://zensical.org/), the [Material](https://squidfunk.github.io/mkdocs-material/) theme, [p5.js](https://p5js.org/), [vis-network](https://visjs.org/) and [Claude](https://claude.ai) by Anthropic.

## Contact

**Dan McCreary**: [LinkedIn](https://www.linkedin.com/in/danmccreary/)

## Citation

McCreary, D. (2026). *Personal Knowledge Graphs*. https://dmccreary.github.io/personal-knowledge-graphs/
