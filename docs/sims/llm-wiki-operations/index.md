---
title: "LLM Wiki Operations"
description: "Explain which of the three layers of an LLM wiki each operation, ingest, query and lint, reads and writes."
image: sims/llm-wiki-operations/llm-wiki-operations.png
og:image: sims/llm-wiki-operations/llm-wiki-operations.png
twitter:image: sims/llm-wiki-operations/llm-wiki-operations.png
social:
   cards: false
status: built
library: Mermaid
bloom_level: Understand
---

# LLM Wiki Operations

<iframe src="main.html" height="704px" width="100%" scrolling="no"></iframe>

[Run the LLM Wiki Operations MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }
<br/>
[Chapter 13: Agent Access, the LLM Wiki and Agent Memory](../../chapters/13-agent-access-llm-wiki/index.md){ .md-button }

The learning content is in the data at the top of `llm-wiki-operations.js`.

You can add this MicroSim to any web page with this `iframe`:

```html
<iframe src="https://dmccreary.github.io/personal-knowledge-graphs/sims/llm-wiki-operations/main.html"
        height="704px"
        width="100%"
        scrolling="no"></iframe>
```

## Description

In the LLM wiki pattern, described by Andrej Karpathy in April 2026 and summarized in Chapter 13, a language model maintains a wiki of notes for you. The pattern has three layers:

| Layer | What it holds |
|---|---|
| Raw sources | Original documents the agent may read and never changes. |
| Wiki pages, index and log | The pages the model maintains, plus `index.md` (a catalogue of pages) and `log.md` (what was ingested and changed, in date order). |
| Schema file | The instruction file, such as `CLAUDE.md` or `AGENTS.md`, that says how the wiki is organized. |

It also has three operations: **ingest** a new source, **query** the wiki, and **lint** it for problems. For each operation, tick the layers you think it reads and the layers it writes, then show the path. Dashed blue arrows are reads and a solid orange arrow is a write.

### Controls

- **Layers:** click a layer in the diagram to read what it holds.
- **Start with ingest:** begins the three predictions.
- **Reads and Writes checkboxes:** your prediction for the current operation.
- **Show the path:** draws the actual reads and writes and marks each checkbox green (right) or red (wrong). One attempt per operation.
- **Next operation and See my score:** move on.
- **Reset:** starts again.

### Good to Know

- Mastery is 3 of 3.
- No operation writes to raw sources or to the schema. At the end, those two layers turn gray.
- Nothing moves until you act, and the MicroSim does not store your answers.

## Lesson Plan

### Learning Objective

After using this MicroSim, the learner can **explain** which layers each of the three LLM wiki operations reads and writes. (Bloom level: Understand.)

### Audience

Upper-level undergraduate and graduate students, and working knowledge professionals.

### Duration

10 minutes

### Prerequisites

- Raw source, wiki, wiki schema, ingest, query, lint, index file and log file, from Chapter 13.

### Activities

1. **Predict (1 min).** Which of these layers may the model never change? Decide before you click.
2. **Explore (2 min).** Click each layer and read what it holds.
3. **Trace (5 min).** Predict and check ingest, query and lint in turn.
4. **Explain (2 min).** In one sentence each, say why raw sources are read but never written, and why a query can change the wiki.

### Assessment

Ask learners to answer without the MicroSim, then check each answer by using it.

1. Does ingest edit the raw source it reads? *(No; the source is read and never changed, so claims can be checked against it.)*
2. Can a query change the wiki? *(Yes; a useful answer can be saved back as a new page.)*
3. What does lint write? *(Fixes or a report on wiki pages, and an entry in the log.)*

### Connection to the Chapter

[Chapter 13](../../chapters/13-agent-access-llm-wiki/index.md) describes the LLM wiki pattern with raw sources, a schema and the ingest, query and lint operations.

## References

1. [Wiki](https://en.wikipedia.org/wiki/Wiki). Wikipedia. Collaboratively maintained collections of linked pages.
2. [Large language model](https://en.wikipedia.org/wiki/Large_language_model). Wikipedia. The kind of model that maintains the wiki in this pattern.
3. [Lint (software)](https://en.wikipedia.org/wiki/Lint_(software)). Wikipedia. The origin of the name for automated health checks.
